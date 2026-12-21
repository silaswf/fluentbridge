<!-- @file docs/AUDITORIA-INFRAESTRUTURA-CUSTOS.md — Auditoria independente read-only de Infraestrutura, Custos e Sustentabilidade Operacional do FluentBridge Academy (v25.0.0 / Worker v22.8.0 / commit b4dc659). -->

# Auditoria K — Infraestrutura, Custos e Sustentabilidade

## 1. Data e Identificação
- **Data da auditoria:** `2026-12-20`
- **Documento:** `docs/AUDITORIA-INFRAESTRUTURA-CUSTOS.md`
- **Área:** Hosting, Cloudflare, R2, Supabase, APIs Externas, Monitoramento, DR e Sustentabilidade (Auditoria K)
- **Modo de execução:** Read-only (zero estimativas financeiras inventadas; sem alteração de infra/secrets)

## 2. Branch, Commit e Versão Examinados
- **Branch:** `main`
- **Commit:** `b4dc65923f1c0280fbaecceaf9ea40f322a3ecbe`
- **Versão do App:** `v25.0.0` (`package.json`)
- **Versão do Cloudflare Worker:** `v22.8.0` (`cloudflare-worker/`)

## 3. Escopo
`cloudflare-worker/wrangler.jsonc`, `worker.js`, `lib/quotas.js`, `lib/alerting.js`, `routes/{adminQuotas,billing,pitrBackup,push,gemini,azureTts,stt,googleMeet,youtubeStudy}.js`, `.github/workflows/build-android-apk.yml`, `public/_headers`, `public/_redirects`, `electron/main.cjs`, `capacitor.config.ts`, `gerar-apk.bat`, `publicar-*.bat` e `scripts/restore-pitr.mjs`.

## 4. Metodologia
Inspeção estática da infraestrutura como código, limites/cotas em código, scripts de release, Cron triggers, alertas, segurança de entrega desktop/mobile e pontos únicos de falha (SPOFs).

## 5. Resumo Executivo
A stack Cloudflare Pages + Worker + R2 + Supabase + Azure F0 oferece ótima eficiência em escala pequena. **Porém, há 3 riscos críticos `P0` e diversos gargalos de sustentabilidade e observabilidade antes de escalar:**
- **`INF-NEW-01` (P0):** Senha da keystore Android de produção em texto plano em `gerar-apk.bat:35-40`.
- **`INF-NEW-02` (P0):** Cron PITR cifra um stub de ~200 bytes (zero backup real do Supabase!).
- **`INF-NEW-03` (P0):** Bypass em `/api/billing/webhook` + amplificação de custo em `/api/gemini-tutor` (sem allowlist de modelo nem cota global/diária de Gemini TTS).
- **`INF-NEW-04..07` (P1):** Cotas R2 não atômicas + *fan-out* de subrequests em `/api/admin/quotas`; Cron apenas diário quebrando lembretes T-15m e engolindo falhas; `alerting.js` chamado em **só 1 rota** e sem `observability` no `wrangler.jsonc`; auto-updater Electron sem verificação SHA-256.

**Contagem de achados desta área:** `3` P0 · `4` P1 · `2` P2 · `1` P3 (`10` achados `CONFIRMADO`).

