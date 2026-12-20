<!-- @file docs/04-ROADMAP-E-EVOLUCAO.md — Linha do tempo enxuta dos marcos concluídos (v1.0→v25.0.0) e backlog ativo (pendente humano/campo, Fase 18 Prof Finance e #115 P3). Detalhes por release ficam no CHANGELOG.md; pendências técnicas detalhadas ficam em docs/03. -->

# 04 — Roadmap & Evolução (`v1.0 → v25.0.0`)

> **Como ler este arquivo:**
> - Para saber o que **já foi feito em cada versão**, veja a Parte 1 abaixo (ou o detalhe completo no [CHANGELOG.md](../CHANGELOG.md)).
> - Para saber **tudo o que ainda falta fazer**, veja a Parte 2 abaixo (Ciclo 10 + Fase 18 + `#115`) e a lista completa por ID em [03 — Auditoria 360° Consolidada](./03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md).
>
> **Diretrizes permanentes ([AGENTS.md](../AGENTS.md)):** modo `100%` gratuito (`billingEnabled: false`) até decisão expressa; Apple App Store fora do roadmap (iOS atendido via Safari PWA).

---

## Parte 1 — Marcos Concluídos (`v1.0 → v24.9.0`)

| Versão / Ciclo | Entrega Principal | Status |
| --- | --- | :---: |
| **`v1.0 – v9.3`** | Fundação React/Vite, `17` idiomas A1–C1, `65` sotaques neurais, SM-2, Tutor IA, Estúdio do Professor, Supabase Auth/Sync, Electron `.exe`, Android `.apk`/`.aab`, Imersão Podcast/Vídeo, YouTube Study Lab, RTL (`ar`/`he` + Niqqud), Tradutor Bidirecional e Certificados PDF | ✅ Concluído |
| **`v9.4 – v11.6`** | Multi-Tenancy escolar com RLS, `364` imagens R2, Simulados v2, Trilhas Especializadas nos 17 idiomas, Streaming SSE no `AITutor`, CI Node 22 + Playwright E2E + CSP + gate `@file` | ✅ Concluído |
| **`v12.0 – v15.0` (Ciclo 3)** | Jornal FluentBridge 2.0 (Cron R2, 5 categorias, Dictation), FSRS, Writing Coach, Prosódia, Decomposição modular, Voz Full-Duplex Barge-In, Heatmap CEFR, Boletim 1:1, Google Meet/Calendar API, White-Label, Web Worker de busca e WCAG `@axe-core` | ✅ Concluído |
| **`v16.0 – v17.0` (Ciclo 4)** | Design Tokens (`tokens.css` Light/Dark/AAA), `X-Correlation-Id` + RUM `/api/rum`, CSP estrita, Grafo CEFR, Micro-lições, Interferência L1→L2, Registro Pragmático, `/api/voice-session`, Alinhamento IPA, CRDT Sync, Gzip/Opus IndexedDB, Virtualização O(1), SSO/LTI 1.3, Certificados SHA-256, Moderação IA e Schema SQL v17 | ✅ Concluído |
| **`v18.0 – v19.0.5` (Ciclo 5 Fases 19–22)** | Identidade visual multiplataforma, Sala ao Vivo 3.0 (`materializeUpcomingSessions` 14d, Google Calendar `PATCH/DELETE/webhook`, Lembretes `T-15m`, Lousa), Tutor IA 4.0 (Memória Episódica, Proctoring SHA-256, Curva 90d, Debate 17 idiomas), Experiência Nativa 2.0 (App Links, Widget Android, WorkManager, Electron Tray/Jump List, Web Push VAPID), PITR AES-256-GCM, LGPD v2, SOC2-style e WCAG 2.2 AA/AAA | ✅ Concluído |
| **`v19.1 – v22.2.1` (Ciclo 6 `F0–F9`)** | `curriculum:audit`, `vocabLedger` (dono único, reciclagem), `planCurriculum` (pré-requisitos, `canDoPt`), `masteryEngine`, `checkpointEngine`, `TEXT_PROFILE` (`85/85`), Imersão B2/C1 (`ptLeak=0`), `exerciseMix` (`85/85`), Tutor IA Pedagógico (`F8 v4` `49/49`), Fallback Offline Honesto (`F9`), Simulados E1/E2 (`100/100`), Hardening Cloudflare Worker `v22.2.1` | ✅ Concluído |
| **`v23.0 – v24.0.0` (Ciclo 6 `F10–F11` + Ciclo 7 `M0–M5`)** | `migrateState` `v0→v3` + `legacyInferred`, `certificateCriteria`, FNV-1a 64-bit + LRU, Auth/JWT single-flight, Legal offline-first, 17 syllabi curados, léxico `da/tr/nb ≥ 900`, `textProfilePending === 0` (`34` arquivos `textDepth`), `ptHeuristic === 0` (`docs/08`), `85` vídeos, `17/17` Tutor IA V9, 5ª trilha `survival` (`476` unid. esp.) e barra `Ecossistema` | ✅ Concluído |
| **`v24.0.1 – v24.4.1` (UI/UX + Áudio)** | `UX-01..UX-26` (23 modais acessíveis, 5 hubs na Sidebar, Dark Mode, scroll restore, baseline E2E aluno, ESLint `0` erros) e `AUD-01..AUD-17` (Azure AI Speech `F0` Tier 2A nos 17 idiomas, cache `tts-v7` + Edge 24h, LRU particionado, STT hardening, SSML `<prosody>`, prefetch, sonda `AUD-17`) | ✅ Concluído |
| **`v24.5 – v24.7` (Ciclo 8 `C8.1–C8.3`)** | Simulados `writing=0`, `speaking=0`, gabarito `300/300/300/300`, `durationMismatch=0`; evidência secundária (`secondaryMasteryFeed`) + `conceptKey`/`note` L1 nos guias; `255` itens listening no Placement CAT (`935` questões), `9` duplicatas `v4×v9` consolidadas (`2.537` unid.) e `immersionMixed -65,6%` | ✅ Concluído |
| **`v24.8.0` / Worker `v22.6.0`** | **Redefinição de senha real na nuvem** (Admin: `POST /api/admin/users/reset-password` em modo `email` e `direct` com `SUPABASE_SERVICE_ROLE_KEY`; Aluno: fluxo corrigido p/ Web/Electron/Android), correção de `QA-02`, `INF-10`, `CUR-AUD-05` e consolidação documental (`24 → 10` docs) | ✅ Concluído |
| **`v24.9.0` / Worker `v22.7.0` (Ciclo 9)** | **Hardening, split de bundle & auditorias automatizadas:** CORS allowlist dinâmica (`Vary: Origin`, `403` preflight), `GEMINI_FALLBACK_MODELS` válido, hardening `/api/media/*` (`415`/anti-traversal/`nosniff`/`CSP`), redação de logs e `mistakeBank`, zero `dangerouslySetInnerHTML`, split `placement-<lang>` (**precache PWA `13,9 → 3,81 MiB`**, maior chunk `439,94 kB`), `audit:bundle`, `review:export` (6 pacotes zero-PII), `audit:all` (`12/12 PASS`), `curriculumGateMode` por escola, `prefers-reduced-motion`, botão acessível de transcrição, `productAnalytics.ts`, `human-audit-simulation.spec.ts` e release `.apk`/`.aab`/`.exe` (`ea1f97e` + `796bacc`) | ✅ Produção |
| **`v25.0.0` / Worker `v22.8.0` (Ciclo 10)** | **Currículo balanceado, arcos temáticos, modularização & observabilidade:** `0` módulos `<5` (`5–6` unidades nos 17 idiomas), arcos A1→C1 (`thematicArcs.ts`), `germNordMixed` **`2.007 → 1.432`** (`ptLeak=0`), correção raiz `checkpointEngine.ts`, `courseLanguageRegistry.ts`, kill-switch por idioma, `googleMeet` modularizado, `alerting.js`, `tutorCostEstimator.ts`, `exportAnonymizedCohortSummary()`, `@vitest/coverage-v8` e `audit:all` **`18/18 PASS`** (`A11Y-08` `23/23` modais) | ✅ **Local (pronto p/ release)** |

---

## Parte 2 — Backlog Ativo (O Que Ainda Falta)

### A. Ciclo 10 — Refinamento Curricular Estrutural, Validação Humana & Campo *(próximos passos propostos)*

> Cada item detalhado (ID, severidade, evidência e critério de aceite) está em [03 — Auditoria 360° Consolidada](./03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md) §3 e §6.

| Onda | Foco | Principais Entregas (IDs) | Depende de | Critério de Aceite |
| --- | --- | --- | --- | --- |
| **C10.1** | **Currículo estrutural & arcos temáticos** | Fundir os 7 módulos `<5` unidades (`fr`, `zh`, `it`, `ru`, `nl`, `af`, `pt`) em blocos de `5–6` unidades; remover entrada órfã `af-taboo-register-b2` em `ext_af.ts` (`CUR-AUD-03b`); calibrar `immersionMixedCount` residual em `nl/sv/de/tr` (`CUR-AUD-02`); adicionar metadados `arcId`/`arcGoalPt` (arcos temáticos A1→C1) e revisar balanceamento `dictation` vs `story` em `A2/B1` | — | `0` módulos `<5`, `0` passagens órfãs, germânico/nórdico `<1.500` c/ `ptLeak=0` |
| **C10.2** | **Revisão nativa & escuta A7** | Assinatura das planilhas `docs/08` nos **17 idiomas** usando os 6 pacotes zero-PII em `reports/native-review/` (`CUR-AUD-01`/`I18N-01`); escuta humana nativa dos **65 sotaques** (`AUD-20`/`A7`); sonda `audio-sanity-probe.mjs` autenticada incluindo amostra dos 255 `audioText` do placement (`AUD-19`) | Revisores nativos | Planilhas assinadas + `0` silêncios na sonda + `curriculum:audit` verde |
| **C10.3** | **Validação em ambiente real & física** | Teste real com conta sintética: Google OAuth + reset de senha `email`/`direct` (`QA-09`); matriz rota×papel autenticada em staging (`SEG-08`); `delete_my_account_data()` em staging (`SEG-07`); restore PITR cronometrado em destino isolado (`DATA-05`/`INF-05`); smoke físico `.exe`/`.apk` (`QA-06`); leitor de tela manual `NVDA`/`VoiceOver`/`TalkBack` (`A11Y-02`/`UI-AUD-04`/`QA-07`); estudo com 5–8 docentes (`PROF-02`) | Contas sintéticas / dispositivos / docentes | Evidências arquivadas; RTO/RPO cronometrados; zero regressões |
| **C10.4** | **Produto, custos & dívida estrutural opcional** | Cobertura Vitest `%` via `@vitest/coverage-v8` (`QA-01`); coleta agregada de coortes LGPD (`ENG-02`, `ADP-03`); faturas reais × custo/aluno (`INF-03`/`04`) + alertas externos (`INF-06`/`09`); qualidade/latência/custo real do Tutor (`IA-05`/`06`/`08`); perfilar `courseLoader` (`PERF-04`) + RUM (`PERF-06`); decomposição incremental de `App.tsx`, `AITutor.tsx`, `courseLoader.ts` e `googleMeet.js` (`ARQ-01/02/04/06/08`) | Tempo em campo / decisão técnica | Relatório real de custos e coortes; cobertura publicada |

### B. Fase 18 — Ecossistema `FluentBridge ↔ Prof Finance` (`#90–#94` · ⏳ Em Aberto)
- Projeto externo (`Prof Finance`) **não modificado**. Especificação completa de SSO federado (`#90`), contrato de agenda/sala fixa (`#91`), centralização do portal do aluno (`#92`), webhook financeiro-pedagógico opt-in (`#93`) e cockpit docente (`#94`) está em **[05 — Plano de Integração Prof Finance](./05-PLANO-INTEGRACAO-PROFFINANCE.md)**.

### C. Escala Comercial & Lojas Opcionais (`#115 P3` · ⏳ Futuro / Sob Decisão)
- Ativação opcional de `BILLING_ENABLED=true` (Stripe / Mercado Pago / Asaas) e publicação em lojas (**Google Play `.aab`** e **Microsoft Store `.msix`/`.exe`**) somente sob decisão expressa do proprietário. **Apple App Store fora do roadmap.**
