<!-- @file docs/05-PLANO-INTEGRACAO-PROFFINANCE.md — Plano arquitetural minucioso por fases para integração bidirecional FluentBridge ↔ Prof Finance (Fase 18 / Eixo I #90–#94). -->

# Plano Minucioso de Integração — FluentBridge ↔ Prof Finance (`Fase 18` · `#90–#94`)

> **Status:** `Planejado / Especificação Detalhada (Aguardando autorização para implementar)`  
> **Escopo:** Documento de engenharia detalhado (campos, schemas, fuso horário, sincronização bidirecional de links/agendas, resumo financeiro e fases de execução). **Nenhuma alteração de código foi realizada ainda.**

---

## 1. Visão Estratégica & Separação de Domínios

| Plataforma | Papel no Ecossistema | Stack Atual Observada | Banco & Autenticação |
| :--- | :--- | :--- | :--- |
| **Prof Finance** (`C:\Users\PC Pessoal\Documents\GitHub\proffinance`) | **ERP Administrativo, Financeiro & CRM:** contratos, mensalidades, fluxo de caixa, despesas, conciliação bancária, inadimplência/aging, rematrícula, rescisão, CRM de leads/nivelamento e churn radar. | Vite + Tailwind CSS + JS modular + PWA + Cloudflare Worker (`cloudflare-worker.js`, `worker/routes/*`) + R2 (`proffinancefiles`) + KV (`LOGS_KV`). | **Firebase** (Firebase Auth + Firestore: `ProFinance_Data`, `PortalAlunos_Data`, `TeacherAccess`, `Leads_Nivelamento`, `Leads_Agenda`, `AuditEvents`). |
| **FluentBridge** (`C:\Users\PC Pessoal\.gemini\antigravity\scratch\fluentbridge`) | **Plataforma Pedagógica & Portal do Aluno:** trilhas em 17 idiomas, SRS SM-2, Speech/IPA/Shadowing, Tutor IA 4.0, Aulas ao Vivo 3.0 (Google Calendar/Meet + Sala Fixa), certificados verificáveis, boletim/progresso, mural e ligas. | React 19 + TypeScript + Vite + Tailwind CSS + Capacitor Android + Electron Windows + Cloudflare Worker (`cloudflare-worker/`) + R2. | **Supabase** (Postgres + RLS + Supabase Auth). |

### Decisão sobre Apps Nativos (`.exe` e `.apk`) para o Prof Finance
| Público-alvo | Recomendação | Justificativa Técnica |
| :--- | :--- | :--- |
| **Aluno** | **Não precisa de `.exe`/`.apk` do Prof Finance** | O aluno passa a usar exclusivamente o **FluentBridge** (que já possui Web/PWA, `.apk` Android e `.exe` Windows). O `aluno.html` do Prof Finance fica apenas como fallback financeiro/contrato no navegador. |
| **Professor / Gestor (Windows `.exe`)** | **Recomendado (Opcional, Pós-Fase 18.2)** | Para uso administrativo intenso (caixa, conciliação, contratos, CRM), um wrapper Electron `.exe` oferece janela dedicada, atalho na área de trabalho e notificações nativas sem depender de abas do navegador. |
| **Professor / Gestor (Android `.apk`)** | **Não prioritário (PWA já atende)** | O Prof Finance já possui `manifest.webmanifest` e `sw.js` (PWA instalável no Android em tela cheia). Só justifica gerar `.apk` Capacitor se houver necessidade de distribuição em loja ou recursos nativos exclusivos (ex.: widget financeiro). |

### Premissas Arquiteturais Inegociáveis
1. **Comunicação estritamente Worker-to-Worker:** Nenhum dos dois frontends nem nenhum banco acessa o outro banco diretamente. Toda troca ocorre entre os dois Cloudflare Workers via HTTPS assinado com `HMAC-SHA256` + `timestamp` + `nonce` anti-replay.
2. **`billingEnabled: false` preservado no FluentBridge:** O FluentBridge continua 100% gratuito e sem gateway de pagamento. Ele apenas **espelha** um resumo administrativo/status de assento enviado pelo Prof Finance para escolas opt-in.
3. **Estratégia *Strangler Fig*:** Transição gradual com *feature flags* por escola, permitindo rollback instantâneo sem perda de dados.

---

## 2. Mapeamento Minucioso de Dados (De / Para entre Sistemas)

### 2.1. Identidade, Escola & Vínculo (`Profile` / `School`)
| Dado | Origem no Prof Finance (Firestore) | Destino / Novo Campo no FluentBridge (`UserProfile` + Supabase) | Regra de Sincronização |
| :--- | :--- | :--- | :--- |
| **E-mail** | `email` (normalizado `trim().toLowerCase()`) | `profiles.email` | Chave primária de correlação entre sistemas |
| **ID Externo do Aluno** | `doc.id` em `PortalAlunos_Data` | `externalStudentId` (`ecosystem_links.external_student_id`) | Gravado no primeiro sync/SSO |
| **ID da Escola / Professor** | `schoolId` / `teacherId` / `ownerEmail` em `TeacherAccess` | `schoolId` + `externalSchoolId` | Isolamento multi-tenant obrigatório |
| **Papel (RBAC)** | `student` / `teacher` / `coordinator` / `admin` | `role` (`student` \| `teacher` \| `coordinator` \| `master_admin`) | FluentBridge nunca permite escalonamento acima do RBAC da escola |
| **Nome & Idioma-alvo** | `name`, `courseLanguage` / `level` | `name`, `targetLanguage`, `cefrLevel` | Atualiza somente se `updatedAt` externo for mais novo |
| **Status do Assento** | Calculado pelo motor financeiro (`active`, `grace`, `paused`) | `seatStatus` (`'active' \| 'grace' \| 'paused'`) | Atualizado via webhook apenas para escolas opt-in |

---

### 2.2. Agenda Semanal, Reposições & Fuso Horário do Aparelho
Hoje, no Prof Finance (`js/aluno-portal-schedule.js` e `js/aluno-portal-rescheduling.js`), a agenda do aluno é composta por:
- `data.schedule[]`: `{ day: "Segunda-feira", startTime: "19:00", endTime: "20:00" }`
- `data.timezone`: fuso de referência (ex.: `"America/Bahia"`)
- `data.frequencyLimit`: limite mensal de remarcações
- `data.attendanceHistory[]`: registros com `status` (`rescheduled-student`, `rescheduled`, `excused`, `expired`), `rescheduledDate`, `rescheduledStartTime`, `rescheduledEndTime`, `rescheduleConfirmation` (`confirmed` | `declined` | `pending`) e `originalDate`.

No FluentBridge (`src/types/learning.ts`), `RecurringClassSlot` hoje só possui `{ id, dayOfWeek, startTime, durationMin, languageCode?, note? }` e **ainda não guarda o fuso de origem nem a cota de remarcação**.

#### Novos campos planejados no FluentBridge (`RecurringClassSlot`, `LiveSessionRecord` e `UserProfile`):
| Campo Novo no FluentBridge | Tipo | Origem / Finalidade |
| :--- | :--- | :--- |
| `RecurringClassSlot.sourceTimezone` | `string` (IANA, ex. `"America/Bahia"`) | Fuso em que o professor/escola cadastrou o horário fixo. **Essencial** para converter corretamente para o fuso do aparelho do aluno. |
| `RecurringClassSlot.endTime` | `string` (`"HH:mm"`) | Espelha `endTime` do Prof Finance (além de calcular `durationMin`). |
| `RecurringClassSlot.externalSlotId` | `string` | Identificador estável para upsert/remoção idempotente sem duplicar horários. |
| `LiveSessionRecord.rescheduleConfirmation` | `'pending' \| 'confirmed' \| 'declined'` | Espelha o fluxo de confirmação/recusa de remarcação do `aluno.html`. |
| `LiveSessionRecord.makeupForDate` | `string` (`YYYY-MM-DD`) | Equivalente a `originalDate` / `makeupDate` ("Compensa a aula original de DD/MM/AAAA"). |
| `UserProfile.rescheduleQuota` | `{ monthlyLimit: number; usedThisMonth: number; monthKey: string }` | Espelha `frequencyLimit` e contagem mensal de remarcações do Prof Finance. |
| `UserProfile.displayTimezone` | `string` (auto-detectado) | `Intl.DateTimeFormat().resolvedOptions().timeZone` do aparelho/computador atual do aluno (ou override manual nas configurações). |

#### Regra de Conversão de Fuso Horário no FluentBridge (Idêntica + Aprimorada sobre `aluno.html`):
1. O horário recorrente é armazenado com `sourceTimezone` (ex.: `Segunda-feira 21:00` em `America/Sao_Paulo`).
2. Na renderização da tela do aluno no FluentBridge (`LiveClassroomView.tsx` / `StudentAreaView.tsx`), o motor calcula a próxima ocorrência real no `sourceTimezone` e converte para o **fuso horário local do aparelho/computador do aluno** (`Intl.DateTimeFormat().resolvedOptions().timeZone`).
3. **Tratamento de virada de dia:** Se o aluno estiver em Londres (`Europe/London`, +3h ou +4h) ou Tóquio (`Asia/Tokyo`, +12h), o algoritmo ajusta automaticamente **horário e dia da semana exibidos** (ex.: aula de Segunda 21:00 BRT aparece como Terça 00:00 em Londres / Terça 09:00 em Tóquio), exibindo um badge discreto com o fuso detectado (ex.: `Horário local: Asia/Tokyo`).

---

### 2.3. Sincronização Bidirecional do Link da Sala (`meetLink` ↔ `fixedClassroom`)
Hoje o Prof Finance armazena `data.meetLink` no documento do aluno (`PortalAlunos_Data`), enquanto o FluentBridge armazena `fixedClassroom` (`provider: 'jitsi' | 'google_meet' | 'ms_teams'`, `meetingUrl`, `roomSlug`, `calendarSeriesUrl`) e `liveSessions[].meetingUrl` + `calendarEventUrl` (com integração nativa à API do Google Calendar/Meet em `src/utils/googleMeetClient.ts` e `cloudflare-worker/routes/googleMeet.js`).

#### Novos campos de controle de sincronização:
- No FluentBridge (`FixedLiveClassroomConfig`): adicionar `syncOrigin?: 'fluentbridge' | 'proffinance'` e `externalUpdatedAt?: string`.
- No Prof Finance (`PortalAlunos_Data`): adicionar `meetProvider?: 'google_meet' | 'jitsi' | 'ms_teams'`, `calendarEventUrl?: string`, `meetLinkUpdatedAt?: string`, `meetLinkOrigin?: 'fluentbridge' | 'proffinance'`.

#### Os 3 Fluxos Possíveis (com regra anti-loop):
1. **Fluxo A — Aluno já tem `meetLink` no Prof Finance:**
   - Ao sincronizar o aluno (`Prof Finance → FluentBridge`), o FluentBridge lê `meetLink`.
   - Se `fixedClassroom.meetingUrl` estiver vazio (ou se `meetLinkUpdatedAt` do Prof Finance for mais recente), o FluentBridge preenche `fixedClassroom.meetingUrl = meetLink`, detecta o `provider` automaticamente pela URL (`meet.google.com` → `google_meet`, `teams.microsoft.com` → `ms_teams`, caso contrário `jitsi`) e marca `syncOrigin = 'proffinance'`.
2. **Fluxo B — Aluno novo ou sem link no Prof Finance (Geração via Google Calendar no FluentBridge):**
   - O professor cria/agenda a sala do aluno no FluentBridge usando a integração Google Calendar já existente (`googleMeetClient.ts` / `LiveSessionSchedulerForm.tsx`).
   - O FluentBridge gera o link oficial do Google Meet (`meetingUrl`) e o evento (`calendarEventUrl`).
   - Se `meetLink` do aluno ainda estiver vazio no Prof Finance (ou se a origem do update for ação explícita do professor no FluentBridge), o Worker do FluentBridge dispara **`POST /api/ecosystem/v1/meet-link-sync`** para o Worker do Prof Finance.
   - O Worker do Prof Finance grava `meetLink`, `meetProvider: 'google_meet'`, `calendarEventUrl` e `meetLinkOrigin: 'fluentbridge'` em `PortalAlunos_Data`.
   - **Resultado:** tanto o FluentBridge quanto o `aluno.html` e o painel do professor no Prof Finance passam a mostrar exatamente o mesmo link do Google Meet!
3. **Fluxo C — Link criado ou editado manualmente no Prof Finance:**
   - O Worker do Prof Finance dispara `POST /api/ecosystem/v1/fixed-classroom` para o FluentBridge com `syncOrigin: 'proffinance'` e `updatedAt`.
   - **Regra Anti-Loop:** Quando um sistema recebe um evento com `syncOrigin` igual ao outro sistema, ele salva localmente **sem** disparar webhook de volta.

---

### 2.4. Dados Financeiros & Contratos (Prof Finance → FluentBridge)
O FluentBridge **não processa pagamentos** (`billingEnabled: false`), mas pode exibir ao aluno/coordenador um **cartão resumido somente leitura** vindo do Prof Finance, para que o aluno não precise ficar alternando de sistema só para saber se a mensalidade está em dia.

#### Novo objeto opcional no FluentBridge (`UserProfile.ecosystemFinanceSummary` + tabela/coluna no Supabase):
| Campo | Tipo | Origem no Prof Finance | Visibilidade / Regra |
| :--- | :--- | :--- | :--- |
| `seatStatus` | `'active' \| 'grace' \| 'paused'` | Régua de cobrança (`aging-report.js` / cron) | Controla acesso pedagógico apenas se `ecosystem_opt_in = true` |
| `planName` | `string` (ex.: `"VIP 2x/semana"`) | Contrato ativo em `ProFinance_Data` | Exibido no Perfil/Área do Aluno |
| `paymentStatus` | `'paid' \| 'pending' \| 'overdue' \| 'exempt'` | Parcela do mês corrente | Exibido como badge informativo |
| `nextDueDate` | `string` (`YYYY-MM-DD`) | Próximo vencimento em aberto | Exibido como lembrete amigável |
| `contractStatus` | `'signed' \| 'pending' \| 'expired'` | `student-portal-contracts.js` | Aviso se houver contrato pendente de assinatura |
| `financePortalUrl` | `string` (deep-link para `aluno.html` / recibos) | URL gerada pelo Prof Finance | Botão *"Ver faturas, recibos e contrato no Prof Finance"* |
| `lastSyncedAt` | `string` (ISO-8601) | Timestamp do último sync | Auditoria e frescor do dado |

> **Privacidade:** Valores monetários exatos (`R$`), histórico bancário, CPF e dados fiscais permanecem **exclusivos do Prof Finance** e **não** precisam ser replicados no Supabase do FluentBridge.

---

## 3. Plano Detalhado de Execução por Fases

### Fase 18.0 — Pré-requisitos, Segredos, Schema & Contratos JSON
*Objetivo: preparar infraestrutura nos dois repositórios sem alterar o comportamento em produção.*

1. **Segredos e Variáveis de Ambiente:**
   - Adicionar `ECOSYSTEM_HMAC_SECRET` (chave 256-bit aleatória) nos secrets dos dois Cloudflare Workers (`fluentbridge` e `proffinance`).
   - Adicionar `PROFFINANCE_WORKER_URL` no FluentBridge e `FLUENTBRIDGE_WORKER_URL` no Prof Finance.
   - Criar *feature flags* por escola: `ecosystem_opt_in` (default `false`) no FluentBridge e `ECOSYSTEM_INTEGRATION_ENABLED` (default `"0"`) no Prof Finance.
2. **Extensão do Banco no FluentBridge (`supabase_schema.sql` — Seção 17 futura):**
   - Criar tabela `ecosystem_links` com `id`, `school_id`, `user_id`, `external_source` (`'proffinance'`), `external_student_id`, `external_email`, `seat_status`, `finance_summary_jsonb`, `last_synced_at`, `created_at`, `updated_at` + políticas RLS restritas ao próprio usuário, professor/coordenador da `school_id` e `master_admin`.
   - Garantir colunas/suporte em `live_sessions` / `profiles` para `source_timezone`, `reschedule_quota`, `reschedule_confirmation`, `makeup_for_date`, `sync_origin`.
3. **Extensão de Tipos no FluentBridge (`src/types/learning.ts`):**
   - Atualizar `RecurringClassSlot`, `FixedLiveClassroomConfig`, `LiveSessionRecord` e `UserProfile` conforme Seção 2.
4. **Endpoints de Healthcheck Assinado:**
   - `GET /api/ecosystem/v1/health` nos dois Workers validando assinatura HMAC.

---

### Fase 18.1 — Ponte de Identidade & SSO Federado (`#90` · `P0`)
*Objetivo: autenticação única sem senha duplicada entre Prof Finance e FluentBridge.*

1. **No Prof Finance:**
   - Criar `worker/routes/ecosystem.js` com `POST /api/v1/ecosystem/sso-token` (exige sessão autenticada válida do professor, coordenador ou aluno no Prof Finance).
   - Gera token assinado com `HMAC-SHA256`: `{ sub, email, name, schoolId, externalStudentId, role, iat, exp (now+90s), nonce }`.
   - Em `aluno.html` e no dashboard do professor (`index.html`), renderizar botão **"Abrir no FluentBridge"** (quando a flag estiver ativa) que solicita o token e abre `https://fluentbridge.pages.dev/?sso=<token>&view=live` (ou `/aula-fixa`).
2. **No FluentBridge:**
   - Criar `cloudflare-worker/routes/ecosystemBridge.js` (`POST /api/ecosystem/v1/sso/exchange`) + `src/utils/ecosystemSsoBridge.ts`.
   - Validar assinatura HMAC, expiração (`exp`) e `nonce` único (armazenado em KV/cache com TTL de 120s para bloquear replay).
   - Localizar ou provisionar o vínculo em `ecosystem_links` por `email` normalizado + `schoolId`, respeitando o teto de RBAC da escola, e autenticar em `src/hooks/useAuthSession.ts`.
3. **Testes da Fase 18.1:**
   - Token válido → `200` + sessão criada com papel correto.
   - Token expirado / assinatura adulterada / `nonce` repetido → `401 Unauthorized`.
   - Tentativa de `role: 'master_admin'` vindo de token externo → bloqueada pelo RBAC local.

---

### Fase 18.2 — Sincronização Bidirecional de Agenda, Fuso Horário & Link da Sala (`#91` · `P0`)
*Objetivo: espelhar fielmente a agenda do `aluno.html` no FluentBridge com conversão automática de fuso horário e sincronização bidirecional de `meetLink`.*

1. **Sync Prof Finance → FluentBridge:**
   - Criar `POST /api/ecosystem/v1/students`, `POST /api/ecosystem/v1/schedules` e `POST /api/ecosystem/v1/fixed-classroom` em `cloudflare-worker/routes/ecosystemBridge.js`.
   - No Prof Finance, disparar sync assíncrono sempre que:
     - Um aluno for criado/editado em `PortalAlunos_Data` ou convertido de `Leads_Nivelamento` / `Leads_Agenda`.
     - A agenda semanal (`schedule`) ou `timezone` do aluno for alterada.
     - Uma remarcação/reposição (`attendanceHistory` com `rescheduledDate`) for criada, confirmada ou recusada.
     - Um `meetLink` for inserido/editado no Prof Finance.
2. **Motor de Fuso Horário no FluentBridge (`src/utils/recurringScheduleEngine.ts`):**
   - Atualizar `materializeUpcomingSessions()` e os cards da agenda do aluno para converter horários de `sourceTimezone` → fuso local do aparelho/computador (`Intl.DateTimeFormat().resolvedOptions().timeZone`), tratando mudança de dia (ex.: BRT → UTC/JST) e exibindo o fuso detectado.
   - Exibir reposições confirmadas e o contador de cota mensal de remarcações (`rescheduleQuota`), mantendo paridade total com `aluno-portal-schedule.js`.
3. **Sync FluentBridge → Prof Finance (Geração de Link Google Meet para Novos Alunos):**
   - Criar `POST /api/ecosystem/v1/meet-link-sync` em `proffinance/worker/routes/ecosystem.js`.
   - Quando o professor criar uma sala/aula recorrente no FluentBridge (`LiveSessionSchedulerForm.tsx` + `googleMeetClient.ts`) e o aluno vinculado ao Prof Finance ainda não tiver `meetLink` (ou o professor optar por atualizar a sala fixa), o Worker do FluentBridge envia `{ schoolId, studentEmail, externalStudentId, meetingUrl, provider: 'google_meet', calendarEventUrl, updatedAt, syncOrigin: 'fluentbridge' }`.
   - O Worker do Prof Finance grava em `PortalAlunos_Data` sem reenviar de volta (regra anti-loop).
4. **Testes da Fase 18.2:**
   - Idempotência (mesmo payload 2x não duplica slots nem sessões).
   - Conversão de fuso horário com e sem virada de dia (ex.: `America/Bahia` → `Europe/London`, `Asia/Tokyo`, `America/Los_Angeles`).
   - Geração de Google Meet no FluentBridge refletida em `PortalAlunos_Data.meetLink`.
   - `0` regressão na suíte CRDT offline (`stateMerge.ts`).

---

### Fase 18.3 — Webhook Financeiro-Pedagógico & Resumo Administrativo (`#93` · `P1`)
*Objetivo: refletir status de matrícula/pagamento e `seatStatus` no FluentBridge sem acoplar cobrança.*

1. **No FluentBridge:**
   - Criar `POST /api/ecosystem/v1/financial-webhook` em `cloudflare-worker/routes/ecosystemBridge.js`.
   - Recebe `{ eventId, schoolId, studentEmail, externalStudentId, seatStatus, financeSummary, occurredAt }`.
   - Verifica `eventId` para idempotência, exige assinatura HMAC válida e verifica `ecosystem_opt_in === true` na escola.
   - Atualiza `ecosystem_links.seat_status` e `finance_summary_jsonb`, gravando auditoria em `admin_audit_logs`.
   - Na UI do aluno (FluentBridge): exibe badge discreto do plano/próximo vencimento/contrato com botão **"Abrir Financeiro / Recibos"** (abrindo o Prof Finance). Se `seatStatus === 'paused'`, exibe bloqueio amigável das aulas com link direto para regularização no Prof Finance (preservando todo o progresso salvo).
2. **No Prof Finance:**
   - Conectar o disparo desse webhook ao registro de pagamento, inadimplência (`aging-report.js` / cron diário) e assinatura de contrato.
3. **Testes da Fase 18.3:**
   - Escola com `ecosystem_opt_in = false` ignora alteração de bloqueio e mantém acesso gratuito padrão.
   - Replay de `eventId` ignorado com `200` idempotente.
   - Assinatura inválida rejeitada (`401`).

---

### Fase 18.4 — Descomissionamento Gradual no Prof Finance & Cockpit Unificado (`#92` e `#94` · `P1/P2`)
*Objetivo: concluir a migração da experiência pedagógica para o FluentBridge e entregar visão unificada ao professor/coordenador.*

1. **18.4.A — Redirecionamento Suave em `aluno.html` (Prof Finance):**
   - `aluno.html` mantém nativamente apenas **faturas, recibos, contratos e link da próxima aula**.
   - As seções pedagógicas (`flashcards`, `speech lab`, `tutor IA`, `proficiência/CEFR`, `jogos`, `certificados`) passam a exibir um card moderno com botão SSO direto para a respectiva área no **FluentBridge** (`/?view=live`, `/aula-fixa`, `fixed-classroom-hub`).
2. **18.4.B — Cockpit Unificado no FluentBridge (`EcosystemCockpitTab.tsx`):**
   - Criar `src/components/teacher/EcosystemCockpitTab.tsx` (integrado a `TeacherStudio.tsx` e `SchoolCoordinatorPanel.tsx`, `< 500` LOC).
   - Exibe status da conexão Prof Finance ↔ FluentBridge, alunos vinculados, `seatStatus`, divergências de `meetLink`/agenda (se houver) e atalho direto para abrir o aluno no Prof Finance.
3. **18.4.C — Remoção Final do Legado Pedagógico no Prof Finance:**
   - Após período de validação em produção com usuários reais (ex.: 15–30 dias sem incidentes), arquivar/remover os scripts pedagógicos duplicados do Prof Finance (`aluno-portal-flashcards.js`, `aluno-portal-speech.js`, `aluno-portal-tutor.js`, `aluno-portal-proficiency.js`, `pedagogical-games.js`, `speed-word-challenge.js`, `live-class-cockpit.js`, `student-certificate.js`, `student-report-card.js`).

---

## 4. Checklist de Segurança, Riscos & Rollback

| Risco | Mitigação Planejada |
| :--- | :--- |
| **Divergência de fuso horário entre professor e aluno** | Sempre trafegar `sourceTimezone` explícito + ISO-8601 UTC em ocorrências materializadas; nunca assumir que o aparelho do aluno está no mesmo fuso do professor. |
| **Loop infinito na sincronização de `meetLink`** | Campo `syncOrigin` + `updatedAt` obrigatório; receptor nunca reenvia evento recebido para a origem. |
| **Token SSO interceptado ou reutilizado** | Validade curta (`90s`), assinatura `HMAC-SHA256` server-side e `nonce` de uso único descartado após a primeira troca. |
| **Bloqueio indevido em escola que usa só o FluentBridge gratuito** | `billingEnabled: false` e `ecosystem_opt_in: false` como padrão absoluto no banco e no Worker. |
| **Necessidade de reverter em produção** | Desligar `ECOSYSTEM_INTEGRATION_ENABLED` no Prof Finance ou `ecosystem_opt_in` no FluentBridge restaura imediatamente a operação independente de ambos os sistemas (até a etapa 18.4.C). |
