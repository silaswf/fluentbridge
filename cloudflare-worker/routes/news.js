/**
 * @file cloudflare-worker/routes/news.js
 * @description Rotas e cron diário do Jornal FluentBridge (/api/news, /api/news/refresh): busca RSS real por idioma, adapta via Gemini em 3 níveis CEFR (A1_A2, B1_B2, C1) com glossário e quiz, e armazena/expira no R2.
 * @exports handleNewsRequest, refreshDailyNewsInR2
 */
import { CORS_HEADERS, jsonResponse } from '../lib/http.js';

const SUPPORTED_LANGUAGES = [
  'en', 'es', 'fr', 'de', 'it', 'ru', 'ja', 'zh',
  'ar', 'nl', 'af', 'sv', 'tr', 'he', 'nb', 'da', 'pt',
];

const RSS_FEEDS_BY_LANG = {
  en: { name: 'BBC News', url: 'https://feeds.bbci.co.uk/news/world/rss.xml' },
  es: { name: 'El País', url: 'https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/portada' },
  fr: { name: 'RFI Français', url: 'https://www.rfi.fr/fr/rss' },
  de: { name: 'Deutsche Welle', url: 'https://rss.dw.com/rdf/rss-de-all' },
  it: { name: 'ANSA', url: 'https://www.ansa.it/sito/notizie/mondo/mondo_rss.xml' },
  ru: { name: 'BBC Russian', url: 'https://feeds.bbci.co.uk/russian/rss.xml' },
  ja: { name: 'NHK News', url: 'https://www3.nhk.or.jp/rss/news/cat0.xml' },
  zh: { name: 'BBC Chinese', url: 'https://feeds.bbci.co.uk/zhongwen/simp/rss.xml' },
  ar: { name: 'Al Jazeera', url: 'https://www.aljazeera.net/aljazeerarss/a7c186be-1baa-4bd4-9d80-a84db769f779/73d0e1b4-532f-45ef-b135-bfdff8b8cab9' },
  nl: { name: 'NOS Nieuws', url: 'https://feeds.nos.nl/nosnieuwsalgemeen' },
  af: { name: 'Netwerk24 / SABC', url: 'https://feeds.bbci.co.uk/news/world/africa/rss.xml' },
  sv: { name: 'SVT Nyheter', url: 'https://www.svt.se/nyheter/rss.xml' },
  tr: { name: 'BBC Türkçe', url: 'https://feeds.bbci.co.uk/turkce/rss.xml' },
  he: { name: 'Ynet / Times', url: 'https://www.ynet.co.il/Integration/StoryRss2.xml' },
  nb: { name: 'NRK Nyheter', url: 'https://www.nrk.no/toppsaker.rss' },
  da: { name: 'DR Nyheder', url: 'https://www.dr.dk/nyheder/service/feeds/allenyheder' },
  pt: { name: 'Agência Brasil', url: 'https://agenciabrasil.ebc.com.br/rss/ultimasnoticias/feed.xml' },
};

