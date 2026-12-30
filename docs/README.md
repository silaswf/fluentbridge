<!-- @file docs/README.md — Índice mestre da documentação do FluentBridge Academy (atualizado em 2026-12-29 · v26.3.0 / Worker v23.3.0 · Auditoria Global Independente). -->

# Documentação Oficial — FluentBridge Academy (`v26.3.0` / Worker `v23.3.0`)

> **Última auditoria global (`29/12/2026` · commit `001b9f0` · veredito `NÃO APTA`):**
> - **[Relatório Mestre — Saúde Global da Plataforma](./RELATORIO-MESTRE-SAÚDE-PLATAFORMA.md)** (resumo acessível + 60 problemas únicos: `9` P0 · `26` P1 · `15` P2 · `6` P3 · `4` P4)
> - **[Auditoria Global Independente Atualizada](./AUDITORIA-INDEPENDENTE-GLOBAL-ATUALIZADA.md)** (sondas Stage/Prod, SQL `42601`, 17 idiomas e contra-auditoria)
> - **[Plano de Correção Pós-Auditoria Global](./PLANO-CORRECAO-POS-AUDITORIA-GLOBAL.md)** (fases `A → E`)
> - **[Auditoria Independente Pós-Ondas 0–3 (§8 Matriz Histórica)](./AUDITORIA-INDEPENDENTE-POS-ONDAS-0-A-3.md)**
> - **Google OAuth App Verification:** aprovado oficialmente em **`29/12/2026`** (ver [02 — Arquitetura, Nuvem & Plataformas](./02-ARQUITETURA-NUVEM-E-PLATAFORMAS.md)).
>
> *Nota: os quadros antigos de `v25.0.0` abaixo são preservados para histórico; a atualização integral de `README.md`, `docs/01` e `docs/03` está rastreada como `AUD-P2-14`.*

> **Última atualização (`v25.0.0` / Worker `v22.8.0` — histórico):** commit `b4dc659`, tag `v25.0.0`, CI verde (`50679280540` / `50679280801`), `.apk`/`.aab`/`.exe` espelhados, `supabase_schema.sql` Seção 18 aditiva, módulos balanceados `5–6` unidades (`0` módulos `<5`), arcos temáticos A1→C1, `germNordMixed` `2.007 → 1.432` (`ptLeak=0`), `checkpointEngine` corrigido, `courseLanguageRegistry.ts`, kill-switch por idioma, `googleMeet` modularizado, `alerting.js`, `tutorCostEstimator.ts`, `exportAnonymizedCohortSummary()`, cobertura Vitest `v8` (`743/743`) e `audit:all` **`18/18 PASS`**. Histórico completo por versão: **[CHANGELOG.md](../CHANGELOG.md)**.

---

## Painel Rápido: O Que Está Pronto vs. O Que Falta

