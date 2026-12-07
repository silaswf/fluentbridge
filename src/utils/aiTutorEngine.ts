/**
 * @file src/utils/aiTutorEngine.ts
 * @description Utilitário aiTutorEngine da camada de lógica do FluentBridge.
 * @exports TutorReplyResult, generateDynamicUnitScenario, generateCustomAIScenario, generateDynamicOpeningVariation, generateTutorReply, parseSseGeminiChunk, extractPartialReplyEnFromJsonStream
 */
import {
  CLOUD_GEMINI_PROXY_TOKEN,
  DEFAULT_BACKEND_API_URL,
} from '../config/appConfig';
import {
  AI_TUTOR_SCENARIOS,
  UNIT_ROLEPLAY_ANGLES,
  type UnitRoleplayAngle,
} from '../data/tutorScenarios';
import type {
  AITutorScenario,
  CEFRLevel,
  LanguageCode,
  Topic,
  TutorMessage,
} from '../types/learning';
import { getSupabaseAccessToken } from './cloudSync';
import { isImmersionLevel } from './immersion';
import { isTutorPedagogyActive } from '../config/curriculumFlags';
import {
  classifyError,
  type AcousticEvidence,
  type ErrorTag,
} from './tutor/errorTaxonomy';
import type { SemanticEvaluatorSignal } from './tutor/tutorMissionRubric';
import {
  buildTutorPrompt,
  buildTutorSystemInstruction,
  type TutorPromptContext,
} from './tutor/tutorPromptBuilder';

export { AI_TUTOR_SCENARIOS, UNIT_ROLEPLAY_ANGLES, type UnitRoleplayAngle };

export interface TutorReplyResult {
  replyEn: string;
  replyPt: string;
  feedbackPt: string;
  correctedEn?: string;
  suggestions: string[];
  usedGemini: boolean;
  /** F8 — campos pedagógicos opcionais (preenchidos somente quando `CURRICULUM_FLAGS.tutorPedagogy` está ativo). */
  errorTags?: ErrorTag[];
  targetWordsUsed?: string[];
  targetWordsMissed?: string[];
  missionProgress?: number;
  missionEvaluation?: SemanticEvaluatorSignal;
}

interface MistakeRule {
  pattern: RegExp;
  feedbackPt: string;
  fix: (text: string) => string;
}

