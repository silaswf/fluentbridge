<!-- @file docs/12-AUDITORIA-SEGURANCA-PRIVACIDADE.md — Auditoria de segurança e privacidade do FluentBridge Academy (base v24.7.0): inventário, achados SEG-01..SEG-10, plano de evolução e pendências de validação. -->

# Auditoria de Segurança e Privacidade

> **Data:** 2026-12-16 · **Base:** v24.7.0 (commit `37d5174`, branch `main`)
> **Escopo:** superfície HTTP do Cloudflare Worker (`cloudflare-worker/worker.js` e `routes/`),
> CORS e modelos de IA (`lib/http.js`), autenticação/autorização (JWT/JWKS, `lib/auth.js`,
> `isMasterAdminEmail`), cotas e rate-limit (`lib/quotas.js`), schema/RLS do Supabase
> (`supabase_schema.sql`, `delete_my_account_data()`), uploads de mídia, logs/PII e segredos no CI.
> **Metodologia:** inspeção estática read-only do código-fonte na base indicada, leitura dos
> relatórios da entrega v24.7.0 (contagens de schema, padrão de `console.*`/`fetch(`/`localStorage`
> em `src/`) e evidência de CI (runs `49725711047` em `main` e `49725720966` na tag `v24.7.0`,
> incluindo o job `secret-scan`, ambos `completed/success`). Nenhum teste invasivo, payload
> malicioso ou escrita em produção foi executado.
> **Limitações:** sem pentest, sem acesso a produção, sem leitura de `.env`/segredos reais e sem
> inspeção de logs em runtime; ausência de evidência nunca é tratada como confirmação (§G7).

## 1. Resumo executivo

### 1.1 Situação geral

A postura de segurança declarada no código e no schema é consistente com o `AGENTS.md` §8:
**RLS habilitado nas 29 tabelas com 71 policies**, RPC `delete_my_account_data()` presente
(LGPD), verificação JWT/JWKS no Worker, rate-limit por minuto + cota diária em R2 refletidos
em `/api/admin/quotas` e no `AdminPanel`, e job `secret-scan` verde no CI da v24.7.0.

Os riscos residuais concentram-se em **configurações permissivas por conveniência** — CORS
`'*'` com `Authorization` permitido e uma lista de modelos fallback que inclui um identificador
provavelmente inexistente (`gemini-3.8-flash`) — e em **superfícies não validadas em produção**
(permissões backend vs. UI, uploads `/api/media/*`, logs do Worker). Nenhum vazamento de
segredo foi observado na inspeção estática; isso é **evidência de ausência no código auditado**,
não prova de ausência em produção.

### 1.2 Principais descobertas

- **SEG-01 (P2, Indício):** `Access-Control-Allow-Origin': '*'` combinado a
  `Access-Control-Allow-Headers` com `Authorization`
  (`cloudflare-worker/lib/http.js:7` e `:9`) permite que qualquer origem invoque a API com
  credenciais do usuário se um token vazar — defesa em profundidade fraca para uma API autenticada.
- **SEG-02 (P3, Indício):** `GEMINI_FALLBACK_MODELS = ['gemini-3.8-flash', 'gemini-2.5-flash']`
  (`http.js:14`); o primeiro identificador não corresponde a modelo público conhecido e pode
  mascarar falhas reais de provedor (erro classificado como fallback silencioso).
- **SEG-03 (P3, Indício):** `dangerouslySetInnerHTML` aparece apenas em geradores de QR
  auto-gerados — `src/components/admin/SchoolsManagementPanel.tsx:473`,
  `src/components/admin/SchoolCoordinatorPanel.tsx:767` e
  `src/components/CertificatesView.tsx:343` (`qrSvg`) — sem HTML de usuário observado;
  permanece a verificar o escape de nome/slug interpolado no SVG.
- **Pontos positivos confirmados:** RLS 29/29 tabelas e 71 policies; `delete_my_account_data()`
  presente; `secret-scan` verde; JWT/JWKS e helpers de quota/rate-limit presentes no Worker;
  cliente com `console.log` 0 ocorrências (excl. testes) e `console.warn` apenas 1.

### 1.3 Riscos

- **CORS permissivo + tokens Bearer:** qualquer site pode chamar `/api/*` a partir do navegador
  da vítima; a exfiltração ainda exige o token, mas o CORS amplo remove uma camada inteira.
