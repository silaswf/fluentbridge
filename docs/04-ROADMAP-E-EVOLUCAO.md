<!-- @file docs/04-ROADMAP-E-EVOLUCAO.md — Linha do tempo enxuta dos marcos concluídos (v1.0→v24.8.0) e backlog ativo (Ciclo 9, Fase 18 Prof Finance e #115 P3). Detalhes por release ficam no CHANGELOG.md; pendências técnicas detalhadas ficam em docs/03. -->

# 04 — Roadmap & Evolução (`v1.0 → v24.8.0` & Ciclo 9)

> **Como ler este arquivo:**
> - Para saber o que **já foi feito em cada versão**, veja a Parte 1 abaixo (ou o detalhe completo no [CHANGELOG.md](../CHANGELOG.md)).
> - Para saber **tudo o que ainda falta fazer**, veja a Parte 2 abaixo (Ciclo 9 + Fase 18 + `#115`) e a lista completa por ID em [03 — Auditoria 360° Consolidada](./03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md).
>
> **Diretrizes permanentes ([AGENTS.md](../AGENTS.md)):** modo `100%` gratuito (`billingEnabled: false`) até decisão expressa; Apple App Store fora do roadmap (iOS atendido via Safari PWA).

---

## Parte 1 — Marcos Concluídos (`v1.0 → v24.8.0`)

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
| **`v24.8.0` / Worker `v22.6.0`** | **Redefinição de senha real na nuvem** (Admin: `POST /api/admin/users/reset-password` em modo `email` e `direct` com `SUPABASE_SERVICE_ROLE_KEY` ativa em produção; Aluno: fluxo corrigido p/ Web/Electron/Android), correção de `QA-02`, `INF-10`, `CUR-AUD-05` e consolidação documental (`24 → 10` docs) | ✅ **Atual (Produção)** |

---

## Parte 2 — Backlog Ativo (O Que Ainda Falta)

### A. Ciclo 9 — Qualidade, Segurança, Validação Humana & Produto *(proposto; nada executado)*

> Cada item detalhado (ID, severidade, evidência e critério de aceite) está em [03 — Auditoria 360° Consolidada](./03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md) §3.

| Onda | Foco | Principais Entregas (IDs) | Depende de | Critério de Aceite |
| --- | --- | --- | --- | --- |
| **C9.1** | **Revisão nativa operacional** | Exportador sem PII (`CUR-08`), assinatura `docs/08` nos 17 idiomas (`CUR-AUD-01`/`I18N-01`), escuta dos 65 sotaques (`AUD-20`/`A7`) + sonda pré-`A7` (`AUD-19`) | Revisores nativos | Planilhas assinadas + `0` silêncios na sonda + `curriculum:audit` verde |
| **C9.2** | **Imersão fina & leitura extensiva** | Recalibrar `mixed` em `nl/sv/de/tr` (`CUR-AUD-02`), repor 90ª passagem `af` (`CUR-AUD-03`), placement usar dialeto do aluno (`AUD-18`) | C9.1 p/ textos novos | Germânico/nórdico `<1.500` c/ `ptLeak=0`; `extensive=90`/idioma |
| **C9.3** | **Gates escolares `strict`** | Opt-in `strict` por escola/tenant com trilha de auditoria e rollback p/ `soft` (`CUR-08` parte 2 / `PROF-05` / `ADP-07`) | — | Testes de negação + log; sem perda de progresso |
| **C9.4** | **Segurança, IA & QA exercitados** | CORS allowlist (`SEG-01`), matriz rota×papel (`SEG-08`), validação uploads (`SEG-09`), prompt-injection & qualidade Tutor em stage (`IA-07`/`05`/`06`/`04`), E2E placement (`QA-03`/`UI-AUD-01`), cobertura Vitest (`QA-01`), teste real OAuth/reset (`QA-09`) | Staging c/ contas sintéticas | Negativos `401/403/400` verdes; E2E placement verde; relatório IA arquivado |
| **C9.5** | **Dados, performance & custos medidos** | Tamanho real `fb_school_state` (`DATA-03`), concorrência 2 sessões (`DATA-04`), drill restore PITR (`DATA-05`), faturas reais × custo/aluno (`INF-04`), alertas externos (`INF-09`), precache PWA (`PERF-01`), split `placement-bank` (`PERF-02`) | Acesso billing/admin | Relatório com números reais; restore cronometrado; precache reduzido |
| **C9.6** | **Produto, acessibilidade & arquitetura** | Eventos comportamentais LGPD (`ENG-02`/`03`, `ADP-03`), `prefers-reduced-motion` (`A11Y-01`/`UI-AUD-02`), roteiro SR manual (`A11Y-02`/`QA-07`), política surdez listening (`A11Y-05`), estudo docente (`PROF-02`), fatiamento incremental (`ARQ-01..06`) | C9.5 (instrumentação) | Coortes legíveis; roteiro SR e estudo docente arquivados |

### B. Fase 18 — Ecossistema `FluentBridge ↔ Prof Finance` (`#90–#94` · ⏳ Em Aberto)
- Projeto externo (`Prof Finance`) **não modificado**. Especificação completa de SSO federado (`#90`), contrato de agenda/sala fixa (`#91`), centralização do portal do aluno (`#92`), webhook financeiro-pedagógico opt-in (`#93`) e cockpit docente (`#94`) está em **[05 — Plano de Integração Prof Finance](./05-PLANO-INTEGRACAO-PROFFINANCE.md)**.

### C. Escala Comercial & Lojas Opcionais (`#115 P3` · ⏳ Futuro / Sob Decisão)
- Ativação opcional de `BILLING_ENABLED=true` (Stripe / Mercado Pago / Asaas) e publicação em lojas (**Google Play `.aab`** e **Microsoft Store `.msix`/`.exe`**) somente sob decisão expressa do proprietário. **Apple App Store fora do roadmap.**
