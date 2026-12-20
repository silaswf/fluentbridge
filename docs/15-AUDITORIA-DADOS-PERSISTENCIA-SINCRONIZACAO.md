<!--
@file docs/15-AUDITORIA-DADOS-PERSISTENCIA-SINCRONIZACAO.md — Auditoria de dados, persistência e sincronização: schema Supabase/RLS, modelo whole-state com merge não-destrutivo, migrações versionadas, fila offline e PITR da base v24.7.0. Documento somente-leitura; nenhuma migração ou escrita em produção foi executada ou autorizada por esta auditoria.
@description Inventaria tabelas/policies, `mergePlatformStates`, `migrateState` e rotas PITR com referências arquivo:linha verificadas, classifica achados DATA-01… e propõe evolução com critérios de aceite e rollback.
@exports Resumo executivo, inventário, achados, plano de evolução, pendências de validação
-->

# Auditoria de Dados — Persistência e Sincronização

> **Data:** 2026-12-16 · **Base:** v24.7.0 (`37d5174`, branch `main`) · **Escopo:** `supabase_schema.sql`, merge/sync do cliente, migrações curriculares, offline (outbox/IndexedDB) e PITR no Worker. · **Metodologia:** inspeção estática + contagens executadas localmente sobre o SQL (tabelas/RLS/policies) + evidência registrada da entrega v24.7.0; **nenhuma consulta a produção, migração ou restore foi executado**. · **Limitações:** comportamento multi-dispositivo real não foi observado contra dados de produção; restore PITR real não foi executado (ver DATA-04/DATA-05).

> Severidade: **P0** perda/corrupção de dados · **P1** degrada função central · **P2** risco de escalabilidade/concorrência não-validado · **P3** melhoria · **P4** documental. Status: **Confirmado** · **Indício** · **Hipótese** · **Não validado**.

## 1. Resumo executivo

O modelo de dados é **híbrido e deliberado**: um núcleo relacional no Supabase (29 tabelas, RLS em todas, 71 policies, `delete_my_account_data()` para LGPD) convive com um **blob de estado da plataforma** (`fb_school_state`) sincronizado pelo cliente como `PlatformState` integral e fundido por `mergePlatformStates`. A fusão é **não-destrutiva por construção** — preserva `reviewed > pending`, maior `masteryByConcept`, checkpoints aprovados e tombstones — o que é a propriedade de segurança de dados mais importante do sistema e está coberta por testes (`cloudSync`, `deltaSyncAndOffline`, `migrateState`).

As ressalvas são de **escala e de prova**, não de desenho básico:

1. O blob whole-state é um **indício de gargalo de escalabilidade** (payload inteiro por sync) — plausível e coerente com a arquitetura, mas seu impacto real depende de tamanhos de estado não medidos nesta auditoria (DATA-03, Indício/P2).
2. **Concorrência multi-dispositivo/sessões simultâneas** está provada no nível de desenho (merge) e de testes de lógica, **não contra produção** (DATA-04, Não validado/P2).
3. **PITR** tem rotas, log e criptografia implementados, mas **restore real não foi executado** aqui (DATA-05, parcial).
4. Estados **parcialmente salvos após falha intermediária** permanecem **Hipótese** (DATA-07): não há evidência de ocorrência nem de impossibilidade.

Positivo estrutural: migrações puras/versionadas (`curriculumSchemaVersion = 3`, `v0 → v3`, 13 aliases legados) toleram estado antigo sem perda silenciosa — exatamente o contrato que AGENTS G3/§11.13 exigem.

## 2. Inventário

