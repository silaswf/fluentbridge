/**
 * @file src/components/tutor/ScenarioPicker.tsx
 * @description Hub de seleção de cenários do Tutor IA: situações reais por idioma/CEFR, 10 modos por unidade e gerador de cenário livre.
 * @exports ScenarioPicker
 */
import { useState } from 'react';
import {
  Bot,
  CheckCircle2,
  Dices,
  Loader2,
  Search,
  Sparkles,
  Users,
} from 'lucide-react';
import type {
  AITutorScenario,
  CEFRLevel,
  LanguageCode,
  Topic,
} from '../../types/learning';
import { getDebateScenariosForLanguage } from '../../data/multiAccentDialogues';
import {
  UNIT_ROLEPLAY_ANGLES,
  type UnitRoleplayAngle,
} from '../../utils/aiTutorEngine';
import { getImmersionStrings, isImmersionLevel } from '../../utils/immersion';
import type { ParsedPedagogicalMemory } from '../AITutor';
import { TutorMemoryDrawer } from './TutorMemoryDrawer';

interface ScenarioPickerProps {
  visibleScenarios: AITutorScenario[];
  languageCode: LanguageCode;
  geminiApiKey?: string;
  topics: Topic[];
  hubTab: 'scenarios' | 'by_unit' | 'custom';
  selectedUnitId: string;
  isGeneratingScenario: boolean;
  parsedMemory: ParsedPedagogicalMemory;
  onChangeHubTab: (tab: 'scenarios' | 'by_unit' | 'custom') => void;
  onChangeSelectedUnitId: (unitId: string) => void;
  onStartScenario: (scenario: AITutorScenario) => void;
  onStartWithVariation: (scenario: AITutorScenario) => void;
  onStartUnitAngle: (topic: Topic, angle: UnitRoleplayAngle) => void;
  onStartCustomScenario: (idea: string, level: CEFRLevel, surprise: boolean) => void;
}

