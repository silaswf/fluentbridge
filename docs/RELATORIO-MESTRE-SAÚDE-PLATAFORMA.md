<!-- @file docs/RELATORIO-MESTRE-SAÚDE-PLATAFORMA.md — Relatório mestre consolidado da auditoria global integral read-only (15 áreas) do FluentBridge Academy (v25.0.0 / Worker v22.8.0 / commit b4dc659). -->

# Relatório Mestre — Saúde Global da Plataforma (`FluentBridge Academy`)

> **Atualização `2026-12-21` (`v26.0.0` / Worker `v23.0.0`):** após a vistoria read-only abaixo (`b4dc659`), as **Ondas 0, 1, 2 e a parte técnica da Onda 3** foram implementadas, validadas (`788/788` Vitest, `74/74` Playwright, `SW precache 13/1,12 MiB`, `0` avisos Rollup) e publicadas em **Stage** (`6/6 PASS` em `scripts/staging-smoke-suite.mjs`). Consulte o relatório consolidado mais recente em **[AUDITORIA-INDEPENDENTE-POS-ONDAS-0-A-3.md](./AUDITORIA-INDEPENDENTE-POS-ONDAS-0-A-3.md)**. O diagnóstico histórico de `2026-12-20` é preservado abaixo como linha de base.

> **Execução 100% Read-Only (linha de base `2026-12-20`):** nenhum arquivo de código-fonte, teste, schema SQL, workflow, configuração, dependência ou dado de produção foi alterado nesta vistoria. Apenas documentação de auditoria em `docs/` foi criada/atualizada.

---

## 1. Identificação do Estado Examinado
- **Data da auditoria:** `2026-12-20`
- **Branch:** `main`
- **Commit:** `b4dc65923f1c0280fbaecceaf9ea40f322a3ecbe`
- **Versão do App:** `v25.0.0` (`package.json`)
- **Versão do Cloudflare Worker:** `v22.8.0` (`cloudflare-worker/`)
- **Inventário verificado:**
  - `660` arquivos `.ts/.tsx` não-teste em `src/`, `31` arquivos em `cloudflare-worker/`, `2` em `electron/`.
  - `121` arquivos Vitest (`743/743` testes passando em `105,20s`), `20` specs Playwright E2E, `1` workflow CI (`.github/workflows/build-android-apk.yml`).
  - `299` chunks em `dist/` (`34,07 MiB` total, `0` >`500 kB`, maior `ext_nl` `439,94 kB`), precache PWA `98` arquivos (`3,73 MB`), preload inicial `dist/index.html` **`5,21 MB` (`35` assets)**.
  - `17` idiomas configurados · `2.537` unidades base · `33.955` cards · `17.740` palavras únicas · `1.529` passagens `extensive_reading` (`6.120` questões) · `935` questões Placement CAT · `100` simulados (`1.200` questões) · `65` sotaques regionais.
  - `29` tabelas RLS (`70` policies reportadas pelo `lint:rls`, com blind spot documentado em `SEG-NEW-06`).

---

## 2. Matriz de Saúde Consolidada (15 Áreas)
> *Cobertura da auditoria ≠ qualidade da área. Nenhuma nota ou percentual arbitrário foi inventado.*

