<!-- @file docs/PLANO-CORRECAO-POS-AUDITORIA-GLOBAL.md — Plano de correção priorizado por fases (A→E) cobrindo todos os 60 problemas únicos identificados na Auditoria Global Independente de 29/12/2026 (FluentBridge Academy v26.3.0 / Worker v23.3.0). -->

# Plano de Correção Pós-Auditoria Global (`29/12/2026`)

> **Atualização de Execução — `30/12/2026` (Onda 3 Editorial: `AUD-P0-04` + `AUD-P0-09` concluídos localmente — `9/9` P0 implementados e verificados automaticamente):**
>
> - **Onda 3 Editorial (implementada e verificada automaticamente localmente; sem deploy/commit/push):**
>   - **`AUD-P0-04` (Simulados):** **`207/207` passagens únicas reescritas** (`294` literais em `12` arquivos / `17` idiomas; apenas `ielts-sim-1` já estava limpo). Gate estrito `node scripts/exams-audit.mjs --strict --check-prose`: **EXIT `0`** (`0/100` pendentes, `0/4312` vazamentos PT, **`repetição literal=0 · listas>=8 vírgulas=0 · ar و-soup=0 · cjk espaços=0`**).
>   - **`AUD-P0-09` (Leituras Extensivas):** **`230/230` unidades reescritas** (`ext_de.ts`: `50`, `ext_zh.ts`: `90`, `ext_ja_b1b2.ts`: `60`, `ext_ja_c1.ts`: `30`). Removidos `39` boilerplates alemães, espaços artificiais/falta de pontuação em chinês e templates Mad-Libs/espaços artificiais em japonês. Todos os `targetWords` verbatim preservados e dentro das faixas CEFR.
>   - **Verificação completa (`30/12/2026`):** `tsc=0`, `lint=0`, `lint:headers=0` (`872` arquivos), `lint:rls=0` (`31`/`105`), `curriculum:audit=0` (`17` idiomas, `2537` unidades, `34173` cards), `exams-audit --strict --check-prose=0`, `build=0` (`MAPS_COUNT=0`, `SW_PUSH_EXISTS=True`, `SW_IMPORTS_PUSH=True`), `audit:bundle=0` (`331` chunks, **`0` > `500 kB`**, **`0` alertas 450–500 kB**), **Vitest `146/146` (`889/889`)**, **Playwright `75/75`**.
>   - **Separação `AGENTS.md §G7`:** os `9/9` itens **P0** estão corrigidos em código e verificados automaticamente; a **revisão linguística humana nativa (`AUD-P4-03`, `0/17` idiomas)** permanece aberta como etapa humana.
> - **Onda 2 (`30/12/2026` — implementada localmente, aguardando publicação):** complementos P1 (`AUD-P1-10/21/23/24`), P2 (`AUD-P2-01`..`15`), P3 (`6/6`), P4-código (`AUD-P4-04`) e **Seção 23.6** (`guard_fb_user_state_columns` protegendo `user_email`).
> - **Onda 1 (`29/12/2026` — já promovida para `main`, `stage` e Produção no commit `c4cca8c` / Worker `v23.3.0` + SQL §§22.2/23 aplicado pelo responsável no Supabase):** `AUD-P0-01/02/03/05/06/07/08` e `AUD-P1-01..26` base.
> - **Itens opcionais executáveis concluídos (`30/12/2026`):**
>   - **`AUD-P4-02` (Durable Objects):** criado `QuotaCoordinator` (SQLite atômico) em `cloudflare-worker/lib/quotaDurableObject.js`, ligado em `quotas.js`, `worker.js` e `wrangler.jsonc` (produção + staging), com testes em `src/utils/__tests__/quotaDurableObject.test.ts` (entra no ar no próximo `wrangler deploy`).
>   - **`AUD-P4-04` (R2 Lifecycle real):** regras de retenção e limpeza de cache legado aplicadas ao vivo em `fluentbridge-media` e `fluentbridge-media-staging`.
>   - **`AUD-P3-04` / `AUD-P3-05`:** parametrização de `MASTER_ADMIN_EMAIL` (`VITE_MASTER_ADMIN_EMAIL`), remoção de fallback hardcoded em `adminAuth.js`, confirmação etária/responsável legal (LGPD Art. 14) em `AuthScreen.tsx` e remoção de `test-results/.last-run.json` do índice Git.
> - **O que ainda permanece aberto (fora de código local):**
>   - **Publicação / Banco:** rodar `supabase_schema.sql` (ou a Seção 23.6) no Supabase e executar `wrangler deploy` se desejar ativar o novo Worker + Durable Object `QuotaCoordinator` em produção/staging.
>   - **Ações externas / humanas / futuras:** `AUD-P1-12` (SHA-256 real em `assetlinks.json`), `INF-NEW-01` (rotação de keystore Android), upgrade major do Electron (`35→40+`), `AUD-P4-01` (anexar comprovante oficial Google OAuth), `AUD-P4-03` (revisão nativa `0/17`, escuta `0/65` sotaques, leitores de tela reais NVDA/VoiceOver/TalkBack, smoke físico `.exe`/`.apk`, PITR cronometrado), `ALERT_WEBHOOK_URL` opcional e secrets opcionais de Staging (`GEMINI_API_KEY`, `AZURE_SPEECH_KEY`, `SUPABASE_SERVICE_ROLE_KEY`).
>
> **Total coberto no plano original:** **`60` problemas únicos** (`9` P0 · `26` P1 · `15` P2 · `6` P3 · `4` P4), rastreados a partir de **[RELATORIO-MESTRE-SAÚDE-PLATAFORMA.md](./RELATORIO-MESTRE-SAÚDE-PLATAFORMA.md)** e **[AUDITORIA-INDEPENDENTE-GLOBAL-ATUALIZADA.md](./AUDITORIA-INDEPENDENTE-GLOBAL-ATUALIZADA.md)**.