- **Fallback de modelo opaco:** se `gemini-3.8-flash` não existir, toda chamada cai para o
  segundo modelo sem sinal — custo/latência invisíveis e possível erro classificado como sucesso (§G4).
- **Permissão só na UI é hipótese a refutar:** o gating por `isMasterAdminEmail`
  (`src/config/appConfig.ts:52`) é client-side; a aplicação real depende das verificações no
  Worker, **não validadas em produção** nesta auditoria.
- **Uploads e logs:** `/api/media/list`+`upload` e o logging do Worker não foram exercitados;
  upload sem validação de tipo/tamanho ou log com PII são riscos clássicos não verificados.

### 1.4 Pontos positivos (confirmados por inspeção/CI)

- **Schema defensivo:** 29 tabelas, RLS habilitado 29× e 71 policies em `supabase_schema.sql`;
  `delete_my_account_data()` presente (7 menções no arquivo, incluindo definição e grants).
- **CI com guarda de segredos:** job `secret-scan` `completed/success` nos runs
  `49725711047` e `49725720966`; nenhum segredo observado em `src/`/`public/` na inspeção.
- **Autenticação no Worker:** `lib/auth.js` lê o header `Authorization` (`auth.js:27`) e monta
  chamadas autenticadas (`auth.js:42`); há suporte a JWT/JWKS nas rotas (ex.: LTI).
- **Custos sob controle:** `lib/quotas.js` implementa rate-limit por minuto (bloqueios por rota
  em `:21-22`) e cota diária persistida em R2 (`quotas/<dia>/<rota>/<id>.json`, `:76`),
  refletida em `/api/admin/quotas`.
- **Cliente enxuto em logging:** em `src/` (excl. testes): `console.log` 0, `console.warn` 1 —
  superfície reduzida de vazamento acidental por log no cliente.

### 1.5 Áreas para investigação adicional

- Matriz de autorização por rota do Worker (quem pode chamar o quê, com qual papel/JWT).
- Validação completa de uploads em `/api/media/upload` (tipos MIME, tamanho, varredura, nomes).
- Revisão de logs/erros do Worker quanto a PII/segredos (headers, corpos, URLs com query).
- Escape rigoroso dos dados interpolados nos três geradores de QR (SEG-03).

## 2. Inventário

Superfícies avaliadas (caminhos reais) e sua função de segurança:

| Área | Artefato | Caminho | Observação |
|---|---|---|---|
| CORS/modelos | Headers HTTP + fallback Gemini | `cloudflare-worker/lib/http.js:6-14` | `CORS_HEADERS` com `'*'` (`:7`) e `Authorization` permitido (`:9`); modelos em `:14` |
| Autenticação | Leitura/validação de JWT | `cloudflare-worker/lib/auth.js:27,42` | Header `Authorization`; verificação de token/JWKS nas rotas |
| Cotas | Rate-limit + cota diária R2 | `cloudflare-worker/lib/quotas.js:21-22,76` | Bloqueio por rota/minuto; chave `quotas/<dia>/...` em R2 |
| Roteamento | Superfície HTTP total | `cloudflare-worker/worker.js` (671 linhas) | 27 arquivos `.js`, 8.136 linhas no Worker |
| Rotas sensíveis | Admin/PITR/OAuth | `routes/` (ex.: `/api/admin/quotas`, `/api/admin/pitr/*`, `/api/admin/oauth/reencrypt`) | Exigem papel admin no backend (a validar, SEG-08) |
| Rotas sensíveis | Billing/webhook | `/api/billing/plans|checkout|webhook` | Tabelas `subscriptions`/`billing_events` existem; `billingEnabled=false` por padrão (`src/utils/subscriptionEngine.ts:51`) |
| Rotas sensíveis | Mídia (Range/upload) | `/api/media/list`, `/api/media/upload`, `routes/media.js` | Upload **Não validado** (SEG-09); Range 206 preservado (§3) |
| Rotas sensíveis | Google Meet/LTI | `routes/googleMeet.js` (1.477 linhas), `/api/lti/*` | OAuth, JWKS e grade-passback — superfície ampla |
| Banco | Schema + RLS + LGPD | `supabase_schema.sql` | 1.473 linhas; 29 tabelas; RLS 29×; 71 policies; `delete_my_account_data()` |
| Cliente | Gating admin (UI) | `src/config/appConfig.ts:52` (`isMasterAdminEmail`) | Usado em `App.tsx:375`, `AdminPanel.tsx:152` etc. — defesa em profundidade depende do backend |
| Cliente | HTML injection | `SchoolsManagementPanel.tsx:473`, `SchoolCoordinatorPanel.tsx:767`, `CertificatesView.tsx:343` | Apenas QR SVG auto-gerado observado |
| Cliente | Padrões de risco | `src/` (excl. testes) | `localStorage` 80, `fetch(` 27, `dangerouslySetInnerHTML` 3, `console.log` 0 |
| CI | Guarda de segredos | GitHub Actions `secret-scan` | Verde nos runs `49725711047`/`49725720966` |

