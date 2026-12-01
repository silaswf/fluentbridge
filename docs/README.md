<!-- @file docs/README.md — Índice mestre e resumo executivo da documentação consolidada do FluentBridge Academy. -->

# Documentação Oficial — FluentBridge Academy (`v14.0.0`)

Documentação técnica, funcional, arquitetural e estratégica consolidada do **FluentBridge Academy** — plataforma poliglota em **17 idiomas** de **A1 a C1**, com **`2.550` unidades base + `408` unidades de Trilhas Especializadas inéditas (`24` por idioma)**, **Jornal FluentBridge 2.0 (5 categorias temáticas + arquivo 14d no R2 + *Dictation Gap-Fill*)**, **Dificuldade Dinâmica IRT/CAT + `optionBalancer.ts`**, **Chamada Full-Duplex com Barge-In `< 150ms`**, **Heatmap CEFR Docente + Boletim Individual 1:1 (PDF/CSV)**, **Busca Instantânea via Web Worker**, **Arquitetura Modular `< 700` LOC** e **100% dos itens P0 e P1 do Ciclo 3 concluídos** (`billingEnabled: false`, 100% gratuito, Apple App Store fora do roadmap).

---

## Estrutura Consolidada (`5` Documentos Mestre)

| Documento | Foco | Conteúdo Principal |
| --- | --- | --- |
| **[01 — Manual Completo de Funcionalidades](./01-MANUAL-COMPLETO-FUNCIONALIDADES.md)** | Produto & Uso (Passo a Passo) | Enciclopédia funcional detalhada de todas as telas, botões, algoritmos (SM-2, CAT, VAD, dificuldade adaptativa), atalhos de teclado, modos offline, Estúdio do Professor e Admin Mestre. |
| **[02 — Arquitetura, Nuvem & Plataformas](./02-ARQUITETURA-NUVEM-E-PLATAFORMAS.md)** | Engenharia & Infraestrutura | Stack Web/PWA, Electron Windows `.exe`, Capacitor Android `.apk`/`.aab`, iOS Safari PWA (`$0/ano`), Cloudflare Worker `v9.0.0` (`8` endpoints, R2 `206 Range`, cotas), Supabase RLS/Sync e CI/CD. |
| **[03 — Auditoria 360° & Análise de Mercado](./03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md)** | Auditoria Zero-Based & Estratégia | Telemetria real pós-`v11.5.0`/`v11.6.0` (`357` arquivos, `330.387` linhas, Top 15 LOC, Top 10 chunks `dist/`), scorecard `9.26/10`, SWOT competitivo e catálogo de `37` oportunidades `P0–P3` (incl. Jornal Multinível). |
| **[04 — Roadmap & Evolução (`v1.0 → v13.0`)](./04-ROADMAP-E-EVOLUCAO.md)** | Histórico & Novo Ciclo | Ciclo `v1.0 → v11.6` 100% concluído e roadmap de evolução (`v11.8 → v13.0`: novos exercícios, Jornal Real Multinível CEFR, IA 3.0, FSRS, B2B 3.0, refatoração e Delta Sync primário). |
| **[CHANGELOG Completo](../CHANGELOG.md)** | Histórico de Versões | Registro cronológico de commits, tags e entregas por versão. |

---

## Resumo Executivo (`v14.0.0`)

| Dimensão | Estado Verificado |
| --- | --- |
| **Idiomas & Currículo** | **17 idiomas** × **150 unidades** = **`2.550` unidades** + **`408` unidades em 4 Trilhas Especializadas (`24`/idioma, `0` colisões)**, **`605` conceitos visuais**, **IRT/CAT (`irtDifficultyEngine.ts`) + `optionBalancer.ts`**, **Jornal 2.0 (5 categorias + arquivo 14d + *Dictation Gap-Fill*)** e **FSRS opcional** |
| **Voz, IA, Live & Imersão** | **Chamada Full-Duplex com Barge-In `< 150ms` (`voiceBargeIn.ts`)**, **Speaking com Shadowing Integrado**, **Roleplay Ramificado + TTS Progressivo**, **Writing Coach IA + Prosódia**, **Live Classroom (Jitsi + Google Meet + MS Teams + `.ics` + Guia)**, **Legendas Karaokê** e **Comparador de Sotaques** |
| **Engajamento, B2B & Performance** | **Heatmap CEFR Docente (`ClassCefrHeatmapTab.tsx`) + Boletim 1:1 PDF/CSV (`StudentIndividualReportModal.tsx`)**, **Web Worker de Busca (`searchIndex.worker.ts`)**, **Arquitetura Modular (`App.tsx` `687` LOC, `LessonPlayer.tsx` `628` LOC, `MockExamHub.tsx` `512` LOC)**, **Delta Sync primário** e **Cache LRU 150 MB** |
| **Interfaces & Plataformas** | Web/PWA (`https://fluentbridge.pages.dev`, bundle `index-*.js` **`307.55 kB`** / `98.92 kB` gzip, `173` chunks, `0 > 500 kB`), Edge API `v14.0.0` (`https://fluentbridge-api.silaswf.workers.dev`), Windows `.exe`, Android `.apk`/`.aab`, iPhone/iPad Safari PWA (`$0/ano`, Apple App Store fora do roadmap) |
| **Qualidade & Ciclo 3** | `tsc --noEmit` (`0` erros) · `lint:headers` (`100%` `@file`) · `lint:rls` (`20` tabelas RLS, `53` políticas idempotentes, `9` multi-tenant) · `vitest` (**`47` suítes / `221` testes**) · `playwright` (**`42` jornadas E2E**, incl. `@axe-core` `0` violações & Visual Regression) · **100% P0 e P1 do Ciclo 3 concluídos (`13/13`)** |
