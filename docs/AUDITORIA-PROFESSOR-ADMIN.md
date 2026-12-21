<!-- @file docs/AUDITORIA-PROFESSOR-ADMIN.md — Auditoria independente read-only de Estúdio do Professor e Administração do FluentBridge Academy (v25.0.0 / Worker v22.8.0 / commit b4dc659). -->

# Auditoria I — Professor e Administração

## 1. Data e Identificação
- **Data da auditoria:** `2026-12-20`
- **Documento:** `docs/AUDITORIA-PROFESSOR-ADMIN.md`
- **Área:** Gestão Escolar, Turmas, Correções, Relatórios, Configurações e Permissões (Auditoria I)
- **Modo de execução:** Read-only (nenhuma alteração funcional ou de dados)

## 2. Branch, Commit e Versão Examinados
- **Branch:** `main`
- **Commit:** `b4dc65923f1c0280fbaecceaf9ea40f322a3ecbe`
- **Versão do App:** `v25.0.0` (`package.json`)
- **Versão do Cloudflare Worker:** `v22.8.0` (`cloudflare-worker/`)

## 3. Escopo
`TeacherStudio.tsx`, `AdminPanel.tsx`, `src/components/admin/*`, `src/components/teacher/*`, `LiveClassroomView.tsx`, `SchoolNoticeBoard.tsx`, `TeacherLinkModal.tsx`, `StudentAssessmentModal.tsx`, `useTeacherHandlers.ts`, `useAdminHandlers.ts`, e rotas Worker `adminAuth.js`, `adminQuotas.js`, `pitrBackup.js`, `billing.js` e `googleMeet.js`.

## 4. Metodologia
Inspeção estática ponta a ponta dos fluxos de correção docente, criação de turmas, emissão de certificados, gestão de usuários/escolas, segurança administrativa e consistência de estado/RBAC.

## 5. Resumo Executivo
A plataforma reúne um conjunto muito rico de recursos B2B/docentes (correção split-pane, Heatmap CEFR, provas customizadas, Sala ao Vivo 3.0, rotação AES-256-GCM e reset de senha via nuvem). **Contudo, falhas graves de segurança, RBAC e integridade operacional comprometem o uso institucional:**
- **`PROF-NEW-01` (P0):** Botão "Gerar Snapshot PITR" exibe selo verde criptografado sobre um **stub vazio** (`170 bytes`, zero dados reais).
- **`PROF-NEW-02` (P0):** `/api/billing/webhook` ignora validação HMAC se `stripe-signature` for omitido (`fail-open`).
- **`PROF-NEW-03` (P1):** Criação de turma e emissão de certificado têm **`languageCode: 'en'` hardcoded**, quebrando 16 de 17 idiomas.
- **`PROF-NEW-04` (P1):** Professores comuns conseguem excluir turmas e mover alunos de colegas, enquanto Coordenadores ficam bloqueados na auditoria de envios da própria escola e `useAdminHandlers` não grava `auditLogs`.
- **`PROF-NEW-05` (P1):** Rascunhos de correção contaminam o próximo aluno ao trocar filtro/concluir item na fila.
- **`PROF-NEW-06` (P1):** Reset demo e importação JSON rodam sem `ConfirmDialog` e backup JSON exporta `geminiApiKey` e hashes de senha em texto plano.

**Contagem de achados desta área:** `2` P0 · `4` P1 · `4` P2 · `1` P3 (`11` achados `CONFIRMADO`).

## 6. Inventário
- **Papéis:** Professor (`role === 'teacher'`), Coordenador Escolar (`isSchoolAdmin`), Admin Mestre (`isMasterAdmin`).
- **Telas:** `TeacherStudio` (`6` abas), `AdminPanel` (`4` abas), `SchoolCoordinatorPanel`, `LiveClassroomView`.
- **Rotas Admin Worker:** `adminAuth.js`, `adminQuotas.js`, `pitrBackup.js`, `billing.js`, `googleMeet.js`.

