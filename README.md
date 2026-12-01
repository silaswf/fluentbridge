<!-- @file README.md — Visão geral oficial do FluentBridge Academy, métricas atuais, links de plataformas/releases e comandos de desenvolvimento. -->

# FluentBridge Academy (`v16.0.0`)

Plataforma completa de ensino em **17 idiomas (Inglês, Espanhol, Francês, Italiano, Alemão, Russo, Japonês, Chinês Mandarim, Árabe, Holandês, Africâner, Sueco, Turco, Hebraico, Norueguês, Dinamarquês e Português PLE para falantes de Inglês)** de **A1 a C1** (**`2.550` unidades + `408` unidades de Trilhas Especializadas 100% nativas e inéditas nos 17 idiomas (`24`/idioma)**, **Grafo Pré-Requisito CEFR + Micro-lições 3 min + Interferência L1→L2 + Registro Pragmático**, **Sessão Real-Time `/api/voice-session` + Alinhamento IPA + Shadowing Cronometrado (`0.85x→1.15x`) + Diálogos Multi-Sotaque**, **Área do Aluno (`Meu Progresso 360°`, `AccountSecurityCard`) + Onboarding 60s**, **Jornal FluentBridge 2.0**, **Live Classroom 2.0**, **White-Label Avançado + RBAC 4 níveis**, **Design Tokens & Alto Contraste WCAG AAA (`tokens.css`)**, **Observabilidade `X-Correlation-Id` + RUM `/api/rum` + CSP estrita** e **Ciclo 4 Fases 13–15 concluídas**), desenvolvida para o **Prof. Silas Wagner** em modo **100% gratuito (`billingEnabled: false`)** (Apple App Store fora do roadmap).

---

## Plataformas & Links Ativos

- **Versão Web / PWA (Cloudflare Pages)**: https://fluentbridge.pages.dev
- **Edge API (Cloudflare Workers AI + STT + Gemini SSE + Voice Session + RUM + News 2.0 + Google Meet + Media R2)**: https://fluentbridge-api.silaswf.workers.dev
- **Repositório & Releases (GitHub)**: https://github.com/silaswf/fluentbridge
- **Windows Instalador Setup (NSIS)**: [`FluentBridge-Setup-16.0.0.exe`](https://github.com/silaswf/fluentbridge-releases/releases/download/v16.0.0/FluentBridge-Setup-16.0.0.exe)
- **Android APK Assinado**: [`FluentBridge-v16.0.0.apk`](https://github.com/silaswf/fluentbridge-releases/releases/download/v16.0.0/FluentBridge-v16.0.0.apk)

---

## Destaques & Métricas (`v16.0.0`)

- **Ciclo 4 — Fases 13, 14 e 15 Concluídas (`16/28` itens: `#62–#73`, `#78–#81`):**
  - **Pedagogia & Grafo (`#62–#65`):** Grafo Pré-Requisito CEFR (`knowledgeGraphEngine.ts`), Micro-lições Express 3 min (`MicroLessonModal.tsx`), Interferência L1→L2 (`L1InterferencePanel.tsx`) e Registro Pragmático (`PragmaticRegisterPanel.tsx`).
  - **Voz Real-Time & IPA (`#66–#69`):** Sessão `/api/voice-session` com RTT (`realtimeVoiceSession.ts`), Alinhamento IPA fonema-a-fonema (`IpaPhonemeHighlight.tsx`), Shadowing Cronometrado `0.85x→1.0x→1.15x` (`TimedShadowingLadder.tsx`) e Diálogos Multi-Sotaque nos 17 idiomas (`MultiAccentDialogueLab.tsx`).
  - **Design System, UX & Acessibilidade (`#70–#73`):** `src/styles/tokens.css` (Light/Dark/Alto Contraste WCAG AAA `>= 7:1`), Onboarding 60s (`Onboarding60sModal.tsx`) e Área do Aluno com **Meu Progresso 360°** (`StudentAreaView.tsx` + `Progress360Dashboard.tsx`).
  - **Observabilidade & Segurança (`#78–#81`):** `X-Correlation-Id` + Web Vitals RUM no R2 (`/api/rum`), CSP estrita sem `'unsafe-inline'` em `script-src`, teste de carga (`scripts/load-test-worker.mjs`) e auditoria WCAG AA/AAA + teclado.
- **Autenticação & RBAC Estrito:** Google OAuth com vinculação automática sem perda de progresso, recuperação de senha (`PasswordRecoveryModal`), definição de senha pós-Google (`AccountSecurityCard`), perfil docente restrito em `SchoolSettingsTab` e chave Gemini própria por escola.
- **Qualidade, WCAG & Segurança:** `npm run lint:headers` (`100%` `@file`) · `npm run lint:rls` · `@axe-core/playwright` · `0` erros TypeScript.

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