| # | Área | Cobertura / Método | Saúde Real | P0 | P1 | P2 | P3 | Principais Achados | Relatório |
|---|---|---|---|---:|---:|---:|---:|---|---|
| **A** | Arquitetura & Engenharia | Estática + Tarjan SCC + LOC | Atenção (dívida estrutural) | 0 | 3 | 6 | 1 | `ARQ-NEW-01` PITR stub, `02` 0 Context, `03` dual sync | [AUDITORIA-ARQUITETURA.md](./AUDITORIA-ARQUITETURA.md) |
| **B** | Segurança & Privacidade | Estática SQL/Worker/Client + `npm audit` | **Crítica** | **6*** | 6 | 5 | 0 | `SEG-NEW-01` R2 aberto, `02` `fb_school_state` anon, `03` escalação RLS, `04` takeover Google, `05` wipe áudios | [AUDITORIA-SEGURANCA.md](./AUDITORIA-SEGURANCA.md) |
| **C** | Performance & Otimização | `dist/` + `audit:bundle` + estática | **Crítica (boot)** | **1** | 4 | 4 | 1 | `PERF-NEW-01` `5,21 MB` preload, `02` barrels 17 langs, `04` 9.800 gets R2 | [AUDITORIA-PERFORMANCE.md](./AUDITORIA-PERFORMANCE.md) |
| **D** | QA, Testes & Confiabilidade | Live (`tsc`/`lint`/`vitest`/`audit:bundle`) + estática | Atenção (CI bypassed) | **1** | 3 | 4 | 0 | `QA-NEW-01` CI sem gates no release, `03` cobertura inflada, `04` asserts fracos | [AUDITORIA-QA-CONFIABILIDADE.md](./AUDITORIA-QA-CONFIABILIDADE.md) |
| **E** | Dados, Persistência & Sync | Estática merge/storage/SQL/PITR | **Crítica** | **3** | 5 | 2 | 0 | `DATA-NEW-01` perda de 5 coleções, `02` overwrite global, `03` PITR stub | [AUDITORIA-DADOS-SINCRONIZACAO.md](./AUDITORIA-DADOS-SINCRONIZACAO.md) |
| **F** | Inteligência Artificial & Tutor | Estática prompts/rubricas/Worker | Atenção | 0 | 3 | 4 | 1 | `IA-NEW-01` proxy Gemini aberto, `02` memória descartada, `03` metas/XP | [AUDITORIA-IA-TUTOR.md](./AUDITORIA-IA-TUTOR.md) |
| **G** | I18n & L10n (17 Idiomas) | Estática + matriz 17×9 | Atenção (`he`/UI) | 0 | 2 | 4 | 3 | `I18N-NEW-01` RTL invertido/`he` quebrado, `02` só 74 chaves UI | [AUDITORIA-I18N-L10N.md](./AUDITORIA-I18N-L10N.md) |
| **H** | Aprendizagem Adaptativa | Estática leitura×escrita de sinais | Atenção (loops abertos) | 0 | 4 | 2 | 1 | `ADP-NEW-07` Catch-22 certificado, `02` bypass `strict`, `03` 500+ SRS | [AUDITORIA-APRENDIZAGEM-ADAPTATIVA.md](./AUDITORIA-APRENDIZAGEM-ADAPTATIVA.md) |
| **I** | Professor & Administração | Estática UI/hooks/Worker admin | **Crítica** | **2** | 4 | 4 | 1 | `PROF-NEW-01` PITR stub, `02` webhook fail-open, `03` `'en'` fixo, `05` draft | [AUDITORIA-PROFESSOR-ADMIN.md](./AUDITORIA-PROFESSOR-ADMIN.md) |
| **J** | Engajamento & Retenção | Estática + Playwright fluxo inicial | Atenção (fricção Dia-0) | 0 | 2 | 2 | 0 | `ENG-NEW-01` barreira web/onboarding, `02` 6 CTAs, `03` KPIs fictícios | [AUDITORIA-ENGAJAMENTO-RETENCAO.md](./AUDITORIA-ENGAJAMENTO-RETENCAO.md) |
| **K** | Infraestrutura & Custos | Estática IaC/Worker/CI/`.bat` | **Crítica** | **3** | 4 | 2 | 1 | `INF-NEW-01` senha keystore em `.bat`, `02` PITR stub, `03` billing/Gemini | [AUDITORIA-INFRAESTRUTURA-CUSTOS.md](./AUDITORIA-INFRAESTRUTURA-CUSTOS.md) |
| **L** | Acessibilidade (WCAG 2.2 AA) | Estática + Playwright bounding boxes | **Crítica (Auth)** | **1** | 5 | 3 | 1 | `A11Y-NEW-01` 26 inputs sem label, `02` 0 `lang`, `04` 6 overlays, `05` `Enter` | [AUDITORIA-ACESSIBILIDADE.md](./AUDITORIA-ACESSIBILIDADE.md) |
| **M** | **Currículo & Pedagogia** | Profunda + script `ext_*.ts` + benchmark | **Reprovado p/ C1 real (alta prioridade)** | 0 | **10** | 0 | 0 | `CUR-NEW-01` 77,7% opt 0, `02` Q2–Q4 travadas, `04` `writing_free` 3p, `07` léxico A2 | [06-PLANO-REESTRUTURACAO-CURRICULAR.md](./06-PLANO-REESTRUTURACAO-CURRICULAR.md) |
| **N** | UI/UX & Experiência | Playwright headless `1440×900` & `390×844` | Boa em partes; densidade alta | 0 | 2 | 5 | 0 | `UI-NEW-03` alvos `<24px`, `06` `LessonPlayer` sem `inert`, `02` `us US` | [09-PLANO-MESTRE-REFORMULACAO-UI-UX.md](./09-PLANO-MESTRE-REFORMULACAO-UI-UX.md) |
| **O** | Áudio, TTS & STT | Estática Worker/client (revalidação) | **Crítica (`zh`/`ja`)** | **1** | 4 | 4 | 0 | `AUD-NEW-01` CORS `0,64×` `zh`/`ja`, `02` 31 sotaques, `04` cache fallback | [10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md](./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md) |