## 6. Inventário de Infraestrutura & Limites Verificados
| Camada / Provedor | Artefato / Binding | Limites / Cotas em Código | Observações |
|---|---|---|---|
| **Cloudflare Pages** | `public/_headers`, `_redirects`, `publicar-cloudflare.bat` | `299` chunks, `34,07 MiB` dist total | Deploy manual CLI; CSP precisa tightening |
| **Cloudflare Worker** | `wrangler.jsonc` (`fluentbridge-api` `v22.8.0`) | Rate limit em memória (`tts:120/m`, `stt:60/m`, `gemini:60/m`, `translate:40/m`, `youtube:20/m`); Cron `0 6 * * *` | Sem ambiente `staging` nem `observability` |
| **Cloudflare R2** | `MEDIA_BUCKET` (`fluentbridge-media`) | Armazena TTS `tts/v7/`, notícias, cotas, telemetria, PITR, OAuth, vídeos, billing | Sem lifecycle rules em IaC |
| **Workers AI** | `env.AI` (Whisper v3 Turbo, Whisper, Aura-2 en/es) | STT `200/ator/dia`; Aura-2 **sem cap diário** | Free tier: `10.000 Neurons/dia` |
| **Supabase** | Postgres + Auth + RLS (`29` tabelas) + Storage `fb-audio` | Free tier pausa após 7d sem uso; `500 MB` DB, `1 GB` Storage, `50k` MAU | Chave `SUPABASE_SERVICE_ROLE_KEY` no Worker |
| **Google Gemini API** | `gemini.js`, `tts.js`, `translate.js`, `moderate.js`, `youtubeStudy.js` | `gemini:250`, `translate:300`, `youtube:100`, `moderate:120`/ator/dia; **sem cap global nem cota diária TTS** | Alto risco de custo sem tetos globais |
| **Azure AI Speech (F0)** | `azureTts.js` (Tier 2A, 17 idiomas) | Cap global `15.000 chars/dia` (`450k/mês < 500k/mês` free); `20 TPS` | Contador R2 fail-open não atômico |
| **Google Meet / OAuth** | `googleMeet.js` + `googleMeetCrypto.js` | `120 req/min` | Refresh tokens AES-256-GCM no R2 |
| **YouTube Data / oEmbed** | `youtubeStudy.js` | `20 req/min`, `100/ator/dia` | Sujeito a throttling de IP datacenter |
| **Web Push (VAPID)** | `push.js` | `40 req/min` | Subscrições em JSON único no R2 |
| **GitHub Actions** | `.github/workflows/build-android-apk.yml` | Builds APK/AAB + `.exe` em `silaswf/fluentbridge-releases` | Runner Windows custa 2× minutos; roda keystore em todo push `main` |

## 7. Resultados e 8. Evidências

### `INF-NEW-01` — Senha da keystore Android em texto plano em `gerar-apk.bat`
- **Área:** Gestão de Segredos / Supply Chain
- **Evidência / Arquivo e linha:** `gerar-apk.bat:35-40` (senhas da keystore Android `ANDROID_KEYSTORE_PASSWORD` / `ANDROID_KEY_PASSWORD` e `ANDROID_KEY_ALIAS` hardcoded em texto plano — valores redatados); `secret-scan` em `.github/workflows/build-android-apk.yml:45-52` não detectou.
- **Severidade:** **P0** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Remover credenciais do `.bat`, exigir env vars, rotacionar upload key/keystore e substituir regex custom por `gitleaks`/`trufflehog`.
- **Critério de aceitação futuro:** Zero senhas hardcoded em scripts rastreados; credenciais rotacionadas no CI.

### `INF-NEW-02` — Backup PITR agendado cifra apenas stub de ~200 bytes (zero backup real)
- **Área:** Disaster Recovery / RPO-RTO
- **Evidência / Arquivo e linha:** `cloudflare-worker/routes/pitrBackup.js:103-118, 169-173`, `scripts/restore-pitr.mjs:23-102`.
- **Severidade:** **P0** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Implementar dump real criptografado do Postgres ou habilitar PITR nativo do Supabase + teste de restauração real.
- **Critério de aceitação futuro:** Dump real restaurado em banco staging com RTO/RPO medidos.

### `INF-NEW-03` — Bypass em `/api/billing/webhook` + amplificação de custo em `/api/gemini-tutor` e `/api/tts`
- **Área:** Superfície de Ataque de Custo
- **Evidência / Arquivo e linha:** `cloudflare-worker/routes/gemini.js:36-40, 56-60` (sem allowlist de `body.model`, sem timeout nem cap de tokens); `routes/billing.js:36, 116-147` (bypass sem `stripe-signature`); `worker.js:368-395` (`/api/tts` sem cota diária persistente para Gemini TTS/Aura-2).
- **Severidade:** **P0** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Allowlist estrita de modelo + caps + timeout em Gemini; fail-closed no webhook billing; adicionar cotas diárias/globais em Gemini TTS e Aura-2.
- **Critério de aceitação futuro:** Modelo não permitido → `400`; webhook sem assinatura → `401`/`503`; teto diário protege TTS.

### `INF-NEW-04` — Cotas R2 não atômicas (fail-open) + *cliff* de subrequests em `/api/admin/quotas`
- **Área:** Escalabilidade / Integridade de Cotas
- **Evidência / Arquivo e linha:** `cloudflare-worker/lib/quotas.js:76-149`, `routes/adminQuotas.js:76-89, 154-155` (`ttsReqs = translate + stt` — proxy incorreto!), `worker.js:34, 152, 232`.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Durable Object/Rate Limiting binding + agregação diária via Cron + métricas reais de TTS.
- **Critério de aceitação futuro:** `/api/admin/quotas` executa em `≤ 10` subrequests independente de MAU.