---

## Visão Geral da Ordem Recomendada

| Fase | Classificação | IDs Incluídos | Objetivo em Linguagem Simples |
| :---: | --- | --- | --- |
| **A** | **Correções obrigatórias** | `AUD-P0-01`, `AUD-P0-02`, `AUD-P0-03` + `AUD-P1-05`, `AUD-P1-07`, `AUD-P1-08` | Fechar as portas de segurança e privacidade entre escolas e impedir falsificação de certificados. |
| **B** | **Correções obrigatórias** | `AUD-P0-05`, `AUD-P0-06`, `AUD-P0-07`, `AUD-P0-08`, `AUD-P0-04`, `AUD-P0-09` | Garantir que os exercícios, a escrita, a fala, a acessibilidade sem microfone e os simulados funcionem de verdade nos 17 idiomas. |
| **C** | **Correções importantes** | `AUD-P1-01`..`04`, `AUD-P1-06`, `AUD-P1-09`..`26` | Proteger dados do aluno, corrigir Desktop/Android/Web Push/IA/áudio, tornar a interface honesta e alinhar Stage e Produção. |
| **D** | **Melhorias recomendadas** | `AUD-P2-01`..`AUD-P2-15` | Fortalecer testes automáticos, performance, estabilidade de serviços externos e sincronizar toda a documentação. |
| **E** | **Melhorias opcionais** | `AUD-P3-01`..`06`, `AUD-P4-01`..`04` | Limpeza técnica, evolução futura (Durable Objects) e validações humanas/nativas da Onda 3. |

---

## Fase A — Correções Obrigatórias: Segurança, Certificados e Isolamento Entre Escolas

