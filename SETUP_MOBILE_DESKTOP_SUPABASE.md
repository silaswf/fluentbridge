<!-- @file SETUP_MOBILE_DESKTOP_SUPABASE.md — Guia prático de configuração, build e operação de Android (Capacitor), Windows Desktop (Electron), Cloudflare Worker/Pages/R2, Supabase e Verificação Google Search Console (v19.0.0). -->

# Guia Completo: Android, Windows Desktop, Cloudflare, Supabase & Google Branding (`v19.0.0`)

Este projeto já está configurado de ponta a ponta com:
- **`vite.config.ts` (`base: './'`, `sourcemap: 'hidden'`)** para carregamento 100% offline dentro de aplicativos nativos.
- **`capacitor.config.ts`** pronto para Android (`com.fluentbridge.app`) com App Links, Widget nativo e WorkManager.
- **`electron/main.cjs` + `electron-builder`** para Windows Desktop (`.exe` NSIS) com **System Tray**, **Jump List** e notificações nativas `fb:notify`.
- **`public/manifest.webmanifest` + `public/sw.js`** para instalação PWA no navegador/iOS Safari (`$0/ano`) e **Web Push VAPID**.
- **`supabase_schema.sql` (Seções 1–17)** com `29` tabelas relacionais, `70` políticas RLS idempotentes e bucket de áudio.

---

## 1. Gerar Aplicativo para Android (`.apk` / `.aab`) com Capacitor 7 & Gradle

### Pré-requisitos
- **Java 21 (Temurin)** e **Android Studio / Android SDK**.
- Mirror oficial do Google para Maven Central já configurado em `android/build.gradle` (`https://maven-central.storage-download.googleapis.com/maven2/`) antes de `mavenCentral()` para evitar rate-limits (`HTTP 429`) em CI/CD.

### Comandos Passo a Passo (na pasta do projeto)

```bash
# 1. Gere o build web de produção e sincronize com o Android
npm run build
npx cap sync android

# 2. Para abrir no Android Studio (Build > Build APK(s) ou Generate Signed Bundle .aab)
npm run cap:android
```

### Recursos Nativos Android Integrados (`v19.0.0`)
- **App Links / Deep Links (`/aula-fixa`, `/verificar?cert=...`, `?escola=<slug>`):** definidos em `android/app/src/main/AndroidManifest.xml`, `MainActivity.java` e `public/.well-known/assetlinks.json`.
- **Widget Nativo na Tela Inicial (`FluentBridgeWidgetProvider.java`):** exibe ofensiva (Streak) e próxima aula fixa diretamente na home do Android (`widget_fluentbridge.xml` / `fluentbridge_widget_info.xml`), sincronizado via Capacitor `Preferences`.
- **Sincronização em Segundo Plano (`FluentBridgeSyncWorker.java`):** tarefa periódica via **WorkManager** (`work-runtime:2.9.1`) a cada `6h` com restrição de rede.
- **Permissões configuradas (`AndroidManifest.xml`):** `RECORD_AUDIO`, `MODIFY_AUDIO_SETTINGS`, `INTERNET`, `POST_NOTIFICATIONS`.
- **CI/CD Automático (`.github/workflows/build-android-apk.yml`):** gera `.apk` e `.aab` assinados automaticamente a cada push em `main` ou tag `v*` e publica em `silaswf/fluentbridge-releases`.

---

## 2. Gerar Executável para Windows (`.exe` NSIS) com Electron 34

O aplicativo Windows usa **Electron 34 + `electron-builder` (NSIS 64-bit)**, reutilizando a pasta `dist/` do Vite com ícone oficial `build/icon.ico`:

### Comandos Passo a Passo

```bash
# 1. Rodar em janela nativa Electron de desenvolvimento
npm run electron:dev

# 2. Gerar o instalador NSIS (.exe) localmente
npm run installer:build
```

