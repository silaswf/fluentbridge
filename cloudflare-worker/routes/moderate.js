/**
 * @file cloudflare-worker/routes/moderate.js
 * @description Rota POST /api/moderate do Worker: pré-filtro determinístico de PII/toxicidade e classificação opcional via Gemini 2.5 Flash para moderação do fórum.
 * @exports handleModerateRequest
 */
import { CORS_HEADERS, jsonResponse } from '../lib/http.js';

const CPF_REGEX = /\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/;
const CARD_REGEX = /\b(?:\d[ -]*?){13,16}\b/;
const PHONE_REGEX = /(?:\+?\d{1,3}[\s.-]?)?(?:\(?\d{2,3}\)?[\s.-]?)\d{4,5}[\s.-]?\d{4}\b/;
const EMAIL_REGEX = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;

const SEVERE_TERMS_REGEX =
  /\b(filho da puta|fdp|desgraçado|arrombado|vagabundo|otário|idiota|imbecil|seu lixo|morra|se mate|retardado|macaco|viado|bicha|puta|caralho|porra|fuck you|motherfucker|bitch|asshole|kill yourself|kys|nigger|faggot|retard|slut|whore|hijueputa|hijo de puta|maricon|cabron|gilipollas|imbecil|muérete)\b/i;

const WARN_TERMS_REGEX =
  /\b(burro|calado|cala a boca|chato|inútil|stupid|shut up|loser|tonto|estúpido)\b/i;

function runDeterministicModeration(text) {
  const categories = [];
  if (CPF_REGEX.test(text)) categories.push('pii_cpf');
  if (CARD_REGEX.test(text)) categories.push('pii_card');
  if (PHONE_REGEX.test(text)) categories.push('pii_phone');
  if (EMAIL_REGEX.test(text)) categories.push('pii_email');

  if (categories.length > 0) {
    return {
      allowed: false,
      severity: 'block',
      categories,
      reasonPt:
        'Por segurança, não publique dados pessoais (CPF, cartão, telefone ou e-mail) no fórum.',
      engine: 'deterministic',
    };
  }

  if (SEVERE_TERMS_REGEX.test(text)) {
    return {
      allowed: false,
      severity: 'block',
      categories: ['harassment_profanity'],
      reasonPt:
        'Conteúdo bloqueado por linguagem ofensiva ou assédio. Mantenha o respeito na comunidade.',
      engine: 'deterministic',
    };
  }

  if (WARN_TERMS_REGEX.test(text)) {
    return {
      allowed: true,
      severity: 'warn',
      categories: ['mild_hostility'],
      reasonPt: 'Atenção ao tom da mensagem para manter um ambiente acolhedor.',
      engine: 'deterministic',
    };
  }

  return {
    allowed: true,
    severity: 'safe',
    categories: [],
    reasonPt: '',
    engine: 'deterministic',
  };
}

async function classifyWithGemini(text, language, context, apiKey) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
    apiKey,
  )}`;

  const prompt = [
    'Classify this language-learning forum message for safety.',
    'Return ONLY valid JSON with keys: severity ("safe"|"warn"|"block"), categories (string[]), reasonPt (string in Brazilian Portuguese).',
    'Block hate speech, harassment, sexual content, self-harm, scams, or PII leaks.',
    `Language: ${language || 'pt-BR'}, Context: ${context || 'forum'}`,
    `Message: ${text.slice(0, 1500)}`,
  ].join('\n');

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3500);

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0,
          responseMimeType: 'application/json',
        },
      }),
    });
    clearTimeout(timer);

    if (!res.ok) {
      clearTimeout(timer);
      return null;
    }
    const data = await res.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const parsed = JSON.parse(rawText);
    const severity =
      parsed?.severity === 'block' || parsed?.severity === 'warn' ? parsed.severity : 'safe';

    return {
      allowed: severity !== 'block',
      severity,
      categories: Array.isArray(parsed?.categories) ? parsed.categories.map(String) : [],
      reasonPt:
        typeof parsed?.reasonPt === 'string' && parsed.reasonPt.trim()
          ? parsed.reasonPt.trim()
          : severity === 'block'
            ? 'Mensagem bloqueada pela moderação automática.'
            : '',
      engine: 'gemini-2.5-flash',
    };
  } catch {
    clearTimeout(timer);
    return null;
  }
}

export async function handleModerateRequest(request, env) {
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }
  if (request.method !== 'POST') {
    return jsonResponse({ ok: false, error: 'Method not allowed' }, 405);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid JSON payload' }, 400);
  }

  if (body?.text !== undefined && body?.text !== null && typeof body.text !== 'string') {
    return jsonResponse({ ok: false, error: 'Invalid text' }, 400);
  }
  const text = String(body?.text || '').trim();
  if (text.length > 5000) return jsonResponse({ ok: false, error: 'Text exceeds 5000 characters' }, 400);
  if (body?.language !== undefined && (typeof body.language !== 'string' || body.language.length > 32)) {
    return jsonResponse({ ok: false, error: 'Invalid language' }, 400);
  }
  if (body?.context !== undefined && (typeof body.context !== 'string' || body.context.length > 120)) {
    return jsonResponse({ ok: false, error: 'Invalid context' }, 400);
  }
  if (!text) {
    return jsonResponse({
      ok: true,
      allowed: true,
      severity: 'safe',
      categories: [],
      reasonPt: '',
      engine: 'deterministic',
    });
  }

  const localResult = runDeterministicModeration(text);
  if (localResult.severity === 'block') {
    return jsonResponse({ ok: true, ...localResult });
  }

  const apiKey = (env?.GEMINI_API_KEY || '').trim();
  if (apiKey) {
    const aiResult = await classifyWithGemini(
      text,
      String(body?.language || ''),
      String(body?.context || ''),
      apiKey,
    );
    if (aiResult) {
      return jsonResponse({ ok: true, ...aiResult });
    }
  }

  return jsonResponse({ ok: true, ...localResult });
}