const EDITORIAL_SEEDS = {
  en: {
    sourceName: 'BBC / FluentBridge Desk',
    sourceUrl: 'https://www.bbc.com/news',
    title: 'Cities Expand Green Corridors to Cool Summer Streets',
    summary: 'Urban planners across Europe and the Americas are planting native trees and opening car-free boulevards to cut urban heat.',
    vocab: [
      { word: 'corridor', translationPt: 'corredor', ipa: '/ˈkɒr.ɪ.dɔːr/' },
      { word: 'planner', translationPt: 'planejador', ipa: '/ˈplæn.ər/' },
      { word: 'mitigate', translationPt: 'mitigar / reduzir', ipa: '/ˈmɪt.ɪ.ɡeɪt/' },
      { word: 'resilience', translationPt: 'resiliência', ipa: '/rɪˈzɪl.i.əns/' },
    ],
  },
  es: {
    sourceName: 'El País / FluentBridge',
    sourceUrl: 'https://elpais.com',
    title: 'Las bibliotecas públicas amplían sus clubes de lectura digital',
    summary: 'Nuevos programas comunitarios conectan a lectores jóvenes y mayores mediante audiolibros y encuentros semanales.',
    vocab: [
      { word: 'biblioteca', translationPt: 'biblioteca', ipa: '/bi.βljoˈte.ka/' },
      { word: 'lectura', translationPt: 'leitura', ipa: '/lekˈtu.ɾa/' },
      { word: 'comunitario', translationPt: 'comunitário', ipa: '/ko.mu.niˈta.ɾjo/' },
      { word: 'fomentar', translationPt: 'incentivar', ipa: '/fo.menˈtaɾ/' },
    ],
  },
  fr: {
    sourceName: 'RFI / FluentBridge',
    sourceUrl: 'https://www.rfi.fr',
    title: 'Le train de nuit retrouve sa place dans les voyages européens',
    summary: 'Plusieurs capitales relancent des liaisons ferroviaires nocturnes pour offrir une alternative durable à l’avion.',
    vocab: [
      { word: 'ferroviaire', translationPt: 'ferroviário', ipa: '/fɛ.ʁɔ.vjɛʁ/' },
      { word: 'durable', translationPt: 'sustentável', ipa: '/dy.ʁabl/' },
      { word: 'liaison', translationPt: 'ligação / rota', ipa: '/ljɛ.zɔ̃/' },
      { word: 'nocturne', translationPt: 'noturno', ipa: '/nɔk.tyʁn/' },
    ],
  },
  de: {
    sourceName: 'DW / FluentBridge',
    sourceUrl: 'https://www.dw.com',
    title: 'Mehr Unternehmen testen die Viertagewoche mit vollem Lohnausgleich',
    summary: 'Aktuelle Studien zeigen eine höhere Zufriedenheit und stabile Produktivität in Pilotprojekten.',
    vocab: [
      { word: 'Unternehmen', translationPt: 'empresa', ipa: '/ʊntɐˈneːmən/' },
      { word: 'Zufriedenheit', translationPt: 'satisfação', ipa: '/t͡suˈfʁiːdn̩haɪ̯t/' },
      { word: 'Produktivität', translationPt: 'produtividade', ipa: '/pʁodʊktiviˈtɛːt/' },
      { word: 'Pilotprojekt', translationPt: 'projeto-piloto', ipa: '/piˈloːtpʁoˌjɛkt/' },
    ],
  },
  it: {
    sourceName: 'ANSA / FluentBridge',
    sourceUrl: 'https://www.ansa.it',
    title: 'I musei italiani aprono le porte di sera con visite guidate accessibili',
    summary: 'L’iniziativa culturale punta ad attrarre studenti e famiglie con tariffe ridotte e laboratori interattivi.',
    vocab: [
      { word: 'museo', translationPt: 'museu', ipa: '/muˈzɛ.o/' },
      { word: 'visita guidata', translationPt: 'visita guiada', ipa: '/ˈvi.zi.ta ɡwiˈda.ta/' },
      { word: 'patrimonio', translationPt: 'patrimônio', ipa: '/pa.triˈmɔ.njo/' },
      { word: 'accessibile', translationPt: 'acessível', ipa: '/at.tʃesˈsi.bi.le/' },
    ],
  },
  ru: {
    sourceName: 'BBC Russian / FluentBridge',
    sourceUrl: 'https://www.bbc.com/russian',
    title: 'Учёные разрабатывают новые методы хранения солнечной энергии',
    summary: 'Исследователи тестируют аккумуляторы повышенной ёмкости для северных регионов.',
    vocab: [
      { word: 'энергия', translationPt: 'energia', ipa: '/ɪˈnɛrɡʲɪjə/' },
      { word: 'учёные', translationPt: 'cientistas', ipa: '/ʊˈtɕɵnɨɪ/' },
      { word: 'исследование', translationPt: 'pesquisa', ipa: '/ɪsˈslʲedəvənʲɪjə/' },
      { word: 'технология', translationPt: 'tecnologia', ipa: '/tʲɪxnɐˈloɡʲɪjə/' },
    ],
  },
  ja: {
    sourceName: 'NHK / FluentBridge',
    sourceUrl: 'https://www3.nhk.or.jp/news/',
    title: '地域の商店街でキャッシュレス決済の導入が広がる',
    summary: '外国人観光客や若い世代の利便性を高めるため、デジタル決済の支援が進んでいます。',
    vocab: [
      { word: '商店街', translationPt: 'rua comercial', ipa: '/ɕoːteŋɡaɪ/' },
      { word: '決済', translationPt: 'pagamento', ipa: '/kessaɪ/' },
      { word: '観光客', translationPt: 'turista', ipa: '/kaŋkoːkʲakɯ/' },
      { word: '利便性', translationPt: 'conveniência', ipa: '/ɾibenseː/' },
    ],
  },
  zh: {
    sourceName: 'BBC Chinese / FluentBridge',
    sourceUrl: 'https://www.bbc.com/zhongwen/simp',
    title: '多座城市推动社区公园升级与步行友好改造',
    summary: '新的城市规划项目旨在为居民提供更多绿色空间和安全的慢行步道。',
    vocab: [
      { word: '城市', translationPt: 'cidade', ipa: '/ʈʂʰə̌ŋʂɻ̩̂/' },
      { word: '社区', translationPt: 'comunidade', ipa: '/ʂɤ̂tɕʰý/' },
      { word: '规划', translationPt: 'planejamento', ipa: '/kwéi̯xwɑ̂/' },
      { word: '空间', translationPt: 'espaço', ipa: '/kʰʊ́ŋtɕjɛ́n/' },
    ],
  },
  ar: {
    sourceName: 'Al Jazeera / FluentBridge',
    sourceUrl: 'https://www.aljazeera.net',
    title: 'مبادرات رقمية جديدة لدعم التعليم المفتوح في الجامعات',
    summary: 'تهدف المنصات التعليمية الحديثة إلى توسيع الوصول إلى الدورات العلمية باللغة العربية.',
    vocab: [
      { word: 'التعليم', translationPt: 'educação', ipa: '/at.taʕ.liːm/' },
      { word: 'مبادرة', translationPt: 'iniciativa', ipa: '/mu.baː.da.ra/' },
      { word: 'الجامعة', translationPt: 'universidade', ipa: '/al.dʒaː.mi.ʕa/' },
      { word: 'منصة', translationPt: 'plataforma', ipa: '/mi.nasˤ.sˤa/' },
    ],
  },
  nl: {
    sourceName: 'NOS / FluentBridge',
    sourceUrl: 'https://nos.nl',
    title: 'Fietsostrades tussen steden krijgen extra verlichting en laadpunten',
    summary: 'Steeds meer forenzen kiezen voor de elektrische fiets voor dagelijkse ritten naar het werk.',
    vocab: [
      { word: 'fiets', translationPt: 'bicicleta', ipa: '/fits/' },
      { word: 'forens', translationPt: 'passageiro diário', ipa: '/foːˈrɛns/' },
      { word: 'duurzaam', translationPt: 'sustentável', ipa: '/ˈdyːr.zaːm/' },
      { word: 'verlichting', translationPt: 'iluminação', ipa: '/vərˈlɪxtɪŋ/' },
    ],
  },
  af: {
    sourceName: 'SABC / FluentBridge',
    sourceUrl: 'https://www.sabcnews.com',
    title: 'Plaaslike skole brei digitale geletterdheid en leesprogramme uit',
    summary: 'Onderwysers en ouers werk saam om meer tweetalige hulpbronne aan leerders te bied.',
    vocab: [
      { word: 'skool', translationPt: 'escola', ipa: '/skʊəl/' },
      { word: 'onderwyser', translationPt: 'professor', ipa: '/ɔndərˈvəisər/' },
      { word: 'geletterdheid', translationPt: 'alfabetização', ipa: '/χəˈlɛtərtɦəit/' },
      { word: 'hulpbron', translationPt: 'recurso', ipa: '/ˈɦœlpbrɔn/' },
    ],
  },
  sv: {
    sourceName: 'SVT / FluentBridge',
    sourceUrl: 'https://www.svt.se',
    title: 'Bibliotek i hela landet satsar på språkcaféer för nyanlända',
    summary: 'Frivilliga och deltagare träffas varje vecka för att öva vardagssvenska över en fika.',
    vocab: [
      { word: 'språkcafé', translationPt: 'café de idiomas', ipa: '/ˈsprɔːk.kaˌfeː/' },
      { word: 'deltagare', translationPt: 'participante', ipa: '/ˈdeːlˌtɑːɡarɛ/' },
      { word: 'vardag', translationPt: 'dia a dia', ipa: '/ˈvɑːrˌdɑːɡ/' },
      { word: 'frivillig', translationPt: 'voluntário', ipa: '/ˈfriːˌvɪlɪɡ/' },
    ],
  },
  tr: {
    sourceName: 'BBC Türkçe / FluentBridge',
    sourceUrl: 'https://www.bbc.com/turkce',
    title: 'Büyük şehirlerde toplu taşıma hatları yenileniyor',
    summary: 'Yeni elektrikli otobüsler ve bisiklet yolları şehir içi ulaşımı hızlandırmayı hedefliyor.',
    vocab: [
      { word: 'toplu taşıma', translationPt: 'transporte público', ipa: '/topˈlu taʃɯˈma/' },
      { word: 'ulaşım', translationPt: 'transporte / mobilidade', ipa: '/uɫaˈʃɯm/' },
      { word: 'şehir', translationPt: 'cidade', ipa: '/ʃeˈhiɾ/' },
      { word: 'hedeflemek', translationPt: 'ter como objetivo', ipa: '/hedefleˈmec/' },
    ],
  },
  he: {
    sourceName: 'Ynet / FluentBridge',
    sourceUrl: 'https://www.ynet.co.il',
    title: 'יוזמה חדשה מקדמת מרכזי חדשנות לצעירים בערים שונות',
    summary: 'המרכזים מציעים סדנאות טכנולוגיה, יזמות ולמידת שפות ללא עלות.',
    vocab: [
      { word: 'חדשנות', translationPt: 'inovação', ipa: '/χadʃaˈnut/' },
      { word: 'יוזמה', translationPt: 'iniciativa', ipa: '/jozˈma/' },
      { word: 'סדנה', translationPt: 'oficina / workshop', ipa: '/sadˈna/' },
      { word: 'טכנולוגיה', translationPt: 'tecnologia', ipa: '/teχnoˈloɡja/' },
    ],
  },
  nb: {
    sourceName: 'NRK / FluentBridge',
    sourceUrl: 'https://www.nrk.no',
    title: 'Flere kystkommuner tester utslippsfrie ferger i daglig drift',
    summary: 'Elektriske ferger reduserer støy og utslipp langs fjordene hele året.',
    vocab: [
      { word: 'ferge', translationPt: 'balsa', ipa: '/ˈfæɾɡə/' },
      { word: 'utslipp', translationPt: 'emissões', ipa: '/ˈʉːtʂlɪp/' },
      { word: 'kommune', translationPt: 'município', ipa: '/kʊˈmʉːnə/' },
      { word: 'fjord', translationPt: 'fiorde', ipa: '/fjuːr/' },
    ],
  },
  da: {
    sourceName: 'DR / FluentBridge',
    sourceUrl: 'https://www.dr.dk',
    title: 'Unge vælger i stigende grad lokale kulturtorve og fællesspisning',
    summary: 'Nye byrum samler naboer omkring mad, musik og åbne værksteder.',
    vocab: [
      { word: 'fællesspisning', translationPt: 'jantar comunitário', ipa: '/ˈfɛləsˌsbiːsneŋ/' },
      { word: 'nabo', translationPt: 'vizinho', ipa: '/ˈnɛːbo/' },
      { word: 'byrum', translationPt: 'espaço urbano', ipa: '/ˈbyˌʁɔm/' },
      { word: 'værksted', translationPt: 'oficina', ipa: '/ˈvɛɐ̯ɡsdɛð/' },
    ],
  },
  pt: {
    sourceName: 'Agência Brasil / FluentBridge',
    sourceUrl: 'https://agenciabrasil.ebc.com.br',
    title: 'Universidades ampliam projetos de energia limpa em campi regionais',
    summary: 'Painéis solares e laboratórios abertos reduzem custos e formam estudantes em tecnologia sustentável.',
    vocab: [
      { word: 'energia limpa', translationPt: 'clean energy', ipa: '/e.neʁˈʒi.ɐ ˈlĩ.pɐ/' },
      { word: 'sustentável', translationPt: 'sustainable', ipa: '/sus.tẽˈta.vew/' },
      { word: 'pesquisa', translationPt: 'research', ipa: '/pesˈki.zɐ/' },
      { word: 'laboratório', translationPt: 'laboratory', ipa: '/la.bo.ɾaˈtɔ.ɾju/' },
    ],
  },
};