const BRAZILIAN_MISTAKE_RULES: MistakeRule[] = [
  {
    pattern: /\bi have \d+ years\b/i,
    feedbackPt:
      'Dica: Em inglês, idade usa o verbo TO BE ("I am ... years old"), nunca "I have ... years".',
    fix: (t) => t.replace(/\bi have (\d+) years(\s+old)?\b/i, "I'm $1 years old"),
  },
  {
    pattern: /\bi want\b/i,
    feedbackPt:
      'Dica de cortesia: em pedidos e atendimentos, troque "I want" por "I\'d like" para soar mais educado.',
    fix: (t) => t.replace(/\bi want\b/i, "I'd like"),
  },
  {
    pattern: /\bluggages\b/i,
    feedbackPt: 'Atenção: "luggage" é incontável em inglês! Nunca coloque "-s".',
    fix: (t) => t.replace(/\bluggages\b/gi, 'luggage'),
  },
  {
    pattern: /\binformations\b/i,
    feedbackPt: 'Atenção: "information" nunca recebe "-s" em inglês.',
    fix: (t) => t.replace(/\binformations\b/gi, 'information'),
  },
  {
    pattern: /\bpretend to\b/i,
    feedbackPt:
      'Falso cognato! "Pretend" significa fingir. Para "pretender", use "intend to".',
    fix: (t) => t.replace(/\bpretend to\b/gi, 'intend to'),
  },
  {
    pattern: /\bdepends of\b/i,
    feedbackPt: 'Preposição: em inglês dizemos "depend ON", não "depend of".',
    fix: (t) => t.replace(/\bdepends of\b/gi, 'depends on'),
  },
  {
    pattern: /\bi'm agree\b|\bi am agree\b/i,
    feedbackPt: '"Agree" é verbo, não adjetivo! Diga apenas "I agree".',
    fix: (t) => t.replace(/\b(i'm|i am) agree\b/gi, 'I agree'),
  },
  {
    pattern: /\bembarazada\b/i,
    feedbackPt:
      'Falso amigo em espanhol! "Embarazada" significa grávida; para vergonha use "me da vergüenza".',
    fix: (t) => t.replace(/\bestoy embarazada\b/gi, 'me da vergüenza'),
  },
  {
    pattern: /\bje veux\b/i,
    feedbackPt:
      'Em francês, "Je veux" soa seco em atendimentos; prefira "Je voudrais..."!',
    fix: (t) => t.replace(/\bje veux\b/gi, 'Je voudrais'),
  },
  {
    pattern: /\bich will\b/i,
    feedbackPt:
      'Em alemão, "Ich will" em pedidos soa abrupto; prefira "Ich möchte..."!',
    fix: (t) => t.replace(/\bich will\b/gi, 'Ich möchte'),
  },
];

const LANG_NAME_EN: Record<LanguageCode, string> = {
  en: 'English',
  es: 'Spanish',
  fr: 'French',
  it: 'Italian',
  de: 'German',
  ru: 'Russian',
  ja: 'Japanese',
  zh: 'Mandarin Chinese',
  ar: 'Arabic',
  nl: 'Dutch',
  af: 'Afrikaans',
  sv: 'Swedish',
  tr: 'Turkish',
  he: 'Hebrew',
  nb: 'Norwegian Bokmål',
  da: 'Danish',
  pt: 'Portuguese (Brazil & Portugal)',
};

function analyzeStudentInput(
  text: string,
  lang: LanguageCode,
  level: CEFRLevel,
): { feedbackPt: string; correctedEn?: string } {
  const trimmed = text.trim();
  for (const rule of BRAZILIAN_MISTAKE_RULES) {
    if (rule.pattern.test(trimmed)) {
      return {
        feedbackPt: rule.feedbackPt,
        correctedEn: rule.fix(trimmed),
      };
    }
  }

  const wordCount = trimmed.split(/\s+/).filter(Boolean).length;
  if (isImmersionLevel(level)) {
    const immersionFeedback: Record<LanguageCode, string> = {
      en: wordCount <= 3
        ? 'Good quick reply—try expanding with a concrete reason or follow-up question.'
        : 'Natural flow! Keep using connectors and nuanced phrasing to deepen the exchange.',
      es: wordCount <= 3
        ? 'Buena respuesta breve; intenta ampliarla con un matiz o una pregunta de seguimiento.'
        : '¡Excelente naturalidad! Sigue conectando ideas con precisión.',
      fr: wordCount <= 3
        ? 'Bonne réponse rapide ; essayez de développer avec une justification ou une question.'
        : 'Très naturel ! Continuez à nuancer vos propos avec des connecteurs.',
      it: wordCount <= 3
        ? 'Buona risposta rapida; prova ad aggiungere una motivazione o una domanda.'
        : 'Ottima fluidità! Continua a collegare le idee con naturalezza.',
      de: wordCount <= 3
        ? 'Gute kurze Antwort – baue gern eine Begründung oder Rückfrage ein.'
        : 'Sehr natürlich! Nutze weiterhin klare Nebensätze und Konnektoren.',
      ru: wordCount <= 3
        ? 'Хороший краткий ответ! Попробуйте добавить причину или встречный вопрос.'
        : 'Очень естественно! Продолжайте использовать связки и точные падежные формы.',
      ja: wordCount <= 3
        ? '自然な短い返答ですね！理由や相手への質問も一言添えてみましょう。'
        : 'とても自然な流れです！接続詞や敬語のニュアンスもよく使えています。',
      zh: wordCount <= 3
        ? '简短回答很自然！试着补充一个原因或反问句，让对话更深入。'
        : '表达非常地道流畅！继续保持准确的声调词序和关联词。',
      ar: wordCount <= 3
        ? 'إجابة قصيرة جيدة! حاول توسيعها بسبب أو سؤال متابعة.'
        : 'أسلوب طبيعي جداً! واصل استخدام الروابط والتعبيرات الدقيقة.',
      nl: wordCount <= 3
        ? 'Goede korte reactie! Probeer uit te breiden met een reden of vervolgvraag.'
        : 'Natuurlijke stijl! Blijf voegwoorden en nuance gebruiken.',
      af: wordCount <= 3
        ? 'Goeie kort antwoord! Probeer om dit uit te brei met ’n rede of opvolgvraag.'
        : 'Baie natuurlik! Hou aan om goeie skakelwoorde te gebruik.',
      sv: wordCount <= 3
        ? 'Bra kort svar! Försök att utveckla med en orsak eller följdfråga.'
        : 'Mycket naturligt flöde! Fortsätt använda tydliga sambandsord.',
      tr: wordCount <= 3
        ? 'Güzel kısa cevap! Bir neden veya takip sorusu ekleyerek genişletmeyi dene.'
        : 'Çok doğal bir akış! Bağlaçları ve ek uyumunu akıcı biçimde kullanıyorsun.',
      he: wordCount <= 3
        ? 'תשובה קצרה יפה! נסו להרחיב עם סיבה או שאלת המשך.'
        : 'זרימה טבעית מאוד! המשיכו להשתמש במילות קישור מדויקות.',
      nb: wordCount <= 3
        ? 'Fint kort svar! Prøv å utdype med en begrunnelse eller et oppfølgingsspørsmål.'
        : 'Veldig naturlig flyt! Fortsett å bruke tydelige bindeord og V2-ordstilling.',
      da: wordCount <= 3
        ? 'Fint kort svar! Prøv at uddybe med en begrundelse eller et opfølgningsspørgsmål.'
        : 'Meget naturligt flow! Fortsæt med at bruge gode bindeord.',
      pt: wordCount <= 3
        ? 'Boa resposta curta! Tente desenvolver com um motivo ou uma pergunta de acompanhamento.'
        : 'Fluxo muito natural! Continue usando conectores variados e registro adequado.',
    };
    return { feedbackPt: immersionFeedback[lang] };
  }

  if (wordCount <= 3) {
    return {
      feedbackPt:
        'Boa resposta rápida! Tente expandir com um motivo ou uma pergunta de volta para praticar fluência.',
    };
  }
  if (/\?$/.test(trimmed)) {
    return {
      feedbackPt: 'Ótima pergunta natural! Manter o diálogo ativo acelera sua fluência.',
    };
  }
  return {
    feedbackPt: 'Boa construção! Continue mantendo o tom natural e respondendo ao contexto.',
  };
}

function buildMultiLangLocalFallbackTurn(
  scenario: AITutorScenario,
  userText: string,
  turnCount: number,
): Omit<TutorReplyResult, 'feedbackPt' | 'correctedEn' | 'usedGemini'> {
  const lang = scenario.languageCode ?? 'en';
  const askedQuestion = /\?$/.test(userText.trim());
  const isClosing = turnCount >= 3;

  const bank: Record<
    LanguageCode,
    {
      askReply: string;
      askReplyPt: string;
      followReply: string;
      followReplyPt: string;
      closeReply: string;
      closeReplyPt: string;
      suggestions: string[];
    }
  > = {
    en: {
      askReply:
        'Great question! Yes, we can certainly arrange that. Which option works best for your schedule?',
      askReplyPt:
        'Ótima pergunta! Sim, certamente podemos organizar isso. Qual opção funciona melhor para a sua agenda?',
      followReply:
        'That makes total sense. Could you clarify one small detail so we get everything right?',
      followReplyPt:
        'Faz todo sentido. Você poderia esclarecer um pequeno detalhe para deixarmos tudo certo?',
      closeReply:
        'Perfect, everything is confirmed on my end! Thanks for practicing—feel free to add anything else.',
      closeReplyPt:
        'Perfeito, tudo confirmado por aqui! Obrigado por praticar — fique à vontade para acrescentar algo.',
      suggestions: [
        'That works for me! Could we confirm the exact time?',
        'Just to double-check, is there anything else I should prepare?',
        'Thank you very much for your help today!',
      ],
    },
    es: {
      askReply:
        '¡Muy buena pregunta! Por supuesto, podemos organizarlo así. ¿Qué alternativa prefieres?',
      askReplyPt:
        'Ótima pergunta! Com certeza podemos organizar assim. Qual alternativa você prefere?',
      followReply:
        'Entiendo perfectamente. ¿Podrías darme un detalle más para dejarlo todo listo?',
      followReplyPt:
        'Entendo perfeitamente. Poderia me dar mais um detalhe para deixar tudo pronto?',
      closeReply:
        '¡Perfecto, queda todo confirmado! Muchas gracias por tu amabilidad.',
      closeReplyPt:
        'Perfeito, fica tudo confirmado! Muito obrigado pela gentileza.',
      suggestions: [
        '¡Genial! ¿Me confirmas el horario exacto, por favor?',
        'Para estar seguro, ¿necesito llevar algún documento?',
        '¡Muchas gracias por tu ayuda!',
      ],
    },
    fr: {
      askReply:
        'Excellente question ! Bien sûr, c’est tout à fait possible. Quelle option préférez-vous ?',
      askReplyPt:
        'Excelente pergunta! Claro, é totalmente possível. Qual opção você prefere?',
      followReply:
        'Je comprends très bien. Pourriez-vous préciser un petit détail afin que tout soit parfait ?',
      followReplyPt:
        'Entendo muito bem. Poderia precisar um pequeno detalhe para que tudo fique perfeito?',
      closeReply:
        'Parfait, tout est bien noté ! Merci beaucoup et très bonne journée !',
      closeReplyPt:
        'Perfeito, tudo anotado! Muito obrigado e ótimo dia!',
      suggestions: [
        'Très bien ! Pouvez-vous me confirmer l’horaire exact ?',
        'Juste pour vérifier, y a-t-il autre chose à prévoir ?',
        'Merci beaucoup pour votre aide !',
      ],
    },
    it: {
      askReply:
        'Ottima domanda! Certamente possiamo organizzarlo. Quale soluzione preferisce?',
      askReplyPt:
        'Ótima pergunta! Certamente podemos organizar isso. Qual solução prefere?',
      followReply:
        'Capisco perfettamente. Potrebbe chiarire un piccolo dettaglio così confermiamo tutto?',
      followReplyPt:
        'Entendo perfeitamente. Poderia esclarecer um pequeno detalhe para confirmarmos tudo?',
      closeReply:
        'Perfetto, è tutto confermato! Grazie mille e buona giornata!',
      closeReplyPt:
        'Perfeito, está tudo confirmado! Muito obrigado e bom dia!',
      suggestions: [
        'Perfetto! Mi può confermare l’orario preciso?',
        'Giusto per sicurezza, serve qualcos’altro?',
        'Grazie mille per la disponibilità!',
      ],
    },
    de: {
      askReply:
        'Gute Frage! Ja, das lässt sich problemlos einrichten. Welche Option passt Ihnen besser?',
      askReplyPt:
        'Boa pergunta! Sim, isso pode ser ajustado sem problemas. Qual opção funciona melhor?',
      followReply:
        'Das verstehe ich gut. Könnten Sie noch ein kleines Detail präzisieren, damit alles passt?',
      followReplyPt:
        'Entendo bem. Poderia precisar um pequeno detalhe para que tudo dê certo?',
      closeReply:
        'Perfekt, dann ist alles bestätigt! Vielen Dank und einen schönen Tag noch!',
      closeReplyPt:
        'Perfeito, então está tudo confirmado! Muito obrigado e ótimo dia!',
      suggestions: [
        'Das passt mir gut! Könnten wir die genaue Uhrzeit bestätigen?',
        'Nur zur Sicherheit: Brauche ich noch etwas Bestimmtes?',
        'Vielen Dank für Ihre Hilfe!',
      ],
    },
    ru: {
      askReply:
        'Отличный вопрос! Да, мы легко можем это организовать. Какой вариант вам удобнее?',
      askReplyPt:
        'Ótima pergunta! Sim, podemos organizar isso facilmente. Qual opção é melhor para você?',
      followReply:
        'Понимаю. Не могли бы вы уточнить ещё одну небольшую деталь, чтобы всё прошло идеально?',
      followReplyPt:
        'Entendo. Poderia esclarecer mais um pequeno detalhe para que tudo saia perfeito?',
      closeReply:
        'Прекрасно, всё подтверждено! Большое спасибо за практику и хорошего дня!',
      closeReplyPt:
        'Perfeito, tudo confirmado! Muito obrigado pela prática e tenha um ótimo dia!',
      suggestions: [
        'Мне это отлично подходит! Подскажите точное время, пожалуйста?',
        'На всякий случай: нужно ли мне подготовить что-то ещё?',
        'Большое спасибо за помощь!',
      ],
    },
    ja: {
      askReply:
        'いい質問ですね！はい、もちろん調整できます。どの時間帯が一番ご都合がよいですか？',
      askReplyPt:
        'Ótima pergunta! Sim, claro que podemos ajustar. Qual horário é melhor para você?',
      followReply:
        'よく分かりました。念のため、もう一つだけ詳しい点を確認してもよろしいですか？',
      followReplyPt:
        'Entendi bem. Por garantia, poderia confirmar só mais um detalhe?',
      closeReply:
        '完璧です、すべて確認できました！本日はありがとうございました。良い一日を！',
      closeReplyPt:
        'Perfeito, tudo confirmado! Muito obrigado por hoje e tenha um ótimo dia!',
      suggestions: [
        'それで大丈夫です！正確な時間を確認できますか？',
        '念のため、他に準備しておくものはありますか？',
        'ご丁寧な対応、本当にありがとうございます！',
      ],
    },
    zh: {
      askReply:
        '问得好！没问题，我们可以这样安排。您觉得哪个时间或方案更合适？',
      askReplyPt:
        'Ótima pergunta! Sem problemas, podemos organizar assim. Qual horário ou opção prefere?',
      followReply:
        '我完全明白。为了确保万无一失，您能再补充说明一个小细节吗？',
      followReplyPt:
        'Entendo perfeitamente. Para garantir tudo certo, poderia esclarecer mais um detalhe?',
      closeReply:
        '太好了，这边已经全部确认！非常感谢您的配合，祝您今天愉快！',
      closeReplyPt:
        'Ótimo, tudo confirmado por aqui! Muito obrigado pela colaboração e tenha um excelente dia!',
      suggestions: [
        '这个安排很合适！能再确认一下具体时间吗？',
        '为了保险起见，我还需要提前准备什么吗？',
        '非常感谢您的帮助！',
      ],
    },
    ar: {
      askReply: 'سؤال ممتاز! نعم، يمكننا ترتيب ذلك بكل سرور. أي موعد يناسبك أكثر؟',
      askReplyPt: 'Ótima pergunta! Sim, podemos organizar isso com prazer. Qual horário funciona melhor?',
      followReply: 'فهمت تماماً. هل يمكنك توضيح تفصيل صغير حتى نؤكد كل شيء بدقة؟',
      followReplyPt: 'Entendi perfeitamente. Poderia esclarecer um pequeno detalhe para confirmarmos tudo?',
      closeReply: 'ممتاز، تم تأكيد كل شيء! شكراً جزيلاً على الممارسة وأتمنى لك يوماً سعيداً!',
      closeReplyPt: 'Excelente, tudo confirmado! Muito obrigado pela prática e tenha um ótimo dia!',
      suggestions: [
        'هذا يناسبني تماماً! هل يمكننا تأكيد الوقت الدقيق؟',
        'للتأكد فقط، هل أحتاج إلى تجهيز أي شيء آخر؟',
        'شكراً جزيلاً على مساعدتك اليوم!',
      ],
    },
    nl: {
      askReply: 'Goede vraag! Ja, dat kunnen we zeker regelen. Welk tijdstip past u het best?',
      askReplyPt: 'Boa pergunta! Sim, com certeza podemos organizar isso. Qual horário é melhor?',
      followReply: 'Dat begrijp ik helemaal. Kunt u nog één klein detail verduidelijken zodat alles klopt?',
      followReplyPt: 'Entendo perfeitamente. Poderia esclarecer mais um pequeno detalhe para ficar tudo certo?',
      closeReply: 'Perfect, alles staat genoteerd en bevestigd! Hartelijk dank en een fijne dag verder!',
      closeReplyPt: 'Perfeito, tudo anotado e confirmado! Muito obrigado e ótimo dia!',
      suggestions: [
        'Dat komt mij goed uit! Kunnen we de exacte tijd bevestigen?',
        'Voor de zekerheid: moet ik nog iets meenemen?',
        'Hartelijk dank voor uw hulp vandaag!',
      ],
    },
    af: {
      askReply: 'Goeie vraag! Ja, ons kan dit beslis so reël. Watter tyd pas jou die beste?',
      askReplyPt: 'Boa pergunta! Sim, certamente podemos organizar assim. Qual horário é melhor?',
      followReply: 'Ek verstaan heeltemal. Kan jy net een klein detail bevestig sodat alles reg is?',
      followReplyPt: 'Entendo perfeitamente. Pode confirmar apenas um pequeno detalhe para ficar tudo certo?',
      closeReply: 'Uitstekend, alles is bevestig! Baie dankie vir die gesprek en geniet jou dag!',
      closeReplyPt: 'Excelente, tudo confirmado! Muito obrigado pela conversa e aproveite o dia!',
      suggestions: [
        'Dit werk goed vir my! Kan ons die presiese tyd bevestig?',
        'Net om seker te maak: moet ek enigiets anders voorberei?',
        'Baie dankie vir jou hulp vandag!',
      ],
    },
    sv: {
      askReply: 'Bra fråga! Ja, det kan vi absolut ordna. Vilken tid passar dig bäst?',
      askReplyPt: 'Boa pergunta! Sim, podemos organizar isso com certeza. Qual horário é melhor?',
      followReply: 'Jag förstår precis. Skulle du kunna förtydliga en liten detalj så att allt blir rätt?',
      followReplyPt: 'Entendo perfeitamente. Poderia esclarecer um pequeno detalhe para ficar tudo certo?',
      closeReply: 'Perfekt, då är allt bekräftat! Tack så mycket för samtalet och ha en fin dag!',
      closeReplyPt: 'Perfeito, tudo confirmado! Muito obrigado pela conversa e tenha um ótimo dia!',
      suggestions: [
        'Det passar mig utmärkt! Kan vi bekräfta exakt tid?',
        'Bara för säkerhets skull: behöver jag förbereda något mer?',
        'Tack så mycket för hjälpen idag!',
      ],
    },
    tr: {
      askReply: 'Harika soru! Evet, bunu kesinlikle ayarlayabiliriz. Hangi saat senin için en uygun?',
      askReplyPt: 'Ótima pergunta! Sim, podemos organizar isso com certeza. Qual horário é melhor para você?',
      followReply: 'Tam olarak anlıyorum. Her şeyin net olması için küçük bir ayrıntıyı açıklayabilir misin?',
      followReplyPt: 'Entendo perfeitamente. Poderia esclarecer um pequeno detalhe para ficar tudo certo?',
      closeReply: 'Harika, o zaman her şey onaylandı! Sohbet için çok teşekkürler ve iyi günler!',
      closeReplyPt: 'Perfeito, tudo confirmado! Muito obrigado pela conversa e tenha um ótimo dia!',
      suggestions: [
        'Benim için çok uygun! Kesin saati teyit edebilir miyiz?',
        'Emin olmak için soruyorum: başka bir şey hazırlamam gerekiyor mu?',
        'Bugünkü yardımınız için çok teşekkür ederim!',
      ],
    },
    he: {
      askReply: 'שאלה מצוינת! כן, בהחלט נוכל לסדר את זה. איזו שעה הכי נוחה לך?',
      askReplyPt: 'Ótima pergunta! Sim, podemos organizar isso com certeza. Qual horário é melhor?',
      followReply: 'אני מבין לגמרי. תוכל/י להבהיר פרט קטן כדי שהכול יהיה מדויק?',
      followReplyPt: 'Entendo perfeitamente. Poderia esclarecer um pequeno detalhe para ficar tudo certo?',
      closeReply: 'מעולה, אז הכול מאושר! תודה רבה על השיחה ויום נפלא!',
      closeReplyPt: 'Perfeito, tudo confirmado! Muito obrigado pela conversa e tenha um ótimo dia!',
      suggestions: [
        'זה מתאים לי מאוד! אפשר לאשר את השעה המדויקת?',
        'רק כדי להיות בטוח: צריך להכין עוד משהו?',
        'תודה רבה על העזרה היום!',
      ],
    },
    nb: {
      askReply: 'Godt spørsmål! Ja, det kan vi absolutt ordne. Hvilket tidspunkt passer best for deg?',
      askReplyPt: 'Boa pergunta! Sim, podemos organizar isso com certeza. Qual horário é melhor?',
      followReply: 'Jeg forstår godt. Kan du utdype en liten detalj slik at alt blir helt riktig?',
      followReplyPt: 'Entendo perfeitamente. Poderia esclarecer um pequeno detalhe para ficar tudo certo?',
      closeReply: 'Perfekt, da er alt bekreftet! Tusen takk for samtalen og ha en fin dag!',
      closeReplyPt: 'Perfeito, tudo confirmado! Muito obrigado pela conversa e tenha um ótimo dia!',
      suggestions: [
        'Det passer meg veldig bra! Kan vi bekrefte nøyaktig tidspunkt?',
        'Bare for sikkerhets skyld: trenger jeg å forberede noe mer?',
        'Tusen takk for hjelpen i dag!',
      ],
    },
    da: {
      askReply: 'Godt spørgsmål! Ja, det kan vi helt sikkert arrangere. Hvilket tidspunkt passer dig bedst?',
      askReplyPt: 'Boa pergunta! Sim, podemos organizar isso com certeza. Qual horário é melhor?',
      followReply: 'Jeg forstår det godt. Kunne du uddybe en lille detalje, så alt bliver helt rigtigt?',
      followReplyPt: 'Entendo perfeitamente. Poderia esclarecer um pequeno detalhe para ficar tudo certo?',
      closeReply: 'Perfekt, så er alt bekræftet! Mange tak for samtalen og hav en rigtig god dag!',
      closeReplyPt: 'Perfeito, tudo confirmado! Muito obrigado pela conversa e tenha um ótimo dia!',
      suggestions: [
        'Det passer mig rigtig fint! Kan vi bekræfte det præcise tidspunkt?',
        'Bare for en sikkerheds skyld: skal jeg forberede andet?',
        'Tusind tak for hjælpen i dag!',
      ],
    },
    pt: {
      askReply: 'Ótima pergunta! Sim, podemos ajustar isso facilmente. Qual opção funciona melhor para você?',
      askReplyPt: 'Great question! Yes, we can easily arrange that. Which option works best for you?',
      followReply: 'Entendi perfeitamente. Você poderia confirmar só mais um detalhe para deixarmos tudo certo?',
      followReplyPt: 'Got it completely. Could you confirm just one more detail so everything is set?',
      closeReply: 'Perfeito, tudo confirmado! Muito obrigado pela conversa e tenha um ótimo dia!',
      closeReplyPt: 'Perfect, everything is confirmed! Thank you so much for chatting and have a great day!',
      suggestions: [
        'Ficou ótimo para mim! Podemos confirmar o horário exato?',
        'Só para garantir: preciso preparar mais alguma coisa?',
        'Muito obrigado pela ajuda hoje!',
      ],
    },
  };

  const entry = bank[lang] ?? bank.en;
  if (isClosing) {
    return {
      replyEn: entry.closeReply,
      replyPt: isImmersionLevel(scenario.level) ? entry.closeReply : entry.closeReplyPt,
      suggestions: entry.suggestions,
    };
  }
  if (askedQuestion) {
    return {
      replyEn: entry.askReply,
      replyPt: isImmersionLevel(scenario.level) ? entry.askReply : entry.askReplyPt,
      suggestions: entry.suggestions,
    };
  }
  return {
    replyEn: entry.followReply,
    replyPt: isImmersionLevel(scenario.level) ? entry.followReply : entry.followReplyPt,
    suggestions: entry.suggestions,
  };
}

export function parseSseGeminiChunk(line: string): string {
  const trimmed = line.trim();
  if (!trimmed.startsWith('data:')) return '';
  const jsonStr = trimmed.slice(5).trim();
  if (!jsonStr || jsonStr === '[DONE]') return '';
  try {
    const parsed = JSON.parse(jsonStr) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    return parsed?.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
  } catch {
    return '';
  }
}

export function extractPartialReplyEnFromJsonStream(rawBuffer: string): string | null {
  const keyMatch = /"replyEn"\s*:\s*"/.exec(rawBuffer);
  if (!keyMatch) return null;
  let i = keyMatch.index + keyMatch[0].length;
  let out = '';
  while (i < rawBuffer.length) {
    const ch = rawBuffer[i];
    if (ch === '\\') {
      if (i + 1 >= rawBuffer.length) break;
      const next = rawBuffer[i + 1];
      if (next === 'n') out += '\n';
      else if (next === 'r') out += '\r';
      else if (next === 't') out += '\t';
      else out += next;
      i += 2;
      continue;
    }
    if (ch === '"') break;
    out += ch;
    i++;
  }
  return out.length > 0 ? out : null;
}

async function callGeminiJsonStream<T>(
  prompt: string,
  apiKey: string | undefined,
  onDeltaText?: (accumulatedRaw: string) => void,
): Promise<T | null> {
  const cleanKey = (apiKey ?? '').trim();
  const useCloudProxy =
    cleanKey === CLOUD_GEMINI_PROXY_TOKEN || cleanKey.length === 0;
  if (!useCloudProxy || DEFAULT_BACKEND_API_URL.trim().length === 0) {
    return callGeminiJson<T>(prompt, apiKey);
  }

  const streamEndpoint = `${DEFAULT_BACKEND_API_URL.replace(/\/+$/, '')}/api/gemini-tutor?stream=1`;
  const bodyPayload = {
    stream: true,
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: {
      temperature: 0.85,
      responseMimeType: 'application/json',
    },
  };

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 18_000);

  try {
    let token: string | null = null;
    try {
      token = await getSupabaseAccessToken();
    } catch {
      token = null;
    }
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (token) headers.Authorization = `Bearer ${token}`;

    const res = await fetch(streamEndpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify(bodyPayload),
      signal: controller.signal,
    });

    if (!res.ok) {
      return callGeminiJson<T>(prompt, apiKey);
    }

    const contentType = res.headers.get('content-type') ?? '';
    if (!contentType.includes('text/event-stream') || !res.body) {
      const data = (await res.json()) as {
        candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
      };
      const rawJson = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      return rawJson ? (JSON.parse(rawJson) as T) : null;
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let sseBuffer = '';
    let accumulatedJson = '';

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      sseBuffer += decoder.decode(value, { stream: true });
      const lines = sseBuffer.split(/\r?\n/);
      sseBuffer = lines.pop() ?? '';
      for (const line of lines) {
        const piece = parseSseGeminiChunk(line);
        if (piece) {
          accumulatedJson += piece;
          onDeltaText?.(accumulatedJson);
        }
      }
    }

    if (sseBuffer.trim()) {
      const piece = parseSseGeminiChunk(sseBuffer);
      if (piece) {
        accumulatedJson += piece;
        onDeltaText?.(accumulatedJson);
      }
    }

    if (!accumulatedJson.trim()) {
      return callGeminiJson<T>(prompt, apiKey);
    }
    return JSON.parse(accumulatedJson) as T;
  } catch {
    return callGeminiJson<T>(prompt, apiKey);
  } finally {
    clearTimeout(timeoutId);
  }
}

