<!-- @file docs/AUDITORIA-SEGURANCA.md — Auditoria independente read-only de Segurança e Privacidade do FluentBridge Academy (linha de base 2026-12-20 v25.0.0 + atualização 2026-12-29 v26.3.0 / aprovação Google OAuth). -->

# Auditoria B — Segurança e Privacidade

> **Atualização `29/12/2026` (`v26.3.0` / Worker `v23.3.0` · commit `001b9f0`):**
> - **Marco oficial Google OAuth:** a verificação externa **Google OAuth App Verification** foi **aprovada oficialmente pelo Google** (confirmado pelo responsável em **`29/12/2026`**; comprovante externo ainda não anexado ao repositório — ver [02-ARQUITETURA-NUVEM-E-PLATAFORMAS.md](./02-ARQUITETURA-NUVEM-E-PLATAFORMAS.md)).
> - **Novos achados de segurança ativos (pós-contra-auditoria `29/12/2026`):** `AUD-P0-01` (`POST /api/certificates/register` sem auth + `INSERT` direto no banco), `AUD-P0-02` (chaves/configs em `public.schools` visíveis a alunos), `AUD-P0-03` (bypass cross-school em `live_sessions`/`storage.objects`/`assignments`), `AUD-P1-05` (aulas 1:1 e configs em `fb_school_shared_state`), `AUD-P1-07` (`ERROR: 23514` re-run SQL), `AUD-P1-08` (sobrescrita `videos/*`/`concepts/*`, `GOOGLE_REFRESH_TOKEN`, crash `DELETE` e webhook fail-open Meet), `AUD-P1-09` (logout sem limpeza local, retenção 60d e `delete_my_account_data()` parcial) e `AUD-P1-10` (Electron redirect updater e `Origin: "null"`). Consulte **[AUDITORIA-INDEPENDENTE-GLOBAL-ATUALIZADA.md](./AUDITORIA-INDEPENDENTE-GLOBAL-ATUALIZADA.md)** e **[PLANO-CORRECAO-POS-AUDITORIA-GLOBAL.md](./PLANO-CORRECAO-POS-AUDITORIA-GLOBAL.md)**.
> - *O conteúdo abaixo de `2026-12-20` é preservado integralmente como linha de base histórica.*

## 1. Data e Identificação
- **Data da auditoria:** `2026-12-20`
- **Documento:** `docs/AUDITORIA-SEGURANCA.md`
- **Área:** Segurança, Autorização, RLS e Privacidade / LGPD (Auditoria B)
- **Modo de execução:** Read-only (nenhuma exploração invasiva, escrita em banco ou modificação de código)

## 2. Branch, Commit e Versão Examinados
- **Branch:** `main`
- **Commit:** `b4dc65923f1c0280fbaecceaf9ea40f322a3ecbe`
- **Versão do App:** `v25.0.0` (`package.json`)
- **Versão do Cloudflare Worker:** `v22.8.0` (`cloudflare-worker/`)

## 3. Escopo
Autenticação, sessões, RBAC frontend/backend, políticas RLS em `supabase_schema.sql`, endpoints e segredos do Cloudflare Worker (`cloudflare-worker/**`), R2 (`MEDIA_BUCKET`), CORS/CSP (`public/_headers`), rate limiting/cotas, validação de entrada, XSS/CSRF/SSRF/IDOR, uploads de mídia, privacidade/LGPD, segurança do Tutor IA, Electron (`electron/main.cjs`, `preload.cjs`), segredos em scripts locais e auditoria de dependências (`npm audit`).

## 4. Metodologia
- Inspeção direta linha a linha de `supabase_schema.sql`, `cloudflare-worker/**`, `src/utils/{supabaseAuth,workerApiClient,storage,cloudSync,cloudAudioStorage,mistakeBank,lgpdExportEngine,aiTutorEngine}.ts`, `src/hooks/useAuthSession.ts`, `electron/*.cjs`, `public/_headers` e `gerar-apk.bat`.
- Execução segura local de `npm run lint:rls`, `npm audit --omit=dev` e `npm audit` completo.
- Confronto crítico entre `docs/03` (que afirma `0` P0s abertos) e as proteções efetivamente aplicadas no backend/banco.

## 5. Resumo Executivo
**Existem vulnerabilidades críticas (`P0`) reais e ativas no código atual**, contrariando o resumo de `docs/03` ("nenhum defeito P0 está aberto"). Os riscos mais graves permitem exfiltração de dados privados no R2 e no Supabase, escalação vertical/horizontal de privilégios, tomada de conta Google-only, exclusão global não autenticada de áudios e vazamento da senha de assinatura Android em texto plano.