| Componente | Caminho real verificado | Evidência (arquivo:linha / contagem local) | Papel |
|---|---|---|---|
| Schema Supabase | `supabase_schema.sql` | **29** `CREATE TABLE`, **29** `ENABLE ROW LEVEL SECURITY`, **71** `CREATE POLICY` (recontado localmente, bate com o pacote de evidência) | Fonte relacional; idempotente (`if not exists`/`drop … if exists`) |
| Tabelas (29) | `fb_school_state`, `profiles`, `classes`, `class_members`, `student_progress`, `custom_topics`, `submissions`, `certificates`, `assignments`, `exam_attempts`, `community_posts/replies`, `live_sessions`, `vocab_progress`, `error_telemetry`, `user_quotas`, `subscriptions`, `billing_events`, `schools`, `admin_audit_logs`, `school_notices`, `custom_assessments`, `assessment_attempts`, `certificate_verifications`, `lti_launches`, `school_invoices`, `web_push_subscriptions`, `oral_proctoring_audits`, `pitr_backup_logs` | Lista do pacote de evidência; contagem confere | Domínios escolar, progresso, billing, LTI, PITR, push |
| Exclusão LGPD | `delete_my_account_data()` em `supabase_schema.sql:641` (redefinida/atualizada em `:1286` e `:1449`) | 3 definições incrementais idempotentes | Apagamento do titular cobrindo seções novas |
| Merge não-destrutivo | `src/utils/cloudSync/stateMerge.ts` — `mergePlatformStates` exportado em `:378` | `reviewed>pending`, max `masteryByConcept`, checkpoint aprovado, tombstones (`deletedUserIds/ClassIds/TopicIds/AssignmentIds/CommunityPostIds/LiveSessionIds`) | Fusão cliente↔nuvem sem rebaixar estado |
| Migração curricular | `src/utils/curriculum/migrateState.ts:14` `CURRENT_CURRICULUM_SCHEMA_VERSION = 3`; `:21` `LEGACY_TOPIC_ID_ALIASES` | 13 entradas de alias (linhas 22–38); `curriculumSchemaVersion` normalizada em `:205–223` | Migração pura/versionada `v0→v3`; progresso migrado p/ ID canônico |
| Fila offline | `src/utils/offlineOutbox.ts` (+ `offlineUnitPack`) | Módulo presente; testes `deltaSyncAndOffline.test.ts` | Escritas offline enfileiradas com retry/dedupe |
| Cache de áudio (IndexedDB) | Camada de áudio do cliente (ver doc 10, AUD-12) | LRU particionado: 100 MB TTS / 50 MB Speaking | Retenção 60 dias só p/ áudio Speaking; transcrições/notas nunca apagadas |
| Idempotência | `lessonAttemptLog` + `dedupeKey` (cliente) | Caps/contratos em `migrateState.ts:15` (`MAX_LESSON_ATTEMPT_LOG = 200`) e testes de sync | Reprocesso não duplica XP/mastery/submission |
| PITR (Worker) | `cloudflare-worker/routes/pitrBackup.js` (rotas `:434/:440/:450/:456`); montagem em `worker.js:24`, guarda `/api/admin/pitr/` em `worker.js:586`; chaves em `lib/cryptoKeyring.js` | Endpoints `list/snapshot/verify/reencrypt` (admin, rate-limit 20) | Backup Point-in-Time com envelope `pitr-v1` + SHA-256 |
| Testes de dados | `src/utils/__tests__/cloudSync.test.ts`, `migrateState.test.ts`, `deltaSyncAndOffline.test.ts`, `rlsPolicies.test.ts`, `storage.test.ts`, `sparseStorage.test.ts` | Presentes | Prova de lógica — não é prova de produção |

### 2.1 Schema Supabase — significado por grupo de tabelas

- `fb_school_state` — blob `PlatformState` da escola (núcleo do modelo whole-state; ver DATA-03).
- `profiles`, `schools` — identidade do usuário e do tenant (multi-tenant escolar).
- `classes`, `class_members` — turmas e vínculos aluno/turma (tombstone `deletedClassIds`).
- `student_progress`, `vocab_progress` — progresso por aluno e por vocabulário (SRS).
- `custom_topics` — tópicos criados por professor (tombstone `deletedTopicIds`).
- `submissions`, `assignments` — tarefas e envios (invariante `reviewed > pending` no merge).
- `certificates`, `certificate_verifications` — emissão e verificação pública de certificados.
- `exam_attempts`, `custom_assessments`, `assessment_attempts` — tentativas de exame/avaliação.
- `community_posts`, `community_replies` — comunidade (tombstone `deletedCommunityPostIds`).
- `live_sessions` — sessões ao vivo (tombstone `deletedLiveSessionIds`).
- `error_telemetry` — telemetria de erros pedagógicos (sem segredos, G4).
- `user_quotas`, `subscriptions`, `billing_events`, `school_invoices` — cotas e billing B2B.
- `admin_audit_logs` — trilha de ações administrativas.
- `school_notices` — avisos da escola.
- `lti_launches` — lançamentos LTI (integração com AVAs externos).
- `web_push_subscriptions` — push no navegador/dispositivo.
- `oral_proctoring_audits` — auditoria de proctoring oral (Speaking).
- `pitr_backup_logs` — log de snapshots PITR do Worker (ver DATA-05).

