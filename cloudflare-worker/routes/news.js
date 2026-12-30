/**
 * @file cloudflare-worker/routes/news.js
 * @description Rotas e cron diário do Jornal FluentBridge 2.0 (/api/news, /api/news?list=1, /api/news?date=YYYY-MM-DD, /api/news/refresh): busca RSS real por idioma nas 5 categorias temáticas, adapta via Gemini (thinkingBudget: 0) com fallback para Workers AI e fallback editorial coerente por categoria, e gerencia arquivo de 14 dias no R2.
 * @exports handleNewsRequest, refreshDailyNewsInR2
 */
import { CORS_HEADERS, GEMINI_FALLBACK_MODELS, jsonResponse } from '../lib/http.js';
import {
  NEWS_CATEGORIES,
  NEWS_CATEGORY_LABELS,
  RSS_CATEGORY_FEEDS_BY_LANG,
  buildCategoryFallbackArticle,
} from '../lib/newsCategories.js';

const SUPPORTED_LANGUAGES = [
  'en', 'es', 'fr', 'de', 'it', 'ru', 'ja', 'zh',
  'ar', 'nl', 'af', 'sv', 'tr', 'he', 'nb', 'da', 'pt',
];

function todayDateString() {
  return new Date().toISOString().slice(0, 10);
}

function normalizeLang(raw) {
  const clean = String(raw || 'en').trim().toLowerCase();
  return SUPPORTED_LANGUAGES.includes(clean) ? clean : 'en';
}

function isValidDateParam(raw) {
  return /^\d{4}-\d{2}-\d{2}$/.test(String(raw || '').trim());
}