**Contagem de achados desta área:** `6` P0 (incl. referência cruzada `INF-NEW-01`) · `6` P1 · `5` P2 · `0` P3 (`16` próprios `SEG-NEW-*` + `1` cruzado `INF-NEW-01` + achado de `npm audit` completo).

## 6. Inventário de Superfícies & Dependências
- **Tabelas RLS (`lint:rls`):** `29` tabelas com RLS habilitado e `70` policies idempotentes reportadas (ver limitação de falso positivo em `SEG-NEW-06`).
- **Auditoria de dependências (`npm audit`, executada em `2026-12-20`):**
  - `npm audit --omit=dev`: **`0` vulnerabilidades** em dependências de produção web.
  - `npm audit` completo: **`18` vulnerabilidades (`14` moderadas, `4` altas)**, incluindo **`electron@34.2.0`** (`<=42.11.15`, severidade alta — apesar de `devDependency`, **é o runtime empacotado no binário Windows `.exe`**), `tar <=8.0.1` (alta), `minimatch` (alta/moderada) e `semver` (moderada).

## 7. Resultados e 8. Evidências

### `SEG-NEW-01` — Leitura arbitrária não autenticada do bucket R2 via `GET /api/media/*`
- **Área:** Segurança de API / R2 Storage
- **Descrição:** O endpoint de download aceita qualquer chave do bucket `MEDIA_BUCKET` sem autenticação e sem allowlist de prefixos.
- **Evidência / Arquivo e linha:** `cloudflare-worker/routes/media.js:144-226`, `cloudflare-worker/worker.js:465-481`; contraste com `/api/media/upload` e `/api/media/list` (`media.js:103-137`) que exigem JWT e restringem a `['videos/','images/concepts/','images/schools/','images/topics/']`.
- **Método de validação:** Inspeção estática do roteamento e handler `handleMediaRequest`.
- **Resultado observado:** `isUnsafeMediaKey` bloqueia apenas `..`, `\`, `\0`. Chaves privadas no mesmo bucket (`push/subscriptions.json`, `lti/launches.json`, `lti/grades.json`, `telemetry/errors.json`, `telemetry/rum.json`, `calendar/webhook-events.json`, `calendar/oauth/user/*.enc.json`, `pitr/*/*.enc.json`, `certificates/index.json`, `quotas/*`) ficam expostas via GET.
- **Impacto:** Comprometimento total de confidencialidade do armazenamento R2 em todos os tenants.
- **Severidade:** **P0** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Aplicar allowlist estrita de prefixos públicos em `GET /api/media/*` e isolar arquivos privados de backend em um segundo bucket R2 sem rota pública.
- **Critério de aceitação futuro:** Requisições a `/api/media/*` fora dos 4 prefixos públicos retornam `403`/`404` (inclusive `Range`).

### `SEG-NEW-02` — `public.fb_school_state` exposto a leitura/escrita/exclusão anônima (`anon`)
- **Área:** Segurança de Banco / RLS
- **Descrição:** A tabela monolítica JSONB que armazena todo o estado multi-tenant possui policy permissiva `using (true) with check (true)`.
- **Evidência / Arquivo e linha:** `supabase_schema.sql:8-21`, `supabase_schema.sql:473-476` (policy restritiva comentada), `src/config/appConfig.ts:44-49`, `src/utils/cloudSync.ts:318-336` (`sanitizeStateForCloudSnapshot` não remove `users[].password`).
- **Método de validação:** Inspeção estática do schema SQL e da função de snapshot.
- **Resultado observado:** Linha `school_slug = 'fluentbridge-main'` contém e-mails, nomes, hashes `fbh1:`, códigos de professor, `ssoConfig`, `ltiConfig`, `submissions` e `mistakeBank` de todas as escolas.
- **Impacto:** Exfiltração global de PII/hashes e apagamento/sobrescrita total do snapshot por qualquer cliente anônimo com a anon key pública.
- **Severidade:** **P0** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Restringir `fb_school_state` a `authenticated` + escopo por tenant (ou migrar para tabelas relacionais) e remover `users[].password` e segredos de escola do snapshot.
- **Critério de aceitação futuro:** `anon` `SELECT/INSERT/UPDATE/DELETE` em `fb_school_state` retorna 0 linhas / `403`; snapshot sem hashes de senha.

### `SEG-NEW-03` — Escalação de privilégios para `teacher` e `school_admin` cross-tenant via RLS e trigger de signup
- **Área:** Autorização / RBAC / Supabase RLS
- **Descrição:** Qualquer aluno autenticado pode se autopromover via `PATCH` em `profiles` ou se cadastrar diretamente como `teacher` via metadata do signup.
- **Evidência / Arquivo e linha:** `supabase_schema.sql:165-167` (`profiles_self_update` sem `WITH CHECK` e sem trigger de colunas imutáveis), `144-152` (`is_teacher`), `851-860` (`current_user_school_id`), `254-288` (`handle_new_user` lê `raw_user_meta_data->>'role'`).
- **Método de validação:** Inspeção estática do SQL.
- **Resultado observado:** `PATCH /rest/v1/profiles?id=eq.<uid>` permite alterar `role`, `is_school_admin`, `school_id` e `blocked`. `signUp({ options: { data: { role: 'teacher' } } })` ignora `teacherAccessCode`.
- **Impacto:** Escalação vertical (aluno → professor/admin escolar) e horizontal (acesso a qualquer `school_id`).
- **Severidade:** **P0** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Adicionar trigger `BEFORE UPDATE` impedindo alterações não-master em `role`, `is_school_admin`, `school_id`, `blocked`; forçar `role = 'student'` em `handle_new_user()` (promoção apenas via backend/service_role).
- **Critério de aceitação futuro:** Tentativa de `PATCH` em colunas privilegiadas falha com erro RLS/trigger; `signUp` com metadata `role='teacher'` cria `role='student'`.

### `SEG-NEW-04` — Tomada de conta Google-only, hash de senha fraco (`fbh1:`) e credenciais hardcoded no bundle
- **Área:** Autenticação / Criptografia de Credenciais
- **Descrição:** Fluxo de registro local vincula senha arbitrária a contas Google existentes sem prova de identidade; hash FNV-1a de 64 bits e credenciais padrão vão no bundle.
- **Evidência / Arquivo e linha:** `src/hooks/useAuthSession.ts:490-548` (ignora `"already registered"` na linha 517 e define `existing.password = hashPassword(attackerPassword)` logando na conta), `src/utils/storage.ts:62-84` (`fbh1:` FNV-1a/Murmur 64-bit com salt estático), `src/data/platformDefaults.ts:298-305` (senha padrão de admin `<senha-padrao-legada-removida>`), `src/config/appConfig.ts:15-16` (`DEFAULT_TEACHER_ACCESS_CODE = <codigo-docente-legado-removido>`), `src/components/AuthScreen.tsx:124-150`.
- **Método de validação:** Inspeção estática dos fluxos de login/cadastro.
- **Resultado observado:** Qualquer pessoa conhecendo o e-mail de uma conta Google-only pode assumir a sessão local/estado. Senhas em `fb_school_state` são facilmente quebráveis offline.
- **Impacto:** Account takeover, exposição do código de acesso docente e login local de Master Admin.
- **Severidade:** **P0** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Remover vinculação de senha no registro não autenticado, eliminar credenciais padrão (`<senha-padrao-legada-removida>` e `<codigo-docente-legado-removido>`) do bundle cliente, parar de persistir hashes em `PlatformState`/`fb_school_state` e bloquear fallback de senha local quando cloud auth estiver ativo.
- **Critério de aceitação futuro:** Cadastro com e-mail Google existente retorna erro sem mutação nem login; zero senhas/códigos padrão no bundle.

### `SEG-NEW-05` — Apagamento global não autenticado de áudios via RPC `cleanup_expired_speaking_audios`
- **Área:** Banco / RPC `SECURITY DEFINER`
- **Descrição:** Função `SECURITY DEFINER` executável por `PUBLIC`/`anon` aceita `retention_days = 0`.
- **Evidência / Arquivo e linha:** `supabase_schema.sql:379-407` (`cleanup_expired_speaking_audios`).
- **Método de validação:** Inspeção estática do schema SQL.
- **Resultado observado:** Sem `REVOKE ALL FROM PUBLIC`, sem checagem `is_master_admin()`/`service_role` e sem piso mínimo para `retention_days`.
- **Impacto:** Qualquer usuário anônimo pode apagar permanentemente todos os áudios de `fb-audio` via PostgREST RPC.
- **Severidade:** **P0** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Adicionar guarda `is_master_admin()`/`service_role`, exigir `retention_days >= 30` e revogar execução de `PUBLIC`, `anon` e `authenticated`.
- **Critério de aceitação futuro:** Chamadas anônimas ou de usuários comuns à RPC retornam `42501`/Forbidden.

### `INF-NEW-01` (Referência cruzada — ver `docs/AUDITORIA-INFRAESTRUTURA-CUSTOS.md`) — Senha da keystore Android em texto plano em `gerar-apk.bat`
- **Evidência / Arquivo e linha:** `gerar-apk.bat:35-40` (`ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD` hardcoded); não detectada pelo `secret-scan` em `.github/workflows/build-android-apk.yml:45-52`.
- **Severidade:** **P0** | **Confiança / Classificação:** **CONFIRMADO**

### `SEG-NEW-06` — Isolamento multi-tenant quebrado em 8 tabelas/buckets (falso positivo do `lint:rls`)
- **Área:** Multi-Tenancy / RLS
- **Descrição:** Policies permissivas antigas da Seção 10 não foram removidas antes da criação de novas policies com nomes diferentes na Seção 13 (PostgreSQL aplica `OR` entre policies permissivas).
- **Evidência / Arquivo e linha:** `supabase_schema.sql:212-218, 237-246, 334-337, 515-524, 535-540, 562-571, 599-605, 740-749, 893-895, 920-934, 974, 1143-1149`; `scripts/check-rls-policies.mjs:170-194` (`list.some(...)` passa mesmo havendo `USING (true)` ativo).
- **Método de validação:** Inspeção estática do SQL e do script `lint:rls`.
- **Resultado observado:** Vazamento cross-tenant em `community_posts`, `community_replies`, `live_sessions`, `assignments`, `error_telemetry` e `storage.objects` (`speaking-audios`/`fb-audio`); alunos conseguem ler `schools.gemini_api_key` (`893-895, 974`); alunos conseguem inserir certificados falsos em `certificates` (`216-218`) e `certificate_verifications` (`1143-1149`).
- **Impacto:** Quebra de isolamento entre escolas, exposição de API keys escolares e falsificação de certificados.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Fazer `DROP POLICY` das policies antigas, escopar todas as tabelas/buckets por `school_id`, mover `gemini_api_key`/segredos para tabela restrita a admins e endurecer `check-rls-policies.mjs` para falhar em qualquer `USING (true)` ativo.
- **Critério de aceitação futuro:** Zero policies permissivas `USING (true)` ou `is_teacher()` sem escopo de escola; alunos não leem `gemini_api_key`.

### `SEG-NEW-07` — Funções `SECURITY DEFINER` sem `SET search_path` e `GRANT ALL` (incl. `TRUNCATE`)
- **Área:** Segurança de Banco / Privilégio Mínimo
- **Descrição:** Cinco funções `SECURITY DEFINER` omitem `SET search_path = public` (regressão nas Seções 15 e 17 para `delete_my_account_data`) e grants concedem `TRUNCATE` a `anon`/`authenticated`.
- **Evidência / Arquivo e linha:** `supabase_schema.sql:144-152, 296-300, 425-451, 851-889, 1207-1222, 1443-1467`.
- **Método de validação:** Inspeção estática do SQL.
- **Resultado observado:** `TRUNCATE` ignora RLS no PostgreSQL.
- **Impacto:** Risco de hijacking de `search_path` e privilégios excessivos no banco.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Adicionar `SET search_path = public, pg_temp` em todas as funções `SECURITY DEFINER` e substituir `GRANT ALL` por privilégios mínimos explícitos.
- **Critério de aceitação futuro:** Auditoria SQL confirma `search_path` fixo em 100% das funções `SECURITY DEFINER` e zero `TRUNCATE` para `anon`/`authenticated`.

### `SEG-NEW-08` — Endpoints Worker sem autenticação permitindo falsificação de certificados, LTI, billing e flood de telemetria
- **Área:** Segurança de API / Integridade
- **Descrição:** Múltiplas rotas `POST` públicas aceitam mutações sem assinatura ou JWT válido.
- **Evidência / Arquivo e linha:** `cloudflare-worker/routes/certificates.js:72-109` (`POST /api/certificates/register`), `routes/lti.js:51-62, 77-205` (chave RSA de exemplo RFC 7515, sem OIDC/JWT), `routes/billing.js:16-40, 117-162` (pula verificação se `stripe-signature` faltar; `===` não constante), `worker.js:132-277` (`POST /api/telemetry`, `/api/rum`), `routes/googleMeet.js:997-1000` (fail-open sem `GOOGLE_WEBHOOK_TOKEN`).
- **Método de validação:** Inspeção estática das rotas do Worker.
- **Resultado observado:** Qualquer agente externo pode sobrescrever certificados públicos, injetar notas LTI falsas, gravar eventos em `billing/events/` e apagar logs reais de erro por flood.
- **Impacto:** Perda de confiabilidade de certificados/notas e cegueira de observabilidade.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Exigir JWT staff/admin em `/api/certificates/register`; falhar fechado (`401`/`503`) em webhooks de billing/Meet; exigir verificação OIDC/JWKS real em LTI; autenticar ou limitar fortemente `/api/telemetry` e `/api/rum`.
- **Critério de aceitação futuro:** `POST` não autenticado/sem assinatura nessas rotas retorna `401`/`403`.

### `SEG-NEW-09` — Ausência de RBAC em mutações do Google Meet e uploads de `/api/media/upload`
- **Área:** Autorização Backend (RBAC / IDOR)
- **Descrição:** Alunos autenticados conseguem gerenciar eventos na agenda Google global da plataforma e sobrescrever vídeos/imagens compartilhados.
- **Evidência / Arquivo e linha:** `cloudflare-worker/routes/googleMeet.js:167-210, 612-895` (`resolveAccessToken` cai em `env.GOOGLE_REFRESH_TOKEN` global; sem checagem `teacher`/`admin`; bug de `body` indefinido em `delete-event:878`), `cloudflare-worker/routes/media.js:55-130` (aceita SVG sem sanitização e não valida magic bytes).
- **Método de validação:** Inspeção estática das rotas.
- **Resultado observado:** Apenas `images/schools/` e `images/topics/` checam role staff; `videos/` e `images/concepts/` ficam abertos a qualquer aluno.
- **Impacto:** Sequestro/exclusão da agenda institucional e adulteração de mídia curricular compartilhada.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Exigir role `teacher`/`school_admin`/`admin` nessas mutações, validar magic bytes e rejeitar/sanitizar SVG no upload.
- **Critério de aceitação futuro:** JWT de aluno recebe `403` em `google-meet/{create,update,delete}-event` e uploads em prefixos compartilhados.

### `SEG-NEW-10` — Proxy Gemini aberto a abuso de modelo/tokens e mistura de prompt de sistema
- **Área:** Segurança de IA / Controle de Custos
- **Descrição:** `/api/gemini-tutor` encaminha `body.model`, `systemInstruction`, `contents` e `generationConfig` do cliente sem allowlist nem teto.
- **Evidência / Arquivo e linha:** `cloudflare-worker/routes/gemini.js:11-99`, `src/utils/aiTutorEngine.ts:313-430, 745-785`, `routes/translate.js:58-73`, `routes/youtubeStudy.js:173-186`.
- **Método de validação:** Inspeção estática do proxy Worker e engine cliente.
- **Resultado observado:** Uso da chave paga `GEMINI_API_KEY` como proxy genérico sem timeout `AbortController`.
- **Impacto:** Amplificação severa de custos, prompt injection e travamento de isolates.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Allowlist estrita (`GEMINI_FALLBACK_MODELS`), tetos de payload/`maxOutputTokens`, timeouts `AbortController` e separação nativa de `systemInstruction`.
- **Critério de aceitação futuro:** Modelo fora da allowlist retorna `400`; payload >32 KB rejeitado; timeout encerra requisições travadas.

### `SEG-NEW-11` — Vazamento cross-user de PII, gravações e tokens no logout em dispositivos compartilhados
- **Área:** Privacidade / Sessão
- **Descrição:** `handleLogout()` não limpa dados locais do usuário anterior.
- **Evidência / Arquivo e linha:** `src/hooks/useAuthSession.ts:684-697`, `src/utils/storage.ts:11-12, 436-452`, `src/utils/offlineOutbox.ts:24-27`, `src/utils/audioDb.ts:16-18`.
- **Método de validação:** Inspeção estática do fluxo de logout.
- **Resultado observado:** Permanecem em `localStorage`, `sessionStorage` e `IndexedDB`: `fluentbridge_platform_v3`, `fb_offline_outbox_v1`, `fluentbridge_audio_v1` (gravações de voz), `fb_google_meet_token` e `fb_google_meet_conn_v1`.
- **Impacto:** Em computadores de laboratório escolar ou família, o Usuário B herda PII, áudios e fila offline do Usuário A.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Limpar todos os caches/chaves escopados ao usuário no logout (avisando se houver outbox pendente offline).
- **Critério de aceitação futuro:** Pós-logout, zero PII, hashes, gravações ou tokens OAuth permanecem no browser.

### `SEG-NEW-12` — Exclusão de conta LGPD Art. 18 incompleta
- **Área:** Privacidade / LGPD
- **Descrição:** `delete_my_account_data()` remove dados de 11 tabelas, omitindo tabelas sociais/exames, storage, `auth.users`, snapshot JSONB e registros no R2.
- **Evidência / Arquivo e linha:** `supabase_schema.sql:1443-1467`, `src/hooks/useAuthSession.ts:699-717`, `src/utils/supabaseAuth.ts:1022-1056`.
- **Método de validação:** Inspeção estática SQL e cliente.
- **Resultado observado:** Usuário continua existindo em `auth.users`, `exam_attempts`, `community_posts`, `community_replies`, `error_telemetry`, `class_members`, `fb-audio` e arquivos R2 (`push`/`lti`/`certificates`).
- **Impacto:** Descumprimento parcial do direito de eliminação da LGPD.
- **Severidade:** **P2** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Ampliar a RPC e criar endpoint autenticado no Worker (`service_role`) para deletar `auth.users`, áudios e artefatos R2.
- **Critério de aceitação futuro:** Exclusão apaga ou anonimiza dados em 100% das tabelas, buckets e `auth.users`.

### `SEG-NEW-13` — SSRF autenticado em Web Push
- **Área:** Segurança de Rede / SSRF
- **Descrição:** `isSafePushEndpoint` aceita qualquer URL `https://` fora de IPs privados IPv4 literais (não bloqueia IPv6 privado/mapped nem exige allowlist de provedores Push).
- **Evidência / Arquivo e linha:** `cloudflare-worker/routes/push.js:76-102, 232-246, 360-496`.
- **Método de validação:** Inspeção estática da rota Push.
- **Resultado observado:** Permite registrar destinos HTTPS arbitrários e disparar POST com headers VAPID sem timeout.
- **Impacto:** SSRF/abuso de egress autenticado a partir do Worker.
- **Severidade:** **P2** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Restringir a allowlist explícita (`fcm.googleapis.com`, `updates.push.services.mozilla.com`, `web.push.apple.com`, `*.notify.windows.com`) + timeout de 5s.
- **Critério de aceitação futuro:** Hosts fora da allowlist retornam `400` em `/api/push/subscribe`.

### `SEG-NEW-14` — Auto-updater do Electron executa `.exe` sem verificação de hash/assinatura e sem `sandbox: true`
- **Área:** Segurança Desktop (Electron)
- **Descrição:** O downloader segue redirects para qualquer host HTTPS e executa o instalador diretamente; faltam `sandbox: true` e guardas de navegação.
- **Evidência / Arquivo e linha:** `electron/main.cjs:14-31, 109-163, 187-227`.
- **Método de validação:** Inspeção estática de `electron/main.cjs`.
- **Resultado observado:** Sem SHA-256, sem validação de assinatura Authenticode, sem `will-navigate`/`setWindowOpenHandler`.
- **Impacto:** Risco de execução de código arbitrário via redirecionamento/artefato comprometido.
- **Severidade:** **P2** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Verificar SHA-256 assinado, restringir hosts de redirect ao GitHub, ativar `sandbox: true` e bloquear navegações externas.
- **Critério de aceitação futuro:** Hash divergente ou redirect não autorizado aborta instalação e remove arquivo temporário.

### `SEG-NEW-15` — Rate limit em memória, cotas R2 fail-open/TOCTOU e `/api/news` disparando Gemini sem auth
- **Área:** Segurança / Abuso de Recursos
- **Descrição:** `rateLimitBuckets` é local ao isolate; cotas diárias falham abertas com `get→put` não atômico; `GET /api/news` público pode disparar 5 chamadas Gemini em cache miss.
- **Evidência / Arquivo e linha:** `cloudflare-worker/worker.js:31, 69-94`, `lib/quotas.js:68-127`, `routes/news.js:440-480`.
- **Método de validação:** Inspeção estática.
- **Resultado observado:** Rajadas concorrentes burlam limites diários e geram custo.
- **Severidade:** **P2** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Usar Durable Objects/Rate Limiting binding, fail-closed/degrade seguro em erros de cota e restringir geração de notícias ao Cron/Admin.
- **Critério de aceitação futuro:** Rajadas paralelas não excedem `DAILY_QUOTA_LIMITS` nem `AZURE_DAILY_CHAR_LIMIT`.

### `SEG-NEW-16` — CSP permissivo (`script-src https:`), bug menor de header CORS e e-mail admin pessoal hardcoded
- **Área:** Defense-in-Depth / Privacidade
- **Descrição:** CSP permite scripts de qualquer origem HTTPS; `applyCorsHeaders` não remove header pré-populado em origem rejeitada; e-mail pessoal do admin aparece em 5+ arquivos.
- **Evidência / Arquivo e linha:** `public/_headers:9`, `cloudflare-worker/lib/http.js:63-76`, `cloudflare-worker/wrangler.jsonc:18`, `src/config/appConfig.ts:15`, `supabase_schema.sql:264, 431, 813`.
- **Método de validação:** Inspeção estática.
- **Resultado observado:** `script-src 'self' https:` enfraquece proteção contra XSS; `npm audit` completo acusa 18 vulnerabilidades em `devDependencies` (incluindo `electron@34.2.0` embarcado no `.exe`).
- **Severidade:** **P2** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Restringir `script-src` a `'self'`/origens explícitas, corrigir `applyCorsHeaders` (`if (!resolved.allowed) headers.delete(...)`), remover e-mail pessoal hardcoded e planejar upgrade seguro de `electron`.
- **Critério de aceitação futuro:** CSP sem curinga `https:`; origens bloqueadas sem `Access-Control-Allow-Origin`.

## 9. Resumo por Severidade
- **P0 (6):** `SEG-NEW-01`, `SEG-NEW-02`, `SEG-NEW-03`, `SEG-NEW-04`, `SEG-NEW-05`, além de `INF-NEW-01` (cruzado).
- **P1 (6):** `SEG-NEW-06`..`SEG-NEW-11`.
- **P2 (5):** `SEG-NEW-12`..`SEG-NEW-16` (incluindo acompanhamento de vulnerabilidades `npm audit` completo / `electron`).
- **P3 (0).**

## 10. Pontos Positivos
- Verificação JWT fresca em `cloudflare-worker/lib/auth.js:24-75` lendo `role` exclusivamente de `app_metadata.role` (nunca `user_metadata`).
- OAuth state do Google Meet com HMAC-SHA256, TTL de 10 min, nonce atômico no R2 (`onlyIf: { etagDoesNotMatch: '*' }`) e keyring AES-256-GCM versionado (`cryptoKeyring.js`).
- `escapeHtml()` consistente nos 5 geradores `document.write()` de PDFs/exportação e proteção contra formula injection nos exports de `studentReportEngine`/`classReportEngine`.
- `telemetrySanitize.js` e `sanitizeLgpdPiiSnippet` sanitizam tokens, JWTs, e-mails, CPFs e telefones (falta estender a `addMistakeEntry` — ver `IA-NEW-08`).
- `routes/adminAuth.js` aplica `requireAdminAuth`, allowlist de redirect, proteção da conta Master Admin e cotas.
- Zero ocorrências de `dangerouslySetInnerHTML` em `src/` e `0` vulnerabilidades em `npm audit --omit=dev`.

## 11. Riscos
Exposição imediata de dados sensíveis e possibilidade de adulteração/exclusão global enquanto os 5 P0s de código/SQL e `INF-NEW-01` não forem corrigidos em produção.

## 12. Recomendações Prioritárias
**Contenção imediata (Onda 0):** `SEG-NEW-01` (allowlist GET `/api/media/*`), `SEG-NEW-02` (fechar `fb_school_state`), `SEG-NEW-03` (travar `profiles_self_update` e `handle_new_user`), `SEG-NEW-04` (bloquear takeover Google e remover credenciais hardcoded), `SEG-NEW-05` (fechar `cleanup_expired_speaking_audios`), `INF-NEW-01` (rotacionar keystore Android) e `SEG-NEW-08`/`PROF-NEW-02` (fechar webhooks/certificados/LTI).

## 13. Critérios de Aceitação
Definidos individualmente para cada achado `SEG-NEW-01`..`SEG-NEW-16`.

## 14. Pendências
- Testes negativos autenticados em staging cobrindo a matriz completa rota × papel (`SEG-08`).
- Validação em staging da execução real de `delete_my_account_data()` ampliada (`SEG-07`/`SEG-NEW-12`).
- Avaliação e plano de atualização de `electron@34.2.0` e dependências de build com vulnerabilidades altas no `npm audit` completo.

## 15. Limitações (Honestidade `§G7`)
- **Testado automaticamente nesta auditoria:** `npm run lint:rls` (passou, porém com blind spot confirmado em `SEG-NEW-06`), `npm audit --omit=dev` (0 vulns) e `npm audit` completo (18 vulns).
- **Não verificado / fora de escopo read-only:** estado real das policies RLS no Supabase de produção, valores reais dos secrets do Cloudflare Worker, testes de penetração dinâmicos e `android/**` nativo.


---

## Atualização Pós-Remediação — Ondas 0 e 1 (2026-12-20 / 2026-12-21)

> Execução autorizada sobre a base `main` (`b4dc65923f1c0280fbaecceaf9ea40f322a3ecbe`, App `v25.0.0`, Worker `v22.8.0`). Status honestos conforme `AGENTS.md §G7`: itens dependentes de aplicação em Supabase produção, deploy de Cloudflare Worker ou rotação humana de segredos permanecem marcados como `IMPLEMENTADO, VALIDAÇÃO PENDENTE` ou `BLOQUEADO EXTERNAMENTE`.

### Rastreabilidade (§10)

| ID | Estado anterior | Causa-raiz | Alteração | Arquivos | Testes | Evidência | Risco residual | Estado final |
|---|---|---|---|---|---|---|---|---|
| `SEG-NEW-01` | CONFIRMADO (P0) | `GET /api/media/*` sem allowlist estrita/autenticação; aceitava SVG e prefixos ambíguos | Implementada `PUBLIC_MEDIA_PREFIXES` (`videos/`, `images/concepts/`, `images/schools/`, `images/topics/`), `validateMediaKey()` (bloqueia traversal, double-encoding, controle, `//`), `405` não-GET/HEAD, `401`/`403` fora da allowlist, suporte a `REQUIRE_MEDIA_READ_AUTH='true'`, remoção de `image/svg+xml` (`415`) | `cloudflare-worker/routes/media.js` | `onda0SecurityWorker.test.ts`, `workerRoutes.test.ts` | Vitest 128/128 arquivos (770/770 testes) verdes | Deploy do Worker em staging/produção e smoke real de mídia ainda pendentes | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` |
| `SEG-NEW-02` | CONFIRMADO (P0) | Policy permissiva `Allow anon read write school state` em `fb_school_state` | Removida policy `anon`, aplicado `REVOKE ALL ON public.fb_school_state FROM anon` e criada `fb_school_state_authenticated_scoped` | `supabase_schema.sql` (§1, §19.1–19.6), `src/utils/cloudSync.ts` | `npm run lint:rls` | `RLS check OK: 29 tables, 76 idempotent policies, 9 multi-tenant tables` | Aplicação da Seção 19 no Supabase de produção/staging depende de acesso autorizado | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` |
| `SEG-NEW-03` | CONFIRMADO (P0) | Escalação via `raw_user_meta_data->>'role'` em `handle_new_user()` e autoupdate em `profiles_self_update` | `handle_new_user()` ignora role do cliente; trigger `guard_profile_privileged_columns()` bloqueia autoalteração de `role`, `is_school_admin`, `school_id`, `blocked`, `blocked_reason`; `SET search_path = public, pg_temp` nas funções `SECURITY DEFINER` | `supabase_schema.sql` (§19) | `npm run lint:rls` | `RLS check OK` (exit 0) | Aplicação da Seção 19 e teste negativo real contra Postgres/Supabase pendentes | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` |
| `SEG-NEW-04` | CONFIRMADO (P0) | Takeover Google-only e credenciais/prefixos legados hardcoded | Bloqueado takeover em `handleRegister`; `AuthScreen` fail-closed com `cloudConfigured=true`; removidas 100% das credenciais hardcoded; PBKDF2-HMAC-SHA256 (`fbp2:`), descarte de legado `fbh1:` no normalize, `users[].password` zerado em snapshots cloud | `src/hooks/useAuthSession.ts`, `src/components/AuthScreen.tsx`, `src/utils/storage.ts`, `src/data/platformDefaults.ts`, `src/config/appConfig.ts`, `src/utils/cloudSync.ts`, `e2e/helpers/auth.ts` | `onda0DataAndSchema.test.ts`, `git grep` secret scan | `GREP_EXIT=1` (0 ocorrências em `src/`, `cloudflare-worker/`, `scripts/`, `e2e/`, `gerar-apk.bat`) | Rotação manual de qualquer credencial real usada anteriormente fora do código | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` |
| `SEG-NEW-05` | CONFIRMADO (P0) | RPC `cleanup_expired_speaking_audios` executável sem restrição de role | Exigência de `service_role` ou `is_master_admin()`, `retention_days >= 30`, `REVOKE ALL ... FROM PUBLIC, anon, authenticated; GRANT EXECUTE ... TO service_role;` | `supabase_schema.sql` (§19) | `npm run lint:rls` | `RLS check OK` (exit 0) | Aplicação da Seção 19 no Supabase real pendente | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` |
| `PROF-NEW-02` / `INF-NEW-03` | CONFIRMADO (P0) | `/api/billing/webhook` sem validação HMAC fail-closed e sem idempotência | Fail-closed (`503` sem secret, `401` assinatura ausente/inválida/expirada >300s com comparação timing-safe, `400` payload malformado, idempotência R2 com `onlyIf`, `500` em falha de escrita R2) | `cloudflare-worker/routes/billing.js` | `onda0SecurityWorker.test.ts` | Vitest verde | Deploy do Worker e validação com webhook real (Stripe/MercadoPago) em staging pendentes | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` |
| `SEG-NEW-10` / `IA-NEW-01` | CONFIRMADO (P1) | `/api/gemini-tutor` sem allowlist de modelos, teto de payload/turnos ou timeout | Allowlist `GEMINI_FALLBACK_MODELS` (`400`), limite 32 KB (`413`), máx. 24 turnos (`400`), `maxOutputTokens <= 2048`, `AbortSignal.timeout(20_000)` (`504`), short-circuit em `400/401/403` | `cloudflare-worker/routes/gemini.js` | `onda1TutorAndAudio.test.ts` | Vitest verde | Deploy do Worker em staging/produção pendente | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` |