*\*`SEG-NEW-01..05` + referência cruzada `INF-NEW-01`.*

### Totais por Severidade (Bruto vs. Deduplicado)
- **Soma bruta entre os 15 relatórios:** `18` P0 · `61` P1 · `48` P2 · `10` P3 (`137` registros).
- **Nota de deduplicação:** alguns achados transversais aparecem sob o ângulo de múltiplas áreas — por exemplo, **PITR stub** (`ARQ-NEW-01` / `DATA-NEW-03` / `PROF-NEW-01` / `INF-NEW-02`), **webhook `/api/billing/webhook` fail-open** (`SEG-NEW-08` / `PROF-NEW-02` / `INF-NEW-03`), **keystore Android em `gerar-apk.bat`** (`INF-NEW-01` / cruzado em Segurança), **proxy Gemini sem allowlist** (`SEG-NEW-10` / `IA-NEW-01` / `INF-NEW-03`), **Catch-22 certificado** (`ADP-NEW-07` / `CUR-NEW-08`), **revisão nativa 0/17** (`CUR-NEW-10` / `AUD-NEW-09` / `CUR-AUD-01`).
- **Contagem deduplicada de problemas `P0` únicos:** **`13` bloqueadores críticos distintos** (listados na Seção 3 abaixo).

---