### Recursos Nativos Windows Integrados (`v19.0.0`)
- **System Tray:** ícone na bandeja do sistema com menu rápido (*Continuar Lição*, *Entrar na Sala Fixa*, *Iniciar Pomodoro 25m*).
- **Jump List:** atalhos rápidos na barra de tarefas do Windows 10/11.
- **Alertas Nativos (`fb:notify` via `electron/preload.cjs`):** notificações de desktop para Pomodoro e lembretes antes das aulas ao vivo.
- **Auto-Updater (`appUpdater.ts`):** verifica `public/version.json` e oferece atualização direta do `.exe`.

---

## 3. Cloudflare Pages, Edge Worker, R2 & Secrets (`VAPID_*` / `PITR_ENCRYPTION_KEY`)

### Deploy Web & API

```powershell
# 1. Deploy do Edge Worker (API + Cron 06:00 UTC + Web Push VAPID + PITR R2)
Push-Location cloudflare-worker; npx wrangler deploy; Pop-Location

# 2. Build e Deploy do Frontend Web/PWA no Cloudflare Pages
npm run build
npx wrangler pages deploy dist --project-name=fluentbridge --branch=main --commit-dirty=true
```

### Secrets Configurados no Worker (`fluentbridge-api`)
- `GEMINI_API_KEY`: proxy seguro de IA generativa.
- `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REFRESH_TOKEN`: integração Google Meet / Calendar 1-clique (`/api/google-meet/*`).
- `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT`: notificações **Web Push VAPID** (`/api/push/*`), já provisionados automaticamente no Worker e no GitHub.
- `PITR_ENCRYPTION_KEY`: chave de criptografia **AES-256-GCM** para backups incrementais no R2 (`/api/admin/pitr/*`).
- `SUPABASE_JWT_SECRET`: validação JWT híbrida.

### Restauração de Backup PITR via CLI

```bash
node scripts/restore-pitr.mjs --list
node scripts/restore-pitr.mjs --id <snapshot-id> --out restore.json
```

---

## 4. Banco de Dados & Sincronização: Supabase (Seções 1–17 + RLS)

### Passo a passo no Supabase
1. Acesse [supabase.com](https://supabase.com/) → selecione seu projeto (ou crie com **New Project**).
2. No menu lateral, clique em **SQL Editor** → **New query**.
3. Copie todo o conteúdo de **`supabase_schema.sql`** (ou clique em **"Copiar SQL Supabase"** dentro do painel do **Admin Mestre → Nuvem, IA & Escola**).
4. Clique em **Run** — todas as **17 seções** são 100% idempotentes (`if not exists`, `drop policy if exists`).
5. Em **Project Settings → API**, confira a **Project URL** e a **anon public key** (configuráveis globalmente pelo **Admin Mestre**; coordenadores escolares podem ainda cadastrar uma `schoolGeminiApiKey` própria para sua escola).
6. Para validar localmente todas as políticas RLS e tabelas:

```bash
npm run lint:rls   # Verifica 29 tabelas, 70 políticas e delete_my_account_data()
```

---

## 5. Verificação de Domínio no Google Search Console (Branding OAuth)

Quando a tela **Problemas de verificação de branding** do Google Cloud exibir *"O site do URL da sua página inicial `https://fluentbridge.pages.dev/` não está registrado para você"*:

1. Acesse [search.google.com/search-console](https://search.google.com/search-console) usando a **mesma conta Google** proprietária do projeto no Google Cloud Console.
2. Clique em **Adicionar propriedade** e escolha o cartão da direita: **Prefixo do URL** (*nunca* use o cartão "Domínio", pois `pages.dev` é domínio compartilhado da Cloudflare).
3. Informe exatamente `https://fluentbridge.pages.dev/` e clique em **Continuar**.
4. Escolha **Tag HTML** (`<meta name="google-site-verification" content="..." />`) ou **Arquivo HTML** (`googleXXXXXXXX.html`).
5. Insira a meta tag no `<head>` de `index.html` (ou o arquivo HTML dentro de `public/`), rode `npm run build` e faça deploy no Cloudflare Pages.
6. Clique em **Verificar** no Search Console. Após aparecer *Propriedade verificada*, volte ao Google Cloud Console, marque **"Corrigi os problemas"** e clique em **Continuar**.