- **Por que deve ser resolvida agora?** São riscos reais de segurança, privacidade e credibilidade institucional. Qualquer pessoa hoje poderia falsificar certificados ou um usuário logado acessar dados que pertencem a outra escola.
- **O que pode acontecer se for adiada?** Vazamento de chaves/configurações escolares, exposição de áudios privados de alunos entre escolas, fraude documental de certificados e falha de banco (`ERROR: 23514`) ao tentar aplicar atualizações SQL.
- **Quais outros problemas dependem dessa correção?** O alinhamento seguro de Produção (`AUD-P1-01`) e a ativação real das Ligas opt-in (§22, `AUD-P1-06`) não devem acontecer antes de fechar o SQL e as rotas do Worker.
- **Resultado esperado:** Cada aluno e cada escola enxerga exclusivamente seus próprios dados; certificados só são emitidos e registrados por autoridade verificada.
- **Como confirmar a conclusão:** Testes negativos automatizados em PostgreSQL real (PGlite/Staging) e no Worker (tentar acessar outra escola, tentar forjar certificado sem token ou como aluno — todos bloqueados com `401`/`403`/`42501`).

| ID | Sev. | Área | Complexidade | Risco | Dependências | Critério de Aceitação | Teste Obrigatório |
| --- | :---: | --- | :---: | :---: | --- | --- | --- |
| **`AUD-P0-01`** | P0 | Worker + DB | Média | Alto | — | `POST /api/certificates/register` exige JWT + papel professor/admin ou elegibilidade validada no servidor; código duplicado retorna `409`; `certificates_insert` e `certificate_verifications_auth_write` fechados para alunos. | Teste Worker (`401`/`403`/`409`) + teste SQL/PGlite negando `INSERT` de aluno em `certificate_verifications`. |
| **`AUD-P0-02`** | P0 | Banco/RLS | Média | Alto | `AUD-P1-07` | Segredos de `public.schools` (`gemini_api_key`, `sso_config`, `lti_config`, `billing_automation`, `invite_code`, `owner_email`) movidos para tabela restrita a staff OU `SELECT` revogado por coluna para `authenticated`. | Query REST com JWT de aluno retorna `42501` ao tentar ler colunas sensíveis. |
| **`AUD-P0-03`** | P0 | Banco/RLS | Alta | Alto | `AUD-P1-07` | Policies legadas `live_sessions_read/manage` e `storage.objects` (`speaking_audio_read_own_or_teacher`, `fb_audio_read_own_or_teacher`) substituídas por escopo escolar; `assignments` com `SELECT` escolar para alunos e escrita só staff da escola; `current_user_school_id()` sem fallback e helpers checando `blocked = false`. | Suíte negativa multi-tenant (Escola A × Escola B, usuário bloqueado e conta excluída) em PGlite no CI. |
| **`AUD-P1-05`** | P1 | Sync + DB | Média | Médio | `AUD-P0-03` | Sessões 1:1 (`studentId != null`) e configs `ssoConfig`/`ltiConfig`/`billingAutomation`/`ownerEmail` removidas de `fb_school_shared_state`. | Teste de isolamento verificando payload compartilhado sem sessões particulares nem segredos. |
| **`AUD-P1-07`** | P1 | SQL | Baixa | Médio | — | Remover restrições antigas de 8/12 idiomas (§8/§10) em `supabase_schema.sql`; separar execução manual de §21.7 do script base. | Executar `supabase_schema.sql` 2× em PGlite contendo registros dos 17 idiomas sem `ERROR: 23514`. |
| **`AUD-P1-08`** | P1 | Worker | Média | Médio | — | `media.js`: exigir staff para `videos/*` e `images/concepts/*` (com `isSupabaseJwtRequired`); `googleMeet.js`: bloquear fallback `GOOGLE_REFRESH_TOKEN` para não-staff, inicializar `body = {}` no `DELETE /delete-event`, webhook fail-closed (`503`). | Testes Worker: aluno `403` em `videos/*`/`concepts/*`, `DELETE` sem body sem `500`, webhook sem token `503`. |

---

## Fase B — Correções Obrigatórias: Integridade Pedagógica, Fala, Escrita e Simulados

