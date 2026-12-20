/**
 * @file src/utils/curriculum/thematicArcs.ts
 * @description Arcos temáticos narrativos A1→C1 (estilo Busuu/Duolingo) que agrupam módulos CEFR em metas comunicativas claras e contínuas para os 17 idiomas (Ciclo 10 / v25.0.0).
 * @exports ThematicArcDefinition, THEMATIC_ARCS_BY_LEVEL, resolveModuleThematicArc
 */
import type { CEFRLevel, LanguageCode } from '../../types/learning';

export interface ThematicArcDefinition {
  arcId: string;
  titlePt: string;
  goalPt: string;
  titleEn: string;
  goalEn: string;
}

/**
 * Mapeamento oficial dos 5 arcos macro (A1→C1) e sub-arcos por bloco de módulo.
 * Cada nível possui um arco de abertura (primeira metade dos módulos) e um arco
 * de consolidação (segunda metade), garantindo narrativa clara sem depender da
 * quantidade exata de unidades por curso.
 */
export const THEMATIC_ARCS_BY_LEVEL: Record<
  CEFRLevel,
  [ThematicArcDefinition, ThematicArcDefinition]
> = {
  A1: [
    {
      arcId: 'a1-survival',
      titlePt: 'Sobrevivência & Primeiros Contatos',
      goalPt: 'Apresentar-se, entender saudações e resolver necessidades imediatas no dia a dia.',
      titleEn: 'Survival & First Contacts',
      goalEn: 'Introduce yourself, understand greetings, and handle immediate everyday needs.',
    },
    {
      arcId: 'a1-daily-life',
      titlePt: 'Rotina & Vida Pessoal',
      goalPt: 'Falar de horários, compras, comida, família e pedidos educados com autonomia básica.',
      titleEn: 'Routine & Personal Life',
      goalEn: 'Talk about schedules, shopping, food, family, and polite requests with basic autonomy.',
    },
  ],
  A2: [
    {
      arcId: 'a2-urban-life',
      titlePt: 'Vida Urbana & Deslocamentos',
      goalPt: 'Navegar transporte, moradia, saúde e situações práticas da cidade.',
      titleEn: 'Urban Life & Mobility',
      goalEn: 'Navigate transport, housing, healthcare, and practical city situations.',
    },
    {
      arcId: 'a2-social-plans',
      titlePt: 'Planos, Viagens & Relações',
      goalPt: 'Narrar experiências passadas, combinar encontros e comparar opções cotidianas.',
      titleEn: 'Plans, Travel & Social Life',
      goalEn: 'Narrate past experiences, make plans, and compare everyday options.',
    },
  ],
  B1: [
    {
      arcId: 'b1-work-career',
      titlePt: 'Trabalho, Carreira & Projetos',
      goalPt: 'Participar de reuniões simples, descrever metas e resolver imprevistos profissionais.',
      titleEn: 'Work, Career & Projects',
      goalEn: 'Join simple meetings, describe goals, and handle workplace situations.',
    },
    {
      arcId: 'b1-opinions-services',
      titlePt: 'Opiniões, Cultura & Serviços',
      goalPt: 'Defender preferências, compreender narrativas intermediárias e negociar soluções.',
      titleEn: 'Opinions, Culture & Services',
      goalEn: 'Express preferences, follow intermediate narratives, and negotiate solutions.',
    },
  ],
  B2: [
    {
      arcId: 'b2-culture-debate',
      titlePt: 'Cultura, Mídia & Argumentação',
      goalPt: 'Debater temas atuais com clareza, analisar notícias e estruturar contra-argumentos.',
      titleEn: 'Culture, Media & Debate',
      goalEn: 'Debate current topics clearly, analyze news, and build counter-arguments.',
    },
    {
      arcId: 'b2-strategy-leadership',
      titlePt: 'Estratégia & Comunicação Profissional',
      goalPt: 'Conduzir negociações, sintetizar relatórios e adaptar o registro conforme o público.',
      titleEn: 'Strategy & Professional Communication',
      goalEn: 'Lead negotiations, summarize reports, and adapt register to the audience.',
    },
  ],
  C1: [
    {
      arcId: 'c1-academic-mastery',
      titlePt: 'Domínio Acadêmico & Retórica',
      goalPt: 'Produzir análises complexas, reconhecer subtexto e usar conectores sofisticados.',
      titleEn: 'Academic Mastery & Rhetoric',
      goalEn: 'Produce complex analyses, detect subtext, and deploy nuanced connectors.',
    },
    {
      arcId: 'c1-executive-fluency',
      titlePt: 'Fluência Executiva & Diplomacia',
      goalPt: 'Atuar com precisão estilística, mediação cultural e alta autonomia discursiva.',
      titleEn: 'Executive Fluency & Diplomacy',
      goalEn: 'Operate with stylistic precision, cultural mediation, and high discourse autonomy.',
    },
  ],
};

export interface ResolvedThematicArc {
  arcId: string;
  arcTitlePt: string;
  arcGoalPt: string;
}

export function resolveModuleThematicArc(
  languageCode: LanguageCode,
  level: CEFRLevel,
  groupIdx: number,
  totalGroupsInLevel: number,
): ResolvedThematicArc {
  const pair = THEMATIC_ARCS_BY_LEVEL[level];
  const half = Math.max(1, Math.ceil(totalGroupsInLevel / 2));
  const arc = groupIdx < half ? pair[0] : pair[1];
  const useEnglishBase = languageCode === 'pt' && level !== 'B2' && level !== 'C1';
  return {
    arcId: arc.arcId,
    arcTitlePt: useEnglishBase ? arc.titleEn : arc.titlePt,
    arcGoalPt: useEnglishBase ? arc.goalEn : arc.goalPt,
  };
}