Tabelas do schema (29): `fb_school_state`, `profiles`, `classes`, `class_members`,
`student_progress`, `custom_topics`, `submissions`, `certificates`, `assignments`,
`exam_attempts`, `community_posts`, `community_replies`, `live_sessions`, `vocab_progress`,
`error_telemetry`, `user_quotas`, `subscriptions`, `billing_events`, `schools`,
`admin_audit_logs`, `school_notices`, `custom_assessments`, `assessment_attempts`,
`certificate_verifications`, `lti_launches`, `school_invoices`, `web_push_subscriptions`,
`oral_proctoring_audits`, `pitr_backup_logs`.

## 3. Achados

| ID | Achado | Evidência (caminho:linha ou relatório) | Status | Sev. | Impacto | Recomendação |
|---|---|---|---|---|---|---|
| SEG-01 | CORS `'*'` com `Authorization` permitido em todas as respostas JSON do Worker | `cloudflare-worker/lib/http.js:7` (`Allow-Origin '*'`) e `:9` (`Allow-Headers` com `Authorization`); `CORS_HEADERS` propagado por `jsonResponse` (`:21`) | Indício | P2 | Remove a proteção de origem do navegador; com um token vazado, qualquer site pode consumir a API como a vítima | Allowlist de origens por ambiente (app + preview), credencial apenas onde necessário; testar origens rejeitadas |
| SEG-02 | `GEMINI_FALLBACK_MODELS` inclui `'gemini-3.8-flash'`, possivelmente inexistente | `cloudflare-worker/lib/http.js:14` | Indício | P3 | Falha permanente mascarada como fallback; latência/custo invisíveis; viola honestidade de erro §G4 | Validar a lista contra o catálogo do provedor, remover modelo inválido e emitir telemetria de fallback com `errorClass` |
| SEG-03 | `dangerouslySetInnerHTML` restrito a QR SVG auto-gerado; escape de nome/slug não verificado | `SchoolsManagementPanel.tsx:473`; `SchoolCoordinatorPanel.tsx:767`; `CertificatesView.tsx:343` (`qrSvg`) | Indício | P3 | Se nome de escola/aluno for interpolado sem escape no SVG, um nome malicioso vira XSS armazenado no painel admin | Auditar os 3 geradores, aplicar escape XML/HTML aos dados, e considerar renderizar via `<img src="data:image/svg+xml">` com dados escapados |
| SEG-04 | RLS habilitado em 29/29 tabelas, 71 policies, `delete_my_account_data()` presente | `supabase_schema.sql` (29× `enable row level security`; 71× `create policy`; RPC LGPD presente) | Confirmado (positivo) | P4 | Base de isolamento por usuário/escola e direito de eliminação (LGPD Art. 18) cobertos no schema | Manter `lint:rls` como gate; nunca enfraquecer policy para “fazer passar” (§8) |
| SEG-05 | Job `secret-scan` verde; nenhum segredo observado em `src/`/`public/` | CI runs `49725711047`/`49725720966` (`completed/success`); inspeção estática v24.7.0 | Confirmado | P4 | Evidência de higiene de segredos no estado atual — não prova runtime/produção | Manter o job bloqueante (§12.2); estender a varredura a artefatos de build |
| SEG-06 | JWT/JWKS e quotas/rate-limit presentes no Worker | `cloudflare-worker/lib/auth.js:27,42`; `lib/quotas.js:21-22,76`; `/api/admin/quotas` | Confirmado (inspeção) | P4 | Autenticação e teto de custo existem como mecanismos; eficácia por rota não exercitada | Inventário por rota de “authn/authz/quota” e testes negativos (sem token, token expirado, papel errado) |
| SEG-07 | `delete_my_account_data()` atende ao direito de eliminação LGPD no schema | `supabase_schema.sql` (RPC presente; 29 tabelas cobertas pela enumeração do schema) | Confirmado (schema) | P4 | Cobertura declarativa do expurgo; execução em produção **não validada** | Teste em ambiente de staging com usuário sintético cobrindo as 29 tabelas (com atenção a `student_id` vs `user_id`) |
| SEG-08 | Permissões reais (backend) vs. gating de UI não validadas em produção | Cliente: `isMasterAdminEmail` em `src/config/appConfig.ts:52` (uso em `App.tsx:375`); backend: rotas admin/PITR no Worker | Não validado | P2 | Se alguma rota admin confiar apenas no cliente, qualquer aluno autenticado pode invocar `/api/admin/*` | Matriz rota×papel com testes negativos no Worker; regra: UI esconde, backend nega (§8, sem `user_metadata` privilegiado) |
| SEG-09 | Uploads `/api/media/upload` não validados (tipo, tamanho, nome, listagem pública?) | Rotas `/api/media/list` e `/api/media/upload` em `cloudflare-worker/routes/media.js` (inventário de rotas da entrega) | Não validado | P2 | Upload arbitrário pode virar vetor de malware, conteúdo ilícito ou consumo de cota (§G6) | Validar MIME real, tamanho máximo, nomes gerados no servidor, e autorizar leitura por dono/papel; testes negativos obrigatórios |
| SEG-10 | Logs/PII: cliente quase sem `console.*`; Worker não auditado em runtime | `src/` excl. testes: `console.log` 0, `console.warn` 1; Worker: nenhuma leitura de logs de produção nesta auditoria | Indício | P3 | Risco residual de PII/segredo em logs do Worker (headers, URLs, corpos) classificado como erro pedagógico (§G4/§8) | Redaction centralizada (`Authorization`, `token`, `key`, `secret`, `password`, `cookie`) e revisão amostrada de logs sanitizados |