- **Por que deve ser resolvida agora?** Impacta diretamente o aprendizado e a avaliação de 100% dos estudantes nos 17 idiomas. Hoje, alunos japoneses/chineses não conseguem concluir escrita livre, alunos sem microfone são sempre reprovados, falas árabes/hebraicas/japonesas zeram e simulados têm texto artificial repetido.
- **O que pode acontecer se for adiada?** Frustração e abandono de alunos, perda de credibilidade pedagógica perante professores/escolas e certificações sem validade real.
- **Quais outros problemas dependem dessa correção?** Qualquer revisão nativa humana (`docs/08`, `AUD-P4-03`) só vale a pena **depois** de limpar o código que injeta cláusulas em inglês (`optionBalancer`) e de reescrever os textos quebrados (`ext_ja`, `ext_zh`, `exams*.ts`).
- **Resultado esperado:** Lições, fala, escrita, leitura extensiva e simulados avaliam com justiça e usam texto natural no idioma correto.
- **Como confirmar a conclusão:** Testes unitários específicos para `ja`, `zh`, `ar`, `he`, `ru` e `en` + novo gate bloqueante em `exams:audit` e `curriculum:audit` + revisão amostral humana.

| ID | Sev. | Área | Complexidade | Risco | Dependências | Critério de Aceitação | Teste Obrigatório |
| --- | :---: | --- | :---: | :---: | --- | --- | --- |
| **`AUD-P0-05`** | P0 | UI + Currículo | Baixa | Baixo | — | `LessonPlayer.tsx:552` e `WritingStepView.tsx:174, 215` passam a usar `countWritingUnits(freeText, langKey)` e rótulo `"caracteres"` para `ja`/`zh`. | Teste RTL/Playwright concluindo e enviando `writing_free` em `ja` e `zh` sem espaços. |
| **`AUD-P0-06`** | P0 | Motor de Fala | Média | Médio | — | `masteryEngine.similarity()`, `tutorOfflineDrill.normalize()` e `webSpeechFallback.evaluatePronunciation()` removem `\p{M}` (niqqud, harakat, dakuten), suportam bigramas/caracteres CJK e substituem `containment` por métrica proporcional ao tamanho (F1/edição). | Testes automatizados: `"the"` em C1 `< 0.3` (reprova); 100% em `ar`/`he`/`ja`/`zh` aprova; erro de 1 char CJK não zera. |
| **`AUD-P0-07`** | P0 | A11y / Fala | Baixa | Baixo | `AUD-P0-06` | `SpeakingStepView.tsx` oferece campo de texto acessível ao escolher prática sem microfone (ou modo de prática sem penalizar acurácia) passando o texto a `onManualSpeakingComplete(text)`. | Teste componente + E2E concluindo etapa Speaking sem microfone com resultado correto. |
| **`AUD-P0-08`** | P0 | Currículo | Média | Baixo | — | Remover adição de cláusulas artificiais em `optionBalancer.ts` (manter apenas embaralhamento determinístico); revisar opções curtas sem colar frases prontas nem inglês em outros idiomas. | Auditoria runtime: `0` cláusulas padronizadas e `0` cláusulas EN em A1–B1 não-inglês. |
| **`AUD-P0-04`** | P0 | Simulados | Alta | Médio | — | Substituir todas as passagens repetidas/listas de substantivos nos 4 seeds e nos 8 arquivos `exams*.ts` (`153/208` passagens) por prosa autoral coerente B1–C1; adicionar gate de repetição de n-gramas e densidade de vírgulas em `scripts/exams-audit.mjs`. | `npm run exams:audit -- --strict` falha em repetição literal > 1× e passa com `0` passagens afetadas. |
| **`AUD-P0-09`** | P0 | Leitura Ext. | Alta | Médio | — | Reescrever `ext_ja_b1b2.ts`, `ext_ja_c1.ts` e `ext_zh.ts` com pontuação natural e sem espaços artificiais/Mad-Libs; corrigir opções truncadas em `ext_ru_b1b2.ts` e `ext_ar_b1b2.ts` e repetição em `ext_de.ts`. | Auditoria de qualidade textual + revisão humana nativa em `ja`, `zh`, `ar`, `ru` e `de`. |

---

