/**
 * @file src/utils/badgesEngine.ts
 * @description Motor de conquistas progressivas (12 badges reais a partir do UserProfile) e gerador de cartão PNG white-label compartilhável via Canvas.
 * @exports BadgeTier, UserBadge, RenderBadgeShareCardParams, computeUserBadges, renderBadgeShareCardPng
 */
import type { UserProfile } from '../types/learning';

export type BadgeTier = 'bronze' | 'silver' | 'gold' | 'platinum';

export interface UserBadge {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  tier: BadgeTier;
  progress: number;
  target: number;
  unlocked: boolean;
}

export interface RenderBadgeShareCardParams {
  userName: string;
  schoolName: string;
  badgeTitle: string;
  badgeSubtitle: string;
  xp: number;
  streakDays: number;
  primaryColor?: string;
}

const FALLBACK_PNG_DATA_URL =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';

function buildBadge(
  id: string,
  title: string,
  subtitle: string,
  icon: string,
  tier: BadgeTier,
  rawProgress: number,
  target: number,
): UserBadge {
  const progress = Math.max(0, Math.min(target, Math.floor(rawProgress)));
  return {
    id,
    title,
    subtitle,
    icon,
    tier,
    progress,
    target,
    unlocked: rawProgress >= target,
  };
}

export function computeUserBadges(user: UserProfile): UserBadge[] {
  const completedLessons = user.completedTopicIds?.length ?? 0;
  const streakDays = user.streakDays ?? 0;
  const masteredVocab = (user.vocab ?? []).filter(
    (c) => c.strength === 'mastered' || (c.repetitions ?? 0) >= 2,
  ).length;

  const activeLangs = new Set<string>();
  for (const [lang, xpVal] of Object.entries(user.xpByLanguage ?? {})) {
    if ((xpVal ?? 0) > 0) activeLangs.add(lang);
  }
  for (const topicId of user.completedTopicIds ?? []) {
    const prefix = topicId.split('-')[0];
    if (prefix && prefix.length === 2) activeLangs.add(prefix);
  }
  if (
    activeLangs.size === 0 &&
    user.activeLanguage &&
    (user.xp > 0 || completedLessons > 0)
  ) {
    activeLangs.add(user.activeLanguage);
  }

  const bestExamPercent = (user.examAttempts ?? []).reduce(
    (max, a) => Math.max(max, a.rawPercent ?? 0),
    0,
  );
  const newsReadCount = user.newsArticlesReadIds?.length ?? 0;
  const highPronunciationCount = (user.pronunciationHistory ?? []).filter(
    (p) => p.score >= 80,
  ).length;
  const resolvedMistakesCount = (user.mistakeBank ?? []).filter(
    (m) => Boolean(m.resolved),
  ).length;
  const totalXp = user.xp ?? 0;

  return [
    buildBadge(
      'first_lesson',
      'Primeira Lição',
      'Conclua sua primeira lição na trilha.',
      '🎯',
      'bronze',
      completedLessons,
      1,
    ),
    buildBadge(
      'lessons_10',
      'Maratonista de Lições',
      'Conclua 10 lições completas.',
      '📚',
      'silver',
      completedLessons,
      10,
    ),
    buildBadge(
      'streak_7',
      'Ofensiva 7 Dias',
      'Mantenha 7 dias seguidos de estudo.',
      '🔥',
      'bronze',
      streakDays,
      7,
    ),
    buildBadge(
      'streak_30',
      'Ofensiva 30 Dias',
      'Mantenha 30 dias seguidos de estudo.',
      '⚡',
      'gold',
      streakDays,
      30,
    ),
    buildBadge(
      'vocab_100',
      '100 Palavras Dominadas',
      'Domine 100 palavras no vocabulário SRS.',
      '🧠',
      'silver',
      masteredVocab,
      100,
    ),
    buildBadge(
      'polyglot_3',
      'Poliglota 3+ Idiomas',
      'Pratique e acumule progresso em 3 ou mais idiomas.',
      '🌍',
      'gold',
      activeLangs.size,
      3,
    ),
    buildBadge(
      'exam_80',
      'Simulado 80%+',
      'Alcance 80% ou mais em um simulado oficial.',
      '🏅',
      'gold',
      bestExamPercent,
      80,
    ),
    buildBadge(
      'news_reader',
      'Jornalista Poliglota',
      'Leia 5 artigos reais na seção de notícias.',
      '📰',
      'silver',
      newsReadCount,
      5,
    ),
    buildBadge(
      'speech_master',
      'Mestre da Fala',
      'Obtenha 80%+ em 5 práticas de pronúncia.',
      '🎙️',
      'gold',
      highPronunciationCount,
      5,
    ),
    buildBadge(
      'xp_1000',
      '1.000 XP',
      'Acumule 1.000 pontos de experiência.',
      '⭐',
      'bronze',
      totalXp,
      1000,
    ),
    buildBadge(
      'xp_5000',
      '5.000 XP',
      'Acumule 5.000 pontos de experiência.',
      '👑',
      'platinum',
      totalXp,
      5000,
    ),
    buildBadge(
      'mistake_fixer',
      'Caçador de Erros',
      'Resolva 10 itens no seu banco de erros.',
      '🛠️',
      'silver',
      resolvedMistakesCount,
      10,
    ),
  ];
}

export function renderBadgeShareCardPng(
  params: RenderBadgeShareCardParams,
): string {
  const {
    userName,
    schoolName,
    badgeTitle,
    badgeSubtitle,
    xp,
    streakDays,
    primaryColor = '#4f46e5',
  } = params;

  if (typeof document === 'undefined') {
    return FALLBACK_PNG_DATA_URL;
  }

  try {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 630;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return FALLBACK_PNG_DATA_URL;
    }

    // Background gradient
    const grad = ctx.createLinearGradient(0, 0, 1200, 630);
    grad.addColorStop(0, primaryColor);
    grad.addColorStop(1, '#0f172a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1200, 630);

    // Inner card
    ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
    ctx.beginPath();
    ctx.roundRect?.(56, 56, 1088, 518, 28);
    if (!ctx.roundRect) {
      ctx.rect(56, 56, 1088, 518);
    }
    ctx.fill();

    // School header
    ctx.fillStyle = primaryColor;
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText(schoolName || 'FluentBridge Academy', 100, 125);

    ctx.fillStyle = '#64748b';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('CONQUISTA DESBLOQUEADA', 100, 165);

    // Badge title & subtitle
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 54px sans-serif';
    ctx.fillText(badgeTitle, 100, 260);

    ctx.fillStyle = '#334155';
    ctx.font = '28px sans-serif';
    ctx.fillText(badgeSubtitle, 100, 315);

    // Student & stats
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 32px sans-serif';
    ctx.fillText(`Aluno(a): ${userName}`, 100, 425);

    ctx.fillStyle = primaryColor;
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText(`${xp.toLocaleString('pt-BR')} XP  •  ${streakDays} dias de ofensiva`, 100, 480);

    const dataUrl = canvas.toDataURL('image/png');
    return dataUrl && dataUrl.startsWith('data:image/png')
      ? dataUrl
      : FALLBACK_PNG_DATA_URL;
  } catch {
    return FALLBACK_PNG_DATA_URL;
  }
}