### 2.2 Contrato do merge (`mergePlatformStates`, `stateMerge.ts:378`)

- Entrada: dois `PlatformState` (local e remoto); saída: estado fundido, nunca cópia cega de um lado.
- Submissões: `reviewed` prevalece sobre `pending` (avaliação do professor nunca é rebaixada).
- Mastery: vence o **maior** `masteryByConcept` por conceito (progresso não retrocede por sync).
- Checkpoints: aprovações preservadas (não é preciso refazer o que já foi aprovado).
- Tombstones respeitados: `deletedUserIds`, `deletedClassIds`, `deletedTopicIds`.
- Tombstones respeitados: `deletedAssignmentIds`, `deletedCommunityPostIds`, `deletedLiveSessionIds`.
- Idempotência: reaplicar o mesmo estado não altera o resultado (enviesado a `lessonAttemptLog`/`dedupeKey`).
- Conflitos seguem a regra não-destrutiva acima — nenhum teste pode aprovar perda (AGENTS G3).
- Cobertura: `cloudSync.test.ts`, `deltaSyncAndOffline.test.ts`, `checkpointFlow.test.ts` (efeitos no mastery).

### 2.3 Migrações e compatibilidade (`migrateState.ts`)

- `CURRENT_CURRICULUM_SCHEMA_VERSION = 3` (`:14`) — versão atual do estado curricular do usuário.
- `LEGACY_TOPIC_ID_ALIASES` (`:21–38`) — 13 pares legado→canônico de unidades consolidadas.
- Aliases EN (`:22–25`): rotas v4/v9 de A1 consolidadas sem perda de progresso do aluno.
- Aliases C8.3 não-EN (`:30–38`): fr/it/nl/zh/pt/af/ru — `0` dependentes de pré-requisito no lado legado.
- `resolveCanonicalTopicId` (`:41–43`) — resolução única usada na migração.
- Normalização de `curriculumSchemaVersion` (`:205–223`) — aceita ausente/parcial/`v0` e sobe para a versão vigente.
- `MAX_LESSON_ATTEMPT_LOG = 200` (`:15`) — teto do log de tentativas (retenção existente, não nova limpeza).
- Campos novos em contratos são opcionais/retrocompatíveis (§11.13); leitura + merge + export toleram `v0`/`null`.
- Testes: `migrateState.test.ts` carrega estado `v0` e confere preservação (gate §12 item 7).

### 2.4 Offline, cache e PITR — pontos de atenção operacional

- `offlineOutbox.ts` — fila de escritas pendentes; retry ao reconectar, sem bloquear a UI.
- `offlineUnitPack` — pacote da unidade para uso offline (conteúdo já carregado).
- IndexedDB áudio: LRU particionado 100 MB (TTS) / 50 MB (Speaking), retenção de 60 dias só p/ áudio.
- Erros de rede tratados como `offline`/`degraded` explícitos — nunca como sucesso (G4/G5).
- PITR rotas: `POST /api/admin/pitr/snapshot`, `GET /list`, `POST /verify`, `POST /reencrypt` (`pitrBackup.js:434–456`).
- Guarda das rotas PITR: rate-limit admin 20/min em `worker.js:586–590`.
- Envelope PITR: prefixo `pitr/`, objetos `pitr-<ts>.enc.json`, `schemaVersion: 'pitr-v1'` + SHA-256 (`pitrBackup.js:17,52,110,353`).
- Rotação de chaves: `lib/cryptoKeyring.js` gerencia `PITR_ENCRYPTION_KEY` + `..._PREVIOUS` (AES-GCM-256).
- Inventário público das rotas PITR consta em `worker.js:328` (`/api/health` → endpoints).

## 3. Achados