## 7. Resultados e 8. Evidências

### `PROF-NEW-01` — Snapshot PITR criptografa stub vazio exibindo selo verde enganoso no Admin
- **Área:** Administração / Continuidade de Negócio
- **Evidência / Arquivo e linha:** `cloudflare-worker/routes/pitrBackup.js:111-124`, `src/components/admin/SecurityCompliancePanel.tsx:96-99`.
- **Resultado observado:** O botão "Gerar Snapshot PITR" envia `{ retentionDays: 30 }` sem payload; o Worker cifra `{ checkpoint: 'scheduled-or-manual' }` e a UI exibe *"Integridade AES-256-GCM + SHA-256 verificada"*.
- **Impacto:** Falsa segurança operacional; zero registros do banco estão protegidos nesse snapshot.
- **Severidade:** **P0** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Exportar tabelas reais do Supabase ou rotular honestamente como heartbeat de chave de criptografia.
- **Critério de aceitação futuro:** Snapshot contém registros reais com contagem por tabela (ou rótulo explícito de heartbeat).

### `PROF-NEW-02` — Fail-open na verificação de assinatura em `/api/billing/webhook`
- **Área:** Administração / Segurança Financeira
- **Evidência / Arquivo e linha:** `cloudflare-worker/routes/billing.js:40, 121-155`.
- **Resultado observado:** Sem header `stripe-signature`, a rota ignora HMAC, retorna `HTTP 200` e grava evento arbitrário no R2; não valida assinatura MercadoPago nem janela de replay `parts.t`; comparação `===` não constante.
- **Impacto:** Injeção pública de eventos falsos de billing no R2 (e risco crítico se `BILLING_ENABLED=true`).
- **Severidade:** **P0** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Falhar fechado (`401`/`503`) sem assinatura válida, usar comparação tempo-constante e janela ≤300s.
- **Critério de aceitação futuro:** POST sem assinatura ou adulterado retorna `401` com `0` gravações no R2.

### `PROF-NEW-03` — `languageCode: 'en'` hardcoded na criação de turmas e emissão de certificados
- **Área:** Fluxo Docente Multi-Idioma
- **Evidência / Arquivo e linha:** `src/hooks/useTeacherHandlers.ts:126, 154-160`, `src/components/teacher/ClassesManagementTab.tsx`.
- **Resultado observado:** Turmas novas nascem sempre como `'en'`; certificados são emitidos sempre como `'en'` usando `state.teacherName` global e checando duplicata apenas por `level` (impedindo mesmo nível em 2º idioma).
- **Impacto:** Quebra fluxos docentes de 16 dos 17 idiomas.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Adicionar seletor de idioma em "Nova Turma", emitir com `target.activeLanguage ?? activeLanguage` + `getTeacherDisplayName` e deduplicar por `(languageCode, level)`.
- **Critério de aceitação futuro:** Turma criada em `es` persiste `'es'`; aluno com `en A1` pode receber `ja A1`.

### `PROF-NEW-04` — RBAC quebrado em `ClassesManagementTab`/`TeacherStudio` e zero `auditLogs` em `useAdminHandlers`
- **Área:** Autorização / Auditoria Interna
- **Evidência / Arquivo e linha:** `src/components/teacher/ClassesManagementTab.tsx:275-290, 303-395, 464-476, 582-666, 705-717`; `src/components/TeacherStudio.tsx:218-233`; `src/hooks/useAdminHandlers.ts:103-147`.
- **Resultado observado:** Qualquer professor pode excluir turmas de colegas, mover alunos alheios, emitir certificados e exportar toda a escola; inversamente, Coordenadores não veem submissões de outros professores da própria escola; mutações admin não checam papel do chamador nem gravam `auditLogs`.
- **Impacto:** Escalação horizontal entre turmas, perda de governança do Coordenador e falta de trilha de auditoria.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Aplicar guardas de propriedade (`teacherId === currentUser.id` / `isCoordinator` no `mySchoolId` / `isMaster`) na UI e nos hooks; registrar `auditLogs` em toda mutação privilegiada.
- **Critério de aceitação futuro:** Professor comum bloqueado em recursos de colegas; Coordenador audita a própria escola; mutações geram `auditLogs`.

