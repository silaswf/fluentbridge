<!-- @file README.md — Visão geral oficial do FluentBridge Academy, métricas atuais, links de plataformas/releases e comandos de desenvolvimento. -->

# FluentBridge Academy (`v15.0.0`)

Plataforma completa de ensino em **17 idiomas (Inglês, Espanhol, Francês, Italiano, Alemão, Russo, Japonês, Chinês Mandarim, Árabe, Holandês, Africâner, Sueco, Turco, Hebraico, Norueguês, Dinamarquês e Português PLE para falantes de Inglês)** de **A1 a C1** (**`2.550` unidades + `408` unidades de Trilhas Especializadas 100% nativas e inéditas nos 17 idiomas (`24`/idioma)**, **Jornal FluentBridge 2.0 (5 categorias temáticas + arquivo 14d R2 + *Dictation Gap-Fill* + barra de 4 etapas guiadas)**, **Colocações & Phrasal Verbs**, **Exame Oral Encadeado**, **Espectrograma Fonêmico Leve**, **Live Classroom 2.0 (Google Meet/Calendar 1-clique + Transcrição/Ata)**, **White-Label Avançado (favicon dinâmico, login institucional & assinatura digital)**, **Clube de Leitura & Gincana Entre Turmas**, **Ciclo 3 `100%` concluído (`24/24` P0–P2)** + **Novo Ciclo 4 (`v15.1 → v17.0`)**), desenvolvida para o **Prof. Silas Wagner** em modo **100% gratuito (`billingEnabled: false`)** (Apple App Store fora do roadmap).

---

## Plataformas & Links Ativos

- **Versão Web / PWA (Cloudflare Pages)**: https://fluentbridge.pages.dev
- **Edge API (Cloudflare Workers AI + STT + Gemini SSE + News 2.0 Cron + Google Meet/Calendar + Media R2)**: https://fluentbridge-api.silaswf.workers.dev
- **Repositório & Releases (GitHub)**: https://github.com/silaswf/fluentbridge
- **Windows Instalador Setup (NSIS)**: [`FluentBridge-Setup-15.0.0.exe`](https://github.com/silaswf/fluentbridge-releases/releases/download/v15.0.0/FluentBridge-Setup-15.0.0.exe)
- **Android APK Assinado**: [`FluentBridge-v15.0.0.apk`](https://github.com/silaswf/fluentbridge-releases/releases/download/v15.0.0/FluentBridge-v15.0.0.apk)

---

## Destaques & Métricas (`v15.0.0`)

- **Ciclo 3 — 100% Concluído (`24/24` itens `P0–P2`):** entrega integral dos **11 itens `P2`** (`#43` Colocações/Phrasal Verbs no `VocabReview`, `#44` Exame Oral Encadeado no `MockExamHub`, `#46` Espectrograma Fonêmico Leve no `SpeakingStepView`, `#47` Transcrição & Ata Pós-Aula, `#50` Google Meet & Calendar API `/api/google-meet/*`, `#51` White-Label Avançado no login/favicon/diploma, `#55` Auditoria Worker Admin `/api/admin/quotas`, `#57` Pré-carregamento Preditivo, `#58` Compactação Outbox + Resolução Visual de Conflitos, `#59` Clube de Leitura do Jornal e `#60` Gincana Cooperativa Entre Turmas).
- **Fluidez & Limpeza de UI/UX:** `LearningPathHeader` Hero compacto (~`65px` mais alto na trilha), `LearningPathFilters` em 2 blocos, `SidebarNavItems` em 3 grupos semânticos, `NewsHub` com barra guiada em 4 etapas e `LiveClassroomView` com data dinâmica e agendador em 2 passos.
- **Base Modular & Ciclo 4 (`v15.1 → v17.0`):** módulos `< 700` LOC, bundle inicial `< 320 kB`, **Jornal 2.0**, **IRT/CAT**, **Voz Full-Duplex Barge-In `< 150ms`**, **Heatmap CEFR + Boletim 1:1**, **Web Worker de Busca** e novo **Ciclo 4 (`28` propostas `P0–P3` em 7 eixos)**.
- **Qualidade, WCAG & Segurança:** `npm run lint:headers` (`100%` `@file`) · `npm run lint:rls` (`20` tabelas RLS, `53` políticas idempotentes, `9` tabelas multi-tenant, `delete_my_account_data()`) · `@axe-core/playwright` (`0` violações WCAG 2.1 AA) · `0` erros TypeScript.

---

## Documentação Consolidada (`docs/`)

Toda a documentação foi unificada em **5 documentos mestre** na pasta **[`docs/`](./docs/README.md)**:

- [Índice da Documentação](./docs/README.md)
- [01 — Manual Completo de Funcionalidades (Detalhado)](./docs/01-MANUAL-COMPLETO-FUNCIONALIDADES.md)
- [02 — Arquitetura, Nuvem & Plataformas](./docs/02-ARQUITETURA-NUVEM-E-PLATAFORMAS.md)
- [03 — Auditoria 360° (Zero-Based) & Análise Competitiva de Mercado](./docs/03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md)
- [04 — Roadmap & Evolução (`v1.0 → v17.0`)](./docs/04-ROADMAP-E-EVOLUCAO.md)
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