Notas de honestidade (§G7): SEG-01/02/03 são **Indícios** fortes de código (as linhas existem),
mas o impacto explorável depende de contexto de deploy (SEG-01) e de catálogo do provedor
(SEG-02) — não foram explorados. SEG-08/09 são **Não validados**: nenhuma requisição de teste
foi enviada. SEG-04/05/06/07 confirmam a **existência** dos mecanismos no código/schema/CI, não
sua eficácia em produção.

## 4. Plano de evolução

Recomendações apenas — **nada foi implementado** por esta auditoria. Mudanças de auth, RLS,
CORS e segredos exigem autorização específica (§G-autonomia, itens 2/4/6) e testes de negação.

### Fase 1 — CORS por allowlist (SEG-01)

- **O que:** substituir `'*'` por allowlist de origens do app (produção, preview, Electron/Capacitor)
  em `CORS_HEADERS`, mantendo `Authorization` apenas onde a rota exige autenticação.
- **Porquê:** restaurar a camada de defesa do navegador sem quebrar clientes legítimos.
- **Resultado esperado:** requisições cross-origin de origens não listadas são negadas pelo navegador.
- **Dependências:** inventário de origens reais (web/PWA/Electron/Android); teste de regressão E2E.
- **Risco:** quebrar cliente legítimo não inventariado — mitigar com rollout em modo log-only antes.
- **Critério de aceitação:** origens legítimas funcionam (suíte E2E verde); origem estranha recebe resposta sem `Allow-Origin` válido.
- **Validação futura:** teste automatizado de CORS contra o Worker em staging + revisão de logs.

### Fase 2 — Higiene de modelos e erros honestos (SEG-02, SEG-10)

- **O que:** reconciliar `GEMINI_FALLBACK_MODELS` com o catálogo vigente do provedor; classificar
  `not configured`/`unavailable`/`quota` explicitamente e redigir logs do Worker.
