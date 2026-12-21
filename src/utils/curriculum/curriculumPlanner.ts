/**
 * @file src/utils/curriculum/curriculumPlanner.ts
 * @description F2 — Planejador curricular determinístico: ordena as unidades por nível com topological sort (pré-requisitos explícitos + scaffold linear), detecta ciclos sem lançar e atribui can-do/módulos estáveis.
 * @exports PlanDiagnostics, PlanCurriculumResult, CourseModuleInfo, planCurriculum, assignCanDoAndModules, getUnitPrerequisiteStatus
 */
import type { CEFRLevel, LanguageCode, Topic } from '../../types/learning';
import { getLanguageBlueprint } from '../../data/curriculum/blueprints';
import { getPreA1FoundationMeta } from '../../data/curriculum/preA1Foundations';
import { MODULE_THEMES_BY_LEVEL } from './moduleThemes';
import type { ResolvedSyllabusEntry } from './syllabus';
import { resolveSyllabus } from './syllabus';
import { resolveModuleThematicArc } from './thematicArcs';

const LEVELS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];
const LEVEL_ORDER: Record<CEFRLevel, number> = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5 };
const LEVEL_BASE: Record<CEFRLevel, number> = { A1: 0, A2: 3, B1: 6, B2: 9, C1: 12 };
const MODULE_SIZE = 5;

export interface PlanDiagnostics {
  cycles: string[];
  prerequisiteOverrides: Array<{ topicId: string; conceptKey: string; reason: string }>;
  unresolvedPrerequisites: Array<{ topicId: string; prerequisite: string }>;
  crossLevelPrerequisites: number;
  backwardCrossLevelPrerequisites: Array<{ topicId: string; prerequisite: string }>;
  unitsWithPrerequisites: number;
  unitsWithoutPrerequisites: number;
  /** ADP-08 (Onda 3) — unidades de entrada de cada nível (index === 0 em A1..C1), intencionalmente sem pré-requisito intra-nível. */
  intentionalLevelEntryTopics?: number;
  /** ADP-08 (Onda 3) — unidades que ficaram sem pré-requisito sem justificativa estrutural (alvo: 0). */
  unexplainedWithoutPrerequisites?: number;
  curatedSyllabusCount?: number;
  derivedSyllabusCount?: number;
  planningMs: number;
}

export interface PlanCurriculumResult {
  topics: Topic[];
  diagnostics: PlanDiagnostics;
  resolved: Map<string, ResolvedSyllabusEntry>;
}

export interface CourseModuleInfo {
  moduleId: string;
  moduleIndex: number;
  level: CEFRLevel;
  titlePt: string;
  topicIds: string[];
  /** C10.1 (v25.0.0) — metadados de arco temático A1→C1. */
  arcId?: string;
  arcTitlePt?: string;
  arcGoalPt?: string;
  /** CUR-NEW-09 (Onda 3) — Módulo 1 de A1 em scripts não latinos (ja, zh, ar, he, ru). */
  isPreA1?: boolean;
}

interface Candidate {
  topic: Topic;
  entry: ResolvedSyllabusEntry;
}

function emptyDiagnostics(): PlanDiagnostics {
  return {
    cycles: [],
    prerequisiteOverrides: [],
    unresolvedPrerequisites: [],
    crossLevelPrerequisites: 0,
    backwardCrossLevelPrerequisites: [],
    unitsWithPrerequisites: 0,
    unitsWithoutPrerequisites: 0,
    intentionalLevelEntryTopics: 0,
    unexplainedWithoutPrerequisites: 0,
    planningMs: 0,
  };
}

function compareCandidates(a: Candidate, b: Candidate): number {
  if (a.entry.rank !== b.entry.rank) return a.entry.rank - b.entry.rank;
  return a.topic.id.localeCompare(b.topic.id);
}

