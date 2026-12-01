<!-- @file README.md — Visão geral oficial do FluentBridge Academy, métricas atuais, links de plataformas/releases e comandos de desenvolvimento. -->

# FluentBridge Academy (`v13.0.0`)

Plataforma completa de ensino em **17 idiomas (Inglês, Espanhol, Francês, Italiano, Alemão, Russo, Japonês, Chinês Mandarim, Árabe, Holandês, Africâner, Sueco, Turco, Hebraico, Norueguês, Dinamarquês e Português PLE para falantes de Inglês)** de **A1 a C1** (**`2.550` unidades + `408` unidades de Trilhas Especializadas 100% nativas e inéditas nos 17 idiomas (`24`/idioma)**, **Jornal FluentBridge modelo *Breaking News English* com Cron diário R2 (3 níveis CEFR 100% no idioma-alvo + Vocab Match + 6–8 questões)**, **Balanceador de Alternativas**, **`605` conceitos visuais + `picture_choice` 2×2 + `word_bank` + `spot_error`**, **FSRS opcional (`85%–95%`)**, **Speaking com Shadowing Integrado + Prosódia (WPM)**, **Tutor IA Streaming SSE + Roleplay Ramificado + TTS Progressivo**, **Live Classroom (Jitsi + Google Meet + MS Teams + `.ics`/Google Calendar + Guia)**, **Legendas Karaokê + Comparador de Sotaques**, **Pomodoro + Atalhos `?` + Retrospectiva Semanal + Mural Escolar**, **Boletim Mensal B2B + Provas Customizadas + Transferência em Lote**, **Delta Sync primário + Cache LRU 150 MB**, **Suíte Vitest (`42` suítes / `201` testes) + E2E Playwright**), desenvolvida para o **Prof. Silas Wagner**.

---

## Plataformas & Links Ativos

- **Versão Web / PWA (Cloudflare Pages)**: https://fluentbridge.pages.dev
- **Edge API (Cloudflare Workers AI + STT + Gemini SSE + News Cron + Translate + YouTube Study + Media R2)**: https://fluentbridge-api.silaswf.workers.dev
- **Repositório & Releases (GitHub)**: https://github.com/silaswf/fluentbridge
- **Windows Instalador Setup (NSIS)**: [`FluentBridge-Setup-13.0.0.exe`](https://github.com/silaswf/fluentbridge-releases/releases/download/v13.0.0/FluentBridge-Setup-13.0.0.exe)
- **Android APK Assinado**: [`FluentBridge-v13.0.0.apk`](https://github.com/silaswf/fluentbridge-releases/releases/download/v13.0.0/FluentBridge-v13.0.0.apk)

---

## Números Atuais (`v13.0.0`)

- **2.550 Unidades CEFR (A1–C1) + 408 Unidades de Trilhas Especializadas Nativas (`24`/idioma × `17` idiomas, `0` colisões)** + **`605` Conceitos Visuais** + **`optionBalancer.ts`**
- **Jornal FluentBridge (`NewsHub`)**: modelo *Breaking News English* atualizado às `06:00 UTC` via **Cloudflare Cron Trigger (`0 6 * * *`)** + R2, 100% no idioma-alvo, 3–4 parágrafos por nível CEFR, 8–10 termos no glossário + *Vocabulary Match* + 6–8 questões
- **Voz, IA, Live & Imersão**: **Speaking com Shadowing Integrado**, **Roleplay Ramificado + TTS Progressivo**, **Live Classroom (Jitsi + Google Meet + MS Teams + `.ics`/Google Calendar + Guia)**, **Legendas Karaokê**, **Comparador de Sotaques** e **FSRS opcional**
- **Qualidade & Segurança**: `201/201` testes **Vitest** (`42` suítes) + **`32/32` testes E2E Playwright** · `420/420` arquivos com `@file` · `0` erros TypeScript · `0` chunks > 500 kB · `0` vulnerabilidades em produção (`public/_headers` CSP endurecida) · **Todos os itens `P0` (6/6), `P1` (19/19) e `P2` (11/11) concluídos!**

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
