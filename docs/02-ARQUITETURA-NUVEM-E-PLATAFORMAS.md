<!-- @file docs/02-ARQUITETURA-NUVEM-E-PLATAFORMAS.md — Documentação de arquitetura técnica: cliente React/PWA, Electron, Capacitor, iOS Safari PWA, Cloudflare Worker + R2, Supabase RLS e diretrizes. -->

# 02 — Arquitetura, Nuvem & Plataformas (`v15.0.0`)

Este documento consolida toda a arquitetura técnica do **FluentBridge Academy (`v15.0.0`)**: cliente Web/PWA modularizado (`< 700` LOC nos módulos centrais, bundle inicial `< 320 kB`, `0 > 500 kB`, `0` avisos Rollup, `0` erros TS), **Web Worker de busca (`searchIndex.worker.ts` + `searchWorkerClient.ts`)**, `605` conceitos visuais, `irtDifficultyEngine.ts` + `optionBalancer.ts`, **Full-Duplex Barge-In `< 150ms` (`voiceBargeIn.ts`)**, **Espectrograma Fonêmico Leve**, **Heatmap CEFR + Boletim 1:1**, **Delta Sync primário** + `OfflineSyncBadge` (com **compactação Outbox & Resolução Visual de Conflitos**) + **Pré-carregamento Preditivo**, **Cache LRU 150 MB**, aplicativos nativos Windows (Electron) e Android (Capacitor), estratégia iOS gratuita (Safari PWA `$0/ano`, Apple App Store fora do roadmap), Edge API no Cloudflare Workers (`v15.0.0`, incluindo `/api/google-meet/{status,auth-url,callback,create-event}` e `/api/admin/quotas` enriquecido), banco/autenticação Supabase validado por `npm run lint:rls` (`20` tabelas com RLS, `53` políticas idempotentes, `9` tabelas multi-tenant, `delete_my_account_data()`) e gates Playwright (`@axe-core/playwright` `0` violações WCAG 2.1 AA + Regressão Visual).

---

## 1. Visão Geral da Topologia

```text
┌─────────────────────────────────────────────────────────────────────────┐
│ Clientes (React 19 + TypeScript + Vite 6 + Tailwind v4)                 │
│  • Web / PWA Offline (Cloudflare Pages + Workbox SW)                    │
│  • iPhone / iPad via Safari PWA ($0/ano — apple-mobile-web-app-capable) │
│  • Windows Desktop (Electron 35 + NSIS Setup .exe)                      │
│  • Android Mobile (Capacitor 7 + APK Assinado + AAB Play Store)         │
└──────────────────────────┬───────────────────────────┬──────────────────┘
                           │ HTTPS JSON / Audio        │ HTTPS + OAuth
                           ▼                           ▼
┌───────────────────────────────────────┐   ┌─────────────────────────────┐
│ Cloudflare Worker (v9.0.0)            │   │ Supabase Cloud              │
│ fluentbridge-api.silaswf.workers.dev  │   │  • Auth (E-mail + Google)   │
│  • /api/tts (Gemini TTS + Aura-2)     │   │  • Postgres + RLS Estrito   │
│  • /api/stt (Whisper STT)             │   │  • fb_school_state + tables │
│  • /api/gemini-tutor (Chat + Grader)  │   │  • Bucket fb-audio (60d)    │
│  • /api/youtube-study (Captions + IA) │   └─────────────────────────────┘
│  • /api/media/list & /api/media/*     │
│  • /api/telemetry & /api/health       │
│  • R2 Bucket: fluentbridge-media      │
└───────────────────────────────────────┘
```

---

## 2. Frontend, Decomposição Modular, Build & Offline-First (`src/` + `vite.config.ts`)

- **Stack Core:** React 19, TypeScript (`tsc --noEmit` estrito, `0` erros), Vite 6.4.6, Tailwind CSS v4 (`@custom-variant dark (&:where(.dark, .dark *))`) e `lucide-react`.
- **Arquitetura Modular `< 700` LOC (`v14.0.0`):**
  - Hooks dedicados em `src/hooks/` e submódulos em `src/components/app/`, `src/components/path/`, `src/components/review/`, `src/components/sidebar/`, `src/components/tutor/`, `src/components/exams/`, `src/components/teacher/` e `src/components/admin/` (além de `src/components/steps/`).
  - Métricas exatas pós-decomposição: `App.tsx` (`687` LOC, `< 700`), `LessonPlayer.tsx` (`628` LOC, `< 650`), `MockExamHub.tsx` (`512` LOC, `< 550`), `AITutor.tsx` (`529` LOC), `TeacherStudio.tsx` (`502` LOC), `AdminPanel.tsx` (`389` LOC), `LearningPath.tsx` (`483` LOC), `VocabReview.tsx` (`517` LOC), `Sidebar.tsx` (`547` LOC), `speech.ts` (`516` LOC) e `cloudSync.ts` (`497` LOC).
