<!-- @file docs/README.md — Índice mestre e resumo executivo da documentação consolidada do FluentBridge Academy (v24.7.0). -->

# Documentação Oficial - FluentBridge Academy (`v24.7.0`)

> **Regra nova em `AGENTS.md` §2.X:** admissão de novo idioma exige diagnóstico, especificação linguística própria, currículo CEFR, conteúdo autoral, F0–F9, módulos complementares, integração técnica, testes + negativos + integrados, documentação, gates + rollback + não regressão. `ADMITIDO — PARIDADE INTEGRAL` só sem pendências impeditivas; §11/§12 permanecem.

> **v24.7.0 + Worker `v22.5.0` — Ciclo 8 C8.3: Placement Oral & Coesão dos 16 Idiomas (`CUR-06..CUR-07`):** CAT ganha 255 itens de `listening` (3/nível × 17 idiomas) nos passos dedicados 4/9/13 com pulo acessível sem penalidade (modo sem áudio preserva a estimativa; banco 680 → 935); 9 duplicatas temáticas `v4×v9` consolidadas via aliases com migração de progresso (trilha 2.546 → 2.537 unidades) e `immersionMixedCount` recalibrado (8.507 → 2.930, −65,6%; germânicos/nórdicos −67,3%) sem rebaixar `ptLeakCount === 0`. `REVISÃO_HUMANA_PENDENTE` permanece.
>
> **v24.6.0 + Worker `v22.5.0` — Ciclo 8 C8.2: Unificação Adaptativa & Gramática (`CUR-04..CUR-05`):** simulados, Leitores Graduados e Podcasts passam a alimentar `mistakeBank`/`masteryByConcept` com evidência confirmada e idempotente (sem XP, rollback por flag), e os guias gramaticais ganham `conceptKey` canônico (42,7% em A1–B2) + notas L1 (45,1% em A1–B2) com deep-link do Caderno de Erros. `REVISÃO_HUMANA_PENDENTE` permanece.
>
> **v24.5.0 + Worker `v22.5.0` — Ciclo 8 C8.1: Fechamento Integral dos Simulados (`CUR-01..CUR-03`):** 77 `modelAnswer` expandidos ao `minWords`, 300/300 partes orais com ≥3 bullets, gabarito rebalanceado por exame (global 25% por letra) e duração oficial do catálogo como fonte única — os quatro KPIs são bloqueantes em `exams:audit --strict` e cobertos por `examsC81Closure.test.ts`. `REVISÃO_HUMANA_PENDENTE` permanece.
>
> **v24.4.1 + Worker `v22.5.0` — Correção pós-release da sincronia de versão (`v24.4.0`):** o job `e2e-playwright` falhou (`70 passed / 1 failed`, runs `49397427600`/`49397433437`) porque `e2e/fluentbridge.spec.ts`, `public/version.json`, `README.md` e `package-lock.json` não acompanharam o bump `v24.4.0`; nesta patch os 11 pontos de sincronia do `AGENTS.md` §10 foram alinhados em `24.4.1` (sem mudança funcional; Worker `v22.5.0` inalterado e já ao vivo).
>
> **v24.3.0 + Worker `v22.4.0` — Correção & Ativação Integral `AUD-01..AUD-10` + Azure AI Speech `F0` Tier 2A (17 idiomas) + `UX-07`:** cache isolado `tts-v7` (FNV-1a 64-bit / SHA-256), `AbortController` timeout no Gemini, remoção de modelo inexistente, **Azure AI Speech `F0` Neural como Tier 2A para os 17 idiomas / 65 sotaques (`15.000 chars/dia` no R2)**, Deepgram Aura-2 Tier 2B (`en`/`es`), Google TTS chunked (`≤180` chars), telemetria segura sem PII, indicador de fallback em `DualAudioButtons`, diagnóstico ao vivo em `AdminVoicesTab`, rate tonal seguro (`zh`/`ja`), `dialectCode` offline, limpeza seletiva de cache TTS e Sidebar desktop compacta (`UX-07`). `A7` permanece `REVISÃO_HUMANA_PENDENTE`.
>
> **v24.2.0 — Integralização UI/UX (`UX-08`–`UX-18`) + Auditoria Mestre de Áudio/TTS (`docs/10`) + `AGENTS.md` §13–§14:** `PomodoroFocusWidget` recolhível (`≤36px`), `SettingsModal` em 3 abas, `SpecializedTracksHub` por aba, `ModuleAccordionCard` enxuto, `ScenarioPicker` paginado em 12, Memória Episódica no cabeçalho do Tutor IA, nova **[10 — Auditoria Mestre de Áudio, TTS, Vozes e Sotaques](./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md)** (17 idiomas × 65 sotaques, 10 causas-raiz `AUD-01..AUD-10`, plano `A0–A7`) e novas seções permanentes em `AGENTS.md`.
>
> **v24.1.0 — Simplificação UI/UX (`UX-08` a `UX-12`):** entrada única de Configurações no mobile, gaveta "Mais" enxuta (`23→12` botões), Painel Admin em 4 abas (`5859→1617px`), Dicas/Jornal sem scroll aninhado nem botões `US/UK` repetidos, badge de sotaque sem `"IN IN"` e topo da Trilha mais limpo.
>
> **v24.0.1 — QA Pós-Release `v24.0.0` & Plano Mestre UI/UX:** colisão sticky mobile eliminada (`lg:sticky` em `LearningPathFilters.tsx`), `role="dialog"`/`aria-modal`/`Escape` no `SettingsModal`, `dueVocabCountOverride` no alerta SM-2, contadores canônicos `Trilhas (28)` (`SPECIALIZED_UNITS_PER_LANGUAGE`) e `Admin (2546)`, destaque ativo da aba `"Mais"` (`MobileBottomNav`), `student_area` agrupado em `Gestão`, reset de scroll ao trocar `activeView`, CI endurecido (`npm run lint` + `exams:audit -- --strict`) e novo **[09 — Plano Mestre de Reformulação UI/UX](./09-PLANO-MESTRE-REFORMULACAO-UI-UX.md)** (`07` e `08` já ocupados).
>
> **v24.0.0 — Ciclo 7 `M4` & `M5` + Auditoria UI/UX + ESLint:** `ptHeuristicB2C1Steps === 0` e `ptLeakCount === 0` em 17/17 (`contentAudit.ts`/`languageDetector.ts`), protocolo [08 — Revisão Nativa](./08-PROTOCOLO-REVISAO-NATIVA.md) (`REVISÃO_HUMANA_PENDENTE`), `85` vídeos interativos (`5`/idioma), `17/17` Tutor IA V9 (`900` cenários), 5ª trilha especializada `survival` A1–A2 (`476` unid. sem colisões), barra **`Ecossistema`** na trilha (`moduleEcosystem.ts`), polimento Dark Mode/a11y/mobile e ESLint flat config (`npm run lint`).
>
> **v23.0.0 — Ciclo 6 `F10/F11` concluído + Ciclo 7 `M0–M3` (17/17 idiomas) + Auth/JWT & Legal:** `migrateState.ts` (`v0→v1→v2→v3`, `legacyInferred`), `certificateCriteria.ts` (ordem planejada + `!legacyInferred`), hash 64-bit dual-lane FNV-1a + LRU cache (`cap=4`), split `ext_{ru,ar,ja,he}_{b1b2,c1}`, `34` arquivos `textDepth` (`textProfilePending === 0` em 17/17), `getSupabaseAccessToken` single-flight + `workerApiClient.ts` e documentos legais offline-first multiplataforma.
>
> **v22.2.1 hardening (Cloudflare Worker ativo em produção):** JWT/RBAC fresco + `ADMIN_EMAILS`, Google OAuth `state` + replay + revogação, webhook, rotas + rate + validação, PITR/OAuth `dryRun`, paginação + keyring + legacy + safe rotation (`docs/02`). **Estado verificado F8/F9/F10/F11:** `tutorPedagogy=true`, `tutorOfflineDrill=true`, **F0–F11 concluídos e em produção**.