function topoSortLevel(
  level: CEFRLevel,
  candidates: Candidate[],
  edges: Map<string, Set<string>>,
  diagnostics: PlanDiagnostics,
): Candidate[] {
  const byKey = new Map(candidates.map((candidate) => [candidate.entry.conceptKey, candidate]));
  const indegree = new Map<string, number>();
  for (const candidate of candidates) indegree.set(candidate.entry.conceptKey, 0);
  for (const [from, targets] of edges.entries()) {
    if (!byKey.has(from)) continue;
    for (const target of targets) {
      if (!byKey.has(target)) continue;
      indegree.set(target, (indegree.get(target) ?? 0) + 1);
    }
  }

  const ready = candidates.filter((candidate) => (indegree.get(candidate.entry.conceptKey) ?? 0) === 0);
  const result: Candidate[] = [];
  while (ready.length > 0) {
    ready.sort(compareCandidates);
    const next = ready.shift()!;
    result.push(next);
    for (const target of edges.get(next.entry.conceptKey) ?? []) {
      if (!byKey.has(target)) continue;
      const remaining = (indegree.get(target) ?? 0) - 1;
      indegree.set(target, remaining);
      if (remaining === 0) {
        const candidate = byKey.get(target);
        if (candidate) ready.push(candidate);
      }
    }
  }

  if (result.length !== candidates.length) {
    diagnostics.cycles.push(level);
    return [...candidates].sort(compareCandidates);
  }
  return result;
}

/**
 * Ordena todas as unidades do idioma por nível (A1→C1) e, dentro do nível, por
 * topological sort com prioridade `rank` e desempate estável por `id`.
 */
export function planCurriculum(languageCode: LanguageCode, topics: Topic[]): PlanCurriculumResult {
  const startedAt = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const resolved = resolveSyllabus(languageCode, topics);
  const diagnostics = emptyDiagnostics();
  let curatedSyllabusCount = 0;
  let derivedSyllabusCount = 0;
  for (const entry of resolved.values()) {
    if (entry.source === 'curated') curatedSyllabusCount += 1;
    else derivedSyllabusCount += 1;
  }
  diagnostics.curatedSyllabusCount = curatedSyllabusCount;
  diagnostics.derivedSyllabusCount = derivedSyllabusCount;

  const conceptLevel = new Map<string, CEFRLevel>();
  for (const topic of topics) {
    const entry = resolved.get(topic.id);
    if (entry) conceptLevel.set(entry.conceptKey, entry.level);
  }

  const planned: Topic[] = [];
  for (const level of LEVELS) {
    const candidates: Candidate[] = topics
      .filter((topic) => topic.level === level)
      .map((topic) => ({ topic, entry: resolved.get(topic.id)! }))
      .sort(compareCandidates);
    if (candidates.length === 0) continue;

    const edges = new Map<string, Set<string>>();
    const byKey = new Map(candidates.map((candidate) => [candidate.entry.conceptKey, candidate]));
    const addEdge = (from: string, to: string) => {
      if (from === to) return;
      const set = edges.get(from) ?? new Set<string>();
      set.add(to);
      edges.set(from, set);
    };

    const hasExplicitResolved = new Set<string>();
    for (const candidate of candidates) {
      const prerequisites = candidate.topic.prerequisiteConcepts ?? [];
      for (const prerequisite of prerequisites) {
        if (byKey.has(prerequisite)) {
          addEdge(prerequisite, candidate.entry.conceptKey);
          hasExplicitResolved.add(candidate.entry.conceptKey);
          continue;
        }
        const prerequisiteLevel = conceptLevel.get(prerequisite);
        if (prerequisiteLevel) {
          diagnostics.crossLevelPrerequisites += 1;
          if (LEVEL_ORDER[prerequisiteLevel] > LEVEL_ORDER[level]) {
            diagnostics.backwardCrossLevelPrerequisites.push({
              topicId: candidate.topic.id,
              prerequisite,
            });
          }
        } else {
          diagnostics.unresolvedPrerequisites.push({
            topicId: candidate.topic.id,
            prerequisite,
          });
        }
      }
    }

    // Scaffold linear: garante que toda unidade (exceto a primeira do nível) tenha
    // um pré-requisito declarado no planejamento, mesmo sem curadoria.
    for (let index = 1; index < candidates.length; index += 1) {
      const current = candidates[index];
      if (hasExplicitResolved.has(current.entry.conceptKey)) continue;
      const previous = candidates[index - 1];
      addEdge(previous.entry.conceptKey, current.entry.conceptKey);
    }

    const ordered = topoSortLevel(level, candidates, edges, diagnostics);
    let withPrerequisites = 0;
    let withoutPrerequisites = 0;
    ordered.forEach((candidate, index) => {
      if (index === 0) {
        withoutPrerequisites += 1;
        diagnostics.intentionalLevelEntryTopics = (diagnostics.intentionalLevelEntryTopics ?? 0) + 1;
      } else {
        withPrerequisites += 1;
      }
      planned.push(candidate.topic);
    });
    diagnostics.unitsWithPrerequisites += withPrerequisites;
    diagnostics.unitsWithoutPrerequisites += withoutPrerequisites;
    diagnostics.unexplainedWithoutPrerequisites = Math.max(
      0,
      diagnostics.unitsWithoutPrerequisites - (diagnostics.intentionalLevelEntryTopics ?? 0),
    );

    if (diagnostics.cycles.includes(level)) {
      for (const candidate of ordered) {
        diagnostics.prerequisiteOverrides.push({
          topicId: candidate.topic.id,
          conceptKey: candidate.entry.conceptKey,
          reason: `Ciclo de pré-requisitos no nível ${level}; degradado para ordenação por rank/id.`,
        });
      }
    }
  }

  const withSyllabusOrder = planned.map((topic, index) => {
    const entry = resolved.get(topic.id)!;
    const previous = index > 0 ? planned[index - 1] : undefined;
    const previousEntry = previous && previous.level === topic.level ? resolved.get(previous.id) : undefined;
    const hasExplicit = (topic.prerequisiteConcepts?.length ?? 0) > 0;
    return {
      ...topic,
      // Persiste o contrato de conceito para que o gate e a auditoria possam resolvê-lo.
      conceptKey: topic.conceptKey ?? entry.conceptKey,
      syllabusOrder: index,
      derivedPrerequisiteConcept:
        topic.derivedPrerequisiteConcept ?? (hasExplicit ? undefined : previousEntry?.conceptKey),
    };
  });

  diagnostics.planningMs = Math.round(
    (typeof performance !== 'undefined' ? performance.now() : Date.now()) - startedAt,
  );

  return { topics: withSyllabusOrder, diagnostics, resolved };
}