- **Web Worker de Busca Instantânea:** `src/workers/searchIndex.worker.ts` + `src/utils/searchWorkerClient.ts` executam indexação e busca em `2.550+` unidades e `2.000+` cards fora da main thread (`60 fps`).
- **Code-Splitting (`vite.config.ts`):**
  - `React.lazy` + `<Suspense fallback={<ViewSkeleton />}>` para todas as visões secundárias e modais pesados.
  - Bundle de produção (`npm run build`): **`index-*.js` = `307.55 kB`** (`98.92 kB` gzip, `< 320 kB`), **`173` chunks JS**, **`0` chunks > `500 kB`** e **`0` avisos Rollup**.
  - `build.sourcemap: 'hidden'` (source maps gerados para debug sem expor código-fonte via referência pública nos assets servidos).
- **PWA (`vite-plugin-pwa`):**
  - Estratégia Workbox `generateSW` com `30` entradas em precache (`~1.746 KiB`) e exclusão explícita de `**/*.map` em `globIgnores`.
  - Suporte completo a instalação iOS Safari (`manifest.webmanifest`, `public/apple-touch-icon.svg`, meta `apple-mobile-web-app-capable`).
- **Armazenamento Local, Pré-carregamento Preditivo & Fila Offline:**
  - `localStorage` para estado do usuário (`fluentbridge_state_v1`), preferências de tema (`fluentbridge_theme_mode`), sotaque (`accentPreference.ts`) e dificuldade adaptativa (`adaptiveDifficulty.ts`).
  - `IndexedDB` (`audioDb.ts` + `speech.ts`) para cache local de áudios gravados pelo aluno (`32 kbps`) e sínteses neurais (`tts-v6:<dialect>:<hash>`) com **Cache LRU 150 MB**.
  - `offlineOutbox.ts`: enfileira conclusões de lição, revisões SM-2 e checkpoints enquanto offline com **compactação de fila** e **Resolução Visual de Conflitos** ao reconectar caso múltiplos dispositivos tenham editado o mesmo progresso (`flushProgressOutbox`).
  - **Pré-carregamento Preditivo & `offlineUnitPack.ts`:** baixa silenciosamente em background os áudios e ilustrações da próxima etapa/unidade enquanto o aluno estuda, além de permitir baixar as próximas 3 unidades para uso offline completo.

---

## 3. Edge API — Cloudflare Worker `v15.0.0` (`cloudflare-worker/worker.js`)

Hospedado em `https://fluentbridge-api.silaswf.workers.dev` com bindings `env.AI` (Workers AI), `env.MEDIA_BUCKET` (R2 `fluentbridge-media`) e secrets (`GEMINI_API_KEY`, `DEEPGRAM_API_KEY`, `SUPABASE_JWT_SECRET`, e opcionais `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REFRESH_TOKEN`).

| Endpoint | Método | Função & Regras | Limite / Cota Persistente (R2) |
| --- | --- | --- | --- |
| `/api/health` | `GET` | Versão, sotaques, idiomas, bindings e cotas | Público |
| `/api/tts` | `POST` | TTS Neural em 3 camadas (`tts/v6/`): Tier 1 **Gemini 2.5 Native TTS**; Tier 2 **Deepgram Aura-2** (`en`/`es`); Tier 3 `google-tts-fallback` com `Cache-Control: no-store` e `X-TTS-Fallback: true` (nunca gravado no R2) | `120 req/min` + cache SHA-256 R2 |
| `/api/stt` | `POST` | Transcrição de áudio via Whisper (`@cf/openai/whisper`) com suporte aos 17 idiomas | `30 req/min` · **`200 req/dia`** (`quotas/YYYY-MM-DD/stt`) |
| `/api/gemini-tutor` | `POST` | Proxy seguro do Gemini para Tutor IA (incl. streaming SSE), correção analítica de Writing e avaliação | `30 req/min` · **`250 req/dia`** (`quotas/YYYY-MM-DD/gemini`) |
| `/api/youtube-study` | `POST` | Recebe URL/ID do YouTube + transcrição opcional; busca metadados (`oEmbed`) + legendas públicas, gera `subtitles` tokenizadas, `grammarInsights` e `checkpoints` via Gemini | `20 req/min` · **`100 req/dia`** (`quotas/YYYY-MM-DD/youtube`) |
| `/api/media/list` | `GET` | Lista vídeos/áudios disponíveis no bucket R2 (`videos/`) para descoberta dinâmica no cliente | Cache curto |
| `/api/news` | `GET` | **Jornal FluentBridge 2.0 (`cloudflare-worker/lib/newsCategories.js`):** 5 categorias temáticas (`Atualidades`, `Política`, `Esportes`, `Curiosidades`, `Cultura & Pop`), arquivo de `14` dias no R2 (`?lang=xx&list=1` e `&date=YYYY-MM-DD`) e Cron diário `0 6 * * *` | Cache R2 14d |
| `/api/media/*` | `GET` | Streaming de mídia do R2 com suporte obrigatório a **HTTP `206 Partial Content` (`Range`)** para Safari/iOS | Edge/R2 |
| `/api/google-meet/status` | `GET` | Verifica se a integração Google Meet / Calendar OAuth 2.0 está configurada no Worker (`configured: true/false`) | Protegido / Admin & Docente |
| `/api/google-meet/auth-url` | `GET` | Gera a URL de autorização OAuth 2.0 do Google Calendar API (`calendar.events`) para conexão em 1 clique | Protegido |
| `/api/google-meet/callback` | `GET` | Recebe o código OAuth do Google e retorna/exibe o `refresh_token` para configuração segura | OAuth Callback |
| `/api/google-meet/create-event` | `POST` | Cria automaticamente o evento no Google Calendar com `conferenceData` (Google Meet link instantâneo) | Protegido |
| `/api/admin/quotas` | `GET` | **Auditoria Worker Admin:** retorna cotas diárias, bloqueios de **Rate Limit**, saúde dos **feeds RSS do Jornal**, consumo de **R2** e status/rotação de **chaves** | Restrito (`ADMIN`) |
| `/api/telemetry` | `POST/GET` | Registro de erros do cliente; leitura protegida em modo estrito (`ADMIN`) | Protegido |

