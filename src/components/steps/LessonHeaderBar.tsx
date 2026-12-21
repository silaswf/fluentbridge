/**
 * @file src/components/steps/LessonHeaderBar.tsx
 * @description Barra superior do LessonPlayer com progresso, corações, XP, badge adaptativo IRT/CAT, alternância de sotaque/escrita, configurações mobile e faixa de etapas.
 * @exports LessonHeaderBar
 */
import {
  Check,
  Flame,
  Heart,
  Infinity as InfinityIcon,
  Lightbulb,
  Settings,
  Volume2,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';
import { getRegionalAccents } from '../../data/regionalAccents';
import type {
  LanguageCode,
  LanguageDialect,
  LessonStep,
  Topic,
} from '../../types/learning';
import type { AdaptiveDifficultyMode } from '../../utils/adaptiveDifficulty';
import { formatAccentOptionLabel } from '../../utils/accentPreference';
import { AccentBadge } from '../common/AccentBadge';
import type { HebrewScriptMode } from '../../utils/hebrewNiqqud';
import { tUi, type UiLocale } from '../../utils/i18n';
import { isImmersionLevel } from '../../utils/immersion';
import type { IrtTierMeta } from '../../utils/irtDifficultyEngine';
import type { JapaneseScriptMode } from '../../utils/japaneseKana';
import { getStepStageMeta } from '../../utils/vocabUnlock';

interface LessonHeaderBarProps {
  topic: Topic;
  steps: LessonStep[];
  stepIdx: number;
  completedStepIndices: number[];
  maxReachedStepIdx: number;
  progressPct: number;
  xpPulse: number | null;
  combo: number;
  hearts: number;
  relaxedMode: boolean;
  muted: boolean;
  dialectCode: string;
  dialects: LanguageDialect[];
  langKey: LanguageCode;
  uiLocale: UiLocale;
  adaptiveLabelPt: string;
  adaptiveSummaryPt: string;
  irtTierMeta: IrtTierMeta;
  irtTheta: number;
  mobileSettingsOpen: boolean;
  mobileStepsExpanded: boolean;
  showPtTranslation: boolean;
  jaScriptMode: JapaneseScriptMode;
  heScriptMode: HebrewScriptMode;
  showVocabDrawer: boolean;
  topicVocabCount: number;
  activeHint: string | null;
  showHint: boolean;
  currentStep: LessonStep;
  onClose: () => void;
  onToggleRelaxedMode: () => void;
  onToggleSound: () => void;
  onCycleDialect: () => void;
  onChangeDialect: (code: string) => void;
  onCycleAdaptiveOverride: (updater: (prev: AdaptiveDifficultyMode | null) => AdaptiveDifficultyMode | null) => void;
  onToggleMobileSettings: () => void;
  onToggleMobileSteps: () => void;
  onTogglePtTranslation: () => void;
  onToggleJaScriptMode: () => void;
  onToggleHeScriptMode: () => void;
  onToggleVocabDrawer: () => void;
  onToggleHint: () => void;
  onJumpToStep: (idx: number) => void;
}

export function LessonHeaderBar({
  topic,
  steps,
  stepIdx,
  completedStepIndices,
  maxReachedStepIdx,
  progressPct,
  xpPulse,
  combo,
  hearts,
  relaxedMode,
  muted,
  dialectCode,
  dialects,
  langKey,
  uiLocale,
  adaptiveLabelPt,
  adaptiveSummaryPt,
  irtTierMeta,
  irtTheta,
  mobileSettingsOpen,
  mobileStepsExpanded,
  showPtTranslation,
  jaScriptMode,
  heScriptMode,
  showVocabDrawer,
  topicVocabCount,
  activeHint,
  showHint,
  currentStep,
  onClose,
  onToggleRelaxedMode,
  onToggleSound,
  onCycleDialect,
  onChangeDialect,
  onCycleAdaptiveOverride,
  onToggleMobileSettings,
  onToggleMobileSteps,
  onTogglePtTranslation,
  onToggleJaScriptMode,
  onToggleHeScriptMode,
  onToggleVocabDrawer,
  onToggleHint,
  onJumpToStep,
}: LessonHeaderBarProps) {
  const activeDialectObj = dialects.find((d) => d.code === dialectCode) ?? dialects[0];

  const handleCycleAdaptive = () => {
    onCycleAdaptiveOverride((prev) =>
      prev === null
        ? 'guided'
        : prev === 'guided'
          ? 'immersive'
          : prev === 'immersive'
            ? 'balanced'
            : null,
    );
  };

  return (
    <header className="safe-pt-3 border-b border-slate-200/80 bg-white dark:bg-slate-900 px-4 pb-3 sm:px-6">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={onClose}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-slate-100 cursor-pointer"
          aria-label="Sair da lição"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex flex-1 flex-col gap-1">
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
            <span className="truncate">{topic.titlePt}</span>
            <span className="font-mono">
              {stepIdx + 1} / {steps.length}
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              role="progressbar"
              aria-label="Progresso da lição"
              aria-valuenow={Math.round(progressPct)}
              aria-valuemin={0}
              aria-valuemax={100}
              className="h-full rounded-full bg-blue-600 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {xpPulse !== null && (
            <span
              data-testid="lesson-xp-pulse"
              className="animate-fade-up inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 font-mono text-[11px] font-extrabold text-amber-800 shadow-xs"
            >
              <Zap className="h-3 w-3 text-amber-600" />+{xpPulse} XP
            </span>
          )}
          {combo >= 2 && (
            <span className="hidden items-center gap-1 rounded-full bg-orange-100 px-2.5 py-1 font-mono text-[11px] font-extrabold text-orange-700 sm:inline-flex">
              <Flame className="h-3.5 w-3.5 fill-orange-500 text-orange-600" />
              {combo}x
            </span>
          )}

          <button
            type="button"
            onClick={onToggleRelaxedMode}
            className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 font-mono text-xs font-bold transition cursor-pointer ${
              relaxedMode
                ? 'border-blue-200 bg-blue-50 text-blue-700'
                : 'border-rose-200 bg-rose-50 text-rose-700'
            }`}
            title={
              relaxedMode
                ? 'Modo Sem Pressão ativo (clique para usar 5 vidas)'
                : 'Vidas restantes (clique para Modo Sem Pressão ∞)'
            }
          >
            <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" />
            {relaxedMode ? <InfinityIcon className="h-3.5 w-3.5" /> : <span>{hearts}</span>}
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            className="hidden h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 sm:inline-flex cursor-pointer"
            title={muted ? 'Ativar sons' : 'Silenciar efeitos sonoros'}
            aria-label="Alternar sons"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>

          {activeDialectObj && dialects.length > 1 && (
            <button
              type="button"
              onClick={onCycleDialect}
              className="hidden items-center rounded-xl border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 sm:inline-flex cursor-pointer"
              title="Alternar sotaque"
            >
              <AccentBadge
                label={activeDialectObj.code.split('-')[1] ?? activeDialectObj.code}
                regionPt={activeDialectObj.label}
              />
            </button>
          )}

          <span
            data-testid="irt-difficulty-badge"
            title={`${irtTierMeta.descriptionPt} (θ = ${irtTheta.toFixed(2)})`}
            className={`hidden items-center gap-1 rounded-xl px-2.5 py-1.5 text-[11px] font-bold md:inline-flex ${irtTierMeta.badgeClass}`}
          >
            <span>{irtTierMeta.labelPt}</span>
          </span>

          <button
            type="button"
            data-testid="adaptive-difficulty-badge"
            onClick={handleCycleAdaptive}
            title={adaptiveSummaryPt}
            className="hidden rounded-xl border border-indigo-200 bg-indigo-50/70 px-2.5 py-1.5 text-[11px] font-bold text-indigo-800 hover:bg-indigo-100 md:inline-flex cursor-pointer"
          >
            ⚡ {adaptiveLabelPt}
          </button>

          <button
            type="button"
            data-testid="lesson-mobile-settings-btn"
            onClick={onToggleMobileSettings}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 md:hidden cursor-pointer"
            aria-label={tUi(uiLocale, 'lesson.settingsTitle')}
            title={tUi(uiLocale, 'lesson.settingsTitle')}
          >
            <Settings className="h-4 w-4" />
          </button>

          {isImmersionLevel(topic.level) && (
            <button
              type="button"
              onClick={onTogglePtTranslation}
              className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-[11px] font-bold transition cursor-pointer ${
                showPtTranslation
                  ? 'border-indigo-400 bg-indigo-100 text-indigo-900'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
              title="Alternar auxílio em Português para níveis B2/C1"
            >
              <span>🌐 {showPtTranslation ? 'Imersão' : 'Traduzir PT'}</span>
            </button>
          )}

          {topic.languageCode === 'ja' && (
            <button
              type="button"
              data-testid="ja-kana-toggle"
              onClick={onToggleJaScriptMode}
              className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-[11px] font-bold transition cursor-pointer ${
                jaScriptMode === 'kana'
                  ? 'border-violet-400 bg-violet-100 text-violet-900'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
              title="Alternar entre escrita padrão (Kanji + Kana) e 100% Hiragana/Katakana"
            >
              <span>{jaScriptMode === 'kana' ? 'あいう Kana' : '漢字 Padrão'}</span>
            </button>
          )}

          {topic.languageCode === 'he' && (
            <button
              type="button"
              data-testid="he-niqqud-toggle"
              onClick={onToggleHeScriptMode}
              className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-[11px] font-bold transition cursor-pointer ${
                heScriptMode === 'modern'
                  ? 'border-blue-400 bg-blue-100 text-blue-900'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
              title="Alternar entre Hebraico com Niqqud (vogais) e escrita moderna sem vogais"
            >
              <span>{heScriptMode === 'modern' ? 'עב Moderno' : 'נִקּוּד Niqqud'}</span>
            </button>
          )}

          {topicVocabCount > 0 && (
            <button
              type="button"
              data-testid="unit-vocab-drawer-btn"
              onClick={onToggleVocabDrawer}
              className={`hidden sm:inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-[11px] font-bold transition cursor-pointer ${
                showVocabDrawer
                  ? 'border-cyan-400 bg-cyan-100 text-cyan-900'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
              title="Consultar vocabulário desta unidade"
            >
              <span>Vocab ({topicVocabCount})</span>
            </button>
          )}

          {activeHint && (
            <button
              type="button"
              onClick={onToggleHint}
              className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                showHint
                  ? 'border-amber-400 bg-amber-100 text-amber-900'
                  : 'border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100'
              }`}
            >
              <Lightbulb className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Dica</span>
            </button>
          )}
        </div>
      </div>

      {/* Mobile Lesson Settings Drawer */}
      {mobileSettingsOpen && (
        <div
          data-testid="lesson-mobile-settings-panel"
          className="mx-auto mt-2.5 max-w-4xl rounded-2xl border border-slate-200 bg-slate-50 p-3 space-y-2.5 md:hidden"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={onToggleSound}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs font-bold text-slate-700 cursor-pointer"
            >
              {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
              <span>{muted ? 'Som OFF' : 'Som ON'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleRelaxedMode}
              className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-bold cursor-pointer ${
                relaxedMode
                  ? 'border-blue-200 bg-blue-50 text-blue-700'
                  : 'border-slate-200 bg-white dark:bg-slate-900 text-slate-700'
              }`}
            >
              <Heart className="h-3.5 w-3.5 text-rose-500" />
              <span>{relaxedMode ? 'Sem Pressão ∞' : '5 Vidas'}</span>
            </button>

            <button
              type="button"
              onClick={handleCycleAdaptive}
              className="rounded-xl border border-indigo-200 bg-indigo-50 px-2.5 py-1.5 text-[11px] font-bold text-indigo-800 cursor-pointer"
            >
              ⚡ {adaptiveLabelPt}
            </button>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold text-slate-600">Sotaque:</span>
            <select
              value={dialectCode}
              onChange={(e) => onChangeDialect(e.target.value)}
              className="flex-1 rounded-xl border border-slate-200 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs font-bold text-slate-800"
            >
              {getRegionalAccents(langKey).map((acc) => (
                <option key={acc.code} value={acc.code}>
                  {formatAccentOptionLabel(acc)}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Mobile compact steps toggle + Desktop stage strip */}
      <div className="mx-auto mt-2 flex max-w-4xl items-center justify-between sm:hidden">
        <button
          type="button"
          data-testid="mobile-steps-toggle"
          onClick={onToggleMobileSteps}
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-bold text-slate-700 cursor-pointer"
        >
          <span>
            Etapa {stepIdx + 1}/{steps.length} · {getStepStageMeta(currentStep).label}{' '}
            {mobileStepsExpanded ? '▴' : '▾'}
          </span>
        </button>
      </div>

      <div
        className={`mx-auto mt-2.5 max-w-4xl items-center gap-1.5 overflow-x-auto pb-0.5 ${
          mobileStepsExpanded ? 'flex' : 'hidden sm:flex'
        }`}
      >
        {steps.map((s, idx) => {
          const stage = getStepStageMeta(s);
          const isCurrent = idx === stepIdx;
          const isDone = completedStepIndices.includes(idx) || idx < stepIdx;
          const isReachable = idx <= maxReachedStepIdx || isDone;
          return (
            <button
              key={s.id}
              type="button"
              disabled={!isReachable}
              onClick={() => onJumpToStep(idx)}
              className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold transition ${
                isCurrent
                  ? 'border-blue-500 bg-blue-600 text-white shadow-2xs'
                  : isDone
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 cursor-pointer'
                    : isReachable
                      ? 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 cursor-pointer'
                      : 'border-slate-200/70 bg-slate-50/50 text-slate-400 cursor-not-allowed'
              }`}
              title={`Etapa ${idx + 1}: ${stage.label}`}
            >
              {isDone && !isCurrent ? (
                <Check className="h-3 w-3 text-emerald-600" />
              ) : (
                <span className="font-mono text-[10px] opacity-80">{idx + 1}.</span>
              )}
              <span>{stage.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
}