/**
 * Atribui `canDoPt`, `moduleIndex`, `moduleId` e `moduleTitlePt` na ordem planejada.
 * Módulos seguem blocos semânticos (padrão 5 unidades), agrupando sobras < 3 no último
 * módulo do nível para evitar módulos órfãos sem itens suficientes de checkpoint.
 */
export function assignCanDoAndModules(
  languageCode: LanguageCode,
  topics: Topic[],
  resolved: Map<string, ResolvedSyllabusEntry>,
): { topics: Topic[]; modules: CourseModuleInfo[] } {
  const levelTotals: Record<CEFRLevel, number> = { A1: 0, A2: 0, B1: 0, B2: 0, C1: 0 };
  for (const t of topics) levelTotals[t.level] = (levelTotals[t.level] ?? 0) + 1;

  // C10.1 (v25.0.0) — distribuição balanceada: para qualquer nível com >= 5 unidades,
  // cria floor(total/5) módulos de 5–6 unidades cada (zero módulos órfãos com <5 unidades).
  const levelGroupSizes: Record<CEFRLevel, number[]> = { A1: [], A2: [], B1: [], B2: [], C1: [] };
  const levelGroupCounts: Record<CEFRLevel, number> = { A1: 1, A2: 1, B1: 1, B2: 1, C1: 1 };
  for (const lvl of LEVELS) {
    const total = levelTotals[lvl];
    if (total <= MODULE_SIZE) {
      levelGroupCounts[lvl] = 1;
      levelGroupSizes[lvl] = [total];
    } else {
      const numGroups = Math.max(1, Math.floor(total / MODULE_SIZE));
      const base = Math.floor(total / numGroups);
      const rem = total % numGroups;
      levelGroupCounts[lvl] = numGroups;
      levelGroupSizes[lvl] = Array.from(
        { length: numGroups },
        (_, i) => base + (i < rem ? 1 : 0),
      );
    }
  }

  const levelCounts: Record<CEFRLevel, number> = { A1: 0, A2: 0, B1: 0, B2: 0, C1: 0 };
  const lastGroupByLevel: Partial<Record<CEFRLevel, number>> = {};
  const modules: CourseModuleInfo[] = [];
  let globalModuleDisplayNo = 0;

  const findGroupIdx = (level: CEFRLevel, idxInLevel: number): number => {
    const sizes = levelGroupSizes[level];
    let acc = 0;
    for (let g = 0; g < sizes.length; g += 1) {
      acc += sizes[g];
      if (idxInLevel < acc) return g;
    }
    return Math.max(0, sizes.length - 1);
  };

  const nextTopics = topics.map((topic) => {
    const entry = resolved.get(topic.id);
    const levelIndex = levelCounts[topic.level] ?? 0;
    levelCounts[topic.level] = levelIndex + 1;
    const maxGroups = levelGroupCounts[topic.level] ?? 1;
    const groupIdx = findGroupIdx(topic.level, levelIndex);
    const arc = resolveModuleThematicArc(languageCode, topic.level, groupIdx, maxGroups);
    const bpThemes = getLanguageBlueprint(languageCode)?.moduleThemesByLevel[topic.level];
    const theme =
      bpThemes?.[groupIdx] ??
      MODULE_THEMES_BY_LEVEL[topic.level]?.[groupIdx] ??
      `Bloco ${groupIdx + 1}`;
    const isPreA1Module =
      topic.level === 'A1' && groupIdx === 0 && Boolean(getPreA1FoundationMeta(languageCode));
    const preA1Meta = isPreA1Module ? getPreA1FoundationMeta(languageCode) : undefined;
    const isFirstOfModule = lastGroupByLevel[topic.level] !== groupIdx;
    lastGroupByLevel[topic.level] = groupIdx;
    let displayNo = globalModuleDisplayNo;
    if (isFirstOfModule) {
      displayNo = globalModuleDisplayNo + 1;
      globalModuleDisplayNo = displayNo;
    }
    const moduleIndex = LEVEL_BASE[topic.level] + groupIdx + 1;
    const isPtEnglishBase =
      languageCode === 'pt' && topic.level !== 'B2' && topic.level !== 'C1';
    const moduleTitlePt = preA1Meta
      ? `${isPtEnglishBase ? 'Module' : 'Módulo'} ${displayNo} · ${preA1Meta.moduleTitlePt}`
      : `${isPtEnglishBase ? 'Module' : 'Módulo'} ${displayNo} · ${theme}`;
    const moduleId = `${languageCode}-${topic.level.toLowerCase()}-m${String(groupIdx + 1).padStart(2, '0')}`;

    if (isFirstOfModule) {
      modules.push({
        moduleId,
        moduleIndex,
        level: topic.level,
        titlePt: moduleTitlePt,
        topicIds: [],
        arcId: arc.arcId,
        arcTitlePt: arc.arcTitlePt,
        arcGoalPt: preA1Meta?.arcGoalPt ?? arc.arcGoalPt,
        ...(isPreA1Module ? { isPreA1: true } : {}),
      });
    }
    const module = modules[modules.length - 1];
    if (module) module.topicIds.push(topic.id);

    return {
      ...topic,
      canDoPt: entry?.canDoPt ?? `Ao final, você consegue: ${topic.titlePt.toLowerCase()}`,
      moduleIndex,
      moduleId,
      moduleTitlePt,
      arcId: arc.arcId,
      arcTitlePt: arc.arcTitlePt,
      arcGoalPt: preA1Meta?.arcGoalPt ?? arc.arcGoalPt,
      ...(isPreA1Module ? { preA1Foundation: true } : {}),
    };
  });

  return { topics: nextTopics, modules };
}