## 3. Registro Consolidado de Bloqueadores `P0` Únicos (`13`)
1. **`SEG-NEW-01`:** `GET /api/media/*` lê qualquer chave privada do R2 sem auth nem allowlist de prefixo.
2. **`SEG-NEW-02`:** `public.fb_school_state` com `USING (true) WITH CHECK (true)` para `anon` (vaza PII e hashes `fbh1:`).
3. **`SEG-NEW-03`:** Escalação de privilégios (`teacher` / `school_admin` cross-tenant) via `profiles_self_update` e `handle_new_user()`.
4. **`SEG-NEW-04`:** Account takeover de contas Google-only em `handleRegister`, hash `fbh1:` fraco e credenciais hardcoded removidas.
5. **`SEG-NEW-05`:** RPC `SECURITY DEFINER` `cleanup_expired_speaking_audios` executável por `anon` com `retention_days = 0`.
6. **`INF-NEW-01`:** Senha da keystore Android de produção em texto plano em `gerar-apk.bat:35-40`.
7. **`DATA-NEW-01`:** `normalizePlatformState`/`mergePlatformStates` descartam **5 coleções** (`schoolNotices`, `customAssessments`, `assessmentAttempts`, `auditLogs`, `billingConfig`) em todo reload/sync.
8. **`DATA-NEW-02`:** `fb_school_state` global em linha única sem lock otimista + overwrite em `catch {}` de pre-fetch.
9. **`DATA-NEW-03` / `PROF-NEW-01` / `INF-NEW-02`:** Backup PITR agendado/manual cifra stub vazio (`~200 bytes`, zero linhas reais do Supabase).
10. **`PROF-NEW-02` / `INF-NEW-03`:** `/api/billing/webhook` ignora validação HMAC quando `stripe-signature` é omitido (`fail-open`).
11. **`PERF-NEW-01`:** `dist/index.html` faz `modulepreload` de **`5,21 MB` (`35` assets)** antes do login via import estático `AppMainView.tsx:42 → grammarGuide.ts`.
12. **`QA-NEW-01`:** Pipeline CI publica `.apk`/`.aab`/`.exe` sem depender de `curriculum-audit` nem `e2e-playwright`.
13. **`A11Y-NEW-01` & `AUD-NEW-01`:** *(14º quando separados)* `AuthScreen.tsx` com `26` inputs sem label (`A11Y-NEW-01`) **e** CORS omitindo `X-TTS-Native-Rate` causando slowdown duplo `0,64×` em `zh`/`ja` (`AUD-NEW-01`).

---

## 4. Análise Transversal (§19)

### 4.1 Causas-Raiz Sistêmicas (`RC-SYS-01` .. `RC-SYS-07`)
- **`RC-SYS-01` — Crescimento rápido (8→17 idiomas + B2B) sem retirar caminhos legados:** deixou dual sync, `SUPABASE_SQL_SCHEMA` antigo, `languages.ts` 12 idiomas, `switch (lang)` de 305 linhas e 4 barrels estáticos.
- **`RC-SYS-02` — Funcionalidades em stub/parcialmente fiadas atrás de sinalização "pronta":** PITR vazio, checkout stub, LTI com chave RFC 7515, kill-switches sem callers, `productAnalytics`/`tutorCostEstimator` sem uso, `rushed` morto.
- **`RC-SYS-03` — Validação automática otimista com blind spots:** `lint:rls` usa `list.some(...)`, `audit:all` usa `fs.existsSync` e `modalsAccessibleCount > 0`, `human-audit-simulation.spec.ts` não faz login e `build-apk` não espera `curriculum-audit`/`e2e`.
- **`RC-SYS-04` — Desconexão entre coleta de dados pedagógicos e uso real:** `masteryByConcept`, `errorTag`, memória episódica e `mistakeBank` são gravados em lugares diferentes, mas quase nenhum volta ao `LessonPlayer` ou ao Tutor V2.
- **`RC-SYS-05` — Validação humana/nativa continuamente adiada (`0/17`):** impede afirmar qualidade linguística, naturalidade de voz e conformidade WCAG com leitor de tela real.
- **`RC-SYS-06` — Arquitetura monolítica de estado (`PlatformState` + `fb_school_state`):** acopla segurança, performance, sync concorrente e prop drilling num único gargalo.
- **`RC-SYS-07` — Priorização de volume sobre rigor de avaliação:** 2.537 unidades e 16 tipos de passo, porém `writing_free` aceita 3 palavras, `extensive_reading` tem 77,7% opção 0 e `accuracy < 40%` conclui lição.