### `PROF-NEW-05` — Contaminação de rascunho na fila de correção do `TeacherStudio`
- **Área:** Integridade de Avaliação Docente
- **Evidência / Arquivo e linha:** `src/components/TeacherStudio.tsx:235-250, 276`; `src/components/teacher/SubmissionsGradingTab.tsx:99-101`.
- **Resultado observado:** `feedbackDraft`, `correctedDraft`, `badgeDraft` e `rubricDraft` só atualizam no clique manual em `handleSelectSubmission`. Quando o filtro muda ou o envio corrigido sai da fila "Abertas", o rascunho do aluno anterior permanece carregado.
- **Impacto:** Risco real de enviar correção/feedback do Aluno A para o Aluno B.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Sincronizar drafts via `useEffect` por `selectedSub?.id` ou usar `key={activeSub?.id}` no editor.
- **Critério de aceitação futuro:** Troca de filtro ou conclusão de correção sempre recarrega exatamente o rascunho do envio ativo.

### `PROF-NEW-06` — `onResetDemo`/`onImportState` sem `ConfirmDialog` e export JSON vazando segredos
- **Área:** Segurança Operacional / Prevenção de Perda
- **Evidência / Arquivo e linha:** `src/components/teacher/SchoolSettingsTab.tsx:180-208, 619-626`; `src/hooks/useTeacherHandlers.ts:624-636`.
- **Resultado observado:** Clique único apaga estado local ou sobrescreve por import; `handleExportJson` exporta `geminiApiKey` e hashes `users[*].password` em texto plano.
- **Impacto:** Perda acidental de dados e vazamento de chaves de API/hashes em downloads locais.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Exigir `ConfirmDialog` (com confirmação digitada para reset) e remover `geminiApiKey`/`password` do export JSON.
- **Critério de aceitação futuro:** Zero reset/import direto em 1 clique; arquivo exportado sem chaves nem hashes.

### `PROF-NEW-07` — `SecurityCompliancePanel` exibe sempre `'JWT Opcional'`, texto fixo `'26 tabelas · 65 políticas'` e dispara 3× `/api/admin/quotas`
- **Área:** Telemetria Admin / Performance
- **Evidência / Arquivo e linha:** `src/components/admin/SecurityCompliancePanel.tsx:53, 167, 235, 246`; `AdminPanel.tsx:218`; `WorkerAuditPanel.tsx:108`; `cloudflare-worker/routes/adminQuotas.js:239`.
- **Resultado observado:** Painel checa campo inexistente `supabaseJwtSecret` em vez de `strictJwtMode`; 3 fetches idênticos simultâneos multiplicam varreduras no R2.
- **Severidade:** **P2** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Ler `strictJwtMode`, elevar fetch único para `AdminPanel` e consolidar cards duplicados.
- **Critério de aceitação futuro:** Modo estrito exibe `'JWT Estrito OK'` e aba Security dispara ≤1 requisição `/api/admin/quotas`.

### `PROF-NEW-08` — CSV Formula Injection em exports de `AdminUsersTab` e `SchoolCoordinatorPanel`
- **Área:** Segurança de Exportação
- **Evidência / Arquivo e linha:** `src/components/admin/AdminUsersTab.tsx:177-189`, `src/components/admin/SchoolCoordinatorPanel.tsx:194-213`.
- **Resultado observado:** Células iniciando com `=`, `+`, `-`, `@`, `\t`, `\r` não recebem prefixo `'`.
- **Severidade:** **P2** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Centralizar serialização usando `escapeCsvCell()` já adotado em outros relatórios.
- **Critério de aceitação futuro:** Teste unitário confirma `=SUM(A1)` exportado como `"'=SUM(A1)"`.