| Status | Frente | Resumo | Onde Ver |
| :---: | --- | --- | --- |
| ✅ | **Produto, Currículo & Exames** | 17 idiomas, `2.537` unidades base, `0` módulos `<5`, `33.955` cards (`17.740` palavras únicas), `textProfilePending=0`, `ptLeakCount=0`, `935` questões Placement CAT, `100` simulados (`1.200` questões, `300/300/300/300`), `476` unid. Trilhas Especializadas, `85` vídeos, `900` cenários Tutor IA | [01](./01-MANUAL-COMPLETO-FUNCIONALIDADES.md) · [06](./06-PLANO-REESTRUTURACAO-CURRICULAR.md) |
| ✅ | **Engenharia, Auth & Plataformas** | Web/PWA, Electron Windows `.exe`, Capacitor Android `.apk`/`.aab`, Worker `v22.8.0` (`jwtMode: strict`, Azure `F0` Tier 2A, Gemini, reset de senha Admin+Aluno com `SUPABASE_SERVICE_ROLE_KEY`, `alerting.js`), RLS em `29/29` tabelas (`70` policies + Seção 18), `audit:all` **`18/18 PASS`**, Vitest `743/743` + `v8` coverage, CI 100% verde | [02](./02-ARQUITETURA-NUVEM-E-PLATAFORMAS.md) |
| ✅ | **UI/UX & Áudio Técnico** | `UX-01..UX-26`, `UI-AUD-01..03`, `A11Y-08` (`23/23` modais acessíveis, hubs na Sidebar, Dark Mode, scroll restore, baseline E2E aluno) e `AUD-01..AUD-18` (cache `tts-v7` + Edge 24h, LRU particionado, STT hardening, SSML, dialeto no placement, sonda `audio-sanity-probe.mjs`) | [09](./09-PLANO-MESTRE-REFORMULACAO-UI-UX.md) · [10](./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md) |
| ⏳ | **Validação Humana / Externa** | Revisão nativa 17/17 idiomas (`CUR-AUD-01`), escuta 65 sotaques (`A7`/`AUD-20`), leitor de tela manual (`A11Y-02`/`UI-AUD-04`/`QA-07`), smoke físico `.exe`/`.apk` `v25.0.0` (`QA-06`), estudo docente (`PROF-02`), teste real OAuth/reset (`QA-09`) e faturas reais (`INF-04`) | [03](./03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md) §3 · [08](./08-PROTOCOLO-REVISAO-NATIVA.md) |
| ⏳ | **Campo, Staging & Dívida Opcional (Ciclo 11)** | `DATA-08` (Seção 18 SQL opcional), `INF-06`/`09` (`ALERT_WEBHOOK_URL`), `SEG-08`/`07`, `DATA-05`/`INF-05` (PITR), `AUD-19`, `IA-05/06/08`, `PERF-06`, `DATA-03`, `ENG-02` (remoto)/`06/07/08`, `ADP-03`/`08`, `ARQ-01`/`04`, `INF-07`, `A11Y-10`, `I18N-02`, `CUR-AUD-03c` | [03](./03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md) §3 · [04](./04-ROADMAP-E-EVOLUCAO.md) |
| ⏳ | **Estratégico / Opcional** | Fase 18 — Integração **Prof Finance** (`#90–#94`) e Escala Comercial/Lojas (`#115 P3`, mantido `billingEnabled: false`) | [05](./05-PLANO-INTEGRACAO-PROFFINANCE.md) · [04](./04-ROADMAP-E-EVOLUCAO.md) |

---

## Mapa da Documentação (`10` Arquivos em `docs/` + Raiz)

| Arquivo | Quando ler |
| --- | --- |
| **[01 — Manual Completo de Funcionalidades](./01-MANUAL-COMPLETO-FUNCIONALIDADES.md)** | Entender como usar cada tela, botão e fluxo (Aluno, Professor, Coordenador, Admin Mestre). |
| **[02 — Arquitetura, Nuvem & Plataformas](./02-ARQUITETURA-NUVEM-E-PLATAFORMAS.md)** | Stack técnica, endpoints do Cloudflare Worker (`v22.8.0`), Supabase/RLS, segredos e builds. |
| **[03 — Auditoria 360° Consolidada (15 Áreas)](./03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md)** | **Ponto único para ver tudo o que falta fazer** (funde ex-`docs/11`–`23` em um só relatório). |
| **[04 — Roadmap & Evolução (`v1.0 → v25.0.0`)](./04-ROADMAP-E-EVOLUCAO.md)** | Linha do tempo condensada dos marcos entregues + Backlog ativo (**Ciclo 11**, Fase 18 e `#115`). |
| **[05 — Plano de Integração Prof Finance (`Fase 18`)](./05-PLANO-INTEGRACAO-PROFFINANCE.md)** | Especificação futura da integração com o projeto externo Prof Finance (`#90–#94`). |
| **[06 — Plano de Reestruturação Curricular](./06-PLANO-REESTRUTURACAO-CURRICULAR.md)** | Detalhe técnico do currículo (Ciclos 6 `F0–F11`, 7 `M0–M5`, 8 `C8.1–C8.3`, 9 e 10 concluídos tecnicamente). |
| **[08 — Protocolo de Revisão Nativa](./08-PROTOCOLO-REVISAO-NATIVA.md)** | Roteiro e sign-off para revisores humanos nativos nos 17 idiomas (`REVISÃO_HUMANA_PENDENTE`). |
| **[09 — Plano Mestre UI/UX](./09-PLANO-MESTRE-REFORMULACAO-UI-UX.md)** | Regras e evidências de UI/UX (`UX-01..26`, `UI-AUD-01..03`, `A11Y-08` feitos + `UI-AUD-04` aberto). |
| **[10 — Auditoria Mestre de Áudio, TTS & Vozes](./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md)** | Arquitetura de voz 4 tiers, `AUD-01..18` feitos + `AUD-19`/`20` / `A7` abertos. |
| **[AGENTS.md](../AGENTS.md)** | Regras obrigatórias de governança (`G1–G7`, `§2.X`, `§8–§14`). |
| **[SETUP_MOBILE_DESKTOP_SUPABASE.md](../SETUP_MOBILE_DESKTOP_SUPABASE.md)** | Passo a passo de build Android, Windows, Cloudflare e Supabase. |
| **[CHANGELOG.md](../CHANGELOG.md)** | Histórico cronológico detalhado de cada release. |