export function ScenarioPicker({
  visibleScenarios,
  languageCode,
  geminiApiKey,
  topics,
  hubTab,
  selectedUnitId,
  isGeneratingScenario,
  parsedMemory,
  onChangeHubTab,
  onChangeSelectedUnitId,
  onStartScenario,
  onStartWithVariation,
  onStartUnitAngle,
  onStartCustomScenario,
}: ScenarioPickerProps) {
  const [scenarioLevelFilter, setScenarioLevelFilter] = useState<'ALL' | CEFRLevel>('ALL');
  const [scenarioSearch, setScenarioSearch] = useState('');
  const [visibleCount, setVisibleCount] = useState(12);
  const [customIdea, setCustomIdea] = useState('');
  const [customLevel, setCustomLevel] = useState<CEFRLevel>('B1');

  const filteredScenarios = visibleScenarios.filter((sc) => {
    if (scenarioLevelFilter !== 'ALL' && sc.level !== scenarioLevelFilter) {
      return false;
    }
    if (!scenarioSearch.trim()) return true;
    const q = scenarioSearch.toLowerCase();
    return (
      sc.titlePt.toLowerCase().includes(q) ||
      sc.titleEn.toLowerCase().includes(q) ||
      sc.settingPt.toLowerCase().includes(q) ||
      sc.personaName.toLowerCase().includes(q)
    );
  });

  const visibleScenarioCards = filteredScenarios.slice(0, visibleCount);
  const remainingScenariosCount = Math.max(0, filteredScenarios.length - visibleScenarioCards.length);

  const activeUnit =
    topics.find((t) => t.id === selectedUnitId) ?? topics[0] ?? null;
  const debateScenarios = getDebateScenariosForLanguage(languageCode);

  return (
    <div className="mx-auto max-w-6xl space-y-4">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700 ring-1 ring-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:ring-indigo-800">
            <Bot className="h-3.5 w-3.5" />
            Roleplay Dinâmico · {visibleScenarios.length} situações + 10 modos/unidade
          </span>
          <h1 className="mt-1.5 font-display text-2xl font-extrabold text-slate-900 dark:text-slate-100">
            Tutor de Conversação IA
          </h1>
          <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
            Diálogos ao vivo pela IA: escolha uma situação, pratique qualquer unidade ou crie um tema livre.
          </p>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 self-start rounded-full px-3 py-1.5 text-xs font-bold ${
            geminiApiKey?.trim()
              ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-800'
              : 'bg-blue-50 text-blue-700 ring-1 ring-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:ring-blue-800'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          {geminiApiKey?.trim()
            ? 'Google Gemini Conectado'
            : 'Tutor Inteligente Local Ativo'}
        </span>
      </div>

      <TutorMemoryDrawer parsedMemory={parsedMemory} />

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onChangeHubTab('scenarios')}
          className={`rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${
            hubTab === 'scenarios'
              ? 'bg-blue-600 text-white shadow-2xs'
              : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
          }`}
        >
          {visibleScenarios.length} Situações Reais
        </button>
        <button
          type="button"
          onClick={() => onChangeHubTab('by_unit')}
          className={`rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${
            hubTab === 'by_unit'
              ? 'bg-blue-600 text-white shadow-2xs'
              : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
          }`}
        >
          10 Modos por Unidade ({topics.length} unid.)
        </button>
        <button
          type="button"
          onClick={() => onChangeHubTab('custom')}
          className={`rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${
            hubTab === 'custom'
              ? 'bg-blue-600 text-white shadow-2xs'
              : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
          }`}
        >
          Cenário Livre / Surpreenda-me
        </button>
      </div>

      {isGeneratingScenario && (
        <div className="flex items-center gap-2.5 rounded-2xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-xs font-bold text-indigo-800 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-200">
          <Loader2 className="h-4 w-4 animate-spin" />
          <span>Criando cenário vivo e inédito com a IA...</span>
        </div>
      )}

      {hubTab === 'scenarios' && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative min-w-[240px] flex-1">
              <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={scenarioSearch}
                onChange={(e) => {
                  setScenarioSearch(e.target.value);
                  setVisibleCount(12);
                }}
                placeholder="Filtrar situações (ex: aeroporto, entrevista, café, B2)..."
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-4 pl-10 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
              />
            </div>
            <div className="flex flex-wrap gap-1">
              {(['ALL', 'A1', 'A2', 'B1', 'B2', 'C1'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => {
                    setScenarioLevelFilter(lvl);
                    setVisibleCount(12);
                  }}
                  className={`rounded-full px-3 py-1 font-mono text-[11px] font-bold transition cursor-pointer ${
                    scenarioLevelFilter === lvl
                      ? 'bg-slate-900 text-white dark:bg-indigo-500'
                      : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {lvl === 'ALL' ? 'Todos' : lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {visibleScenarioCards.map((sc) => (
              <article
                key={sc.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs transition hover:border-blue-300 hover:shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:hover:border-blue-500"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="rounded-full bg-blue-50 px-2.5 py-0.5 font-mono text-xs font-bold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                        {sc.level}
                      </span>
                      {isImmersionLevel(sc.level) && (
                        <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                          {getImmersionStrings(languageCode, sc.level).badgeLabel}
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                      {sc.personaName}
                    </span>
                  </div>
                  <h2 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                    {sc.titlePt}
                  </h2>
                  <p className="text-xs font-medium text-slate-600 dark:text-slate-300">{sc.titleEn}</p>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {sc.settingPt}
                  </p>

                  <ul className="mt-2.5 space-y-1">
                    {sc.goalsPt.slice(0, 2).map((goal, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-1.5 text-[11px] text-slate-600 dark:text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                        <span>{goal}</span>
                      </li>
                    ))}
                    {sc.goalsPt.length > 2 && (
                      <li className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                        +{sc.goalsPt.length - 2} meta(s) na conversa
                      </li>
                    )}
                  </ul>
                </div>

                <div className="mt-5 flex gap-2">
                  <button
                    type="button"
                    disabled={isGeneratingScenario}
                    onClick={() => onStartScenario(sc)}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-blue-600 py-2.5 text-xs font-bold text-white shadow-2xs transition hover:bg-blue-700 disabled:opacity-60 cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Iniciar</span>
                  </button>
                  <button
                    type="button"
                    disabled={isGeneratingScenario}
                    onClick={() => onStartWithVariation(sc)}
                    title="Gerar uma variação inédita com a IA"
                    className="inline-flex items-center justify-center gap-1 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2.5 text-xs font-bold text-indigo-700 hover:bg-indigo-100 disabled:opacity-60 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300 dark:hover:bg-indigo-900/60 cursor-pointer"
                  >
                    <Dices className="h-3.5 w-3.5" />
                    <span>Variação IA</span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          {remainingScenariosCount > 0 && (
            <div className="flex justify-center">
              <button
                type="button"
                data-testid="load-more-scenarios-btn"
                onClick={() => setVisibleCount((prev) => prev + 12)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 shadow-2xs transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
              >
                Ver mais situações (+{Math.min(12, remainingScenariosCount)} de {remainingScenariosCount} restantes)
              </button>
            </div>
          )}

          {debateScenarios.length > 0 && (
            <section
              data-testid="debate-scenarios-section"
              className="space-y-3 rounded-3xl border border-indigo-200/80 bg-indigo-50/40 p-5 dark:border-indigo-900/60 dark:bg-indigo-950/20"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Users className="h-4.5 w-4.5 text-indigo-600 dark:text-indigo-400" />
                  <h2 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-100">
                    Debate Multi-Locutor (2+ Personas)
                  </h2>
                </div>
                <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-indigo-800 dark:bg-indigo-900/70 dark:text-indigo-200">
                  Sotaques Alternados
                </span>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {debateScenarios.map((debate) => (
                  <article
                    key={debate.id}
                    className="flex flex-col justify-between rounded-2xl border border-indigo-200 bg-white p-4 shadow-2xs dark:border-indigo-800 dark:bg-slate-900"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 font-mono text-xs font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                          {debate.level}
                        </span>
                        <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                          {debate.personaName}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                        {debate.titlePt}
                      </h3>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                        {debate.settingPt}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {debate.personas.map((p) => (
                          <span
                            key={p.id}
                            className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-800 dark:bg-slate-800 dark:text-slate-200"
                          >
                            <span>{p.name}</span>
                            <span className="font-mono text-[10px] text-indigo-700 dark:text-indigo-300">
                              ({p.accentLabel})
                            </span>
                          </span>
                        ))}
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={isGeneratingScenario}
                      onClick={() => onStartScenario(debate)}
                      className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-indigo-600 py-2.5 text-xs font-bold text-white transition hover:bg-indigo-700 disabled:opacity-60 cursor-pointer"
                    >
                      <Users className="h-3.5 w-3.5" />
                      <span>Iniciar Debate Multi-Locutor</span>
                    </button>
                  </article>
                ))}
              </div>
            </section>
          )}
        </>
      )}

      {hubTab === 'by_unit' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
            <div className="min-w-[260px] flex-1">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Selecione qualquer unidade ({topics.length} disponíveis):
              </label>
              <select
                value={activeUnit?.id ?? ''}
                onChange={(e) => onChangeSelectedUnitId(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                {topics.map((t, i) => (
                  <option key={t.id} value={t.id}>
                    {i + 1}. [{t.level}] {isImmersionLevel(t.level) ? t.titleEn : t.titlePt}
                  </option>
                ))}
              </select>
            </div>
            {activeUnit && (
              <button
                type="button"
                disabled={isGeneratingScenario}
                onClick={() => {
                  const rand =
                    UNIT_ROLEPLAY_ANGLES[
                      Math.floor(Math.random() * UNIT_ROLEPLAY_ANGLES.length)
                    ];
                  onStartUnitAngle(activeUnit, rand);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-indigo-700 disabled:opacity-60 cursor-pointer"
              >
                <Dices className="h-4 w-4" />
                <span>Sortear Modo ao Vivo</span>
              </button>
            )}
          </div>

          {activeUnit && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {UNIT_ROLEPLAY_ANGLES.map((angle, idx) => (
                <button
                  key={angle.id}
                  type="button"
                  disabled={isGeneratingScenario}
                  onClick={() => onStartUnitAngle(activeUnit, angle)}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-indigo-400 hover:bg-indigo-50/30 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-indigo-500 dark:hover:bg-indigo-950/30 cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 font-mono text-[10px] font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                        Modo {idx + 1}/10 · {activeUnit.level}
                      </span>
                      <Sparkles className="h-3.5 w-3.5 text-indigo-500 dark:text-indigo-400" />
                    </div>
                    <h3 className="mt-2 font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                      {isImmersionLevel(activeUnit.level)
                        ? angle.labelEn
                        : angle.labelPt}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                      {angle.descriptionPt}
                    </p>
                  </div>
                  <span className="mt-3 text-[11px] font-bold text-indigo-700 dark:text-indigo-400">
                    Gerar diálogo ao vivo →
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {hubTab === 'custom' && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs space-y-4 dark:border-slate-700 dark:bg-slate-900">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
            Crie qualquer situação real para conversar com a IA
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Nada pré-gravado: descreva a situação que você quer treinar hoje ou clique em{' '}
            <strong>Surpreenda-me</strong> para a IA inventar um desafio na hora.
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
            <input
              value={customIdea}
              onChange={(e) => setCustomIdea(e.target.value)}
              placeholder="Ex: Explicar meu projeto de engenharia para um cliente, negociar diária de hotel..."
              className="sm:col-span-3 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500"
            />
            <select
              value={customLevel}
              onChange={(e) => setCustomLevel(e.target.value as CEFRLevel)}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              {(['A1', 'A2', 'B1', 'B2', 'C1'] as CEFRLevel[]).map((l) => (
                <option key={l} value={l}>
                  Nível {l} {isImmersionLevel(l) ? '(Imersão)' : ''}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              disabled={isGeneratingScenario || !customIdea.trim()}
              onClick={() => onStartCustomScenario(customIdea, customLevel, false)}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
            >
              <Sparkles className="h-4 w-4" />
              <span>Criar Roleplay Personalizado</span>
            </button>
            <button
              type="button"
              disabled={isGeneratingScenario}
              onClick={() => onStartCustomScenario(customIdea, customLevel, true)}
              className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-5 py-2.5 text-xs font-bold text-indigo-700 hover:bg-indigo-100 disabled:opacity-50 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300 dark:hover:bg-indigo-900/60 cursor-pointer"
            >
              <Dices className="h-4 w-4" />
              <span>Surpreenda-me com IA</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