async function callGeminiJson<T>(
  prompt: string,
  apiKey?: string,
): Promise<T | null> {
  const models = ['gemini-3.8-flash', 'gemini-2.5-flash'];
  const cleanKey = (apiKey ?? '').trim();
  const useCloudProxy =
    cleanKey === CLOUD_GEMINI_PROXY_TOKEN || cleanKey.length === 0;
  const proxyEndpoint = `${DEFAULT_BACKEND_API_URL.replace(/\/+$/, '')}/api/gemini-tutor`;

  const bodyPayload = {
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: {
      temperature: 0.85,
      responseMimeType: 'application/json',
    },
  };

  type GeminiCandidateResp = {
    candidates?: Array<{
      content?: { parts?: Array<{ text?: string }> };
    }>;
  };
  let data: GeminiCandidateResp | null = null;

  try {
    if (useCloudProxy && DEFAULT_BACKEND_API_URL.trim().length > 0) {
      let token: string | null = null;
      try {
        token = await getSupabaseAccessToken();
      } catch {
        token = null;
      }
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (token) headers.Authorization = `Bearer ${token}`;

      const res = await fetch(proxyEndpoint, {
        method: 'POST',
        headers,
        body: JSON.stringify(bodyPayload),
      });
      if (res.ok) {
        data = (await res.json()) as GeminiCandidateResp;
      }
    } else if (cleanKey.length > 10) {
      for (const model of models) {
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
          cleanKey,
        )}`;
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(bodyPayload),
        });
        if (res.ok) {
          data = (await res.json()) as GeminiCandidateResp;
          break;
        }
      }
      if (!data && DEFAULT_BACKEND_API_URL.trim().length > 0) {
        const fallbackRes = await fetch(proxyEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(bodyPayload),
        });
        if (fallbackRes.ok) {
          data = (await fallbackRes.json()) as GeminiCandidateResp;
        }
      }
    }

    const rawJson = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawJson) return null;
    return JSON.parse(rawJson) as T;
  } catch {
    return null;
  }
}

export async function generateDynamicUnitScenario(
  topic: Topic,
  angle: UnitRoleplayAngle,
  apiKey?: string,
): Promise<{ scenario: AITutorScenario; usedGemini: boolean }> {
  const lang = topic.languageCode ?? 'en';
  const targetLangName = LANG_NAME_EN[lang];
  const immersion = isImmersionLevel(topic.level);
  const instructionLang = immersion ? targetLangName : 'Brazilian Portuguese';
  const topicTitle = immersion ? topic.titleEn : topic.titlePt;

  const prompt = `You are designing a fresh, unscripted, engaging ${targetLangName} roleplay scenario for a Brazilian learner at CEFR ${topic.level}.
Unit Topic: "${topicTitle}" (${topic.titleEn}) — ${topic.subtitle}
Key tips in unit: ${topic.topicTipsSummary.join(' | ')}
Roleplay Angle: "${angle.labelEn}" — ${angle.promptDirective}

IMPORTANT RULES:
- Make it vivid, specific, and NEVER generic or repetitive. Include a concrete setting (city/place) and a realistic twist.
- Write titlePt, personaRole, settingPt, and goalsPt in ${instructionLang}.
- Write openingEn and initialSuggestions in natural ${targetLangName} at CEFR ${topic.level}.
- Write openingPt in ${immersion ? targetLangName : 'Brazilian Portuguese'}.

Return ONLY valid JSON:
{
  "titlePt": "Scenario title in ${instructionLang}",
  "titleEn": "Scenario title in ${targetLangName}",
  "personaName": "Realistic local name + role title",
  "personaRole": "Short character bio in ${instructionLang}",
  "settingPt": "2-sentence vivid situation + unexpected twist in ${instructionLang}",
  "goalsPt": ["Goal 1 in ${instructionLang}", "Goal 2", "Goal 3"],
  "openingEn": "Natural opening line in ${targetLangName}",
  "openingPt": "${immersion ? `Same or brief paraphrase in ${targetLangName}` : 'Natural Brazilian Portuguese translation of openingEn'}",
  "initialSuggestions": ["3 natural ${targetLangName} responses the student can say"]
}`;

  const parsed = await callGeminiJson<{
    titlePt?: string;
    titleEn?: string;
    personaName?: string;
    personaRole?: string;
    settingPt?: string;
    goalsPt?: string[];
    openingEn?: string;
    openingPt?: string;
    initialSuggestions?: string[];
  }>(prompt, apiKey);

  if (parsed?.openingEn && parsed?.titlePt) {
    return {
      usedGemini: true,
      scenario: {
        id: `dyn-unit-${topic.id}-${angle.id}-${Date.now()}`,
        languageCode: lang,
        titlePt: parsed.titlePt,
        titleEn: parsed.titleEn || topic.titleEn,
        level: topic.level,
        personaName: parsed.personaName || 'Local Partner',
        personaRole: parsed.personaRole || angle.labelPt,
        settingPt: parsed.settingPt || angle.descriptionPt,
        goalsPt:
          Array.isArray(parsed.goalsPt) && parsed.goalsPt.length > 0
            ? parsed.goalsPt.slice(0, 3)
            : [angle.descriptionPt],
        openingEn: parsed.openingEn,
        openingPt: parsed.openingPt || parsed.openingEn,
        initialSuggestions:
          Array.isArray(parsed.initialSuggestions) &&
          parsed.initialSuggestions.length > 0
            ? parsed.initialSuggestions.slice(0, 3)
            : [topic.titleEn],
      },
    };
  }

  // Smart fallback anchored to the unit
  const speakStep = topic.steps.find((s) => s.type === 'speaking');
  const samplePhrase =
    speakStep?.type === 'speaking' ? speakStep.targetSentence : topic.titleEn;
  const fallbackOpenings: Record<LanguageCode, string> = {
    en: `Hi! Let's jump right into "${topic.titleEn}" (${angle.labelEn}). Ready to handle this situation?`,
    es: `¡Hola! Practiquemos "${topic.titleEn}" (${angle.labelEn}). ¿Cómo responderías en esta situación?`,
    fr: `Bonjour ! Pratiquons « ${topic.titleEn} » (${angle.labelEn}). Comment réagiriez-vous ?`,
    it: `Ciao! Esercitiamoci su "${topic.titleEn}" (${angle.labelEn}). Come risponderesti in questa situazione?`,
    de: `Hallo! Lass uns „${topic.titleEn}“ (${angle.labelEn}) üben. Wie würdest du reagieren?`,
    ru: `Привет! Потренируем тему «${topic.titleEn}» (${angle.labelEn}). Как бы вы ответили в этой ситуации?`,
    ja: `こんにちは！「${topic.titleEn}」（${angle.labelEn}）のロールプレイを始めましょう。どう対応しますか？`,
    zh: `你好！我们来练习“${topic.titleEn}”（${angle.labelEn}）。在这种情境下你会怎么回应？`,
    ar: `مرحباً! لنتدرب على "${topic.titleEn}" (${angle.labelEn}). كيف ستتصرف في هذا الموقف؟`,
    nl: `Hallo! Laten we "${topic.titleEn}" (${angle.labelEn}) oefenen. Hoe zou je reageren?`,
    af: `Hallo! Kom ons oefen "${topic.titleEn}" (${angle.labelEn}). Hoe sou jy reageer?`,
    sv: `Hej! Låt oss öva på "${topic.titleEn}" (${angle.labelEn}). Hur skulle du reagera?`,
    tr: `Merhaba! "${topic.titleEn}" (${angle.labelEn}) üzerine pratik yapalım. Nasıl tepki verirdin?`,
    he: `שלום! בואו נתרגל את "${topic.titleEn}" (${angle.labelEn}). איך היית מגיב/ה?`,
    nb: `Hei! La oss øve på "${topic.titleEn}" (${angle.labelEn}). Hvordan ville du reagert?`,
    da: `Hej! Lad os øve på "${topic.titleEn}" (${angle.labelEn}). Hvordan ville du reagere?`,
    pt: `Olá! Vamos praticar "${topic.titleEn}" (${angle.labelEn}). Como você responderia nesta situação?`,
  };
  return {
    usedGemini: false,
    scenario: {
      id: `dyn-unit-${topic.id}-${angle.id}`,
      languageCode: lang,
      titlePt: `${topicTitle} · ${immersion ? angle.labelEn : angle.labelPt}`,
      titleEn: `${topic.titleEn} · ${angle.labelEn}`,
      level: topic.level,
      personaName: 'Tutor IA',
      personaRole: immersion ? angle.labelEn : angle.labelPt,
      settingPt: immersion ? angle.promptDirective : `${topic.subtitle} (${angle.descriptionPt})`,
      goalsPt: [
        immersion ? angle.descriptionPt : `Aplicar vocabulário de "${topicTitle}"`,
        immersion ? 'Respond naturally to the plot twist' : 'Reagir com naturalidade ao imprevisto',
      ],
      openingEn: fallbackOpenings[lang],
      openingPt: fallbackOpenings[lang],
      initialSuggestions: [samplePhrase],
    },
  };
}

