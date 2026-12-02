<!-- @file docs/README.md — Índice mestre e resumo executivo da documentação consolidada do FluentBridge Academy. -->

# Documentação Oficial — FluentBridge Academy (`v19.0.0`)

Documentação técnica, funcional, arquitetural e estratégica consolidada do **FluentBridge Academy** — plataforma poliglota em **17 idiomas** de **A1 a C1**, com **`2.550` unidades base + `408` unidades de Trilhas Especializadas inéditas (`24` por idioma)**, **Sala ao Vivo 3.0 (`materializeUpcomingSessions` 14d, Google Calendar `PATCH/DELETE/webhook` + Outlook, `liveReminderEngine.ts` T-15m/WhatsApp, `LiveWhiteboardPanel.tsx`, `suggestAttendanceFromDuration`)**, **Tutor IA 4.0 (Memória Episódica 7/30/90d, Proctoring Oral SHA-256, `PronunciationTrajectoryChart.tsx` 90d SVG, `buildMicroLessonFromLiveNotes`, `MULTI_SPEAKER_DEBATE_SCENARIOS` 17 idiomas)**, **Experiência Nativa 2.0 (Android App Links `/aula-fixa`, `FluentBridgeWidgetProvider.java`, `FluentBridgeSyncWorker.java` 6h, Electron Tray + Jump List + `fb:notify`, Web Push VAPID)**, **Governança Enterprise (PITR AES-256-GCM R2, LGPD v2 JSON/PDF assinado, `SecurityCompliancePanel.tsx` SOC2-style, WCAG 2.2 AA/AAA, Observabilidade Preditiva de Custos)**, **Ciclos 1–4 (`100%`) e Ciclo 5 Fases 19–22 (`#95–#114`) concluídos na `v19.0.0`** — mantendo **Fase 18 (`#90–#94` Prof Finance)** e **Parte 6 (`#115 P3`)** em aberto (`billingEnabled: false`, 100% gratuito, Apple App Store fora do roadmap).

---

## Estrutura Consolidada (`5` Documentos Mestre)

| Documento | Foco | Conteúdo Principal |
| --- | --- | --- |
| **[01 — Manual Completo de Funcionalidades](./01-MANUAL-COMPLETO-FUNCIONALIDADES.md)** | Produto & Uso (Passo a Passo) | Enciclopédia funcional detalhada de todas as telas, botões, algoritmos (SM-2, FSRS, CAT, VAD, CRDT), **Sala ao Vivo 3.0 (materialização 14d, lousa, lembretes T-15m/WhatsApp, presença automática)**, **Tutor IA 4.0 (memória episódica, proctoring SHA-256, curva 90d, debates multi-locutor)**, **Experiência Nativa 2.0 (App Links, Widget Android, Tray/Jump List, Push VAPID)** e **Governança Enterprise (LGPD v2, SOC2-style, Custos Preditivos)**. |
| **[02 — Arquitetura, Nuvem & Plataformas](./02-ARQUITETURA-NUVEM-E-PLATAFORMAS.md)** | Engenharia & Infraestrutura | Stack Web/PWA, Electron Windows `.exe` (**Tray + Jump List + `fb:notify`**), Capacitor Android `.apk`/`.aab` (**App Links `assetlinks.json`, `FluentBridgeWidgetProvider.java`, `FluentBridgeSyncWorker.java`**), iOS Safari PWA (`$0/ano`), Cloudflare Worker (`/api/push/*`, `/api/admin/pitr/*`, `/api/google-meet/*` `PATCH/DELETE/webhook`, `/api/admin/quotas` preditivo), Supabase Seções 15–16 e CI/CD (**WCAG 2.2 AA/AAA**). |
| **[03 — Auditoria 360° & Análise de Mercado](./03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md)** | Auditoria Zero-Based & Estratégia | Ciclos 1–4 + **Ciclo 5 Fases 19–22 (`#95–#114`) concluídos na `v19.0.0`** (Scorecard **`10.0 / 10`** nos eixos entregues) + **Fase 18 (`#90–#94` Prof Finance)** e **`#115 P3`** mantidos em aberto. |
| **[04 — Roadmap & Evolução (`v1.0 → v20.0`)](./04-ROADMAP-E-EVOLUCAO.md)** | Histórico & Ciclo 5 (`v18.1 → v20.0`) | Ciclos `v1.0 → v19.0.0` concluídos, **Fases 19–22 (`#95–#114`) marcadas `[x] Concluído na v19.0.0`**, **Fase 18 (`#90–#94` Prof Finance)** e **Parte 6 (`#115 P3`)** mantidas em aberto. |
| **[Guia Android, Windows, Cloudflare & Supabase](../SETUP_MOBILE_DESKTOP_SUPABASE.md)** | Operação & Build Multiplataforma | Passo a passo de build **Android Capacitor** (mirror Google Maven Central, App Links, Widget, WorkManager), **Windows Electron 34** (NSIS, Tray, Jump List), **Cloudflare Worker/Pages/PITR**, **Supabase Seções 1–16** e verificação **Google Search Console**. |
| **[CHANGELOG Completo](../CHANGELOG.md)** | Histórico de Versões | Registro cronológico de commits, tags e entregas por versão (até `v19.0.0`). |

