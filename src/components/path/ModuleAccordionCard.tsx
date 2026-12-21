/**
 * @file src/components/path/ModuleAccordionCard.tsx
 * @description Acordeão de módulo CEFR com lista de unidades, progresso parcial, dicas de imersão e ponto de verificação (Podcast/Vídeo).
 * @exports ModuleAccordionCard
 */
import {
  Activity,
  AlertCircle,
  Award,
  Bell,
  BellOff,
  BookOpenCheck,
  Briefcase,
  Calendar,
  CheckCircle2,
  Clapperboard,
  Clock,
  CloudSun,
  Coffee,
  Compass,
  Cpu,
  Crown,
  Factory,
  Flag,
  GitBranch,
  Globe,
  Hand,
  Handshake,
  HeartPulse,
  HelpCircle,
  History,
  Home,
  Laptop,
  Layers,
  Lightbulb,
  MessageSquareQuote,
  Newspaper,
  Plane,
  Play,
  Presentation,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Snowflake,
  Sparkle,
  Sparkles,
  Target,
  Timer,
  Users,
} from 'lucide-react';
import type { CEFRLevel, LanguageCode, Topic, UserProfile } from '../../types/learning';
import { getImmersionStrings, isImmersionLevel } from '../../utils/immersion';
import type { TrailCheckpointTarget } from '../TrailCheckpointModal';
import { buildModuleCheckpoint } from '../../utils/curriculum/checkpointEngine';
import { resolveModuleEcosystem } from '../../utils/curriculum/moduleEcosystem';
import { ModuleAccordionHeader } from '../trail/ModuleAccordionHeader';

const TOPIC_ICONS = {
  Activity,
  AlertCircle,
  Award,
  Bell,
  BellOff,
  BookOpenCheck,
  Briefcase,
  Calendar,
  Clock,
  CloudSun,
  Coffee,
  Compass,
  Cpu,
  Crown,
  Factory,
  GitBranch,
  Globe,
  Hand,
  Handshake,
  HeartPulse,
  HelpCircle,
  History,
  Home,
  Laptop,
  Layers,
  MessageSquareQuote,
  Newspaper,
  Plane,
  Presentation,
  ShieldCheck,
  ShoppingBag,
  Snowflake,
  Sparkle,
  Sparkles,
  Target,
  Timer,
  Users,
} as const;

function getTopicIcon(name: string) {
  return TOPIC_ICONS[name as keyof typeof TOPIC_ICONS] ?? Sparkles;
}

const LEVEL_COLORS: Record<CEFRLevel, string> = {
  A1: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-800',
  A2: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/60 dark:text-sky-200 dark:border-sky-800',
  B1: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-800',
  B2: 'bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/60 dark:text-violet-200 dark:border-violet-800',
  C1: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-200 dark:border-rose-800',
};

interface ModuleAccordionCardProps {
  mod: {
    key: string;
    level: CEFRLevel;
    title: string;
    topics: Topic[];
  };
  courseCode: LanguageCode;
  currentUser: UserProfile;
  completedTopicIds: string[];
  nextTopicId?: string;
  offlineIds: string[];
  isCurrentModule: boolean;
  isExpanded: boolean;
  /** F2 — pré-requisito faltante por unidade (soft gate): topicId → título da unidade recomendada. */
  prerequisiteLabels?: Record<string, string>;
  onToggle: () => void;
  onStartTopic: (topic: Topic) => void;
  onPracticeTopicWithAI?: (topic: Topic) => void;
  onOpenCheckpoint: (target: TrailCheckpointTarget) => void;
  /** M5 — abre diretamente Gramática, Escrita/Script, Podcast ou Vídeo do módulo. */
  onOpenModuleResource?: (payload: {
    viewMode: 'guide' | 'scripts' | 'podcasts' | 'videos';
    search?: string;
    level?: 'ALL' | CEFRLevel;
  }) => void;
  onOpenSpecializedTracks?: () => void;
}