### 3.1 Passo a Passo de Integração Google Meet & Google Calendar API (`LiveClassroomView`)

O agendamento de aulas ao vivo com **Google Meet** no `LiveClassroomView` suporta **dois modos complementares**:

#### Modo A — Zero-Setup Imediato (Sem Configuração no Cloud Console)
1. Funciona **imediatamente out-of-the-box**, sem chaves ou OAuth.
2. No agendador em **2 passos** do `LiveClassroomView` (com data dinâmica pré-preenchida), o professor escolhe **Google Meet** e preenche título, data e horário.
3. A plataforma gera o botão de criação rápida (`meet.google.com/new` / link informado) + exportação **`.ics`** e abertura direta do evento pré-preenchido no **Google Calendar**.

#### Modo B — OAuth 2.0 Automático em 1 Clique (Google Cloud Console + Wrangler)
Para que o botão **"Criar Meet Automático (1 Clique)"** gere o link real `https://meet.google.com/...` diretamente via API (`/api/google-meet/create-event`):

1. **Criar Credenciais no Google Cloud Console:**
   - Acesse [Google Cloud Console](https://console.cloud.google.com/) e selecione/crie o projeto da escola.
   - Em **APIs e Serviços → Biblioteca**, ative a **Google Calendar API**.
   - Em **Tela de permissão OAuth**, configure o app (Externo ou Interno do Google Workspace) e adicione o escopo `https://www.googleapis.com/auth/calendar.events`.
   - Em **Credenciais → Criar Credenciais → ID do cliente OAuth** (tipo **Aplicativo da Web**), adicione como URI de redirecionamento autorizado:
     `https://fluentbridge-api.silaswf.workers.dev/api/google-meet/callback`
   - Copie o **`Client ID`** e o **`Client Secret`**.

2. **Configurar os Secrets iniciais no Cloudflare Worker:**
   ```bash
   cd cloudflare-worker
   npx wrangler secret put GOOGLE_CLIENT_ID
   npx wrangler secret put GOOGLE_CLIENT_SECRET
   ```

3. **Obter e salvar o `GOOGLE_REFRESH_TOKEN`:**
   - Acesse `/api/google-meet/auth-url` (ou clique no botão de conectar conta Google no `LiveClassroomView` / `AdminPanel`).
   - Autorize o acesso ao Google Calendar no fluxo OAuth.
   - O endpoint `/api/google-meet/callback` exibirá o `refresh_token` gerado. Salve-o no Worker:
   ```bash
   npx wrangler secret put GOOGLE_REFRESH_TOKEN
   ```

4. **Verificação:**
   - Consulte `GET /api/google-meet/status` (deve retornar `configured: true`).
   - No `LiveClassroomView`, agende uma nova aula escolhendo **Google Meet**: o Worker invocará `POST /api/google-meet/create-event`, criando o evento no Google Calendar com `hangoutLink` real e vinculando-o automaticamente à turma.

---

## 4. Supabase: Autenticação, RLS, Sync Granular & Áudio

1. **Autenticação & Google OAuth:**
   - Cliente singleton (`getSupabaseClient()` em `cloudSync.ts`) evitando múltiplas instâncias GoTrue.
   - Login por e-mail/senha (com hash local `fbh1:` + salt para fallback offline em `storage.ts`) e **Google OAuth** (web redirect padrão; Android via `@capacitor/browser` + deep link `com.fluentbridge.app://auth-callback` tratado por `@capacitor/app`).
   - Master Admin automático para `silaswf@gmail.com` (`appConfig.ts`); professores exigem `Código de Autorização Docente` (padrão `SILAS-PROF-2026`, editável no Admin); alunos escolhem **Turma**, **Aluno VIP** ou **Sem vínculo**.
2. **Persistência & Merge Granular (`cloudSync.ts` + `relationalSync.ts`):**
   - `fb_school_state` armazena snapshot JSON e `relationalSync.ts` sincroniza entidades em modo híbrido com RLS estrito (`supabase_schema.sql`).
   - `mergePlatformStates`: união sem sobrescrita destrutiva de usuários, turmas, tópicos customizados, submissões (`reviewed` prevalece sobre `pending`), XP e progresso, respeitando tombstones (`deletedUserIds`, `deletedClassIds`, `deletedTopicIds`).
   - `deleteMyCloudAccount()`: invoca `rpc('delete_my_account_data')` seguido de `signOut()` para conformidade LGPD.
3. **Áudio Cross-Device & Retenção (`audioRetention.ts`):**
   - Gravações de Speaking do aluno são comprimidas (`32 kbps`) e enviadas para o bucket `fb-audio` (com fallback `audioDataUrl`).
   - `runAudioRetentionCleanup()` remove automaticamente áudios com mais de **60 dias** para manter o storage enxuto.

---

## 5. Plataformas Nativas & Estratégia iOS

| Plataforma | Tecnologia | Build / Entrega | Observações |
| --- | --- | --- | --- |
| **Web / PWA** | Vite + Workbox SW | Cloudflare Pages (`fluentbridge.pages.dev`) | Deploy contínuo via Wrangler; suporte offline completo |
| **iPhone / iPad (iOS)** | Safari PWA (`$0/ano`) | `apple-mobile-web-app-capable` + `apple-touch-icon.svg` + HTTP `206 Range` | Contorna taxa anual de US$ 99 da Apple Developer; instalação em 3 toques no Safari |
| **Windows Desktop** | Electron 35 + NSIS | `FluentBridge-Setup-9.0.0.exe` | Atalho desktop/menu iniciar, acesso direto ao microfone, auto-updater (`appUpdater.ts`) |
| **Android Mobile** | Capacitor 7 + Gradle | `FluentBridge-v9.0.0.apk` + `.aab` | Keystore PKCS12 (`fluentbridge-release.jks`), Chrome Custom Tabs OAuth, Safe Area (`WindowInsetsCompat`) |

### CI/CD, Gates Automatizados & Validação RLS (`.github/workflows/build-android-apk.yml`)
- **Job `secret-scan`:** bloqueia o pipeline caso padrões de chaves privadas/tokens existam no repositório antes de qualquer build.
- **Gates de Qualidade & Segurança:**
  - `npm run lint:headers` (`100%` `@file`), `tsc --noEmit` (`0` erros) e `47` suítes **Vitest (`221` testes)**.
  - `npm run lint:rls` (`scripts/check-rls-policies.mjs` + CI): valida **`20` tabelas com RLS**, **`53` políticas idempotentes**, **`9` tabelas multi-tenant** e `delete_my_account_data()`.
  - **`42` jornadas E2E Playwright:** inclui `e2e/wcag-contrast.spec.ts` (`@axe-core/playwright`, **`0` violações WCAG 2.1 AA**), `e2e/visual-regression.spec.ts` (desktop/mobile Light & Dark) e `e2e/v14-cycle3-features.spec.ts`.
- **Jobs de Build & Release:** executam `vite build` (`307.55 kB` `index`, `173` chunks, `0 > 500 kB`), compilam Windows `.exe` (NSIS) e Android `.apk`/`.aab` assinados e publicam em `silaswf/fluentbridge-releases` a cada tag `v*` (`billingEnabled: false`, Apple App Store fora do roadmap).

---

## 6. Diretriz de Manutenibilidade, Comentários & Regras Anti-Regressão

Todos os arquivos funcionais, estruturais, de dados, scripts, Worker Edge e documentação do repositório seguem as diretrizes permanentes definidas em [`AGENTS.md`](../AGENTS.md), [`.agents/rules/file-documentation-headers.md`](../.agents/rules/file-documentation-headers.md) e [`.agents/rules/fluentbridge-core-guidelines.md`](../.agents/rules/fluentbridge-core-guidelines.md): cabeçalhos `@file` obrigatórios, paridade dinâmica dos 17 idiomas, teto de chunks `< 500 kB`, cotas R2, RLS + LGPD, `ConfirmDialog` e gate completo de testes antes de cada entrega.