### 4.2 Cadeias de Impacto Cruzadas
- **Arquitetura ↔ Performance:** barrels estáticos (`ARQ-NEW-05`) geram `5,21 MB` de preload inicial (`PERF-NEW-01`) e views secundárias de `0,9–1,65 MB` (`PERF-NEW-02`).
- **Segurança ↔ Dados:** `fb_school_state` global (`DATA-NEW-02`) agrava `SEG-NEW-02` e `DATA-NEW-04` (autodesbloqueio).
- **Persistência ↔ Pedagogia:** perda de `customAssessments`/`assessmentAttempts` (`DATA-NEW-01`), downgrade `curriculumSchemaVersion 3→1` (`DATA-NEW-08`) e `fb-audio` quebrado (`DATA-NEW-05`) minam avaliação docente.
- **I18n ↔ Áudio ↔ Acessibilidade:** CORS `X-TTS-Native-Rate` (`AUD-NEW-01`) distorce `zh`/`ja`; `NFKC` (`I18N-NEW-08`) penaliza fala em 9 idiomas; ausência de `lang` (`A11Y-NEW-02`) e bug RTL `he` (`I18N-NEW-01`/`A11Y-NEW-08`) afetam leitura assistiva.
- **UI/UX ↔ Engajamento:** sobrecarga de CTAs (`ENG-NEW-02`) e barreira pré-auth (`ENG-NEW-01`) elevam abandono no Dia-0; `us US` e `<24px` (`UI-NEW-02`/`03`) degradam acabamento.

### 4.3 Contradições Documentação × Implementação Real
| Fonte Documental Anterior | Afirmação Anterior | Realidade Verificada (`b4dc659`) |
|---|---|---|
| `docs/03` §1 | "Nenhum defeito **P0** está aberto" | **`13+` bloqueadores `P0` reais** em Segurança, Dados, Performance, CI, Infra, A11y e Áudio |
| `docs/03` §1 / `ARQ-02` | "`courseLanguageRegistry.ts` removendo switch monolítico de `courseLoader.ts`" | `courseLoader.ts:169-473` mantém `switch (lang)` de 305 linhas |
| `docs/03` §1 / `docs/09` | "`UI-AUD-03` bounding boxes ≥24×24px concluído" | Playwright mediu botões `<24px` em `Guias` (40), `Imersão` (29), `NewsHub` (11), `VocabReview` (8), `AITutor` (7), `LearningPath` (6/3) |
| `docs/03` §1 / `docs/10` | "`AUD-18` concluído (dialeto no placement)" | `PlacementTestModal.tsx:78-86` rejeita **31 de 65 sotaques** |
| `docs/02` / `SecurityCompliancePanel` | "Backup PITR AES-256-GCM agendado" | `pitrBackup.js` cifra apenas stub `{ checkpoint: 'scheduled-or-manual' }` |
| `docs/03` §1 | "Cobertura real Vitest `64,83%` linhas" | Sem `coverage.all: true`: `100/172` componentes e `8/10` hooks ausentes |
| `docs/03` §1 | "`audit:all` `18/18 PASS`" | Usa `fs.existsSync` e `modalsAccessibleCount > 0`; `lint:rls` usa `list.some(...)` |

---

## 5. Pontos Fortes a Preservar (`G1`)
- Zero dependências circulares em `660` arquivos `src/` e `0 / 299` chunks >`500 kB`.
- `743/743` testes Vitest passando, `tsc` e `eslint` com `0` erros, `816/816` headers `@file`.
- Arquitetura 4 tiers de TTS com `tts-v7` isolado, LRU particionado 100/50 MB, Azure Edge 24h e STT Whisper com timeouts.
- Ampla cobertura estrutural de 17 idiomas (incluindo `ru`/`ja`/`zh`/`ar`/`he`), `ScriptStrokeTrainer`, `curriculumPlanner` sem ciclos, `checkpointEngine`, `secondaryEvidence`, `ptLeakCount === 0` e dicas culturais excelentes.
- `SettingsModal` (3 abas, `514px`, `Escape`), `AdminPanel` tabulado (`1.716px`), zero overflow horizontal e `escapeHtml()` consistente nos PDFs.

---

