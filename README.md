<!-- @file README.md — Visão geral oficial do FluentBridge Academy, métricas atuais, links de plataformas/releases e comandos de desenvolvimento. -->

# FluentBridge Academy (`v12.0.0`)

Plataforma completa de ensino em **17 idiomas (Inglês, Espanhol, Francês, Italiano, Alemão, Russo, Japonês, Chinês Mandarim, Árabe, Holandês, Africâner, Sueco, Turco, Hebraico, Norueguês, Dinamarquês e Português PLE para falantes de Inglês)** de **A1 a C1** (**`2.550` unidades + `204` unidades de Trilhas Especializadas 100% nativas e inéditas nos 17 idiomas (`12`/idioma)**, **Jornal FluentBridge com atualização diária automática via Cron R2 em 3 níveis CEFR (`A1–A2`, `B1–B2`, `C1`)**, **`605` conceitos visuais + `picture_choice` 2×2 + `word_bank` + `spot_error`**, **FSRS opcional (`85%–95%`) no `VocabReview`**, **`65` sotaques regionais com vozes neurais**, **Tutor IA com Streaming SSE**, **Writing Coach IA & Análise Prosódica (WPM/Fluência)**, **Plano Semanal Adaptativo**, **Card "Continuar de Onde Parei" & Galeria de Conquistas PNG**, **Boletim Mensal B2B (CSV/PDF), Banco de Provas Customizadas & Transferência em Lote**, **Delta Sync primário + `OfflineSyncBadge`**, **Hardening CSP (`public/_headers`)**, **Suíte Vitest (`38` suítes / `175` testes) + E2E Playwright (`28` jornadas)**), desenvolvida para o **Prof. Silas Wagner**.

---

## Plataformas & Links Ativos

- **Versão Web / PWA (Cloudflare Pages)**: https://fluentbridge.pages.dev
- **Edge API (Cloudflare Workers AI + STT + Gemini SSE + News Cron + Translate + YouTube Study + Media R2)**: https://fluentbridge-api.silaswf.workers.dev
- **Repositório & Releases (GitHub)**: https://github.com/silaswf/fluentbridge
- **Windows Instalador Setup (NSIS)**: [`FluentBridge-Setup-12.0.0.exe`](https://github.com/silaswf/fluentbridge-releases/releases/download/v12.0.0/FluentBridge-Setup-12.0.0.exe)
- **Android APK Assinado**: [`FluentBridge-v12.0.0.apk`](https://github.com/silaswf/fluentbridge-releases/releases/download/v12.0.0/FluentBridge-v12.0.0.apk)

---

## Números Atuais (`v12.0.0`)

- **2.550 Unidades CEFR (A1–C1) + 204 Unidades de Trilhas Especializadas Nativas nos 17 Idiomas** (`150` base + `12` especializadas por idioma com **0 colisões**) + **`605` Conceitos Visuais** + **`word_bank` & `spot_error`**
- **Jornal FluentBridge (`NewsHub`)**: notícias reais atualizadas diariamente às `06:00 UTC` via **Cloudflare Cron Trigger (`0 6 * * *`)** + cache R2 (`news/<lang>/latest.json`, retenção 14d), reescritas em **3 níveis CEFR (`A1–A2`, `B1–B2`, `C1`)** com áudio dual, glossário SM-2 e quiz
- **IA & Ciência de Retenção**: **FSRS opcional** (`85% / 90% / 95%`), **Writing Coach IA** nos Simulados v2, **Análise Prosódica (WPM & Fluência)**, **Plano Semanal Adaptativo**, **Card Continuar** e **12 Medalhas PNG White-Label**
- **B2B Multi-Escola 3.0**: **Boletim Mensal Automatizado (CSV + PDF)** com risco de evasão (`> 7d`), **Banco de Provas & Quizzes Customizados**, **Transferência em Lote** e **Histórico de Alocação**
- **Qualidade & Segurança**: `175/175` testes **Vitest** (`38` suítes incl. rotas Worker e `@testing-library/react`) + **`28/28` testes E2E Playwright** · `404/404` arquivos com `@file` · `0` erros TypeScript · `0` chunks > 500 kB · `0` vulnerabilidades em produção (`public/_headers` CSP sem `'unsafe-eval'`) · Edge API `v12.0.0` + Pages live

---

## Documentação Consolidada (`docs/`)

Toda a documentação foi unificada em **5 documentos mestre** na pasta **[`docs/`](./docs/README.md)**:

- [Índice da Documentação](./docs/README.md)
- [01 — Manual Completo de Funcionalidades (Detalhado)](./docs/01-MANUAL-COMPLETO-FUNCIONALIDADES.md)
- [02 — Arquitetura, Nuvem & Plataformas](./docs/02-ARQUITETURA-NUVEM-E-PLATAFORMAS.md)
- [03 — Auditoria 360° (Zero-Based) & Análise Competitiva de Mercado](./docs/03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md)
- [04 — Roadmap & Evolução (`v1.0 → v12.0`)](./docs/04-ROADMAP-E-EVOLUCAO.md)
- [CHANGELOG.md](./CHANGELOG.md)

---

## Comandos Principais

```bash
npm install              # Instala dependências
npm run dev              # Servidor de desenvolvimento Vite (http://localhost:5173)
npx tsc --noEmit         # Verificação estrita TypeScript
npm test                 # Suíte Vitest (23 arquivos / 81 testes)
npm run build            # Build de produção Web/PWA (dist/)
npm run test:e2e         # Suíte E2E Playwright (15 fluxos Desktop + Mobile)
```