## Fase C — Correções Importantes: Dados, LGPD, Custos, Plataformas e Alinhamento (`P1`)

- **Por que deve ser resolvida agora?** Elimina perda silenciosa de flashcards e histórico de revisão, protege a conta de nuvem contra gastos indevidos, cumpre compromissos de privacidade (LGPD), corrige Desktop Windows/Android/Web Push e tira a plataforma do estado de versões desalinhadas.
- **O que pode acontecer se for adiada?** Alunos perdem conteúdo salvo, computadores compartilhados expõem dados após logout, aplicativo Windows não consegue fazer login Google nem chamar a API, e custos de IA/TTS ficam sem teto diário.
- **Quais outros problemas dependem dessa correção?** Publicação em Produção (`AUD-P1-01`) só deve ocorrer após concluir os blocos críticos de Sync, LGPD, Electron e Custos.
- **Resultado esperado:** Dados preservados ponta a ponta, custos limitados, plataformas web/desktop/mobile coerentes e interface exibindo apenas indicadores verdadeiros.
- **Como confirmar a conclusão:** Testes unitários/E2E de cada fluxo corrigido, smoke autenticado em Stage e só então promoção controlada para Produção.

| Grupo | IDs | Resumo da Correção | Dependência / Ordem | Teste de Validação |
| --- | --- | --- | --- | --- |
| **C1. Persistência & Sync** | `AUD-P1-02`, `AUD-P1-03`, `AUD-P1-04`, `AUD-P1-23`, `AUD-P1-06` | Preservar cards `voc-vid-*` em `mergeLoadedLanguageVocab`; copiar campos FSRS no sync/merge; checar `.select()` em CAS (`teacher_meta` e `fb_school_state`) e preservar `attendance`; corrigir compactação IndexedDB e flush no arranque; endurecer Ligas §22 (cast seguro, `ELSE 0`, rollback, sem bots silenciosos, reidratar `profiles`). | SQL §21.7/§22 revisado antes do deploy | Round-trip salvar → reload → merge para `voc-vid-*`, FSRS, conflito CAS 0 linhas, outbox IDB e RPC §22 com JSON inválido. |
| **C2. LGPD & Backup** | `AUD-P1-09`, `AUD-P1-24` | Limpar dados locais/áudios/outbox/tokens no `handleLogout()`; ativar rotina 60d para `fb-audio` e `speaking-audios` e só apagar `audioPath` se exclusão remota der OK; completar `delete_my_account_data()`; corrigir `'admin_audit_logs'` + 16 tabelas + limite 10k + `reencrypt` no PITR e `fileURLToPath` em `restore-pitr.mjs`; retirar `328 .js.map` do `dist` publicado. | Após Fase A | Teste logout em browser limpo, mock de falha no delete remoto, PITR dry-run + `find dist -name "*.map"` = 0. |
| **C3. Worker, Custos, IA & Áudio** | `AUD-P1-13`, `AUD-P1-14`, `AUD-P1-15`, `AUD-P1-16`, `AUD-P1-17` | Ativar `checkPersistentDailyQuota` no `/api/tts` + corrigir `adminQuotas.js`; proteger `GET /api/news` com single-flight/lock; unificar `isSupabaseJwtRequired(env)`; remover `Array.from` 4 MB em `/api/stt` e retornar `503` na queda dupla; apontar `/api/voice-session` para `DEFAULT_BACKEND_API_URL` sem fingir WebRTC; evitar chamada dupla em `callGeminiJsonStream`, adicionar timeout em `callGeminiJson`, trocar `gemini-3.8-flash`, usar `systemInstruction`, aceitar `replyPt` vazio na imersão e persistir rascunho de conversa; passar `languageCode` em `tutorOfflineDrill.ts` e deduplicar/preservar recaída em `mistakeBank`. | — | Testes Worker (cota TTS `429`, `env={}` `401`, STT `503` e silêncio sem OOM) + testes `aiTutorEngine` (1 fetch em `429`, timeout) + `tutorOfflineDrill` CJK. |
| **C4. Desktop, Android & Web Push** | `AUD-P1-10`, `AUD-P1-11`, `AUD-P1-12` | Electron: permitir `Origin: "null"` (ou protocolo customizado) com segurança no Worker, implementar OAuth loopback/`shell.openExternal`, revalidar `isAllowedUpdateUrl` em todo redirect 3xx, ligar `onTrayAction` + single-instance lock e planejar atualização do `electron`. Web Push: trocar `VitePWA` para `injectManifest` (preservar listener `push`), enviar payload RFC 8291 com timeout e allowlist de provedores. Android: preencher SHA-256 real em `assetlinks.json`, instalar `@capacitor/preferences` (ou plugin nativo), corrigir `allowBackup="false"` e dar função real ao `FluentBridgeSyncWorker`. | Requer keystore real para `assetlinks.json` | Smoke físico no `.exe` e `.apk` + teste push real + teste redirect 3xx host externo bloqueado. |
| **C5. Exercícios P1 & Interface Honesta / A11y / I18n** | `AUD-P1-18`, `AUD-P1-19`, `AUD-P1-20`, `AUD-P1-21`, `AUD-P1-22`, `AUD-P1-25`, `AUD-P1-26` | Mover guarda de Q2–Q4 antes do `checkedStatus === 'idle'` em `LessonFooterBar`; esconder `opt.label` e embaralhar `picture_choice`; corrigir limites de palavra `[\p{L}\p{M}\p{N}]`, trocas válidas e dica em `spot_error`; melhorar `paraphrase`, detecção de idioma em `writing_free`/exames e fechar brechas de XP/checkpoint/placement; corrigir 9+ erros árabes em `lexicalExpansion_ar.ts`, IPA real `ja`/`zh` e mover packs antes de `enrichCourseCohesion`; corrigir `LessonCompletionSummary`, `Progress360Dashboard`, `retrospectiveEngine`, `SecurityCompliancePanel`, `OfflineSyncBadge`, `SettingsModal`, `CommunityHub` e `LearningPathDialogs`; corrigir High-Contrast AAA, `lang=""`, modais/Escape/`inert`/`<main>` e traduzir telas principais (`tUi` + `TutorComposer`). | Após Fase B | Testes de componente/E2E cobrindo cada tela corrigida + axe completo + revisão visual Light/Dark/AAA. |
| **C6. Alinhamento Controlado de Stage e Produção** | `AUD-P1-01` | Atualizar branch `stage`, publicar **Stage** (Web + Worker), validar smoke autenticado + SQL §21/§22 em staging, e só então promover para **Produção** alinhando Web e Worker na mesma versão. | Após Fases A, B e C1–C5 | Sonda HTTP confirmando versões iguais em Prod Web/Worker e Stage Web/Worker + `staging-smoke-suite.mjs` verde. |

