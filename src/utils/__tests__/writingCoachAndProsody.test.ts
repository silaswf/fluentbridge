/**
 * @file src/utils/__tests__/writingCoachAndProsody.test.ts
 * @description Testes unitários para writingCoachEngine (escalas oficiais, fallback heurístico e resposta IA) e prosodyAnalyzer (WPM, ritmo, hesitações e scores).
 * @exports writingCoachAndProsodyTestSuite
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { analyzeSpeechProsody } from '../prosodyAnalyzer';
import { evaluateExamWritingWithCoach } from '../writingCoachEngine';

describe('writingCoachEngine', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('maps official exam scales accurately in deterministic fallback mode', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockRejectedValue(new Error('Network offline')),
    );

    const sampleEssay = [
      'Technology has transformed modern education in remarkable ways. Furthermore, digital platforms allow students from remote regions to access high-quality materials.',
      'However, excessive screen time may reduce face-to-face collaboration. Therefore, schools should balance interactive online tools with in-person discussions.',
      'In conclusion, when implemented thoughtfully, educational technology fosters both autonomy and critical thinking.',
    ].join('\n\n');

    const ielts = await evaluateExamWritingWithCoach({
      languageCode: 'en',
      examTitle: 'IELTS Academic Writing Task 2',
      formatLabel: 'Essay',
      promptText: 'Discuss the impact of technology on education.',
      studentText: sampleEssay,
    });
    expect(ielts.usedAi).toBe(false);
    expect(ielts.officialScaleLabel).toBe('Band 0–9');
    expect(ielts.estimatedScoreLabel).toMatch(/^Band \d\.\d$/);
    expect(ielts.c1RewriteExample.length).toBeGreaterThan(20);

    const celpip = await evaluateExamWritingWithCoach({
      languageCode: 'en',
      examTitle: 'CELPIP General Writing',
      formatLabel: 'Email',
      promptText: 'Write an email to your building manager.',
      studentText: sampleEssay,
    });
    expect(celpip.officialScaleLabel).toBe('Level 1–12');
    expect(celpip.estimatedScoreLabel).toMatch(/^Level \d+$/);

    const toefl = await evaluateExamWritingWithCoach({
      languageCode: 'en',
      examTitle: 'TOEFL iBT Independent Writing',
      formatLabel: 'Academic Discussion',
      promptText: 'Do you agree or disagree?',
      studentText: sampleEssay,
    });
    expect(toefl.officialScaleLabel).toBe('0–30');
    expect(toefl.estimatedScoreLabel).toMatch(/^\d+\/30$/);

    const delf = await evaluateExamWritingWithCoach({
      languageCode: 'fr',
      examTitle: 'DELF B2 Production Écrite',
      formatLabel: 'Essai argumenté',
      promptText: 'Donnez votre avis sur le télétravail.',
      studentText:
        "Cependant, le télétravail offre une grande flexibilité. De plus, il réduit le temps de transport.\n\nEn conclusion, cette organisation améliore l'équilibre professionnel.",
    });
    expect(delf.officialScaleLabel).toBe('A1–C2');
  });

  it('uses AI response from /api/gemini-tutor when available', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          candidates: [
            {
              content: {
                parts: [
                  {
                    text: JSON.stringify({
                      estimatedScoreLabel: 'Band 7.5',
                      overallFeedbackPt: 'Ótima progressão argumentativa e coesão.',
                      strengthsPt: 'Uso preciso de conectivos formais.',
                      grammarNotes: [
                        {
                          issue: 'Uso repetido de "very"',
                          suggestion: 'Substitua por "substantially".',
                        },
                      ],
                      c1RewriteExample:
                        'Consequently, adopting a balanced framework yields durable benefits.',
                    }),
                  },
                ],
              },
            },
          ],
        }),
      }),
    );

    const result = await evaluateExamWritingWithCoach({
      languageCode: 'en',
      examTitle: 'IELTS General',
      formatLabel: 'Task 2',
      promptText: 'Remote work benefits.',
      studentText:
        'However, remote work is very good for productivity and reduces commuting stress.',
    });

    expect(result.usedAi).toBe(true);
    expect(result.estimatedScoreLabel).toBe('Band 7.5');
    expect(result.grammarNotes[0]?.issue).toContain('very');
  });

  it('handles empty student text gracefully', async () => {
    const emptyRes = await evaluateExamWritingWithCoach({
      languageCode: 'en',
      examTitle: 'IELTS',
      formatLabel: 'Essay',
      promptText: 'Write an essay.',
      studentText: '   ',
    });
    expect(emptyRes.usedAi).toBe(false);
    expect(emptyRes.estimatedScoreLabel).toBe('Band 0.0');
    expect(emptyRes.grammarNotes.length).toBeGreaterThan(0);
  });
});

describe('prosodyAnalyzer', () => {
  it('computes WPM and classifies Lento, Natural, and Rápido paces', () => {
    // 10 words in 10s = 60 WPM -> Lento
    const slow = analyzeSpeechProsody({
      transcript: 'I would like to order a cup of coffee please',
      durationSec: 10,
      languageCode: 'en',
    });
    expect(slow.wpm).toBe(60);
    expect(slow.paceLabel).toBe('Lento');

    // 22 words in 10s = 132 WPM -> Natural
    const natural = analyzeSpeechProsody({
      transcript:
        'Good morning everyone, today I would like to present our quarterly progress report and discuss the next milestones for our international team.',
      targetSentence:
        'Good morning everyone, today I would like to present our quarterly progress report.',
      durationSec: 10,
      languageCode: 'en',
    });
    expect(natural.wpm).toBe(132);
    expect(natural.paceLabel).toBe('Natural');
    expect(natural.intonationScore).toBeGreaterThanOrEqual(70);
    expect(natural.fluencyScore).toBeGreaterThanOrEqual(70);

    // 32 words in 10s = 192 WPM -> Rápido
    const fast = analyzeSpeechProsody({
      transcript:
        'One two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty twenty-one twenty-two twenty-three twenty-four twenty-five twenty-six twenty-seven twenty-eight twenty-nine thirty thirty-one thirty-two',
      durationSec: 10,
      languageCode: 'en',
    });
    expect(fast.wpm).toBe(192);
    expect(fast.paceLabel).toBe('Rápido');
  });

  it('detects multilingual filler words and penalizes fluency', () => {
    const withFillers = analyzeSpeechProsody({
      transcript: 'Um, well, uh, I think euh we should, tipo, start now.',
      durationSec: 10,
      languageCode: 'en',
    });
    expect(withFillers.fillerWords).toEqual(
      expect.arrayContaining(['um', 'uh', 'euh', 'tipo']),
    );
    expect(withFillers.tipPt.toLowerCase()).toContain('hesita');

    const jaFillers = analyzeSpeechProsody({
      transcript: 'えーと 明日 東京 に 行きます',
      durationSec: 5,
      languageCode: 'ja',
    });
    expect(jaFillers.fillerWords).toContain('えーと');
  });

  it('returns zeroed scores when transcript is empty', () => {
    const empty = analyzeSpeechProsody({
      transcript: '',
      durationSec: 4,
    });
    expect(empty.wpm).toBe(0);
    expect(empty.fluencyScore).toBe(0);
    expect(empty.intonationScore).toBe(0);
    expect(empty.fillerWords).toEqual([]);
  });
});