---

## Resumo Executivo (`v19.0.0`)

| Dimensão | Estado Verificado |
| --- | --- |
| **Idiomas & Currículo** | **17 idiomas** × **150 unidades** = **`2.550` unidades** + **`408` unidades em Trilhas Especializadas (`24`/idioma, `0` colisões)**, **`605` conceitos visuais**, **16 tipos de exercícios**, **Grafo Pré-Requisito CEFR + Micro-lições 3 min + Interferência L1→L2 + Registro Pragmático** |
| **Voz, Tutor IA 4.0 & Sala ao Vivo 3.0** | **Memória Episódica 7/30/90d (`buildEpisodicMemoryProfile` + `TutorMemoryDrawer.tsx`)**, **Proctoring Oral SHA-256 + Rubrica CEFR (`ChainedOralExamModal.tsx`)**, **Curva de Pronúncia 90d SVG (`PronunciationTrajectoryChart.tsx`)**, **`buildMicroLessonFromLiveNotes`**, **`MULTI_SPEAKER_DEBATE_SCENARIOS` (17 idiomas)**, **`materializeUpcomingSessions` (14d)**, **Google Calendar `PATCH/DELETE/webhook` + Outlook**, **`liveReminderEngine.ts` (T-15m/WhatsApp)**, **`LiveWhiteboardPanel.tsx`** e **`suggestAttendanceFromDuration`** |
| **Experiência Nativa 2.0 & Local-First** | **Android App Links (`assetlinks.json`, `/aula-fixa`)**, **`FluentBridgeWidgetProvider.java` (Streak & Próxima Aula)**, **`FluentBridgeSyncWorker.java` (WorkManager 6h)**, **Windows Electron System Tray + Jump List + `fb:notify`**, **Web Push VAPID (`push.js`, `pushNotifications.ts`, `sw.js`, `SettingsModal.tsx`)** + **CRDT Sync Engine + Gzip/Opus + VirtualList O(1)** |
| **Governança Enterprise & Qualidade** | **PITR AES-256-GCM no R2 (`pitrBackup.js` + `scripts/restore-pitr.mjs`)**, **LGPD v2 JSON/PDF assinado (`lgpdExportEngine.ts` + `PrivacyLgpdModal.tsx`)**, **`SecurityCompliancePanel.tsx` (SOC2-style)**, **WCAG 2.2 AA/AAA CI (`e2e/wcag-contrast.spec.ts`)** e **Observabilidade Preditiva de Custos (`adminQuotas.js` + `QuotasAndBillingPanel.tsx`)** |
| **Escopo Aberto / Futuro** | **Fase 18 (Eixo I `#90–#94` Prof Finance)** e **Parte 6 (`#115 P3` Comercialização/Lojas)** mantidos em aberto (`billingEnabled: false`, 100% gratuito, Apple App Store fora do roadmap) |