export interface UnitPrerequisiteStatus {
  ready: boolean;
  missing: Array<{ conceptKey: string; titlePt: string }>;
}

/**
 * Gate pedagógico do currículo: considera apenas pré-requisitos explícitos/curtos
 * (não o scaffold linear) para não transformar cada unidade em bloqueio.
 */
export function getUnitPrerequisiteStatus(
  topics: Topic[],
  completedTopicIds: string[],
): Record<string, UnitPrerequisiteStatus> {
  const completed = new Set(completedTopicIds);
  const byConcept = new Map<string, Topic>();
  for (const topic of topics) {
    if (topic.conceptKey) byConcept.set(topic.conceptKey, topic);
  }

  const status: Record<string, UnitPrerequisiteStatus> = {};
  for (const topic of topics) {
    if (completed.has(topic.id) || !topic.prerequisiteConcepts?.length) {
      status[topic.id] = { ready: true, missing: [] };
      continue;
    }
    const missing = topic.prerequisiteConcepts
      .filter((key) => byConcept.has(key))
      .map((key) => byConcept.get(key)!)
      .filter((prerequisite) => !completed.has(prerequisite.id))
      .map((prerequisite) => ({
        conceptKey: prerequisite.conceptKey ?? prerequisite.id,
        titlePt: prerequisite.titlePt,
      }));
    status[topic.id] = { ready: missing.length === 0, missing };
  }
  return status;
}