> **Nota de histórico:** os arquivos `docs/07-AUDITORIA-F1-F2.md` e `docs/11`–`23` foram consolidados em `docs/03` e `docs/06` na `v24.8.0` para reduzir redundância (versões originais seguem preservadas no histórico Git, commit `dacb90a`).


---

## Auditoria Global Integral Read-Only (`2026-12-20` · `v25.0.0` / commit `b4dc659`)

> **Ponto único consolidado:** **[RELATORIO-MESTRE-SAÚDE-PLATAFORMA.md](./RELATORIO-MESTRE-SAÚDE-PLATAFORMA.md)**

| Área | Relatório |
| --- | --- |
| A — Arquitetura & Engenharia | [AUDITORIA-ARQUITETURA.md](./AUDITORIA-ARQUITETURA.md) |
| B — Segurança & Privacidade | [AUDITORIA-SEGURANCA.md](./AUDITORIA-SEGURANCA.md) |
| C — Performance & Otimização | [AUDITORIA-PERFORMANCE.md](./AUDITORIA-PERFORMANCE.md) |
| D — QA, Testes & Confiabilidade | [AUDITORIA-QA-CONFIABILIDADE.md](./AUDITORIA-QA-CONFIABILIDADE.md) |
| E — Dados, Persistência & Sincronização | [AUDITORIA-DADOS-SINCRONIZACAO.md](./AUDITORIA-DADOS-SINCRONIZACAO.md) |
| F — Inteligência Artificial & Tutor | [AUDITORIA-IA-TUTOR.md](./AUDITORIA-IA-TUTOR.md) |
| G — Internacionalização & Localização (17 Idiomas) | [AUDITORIA-I18N-L10N.md](./AUDITORIA-I18N-L10N.md) |
| H — Aprendizagem Adaptativa & Personalização | [AUDITORIA-APRENDIZAGEM-ADAPTATIVA.md](./AUDITORIA-APRENDIZAGEM-ADAPTATIVA.md) |
| I — Professor & Administração | [AUDITORIA-PROFESSOR-ADMIN.md](./AUDITORIA-PROFESSOR-ADMIN.md) |
| J — Engajamento, Onboarding & Retenção | [AUDITORIA-ENGAJAMENTO-RETENCAO.md](./AUDITORIA-ENGAJAMENTO-RETENCAO.md) |
| K — Infraestrutura, Custos & Sustentabilidade | [AUDITORIA-INFRAESTRUTURA-CUSTOS.md](./AUDITORIA-INFRAESTRUTURA-CUSTOS.md) |
| L — Acessibilidade (WCAG 2.2 AA) | [AUDITORIA-ACESSIBILIDADE.md](./AUDITORIA-ACESSIBILIDADE.md) |
| M — Currículo & Pedagogia (Parte IX) | [06-PLANO-REESTRUTURACAO-CURRICULAR.md](./06-PLANO-REESTRUTURACAO-CURRICULAR.md) |
| N — UI/UX & Experiência (Adendo II) | [09-PLANO-MESTRE-REFORMULACAO-UI-UX.md](./09-PLANO-MESTRE-REFORMULACAO-UI-UX.md) |
| O — Áudio, TTS & Vozes (Adendo II) | [10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md](./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md) |