Documentação técnica, funcional, arquitetural e estratégica consolidada do **FluentBridge Academy** — plataforma poliglota em **17 idiomas** de **A1 a C1**, com **`2.537` unidades base coesas** (`en` `146`, `fr/zh` `148`, `it/ru/nl/af/pt` `149`, demais `9×150` — consolidação C8.3 CUR-07) + **`476` unidades de Trilhas Especializadas inéditas (`28` por idioma, 5 trilhas incl. `survival`)**, **`85` vídeos interativos**, **`900` cenários de Tutor IA**, **Sala ao Vivo 3.0**, **Tutor IA 4.0**, **Experiência Nativa 2.0**, **Governança Enterprise**, **Ciclos 1–6 (`F0–F11`) e Ciclo 7 (`M0–M5`) concluídos tecnicamente** — mantendo **revisão nativa `REVISÃO_HUMANA_PENDENTE`**, **Fase 18 (`#90–#94` Prof Finance)** e **Parte 6 (`#115 P3`)** em aberto (`billingEnabled: false`, 100% gratuito, Apple App Store fora do roadmap).

---

## Estrutura Consolidada (`10` Documentos Mestre)

| Documento | Foco | Conteúdo Principal |
| --- | --- | --- |
| **[01 — Manual Completo de Funcionalidades](./01-MANUAL-COMPLETO-FUNCIONALIDADES.md)** | Produto & Uso (Passo a Passo) | Enciclopédia funcional detalhada de todas as telas, botões, algoritmos (SM-2, FSRS, CAT, VAD, CRDT), **Sala ao Vivo 3.0**, **Tutor IA 4.0**, **Experiência Nativa 2.0**, **Governança Enterprise** e novidades `v24.0.1`. |
| **[02 — Arquitetura, Nuvem & Plataformas](./02-ARQUITETURA-NUVEM-E-PLATAFORMAS.md)** | Engenharia & Infraestrutura | Stack Web/PWA, Electron Windows `.exe`, Capacitor Android `.apk`/`.aab`, iOS Safari PWA (`$0/ano`), Cloudflare Worker (`v22.2.1`), Supabase Seções 1–16 e CI/CD (ESLint + `exams:audit --strict`). |
| **[03 — Auditoria 360° & Análise de Mercado](./03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md)** | Auditoria Zero-Based & Estratégia | Ciclos 1–4 + Ciclo 5 Fases 19–22 (`#95–#114`) + Fase 18 (`#90–#94` Prof Finance) e `#115 P3` mantidos em aberto. |
| **[04 — Roadmap & Evolução (`v1.0 → v24.1.0`)](./04-ROADMAP-E-EVOLUCAO.md)** | Histórico & Ciclos 5–7 | Ciclos `v1.0 → v24.0.1` consolidados (`F0–F11` + `M0–M5` nos 17 idiomas; QA `v24.0.1`; Plano Mestre UI/UX `U0–U10` documentado em `09`). |
| **[05 — Plano de Integração Prof Finance (`Fase 18`)](./05-PLANO-INTEGRACAO-PROFFINANCE.md)** | Ecossistema & Migração (`#90–#94`) | Plano por fases (**18.0 a 18.4**): separação Financeiro/CRM (Prof Finance) vs. Pedagógico (FluentBridge). |
| **[06 — Plano de Reestruturação Curricular & Pedagógica (`Ciclo 6 + Ciclo 7 + Rodada 2`)](./06-PLANO-REESTRUTURACAO-CURRICULAR.md)** | Currículo, Progressão & Tutor IA | **Ciclo 6 (`F0–F11`) e Ciclo 7 (`M0–M5`) concluídos tecnicamente em `v24.0.0`**; **Auditoria Rodada 2 (`CUR-01..CUR-08`, Ciclo 8)** registrada em Parte VII (`REVISÃO_HUMANA_PENDENTE`). |
| **[07 — Auditoria F1 & F2 (`Ciclo 6`)](./07-AUDITORIA-F1-F2.md)** | Evidências Técnicas `F1–F5` | Auditoria de integração de `vocabLedger`, `planCurriculum`, pré-requisitos e leitura extensiva. |
| **[08 — Protocolo de Revisão Nativa (`17` Idiomas)](./08-PROTOCOLO-REVISAO-NATIVA.md)** | Qualidade Linguística (`M4`) | Metodologia por 6 famílias linguísticas, amostragem, rubrica e sign-off dos 17 idiomas (`REVISÃO_HUMANA_PENDENTE`). |
| **[09 — Plano Mestre de Simplificação e Reformulação UI/UX (`U0–U10`)](./09-PLANO-MESTRE-REFORMULACAO-UI-UX.md)** | UI/UX, Arquitetura & Fluidez | Diagnóstico empírico (Playwright `1440×900` e `390×844` + screenshots) e **`UX-01..UX-26` implementados** (23 modais acessíveis, Dark Mode, 5 hubs na Sidebar, scroll restore, ESLint, alvos táteis, E2E aluno). |
| **[10 — Auditoria Mestre de Áudio, TTS, Vozes e Sotaques (`A0–A11`)](./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md)** | Áudio, TTS & Vozes | Mapa atualizado (`v24.3.0` / Worker `v22.4.0` + Azure AI Speech `F0` Tier 2A), **`AUD-01..AUD-17` implementados** (cache Edge 24h Azure, LRU particionado, STT hardening, projeção `F0`, SSML `<prosody>`, prefetch, sonda pré-`A7`) e `A7` (`REVISÃO_HUMANA_PENDENTE`). |
| **[Guia Android, Windows, Cloudflare & Supabase](../SETUP_MOBILE_DESKTOP_SUPABASE.md)** | Operação & Build Multiplataforma | Passo a passo de build Android Capacitor, Windows Electron, Cloudflare Worker/Pages/PITR e Supabase. |
| **[CHANGELOG Completo](../CHANGELOG.md)** | Histórico de Versões | Registro cronológico de commits, tags e entregas por versão (até `v24.2.0`). |