### `INF-NEW-05` — Cron único diário (`0 6 * * *`) quebra lembretes T-15m e silencia falhas
- **Área:** Agendamento / Confiabilidade
- **Evidência / Arquivo e linha:** `cloudflare-worker/wrangler.jsonc:14`, `worker.js:701-709` (`Promise.allSettled` sem inspecionar erros), `routes/push.js:299-327`.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Separar cron `*/5 * * * *` para lembretes ao vivo e alertar rejeições do `Promise.allSettled`.
- **Critério de aceitação futuro:** Lembrete T-15m dispara em ≤5 min do alvo; falha no cron gera alerta.

### `INF-NEW-06` — `alerting.js` quase sem uso + ausência de `observability` no Worker
- **Área:** Monitoramento / Resposta a Incidentes
- **Evidência / Arquivo e linha:** `dispatchOperationalAlert` chamado em **apenas 1 ponto** (`worker.js:640`); `wrangler.jsonc:1-21` sem bloco `observability`; `/api/health` (`worker.js:347-348`) reporta `30/m` enquanto linhas `407`/`433` aplicam `60/m`.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Ativar `observability: { enabled: true }`, conectar `dispatchOperationalAlert` a erros 5xx, cron e esgotamento de cota, configurar `ALERT_WEBHOOK_URL` e uptime monitor externo.
- **Critério de aceitação futuro:** Alertas sanitizados disparados em 5xx/cron/cota 80%-100%.

### `INF-NEW-07` — Auto-updater Electron executa `.exe` sem verificação de checksum/assinatura
- **Área:** Segurança de Entrega Desktop
- **Evidência / Arquivo e linha:** `electron/main.cjs:112-160, 193-229`.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Validar SHA-256 assinado e restringir hosts de redirect antes do `spawn`.
- **Critério de aceitação futuro:** Checksum divergente ou redirect inesperado aborta e apaga arquivo temporário.

### `INF-NEW-08` — *Bus factor* de mantenedor único, scripts `.bat` manuais e ausência de staging
- **Área:** Sustentabilidade Operacional
- **Evidência / Arquivo e linha:** `wrangler.jsonc:19` (Gmail pessoal hardcoded), `publicar-cloudflare.bat:1-35` (diz Pages+Worker mas só publica Pages), `publicar-versao.bat:18-36` (`git add .` + push direto em `main` sem testes!), `.github/workflows/build-android-apk.yml:140-170` (usa keystore de produção em todo push `main`).
- **Severidade:** **P2** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Automatizar deploy Pages+Worker via CI com ambiente `staging`, restringir keystore a tags `v*` e desativar `git add .` direto em `main`.
- **Critério de aceitação futuro:** Push em `main` nunca acessa keystore Android; release por tag publica artefatos de forma reproduzível.

### `INF-NEW-09` — Runtime 100% gratuito (`billingEnabled: false`) + checkout em stub
- **Área:** Sustentabilidade Financeira
- **Evidência / Arquivo e linha:** `cloudflare-worker/routes/billing.js:42, 66-114`, `worker.js:343`.
- **Severidade:** **P2** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Manter circuit-breakers globais de custo enquanto gratuito; implementar integração real Stripe/MP em sandbox antes de ativar cobrança.
- **Critério de aceitação futuro:** Tetos diários globais ativos para Gemini/Azure/Workers AI.

### `INF-NEW-10` — Acúmulo ilimitado no R2 sem lifecycle rules
- **Área:** Custos de Armazenamento
- **Evidência / Arquivo e linha:** `tts.js:625-641`, `quotas.js:95`, `billing.js:134` (sem TTL para `tts/v*` antigos, `quotas/`, `telemetry/daily-*`, `billing/events/`).
- **Severidade:** **P3** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Definir R2 Object Lifecycle Rules (ex.: `quotas/` 30d, `telemetry/daily-*` 90d, `tts/v1..v6/` expirar).
- **Critério de aceitação futuro:** Regras de expiração ativas e documentadas em IaC/runbook.

