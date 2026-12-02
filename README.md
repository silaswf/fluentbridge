<!-- @file README.md — Visão geral oficial do FluentBridge Academy, métricas atuais, links de plataformas/releases e comandos de desenvolvimento. -->

# FluentBridge Academy (`v17.0.0`)

Plataforma completa de ensino em **17 idiomas (Inglês, Espanhol, Francês, Italiano, Alemão, Russo, Japonês, Chinês Mandarim, Árabe, Holandês, Africâner, Sueco, Turco, Hebraico, Norueguês, Dinamarquês e Português PLE para falantes de Inglês)** de **A1 a C1** (**`2.550` unidades + `408` unidades de Trilhas Especializadas 100% nativas e inéditas nos 17 idiomas (`24`/idioma)**, **Grafo Pré-Requisito CEFR + Micro-lições 3 min + Interferência L1→L2 + Registro Pragmático**, **Sessão Real-Time `/api/voice-session` + Alinhamento IPA + Shadowing Cronometrado (`0.85x→1.15x`) + Diálogos Multi-Sotaque**, **CRDT Sync Engine (`#82`) + Cache Áudio Gzip/Opus + Virtualização O(1) + Background Fetch Wi-Fi**, **SSO Corporativo + LTI 1.3 + Certificados QR/SHA-256 (`/verificar?cert=...`) + Moderação IA + Liga Nacional**, **Design Tokens & Alto Contraste WCAG AAA (`tokens.css`)**, **Observabilidade `X-Correlation-Id` + RUM `/api/rum` + CSP estrita** e **Ciclo 4 Fases 13–17 concluídas**), desenvolvida para o **Prof. Silas Wagner** em modo **100% gratuito (`billingEnabled: false`)** (Apple App Store fora do roadmap).

---

## Plataformas & Links Ativos

- **Versão Web / PWA (Cloudflare Pages)**: https://fluentbridge.pages.dev
- **Edge API (Cloudflare Workers AI + STT + Gemini SSE + Voice Session + LTI 1.3 + Certificados + Moderação IA + RUM + News 2.0 + Google Meet + Media R2)**: https://fluentbridge-api.silaswf.workers.dev
- **Repositório & Releases (GitHub)**: https://github.com/silaswf/fluentbridge
- **Windows Instalador Setup (NSIS)**: [`FluentBridge-Setup-17.0.0.exe`](https://github.com/silaswf/fluentbridge-releases/releases/download/v17.0.0/FluentBridge-Setup-17.0.0.exe)
- **Android APK Assinado**: [`FluentBridge-v17.0.0.apk`](https://github.com/silaswf/fluentbridge-releases/releases/download/v17.0.0/FluentBridge-v17.0.0.apk)

---

## Destaques & Métricas (`v17.0.0`)

- **Ciclo 4 — Fases 13 a 17 Concluídas (`27/28` itens: `#62–#75`, `#77–#88` · `#76` Multi-Campus excluído por decisão do proprietário):**
  - **Local-First 2.0 & Performance Mobile (Fase 16 · `#82–#85`):** CRDT Sync Engine (`crdtSyncEngine.ts`, Vector Clock + LWW-Element-Set), persistência determinística do último idioma ativo (`fluentbridge_last_lang_v1` + `activeLanguageUpdatedAt` + guard `isAutomatedBrowserSession()`), compressão Gzip/Opus no cache IndexedDB (`audioDb.ts`), virtualização O(1) (`VirtualList.tsx` em `VocabCatalogTab` e `TipsLibrary`) e Service Worker Background Fetch em Wi-Fi (`offlineUnitPack.ts`, `public/sw.js`).
  - **B2B Enterprise 5.0, Credenciais & Comunidade Moderada (Fase 17 · `#74–#75`, `#77`, `#86–#88`):** SSO Corporativo Google Workspace / Microsoft Entra ID / OIDC (`ssoEnterpriseEngine.ts`), integração LTI 1.3 Canvas / Moodle / Google Classroom (`/api/lti/*` + `ltiEngine.ts`), automação B2B opcional por assento (`schoolBillingAutomation.ts`, estritamente `billingEnabled: false`), verificação pública de certificados por QR SVG + SHA-256 (`/verificar?cert=...`, `PublicCertificateVerifyPage.tsx`, `/api/certificates/*`), moderação assistida por IA no fórum (`aiModerationEngine.ts`, `/api/moderate`) e Liga Nacional Interescolas opt-in (`nationalLeagueEngine.ts`).
  - **Pedagogia, Voz Real-Time & Design AAA (Fases 13–15 · `#62–#73`, `#78–#81`):** Grafo Pré-Requisito CEFR (`knowledgeGraphEngine.ts`), Micro-lições 3 min (`MicroLessonModal.tsx`), Interferência L1→L2, Registro Pragmático, `/api/voice-session` + Alinhamento IPA + Shadowing `0.85x→1.15x` + Diálogos Multi-Sotaque, `tokens.css` (WCAG AAA), Onboarding 60s, Área do Aluno (`Meu Progresso 360°`), `X-Correlation-Id` + RUM `/api/rum` e CSP estrita.
- **Supabase Schema Seção 15 (`supabase_schema.sql`):** migração idempotente `v12.0.0 → v17.0.0` com novas colunas, `6` novas tabelas protegidas por RLS (`school_notices`, `custom_assessments`, `assessment_attempts`, `certificate_verifications`, `lti_launches`, `school_invoices`) e atualização LGPD de `delete_my_account_data()`.
- **Autenticação & RBAC Estrito:** Google OAuth + SSO Corporativo, vinculação automática sem perda de progresso, recuperação de senha, definição de senha pós-Google (`AccountSecurityCard`), perfil docente restrito em `SchoolSettingsTab` e chave Gemini própria por escola.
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
