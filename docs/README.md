<!-- @file docs/README.md — Índice mestre e resumo executivo da documentação consolidada do FluentBridge Academy. -->

# Documentação Oficial — FluentBridge Academy (`v12.0.0`)

Documentação técnica, funcional, arquitetural e estratégica consolidada do **FluentBridge Academy** — plataforma poliglota em **17 idiomas** (`en`, `es`, `fr`, `it`, `de`, `ru`, `ja`, `zh`, `ar`, `nl`, `af`, `sv`, `tr`, `he`, `nb`, `da`, `pt`) de **A1 a C1**, com **`2.550` unidades base + `204` unidades de Trilhas Especializadas inéditas (`12` por idioma)**, **Jornal FluentBridge multinível com Cron diário**, **`605` conceitos visuais**, **FSRS opcional**, **Writing Coach IA + Análise Prosódica**, **Plano Semanal Adaptativo**, **Boletim Mensal B2B + Provas Customizadas**, **Delta Sync primário** e **Estúdio do Professor + Admin Mestre**.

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

## Resumo Executivo (`v12.0.0`)

| Dimensão | Estado Verificado |
| --- | --- |
| **Idiomas & Currículo** | **17 idiomas** × **150 unidades** = **`2.550` unidades** + **`204` unidades em 4 Trilhas Especializadas 100% nativas** (`0` colisões), **`605` conceitos visuais**, `word_bank`, `spot_error`, **Jornal FluentBridge diário (Cron `0 6 * * *` + 3 níveis CEFR)** e **FSRS opcional** |
| **Voz, IA, Tradutor & Imersão** | **`65` sotaques neurais**, **Tutor IA Streaming SSE**, **Writing Coach IA**, **Análise Prosódica (WPM/Fluência)**, **Plano Semanal Adaptativo**, **Tradutor Bidirecional**, **`85` podcasts**, **`51` vídeos** (`206 Range`) e **YouTube Study Lab** |
| **Simulados v2, B2B & Offline** | **`100` simulados v2**, **Card Continuar + 12 Medalhas PNG**, **Boletim Mensal (CSV/PDF) + Risco Evasão (`>7d`)**, **Provas Customizadas**, **Transferência em Lote**, **Delta Sync primário** e **`OfflineSyncBadge`** |
| **Interfaces & Plataformas** | Web/PWA (`https://fluentbridge.pages.dev` com `public/_headers` CSP endurecida), Edge API `v12.0.0` (`https://fluentbridge-api.silaswf.workers.dev`), Windows `.exe`, Android `.apk`/`.aab`, iPhone/iPad Safari PWA (`$0/ano`) |
| **Qualidade & Testes** | `tsc --noEmit` (`0` erros) · `lint:headers` (`404/404` `@file`) · `vitest` (**`38` suítes / `175` testes verdes**) · `playwright` (**`28/28` fluxos E2E**) · `0` chunks > 500 kB · `0` vulnerabilidades de produção |