export async function generateCustomAIScenario(
  userIdea: string,
  languageCode: LanguageCode,
  level: CEFRLevel,
  apiKey?: string,
): Promise<{ scenario: AITutorScenario; usedGemini: boolean }> {
  const targetLangName = LANG_NAME_EN[languageCode];
  const immersion = isImmersionLevel(level);
  const instructionLang = immersion
    ? targetLangName
    : languageCode === 'pt'
      ? 'English'
      : 'Brazilian Portuguese';
  const ideaText =
    userIdea.trim() ||
    'Create a surprising, fun, high-stakes everyday or professional situation for this learner.';

  const prompt = `Create a completely original, engaging ${targetLangName} roleplay scenario at CEFR ${level} for a Brazilian learner.
User's requested theme/idea: "${ideaText}"
Write titlePt, personaRole, settingPt, and goalsPt in ${instructionLang}.
Write openingEn and initialSuggestions in natural ${targetLangName}.
Write openingPt in ${immersion ? targetLangName : 'Brazilian Portuguese'}.

Return ONLY valid JSON:
{
  "titlePt": "...",
  "titleEn": "...",
  "personaName": "...",
  "personaRole": "...",
  "settingPt": "...",
  "goalsPt": ["...", "...", "..."],
  "openingEn": "...",
  "openingPt": "...",
  "initialSuggestions": ["...", "...", "..."]
}`;

  const parsed = await callGeminiJson<{
    titlePt?: string;
    titleEn?: string;
    personaName?: string;
    personaRole?: string;
    settingPt?: string;
    goalsPt?: string[];
    openingEn?: string;
    openingPt?: string;
    initialSuggestions?: string[];
  }>(prompt, apiKey);

  if (parsed?.openingEn && parsed?.titlePt) {
    return {
      usedGemini: true,
      scenario: {
        id: `custom-ai-${languageCode}-${Date.now()}`,
        languageCode,
        titlePt: parsed.titlePt,
        titleEn: parsed.titleEn || parsed.titlePt,
        level,
        personaName: parsed.personaName || 'IA Partner',
        personaRole: parsed.personaRole || 'Roleplay Dinâmico',
        settingPt: parsed.settingPt || ideaText,
        goalsPt:
          Array.isArray(parsed.goalsPt) && parsed.goalsPt.length > 0
            ? parsed.goalsPt.slice(0, 3)
            : ['Manter diálogo natural e fluente'],
        openingEn: parsed.openingEn,
        openingPt: parsed.openingPt || parsed.openingEn,
        initialSuggestions:
          Array.isArray(parsed.initialSuggestions) &&
          parsed.initialSuggestions.length > 0
            ? parsed.initialSuggestions.slice(0, 3)
            : ['Hello!'],
      },
    };
  }

  return generateDynamicUnitScenario(
    {
      id: `custom-${Date.now()}`,
      languageCode,
      titlePt: userIdea.trim() || 'Conversa Livre',
      titleEn: userIdea.trim() || 'Free Conversation',
      subtitle: ideaText,
      level,
      estimatedMinutes: 8,
      icon: 'Sparkles',
      color: '#4F46E5',
      topicTipsSummary: [],
      steps: [],
    },
    UNIT_ROLEPLAY_ANGLES[0],
    apiKey,
  );
}