## 6. Roadmap Sugerido de Evolução (Por Ondas — Sem Implementar Agora)
- **Onda 0 — Contenção Emergencial (`P0`):**
  1. Fechar `GET /api/media/*`, `fb_school_state` anon, `profiles_self_update`/`handle_new_user`, takeover Google/credenciais hardcoded, `cleanup_expired_speaking_audios`, `/api/billing/webhook` e rotacionar keystore em `gerar-apk.bat`.
  2. Corrigir perda das 5 coleções (`DATA-NEW-01`), fail-closed em `pushStateToCloud` (`DATA-NEW-02`) e backup real/rotulagem PITR (`DATA-NEW-03`).
  3. Expor `X-TTS-Native-Rate` no CORS (`AUD-NEW-01`), remover import estático de `grammarGuide.ts` (`PERF-NEW-01`), travar CI `build-apk` nos gates (`QA-NEW-01`) e corrigir labels/erros em `AuthScreen.tsx` (`A11Y-NEW-01`).
- **Onda 1 — Integridade Pedagógica & Fluxos Críticos (`P1`):**
  1. Corrigir `extensive_reading` (embaralhar `correctIndex` + destravar Q2–Q4), `writing_free` (validação real por nível), conclusão de lição com retry/limiar e cronômetro real (`rushed`).
  2. Corrigir Catch-22 do certificado (`masteryByConcept`), gate `strict` sem bypass, explosão SRS no placement e reconectar memória episódica/`errorTag` ao Tutor V2.
  3. Corrigir `languageCode: 'en'` hardcoded docente, RBAC/auditLogs e contaminação de drafts no `TeacherStudio`.
- **Onda 2 — Experiência, I18n, A11y & Performance Sustentável:**
  1. Corrigir RTL (`ar` e `he`), expandir `i18n.ts` nas telas de aluno, adicionar `lang` em blocos estrangeiros, corrigir `useLessonKeyboard.ts`, `aria-live` no footer e `<24px` touch targets.
  2. Simplificar Dia-0 (gateway web + onboarding 60s automático + 1 CTA na Trilha), remover KPIs/badges fictícios e ligar `productAnalytics`.
  3. Lazy loaders por idioma nos 4 barrels restantes, precache SW ≤25 arquivos, Durable Object/agregação para cotas R2 e auto-updater Electron com SHA-256.
- **Onda 3 — Excelência Curricular & Escala Real:**
  1. Implementar módulos **Pré-A1** para scripts não-latinos, expandir `courseBuilder` para `3–4` opções autorais e ampliar profundidade lexical rumo a CEFR real (priorizando cursos flagship).
  2. Executar revisão nativa (`docs/08`), escuta dos 65 sotaques (`AUD-20/A7`), leitor de tela manual (`NVDA`/`VoiceOver`/`TalkBack`), smoke físico `.exe`/`.apk` e coletar as 7 métricas reais de custo.

---

## 7. Estado Honesto de Verificação (`AGENTS.md §G7`)
- **Implementado (nesta auditoria):** apenas documentação read-only em `docs/` (12 novos relatórios `AUDITORIA-*.md` + este relatório mestre + adendos em `docs/06`, `09`, `10` e índice `docs/README.md`).
- **Testado automaticamente (nesta sessão):** `tsc --noEmit` (0 erros), `npm run lint` (0 erros), `lint:headers` (816/816 OK), `lint:rls` (29 tabelas/70 policies — com blind spot confirmado), `audit:bundle` (299 chunks, 0 >500kB, 98 SW precache), `vitest run src` (**121/121 arquivos, 743/743 testes**), `npm audit --omit=dev` (0 vulns), `npm audit` completo (18 vulns: 14 mod, 4 altas) e sonda Playwright Chromium headless isolada em `localhost:4173`.
- **Testado manualmente:** N/A (nenhuma revisão humana nativa, escuta de 65 sotaques, leitor de tela ou teste físico `.exe`/`.apk` executado).
- **Validado em ambiente real:** **Não verificado** (zero acesso/escrita em Supabase, Cloudflare ou Gemini de produção).
- **Bloqueado ou pendente:** correção dos 13+ P0s, revisão nativa 17/17 (`docs/08`), escuta 65 sotaques (`A7`), métricas reais de retenção e faturas reais × aluno.


