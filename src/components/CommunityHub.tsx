/**
 * @file src/components/CommunityHub.tsx
 * @description Comunidade 2.0: ligas semanais por idioma, fórum interativo, desafio mensal (+80 XP), reações, áudios e correção entre pares com diff.
 * @exports CommunityHub
 */
import { useEffect, useMemo, useState } from 'react';
import {
  Building2,
  CheckCircle2,
  MessageSquare,
  PlusCircle,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import type {
  CEFRLevel,
  ClassGroup,
  CommunityPost,
  LanguageCourse,
  SchoolTenant,
  UserProfile,
} from '../types/learning';
import type { NewsReadingClubTopic } from '../utils/communityClubEngine';
import {
  computeLanguageLeaderboard,
  getCurrentWeekKey,
  getLeagueForWeeklyXp,
  getMonthlyChallengeForLanguage,
  getStarterPostsForLanguage,
  LEAGUES,
} from '../utils/communityEngine';
import { moderateForumContent } from '../utils/aiModerationEngine';
import {
  fetchAnonymizedLeagueRankings,
  hasKnownCloudSession,
  updateMyLeagueOptIn,
  type AnonymizedLeagueEntry,
} from '../utils/cloudSync';
import { isMasterAdminEmail } from '../config/appConfig';
import { CommunityClubCards } from './community/CommunityClubCards';
import { CommunityLeaderboardTable } from './community/CommunityLeaderboardTable';
import { CommunityPostCard } from './community/CommunityPostCard';
import { NationalLeagueCard } from './community/NationalLeagueCard';
import { EmptyStateCard } from './EmptyStateCard';

interface CommunityHubProps {
  currentUser: UserProfile;
  users: UserProfile[];
  classes?: ClassGroup[];
  schools?: SchoolTenant[];
  activeCourse: LanguageCourse;
  posts: CommunityPost[];
  schoolId?: string;
  schoolName?: string;
  realtimeConnected?: boolean;
  onCreatePost: (payload: {
    languageCode: LanguageCourse['code'];
    level: CEFRLevel;
    category: CommunityPost['category'];
    title: string;
    body: string;
    targetSnippet?: string;
    studyGroup?: string;
  }) => void;
  onReplyPost: (postId: string, content: string, correctionSuggestion?: string) => void;
  onToggleLikePost: (postId: string) => void;
  onToggleReaction?: (postId: string, emoji: string) => void;
  onAcceptCorrection?: (postId: string, replyId: string) => void;
  onClaimChallenge?: (challengeId: string, xpReward: number) => void;
  onDeletePost: (postId: string) => void;
}

const STUDY_GROUPS = ['Geral', 'Conversação', 'Simulados', 'Gramática', 'Pronúncia'] as const;

const CATEGORY_LABELS: Record<CommunityPost['category'], string> = {
  question: 'Dúvida',
  correction: 'Correção de Texto',
  culture: 'Cultura & Dica',
  milestone: 'Conquista',
  study_partner: 'Parceiro de Estudo',
};

const QUICK_REACTIONS = ['👏', '🔥', '💡', '🎯'] as const;

export function CommunityHub({
  currentUser,
  users,
  classes = [],
  schools = [],
  activeCourse,
  posts,
  schoolId,
  schoolName,
  realtimeConnected = false,
  onCreatePost,
  onReplyPost,
  onToggleLikePost,
  onToggleReaction,
  onAcceptCorrection,
  onClaimChallenge,
  onDeletePost,
}: CommunityHubProps) {
  const [tab, setTab] = useState<'leagues' | 'forum'>('leagues');
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | CommunityPost['category']>('ALL');
  const [studyGroupFilter, setStudyGroupFilter] = useState<'ALL' | (typeof STUDY_GROUPS)[number]>('ALL');
  const [showComposer, setShowComposer] = useState(false);

  const [newCategory, setNewCategory] = useState<CommunityPost['category']>('question');
  const [newStudyGroup, setNewStudyGroup] = useState<(typeof STUDY_GROUPS)[number]>('Geral');
  const [newLevel, setNewLevel] = useState<CEFRLevel>('A1');
  const [newTitle, setNewTitle] = useState('');
  const [newBody, setNewBody] = useState('');
  const [newSnippet, setNewSnippet] = useState('');

  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [correctionDrafts, setCorrectionDrafts] = useState<Record<string, string>>({});
  const [moderationError, setModerationError] = useState<string | null>(null);
  const [leagueOptIn, setLeagueOptIn] = useState(Boolean(currentUser.leagueOptIn));
  const [leagueAlias, setLeagueAlias] = useState(currentUser.leagueDisplayName ?? '');
  const [leagueOptInStatus, setLeagueOptInStatus] = useState<string | null>(null);
  const [leagueSaving, setLeagueSaving] = useState(false);
  const [remoteLeagueEntries, setRemoteLeagueEntries] = useState<AnonymizedLeagueEntry[] | null>(null);

  useEffect(() => {
    setLeagueOptIn(Boolean(currentUser.leagueOptIn));
    setLeagueAlias(currentUser.leagueDisplayName ?? '');
  }, [currentUser.leagueOptIn, currentUser.leagueDisplayName]);

  useEffect(() => {
    if (typeof navigator !== 'undefined' && navigator.webdriver === true) return;
    if (!hasKnownCloudSession()) return;
    let cancelled = false;
    void fetchAnonymizedLeagueRankings(activeCourse.code).then((res) => {
      if (!cancelled && res.ok) {
        setRemoteLeagueEntries(res.entries);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [activeCourse.code, leagueOptIn]);

  const handleSaveLeagueOptIn = async (nextOptIn: boolean) => {
    const previousOptIn = leagueOptIn;
    setLeagueOptIn(nextOptIn);
    setLeagueSaving(true);
    setLeagueOptInStatus(null);
    const res = await updateMyLeagueOptIn(nextOptIn, leagueAlias);
    setLeagueSaving(false);
    if (res.ok) {
      setLeagueOptInStatus(
        nextOptIn
          ? 'Participação ativada! Apenas seu apelido e XP aparecem para colegas da escola.'
          : 'Você saiu do ranking público da escola.',
      );
      if (hasKnownCloudSession()) {
        const refreshed = await fetchAnonymizedLeagueRankings(activeCourse.code);
        if (refreshed.ok) setRemoteLeagueEntries(refreshed.entries);
      }
    } else if (res.code === 'unauthenticated' || res.code === 'unconfigured') {
      setLeagueOptInStatus('Não foi possível salvar no servidor sem sessão ativa.');
    } else {
      // AUD-P1-06: reverte estado otimista em falha
      setLeagueOptIn(previousOptIn);
      setLeagueOptInStatus(res.message || 'Não foi possível salvar no servidor agora.');
    }
  };

  const monthlyChallenge = useMemo(
    () => getMonthlyChallengeForLanguage(activeCourse.code),
    [activeCourse.code],
  );
  const challengeClaimed = Boolean(
    currentUser.claimedChallengeIds?.includes(monthlyChallenge.id),
  );

  const weekKey = getCurrentWeekKey();
  const myWeeklyXp =
    currentUser.weeklyXpWeekKey === weekKey
      ? currentUser.weeklyXpByLanguage?.[activeCourse.code] ?? 0
      : 0;
  const myLeague = getLeagueForWeeklyXp(myWeeklyXp);

  const leaderboard = useMemo(() => {
    const local = computeLanguageLeaderboard(users, currentUser, activeCourse.code);
    if (!remoteLeagueEntries || remoteLeagueEntries.length === 0) return local;
    return remoteLeagueEntries.map((entry, idx) => ({
      id: entry.isSelf ? currentUser.id : `anon-peer-${idx + 1}`,
      name: entry.displayAlias,
      avatarColor: entry.avatarColor,
      weeklyXp: entry.xp,
      totalXp: entry.xp,
      streakDays: entry.streakDays,
      isCurrentUser: entry.isSelf,
      isRealPeer: true,
      league: getLeagueForWeeklyXp(entry.xp),
    }));
  }, [users, currentUser, activeCourse.code, remoteLeagueEntries]);
  const foundRankIdx = leaderboard.findIndex((e) => e.isCurrentUser);
  const myRank = foundRankIdx >= 0 ? foundRankIdx + 1 : 0;

  const langPosts = useMemo(() => {
    const custom = posts.filter((p) => p.languageCode === activeCourse.code);
    const merged = custom.length > 0 ? custom : getStarterPostsForLanguage(activeCourse.code);
    return merged
      .filter((p) => categoryFilter === 'ALL' || p.category === categoryFilter)
      .filter((p) => studyGroupFilter === 'ALL' || (p.studyGroup ?? 'Geral') === studyGroupFilter)
      .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));
  }, [posts, activeCourse.code, categoryFilter, studyGroupFilter]);

  const schoolWeeklyXp = useMemo(
    () => leaderboard.filter((e) => e.isRealPeer).reduce((acc, e) => acc + e.weeklyXp, 0),
    [leaderboard],
  );
  const schoolWeeklyGoal = Math.max(500, leaderboard.filter((e) => e.isRealPeer).length * 250);

  const isModerator =
    currentUser.role === 'teacher' ||
    Boolean(currentUser.isMasterAdmin) ||
    isMasterAdminEmail(currentUser.email);

  const effectiveSchoolId = schoolId ?? currentUser.schoolId ?? 'school-default';

  const handleDebateClubInForum = (topic: NewsReadingClubTopic) => {
    setNewCategory('culture');
    setNewStudyGroup('Geral');
    setNewTitle(`Debate: ${topic.headline}`);
    setNewBody(
      `${topic.summary}\n\nPerguntas para debate:\n${topic.prompts
        .map((p, i) => `${i + 1}. ${p}`)
        .join('\n')}`,
    );
    setTab('forum');
    setShowComposer(true);
  };

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newBody.trim()) return;
    const modCheck = await moderateForumContent(`${newTitle} ${newBody} ${newSnippet}`, {
      language: activeCourse.code,
      context: 'post',
    });
    if (modCheck.severity === 'block' || !modCheck.allowed) {
      setModerationError(modCheck.reasonPt || 'Conteúdo bloqueado pela moderação.');
      return;
    }
    setModerationError(null);
    onCreatePost({
      languageCode: activeCourse.code,
      level: newLevel,
      category: newCategory,
      title: newTitle.trim(),
      body: newBody.trim(),
      targetSnippet: newSnippet.trim() || undefined,
      studyGroup: newStudyGroup,
    });
    setNewTitle('');
    setNewBody('');
    setNewSnippet('');
    setShowComposer(false);
  };

  const handleSendReply = async (postId: string) => {
    const text = (replyDrafts[postId] ?? '').trim();
    if (!text) return;
    const correction = (correctionDrafts[postId] ?? '').trim() || undefined;
    const modCheck = await moderateForumContent(`${text} ${correction ?? ''}`, {
      language: activeCourse.code,
      context: 'reply',
    });
    if (modCheck.severity === 'block' || !modCheck.allowed) {
      setModerationError(modCheck.reasonPt || 'Resposta bloqueada pela moderação.');
      return;
    }
    setModerationError(null);
    onReplyPost(postId, text, correction);
    setReplyDrafts((prev) => ({ ...prev, [postId]: '' }));
    setCorrectionDrafts((prev) => ({ ...prev, [postId]: '' }));
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 ring-1 ring-indigo-200">
              <Users className="h-3.5 w-3.5" />
              Comunidade · {activeCourse.flag} {activeCourse.namePt}
            </span>
            {schoolName && (
              <span
                data-testid="school-isolation-badge"
                className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800 ring-1 ring-emerald-200"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                Escola: {schoolName} · Ranking e fórum isolados
              </span>
            )}
          </div>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-slate-900">
            Ligas &amp; Fórum de {activeCourse.namePt}
          </h1>
          <p className="mt-0.5 text-sm text-slate-600">
            Compita de forma saudável nas ligas semanais deste idioma, tire dúvidas e receba correções de colegas e professores.
          </p>
        </div>

        <div className="inline-flex rounded-2xl border border-slate-200 bg-white p-1 shadow-2xs self-start">
          <button
            type="button"
            data-testid="community-tab-leagues"
            onClick={() => setTab('leagues')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
              tab === 'leagues' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Trophy className="h-3.5 w-3.5" />
            <span>Ligas &amp; Ranking</span>
          </button>
          <button
            type="button"
            data-testid="community-tab-forum"
            onClick={() => setTab('forum')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
              tab === 'forum' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span>Fórum ({langPosts.length})</span>
          </button>
        </div>
      </div>

      {tab === 'leagues' ? (
        <div className="space-y-5">
          {/* Current League Banner */}
          <div
            data-testid="league-opt-in-card"
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-200 bg-indigo-50/70 px-4 py-3 text-xs text-indigo-950"
          >
            <div className="min-w-0 flex-1">
              <p className="font-bold">Ranking anonimizado da escola (opt-in LGPD)</p>
              <p className="text-[11px] text-indigo-800">
                Seu e-mail nunca é exibido. Ao ativar, colegas veem apenas seu apelido, avatar e XP.
              </p>
              {leagueOptInStatus && (
                <p className="mt-1 text-[11px] font-semibold text-emerald-800">{leagueOptInStatus}</p>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                maxLength={40}
                value={leagueAlias}
                onChange={(e) => setLeagueAlias(e.target.value)}
                data-testid="league-alias-input"
                placeholder="Apelido na liga (opcional)"
                aria-label="Apelido na liga"
                className="min-h-8 rounded-xl border border-indigo-200 bg-white px-2.5 py-1 text-xs text-slate-900 placeholder:text-slate-400"
              />
              <button
                type="button"
                disabled={leagueSaving}
                data-testid="league-opt-in-toggle"
                onClick={() => void handleSaveLeagueOptIn(!leagueOptIn)}
                className={`inline-flex min-h-8 items-center rounded-xl px-3 py-1 text-xs font-bold transition cursor-pointer ${
                  leagueOptIn
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-white text-indigo-700 border border-indigo-300 hover:bg-indigo-100'
                }`}
              >
                {leagueOptIn ? 'Participando da Liga' : 'Participar da Liga'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-2xs md:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${myLeague.colorClass}`}>
                    <span>{myLeague.badge}</span>
                    <span>{myLeague.namePt}</span>
                  </span>
                  <h2 className="mt-2 font-display text-lg font-extrabold text-slate-900">
                    Sua posição em {activeCourse.namePt}: #{myRank}
                  </h2>
                  <p className="text-xs text-slate-600">
                    Você acumulou <strong>{myWeeklyXp} XP</strong> esta semana ({weekKey}) estudando {activeCourse.namePt}. Top 3 sobem de divisão!
                  </p>
                </div>
                <div className="rounded-2xl bg-blue-50 px-4 py-3 text-center">
                  <p className="font-mono text-2xl font-extrabold text-blue-700">{myWeeklyXp}</p>
                  <p className="text-[11px] font-bold text-blue-700 dark:text-blue-300">XP Semanal</p>
                  <span
                    className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      realtimeConnected
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {realtimeConnected ? 'Supabase Realtime' : 'Modo Local'}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {LEAGUES.map((tier) => (
                  <span
                    key={tier.id}
                    className={`rounded-lg border px-2 py-1 text-[11px] font-bold ${
                      tier.id === myLeague.id
                        ? `${tier.colorClass} ring-2 ring-blue-400`
                        : 'border-slate-200 bg-slate-50 text-slate-500'
                    }`}
                  >
                    {tier.badge} {tier.namePt.replace('Liga ', '')} ({tier.minWeeklyXp}+)
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-5">
              <h3 className="flex items-center gap-1.5 font-display text-sm font-bold text-emerald-950">
                <Sparkles className="h-4 w-4 text-emerald-600" />
                Como subir no Ranking
              </h3>
              <ul className="mt-2.5 space-y-1.5 text-xs text-emerald-900">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  Conclua unidades (+35 XP)
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  Faça Simulados Oficiais (+60 XP)
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  Ajude colegas no Fórum (+5 XP)
                </li>
              </ul>
            </div>
          </div>

          {/* Desafio do Mês & Desafio Semanal da Escola */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div
              data-testid="monthly-challenge-card"
              className="fb-card-primary rounded-3xl border border-indigo-200 bg-gradient-to-r from-indigo-50/90 to-blue-50/80 p-5 shadow-2xs dark:border-indigo-900 dark:from-indigo-950/50 dark:to-slate-900"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-indigo-100 px-2.5 py-0.5 text-[10px] font-extrabold text-indigo-800 dark:bg-indigo-900/70 dark:text-indigo-200">
                    <Trophy className="h-3 w-3" /> Desafio do Mês · {monthlyChallenge.badgeLabel}
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-extrabold text-slate-900 dark:text-slate-100">
                    {monthlyChallenge.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    {monthlyChallenge.description}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-extrabold text-indigo-700 dark:text-indigo-300">
                    {Math.min(myWeeklyXp, monthlyChallenge.goalXp)} / {monthlyChallenge.goalXp} XP
                  </span>
                  {onClaimChallenge && (
                    <button
                      type="button"
                      data-testid="claim-monthly-challenge-btn"
                      disabled={challengeClaimed || myWeeklyXp < monthlyChallenge.goalXp}
                      onClick={() => onClaimChallenge(monthlyChallenge.id, monthlyChallenge.xpReward)}
                      className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                        challengeClaimed
                          ? 'bg-emerald-100 text-emerald-800 cursor-default'
                          : myWeeklyXp >= monthlyChallenge.goalXp
                            ? 'bg-indigo-600 text-white hover:bg-indigo-700 cursor-pointer'
                            : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      {challengeClaimed ? 'Resgatado ✓' : `Resgatar +${monthlyChallenge.xpReward} XP`}
                    </button>
                  )}
                </div>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/80 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-indigo-600 transition-all"
                  style={{ width: `${Math.min(100, Math.round((myWeeklyXp / monthlyChallenge.goalXp) * 100))}%` }}
                />
              </div>
            </div>

            <div
              data-testid="school-weekly-challenge-card"
              className="rounded-3xl border border-amber-200 bg-gradient-to-r from-amber-50/90 to-orange-50/70 p-5 shadow-2xs dark:border-amber-800/80 dark:from-amber-950/50 dark:to-slate-900"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-extrabold text-amber-900 dark:bg-amber-900/70 dark:text-amber-200">
                    <Building2 className="h-3 w-3" /> Desafio Semanal da Escola
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-extrabold text-slate-900 dark:text-slate-100">
                    Meta Coletiva {schoolName ? `· ${schoolName}` : 'da Turma'}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    Somem XP juntos nesta semana ({weekKey}) em {activeCourse.namePt} para desbloquear destaque no mural.
                  </p>
                </div>
                <span className="font-mono text-xs font-extrabold text-amber-800 dark:text-amber-300">
                  {Math.min(schoolWeeklyXp, schoolWeeklyGoal)} / {schoolWeeklyGoal} XP
                </span>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/80 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-amber-500 transition-all"
                  style={{ width: `${Math.min(100, Math.round((schoolWeeklyXp / schoolWeeklyGoal) * 100))}%` }}
                />
              </div>
            </div>
          </div>

          <CommunityClubCards
            languageCode={activeCourse.code}
            schoolId={effectiveSchoolId}
            users={users}
            classes={classes}
            onDebateInForum={handleDebateClubInForum}
          />

          <CommunityLeaderboardTable
            activeCourse={activeCourse}
            leaderboard={leaderboard}
          />

          <NationalLeagueCard
            schools={schools}
            users={users}
            currentSchoolId={effectiveSchoolId}
            currentSchoolName={schoolName}
          />
        </div>
      ) : (
        <div className="space-y-4">
          {/* Forum Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {(['ALL', 'question', 'correction', 'culture', 'milestone', 'study_partner'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                    categoryFilter === cat
                      ? 'bg-slate-900 text-white'
                      : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {cat === 'ALL' ? 'Todos' : CATEGORY_LABELS[cat]}
                </button>
              ))}
            </div>

            <button
              type="button"
              data-testid="community-new-post-btn"
              onClick={() => setShowComposer((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700 cursor-pointer"
            >
              <PlusCircle className="h-4 w-4" />
              <span>Nova Publicação</span>
            </button>
          </div>

          {/* Grupos de Estudo Filter */}
          <div data-testid="study-group-filter-bar" className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-[11px] font-bold text-slate-500">Grupos de Estudo:</span>
            {(['ALL', ...STUDY_GROUPS] as const).map((group) => (
              <button
                key={group}
                type="button"
                onClick={() => setStudyGroupFilter(group)}
                className={`rounded-full px-3 py-1 text-[11px] font-bold transition cursor-pointer ${
                  studyGroupFilter === group
                    ? 'bg-indigo-600 text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {group === 'ALL' ? 'Todos os grupos' : group}
              </button>
            ))}
          </div>

          {showComposer && (
            <form
              onSubmit={handlePublish}
              className="space-y-3 rounded-3xl border border-blue-200 bg-white p-5 shadow-sm"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as CommunityPost['category'])}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800"
                >
                  <option value="question">Dúvida</option>
                  <option value="correction">Pedir Correção de Texto</option>
                  <option value="culture">Cultura &amp; Dica</option>
                  <option value="milestone">Conquista</option>
                  <option value="study_partner">Parceiro de Estudo</option>
                </select>
                <select
                  value={newStudyGroup}
                  onChange={(e) => setNewStudyGroup(e.target.value as (typeof STUDY_GROUPS)[number])}
                  aria-label="Grupo de Estudo"
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800"
                >
                  {STUDY_GROUPS.map((group) => (
                    <option key={group} value={group}>
                      Grupo: {group}
                    </option>
                  ))}
                </select>
                <select
                  value={newLevel}
                  onChange={(e) => setNewLevel(e.target.value as CEFRLevel)}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800"
                >
                  {(['A1', 'A2', 'B1', 'B2', 'C1'] as CEFRLevel[]).map((lvl) => (
                    <option key={lvl} value={lvl}>
                      Nível {lvl}
                    </option>
                  ))}
                </select>
              </div>
              <input
                type="text"
                required
                data-testid="community-post-title"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder={`Título da publicação em ${activeCourse.namePt}...`}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900"
              />
              <textarea
                required
                rows={3}
                data-testid="community-post-body"
                value={newBody}
                onChange={(e) => setNewBody(e.target.value)}
                placeholder="Explique sua dúvida, compartilhe sua conquista ou peça feedback..."
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900"
              />
              <input
                type="text"
                value={newSnippet}
                onChange={(e) => setNewSnippet(e.target.value)}
                placeholder={`Frase opcional no idioma (${activeCourse.namePt}) para correção...`}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-800"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowComposer(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  data-testid="community-publish-btn"
                  className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700 cursor-pointer"
                >
                  Publicar no Fórum
                </button>
              </div>
            </form>
          )}

          {moderationError && (
            <div
              data-testid="forum-moderation-alert"
              className="flex items-center justify-between gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-800"
            >
              <span data-testid="community-moderation-error">🛡️ {moderationError}</span>
              <button
                type="button"
                onClick={() => setModerationError(null)}
                className="text-[11px] font-bold underline cursor-pointer"
              >
                Fechar
              </button>
            </div>
          )}

          {/* Posts List */}
          <div className="space-y-4">
            {langPosts.length === 0 && (
              <EmptyStateCard
                icon={MessageSquare}
                title="Nenhuma publicação nesta categoria"
                description="Seja o primeiro(a) a iniciar uma conversa, pedir correção de frase ou procurar um parceiro de estudo!"
                actionLabel="Criar publicação"
                onAction={() => setShowComposer(true)}
                testId="empty-community-posts"
              />
            )}
            {langPosts.map((post) => (
              <CommunityPostCard
                key={post.id}
                post={post}
                currentUser={currentUser}
                activeLanguageCode={activeCourse.code}
                isModerator={isModerator}
                categoryLabel={CATEGORY_LABELS[post.category]}
                quickReactions={QUICK_REACTIONS}
                replyDraft={replyDrafts[post.id] ?? ''}
                correctionDraft={correctionDrafts[post.id] ?? ''}
                onChangeReplyDraft={(value) =>
                  setReplyDrafts((prev) => ({ ...prev, [post.id]: value }))
                }
                onChangeCorrectionDraft={(value) =>
                  setCorrectionDrafts((prev) => ({ ...prev, [post.id]: value }))
                }
                onToggleLike={() => onToggleLikePost(post.id)}
                onToggleReaction={
                  onToggleReaction ? (emoji) => onToggleReaction(post.id, emoji) : undefined
                }
                onAcceptCorrection={
                  onAcceptCorrection ? (replyId) => onAcceptCorrection(post.id, replyId) : undefined
                }
                onSendReply={() => handleSendReply(post.id)}
                onDelete={() => onDeletePost(post.id)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