export async function generateDynamicOpeningVariation(
  scenario: AITutorScenario,
  apiKey?: string,
): Promise<AITutorScenario> {
  const lang = scenario.languageCode ?? 'en';
  const targetLangName = LANG_NAME_EN[lang];
  const immersion = isImmersionLevel(scenario.level);
  const instructionLang = immersion ? targetLangName : 'Brazilian Portuguese';

  const prompt = `Reinvent this ${targetLangName} roleplay scenario (CEFR ${scenario.level}) with a FRESH plot twist, different city/context detail, and brand-new opening line so it feels completely unscripted:
Title: ${scenario.titleEn}
Persona: ${scenario.personaName} (${scenario.personaRole})
Original setting: ${scenario.settingPt}

Return ONLY valid JSON:
{
  "settingPt": "New vivid setting with an unexpected twist in ${instructionLang}",
  "openingEn": "Brand-new opening line in ${targetLangName} (1-2 sentences)",
  "openingPt": "${immersion ? `Brief paraphrase in ${targetLangName}` : 'Brazilian Portuguese translation of openingEn'}",
  "initialSuggestions": ["3 fresh ${targetLangName} replies matching the new twist"]
}`;

  const parsed = await callGeminiJson<{
    settingPt?: string;
    openingEn?: string;
    openingPt?: string;
    initialSuggestions?: string[];
  }>(prompt, apiKey);

  if (!parsed?.openingEn) return scenario;
  return {
    ...scenario,
    settingPt: parsed.settingPt || scenario.settingPt,
    openingEn: parsed.openingEn,
    openingPt: parsed.openingPt || parsed.openingEn,
    initialSuggestions:
      Array.isArray(parsed.initialSuggestions) && parsed.initialSuggestions.length > 0
        ? parsed.initialSuggestions.slice(0, 3)
        : scenario.initialSuggestions,
  };
}

