/**
 * @file src/utils/curriculum/moduleThemes.ts
 * @description Temas dos módulos por nível CEFR isolados em módulo leve para não arrastar courseCohesion.ts no preload inicial (PERF-NEW-01).
 * @exports MODULE_THEMES_BY_LEVEL
 */
import type { CEFRLevel } from '../../types/learning';

export const MODULE_THEMES_BY_LEVEL: Record<CEFRLevel, string[]> = {
  A1: [
    'Primeiros Contatos & Sobrevivência',
    'Rotina, Cidade & Compras',
    'Comunicação do Dia a Dia',
    'Pessoas, Lugares & Hábitos',
    'Consolidação Básica',
    'Revisão & Prática Integrada',
  ],
  A2: [
    'Experiências, Viagens & Serviços',
    'Planos, Saúde & Vida Social',
    'Situações Práticas & Cultura',
    'Histórias, Opiniões Simples & Convivência',
    'Consolidação Elementar',
    'Revisão & Prática Integrada',
  ],
  B1: [
    'Trabalho, Opiniões & Narrativas',
    'Conexões, Mídia & Resolução de Problemas',
    'Autonomia Comunicativa',
    'Expressões, Registro & Situações Reais',
    'Consolidação Intermediária',
    'Revisão & Prática Integrada',
  ],
  B2: [
    'Argumentação, Negócios & Tecnologia',
    'Fluência Crítica & Debates',
    'Nuances & Expressões Reais',
    'Idiomas, Gírias & Registro',
    'Consolidação Avançada',
    'Revisão & Prática Integrada',
  ],
  C1: [
    'Alta Performance & Liderança',
    'Retórica, Cultura & Registro Nativo',
    'Domínio Avançado & Exames',
    'Precisão, Estilo & Nuances Nativas',
    'Consolidação Final',
    'Revisão & Prática Integrada',
  ],
};
