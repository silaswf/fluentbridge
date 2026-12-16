/**
 * @file src/utils/__tests__/languageDetector.test.ts
 * @description Testes do detector de idioma (F6).
 */
import { describe, it, expect } from 'vitest';
import { detectLanguage, detectPedagogicalLeak } from '../curriculum/languageDetector';

describe('detectLanguage', () => {
  it('detecta português', () => {
    const r = detectLanguage('A reunião é muito importante para o projeto e não pode ser adiada');
    expect(r.language).toBe('pt');
  });
  it('detecta inglês', () => {
    const r = detectLanguage('The meeting is very important for the project and cannot be postponed');
    expect(r.language).toBe('en');
  });
  it('detecta espanhol', () => {
    const r = detectLanguage('La reunión es muy importante para el proyecto y no puede ser pospuesta');
    expect(r.language).toBe('es');
  });
  it('detecta francês', () => {
    const r = detectLanguage('La réunion est très importante pour le projet et ne peut pas être reportée');
    expect(r.language).toBe('fr');
  });
  it('detecta alemão', () => {
    const r = detectLanguage('Das Treffen ist sehr wichtig für das Projekt und kann nicht verschoben werden');
    expect(r.language).toBe('de');
  });
  it('detecta italiano', () => {
    const r = detectLanguage('La riunione è molto importante per il progetto e non può essere rinviata');
    expect(r.language).toBe('it');
  });
  it('detecta russo por script', () => {
    const r = detectLanguage('Встреча очень важна для проекта и не может быть отложена');
    expect(r.language).toBe('ru');
  });
  it('detecta japonês por script', () => {
    const r = detectLanguage('会議はプロジェクトにとって非常に重要であり延期できません');
    expect(r.language).toBe('ja');
  });
  it('detecta chinês por script', () => {
    const r = detectLanguage('会议对项目非常重要，不能推迟');
    expect(r.language).toBe('zh');
  });
  it('detecta árabe por script', () => {
    const r = detectLanguage('الاجتماع مهم جدا للمشروع ولا يمكن تأجيله');
    expect(r.language).toBe('ar');
  });
  it('detecta hebraico por script', () => {
    const r = detectLanguage('הפגישה חשובה מאוד לפרויקט ולא ניתן לדחות אותה');
    expect(r.language).toBe('he');
  });
  it('detecta holandês', () => {
    const r = detectLanguage('De vergadering is erg belangrijk voor het project en kan niet worden uitgesteld');
    expect(r.language).toBe('nl');
  });
  it('detecta sueco', () => {
    const r = detectLanguage('Mötet är mycket viktigt för projektet och kan inte skjutas upp');
    expect(r.language).toBe('sv');
  });
  it('detecta turco', () => {
    const r = detectLanguage('Toplantı proje için çok önemlidir ve ertelenemez');
    expect(r.language).toBe('tr');
  });
  it('detecta norueguês', () => {
    const r = detectLanguage('Møtet er veldig viktig for prosjektet og kan ikke utsettes');
    expect(r.language).toBe('nb');
  });
  it('detecta dinamarquês', () => {
    const r = detectLanguage('Mødet er meget vigtigt for projektet og kan ikke udsættes');
    expect(r.language).toBe('da');
  });
  it('detecta africâner', () => {
    const r = detectLanguage('Die vergadering is baie belangrik vir die projek en kan nie uitgestel word nie');
    expect(r.language).toBe('af');
  });
  it('retorna unknown para texto curto', () => {
    const r = detectLanguage('Hello');
    expect(r.language).toBe('unknown');
  });
  it('retorna unknown para texto vazio', () => {
    const r = detectLanguage('');
    expect(r.language).toBe('unknown');
  });
  it('é determinístico', () => {
    const a = detectLanguage('The quick brown fox jumps over the lazy dog and runs away');
    const b = detectLanguage('The quick brown fox jumps over the lazy dog and runs away');
    expect(a).toEqual(b);
  });
});

