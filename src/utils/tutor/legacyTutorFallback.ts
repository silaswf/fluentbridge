/**
 * @file src/utils/tutor/legacyTutorFallback.ts
 * @description Rollback da F9: banco de falas canned do Tutor IA mantido apenas para quando `CURRICULUM_FLAGS.tutorOfflineDrill` estiver desligado. Com a flag ativa (padrão), este módulo não é executado e o Tutor usa `tutorOfflineDrill.ts`.
 * @exports buildLegacyTutorFallbackTurn
 * @deprecated F9 — remover na F11 quando a flag `tutorOfflineDrill` for eliminada.
 */
import type { AITutorScenario, LanguageCode } from '../../types/learning';
import type { TutorReplyResult } from '../aiTutorEngine';
import { isImmersionLevel } from '../immersion';

export function buildLegacyTutorFallbackTurn(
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