| ID | Achado | Evidência | Status | Sev. | Impacto | Recomendação |
|---|---|---|---|---|---|---|
| DATA-01 | RLS habilitado nas 29 tabelas + 71 policies + `delete_my_account_data()` presente | Recontagem local 29/29/71; função em `supabase_schema.sql:641/1286/1449` | Confirmado (positivo) | P1* | *Severidade indica criticidade do controle, não defeito. Isolamento por tenant/usuário e direito de exclusão LGPD sustentados no desenho | Manter `lint:rls` bloqueante; teste de negação (usuário A não lê B) já existente em `rlsPolicies.test.ts` não pode afrouxar |
| DATA-02 | Merge não-destrutivo com tombstones preserva `reviewed`, mastery máximo e checkpoints | `stateMerge.ts:378`; contrato de tombstones no pacote de evidência; testes `cloudSync`/`deltaSyncAndOffline` | Confirmado (positivo, nível de lógica) | P1* | Fusão concorrente não rebaixa submissão avaliada nem apaga progresso por deleção antiga | Qualquer refactor de sync exige teste de regressão com estado `v0` + tombstones cruzados antes/depois |
| DATA-03 | Blob whole-state em `fb_school_state`: payload integral por sincronização | Desenho whole-`PlatformState` (evidência) + tabela única de estado | Indício | P2 | Custo/latência crescem com o estado da escola; risco de payloads grandes e conflitos grosseiros em escolas grandes | Medir distribuição de tamanho de `PlatformState` em produção (agregado, sem PII); se a cauda for longa, evoluir p/ sync incremental por domínio mantendo merge como verdade |
| DATA-04 | Concorrência multi-dispositivo / sessões simultâneas não validada contra produção | Prova existente: desenho de merge + testes de lógica; pacote declara explicitamente não-validado em produção | Não validado | P2 | Dois dispositivos editando o mesmo estado podem gerar resolução apenas-desenhada; comportamento real (ordem, relógio, retries) desconhecido | Ensaio controlado com contas de teste: edições simultâneas em 2 clientes, verificação de ausência de perda/rebaixamento |
| DATA-05 | PITR implementado (rotas/log/cripto), restore real não exercitado | `pitrBackup.js:434–456`; `pitr_backup_logs`; `cryptoKeyring.js`; nenhum restore registrado na entrega | Confirmado parcial / restore Não validado | P2 | Backup sem restore testado é hipótese de recuperação, não garantia | Drill de restore em ambiente isolado (snapshot → verify → restore em destino descartável), com tempo de recuperação medido |
| DATA-06 | Offline com outbox + retry + dedupe explícitos | `offlineOutbox.ts`; `offlineUnitPack`; `dedupeKey`/`lessonAttemptLog` | Confirmado (positivo, desenho+lógica) | P3 | Falha de rede não bloqueia UI nem duplica efeitos ao reenviar | Manter honestidade de estado (`offline`/`degraded` ≠ `success`, G4/G5); testar kill-mid-sync em ensaio futuro |
| DATA-07 | Estados parcialmente salvos sob falha intermediária (sync interrompido no meio) | Nenhum incidente nem prova de atomicidade ponta-a-ponta localizada nesta inspeção | Hipótese | P2 | Se ocorrer, cliente e nuvem podem divergir até o próximo merge; merge mitiga perda, mas não garante atomicidade | Ensaio de interrupção (kill entre escrita local e ack) com conta de teste; documentar janela de divergência e convergência via merge |
| DATA-08 | Migrações aditivas/versionadas toleram `v0`/parcial sem perda silenciosa | `migrateState.ts:14,21–38,205–223`; testes `migrateState.test.ts` com estado `v0` | Confirmado (positivo) | P3 | Upgrades de schema curricular não apagam progresso antigo | Preservar: campo novo em contrato = opcional/retrocompatível (§11.13); migração irreversível exige autorização própria (G3) |
| DATA-09 | Retenção de áudio 60 dias restrita ao Speaking; transcrições/notas/rubricas preservadas | `audioRetention` + doc 10 AUD-12 (LRU 100 MB/50 MB) | Confirmado (positivo) | P3 | Limpeza não destrói evidência pedagógica escrita | Nenhuma remoção adicional sem estratégia+autorização (G5); teste `audioRetention.test.ts` como guarda |

## 4. Plano de evolução