export function ModuleAccordionCard({
  mod,
  courseCode,
  currentUser,
  completedTopicIds,
  nextTopicId,
  offlineIds,
  isCurrentModule,
  isExpanded,
  prerequisiteLabels = {},
  onToggle,
  onStartTopic,
  onPracticeTopicWithAI,
  onOpenCheckpoint,
  onOpenModuleResource,
  onOpenSpecializedTracks,
}: ModuleAccordionCardProps) {
  const ecosystem = isExpanded
    ? resolveModuleEcosystem(courseCode, mod.level, mod.title, mod.topics)
    : null;
  const moduleDoneCount = mod.topics.filter((ft) =>
    completedTopicIds.includes(ft.id),
  ).length;
  const modulePct =
    mod.topics.length > 0
      ? Math.round((moduleDoneCount / mod.topics.length) * 100)
      : 0;

  // F4 — checkpoint cumulativo real por módulo (não mais podcast/video "concluir +60XP").
  // `moduleId` estável (`topic.moduleId`), fallback `mod.key`.
  const stableModuleId = mod.topics.find((t) => t.moduleId)?.moduleId ?? mod.key;
  const moduleCheckpoint = buildModuleCheckpoint(
    stableModuleId,
    mod.topics,
    { languageCode: courseCode, titlePt: `${mod.title} (${mod.level})`, moduleId: stableModuleId },
  );
  const checkpointId = moduleCheckpoint.id;
  const checkpointKind = 'quiz' as const;
  const checkpointDone = (
    currentUser.completedCheckpoints ?? []
  ).includes(checkpointId);

  return (
    <div className="space-y-3">
      <ModuleAccordionHeader
        moduleKey={mod.key}
        level={mod.level}
        moduleTitle={mod.title}
        arcTitle={mod.topics[0]?.arcTitlePt}
        arcGoal={mod.topics[0]?.arcGoalPt}
        isPreA1={Boolean(mod.topics[0]?.preA1Foundation)}
        doneCount={moduleDoneCount}
        totalCount={mod.topics.length}
        pct={modulePct}
        isExpanded={isExpanded}
        isCurrentModule={isCurrentModule}
        onToggle={onToggle}
      />

      {isExpanded && (
        <div className="space-y-3 pl-1 sm:pl-2">
          {mod.topics.map((topic, idx) => {
            const Icon = getTopicIcon(topic.icon);
            const isCompleted = completedTopicIds.includes(topic.id);
            const isNext = nextTopicId === topic.id && !isCompleted;
            const savedProgress = !isCompleted
              ? currentUser.topicStepProgress?.[topic.id]
              : undefined;
            const hasPartialProgress = Boolean(
              savedProgress &&
                (savedProgress.stepIdx > 0 ||
                  savedProgress.completedSteps.length > 0),
            );
            const partialPct = savedProgress
              ? Math.min(
                  95,
                  Math.max(
                    10,
                    Math.round(
                      ((savedProgress.stepIdx + 1) /
                        Math.max(1, savedProgress.totalSteps)) *
                        100,
                    ),
                  ),
                )
              : 0;

            return (
              <div key={topic.id} className="relative flex gap-4">
                {idx < mod.topics.length - 1 && (
                  <div
                    className="absolute top-12 bottom-[-16px] left-6 hidden w-0.5 bg-slate-200 sm:block"
                    aria-hidden="true"
                  />
                )}

                <div className="relative z-10 mt-5 hidden sm:block">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl border-2 shadow-xs transition ${
                      isCompleted
                        ? 'border-emerald-500 bg-emerald-500 text-white'
                        : isNext
                          ? 'border-blue-600 bg-blue-600 text-white ring-4 ring-blue-100'
                          : 'border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="h-6 w-6" />
                    ) : (
                      <Icon className="h-5 w-5" />
                    )}
                  </div>
                </div>

                <article
                  className={`flex-1 rounded-2xl border bg-white p-4 transition ${
                    isNext
                      ? 'border-blue-300 shadow-sm ring-1 ring-blue-100'
                      : 'border-slate-200/90 shadow-2xs hover:border-slate-300'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-bold ${LEVEL_COLORS[topic.level]}`}
                        >
                          {topic.level}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                          <Clock className="h-3.5 w-3.5" />
                          {topic.estimatedMinutes} min
                        </span>
                        {offlineIds.includes(topic.id) && (
                          <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                            Offline
                          </span>
                        )}
                        {isImmersionLevel(topic.level) && (
                          <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 ring-1 ring-indigo-200">
                            🌐 {getImmersionStrings(topic.languageCode ?? courseCode, topic.level).badgeLabel}
                          </span>
                        )}
                        {topic.isCustom && (
                          <span className="rounded-full bg-purple-50 px-2.5 py-0.5 text-[11px] font-semibold text-purple-700 ring-1 ring-purple-200">
                            Criado pelo Professor
                          </span>
                        )}
                        {topic.textProfilePending && !isCompleted && (
                          <span
                            className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold text-amber-800 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200"
                            title="F5 — texto abaixo do TEXT_PROFILE; conteúdo autoral pendente"
                          >
                            conteúdo em expansão
                          </span>
                        )}
                        {isCompleted && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                            <CheckCircle2 className="h-3 w-3" />
                            Concluído
                          </span>
                        )}
                        {!isCompleted && prerequisiteLabels[topic.id] && (
                          <span
                            data-testid={`prerequisite-badge-${topic.id}`}
                            className="inline-flex max-w-full items-center gap-1 truncate rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 ring-1 ring-amber-200"
                            title={`Recomendado após: ${prerequisiteLabels[topic.id]}`}
                          >
                            <AlertCircle className="h-3 w-3 shrink-0" />
                            <span className="truncate">
                              Recomendado após {prerequisiteLabels[topic.id]}
                            </span>
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-lg font-bold text-slate-900">
                        {isImmersionLevel(topic.level) ? topic.titleEn : topic.titlePt}
                      </h3>
                      <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                        {isImmersionLevel(topic.level) ? topic.titlePt : topic.titleEn}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {onPracticeTopicWithAI && (
                        <button
                          type="button"
                          onClick={() => onPracticeTopicWithAI(topic)}
                          className="inline-flex items-center gap-1 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-bold text-indigo-700 transition hover:bg-indigo-100 cursor-pointer"
                        >
                          <Sparkles className="h-3.5 w-3.5" />
                          <span>{getImmersionStrings(topic.languageCode ?? courseCode, topic.level).practiceWithAiBtn}</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onStartTopic(topic)}
                        className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${
                          isCompleted
                            ? 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                            : 'bg-blue-600 text-white shadow-xs hover:bg-blue-700'
                        }`}
                      >
                        {isCompleted ? (
                          <>
                            <RotateCcw className="h-3.5 w-3.5" />
                            <span>Refazer</span>
                          </>
                        ) : hasPartialProgress && savedProgress ? (
                          <>
                            <Play className="h-3.5 w-3.5 fill-white" />
                            <span>
                              Continuar ({savedProgress.stepIdx + 1}/
                              {savedProgress.totalSteps})
                            </span>
                          </>
                        ) : (
                          <>
                            <Play className="h-3.5 w-3.5 fill-white" />
                            <span>Começar</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <p className="mt-2 text-sm text-slate-600">{topic.subtitle}</p>

                  {hasPartialProgress && savedProgress && (
                    <div className="mt-3 rounded-xl border border-blue-200/80 bg-blue-50/70 px-3 py-2">
                      <div className="flex items-center justify-between text-[11px] font-bold text-blue-800">
                        <span>
                          Em andamento · Etapa {savedProgress.stepIdx + 1} de{' '}
                          {savedProgress.totalSteps}
                        </span>
                        <span className="font-mono">{partialPct}%</span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-blue-100">
                        <div
                          className="h-full rounded-full bg-blue-600 transition-all duration-300"
                          style={{ width: `${partialPct}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {topic.topicTipsSummary.length > 0 &&
                    (isNext ? (
                      <div className="topic-tips-box mt-3 rounded-xl border p-2.5">
                        <p className="topic-tips-title flex items-center gap-1.5 text-xs font-bold">
                          <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
                          <span>
                            {getImmersionStrings(topic.languageCode ?? courseCode, topic.level).tipsInTopicHeading}:
                          </span>
                        </p>
                        <ul className="mt-1.5 space-y-1">
                          {topic.topicTipsSummary.map((tipItem, tipIdx) => (
                            <li
                              key={tipIdx}
                              className="topic-tips-item flex items-start gap-2 text-xs leading-relaxed"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                              <span>{tipItem}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : (
                      <details className="topic-tips-box mt-3 rounded-xl border p-2.5">
                        <summary className="topic-tips-title flex cursor-pointer list-none items-center gap-1.5 text-xs font-bold select-none">
                          <Lightbulb className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                          <span>
                            Dicas desta unidade ({topic.topicTipsSummary.length})
                          </span>
                        </summary>
                        <ul className="mt-1.5 space-y-1">
                          {topic.topicTipsSummary.map((tipItem, tipIdx) => (
                            <li
                              key={tipIdx}
                              className="topic-tips-item flex items-start gap-2 text-xs leading-relaxed"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                              <span>{tipItem}</span>
                            </li>
                          ))}
                        </ul>
                      </details>
                    ))}

                  <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    <span>
                      {isNext
                        ? '5 habilidades · Vocab · Áudio · Leitura · Fala · Escrita'
                        : '5 habilidades'}
                    </span>
                    {topic.recycledLinks && topic.recycledLinks.length > 0 && (
                      <span
                        className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-800 ring-1 ring-amber-200 dark:bg-amber-950/60 dark:text-amber-200 dark:ring-amber-800"
                        title={`Revisão espiral de: ${topic.recycledLinks.map((l) => l.titlePt).join(', ')}`}
                      >
                        <RefreshCw className="h-2.5 w-2.5" />
                        Revisão Espiral ({topic.recycledLinks.length})
                      </span>
                    )}
                  </div>
                </article>
              </div>
            );
          })}

          {ecosystem && (onOpenModuleResource || onPracticeTopicWithAI || onOpenSpecializedTracks) && (
            <div
              data-testid="module-ecosystem-bar"
              className="flex min-w-0 flex-wrap items-center gap-1.5 rounded-2xl border border-slate-200 bg-slate-50/90 px-3 py-2.5 dark:border-slate-700/80 dark:bg-slate-900/70"
            >
              <span className="mr-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Ecossistema:
              </span>
              {onOpenModuleResource && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenModuleResource({
                        viewMode: 'guide',
                        search: ecosystem.grammarSearchHint,
                        level: mod.level,
                      })
                    }
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-blue-200 bg-white px-2 py-1 text-[11px] font-bold text-blue-700 transition hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-200 dark:hover:bg-blue-900/60"
                  >
                    <Lightbulb className="h-3 w-3 shrink-0" />
                    <span>Gramática ({ecosystem.grammarMatchCount})</span>
                  </button>
                  {ecosystem.scriptAvailable && (
                    <button
                      type="button"
                      onClick={() => onOpenModuleResource({ viewMode: 'scripts' })}
                      className={`inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 ${
                        ecosystem.scriptPriority
                          ? 'border-purple-300 bg-purple-100 text-purple-900 hover:bg-purple-200 dark:border-purple-700 dark:bg-purple-900/70 dark:text-purple-100'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      <span>{ecosystem.scriptPriority ? 'Pré-A1 Escrita' : 'Alfabeto'}</span>
                    </button>
                  )}
                  {ecosystem.podcastEpisode && (
                    <button
                      type="button"
                      onClick={() => onOpenModuleResource({ viewMode: 'podcasts' })}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-cyan-200 bg-white px-2 py-1 text-[11px] font-bold text-cyan-800 transition hover:bg-cyan-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-cyan-800 dark:bg-cyan-950/50 dark:text-cyan-200"
                    >
                      <span>Podcast</span>
                    </button>
                  )}
                  {ecosystem.videoClip && (
                    <button
                      type="button"
                      onClick={() => onOpenModuleResource({ viewMode: 'videos' })}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-rose-200 bg-white px-2 py-1 text-[11px] font-bold text-rose-800 transition hover:bg-rose-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-200"
                    >
                      <span>Vídeo</span>
                    </button>
                  )}
                </>
              )}
              {onPracticeTopicWithAI && mod.topics[0] && (
                <button
                  type="button"
                  onClick={() =>
                    onPracticeTopicWithAI(
                      mod.topics.find((t) => t.id === nextTopicId) ?? mod.topics[0],
                    )
                  }
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-emerald-200 bg-white px-2 py-1 text-[11px] font-bold text-emerald-800 transition hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200"
                >
                  <span>Tutor IA</span>
                </button>
              )}
              {onOpenSpecializedTracks && (
                <button
                  type="button"
                  onClick={onOpenSpecializedTracks}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-indigo-200 bg-white px-2 py-1 text-[11px] font-bold text-indigo-800 transition hover:bg-indigo-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-200"
                >
                  <span>Trilha Pro</span>
                </button>
              )}
            </div>
          )}

          <div
            data-testid="trail-checkpoint-card"
            className={`flex min-w-0 flex-wrap items-center justify-between gap-3 rounded-2xl border-2 p-4 transition ${
              checkpointDone
                ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-700 dark:bg-emerald-950/40'
                : 'border-amber-300 bg-amber-50/70 dark:border-amber-700 dark:bg-amber-950/40'
            }`}
          >
            <div className="flex min-w-0 items-center gap-3">
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                  checkpointDone
                    ? 'bg-emerald-500 text-white'
                    : 'bg-amber-400 text-slate-950'
                }`}
              >
                {checkpointDone ? (
                  <CheckCircle2 className="h-5 w-5" />
                ) : (
                  <Clapperboard className="h-5 w-5" />
                )}
              </span>
              <div className="min-w-0">
                <p className="flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                  <Flag className="h-3 w-3 shrink-0" />
                  <span className="truncate">Ponto de Verificação · {mod.title}</span>
                </p>
                <p className="break-words font-display text-sm font-extrabold text-slate-900 dark:text-slate-100">
                  Checkpoint Cumulativo ({mod.level}) — Cobrir todas as unidades do módulo
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onOpenCheckpoint({
                  id: checkpointId,
                  kind: checkpointKind,
                  level: mod.level,
                  titlePt: `${mod.title} (${mod.level})`,
                  checkpoint: moduleCheckpoint,
                })
              }
              className={`rounded-xl px-4 py-2 text-xs font-extrabold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 cursor-pointer ${
                checkpointDone
                  ? 'border border-emerald-300 bg-white text-emerald-800 hover:bg-emerald-50 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-200 dark:hover:bg-emerald-900/60'
                  : 'bg-amber-700 text-white hover:bg-amber-800'
              }`}
            >
              {checkpointDone ? 'Revisar Checagem' : 'Abrir Checagem (+60 XP)'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
