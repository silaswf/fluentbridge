<!-- @file docs/README.md — Índice mestre enxuto da documentação do FluentBridge Academy (v25.0.0 / Worker v22.8.0) com painel direto de pronto vs. pendente. -->

# Documentação Oficial — FluentBridge Academy (`v25.0.0` / Worker `v22.8.0`)

> **Última atualização (`v25.0.0` / Worker `v22.8.0` — Ciclo 10 local):** módulos balanceados `5–6` unidades (`0` módulos `<5`), arcos temáticos A1→C1, `germNordMixed` `2.007 → 1.432` (`ptLeak=0`), `checkpointEngine` corrigido, `courseLanguageRegistry.ts`, kill-switch por idioma, `googleMeet` modularizado, `alerting.js`, `tutorCostEstimator.ts`, `exportAnonymizedCohortSummary()`, cobertura Vitest `v8` e `audit:all` **`18/18 PASS`**. Histórico completo por versão: **[CHANGELOG.md](../CHANGELOG.md)**.

---

## Painel Rápido: O Que Está Pronto vs. O Que Falta

| Status | Frente | Resumo | Onde Ver |
| :---: | --- | --- | --- |
| ✅ | **Produto, Currículo & Exames** | 17 idiomas, `2.537` unidades base, `33.955` cards (`17.740` palavras únicas), `textProfilePending=0`, `ptLeakCount=0`, `935` questões Placement CAT, `100` simulados (`1.200` questões, `300/300/300/300`), `476` unid. Trilhas Especializadas, `85` vídeos, `900` cenários Tutor IA | [01](./01-MANUAL-COMPLETO-FUNCIONALIDADES.md) · [06](./06-PLANO-REESTRUTURACAO-CURRICULAR.md) |
| ✅ | **Engenharia, Auth & Plataformas** | Web/PWA, Electron Windows `.exe`, Capacitor Android `.apk`/`.aab`, Worker `v22.6.0` (`jwtMode: strict`, Azure `F0` Tier 2A, Gemini, reset de senha Admin+Aluno com `SUPABASE_SERVICE_ROLE_KEY`), RLS em `29/29` tabelas (`70` policies), CI 100% verde | [02](./02-ARQUITETURA-NUVEM-E-PLATAFORMAS.md) |
| ✅ | **UI/UX & Áudio Técnico** | `UX-01..UX-26` (modais acessíveis, hubs na Sidebar, Dark Mode, scroll restore, baseline E2E aluno) e `AUD-01..AUD-17` (cache `tts-v7` + Edge 24h, LRU particionado, STT hardening, SSML, sonda `audio-sanity-probe.mjs`) | [09](./09-PLANO-MESTRE-REFORMULACAO-UI-UX.md) · [10](./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md) |
| ⏳ | **Validação Humana / Externa** | Revisão nativa 17/17 idiomas (`CUR-AUD-01`), escuta 65 sotaques (`A7`/`AUD-20`), leitor de tela manual (`A11Y-02`), smoke físico `.exe`/`.apk` (`QA-06`), estudo docente (`PROF-02`), teste real OAuth/reset (`QA-09`) e faturas reais (`INF-04`) | [03](./03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md) §3 · [08](./08-PROTOCOLO-REVISAO-NATIVA.md) |
| ⏳ | **Engenharia Pendente (Ciclo 9)** | `CUR-08`, `SEG-01/08/09`, `IA-07/05/06/04`, `PERF-01/02/04`, `QA-01/03`, `DATA-03/04/05/07`, `ENG-02/03`, `ADP-03`, `UI-AUD-01/02`, `A11Y-01`, `ARQ-01..08`, `AUD-18/19`, `CUR-AUD-02/03` | [03](./03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md) §3 · [04](./04-ROADMAP-E-EVOLUCAO.md) |
| ⏳ | **Estratégico / Opcional** | Fase 18 — Integração **Prof Finance** (`#90–#94`) e Escala Comercial/Lojas (`#115 P3`, mantido `billingEnabled: false`) | [05](./05-PLANO-INTEGRACAO-PROFFINANCE.md) · [04](./04-ROADMAP-E-EVOLUCAO.md) |

---

## Mapa da Documentação (`10` Arquivos em `docs/` + Raiz)

| Arquivo | Quando ler |
| --- | --- |
| **[01 — Manual Completo de Funcionalidades](./01-MANUAL-COMPLETO-FUNCIONALIDADES.md)** | Entender como usar cada tela, botão e fluxo (Aluno, Professor, Coordenador, Admin Mestre). |
| **[02 — Arquitetura, Nuvem & Plataformas](./02-ARQUITETURA-NUVEM-E-PLATAFORMAS.md)** | Stack técnica, endpoints do Cloudflare Worker (`v22.6.0`), Supabase/RLS, segredos e builds. |
| **[03 — Auditoria 360° Consolidada (15 Áreas)](./03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md)** | **Ponto único para ver tudo o que falta fazer** (funde ex-`docs/11`–`23` em um só relatório). |
| **[04 — Roadmap & Evolução (`v1.0 → v24.8.0`)](./04-ROADMAP-E-EVOLUCAO.md)** | Linha do tempo condensada dos marcos entregues + Backlog ativo (**Ciclo 9**, Fase 18 e `#115`). |
| **[05 — Plano de Integração Prof Finance (`Fase 18`)](./05-PLANO-INTEGRACAO-PROFFINANCE.md)** | Especificação futura da integração com o projeto externo Prof Finance (`#90–#94`). |
| **[06 — Plano de Reestruturação Curricular](./06-PLANO-REESTRUTURACAO-CURRICULAR.md)** | Detalhe técnico do currículo (Ciclos 6 `F0–F11`, 7 `M0–M5`, 8 `C8.1–C8.3` e proposta Ciclo 9). |
| **[08 — Protocolo de Revisão Nativa](./08-PROTOCOLO-REVISAO-NATIVA.md)** | Roteiro e sign-off para revisores humanos nativos nos 17 idiomas (`REVISÃO_HUMANA_PENDENTE`). |
| **[09 — Plano Mestre UI/UX](./09-PLANO-MESTRE-REFORMULACAO-UI-UX.md)** | Regras e evidências de UI/UX (`UX-01..26` feitos + `UI-AUD-01..04` abertos). |
| **[10 — Auditoria Mestre de Áudio, TTS & Vozes](./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md)** | Arquitetura de voz 4 tiers, `AUD-01..17` feitos + `AUD-18..20` / `A7` abertos. |
| **[AGENTS.md](../AGENTS.md)** | Regras obrigatórias de governança (`G1–G7`, `§2.X`, `§8–§14`). |
| **[SETUP_MOBILE_DESKTOP_SUPABASE.md](../SETUP_MOBILE_DESKTOP_SUPABASE.md)** | Passo a passo de build Android, Windows, Cloudflare e Supabase. |
| **[CHANGELOG.md](../CHANGELOG.md)** | Histórico cronológico detalhado de cada release. |

> **Nota de histórico:** os arquivos `docs/07-AUDITORIA-F1-F2.md` e `docs/11`–`23` foram consolidados em `docs/03` e `docs/06` na `v24.8.0` para reduzir redundância (versões originais seguem preservadas no histórico Git, commit `dacb90a`).