export async function generateTutorReply(params: {
  scenario: AITutorScenario;
  history: TutorMessage[];
  userText: string;
  geminiApiKey?: string;
  pedagogicalMemory?: string;
  episodicInstruction?: string;
  tutorContext?: TutorPromptContext;
  acousticEvidence?: AcousticEvidence;
  onPartialReply?: (partialText: string) => void;
}): Promise<TutorReplyResult> {
  const {
    scenario,
    history,
    userText,
    geminiApiKey,
    pedagogicalMemory,
    episodicInstruction,
    tutorContext,
    acousticEvidence,
    onPartialReply,
  } = params;
  const lang = scenario.languageCode ?? 'en';
  const targetLangName = LANG_NAME_EN[lang];
  const immersion = isImmersionLevel(scenario.level, lang);
  const usePedagogyV2 = isTutorPedagogyActive();

  const canCallGemini =
    geminiApiKey &&
    (geminiApiKey.trim() === CLOUD_GEMINI_PROXY_TOKEN ||
      geminiApiKey.trim().length > 10);

  if (canCallGemini) {
    const recentHistory = history
      .slice(-6)
      .map(
        (m) =>
          `${m.sender === 'tutor' ? scenario.personaName : 'Student'}: ${m.textEn}`,
      )
      .join('\n');

    const feedbackLang = immersion ? targetLangName : 'Brazilian Portuguese';
    const boundedEpisodic = episodicInstruction?.trim().slice(0, 420);
    const memoryLine = [
      pedagogicalMemory
        ? `Pedagogical Memory (weave subtly when natural): ${pedagogicalMemory}`
        : '',
      boundedEpisodic
        ? `Episodic Error Profile (7/30/90d): ${boundedEpisodic}`
        : '',
    ]
      .filter(Boolean)
      .join('\n');
    const memoryBlock = memoryLine ? `\n${memoryLine}\n` : '';
    const prompt =
      usePedagogyV2 && tutorContext
        ? `${buildTutorSystemInstruction(tutorContext)}\n\n${buildTutorPrompt({
            ...tutorContext,
            recentTurnsText: `${recentHistory}\nStudent: ${userText}`,
          })}`
        : `You are ${scenario.personaName} (${scenario.personaRole}) in an unscripted, natural ${targetLangName} conversation with a Brazilian learner at CEFR ${scenario.level}.
Scenario: ${scenario.settingPt}
${memoryBlock}
Conversation so far:
${recentHistory}
Student just wrote: "${userText}"

CRITICAL: React directly to what the student said, advance the situation organically (introduce a small realistic question, counter-offer, or detail—never repeat stock lines), and stay 100% in character.
Respond ONLY with valid JSON:
{
  "replyEn": "Natural response in ${targetLangName} (1-3 sentences)",
  "replyPt": "${immersion ? `Brief natural paraphrase or key idiom note in ${targetLangName}` : 'Natural Brazilian Portuguese translation of replyEn'}",
  "feedbackPt": "Encouraging 1-sentence coaching tip in ${feedbackLang} on grammar, register, or natural phrasing",
  "correctedEn": "Optional cleaner/more natural ${targetLangName} rewrite of what the student said, or null if already natural",
  "suggestions": ["3 varied, natural ${targetLangName} reply options the student could say next"]
}`;

    type ParsedTutorJson = {
      replyEn?: string;
      replyPt?: string;
      feedbackPt?: string;
      correctedEn?: string | null;
      suggestions?: string[];
      errorTags?: string[];
      targetWordsUsed?: string[];
      targetWordsMissed?: string[];
      missionProgress?: number;
      missionEvaluation?: SemanticEvaluatorSignal;
    };

    const parsed = onPartialReply
      ? await callGeminiJsonStream<ParsedTutorJson>(prompt, geminiApiKey, (acc) => {
          const partial = extractPartialReplyEnFromJsonStream(acc);
          if (partial) onPartialReply(partial);
        })
      : await callGeminiJson<ParsedTutorJson>(prompt, geminiApiKey);

    if (parsed?.replyEn && parsed?.replyPt) {
      if (usePedagogyV2) {
        const validTags = new Set<ErrorTag>([
          'tense', 'article', 'preposition', 'word_order',
          'agreement', 'register', 'vocabulary', 'spelling',
        ]);
        const aiTags = Array.isArray(parsed.errorTags)
          ? parsed.errorTags.filter((t): t is ErrorTag => validTags.has(t as ErrorTag))
          : [];
        const localClassified = classifyError(
          userText,
          parsed.correctedEn ?? '',
          lang,
          acousticEvidence,
        ).filter((t) => t !== 'unknown');
        const combinedTags = Array.from(new Set([...aiTags, ...localClassified])).slice(0, 1);

        return {
          replyEn: parsed.replyEn,
          replyPt: parsed.replyPt,
          feedbackPt:
            parsed.feedbackPt ??
            (immersion ? 'Great natural phrasing!' : 'Ótima resposta! Continue praticando.'),
          correctedEn: parsed.correctedEn ?? undefined,
          suggestions:
            Array.isArray(parsed.suggestions) && parsed.suggestions.length > 0
              ? parsed.suggestions.slice(0, 3)
              : scenario.initialSuggestions,
          usedGemini: true,
          errorTags: combinedTags,
          targetWordsUsed: Array.isArray(parsed.targetWordsUsed)
            ? parsed.targetWordsUsed.filter((w) => typeof w === 'string')
            : undefined,
          targetWordsMissed: Array.isArray(parsed.targetWordsMissed)
            ? parsed.targetWordsMissed.filter((w) => typeof w === 'string')
            : undefined,
          missionProgress:
            typeof parsed.missionProgress === 'number'
              ? Math.max(0, Math.min(1, parsed.missionProgress))
              : undefined,
          missionEvaluation: parsed.missionEvaluation,
        };
      }

      return {
        replyEn: parsed.replyEn,
        replyPt: parsed.replyPt,
        feedbackPt:
          parsed.feedbackPt ??
          (immersion ? 'Great natural phrasing!' : 'Ótima resposta! Continue praticando.'),
        correctedEn: parsed.correctedEn ?? undefined,
        suggestions:
          Array.isArray(parsed.suggestions) && parsed.suggestions.length > 0
            ? parsed.suggestions.slice(0, 3)
            : scenario.initialSuggestions,
        usedGemini: true,
      };
    }
  }

  const analysis = analyzeStudentInput(userText, lang, scenario.level);
  const studentTurnCount =
    history.filter((m) => m.sender === 'student').length + 1;
  const localTurn = buildMultiLangLocalFallbackTurn(
    scenario,
    userText,
    studentTurnCount,
  );

  if (usePedagogyV2) {
    const errorTags = classifyError(
      userText,
      analysis.correctedEn ?? '',
      lang,
      acousticEvidence,
    ).filter((t) => t !== 'unknown');
    const unitWords = tutorContext?.unit?.targetWords ?? [];
    const lowerText = userText.toLowerCase();
    const targetWordsUsed = unitWords.filter((w) =>
      lowerText.includes(w.toLowerCase()),
    );
    const targetWordsMissed = unitWords.filter(
      (w) => !lowerText.includes(w.toLowerCase()),
    );
    return {
      ...localTurn,
      feedbackPt: analysis.feedbackPt,
      correctedEn: analysis.correctedEn,
      usedGemini: false,
      errorTags,
      targetWordsUsed,
      targetWordsMissed,
    };
  }

  return {
    ...localTurn,
    feedbackPt: analysis.feedbackPt,
    correctedEn: analysis.correctedEn,
    usedGemini: false,
  };
}