function stripHtml(text) {
  return String(text || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractTag(block, tag) {
  const re = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i');
  const m = block.match(re);
  return m ? stripHtml(m[1]) : '';
}

function parseRssItems(xmlText, limit = 5) {
  const items = [];
  const itemMatches = xmlText.match(/<(item|entry)\b[\s\S]*?<\/\1>/gi) || [];
  for (const raw of itemMatches) {
    const title = extractTag(raw, 'title');
    const summary =
      extractTag(raw, 'description') ||
      extractTag(raw, 'summary') ||
      extractTag(raw, 'content');
    let link = extractTag(raw, 'link');
    if (!link) {
      const hrefMatch = raw.match(/<link[^>]+href=["']([^"']+)["']/i);
      if (hrefMatch) link = hrefMatch[1];
    }
    const publishedAt =
      extractTag(raw, 'pubDate') ||
      extractTag(raw, 'updated') ||
      extractTag(raw, 'published') ||
      new Date().toISOString();
    if (title && title.length >= 8) {
      items.push({
        title,
        summary: summary || title,
        link,
        publishedAt,
      });
    }
    if (items.length >= limit) break;
  }
  return items;
}

function safeParseJson(rawText) {
  if (!rawText || typeof rawText !== 'string') return null;
  const cleaned = rawText
    .trim()
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const firstBrace = cleaned.indexOf('{');
    const lastBrace = cleaned.lastIndexOf('}');
    if (firstBrace >= 0 && lastBrace > firstBrace) {
      try {
        return JSON.parse(cleaned.slice(firstBrace, lastBrace + 1));
      } catch {
        return null;
      }
    }
    return null;
  }
}

function isValidAdaptedArticle(art) {
  const lv = art?.levels;
  if (!lv) return false;
  return (
    typeof lv.A1_A2?.title === 'string' &&
    typeof lv.A1_A2?.body === 'string' &&
    lv.A1_A2.body.length > 80 &&
    typeof lv.B1_B2?.title === 'string' &&
    typeof lv.B1_B2?.body === 'string' &&
    lv.B1_B2.body.length > 100 &&
    typeof lv.C1?.title === 'string' &&
    typeof lv.C1?.body === 'string' &&
    lv.C1.body.length > 120
  );
}

function buildSingleArticlePrompt(lang, category, item, sourceInfo) {
  const isPle = lang === 'pt';
  const categoryLabel = NEWS_CATEGORY_LABELS[category] || category;
  const languageRule = isPle
    ? 'Language is "pt" (Portuguese as a Foreign Language / PLE). Write ALL text, glossary.word, questions.question, and questions.options in Portuguese. Put glossary.translationPt as English glosses and questions.explanationPt in Portuguese.'
    : `CRITICAL LANGUAGE RULE: Write 100% of "title", "summary", "body", "glossary[].word", "questions[].question", and EVERY item in "questions[].options" EXCLUSIVELY in "${lang}". NEVER mix Portuguese into "title", "summary", "body", "questions[].question", or "questions[].options". Portuguese is ONLY allowed inside "glossary[].translationPt" and "questions[].explanationPt".`;

  return `You are a senior CEFR language editor modeling articles after Breaking News English for FluentBridge.
Category: ${category} (${categoryLabel}).
Write a complete, coherent, multi-paragraph news lesson about THIS SPECIFIC NEWS ITEM (expand thoughtfully on the journalistic context of this exact topic — do NOT invent unrelated topics) in language "${lang}" across 3 CEFR levels (A1_A2, B1_B2, C1) of the SAME story.

${languageRule}

DEPTH & STRUCTURE REQUIREMENTS PER LEVEL:
1. "A1_A2": 3 clear paragraphs (~110-140 words total), separated by "\\n\\n", accessible everyday syntax.
2. "B1_B2": 3 journalistic paragraphs (~160-210 words total), separated by "\\n\\n", rich connectors & collocations.
3. "C1": 3 to 4 analytical editorial paragraphs (~210-270 words total), separated by "\\n\\n", nuanced arguments & formal register.
4. "glossary": 8 key vocabulary items ACTUALLY USED in that level's body text, each with:
   - "word": target word/phrase in "${lang}"
   - "translationPt": concise Portuguese translation
   - "ipa": IPA transcription
   - "partOfSpeech": e.g. "noun", "verb", "adjective", "adverb"
5. "questions": 6 challenging comprehension questions in "${lang}" specifically about THIS story covering Main Idea, Specific Detail, Inference, True/False/Not Given, Vocabulary in Context, and Editorial Tone.
   - Each question MUST have 3 options in "${lang}" that are BALANCED IN LENGTH (do NOT make the correct option noticeably longer or shorter than distractors).
   - "correctIndex": 0, 1, or 2 (vary across questions).
   - "explanationPt": brief explanation in Portuguese revealed after answering.

Return STRICT JSON matching this exact schema (no markdown, no extra text):
{
  "levels": {
    "A1_A2": {
      "title": "string",
      "summary": "string",
      "body": "3 paragraphs separated by \\n\\n",
      "glossary": [{"word":"string","translationPt":"string","ipa":"string","partOfSpeech":"string"}],
      "questions": [{"question":"string","options":["opt A","opt B","opt C"],"correctIndex":0,"explanationPt":"string"}]
    },
    "B1_B2": { "title":"...", "summary":"...", "body":"3 paragraphs", "glossary":[...], "questions":[...] },
    "C1": { "title":"...", "summary":"...", "body":"3-4 paragraphs", "glossary":[...], "questions":[...] }
  }
}

Source: ${sourceInfo.name}
Category: ${categoryLabel}
Headline: ${item.title}
Summary: ${item.summary}`;
}

async function adaptSingleArticleWithGemini(lang, category, item, sourceInfo, env, dateStr) {
  if (!env?.GEMINI_API_KEY) return { article: null, error: 'missing_gemini_key' };
  const prompt = buildSingleArticlePrompt(lang, category, item, sourceInfo);
  const models = Array.from(
    new Set(['gemini-2.5-flash', 'gemini-2.0-flash', ...GEMINI_FALLBACK_MODELS]),
  );
  let lastErr = 'unknown';

  for (const model of models) {
    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        model,
      )}:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`;
      const generationConfig = {
        temperature: 0.3,
        maxOutputTokens: 8192,
        responseMimeType: 'application/json',
      };
      if (model.includes('2.5')) {
        generationConfig.thinkingConfig = { thinkingBudget: 0 };
      }
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig,
        }),
        signal: AbortSignal.timeout(12000),
      });
      if (!res.ok) {
        lastErr = `${model}:http_${res.status}`;
        continue;
      }
      const data = await res.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      const parsed = safeParseJson(text);
      const candidate = parsed?.levels ? parsed : parsed?.articles?.[0];
      if (isValidAdaptedArticle(candidate)) {
        return {
          article: {
            id: `${lang}-${dateStr}-${category}`,
            category,
            sourceName: sourceInfo.name,
            sourceUrl: item.link || sourceInfo.url,
            publishedAt: item.publishedAt || new Date().toISOString(),
            levels: candidate.levels,
          },
          error: null,
        };
      }
      lastErr = `${model}:invalid_schema`;
    } catch (err) {
      lastErr = `${model}:${err instanceof Error ? err.message : 'fetch_err'}`;
    }
  }
  return { article: null, error: lastErr };
}

async function adaptSingleArticleWithWorkersAi(lang, category, item, sourceInfo, env, dateStr) {
  if (!env?.AI) return { article: null, error: 'missing_ai_binding' };
  const prompt = buildSingleArticlePrompt(lang, category, item, sourceInfo);
  try {
    const res = await env.AI.run('@cf/meta/llama-3.3-70b-instruct-fp8-fast', {
      messages: [
        { role: 'system', content: 'Return strictly valid JSON matching the requested schema.' },
        { role: 'user', content: prompt },
      ],
      max_tokens: 4096,
      temperature: 0.3,
    });
    const text = typeof res?.response === 'string' ? res.response : JSON.stringify(res || {});
    const parsed = safeParseJson(text);
    const candidate = parsed?.levels ? parsed : parsed?.articles?.[0];
    if (isValidAdaptedArticle(candidate)) {
      return {
        article: {
          id: `${lang}-${dateStr}-${category}`,
          category,
          sourceName: sourceInfo.name,
          sourceUrl: item.link || sourceInfo.url,
          publishedAt: item.publishedAt || new Date().toISOString(),
          levels: candidate.levels,
        },
        error: null,
      };
    }
    return { article: null, error: 'workers_ai:invalid_schema' };
  } catch (err) {
    return { article: null, error: `workers_ai:${err instanceof Error ? err.message : 'err'}` };
  }
}

async function fetchRssItemForFeed(feed) {
  try {
    const rssRes = await fetch(feed.url, {
      headers: { 'User-Agent': 'FluentBridge-NewsBot/2.0' },
      signal: AbortSignal.timeout(6000),
    });
    if (!rssRes.ok) return [];
    const xml = await rssRes.text();
    return parseRssItems(xml, 5);
  } catch {
    return [];
  }
}

function isValidCachedEdition(cachedData, expectedDate) {
  if (!cachedData || cachedData.date !== expectedDate) return false;
  if (cachedData.sourceMode === 'rss_adapted') return false;
  if (!Array.isArray(cachedData.articles) || cachedData.articles.length < 5) return false;
  return cachedData.articles.every(
    (art) => typeof art?.category === 'string' && NEWS_CATEGORIES.includes(art.category),
  );
}

async function generateDailyNewsForLang(lang, env) {
  const dateStr = todayDateString();
  const feedsByCategory =
    RSS_CATEGORY_FEEDS_BY_LANG[lang] || RSS_CATEGORY_FEEDS_BY_LANG.en;

  const rssResults = await Promise.all(
    NEWS_CATEGORIES.map(async (category) => {
      const feed = feedsByCategory[category] || RSS_CATEGORY_FEEDS_BY_LANG.en[category];
      const items = await fetchRssItemForFeed(feed);
      return { category, feed, items };
    }),
  );

  const usedTitles = new Set();
  const categoryJobs = rssResults.map(({ category, feed, items }) => {
    const picked =
      items.find((it) => !usedTitles.has(it.title)) || items[0] || null;
    if (picked?.title) usedTitles.add(picked.title);
    return { category, feed, item: picked };
  });

  const adaptedList = await Promise.all(
    categoryJobs.map(async ({ category, feed, item }) => {
      if (item) {
        const gem = await adaptSingleArticleWithGemini(
          lang,
          category,
          item,
          feed,
          env,
          dateStr,
        );
        if (gem.article) return { art: gem.article, via: 'gemini' };

        const wai = await adaptSingleArticleWithWorkersAi(
          lang,
          category,
          item,
          feed,
          env,
          dateStr,
        );
        if (wai.article) return { art: wai.article, via: 'workers_ai' };

        console.warn(
          `News adaptation failed [${lang}/${category}]:`,
          gem.error,
          wai.error,
        );
      }
      return {
        art: buildCategoryFallbackArticle(lang, category, dateStr),
        via: 'fallback',
      };
    }),
  );

  const hasGemini = adaptedList.some((entry) => entry.via === 'gemini');
  const hasWorkersAi = adaptedList.some((entry) => entry.via === 'workers_ai');
  const sourceMode = hasGemini
    ? 'rss_gemini'
    : hasWorkersAi
      ? 'rss_workers_ai'
      : 'editorial_fallback';

  const payload = {
    language: lang,
    date: dateStr,
    generatedAt: new Date().toISOString(),
    sourceMode,
    articles: adaptedList.map((entry) => entry.art),
  };

  if (env?.MEDIA_BUCKET) {
    const jsonBody = JSON.stringify(payload);
    const putOpts = {
      httpMetadata: {
        contentType: 'application/json; charset=utf-8',
        cacheControl: 'public, max-age=1800',
      },
    };
    await Promise.all([
      env.MEDIA_BUCKET.put(`news/${lang}/latest.json`, jsonBody, putOpts),
      env.MEDIA_BUCKET.put(`news/${lang}/${dateStr}.json`, jsonBody, putOpts),
    ]);
  }

  return payload;
}

async function listArchiveDatesForLang(lang, env) {
  if (!env?.MEDIA_BUCKET) return [todayDateString()];
  const prefix = `news/${lang}/`;
  const listed = await env.MEDIA_BUCKET.list({ prefix });
  const dateSet = new Set();
  const re = new RegExp(`^news/${lang}/(\\d{4}-\\d{2}-\\d{2})\\.json$`);
  for (const obj of listed?.objects || []) {
    const match = obj.key.match(re);
    if (match) dateSet.add(match[1]);
  }
  return Array.from(dateSet)
    .sort((a, b) => b.localeCompare(a))
    .slice(0, 14);
}

const inFlightNewsByKey = new Map();

async function getOrGenerateNewsSingleFlight(lang, env, key) {
  if (inFlightNewsByKey.has(key)) {
    return inFlightNewsByKey.get(key);
  }
  const task = generateDailyNewsForLang(lang, env).finally(() => {
    inFlightNewsByKey.delete(key);
  });
  inFlightNewsByKey.set(key, task);
  return task;
}

export async function handleNewsRequest(request, env, _path = '', deps = {}) {
  const url = new URL(request.url);
  const path = url.pathname;
  const allowOnDemandGeneration = Boolean(deps?.allowOnDemandGeneration);

  if (request.method === 'GET' && path === '/api/news') {
    const lang = normalizeLang(url.searchParams.get('lang'));
    const listFlag = url.searchParams.get('list');
    const dateParam = url.searchParams.get('date');

    if (listFlag === '1' || listFlag === 'true') {
      const dates = await listArchiveDatesForLang(lang, env);
      return jsonResponse({ language: lang, dates }, 200);
    }

    const today = todayDateString();
    if (dateParam) {
      if (!isValidDateParam(dateParam)) {
        return jsonResponse({ error: 'Invalid date format (expected YYYY-MM-DD)' }, 400);
      }
      if (env?.MEDIA_BUCKET) {
        try {
          const archivedObj = await env.MEDIA_BUCKET.get(`news/${lang}/${dateParam}.json`);
          if (archivedObj) {
            const archivedData = await archivedObj.json();
            return new Response(JSON.stringify(archivedData), {
              status: 200,
              headers: {
                ...CORS_HEADERS,
                'Content-Type': 'application/json; charset=utf-8',
                'Cache-Control': 'public, max-age=1800',
              },
            });
          }
        } catch {
          // Fall through to today check or 404
        }
      }
      if (dateParam === today && allowOnDemandGeneration) {
        const fresh = await getOrGenerateNewsSingleFlight(lang, env, `${lang}:${today}`);
        return new Response(JSON.stringify(fresh), {
          status: 200,
          headers: {
            ...CORS_HEADERS,
            'Content-Type': 'application/json; charset=utf-8',
            'Cache-Control': 'public, max-age=1800',
          },
        });
      }
      return jsonResponse({ error: 'Archive edition not found' }, 404);
    }

    let staleEdition = null;
    if (env?.MEDIA_BUCKET) {
      try {
        const cachedObj = await env.MEDIA_BUCKET.get(`news/${lang}/latest.json`);
        if (cachedObj) {
          const cachedData = await cachedObj.json();
          if (isValidCachedEdition(cachedData, today)) {
            return new Response(JSON.stringify(cachedData), {
              status: 200,
              headers: {
                ...CORS_HEADERS,
                'Content-Type': 'application/json; charset=utf-8',
                'Cache-Control': 'public, max-age=1800',
              },
            });
          }
          if (cachedData && typeof cachedData === 'object') {
            staleEdition = cachedData;
          }
        }
      } catch {
        // Fallback to stale/on-demand
      }
    }

    if (!allowOnDemandGeneration) {
      if (staleEdition) {
        return new Response(JSON.stringify({ ...staleEdition, stale: true }), {
          status: 200,
          headers: {
            ...CORS_HEADERS,
            'Content-Type': 'application/json; charset=utf-8',
            'Cache-Control': 'public, max-age=300',
          },
        });
      }
      return jsonResponse(
        { ok: false, error: 'Daily news edition not cached yet', reason: 'news_cache_miss' },
        503,
      );
    }

    const fresh = await getOrGenerateNewsSingleFlight(lang, env, `${lang}:${today}`);
    return new Response(JSON.stringify(fresh), {
      status: 200,
      headers: {
        ...CORS_HEADERS,
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, max-age=1800',
      },
    });
  }

  if (request.method === 'POST' && path === '/api/news/refresh') {
    let bodyLang = url.searchParams.get('lang');
    if (!bodyLang) {
      try {
        const body = await request.json();
        bodyLang = body?.lang;
      } catch {
        bodyLang = null;
      }
    }
    const lang = normalizeLang(bodyLang);
    const fresh = await generateDailyNewsForLang(lang, env);
    return jsonResponse(fresh, 200);
  }

  return jsonResponse({ error: 'News route not found' }, 404);
}

export async function refreshDailyNewsInR2(env) {
  const results = [];
  const batchSize = 3;
  for (let i = 0; i < SUPPORTED_LANGUAGES.length; i += batchSize) {
    const batch = SUPPORTED_LANGUAGES.slice(i, i + batchSize);
    const settled = await Promise.allSettled(
      batch.map((lang) => generateDailyNewsForLang(lang, env)),
    );
    settled.forEach((res, idx) => {
      results.push({
        lang: batch[idx],
        ok: res.status === 'fulfilled',
      });
    });
  }

  // Limpa arquivos diários com mais de 14 dias
  if (env?.MEDIA_BUCKET) {
    const cutoffMs = Date.now() - 14 * 24 * 60 * 60 * 1000;
    const listed = await env.MEDIA_BUCKET.list({ prefix: 'news/' });
    const toDelete = [];
    for (const obj of listed?.objects || []) {
      const m = obj.key.match(/^news\/[a-z]{2}\/(\d{4}-\d{2}-\d{2})\.json$/);
      if (m) {
        const keyMs = Date.parse(`${m[1]}T00:00:00Z`);
        if (!Number.isNaN(keyMs) && keyMs < cutoffMs) {
          toDelete.push(obj.key);
        }
      }
    }
    if (toDelete.length > 0) {
      await env.MEDIA_BUCKET.delete(toDelete);
    }
  }

  return {
    date: todayDateString(),
    refreshed: results,
  };
}