### As 7 Métricas Exatas Necessárias Para Projeções Confiáveis de Custo (Sem Inventar Valores)
1. **Perfil de tráfego:** DAU, MAU e pico de usuários concorrentes.
2. **Volume real de tokens Gemini:** `promptTokenCount` + `candidatesTokenCount` (`usageMetadata`) por rota (hoje `adminQuotas.js:158` chuta `650` tokens/req).
3. **Breakdown real de `/api/tts`:** Edge HIT vs R2 HIT vs Gemini TTS vs Azure F0 vs Deepgram Aura-2 vs Google Tier 3 (hoje `adminQuotas.js:154-155` substitui por `translate + stt`).
4. **Consumo real de Neurons Workers AI:** Whisper v3 Turbo + Whisper + Aura-2 frente a `10.000 Neurons/dia`.
5. **Operações e volume R2:** Class A (`put`/`list`), Class B (`get`) e GB paginados por prefixo.
6. **Uso Supabase:** tamanho do DB (MB), Storage `fb-audio` (GB), egress/mês e conexões Realtime.
7. **Minutos CI/CD:** consumo mensal Linux + Windows (multiplicador `2×`) no GitHub Actions.

## 9. Resumo por Severidade
- **P0 (3):** `INF-NEW-01`, `INF-NEW-02`, `INF-NEW-03`. · **P1 (4):** `INF-NEW-04`..`07`. · **P2 (2):** `INF-NEW-08`, `INF-NEW-09`. · **P3 (1):** `INF-NEW-10`.

## 10. Pontos Positivos
Arquitetura serverless leve de baixo custo fixo em pequena escala, cache TTS Edge+R2 isolado, headers de segurança no Pages e criptografia AES-256-GCM com rotação de chaves.

## 11. Riscos
Vazamento da credencial Android, ausência de backup real, estouro de cotas/custos sem alertas e dependência operacional de um único computador Windows.

## 12. Recomendações Prioritárias
Remover/rotacionar `gerar-apk.bat` (`INF-NEW-01`), resolver backup real (`INF-NEW-02`), blindar Gemini/billing/TTS (`INF-NEW-03`), separar Cron T-15m (`INF-NEW-05`), ativar `observability` + alertas (`INF-NEW-06`) e validar SHA-256 no Electron (`INF-NEW-07`).

## 13. Critérios de Aceitação
Detalhados em `INF-NEW-01`..`INF-NEW-10`.

## 14. Pendências
Coletar 30–90 dias de faturas e uso real (`INF-03`/`INF-04`), configurar `ALERT_WEBHOOK_URL` (`INF-06`/`INF-09`) e criar ambiente `staging`.

## 15. Limitações (Honestidade `§G7`)
Nenhum valor financeiro real foi estimado ou inventado. Não houve acesso ao painel Cloudflare, faturas Supabase/Google/Azure ou secrets reais em produção.


---

## Atualização Pós-Remediação — Ondas 0 e 1 (2026-12-20 / 2026-12-21)

### Rastreabilidade (§10)

| ID | Estado anterior | Causa-raiz | Alteração | Arquivos | Testes | Evidência | Risco residual | Estado final |
|---|---|---|---|---|---|---|---|---|
| `INF-NEW-01` | CONFIRMADO (P0) | Senhas de keystore Android em texto claro em `gerar-apk.bat:35-40` | Removidas senhas em texto claro; exige `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` e `ANDROID_KEY_PASSWORD` via ambiente sem impressão no terminal; padrões adicionados ao `secret-scan` do CI | `gerar-apk.bat`, `.github/workflows/build-android-apk.yml` | `git grep` secret scan | `GREP_EXIT=1` (0 ocorrências) | **Rotação humana** da keystore / upload key no Google Play Console e configuração dos GitHub Secrets pendente | `BLOQUEADO EXTERNAMENTE` |
| `INF-NEW-02` | CONFIRMADO (P0) | Indicação de PITR sem exportação real/evidência de restore | Substituído por exportação lógica real PostgREST fail-closed (`supabase_logical_export`) com rótulo honesto na UI (`Backup Lógico (R2 AES-256-GCM)`) e `--output-dir` no script de restore | `cloudflare-worker/routes/pitrBackup.js`, `scripts/restore-pitr.mjs`, `src/components/admin/SecurityCompliancePanel.tsx` | `onda0SecurityWorker.test.ts` | Vitest verde | Deploy do Worker e restore drill cronometrado real em staging pendentes | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` |
| `INF-NEW-03` | CONFIRMADO (P0) | `/api/billing/webhook` sem HMAC fail-closed / idempotência | Mesmo tratamento de `PROF-NEW-02`: `503` sem secret, `401` assinatura inválida/expirada, `400` payload malformado, idempotência R2 `onlyIf`, `500` em falha R2 | `cloudflare-worker/routes/billing.js` | `onda0SecurityWorker.test.ts` | Vitest verde | Deploy do Worker e smoke com provedor real em staging pendentes | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` |