describe('detectPedagogicalLeak', () => {
  it('não acusa leak em curso pt', () => {
    const r = detectPedagogicalLeak({ question: 'A reunião é importante' }, 'pt', 'C1');
    expect(r.leak).toBe(false);
  });
  it('não acusa leak em A1/B1', () => {
    const r = detectPedagogicalLeak({ question: 'A reunião é importante' }, 'en', 'B1');
    expect(r.leak).toBe(false);
  });
  it('acusa leak em B2/C1 de curso não-pt com frase PT', () => {
    const r = detectPedagogicalLeak({ question: 'A reunião é muito importante para o projeto' }, 'en', 'B2');
    expect(r.leak).toBe(true);
  });
  it('não acusa leak quando apenas nome próprio isolado', () => {
    const r = detectPedagogicalLeak({ question: 'The meeting with João is important for the project' }, 'en', 'B2');
    expect(r.leak).toBe(false);
  });
  it('acusa leak com 3+ tokens PT consecutivos mesmo com nome próprio', () => {
    const r = detectPedagogicalLeak({ question: 'The meeting é muito importante for the project' }, 'en', 'C1');
    expect(r.leak).toBe(true);
  });
  it('contextPt em B2/C1 de curso não-pt em português é leak', () => {
    const r = detectPedagogicalLeak({ contextPt: 'A situação é complexa e exige atenção' }, 'en', 'B2');
    expect(r.leak).toBe(true);
  });
  it('sem leak: nome próprio isolado', () => {
    const r = detectPedagogicalLeak({ question: 'The meeting is at 3pm with João.' }, 'en', 'B2');
    expect(r.leak).toBe(false);
  });
  it('sem leak: marca e sigla', () => {
    const r = detectPedagogicalLeak({ question: 'Maria works at Google.' }, 'en', 'B2');
    expect(r.leak).toBe(false);
  });
  it('leak: frase predominantemente PT', () => {
    const r = detectPedagogicalLeak({ question: 'A reunião é muito importante para todos.' }, 'en', 'B2');
    expect(r.leak).toBe(true);
  });
  it('leak: frase PT com palavras inglesas intercaladas', () => {
    const r = detectPedagogicalLeak({ question: 'A reunião is muito importante para todos.' }, 'en', 'B2');
    expect(r.leak).toBe(true);
  });
  it('leak: frase PT com nome próprio no início', () => {
    const r = detectPedagogicalLeak({ question: 'Maria disse que a reunião é importante para todos.' }, 'en', 'C1');
    expect(r.leak).toBe(true);
  });
  it('sv/nb/da ambíguo não é classificação confiável', () => {
    const r = detectLanguage('Mötet är viktigt');
    expect(['sv','nb','da','unknown']).toContain(r.language);
  });
  it('curso pt em B2/C1 não acusa leak para texto em português, mas acusa vazamento em inglês', () => {
    const okPt = detectPedagogicalLeak({ question: 'A reunião é muito importante para todos.' }, 'pt', 'C1');
    expect(okPt.leak).toBe(false);
    const enLeak = detectPedagogicalLeak({ question: 'How does the speaker react politely to the delay?' }, 'pt', 'B2');
    expect(enLeak.leak).toBe(true);
  });

  it('não acusa falso positivo em inglês/espanhol/italiano puros nem falso negativo em contrações ou instruções curtas PT', () => {
    expect(detectPedagogicalLeak({ question: 'I am a student at the university' }, 'en', 'B2').leak).toBe(false);
    expect(detectPedagogicalLeak({ question: 'No se puede hacer más por el proyecto de mañana.' }, 'es', 'B2').leak).toBe(false);
    expect(detectPedagogicalLeak({ question: 'Da una parte e da un altra, il progetto continua.' }, 'it', 'B2').leak).toBe(false);
    expect(detectPedagogicalLeak({ question: "She didn't know he wouldn't go porque não quis." }, 'en', 'B2').leak).toBe(true);
    expect(detectPedagogicalLeak({ question: 'Qual opção está correta?' }, 'en', 'B2').leak).toBe(true);
  });

  it('elimina falsos positivos em it/de/af/tr/es sem perder detecção de vazamentos reais', () => {
    expect(detectPedagogicalLeak({ question: "Che cosa significa 'mica' in una frase negativa come 'non è mica vero'?" }, 'it', 'C1').leak).toBe(false);
    expect(detectPedagogicalLeak({ question: 'um nichts festzulegen' }, 'de', 'B2').leak).toBe(false);
    expect(detectPedagogicalLeak({ question: 'Na die hof se toestemming' }, 'af', 'C1').leak).toBe(false);
    expect(detectPedagogicalLeak({ question: 'Katmerli çatı, yaptırmanın da yaptırılmasıdır.' }, 'tr', 'B2').leak).toBe(false);
    expect(detectPedagogicalLeak({ question: 'Esta frase explica porque significa mucho en este contexto.' }, 'es', 'B2').leak).toBe(false);
    // Vazamento real em de/tr/it continua sendo detectado
    expect(detectPedagogicalLeak({ question: 'A reunião é muito importante para o projeto' }, 'de', 'B2').leak).toBe(true);
    expect(detectPedagogicalLeak({ question: 'Escolha a alternativa correta em turco' }, 'tr', 'B2').leak).toBe(true);
    expect(detectPedagogicalLeak({ question: 'Qual opção está correta na frase?' }, 'it', 'B2').leak).toBe(true);
  });

  it('C8.3 (CUR-07): empate germânico de cognatos resolvido para o idioma-alvo sem virar mixed', () => {
    // 'die' e 'in' são stopwords de de/nl; 'und' é de, 'naar' é nl → empate de/nl.
    // A família germânica unificada (de/nl/af/sv/nb/da) resolve para o hint (de)
    // quando não há marcadores exclusivos PT — sem isso era 'unknown/mixed'.
    const de = detectPedagogicalLeak({ question: 'die Tür in der Stadt und der Weg naar huis' }, 'de', 'B2');
    expect(de.mixedCount).toBe(0);
    expect(de.leak).toBe(false);
    // Com hint nl, o mesmo empate resolve para nl.
    const nl = detectPedagogicalLeak({ question: 'die Tür in der Stadt und der Weg naar huis' }, 'nl', 'B2');
    expect(nl.mixedCount).toBe(0);
    expect(nl.leak).toBe(false);
    // A calibração NÃO enfraquece a detecção de vazamento PT em curso germânico:
    expect(detectPedagogicalLeak({ question: 'A reunião é muito importante para o projeto' }, 'de', 'B2').leak).toBe(true);
  });

  it('detecta vazamento PT em frases mistas não-latinas e vazamento EN curto em pt B2/C1', () => {
    expect(detectPedagogicalLeak({ question: 'Qual é a resposta certa para «こんにちは»?' }, 'ja', 'B2').leak).toBe(true);
    expect(detectPedagogicalLeak({ question: 'A reunião é muito importante para o projeto «项目».' }, 'zh', 'C1').leak).toBe(true);
    expect(detectPedagogicalLeak({ question: 'O autor usa «بالنظر إلى» para introduzir a conclusão.' }, 'ar', 'B2').leak).toBe(true);
    expect(detectPedagogicalLeak({ question: 'O que significa «אודות» nesta frase?' }, 'he', 'B2').leak).toBe(true);
    expect(detectPedagogicalLeak({ question: 'Choose the correct answer.' }, 'pt', 'B2').leak).toBe(true);
    expect(detectPedagogicalLeak({ question: 'What does this mean?' }, 'pt', 'C1').leak).toBe(true);
    expect(detectPedagogicalLeak({ question: 'Com base no texto, escolha a resposta.' }, 'es', 'B2').leak).toBe(true);
  });
});