### `PROF-NEW-09` — Truncamento de R2 em `250` objetos, tenant único fixo em quotas e teto de `1.000` usuários no reset direto
- **Área:** Escalabilidade Admin
- **Evidência / Arquivo e linha:** `cloudflare-worker/routes/adminQuotas.js:24, 79, 184-196`; `cloudflare-worker/routes/adminAuth.js:76-103`.
- **Resultado observado:** `findSupabaseUserByEmail` para na página 10 (`1.000` usuários), causando falha no usuário #1.001+.
- **Severidade:** **P2** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Usar `listAllR2Objects` com alerta de truncamento, projeções por `schoolId` e busca paginada/filtrada no Supabase Auth.
- **Critério de aceitação futuro:** Auditoria R2 >250 objetos e busca de usuário >1.000 funcionam sem truncamento silencioso.

### `PROF-NEW-10` — Redundância, formulários com `useState` obsoleto e filtro de idioma nas aulas ao vivo
- **Área:** UX Docente / Admin
- **Evidência / Arquivo e linha:** `ClassesManagementTab.tsx:478-497, 582-728`, `SchoolSettingsTab.tsx:79-99`, `SchoolCoordinatorPanel.tsx:139-151`, `LiveClassroomView.tsx:167-176`.
- **Resultado observado:** Gestão de usuários/configurações duplicada em 3 telas sem sincronizar `useState` quando `activeSchool` muda; dois botões de boletim lado a lado; professor multilíngue não vê aulas de outros idiomas.
- **Severidade:** **P2** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Sincronizar forms com dirty-guard, unificar botões de boletim, permitir criar turmas no painel do Coordenador e adicionar filtro "Todos os meus idiomas" no `LiveClassroomView`.
- **Critério de aceitação futuro:** Edição de escola reflete em todas as telas; professor vê todas as suas aulas agendadas.

### `PROF-NEW-11` — Chamadas Google OAuth/Calendar sem `AbortController` timeout em `googleMeet.js`
- **Área:** Resiliência
- **Evidência / Arquivo e linha:** `cloudflare-worker/routes/googleMeet.js:154-179`.
- **Severidade:** **P3** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Usar `fetchWithTimeout(..., 8000)` retornando `504`/`502` estruturado.
- **Critério de aceitação futuro:** Timeout simulado encerra em ≤8s com `external_unavailable`.

## 9. Resumo por Severidade
- **P0 (2):** `PROF-NEW-01`, `PROF-NEW-02`. · **P1 (4):** `PROF-NEW-03`..`06`. · **P2 (4):** `PROF-NEW-07`..`10`. · **P3 (1):** `PROF-NEW-11`.

## 10. Pontos Positivos
Split-pane eficiente no `TeacherStudio`, Heatmap CEFR, Live Classroom 3.0 com recorrência/ICS/WhatsApp, keyring AES-256-GCM e reset de senha na nuvem protegido contra auto-reset de Master Admin.

## 11. Riscos
Correção atribuída ao aluno errado (`PROF-NEW-05`), exclusão acidental de turmas ou dados (`PROF-NEW-04`, `PROF-NEW-06`) e falsa sensação de backup/JWT (`PROF-NEW-01`, `PROF-NEW-07`).

## 12. Recomendações Prioritárias
Fechar `PROF-NEW-01`/`02` na Onda 0; corrigir `languageCode`, RBAC, rascunhos da fila e `ConfirmDialog`/export JSON (`PROF-NEW-03`..`06`) na Onda 1.

## 13. Critérios de Aceitação
Detalhados em `PROF-NEW-01`..`PROF-NEW-11`.

## 14. Pendências
Estudo de usabilidade com `5–8` professores reais (`PROF-01`/`PROF-02` em `docs/03`).

## 15. Limitações (Honestidade `§G7`)
Nenhum teste real com professores/coordenadores ou chamada de produção ao Google Meet/Supabase Admin foi executado nesta auditoria read-only.