---

## Fase D — Melhorias Recomendadas (`P2`)

- **Por que resolver nesta etapa?** Evita que os mesmos tipos de falha voltem no futuro (regressões), melhora fluidez/custo e elimina contradições na documentação.
- **Resultado esperado:** Testes mais confiáveis e rápidos, menos consumo de memória/rede e manuais refletindo o programa real.

| ID | Área | Ação Recomendada | Critério de Conclusão |
| --- | --- | --- | --- |
| **`AUD-P2-01`** | QA / CI | Adicionar JWT/timeout em `synthetic-health-check.mjs` e `load-test-worker.mjs`; ativar `audit:all` + `test:coverage` com metas progressivas no CI; reduzir testes `readFileSync`; adicionar WebKit no Playwright e baselines visuais; fechar pontos cegos de `audit:all` e `lint:rls`. | CI executa `audit:all` e `coverage`; scripts retornam `200` com JWT sintético. |
| **`AUD-P2-02`** | Worker | Autenticar `POST /api/telemetry` e `/api/rum` + flag `fromOutbox` para evitar loop no `offlineOutbox`. | Sem auth retorna `401`; outbox não duplica em falha. |
| **`AUD-P2-03`** | Performance | Retirar `curriculum-idioms-slang` do preload inicial; montar 4 modais lazy apenas quando abertos; remover `memoryFallback` de 150 MB/`getAll()` em `audioDb.ts`; evitar push duplo (relacional + JSONB) a cada 1,8s. | `index.html` sem chunk `curriculum-*`; menos requests de sync por alteração. |
| **`AUD-P2-04`** | Memória | `URL.revokeObjectURL` e `setInterval` estável em `MockExamHub.tsx`; cleanup de mic/IDB em `SubmissionsGradingTab.tsx`; remover listener `visibilitychange` e corte de 5s em `observability.ts`. | Zero vazamento em troca de aba/unmount. |
| **`AUD-P2-05`** | Worker | Adicionar `AbortSignal.timeout` em 14+ chamadas externas (`translate`, `youtubeStudy`, `googleMeet`, `push`, Deepgram, Llama), mover `GEMINI_API_KEY` para header `x-goog-api-key` e sanitizar `lastErrorText`. | Testes de timeout simulado respondem rápido e sem vazar texto bruto. |
| **`AUD-P2-06`** | Áudio/TTS | Corrigir duplo `onStart`/leak/`preferCloudStt`/cancel STT em `speech.ts`; incluir `rateTag` na chave em voo de `speechAudioCache.ts`; normalizar 12 locales e 11 `bcp47` nos 65 sotaques; exibir aviso `onError` quando áudio docente expirar (60d). | Teste de paridade 65/65 sotaques + teste de concorrência `zh-CN` 1.0× vs 0.8×. |
| **`AUD-P2-07`** | IA / Fala | Passar nível CEFR real para `TutorDailyMissionBanner`; limitar detecção de contradição em `tutorMissionRubric.ts` ao escopo da meta; usar sufixo `:offline` na dedupe do drill; medir duração real no `SpeakingStepView` e corrigir pronúncia por palavras em `chainedOralExamEngine`. | Recusa educada não bloqueia metas; drill offline não bloqueia XP da IA real. |
| **`AUD-P2-08`** | Dados | Corrigir `fsrsEngine.ts:89` (dias decorridos desde `lastReviewedAt`); `Math.max` por idioma em `xpByLanguage` e guardar `weeklyXpWeekKey`; avisar `QuotaExceededError`; adicionar `BroadcastChannel`/evento `storage` entre abas. | Teste multi-aba e teste de merge semanal de XP. |
| **`AUD-P2-09`** | Segurança | Restringir CSP `script-src 'self'`; proteger `user_email` em `guard_fb_user_state_columns`; sanitizar PII em `addMistakeEntry`; `sanitizeCsvCell` em `AdminUsersTab`/`SchoolCoordinatorPanel`; paginar `adminAuth.js` além de 1.000 usuários. | Testes negativos de CSV injection, `user_email` e paginação >1.000. |
| **`AUD-P2-10`** | Arquitetura | Planejar fatiamento gradual de `App.tsx`/`AITutor.tsx`/`LearningPath.tsx`/`courseLoader.ts`/`googleMeet.js`, ligar ou remover `subscribeCommunityRealtime(() => {})`, tirar mutações de dentro de `setState` em `useTenantSchoolActions.ts`, conectar ou remover `LANGUAGE_KILL_SWITCHES`. | Redução mensurável de acoplamento e zero side-effect em `setState`. |
| **`AUD-P2-11`** | A11y | Rotular 29 `<select>` e switch AAA, corrigir `aria-labelledby` em `SettingsModal`, `aria-live` no chat do Tutor, `<track kind="captions">` em `InteractiveVideoView`, respeitar toggle no atalho `?`, alvos `>=24×24px`, `dir="rtl"` no Tutor, incluir `'he'` em `VocabIntroStep` e `NFD` em `webSpeechFallback`. | `axe` completo (`wcag2a/wcag2aa`) verde em todas as telas principais. |
| **`AUD-P2-12`** | UX / Dark | Filtrar turma/idioma no Web Push, resetar `todayMinutes`/missões na virada do dia, unificar presets de meta diária, reduzir redundância `immersion`/`tips`, pontuar `TrialMiniLessonModal`, alinhar `KeyboardShortcutsModal`, completar Dark Mode e alinhar privacidade `LearningPathSidePanels` × `CommunityHub`. | Revisão visual Light/Dark + testes unitários dos fluxos. |
| **`AUD-P2-13`** | I18n | Substituir 22–39 formatações `'pt-BR'` hardcoded por helpers `uiLocale`, criar `tUiPlural` (`Intl.PluralRules`) e adicionar fontes CJK/Árabe/Hebraico com `line-height` adequado. | Formatação acompanha `pt`/`en`/`es`; textos `ar`/`he`/`ja`/`zh` sem corte de diacríticos. |
| **`AUD-P2-14`** | Docs / Legal | Atualizar `README.md`, `docs/01`, `docs/03`, `SETUP_MOBILE_DESKTOP_SUPABASE.md`, `public/privacidade.html` e `public/termos.html` (corrigir `LTI 1.3`, `fbh1:`, `29/70`, listagem `calendar.events`, subprocessadores Azure/Deepgram/Jitsi/Teams e retenção de logs 90d). | Zero contradições entre código, docs e políticas legais. |
| **`AUD-P2-15`** | Release / CI | Trocar `git add .` em `publicar-versao.bat` por checks + stage explícito; atualizar `publicar-cloudflare.bat`; restringir keystore Android no CI a tags `v*`; remover `npm test` duplicado; preencher `windowsSha256` em `version.json`; corrigir `/version.json` em `file://`. | Pipeline mais rápido, seguro e alinhado à versão da tag. |