---

## Consolidação Pós-Execução — Ondas 0 e 1 (2026-12-20 / 2026-12-21)

> **Base:** `main` (`b4dc65923f1c0280fbaecceaf9ea40f322a3ecbe`, App `v25.0.0` / Worker `v22.8.0`).
> **Governança (`AGENTS.md §G7`):** Itens validados localmente em suíte automatizada completa estão marcados como `RESOLVIDO E VALIDADO`; itens cuja conclusão final depende de aplicação externa em produção/staging (SQL Seção 19 no Supabase real, deploy do Cloudflare Worker, rotação humana de keystore Android ou restore drill cronometrado) estão explicitamente classificados como `IMPLEMENTADO, VALIDAÇÃO PENDENTE` ou `BLOQUEADO EXTERNAMENTE`.

### Onda 0 (P0) — Quadro Consolidado

| ID | Área | Estado final | Pendência externa (se houver) |
|---|---|---|---|
| `SEG-NEW-01` | Segurança (`/api/media/*`) | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` | Deploy do Cloudflare Worker + smoke real |
| `SEG-NEW-02` | Segurança (`fb_school_state` anon) | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` | Aplicar `supabase_schema.sql` §19 no Supabase |
| `SEG-NEW-03` | Segurança (`profiles_self_update` / `handle_new_user`) | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` | Aplicar `supabase_schema.sql` §19 no Supabase |
| `SEG-NEW-04` | Segurança (Google-only takeover + hardcoded) | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` | Código 100% limpo (`0` matches); rotação manual se credencial antiga foi usada em prod |
| `SEG-NEW-05` | Segurança (`cleanup_expired_speaking_audios`) | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` | Aplicar `supabase_schema.sql` §19 no Supabase |
| `PROF-NEW-02` / `INF-NEW-03` | Billing webhook fail-closed | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` | Deploy do Worker + smoke com provedor real |
| `INF-NEW-01` | Keystore Android (`gerar-apk.bat`) | `BLOQUEADO EXTERNAMENTE` | Senhas removidas do código/CI; **rotação humana** da keystore/upload key e GitHub Secrets pendente |
| `DATA-NEW-01` | Dados (5 coleções) | `RESOLVIDO E VALIDADO` | — |
| `DATA-NEW-02` | Dados (`pushStateToCloud` CAS/fail-closed) | `RESOLVIDO E VALIDADO` | Teste 2-dispositivos em staging recomendado |
| `DATA-NEW-03` / `ARQ-NEW-01` / `PROF-NEW-01` / `INF-NEW-02` | Backup lógico / PITR | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` | Deploy do Worker + restore drill cronometrado em staging |
| `AUD-NEW-01` | Áudio/TTS (CORS headers + slowdown `zh`/`ja`) | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` | Deploy do Worker + avaliação auditiva humana `zh`/`ja` |
| `PERF-NEW-01` | Performance (preload `grammarGuide.ts`) | `RESOLVIDO E VALIDADO` | Preload JS `5,21 MB → 1,12 MB` (`−78,5%`) |
| `QA-NEW-01` | QA/CI (gates antes de build + PR trigger) | `RESOLVIDO E VALIDADO` | Confirmar primeira execução no GitHub Actions após push |
| `A11Y-NEW-01` | Acessibilidade (`AuthScreen.tsx` 26 campos) | `RESOLVIDO E VALIDADO` | Validação manual com leitor de tela recomendada |

### Onda 1 (P1) — Quadro Consolidado