---

## Atualização Pós-Remediação — Ondas 0 e 1 (2026-12-20 / 2026-12-21)

### Rastreabilidade (§10)

| ID | Estado anterior | Causa-raiz | Alteração | Arquivos | Testes | Evidência | Risco residual | Estado final |
|---|---|---|---|---|---|---|---|---|
| `PROF-NEW-01` | CONFIRMADO (P0) | Painel/endpoint PITR prometia backup real operando stub | Substituído por exportação lógica paginada PostgREST fail-closed (`supabase_logical_export`) e rótulo honesto `Backup Lógico (R2 AES-256-GCM)` | `cloudflare-worker/routes/pitrBackup.js`, `src/components/admin/SecurityCompliancePanel.tsx` | `onda0SecurityWorker.test.ts` | Vitest verde | Deploy do Worker e restore drill em staging pendentes | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` |
| `PROF-NEW-02` | CONFIRMADO (P0) | `/api/billing/webhook` sem validação HMAC fail-closed nem idempotência | Fail-closed (`503`/`401`/`400`/`500`) com timing-safe HMAC e idempotência R2 `onlyIf` | `cloudflare-worker/routes/billing.js` | `onda0SecurityWorker.test.ts` | Vitest verde | Deploy do Worker e validação com provedor real pendentes | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` |
| `PROF-NEW-03` | CONFIRMADO (P1) | `languageCode: 'en'` hardcoded em turmas e certificados | `useTeacherHandlers.ts` usa `payload.languageCode ?? activeLanguage` para turmas e `languageCode ?? target.activeLanguage ?? activeLanguage` com dedupe `(languageCode, level)` para certificados; adicionado seletor de idioma no formulário "Nova Turma" e badge de idioma no card da turma | `src/hooks/useTeacherHandlers.ts`, `src/components/TeacherStudio.tsx`, `src/components/teacher/ClassesManagementTab.tsx` | `onda1TeacherAndData.test.ts` | Vitest verde + `tsc --noEmit` 0 erros | Nenhum bloqueio local | `RESOLVIDO E VALIDADO` |
| `PROF-NEW-04` | CONFIRMADO (P1) | RBAC incompleto em exclusão de turma, visão de coordenador e `auditLogs` | Guarda RBAC no hook (`handleDeleteClass`) e na UI (`ClassesManagementTab.tsx`); visão completa de submissões da escola para coordenador em `TeacherStudio.tsx`; `auditLogs` registrados em `useAdminHandlers.ts` | `src/hooks/useTeacherHandlers.ts`, `src/components/teacher/ClassesManagementTab.tsx`, `src/components/TeacherStudio.tsx`, `src/hooks/useAdminHandlers.ts` | `onda1TeacherAndData.test.ts` | Vitest verde | Nenhum bloqueio local | `RESOLVIDO E VALIDADO` |
| `PROF-NEW-05` | CONFIRMADO (P1) | Rascunho de correção vazava entre submissões selecionadas | `useEffect` resincroniza `feedbackDraft`, `correctedDraft`, `badgeDraft` e `rubricDraft` ao trocar `selectedSub?.id` | `src/components/TeacherStudio.tsx` | `onda1TeacherAndData.test.ts` | Vitest verde | Nenhum bloqueio local | `RESOLVIDO E VALIDADO` |
| `PROF-NEW-06` | CONFIRMADO (P1) | Exportação JSON incluía segredos e ações destrutivas sem `ConfirmDialog` | Sanitização do JSON exportado (remove `supabaseAnonKey`, `geminiApiKey`, `schools[].geminiApiKey`, `users[].password`, `teacherAccessCode`) e `ConfirmDialog` em `onResetDemo` e `onImportState` | `src/components/teacher/SchoolSettingsTab.tsx` | `onda1TeacherAndData.test.ts` | Vitest verde | Nenhum bloqueio local | `RESOLVIDO E VALIDADO` |