---

## Fase E — Melhorias Opcionais & Validações Externas (`P3` / `P4`)

- **`AUD-P3-01`:** Bloquear importação acidental de `src/data/languages.ts` legado (12 idiomas) via ESLint.
- **`AUD-P3-02`:** Remover Seção 16 duplicada em `supabase_schema.sql` e unificar `CURRICULUM_SCHEMA_VERSION` (`masteryEngine.ts` vs `migrateState.ts`).
- **`AUD-P3-03`:** Limpar `lti_token` da URL com `history.replaceState`, trocar `{}` por `[]` em `relationalSync.ts:253` e corrigir refresh `userId`-only em `googleMeet.js`.
- **`AUD-P3-04`:** Parametrizar e-mail admin (remover hardcoded) e rotular estimativa fixa do Tutor em `QuotasAndBillingPanel.tsx`.
- **`AUD-P3-05`:** Adicionar `test-results/` ao `.gitignore`, decidir destino de `.kilo/`, adicionar confirmação etária/responsável no autocadastro (LGPD Art. 14) e `Retry-After` em `429`.
- **`AUD-P3-06`:** Atualizar `AGENTS.md:543` (`tts/v6/` → `tts/v7/`), ampliar `lint:headers` se desejado, limpar timer de `showToast` e debitar `azureTts` apenas após `res.ok`.
- **`AUD-P4-01`:** Anexar comprovante oficial da aprovação Google OAuth (`29/12/2026`) ao repositório.
- **`AUD-P4-02`:** Evolução futura para Cloudflare Durable Objects / D1 atômico para rate limit e cotas globais.
- **`AUD-P4-03`:** Validações humanas, nativas e de campo da Onda 3 (`0/17` revisão nativa `docs/08`, `0/65` escuta de sotaques `A7`, leitores de tela reais `NVDA`/`VoiceOver`/`TalkBack`, smoke físico `.exe`/`.apk`, restore PITR cronometrado e estudo com 5–8 docentes).
- **`AUD-P4-04`:** Configurar R2 Object Lifecycle Rules para prefixos legados e limpar props ociosas em `ContinueLearningCard.tsx`.

---

*Plano elaborado exclusivamente com base em evidências verificadas no commit `001b9f058ad3efea540895f93516710680d3a729` (`29/12/2026`).*