| Fase | O quê / por quê | Resultado | Dependências | Risco | Aceite | Validação futura |
|---|---|---|---|---|---|---|
| D1 — Medir blob | Telemetria agregada (sem PII) de tamanho/frequência de sync por escola | Decisão DATA-03 baseada em cauda real, não em chute | Autorização p/ métrica em produção | Baixo | Relatório de distribuição (p50/p95/max) publicado internamente | Reexecução da medição pós-mudança |
| D2 — Ensaio concorrência | 2 clientes, edições simultâneas, tombstone cruzado, kill-mid-sync (contas de teste) | DATA-04/DATA-07 saem de Não validado/Hipótese | Ambiente isolado c/ contas teste | Médio | Zero perda/rebaixamento; convergência pós-merge demonstrada | Roteiro + logs sanitizados arquivados |
| D3 — Drill PITR | Snapshot→verify→restore em destino descartável | Recuperação provada, não presumida | Ambiente isolado; `PITR_ENCRYPTION_KEY` de teste | Médio | Restore íntegro (SHA confere) + tempo medido | Ata do drill com tempos e resultado |
| D4 — Sync incremental (condicional) | Somente se D1 mostrar cauda longa: sync por domínio preservando semântica de merge | Escala sem trocar a fonte de verdade | D1–D2; migração aditiva | Alto | Paridade de merge nos testes existentes + novos; rollback por flag | `cloudSync`/`deltaSyncAndOffline` verdes + ensaio D2 refeito |
| D5 — Guardas permanentes | Manter `lint:rls`, testes `v0` e negação RLS como bloqueantes | Regressão de dados vira CI vermelha | Nenhuma | Baixo | Nenhum merge com gate vermelho | CI `curriculum-audit` + `e2e-playwright` verdes |

## 5. Pendências de validação

- **Implementado:** schema/RLS/`delete_my_account_data`, merge, migrações, outbox, rotas PITR (inspeção direta com arquivo:linha).
- **Testado automaticamente (registrado):** suítes `cloudSync`, `migrateState`, `deltaSyncAndOffline`, `rlsPolicies` verdes na entrega v24.7.0; `lint:rls` no job `secret-scan`.
- **Testado manualmente:** não declarado nesta auditoria.
- **Validado em ambiente real:** **Não validado** — concorrência multi-dispositivo em produção (DATA-04), restore PITR ponta-a-ponta (DATA-05) e atomicidade sob interrupção (DATA-07, hipótese).
- **Não verificado:** impacto real do blob whole-state (DATA-03) até medição D1.
- **Bloqueado/pendente:** D1–D4 exigem autorizações próprias (produção, ambiente isolado, chaves de teste) — esta auditoria documental **não** as concede (AGENTS G3).

### 5.1 Detalhamento por pendência

- DATA-03 (blob): desbloqueio = medição agregada de tamanho de `PlatformState` (D1), sem PII e sem conteúdo de aluno.
- DATA-04 (concorrência): desbloqueio = ensaio com 2 clientes e contas de teste em ambiente isolado (D2).
- DATA-05 (PITR): desbloqueio = drill snapshot→verify→restore em destino descartável (D3), com chave de teste.
- DATA-07 (atomicidade): desbloqueio = ensaio de interrupção no meio do sync, observando convergência via merge (D2).
- DATA-01/DATA-02/DATA-08/DATA-09 (positivos): manutenção = gates existentes verdes + nenhum afrouxamento de teste.
- Nenhum restore, escrita ou migração foi executado nesta auditoria — apenas leitura de schema/código e contagens.
- Autorizações necessárias são específicas e separadas: métrica em produção ≠ ensaio ≠ drill PITR ≠ sync incremental.
- Rollback de qualquer fase futura: sync incremental atrás de flag; drill PITR é descartável por desenho; ensaio não toca produção.
- Re-auditoria recomendada após D1–D3, reaproveitando os mesmos comandos de contagem (29/29/71) como baseline.
- Critério de parada: se D1 mostrar cauda curta de payload, DATA-03 pode ser encerrado como aceito sem D4.

## 6. Referências cruzadas

- Plano curricular e migrações de estado: [`./06-PLANO-REESTRUTURACAO-CURRICULAR.md`](./06-PLANO-REESTRUTURACAO-CURRICULAR.md)
- UI/UX e limites de "NOT TESTED" em campo: [`./09-PLANO-MESTRE-REFORMULACAO-UI-UX.md`](./09-PLANO-MESTRE-REFORMULACAO-UI-UX.md)
- Áudio, cache IndexedDB e retenção: [`./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md`](./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md)
- Auditorias irmãs (documentos 11–22 desta série) e síntese final: [`./23-RELATORIO-MESTRE-SAUDE-PLATAFORMA.md`](./23-RELATORIO-MESTRE-SAUDE-PLATAFORMA.md)
- Complementos diretos: [`./14-AUDITORIA-QA-TESTES-CONFIABILIDADE.md`](./14-AUDITORIA-QA-TESTES-CONFIABILIDADE.md) · [`./16-AUDITORIA-IA-TUTOR-INTELIGENCIA.md`](./16-AUDITORIA-IA-TUTOR-INTELIGENCIA.md)