- **Porquê:** eliminar falha mascarada e vazamento potencial por log (§G4).
- **Resultado esperado:** fallback observável com `errorClass`; zero PII/segredo em logs amostrados.
- **Dependências:** acesso ao catálogo do provedor; revisão de `lib/quotas.js` (429/`Retry-After`).
- **Risco:** remover modelo em uso real por catálogo desatualizado — validar com chamadas controladas.
- **Critério de aceitação:** lista de modelos válida; relatório de redação de logs sem achados críticos.
- **Validação futura:** smoke controlado das rotas de IA em staging com telemetria sanitizada.

### Fase 3 — Escape dos QRs e inventário de autorização (SEG-03, SEG-08)

- **O que:** auditar/escapar dados interpolados nos 3 geradores de QR; produzir matriz rota×papel
  do Worker com testes negativos (sem token, aluno em rota admin, professor em rota master).
- **Porquê:** fechar o único vetor de HTML injection do cliente e provar que o backend nega (§8).
- **Resultado esperado:** nomes com `<script>`/aspas renderizam inertes; rotas admin negam papel errado.
- **Dependências:** ambiente de staging com contas de cada papel (sintéticas).
- **Risco:** falso positivo ao “corrigir” o que já está escapado — auditar antes de alterar.
- **Critério de aceitação:** testes negativos verdes; amostras de QR com payload benigno registrado.
- **Validação futura:** revisão humana de segurança + `lint:rls` e secret-scan verdes.

### Fase 4 — Validação de uploads e expurgo LGPD ponta a ponta (SEG-09, SEG-07)

- **O que:** validar MIME/tamanho/nomes em `/api/media/upload`, autorização de leitura por
  dono/papel; exercitar `delete_my_account_data()` em staging cobrindo as 29 tabelas.
- **Porquê:** uploads são a maior superfície nova; LGPD exige evidência de execução, não só de schema.
- **Resultado esperado:** upload inválido rejeitado com erro explícito; expurgo total comprovado.
- **Dependências:** bucket de staging; usuário sintético com dados em todas as tabelas.
- **Risco:** rejeitar formato legítimo — calibrar a lista de tipos com os fluxos atuais (áudio/vídeo/imagem).
- **Critério de aceitação:** testes negativos de upload verdes; relatório de expurgo com contagens por tabela.
- **Validação futura:** auditoria de logs pós-teste confirmando ausência de PII (SEG-10).

## 5. Pendências de validação

- **PV-SEG-1 (de SEG-01):** confirmar em staging o comportamento CORS por origem e por rota
  (incl. preflight `OPTIONS`) — **Não validado**.
- **PV-SEG-2 (de SEG-02):** confirmar no provedor quais identificadores de modelo são válidos
  e o comportamento real da cadeia de fallback — **Não validado**.
- **PV-SEG-3 (de SEG-03):** revisar manualmente os três geradores de QR quanto ao escape de
  nome/slug e ao contexto de inserção — **Não validado** (inspeção limitada à presença do padrão).
- **PV-SEG-4 (de SEG-08):** matriz rota×papel executada no Worker com contas reais de cada
  papel em staging — **Não validado em produção**.
- **PV-SEG-5 (de SEG-09):** testes negativos de upload (tipo, tamanho, extensão, nome) e de
  leitura sem autorização — **Não validado**.
- **PV-SEG-6 (de SEG-07/SEG-10):** execução de `delete_my_account_data()` em staging e revisão
  amostrada de logs do Worker quanto a PII/segredos — **Não validado**.

## 6. Referências cruzadas

- Arquitetura: [11 – Arquitetura e Engenharia](./11-AUDITORIA-ARQUITETURA-ENGENHARIA.md)
- Performance: [13 – Performance e Otimização](./13-AUDITORIA-PERFORMANCE-OTIMIZACAO.md)
- Currículo e pedagogia: [06 – Plano de Reestruturação Curricular](./06-PLANO-REESTRUTURACAO-CURRICULAR.md)
- UI/UX e acessibilidade: [09 – Plano Mestre UI/UX](./09-PLANO-MESTRE-REFORMULACAO-UI-UX.md)
- Áudio/TTS/vozes: [10 – Auditoria Mestre de Áudio](./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md)
- Auditorias irmãs 14–22: documentos numerados `14` a `22` desta série (a publicar pela auditoria-mestre).
- Relatório mestre: [23 – Relatório Mestre de Saúde da Plataforma](./23-RELATORIO-MESTRE-SAUDE-PLATAFORMA.md)