| ID | Área | Estado final | Pendência externa (se houver) |
|---|---|---|---|
| `CUR-NEW-01` | Currículo (`extensive_reading` `correctIndex`) | `RESOLVIDO E VALIDADO` | — |
| `CUR-NEW-02` | Currículo (Q2–Q4 `ExtensiveReadingStepView`) | `RESOLVIDO E VALIDADO` | — |
| `CUR-NEW-03` | Currículo (acurácia mínima + retry sem XP erro) | `RESOLVIDO E VALIDADO` | — |
| `CUR-NEW-04` | Currículo (`writing_free` por CEFR + keywords reais) | `RESOLVIDO E VALIDADO` | — |
| `CUR-NEW-05` | Currículo (cronômetro real `rushed`) | `RESOLVIDO E VALIDADO` | — |
| `CUR-NEW-08` / `ADP-NEW-07` | Currículo/Adaptativa (Catch-22 `masteryByConcept`) | `RESOLVIDO E VALIDADO` | — |
| `ADP-NEW-02` | Adaptativa (bypass gate `strict`) | `RESOLVIDO E VALIDADO` | — |
| `ADP-NEW-03` | Adaptativa (500+ cards SRS placement) | `RESOLVIDO E VALIDADO` | — |
| `IA-NEW-01` / `SEG-NEW-10` | IA (`/api/gemini-tutor` hardening) | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` | Deploy do Cloudflare Worker |
| `IA-NEW-02` | IA (memória episódica + `masteryByConcept` + `errorTag`) | `RESOLVIDO E VALIDADO` | Smoke com sessão Gemini real recomendado |
| `IA-NEW-03` | IA (metas por `goalIndex` sem XP manual) | `RESOLVIDO E VALIDADO` | — |
| `IA-NEW-05` | IA (`isCjk('ja')` em `tutorOfflineDrill.ts`) | `RESOLVIDO E VALIDADO` | — |
| `PROF-NEW-03` | Professor (`languageCode` real + seletor/badge) | `RESOLVIDO E VALIDADO` | — |
| `PROF-NEW-04` | Professor (RBAC turmas/coordenador + `auditLogs`) | `RESOLVIDO E VALIDADO` | — |
| `PROF-NEW-05` | Professor (rascunho isolado por `selectedSub?.id`) | `RESOLVIDO E VALIDADO` | — |
| `PROF-NEW-06` | Professor (`ConfirmDialog` + export JSON sem segredos) | `RESOLVIDO E VALIDADO` | — |
| `DATA-NEW-04` | Dados (autodesbloqueio no merge) | `RESOLVIDO E VALIDADO` | — |
| `DATA-NEW-05` | Dados (`fb-audio` prefixo/signedUrl/DELETE) | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` | Aplicar `supabase_schema.sql` §19.7 no Supabase |
| `DATA-NEW-07` | Dados (corrida `offlineOutbox`) | `RESOLVIDO E VALIDADO` | — |
| `DATA-NEW-08` | Dados (downgrade `curriculumSchemaVersion 3→1`) | `RESOLVIDO E VALIDADO` | — |
| `AUD-NEW-02` | Áudio (`PlacementTestModal` 65/65 sotaques) | `RESOLVIDO E VALIDADO` | — |
| `AUD-NEW-03` | Áudio (normalização BCP-47 Tier 4) | `RESOLVIDO E VALIDADO` | — |
| `AUD-NEW-04` | Áudio (cache `languageFallback`) | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` | Metade server-side aguarda deploy do Worker |

### Verificação Global Executada (2026-12-21)

- `npx tsc --noEmit`: **0 erros**
- `npm run lint`: **0 erros** (`75` warnings)
- `npm run lint:headers`: **OK** (`826` arquivos)
- `npm run lint:rls`: **OK** (`29` tabelas, `76` policies idempotentes)
- `npm run build` / `npm run audit:bundle`: **OK** (`0` chunks `> 500 kB`, preload JS **`5,21 MB → 1,12 MB`**)
- `npm run curriculum:audit`: **OK** (`17` idiomas, `2.537` unidades, `0` PT leaks B2/C1)
- `npm run exams:audit -- --strict`: **OK** (`100` exames, `1.200` questões, `300/300/300/300`)
- `npm test` (Vitest): **`128/128` arquivos, `770/770` testes aprovados**
- `npx playwright test`: **`74/74` testes E2E aprovados** (`5,3 min`)