### Auditorias Integrais 2026-12-16 (`11–23`, somente-leitura)

> **Decisão de numeração:** os números `09` (UI/UX) e `10` (Áudio/TTS) já ocupados foram **preservados** — reauditorias foram anexadas como adendos a `06`, `09` e `10`, e as novas áreas ocupam `11–22`, consolidadas no relatório mestre `23`. Nenhum link/contrato documental existente foi quebrado.

| Documento | Área |
| --- | --- |
| [11 — Arquitetura & Engenharia](./11-AUDITORIA-ARQUITETURA-ENGENHARIA.md) | Monólitos, acoplamento, `PlatformState`, manutenibilidade |
| [12 — Segurança & Privacidade](./12-AUDITORIA-SEGURANCA-PRIVACIDADE.md) | Auth/RBAC, RLS, CORS, secrets, LGPD |
| [13 — Performance & Otimização](./13-AUDITORIA-PERFORMANCE-OTIMIZACAO.md) | Bundle, precache PWA, caches, flake de carga |
| [14 — QA, Testes & Confiabilidade](./14-AUDITORIA-QA-TESTES-CONFIABILIDADE.md) | 116 suítes/710 testes, E2E, lacunas e flakes |
| [15 — Dados, Persistência & Sincronização](./15-AUDITORIA-DADOS-PERSISTENCIA-SINCRONIZACAO.md) | 29 tabelas/RLS, merge, offline, PITR |
| [16 — IA & Tutor](./16-AUDITORIA-IA-TUTOR-INTELIGENCIA.md) | Prompt contextual, rubricas, offline honesto, LGPD |
| [17 — Localização / i18n / L10n](./17-AUDITORIA-LOCALIZACAO-I18N-L10N.md) | Matriz 17 idiomas × (currículo, placement, UI, áudio, validação) |
| [18 — Adaptatividade & Personalização](./18-AUDITORIA-ADAPTATIVIDADE-PERSONALIZACAO.md) | Mastery, SRS, CAT, evidência secundária |
| [19 — Professor & Administração](./19-AUDITORIA-AREA-PROFESSOR-ADMINISTRACAO.md) | Painéis docente/admin, quotas, gates escolares |
| [20 — Engajamento & Retenção](./20-AUDITORIA-ENGAJAMENTO-RETENCAO.md) | XP/streak/badges/push; eficácia não validada |
| [21 — Infraestrutura, Custos & Sustentabilidade](./21-AUDITORIA-INFRAESTRUTURA-CUSTOS.md) | Pages/Worker/Supabase/R2, cotas, SPOFs |
| [22 — Acessibilidade](./22-AUDITORIA-ACESSIBILIDADE.md) | WCAG 2.2 AA: specs verdes × reduced-motion/leitor de tela |
| **[23 — Relatório Mestre de Saúde da Plataforma](./23-RELATORIO-MESTRE-SAUDE-PLATAFORMA.md)** | Radar de saúde, topologia de riscos, causas-raiz, roadmap e critérios de saída |