function todayDateString() {
  return new Date().toISOString().slice(0, 10);
}

function normalizeLang(raw) {
  const clean = String(raw || 'en').trim().toLowerCase();
  return SUPPORTED_LANGUAGES.includes(clean) ? clean : 'en';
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

function parseRssItems(xmlText, limit = 3) {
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

function buildFallbackLevels(title, summary, vocab) {
  const baseBody = summary && summary.length > 20 ? summary : title;
  const quiz = [
    {
      question: `Qual é o tema principal da reportagem "${title}"?`,
      options: [
        baseBody.slice(0, 95) || 'Iniciativa recente destacada na imprensa.',
        'Previsão meteorológica marítima para o próximo inverno.',
        'Resultados de um campeonato esportivo regional.',
      ],
      correctIndex: 0,
      explanationPt: 'A manchete e o resumo tratam diretamente desse tema central.',
    },
    {
      question: 'Qual termo aparece no vocabulário-chave desta edição?',
      options: [
        vocab[0]?.word || 'context',
        'submarino nuclear',
        'astronomia medieval',
      ],
      correctIndex: 0,
      explanationPt: `"${vocab[0]?.word || 'context'}" faz parte do glossário da reportagem.`,
    },
  ];

  return {
    A1_A2: {
      title,
      summary: baseBody,
      body: `${title}. ${baseBody}`,
      glossary: vocab.slice(0, 3),
      questions: quiz,
    },
    B1_B2: {
      title,
      summary: baseBody,
      body: `${title}. ${baseBody} Especialistas e moradores acompanham os desdobramentos práticos desta iniciativa ao longo das próximas semanas.`,
      glossary: vocab,
      questions: quiz,
    },
    C1: {
      title,
      summary: baseBody,
      body: `${title}. ${baseBody} A análise editorial destaca como fatores econômicos, sociais e institucionais convergem para moldar o impacto de longo prazo.`,
      glossary: vocab,
      questions: quiz,
    },
  };
}

function buildFallbackPayload(lang, dateStr) {
  const seed = EDITORIAL_SEEDS[lang] || EDITORIAL_SEEDS.en;
  return {
    language: lang,
    date: dateStr,
    generatedAt: new Date().toISOString(),
    sourceMode: 'editorial_fallback',
    articles: [
      {
        id: `${lang}-${dateStr}-1`,
        sourceName: seed.sourceName,
        sourceUrl: seed.sourceUrl,
        publishedAt: new Date().toISOString(),
        levels: buildFallbackLevels(seed.title, seed.summary, seed.vocab),
      },
    ],
  };
}

async function adaptArticlesWithGemini(lang, rawItems, sourceInfo, env, dateStr) {
  if (!env?.GEMINI_API_KEY || !rawItems.length) return null;
  const prompt = `You are a CEFR language editor for FluentBridge. Adapt the following ${rawItems.length} real news items in language "${lang}" into 3 CEFR levels (A1_A2, B1_B2, C1) of the SAME story.
Keep all news text (title, summary, body, glossary.word) in "${lang}". Keep glossary.translationPt and questions.explanationPt in Portuguese (pt-BR). Keep questions.question and questions.options in "${lang}".
Return STRICT JSON:
{
  "articles": [
    {
      "id": "string",
      "sourceName": "${sourceInfo.name}",
      "sourceUrl": "string",
      "publishedAt": "string",
      "levels": {
        "A1_A2": {
          "title": "string",
          "summary": "string",
          "body": "2 short simple paragraphs",
          "glossary": [{"word":"string","translationPt":"string","ipa":"string"}],
          "questions": [
            {"question":"string","options":["a","b","c"],"correctIndex":0,"explanationPt":"string"},
            {"question":"string","options":["a","b","c"],"correctIndex":1,"explanationPt":"string"}
          ]
        },
        "B1_B2": { "title":"...", "summary":"...", "body":"...", "glossary":[...], "questions":[...] },
        "C1": { "title":"...", "summary":"...", "body":"...", "glossary":[...], "questions":[...] }
      }
    }
  ]
}

Items:
${JSON.stringify(rawItems)}`;

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${env.GEMINI_API_KEY}`;
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.3,
          responseMimeType: 'application/json',
        },
      }),
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) return null;
    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) return null;
    const parsed = JSON.parse(text);
    if (!Array.isArray(parsed?.articles) || parsed.articles.length === 0) return null;

    return {
      language: lang,
      date: dateStr,
      generatedAt: new Date().toISOString(),
      sourceMode: 'rss_gemini',
      articles: parsed.articles.slice(0, 3).map((art, i) => ({
        id: art.id || `${lang}-${dateStr}-${i + 1}`,
        sourceName: art.sourceName || sourceInfo.name,
        sourceUrl: art.sourceUrl || rawItems[i]?.link || sourceInfo.url,
        publishedAt: art.publishedAt || rawItems[i]?.publishedAt || new Date().toISOString(),
        levels: art.levels,
      })),
    };
  } catch {
    return null;
  }
}

async function generateDailyNewsForLang(lang, env) {
  const dateStr = todayDateString();
  const feed = RSS_FEEDS_BY_LANG[lang] || RSS_FEEDS_BY_LANG.en;
  const seed = EDITORIAL_SEEDS[lang] || EDITORIAL_SEEDS.en;

  let rawItems = [];
  try {
    const rssRes = await fetch(feed.url, {
      headers: { 'User-Agent': 'FluentBridge-NewsBot/1.0' },
      signal: AbortSignal.timeout(8000),
    });
    if (rssRes.ok) {
      const xml = await rssRes.text();
      rawItems = parseRssItems(xml, 3);
    }
  } catch {
    rawItems = [];
  }

  let payload = null;
  if (rawItems.length > 0) {
    payload = await adaptArticlesWithGemini(lang, rawItems, feed, env, dateStr);
    if (!payload) {
      payload = {
        language: lang,
        date: dateStr,
        generatedAt: new Date().toISOString(),
        sourceMode: 'rss_adapted',
        articles: rawItems.slice(0, 3).map((item, idx) => ({
          id: `${lang}-${dateStr}-${idx + 1}`,
          sourceName: feed.name,
          sourceUrl: item.link || feed.url,
          publishedAt: item.publishedAt,
          levels: buildFallbackLevels(item.title, item.summary, seed.vocab),
        })),
      };
    }
  } else {
    payload = buildFallbackPayload(lang, dateStr);
  }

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

export async function handleNewsRequest(request, env) {
  const url = new URL(request.url);
  const path = url.pathname;

  if (request.method === 'GET' && path === '/api/news') {
    const lang = normalizeLang(url.searchParams.get('lang'));
    const dateStr = todayDateString();

    if (env?.MEDIA_BUCKET) {
      try {
        const cachedObj = await env.MEDIA_BUCKET.get(`news/${lang}/latest.json`);
        if (cachedObj) {
          const cachedData = await cachedObj.json();
          if (cachedData?.date === dateStr && Array.isArray(cachedData?.articles)) {
            return new Response(JSON.stringify(cachedData), {
              status: 200,
              headers: {
                ...CORS_HEADERS,
                'Content-Type': 'application/json; charset=utf-8',
                'Cache-Control': 'public, max-age=1800',
              },
            });
          }
        }
      } catch {
        // Fallback to fresh generation
      }
    }

    const fresh = await generateDailyNewsForLang(lang, env);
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
