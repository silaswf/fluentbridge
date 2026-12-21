// @vitest-environment jsdom
/**
 * @file src/utils/__tests__/onda2SqlAndUx.test.tsx
 * @description Validações automatizadas da Fase 1 (Onda 2): sintaxe/idempotência SQL Supabase (§8 / SEG-NEW-06), paridade i18n.ts, LessonFooterBar aria-live e Progress360Dashboard sem KPIs fictícios.
 */
import fs from 'node:fs';
import path from 'node:path';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { LessonFooterBar } from '../../components/steps/LessonFooterBar';
import { Progress360Dashboard } from '../../components/student/Progress360Dashboard';
import { DEFAULT_PLATFORM_STATE } from '../../data/platformDefaults';
import { getAllUiTranslationKeys, tUi, uiLocaleToBcp47, toBcp47Lang } from '../i18n';

afterEach(() => cleanup());

function verifySqlLexicalIntegrity(sql: string) {
  const lines = sql.split(/\r?\n/);
  let inSingle = false;
  let inDouble = false;
  let inBlockComment = false;
  let inDollar: string | null = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    for (let j = 0; j < line.length; j++) {
      const ch = line[j];
      const next = line[j + 1];
      if (inBlockComment) {
        if (ch === '*' && next === '/') {
          inBlockComment = false;
          j++;
        }
        continue;
      }
      if (inDollar) {
        if (line.startsWith(inDollar, j)) {
          j += inDollar.length - 1;
          inDollar = null;
        }
        continue;
      }
      if (inSingle) {
        if (ch === "'") {
          if (next === "'") j++;
          else inSingle = false;
        }
        continue;
      }
      if (inDouble) {
        if (ch === '"') {
          if (next === '"') j++;
          else inDouble = false;
        }
        continue;
      }
      if (ch === '-' && next === '-') break;
      if (ch === '/' && next === '*') {
        inBlockComment = true;
        j++;
        continue;
      }
      if (ch === "'") {
        inSingle = true;
        continue;
      }
      if (ch === '"') {
        inDouble = true;
        continue;
      }
      if (ch === '$') {
        const m = line.slice(j).match(/^\$[A-Za-z0-9_]*\$/);
        if (m) {
          inDollar = m[0];
          j += m[0].length - 1;
        }
      }
    }
  }
  return { inSingle, inDouble, inBlockComment, inDollar };
}

describe('Onda 2 Fase 1 — SQL (§8 / SEG-NEW-06), I18n, A11y & Engagement', () => {
  it('validates supabase_schema.sql and standalone section 19 migration integrity', () => {
    const schemaPath = path.resolve(process.cwd(), 'supabase_schema.sql');
    const migPath = path.resolve(
      process.cwd(),
      'supabase/migrations/20261221_section19_security_hardening.sql',
    );
    const schema = fs.readFileSync(schemaPath, 'utf8');
    const mig = fs.readFileSync(migPath, 'utf8');

    expect(verifySqlLexicalIntegrity(schema)).toEqual({
      inSingle: false,
      inDouble: false,
      inBlockComment: false,
      inDollar: null,
    });
    expect(verifySqlLexicalIntegrity(mig)).toEqual({
      inSingle: false,
      inDouble: false,
      inBlockComment: false,
      inDollar: null,
    });

    const delPolicyMatches = schema.match(/create policy "fb_audio_delete_own_or_admin"/g) ?? [];
    expect(delPolicyMatches).toHaveLength(1);
    expect(schema).toContain('revoke all on table public.fb_school_state from anon;');
    expect(schema).toContain('drop policy if exists "assignments_select_all" on public.assignments;');
    expect(schema).toContain('drop policy if exists "community_posts_select" on public.community_posts;');
    expect(schema).toContain('drop policy if exists "community_replies_select" on public.community_replies;');
    expect(schema).not.toMatch(/create policy "Allow anon read write school state"/i);
    expect(mig).toContain('begin;');
    expect(mig).toContain('commit;');
  });

  it('maintains 100% i18n key parity across pt/en/es and supports parameter interpolation', () => {
    const keys = getAllUiTranslationKeys();
    expect(keys.length).toBeGreaterThan(90);
    for (const k of keys) {
      expect(tUi('pt', k).trim().length).toBeGreaterThan(0);
      expect(tUi('en', k).trim().length).toBeGreaterThan(0);
      expect(tUi('es', k).trim().length).toBeGreaterThan(0);
    }
    expect(tUi('en', 'review.dueLabel', { count: 7 })).toBe('7 due today');
    expect(tUi('pt', 'path.minutesToday', { done: 10, goal: 20 })).toBe('10/20 min hoje');
    expect(uiLocaleToBcp47('pt')).toBe('pt-BR');
    expect(toBcp47Lang('zh')).toBe('zh-Hans');
  });

  it('renders LessonFooterBar feedback inside a persistent polite aria-live status region', () => {
    render(
      <LessonFooterBar
        currentStep={{
          id: 's1',
          type: 'reading',
          title: 'R',
          format: 'article',
          text: 'Hi',
          glossary: [],
          question: 'Q?',
          options: ['A', 'B'],
          correctIndex: 0,
          explanation: 'Porque sim.',
          hintTip: 'Dica',
        }}
        stepIdx={0}
        totalSteps={1}
        checkedStatus="correct"
        combo={1}
        sentClipToTeacher={false}
        submittedToTeacher={false}
        pickedIndicesLength={0}
        dictationText=""
        selectedOption={0}
        freeWordCount={0}
        gotItContinueLabel="Continuar"
        checkAnswerLabel="Verificar"
        onNext={vi.fn()}
        onCheck={vi.fn()}
        onCompleteFreeWriting={vi.fn()}
      />,
    );
    const live = screen.getByRole('status');
    expect(live.getAttribute('aria-live')).toBe('polite');
    expect(live.getAttribute('aria-atomic')).toBe('true');
    expect(live.textContent).toMatch(/Excelente/i);
  });

  it('renders honest empty states ("—") in Progress360Dashboard with 0 vocab and 0 recordings', () => {
    const emptyUser = {
      ...DEFAULT_PLATFORM_STATE.users[0],
      xp: 0,
      completedTopicIds: [],
      todayMinutes: 0,
      vocab: [],
      pronunciationHistory: [],
    };
    render(<Progress360Dashboard user={emptyUser} />);
    expect(screen.queryByText(/90%/)).toBeNull();
    expect(screen.queryByText(/101\s*wpm/i)).toBeNull();
    expect(screen.getAllByText('—').length).toBeGreaterThanOrEqual(2);
  });
});