---

## Resumo Executivo (`v24.8.0`)

| Dimensão | Estado Verificado |
| --- | --- |
| **Idiomas & Currículo** | **17 idiomas** = **`2.537` unidades base coesas** (`en` `146`, `fr/zh` `148`, `it/ru/nl/af/pt` `149`, demais `9×150`), **`33.955` cards**, **`17.740` palavras únicas** (`≥ 910`/idioma), **`textProfilePending === 0`**, **`ptHeuristicB2C1Steps === 0`**, **`ptLeakCount === 0`** + **`476` unidades em Trilhas Especializadas (`28`/idioma, 5 trilhas incl. `survival`, `0` colisões)**, **`85` vídeos interativos**, **`900` cenários Tutor IA** |
| **Voz, Tutor IA 4.0 & Sala ao Vivo 3.0** | Memória Episódica 7/30/90d, Proctoring Oral SHA-256 + Rubrica CEFR, Curva de Pronúncia 90d SVG, `MULTI_SPEAKER_DEBATE_SCENARIOS` (17 idiomas), `materializeUpcomingSessions` (14d), Google Calendar `PATCH/DELETE/webhook`, `LiveWhiteboardPanel.tsx` e `suggestAttendanceFromDuration` |
| **Experiência Nativa 2.0 & Local-First** | Android App Links (`assetlinks.json`, `/aula-fixa`), `FluentBridgeWidgetProvider.java`, `FluentBridgeSyncWorker.java` (6h), Windows Electron Tray + Jump List + `fb:notify`, Web Push VAPID, CRDT Sync Engine + Gzip/Opus |
| **Governança Enterprise & Qualidade** | PITR AES-256-GCM no R2, LGPD v2 JSON/PDF assinado, `SecurityCompliancePanel.tsx`, WCAG 2.2 AA/AAA CI (`e2e/wcag-contrast.spec.ts`), Observabilidade Preditiva de Custos, **ESLint flat config** (`0` erros) e **`exams:audit --strict`** no CI |
| **Ciclo 6 (`F0–F11`), Ciclo 7 (`M0–M5`) & QA `v24.0.1`** | Em produção: `migrateState.ts` (`v0→v1→v2→v3`), `certificateCriteria.ts`, FNV-1a 64-bit dual-lane + LRU (`cap=4`), `moduleEcosystem.ts`, correções de colisão sticky mobile, `SettingsModal` ARIA/Escape, alerta SM-2 alinhado e Plano Mestre UI/UX em `docs/09`. |
| **Escopo Aberto / Futuro** | **Auditoria Rodada 2 registrada em `docs/06` (`CUR-01..CUR-08`), `docs/09` (`UX-19..UX-26`) e `docs/10` (`AUD-11..AUD-17`)**, **revisão humana/nativa dos 17 idiomas (`REVISÃO_HUMANA_PENDENTE`)**, **Fase 18 (`#90–#94` Prof Finance)** e **Parte 6 (`#115 P3`)** (`billingEnabled: false`, 100% gratuito, Apple App Store fora do roadmap) |
