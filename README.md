<!-- @file README.md — Visão geral oficial do FluentBridge Academy, métricas atuais, links de plataformas/releases e comandos de desenvolvimento. -->

# FluentBridge Academy (`v14.0.0`)

Plataforma completa de ensino em **17 idiomas (Inglês, Espanhol, Francês, Italiano, Alemão, Russo, Japonês, Chinês Mandarim, Árabe, Holandês, Africâner, Sueco, Turco, Hebraico, Norueguês, Dinamarquês e Português PLE para falantes de Inglês)** de **A1 a C1** (**`2.550` unidades + `408` unidades de Trilhas Especializadas 100% nativas e inéditas nos 17 idiomas (`24`/idioma)**, **Jornal FluentBridge 2.0 (5 categorias temáticas + arquivo 14d R2 + *Dictation Gap-Fill*)**, **Dificuldade Dinâmica IRT/CAT + `optionBalancer.ts`**, **Chamada Full-Duplex com Barge-In `< 150ms`**, **Heatmap CEFR Docente + Boletim Individual 1:1 (PDF/CSV)**, **Busca Instantânea via Web Worker**, **Arquitetura Modular `< 700` LOC**, **Suíte Vitest (`47` suítes / `221` testes) + `42` Jornadas E2E Playwright (incl. WCAG 2.1 AA `@axe-core` & Regressão Visual)**), desenvolvida para o **Prof. Silas Wagner** em modo **100% gratuito (`billingEnabled: false`)** (Apple App Store fora do roadmap).

---

## Plataformas & Links Ativos

- **Versão Web / PWA (Cloudflare Pages)**: https://fluentbridge.pages.dev
- **Edge API (Cloudflare Workers AI + STT + Gemini SSE + News 2.0 Cron + Translate + YouTube Study + Media R2)**: https://fluentbridge-api.silaswf.workers.dev
- **Repositório & Releases (GitHub)**: https://github.com/silaswf/fluentbridge
- **Windows Instalador Setup (NSIS)**: [`FluentBridge-Setup-14.0.0.exe`](https://github.com/silaswf/fluentbridge-releases/releases/download/v14.0.0/FluentBridge-Setup-14.0.0.exe)
- **Android APK Assinado**: [`FluentBridge-v14.0.0.apk`](https://github.com/silaswf/fluentbridge-releases/releases/download/v14.0.0/FluentBridge-v14.0.0.apk)

---

## Destaques & Métricas (`v14.0.0`)

- **Ciclo 3 — 100% P0 e P1 Concluídos (`13/13` itens):** decomposição modular (`App.tsx` `687` LOC, `LessonPlayer.tsx` `628` LOC, `MockExamHub.tsx` `512` LOC, `AITutor.tsx` `529` LOC, `TeacherStudio.tsx` `502` LOC, `AdminPanel.tsx` `389` LOC, `LearningPath.tsx` `483` LOC, `VocabReview.tsx` `517` LOC, `Sidebar.tsx` `547` LOC, `speech.ts` `516` LOC, `cloudSync.ts` `497` LOC) e bundle inicial `index-*.js` em **`307.55 kB`** (`98.92 kB` gzip, `< 320 kB`, `173` chunks JS, `0` > `500 kB`, `0` avisos Rollup).
- **Jornal FluentBridge 2.0:** 5 categorias temáticas (`Atualidades`, `Política`, `Esportes`, `Curiosidades`, `Cultura & Pop`), arquivo de `14` dias no R2 (`GET /api/news?lang=xx&list=1` e `&date=YYYY-MM-DD`) e modo **Dictation Gap-Fill** (`NewsDictationGapFill.tsx`).
- **Pedagogia, Voz & B2B 4.0:** Dificuldade Dinâmica **IRT/CAT** (`irtDifficultyEngine.ts`), Voz **Full-Duplex com Barge-In `< 150ms`** (`voiceBargeIn.ts`, `VoiceCallOverlay.tsx`), **Heatmap CEFR Docente** (`ClassCefrHeatmapTab.tsx`), **Boletim Individual 1:1** (`StudentIndividualReportModal.tsx`) e **Web Worker** (`searchIndex.worker.ts`) para busca em `2.550+` unidades e `2.000+` cards.
- **Qualidade, WCAG & Segurança:** **`47` suítes Vitest (`221` testes)** · **`42` jornadas E2E Playwright** (`wcag-contrast.spec.ts` `@axe-core/playwright` `0` violações, `visual-regression.spec.ts` Light & Dark, `v14-cycle3-features.spec.ts`) · `npm run lint:rls` (`20` tabelas RLS, `53` políticas idempotentes, `9` tabelas multi-tenant, `delete_my_account_data()`) · `npm run lint:headers` (`100%` `@file`) · `0` erros TypeScript.

---

## Documentação Consolidada (`docs/`)

Toda a documentação foi unificada em **5 documentos mestre** na pasta **[`docs/`](./docs/README.md)**:

- [Índice da Documentação](./docs/README.md)
- [01 — Manual Completo de Funcionalidades (Detalhado)](./docs/01-MANUAL-COMPLETO-FUNCIONALIDADES.md)
- [02 — Arquitetura, Nuvem & Plataformas](./docs/02-ARQUITETURA-NUVEM-E-PLATAFORMAS.md)
- [03 — Auditoria 360° (Zero-Based) & Análise Competitiva de Mercado](./docs/03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md)
- [04 — Roadmap & Evolução (`v1.0 → v15.0`)](./docs/04-ROADMAP-E-EVOLUCAO.md)
- [CHANGELOG.md](./CHANGELOG.md)

---

## Comandos Principais

```bash
npm install              # Instala dependências
npm run dev              # Servidor de desenvolvimento Vite (http://localhost:5173)
npx tsc --noEmit         # Verificação estrita TypeScript
npm test                 # Suíte Vitest (47 suítes / 221 testes)
npm run build            # Build de produção Web/PWA (dist/, 173 chunks, index 307.55 kB)
npm run test:e2e         # Suíte E2E Playwright (42 jornadas Desktop + Mobile + WCAG)
npm run lint:rls         # Validador RLS Supabase (20 tabelas, 53 políticas, 9 multi-tenant)
npm run lint:headers     # Validação 100% cabeçalhos @file
```
