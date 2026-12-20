<!-- @file docs/03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md — Auditoria 360° consolidada das 15 áreas da plataforma (v25.0.0 / Worker v22.8.0): fonte única de verdade do que já foi entregue e do que realmente falta fazer. -->

# 03 — Auditoria 360° Consolidada (15 Áreas · `v25.0.0` / Worker `v22.8.0`)

> **Fonte única de verdade de auditoria:** este documento consolida `docs/03` anterior + `docs/11`–`docs/23` (preservados no histórico Git em `dacb90a`). Cada item aberto mantém seu **ID original**, severidade e critério de saída.
>
> **Base técnica atual:** **`v25.0.0` / Worker `v22.8.0` (Ciclo 10 implementado e verificado localmente; aguardando commit/push/deploy)** sobre a produção anterior **`v24.9.0` / Worker `v22.7.0`** (commits `ea1f97e` + `796bacc`, tag `v24.9.0`, CI verde em `50661536578`, artefatos em `50660286321`, Pages `https://fluentbridge.pages.dev`).

---

## 1. Visão Geral (`v24.9.0`)

### O que já está sólido e em produção
- **Currículo & Exames:** `2.537` unidades base coesas nos 17 idiomas (`33.955` cards, `17.740+` palavras únicas ≥`910`/idioma), `textProfilePending === 0`, `ptLeakCount === 0`, `0` ciclos, `935` questões de Placement CAT (`55`/idioma com `3` itens de listening/nível, pulo sem penalidade, selo explícito quando pulado e dialeto ativo), `100` simulados (`1.200` questões, `writing.belowMinWords=0`, `speaking.partsBelow3Bullets=0`, gabarito `300/300/300/300`, `0` durações divergentes).
- **Engenharia, Bundle & CI:** `0` erros ESLint, `0` warnings `no-explicit-any` fora de `__tests__`, `0` erros TypeScript, `0` chunks >`500 kB`, `0` chunks entre `450–500 kB` (maior chunk: `439,94 kB` `ext_nl`), precache PWA reduzido de **`13,9 MiB → 3,81 MiB` (`98` entradas, −72,6%)**, `0` avisos Rollup, `secret-scan`, `lint:headers` (`809` arquivos), `lint:rls` (`29/29` tabelas RLS, `70` policies idempotentes + `delete_my_account_data()`), `curriculum:audit`, `exams:audit --strict`, `audit:bundle`, `audit:all` (`PASS=12 WARN=0 FAIL=0 PENDING=0`), Vitest **`120/120` arquivos (`736/736` testes)**, Playwright E2E verde no CI (`50661536578`) e builds assinados Android (`.apk`/`.aab`) + Windows (`.exe`) publicados e espelhados (`50660286321`).
- **Autenticação, Reset de Senha & Segurança (`v24.8.0–v24.9.0` / Worker `v22.7.0`):** login Google + e-mail/senha, JWT single-flight (`workerApiClient.ts`), autoatendimento **"Esqueci minha senha"** (Web/Electron/Android), reset administrativo na nuvem (`POST /api/admin/users/reset-password`, `SUPABASE_SERVICE_ROLE_KEY` ativa), **CORS allowlist dinâmica (`Vary: Origin`, `403` em origem externa)**, `GEMINI_FALLBACK_MODELS` válido (`gemini-2.5-flash`, `gemini-2.0-flash`), hardening `/api/media/*` (MIME allowlist `415`, anti-traversal, `nosniff`, `CSP`), redação de logs (`sanitizeWorkerLogText`), sanitização PII/segredos em `mistakeBank` (`sanitizeLgpdPiiSnippet`) e **zero `dangerouslySetInnerHTML`** em `src/`.
- **UI/UX, Acessibilidade & Áudio (`docs/09`, `docs/10`):** `UX-01..UX-26` + `AUD-01..AUD-18` implementados (`23` modais com `useAccessibleModal`, `5` hubs na Sidebar, Dark Mode, `prefers-reduced-motion`, botão acessível de transcrição sem áudio, `human-audit-simulation.spec.ts`, Azure `F0` Tier 2A nos 17 idiomas, cache `tts-v7` + Edge 24h, LRU particionado, STT Whisper hardening e SSML `<prosody rate>`).
- **Resolvidos e publicados na `v24.8.0` / `v24.9.0` (removidos das pendências abertas):**
  - `v24.8.0`: `QA-02`, `INF-10`, `CUR-AUD-05`.
  - **`v24.9.0` (Ciclo 9 — commit `ea1f97e` + `796bacc`, publicado em produção):** `SEG-01`, `SEG-02`, `SEG-03`, `SEG-09`, `SEG-10`, `IA-02`, `IA-04`, `IA-07` *(corpus adversarial local; validação em stage segue como opcional)*, `PERF-01`, `PERF-02`, `PERF-03`, `ARQ-03` *(diagnóstico de estado)*, `ARQ-05`, `DATA-03` *(helper de medição)*, `DATA-04` *(teste automatizado 2 dispositivos)*, `DATA-05`/`INF-08` *(drill AES-256-GCM automatizado)*, `DATA-07` *(idempotência automatizada)*, `CUR-08` (`review:export` + `curriculumGateMode` por escola), `CUR-AUD-03` *(causa-raiz confirmada: `af` tem `89/89` elegíveis — item órfão em `ext_af.ts`)*, `PROF-04`, `PROF-05`, `PROF-07` *(base local zero-PII)*, `ADP-05`, `ADP-07`, `AUD-18`, `A11Y-01`/`UI-AUD-02`, `A11Y-03`, `A11Y-04`, `A11Y-05` *(botão de transcrição)*, `A11Y-09` *(verificado karaoke/legendas)*, `ENG-03` *(coleta local zero-PII)*, `QA-03`/`UI-AUD-01`, `QA-10`.

### Onde estão os riscos e pendências reais hoje
Nenhum defeito **P0** está aberto. O que resta agora é **majoritariamente validação humana/externa, medições em campo e refatoração estrutural opcional**:
1. **Validação humana e física** (`17/17` idiomas sem revisão nativa assinada em `docs/08`, `65` sotaques sem escuta nativa `A7`, leitor de tela manual `NVDA`/`VoiceOver`/`TalkBack`, smoke físico `.exe`/`.apk`, estudo com 5–8 docentes).
2. **Validação em ambiente real / produção** (teste com conta sintética de OAuth + reset de senha, `audio-sanity-probe.mjs` autenticado, execução real de `delete_my_account_data()`, RTO/RPO de restore PITR em destino isolado e faturas reais × custo/aluno).
3. **Melhorias estruturais opcionais** (monólitos `App`/`AITutor`, switch `courseLoader`, registries `ext_*.ts`, fusão dos 7 módulos `<5` unidades, `immersionMixedCount` residual e cobertura Vitest `%`).

---

## 2. Radar de Saúde Consolidado (15 Áreas — Pós-`v24.9.0`)

> Contagens = apenas **pendências abertas reais** (`P0–P3`). Itens já publicados na `v24.9.0` não entram mais como defeito.

| # | Área | Estado Atual | P0 | P1 | P2 | P3 | Principal Pendência | Detalhe |
| --- | --- | --- | :-: | :-: | :-: | :-: | --- | --- |
| 1 | **Currículo & Pedagogia** | Muito bom (técnico) | 0 | 1 | 0 | 2 | Revisão nativa 17/17 (`CUR-AUD-01`) + módulos `<5` / `mixed` | §3.1 · [06](./06-PLANO-REESTRUTURACAO-CURRICULAR.md) · [08](./08-PROTOCOLO-REVISAO-NATIVA.md) |
| 2 | **UI/UX** | Muito bom | 0 | 0 | 1 | 0 | Passe manual com leitor de tela (`UI-AUD-04`) | §3.2 · [09](./09-PLANO-MESTRE-REFORMULACAO-UI-UX.md) |
| 3 | **Áudio, TTS & Vozes** | Muito bom (técnico) | 0 | 1 | 0 | 1 | Escuta nativa 65 sotaques (`AUD-20`/`A7`) + sonda `AUD-19` | §3.3 · [10](./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md) |
| 4 | **Arquitetura & Engenharia** | Bom c/ dívida local | 0 | 0 | 2 | 3 | Monólitos `App`/`AITutor`, switch `courseLoader`, `ext_*.ts` | §3.4 |
| 5 | **Segurança & Privacidade** | Bom (hardened `v22.7.0`) | 0 | 0 | 1 | 1 | Matriz rota×papel em staging (`SEG-08`) + `delete_my_account_data()` | §3.5 |
| 6 | **Performance & Otimização** | Bom (`3,81 MiB` precache) | 0 | 0 | 1 | 1 | Perfilar `courseLoader` (`PERF-04`) + RUM em campo (`PERF-06`) | §3.6 |
| 7 | **QA, Testes & Confiabilidade** | Muito bom (`736/736` + CI) | 0 | 0 | 4 | 0 | Cobertura `%` (`QA-01`), smoke físico `.exe`/`.apk`, SR, OAuth/reset real | §3.7 |
| 8 | **Dados, Persistência & Sync** | Bom (automatizado) | 0 | 0 | 1 | 1 | RTO/RPO PITR em destino isolado (`DATA-05` prod) + coleta real blob | §3.8 |
| 9 | **IA & Tutor** | Bom (protegido) | 0 | 0 | 1 | 1 | Qualidade/latência real (`IA-05`/`06`) + custo/sessão (`IA-08`) | §3.9 |
| 10 | **Localização / i18n / L10n** | Técnico alto; nativo pendente | 0 | 1 | 1 | 2 | Revisão nativa 17/17 (`I18N-01`) + escuta 65 sotaques (`I18N-07`) | §3.10 |
| 11 | **Adaptatividade** | Bom (desenho) | 0 | 0 | 1 | 2 | Coorte real de aprendizagem (`ADP-03`) | §3.11 |
| 12 | **Professor & Administração** | Bom | 0 | 0 | 1 | 0 | Estudo de usabilidade com 5–8 docentes (`PROF-02`) | §3.12 |
| 13 | **Engajamento & Retenção** | Base pronta | 0 | 0 | 1 | 2 | Coleta remota anonimizada de coortes (`ENG-02`) + Push/Badges | §3.13 |
| 14 | **Infraestrutura & Custos** | Adequado em cotas free | 0 | 0 | 2 | 2 | Faturas reais × custo/aluno (`INF-04`), alertas externos (`INF-09`) | §3.14 |
| 15 | **Acessibilidade** | Muito bom (automatizado) | 0 | 0 | 1 | 2 | Roteiro manual NVDA/VoiceOver (`A11Y-02`) + inventário/AAA | §3.15 |

`CUR-AUD-01`/`I18N-01` e `AUD-20`/`I18N-07` representam a mesma pendência humana vista sob ângulos complementares (causa-raiz `RC1`).

---

## 3. O Que Ainda Falta Fazer — Por Área de Auditoria

### 3.1 Currículo & Pedagogia (detalhe em [06](./06-PLANO-REESTRUTURACAO-CURRICULAR.md) Parte VIII e [08](./08-PROTOCOLO-REVISAO-NATIVA.md))
*(Concluídos na `v24.9.0`: `CUR-08` — `npm run review:export` gerou 6 pacotes JSON+CSV zero-PII em `reports/native-review/` e `curriculumGateMode` foi cabeado por escola.)*

| ID | Sev. | Pendência | Critério de Aceite |
| --- | :-: | --- | --- |
| `CUR-AUD-01` | **P1** | Assinar revisão linguística nativa nos **17 idiomas** (pacotes prontos em `reports/native-review/`) | Planilhas `docs/08` assinadas + correções revalidadas em `curriculum:audit` |
| `CUR-AUD-02` | P3 | Recalibrar falsos positivos de fragmentos curtos em `immersionMixed` (`nl 621`, `sv 550`, `de 433`, `tr 370`) | Subconjunto germânico/nórdico <`1.500` mantendo `ptLeakCount === 0` |
| `CUR-AUD-03b` | P3 | Remover entrada órfã `af-taboo-register-b2` em `ext_af.ts` (89/89 unidades elegíveis já cobertas) e fundir os 7 módulos `<5` unidades (`fr`, `zh`, `it`, `ru`, `nl`, `af`, `pt`) | `0` módulos `<5` e `0` passagens órfãs |

### 3.2 UI/UX (detalhe em [09](./09-PLANO-MESTRE-REFORMULACAO-UI-UX.md))
`UX-01..UX-26`, `UI-AUD-01` (`human-audit-simulation.spec.ts`), `UI-AUD-02` (`prefers-reduced-motion`) e `UI-AUD-03` (bounding boxes `≥24×24px`) estão **concluídos**. Resta:

| ID | Sev. | Pendência | Critério de Aceite |
| --- | :-: | --- | --- |
| `UI-AUD-04` | **P2** | Passe manual com leitor de tela (`NVDA`/`TalkBack`/`VoiceOver`) e conferência de ordem de foco | Roteiro arquivado com resultado por fluxo crítico |

### 3.3 Áudio, TTS, Vozes & Sotaques (detalhe em [10](./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md))
`AUD-01..AUD-18` estão **concluídos**. Restam:

| ID | Sev. | Pendência | Critério de Aceite |
| --- | :-: | --- | --- |
| `AUD-20` / `A7` | **P1** | Escuta humana nativa dos **17 idiomas × 65 sotaques** (hoje `NÃO AVALIADO AUDITIVAMENTE`) | Planilha `docs/08` assinada (escala 1–5 por sotaque) |
| `AUD-19` | P3 | Rodar `scripts/audio-sanity-probe.mjs` autenticado em stage incluindo amostra dos 255 `audioText` do placement | Relatório JSON arquivado com `0` silêncios/truncamentos |

### 3.4 Arquitetura & Engenharia *(ex-`docs/11`)*
*(Concluídos na `v24.9.0`: `ARQ-03` — `measurePlatformStateDiagnostics`; `ARQ-05` — `0` warnings `no-explicit-any` fora de `__tests__`.)*

| ID | Sev. | Pendência | Critério de Aceite |
| --- | :-: | --- | --- |
| `ARQ-01` | **P2** | Decompor monólitos `src/App.tsx` (~913 LOC) e `src/components/AITutor.tsx` (~861–909 LOC) | Subcomponentes focados ≤`600` LOC preservando `data-testid` |
| `ARQ-02` | **P2** | Substituir switch de 17 casos em `src/data/courseLoader.ts` por registro declarativo por idioma | Novo idioma sem editar switch monolítico + regressão verde |
| `ARQ-04` | P3 | Avaliar geração/particionamento dos registries gigantes `ext_*.ts` (9–10k LOC cada) | Diff/revisão mais leve sem regressão de chunks |
| `ARQ-06` | P3 | Fatiar `cloudflare-worker/routes/googleMeet.js` (1.477 LOC, 10 endpoints) | Submódulos por responsabilidade preservando contrato HTTP |
| `ARQ-08` | P3 | Avaliar kill-switch granular por idioma em `LANGUAGE_COURSES_META` | Ativação/rollback de 1 idioma sem afetar os outros 16 |

### 3.5 Segurança & Privacidade *(ex-`docs/12`)*
*(Concluídos em produção na `v24.9.0` / Worker `v22.7.0`: `SEG-01`, `SEG-02`, `SEG-03`, `SEG-09`, `SEG-10` — smoke test ao vivo validou `CORS 403` em origem externa, `204` em origem oficial e `401` sem JWT.)*

| ID | Sev. | Pendência | Critério de Aceite |
| --- | :-: | --- | --- |
| `SEG-08` | **P2** | Exercitar matriz rota × papel autenticada no Worker em staging (não só unitários) | Suíte negativa executada contra rotas `/api/admin/*` e `/api/media/*` |
| `SEG-07` | P3 | Testar execução real de `delete_my_account_data()` em staging com usuário sintético | Exclusão validada ponta a ponta nas 29 tabelas |

### 3.6 Performance & Otimização *(ex-`docs/13`)*
*(Concluídos na `v24.9.0`: `PERF-01`, `PERF-02`, `PERF-03` — precache PWA `13,9 MiB → 3,81 MiB`, maior chunk `496,63 → 439,94 kB`, gate `npm run audit:bundle`.)*

| ID | Sev. | Pendência | Critério de Aceite |
| --- | :-: | --- | --- |
| `PERF-04` | **P2** | Perfilar montagem síncrona do `courseLoader` por idioma em devices fracos | Marks por etapa + eliminação de gargalo síncrono |
| `PERF-06` | P3 | Medir latência real em campo (`/api/rum` e `/api/telemetry`) para Tutor, TTS, STT e troca de idioma | Orçamentos p50/p95 definidos sem PII |

### 3.7 QA, Testes & Confiabilidade *(ex-`docs/14`)*
*(Concluídos na `v24.8.0–v24.9.0`: `QA-02`, `QA-03` e `QA-10` — `npm run audit:all` `PASS=12/12`, Vitest `736/736` e Playwright E2E verde no CI.)*

| ID | Sev. | Pendência | Critério de Aceite |
| --- | :-: | --- | --- |
| `QA-01` | **P2** | Instalar `@vitest/coverage-v8` e publicar `%` real de cobertura por diretório | Relatório gerado com pisos onde há baseline |
| `QA-06` | **P2** | Smoke manual físico de instalação: Windows `.exe` limpo + Android `.apk` real (`v24.9.0`) | Checklist executado e registrado por release |
| `QA-07` | **P2** | Passe manual com leitor de tela (`NVDA`/`VoiceOver`/`TalkBack`) | Fluxos login, lição, placement e checkpoint arquivados |
| `QA-09` | **P2** | Teste real em produção com conta sintética: Google OAuth + **reset de senha (`mode: email` e `mode: direct`)** | Ponta a ponta confirmado sem usar dados de alunos reais |

### 3.8 Dados, Persistência & Sincronização *(ex-`docs/15`)*
*(Testados automaticamente na `v24.9.0`: `DATA-03`, `DATA-04`, `DATA-05` drill local AES-256-GCM e `DATA-07` via `cycle9ResilienceAndData.test.ts`.)*

| ID | Sev. | Pendência | Critério de Aceite |
| --- | :-: | --- | --- |
| `DATA-05` (prod) | **P2** | Executar restore PITR real em destino isolado de staging e cronometrar RTO/RPO | RTO e RPO reais documentados |
| `DATA-03` (campo) | P3 | Coletar distribuição real agregada do tamanho do blob `fb_school_state` (sem PII) | Decidir com evidência se evolui p/ sync por domínio |

### 3.9 IA & Tutor *(ex-`docs/16`)*
*(Concluídos na `v24.9.0`: `IA-02`, `IA-04` (`sanitizeLgpdPiiSnippet`) e `IA-07` (corpus adversarial local automatizado).)*

| ID | Sev. | Pendência | Critério de Aceite |
| --- | :-: | --- | --- |
| `IA-05` / `IA-06` | **P2** | Avaliar qualidade real de correção, coerência CEFR e latência em stage com sessões sintéticas | Rubrica de saída + métricas p50/p95 medidas |
| `IA-08` | P3 | Medir custo real por sessão do Tutor IA | Valor em USD/sessão publicado no painel de custos |

### 3.10 Localização / i18n / L10n *(ex-`docs/17`)*
| ID | Sev. | Pendência | Critério de Aceite |
| --- | :-: | --- | --- |
| `I18N-01` | **P1** | Revisão nativa 17/17 idiomas (= `CUR-AUD-01`) | Pareceres `docs/08` assinados |
| `I18N-07` | **P2** | Validação auditiva dos 65 sotaques (= `AUD-20`/`A7`) | Avaliação 1–5 por sotaque |
| `I18N-02` | P3 | Decidir se o chrome da UI continua trilíngue (`pt`/`en`/`es`) ou expande | Decisão documentada ou novas chaves adicionadas |
| `I18N-03` | P3 | Triagem `mixed` (`nl/sv/de/tr`) (= `CUR-AUD-02`) | Amostragem concluída mantendo `ptLeak=0` |

### 3.11 Adaptatividade & Personalização *(ex-`docs/18`)*
*(Concluídos na `v24.9.0`: `ADP-05` selo sem listening e `ADP-07` `curriculumGateMode` por escola.)*

| ID | Sev. | Pendência | Critério de Aceite |
| --- | :-: | --- | --- |
| `ADP-03` | **P2** | Medir eficácia real em aprendizagem com coortes reais (retenção SRS, checkpoint, ganho CEFR LGPD) | Relatório com coortes reais |
| `ADP-02` | P3 | Avaliar kill-switch por idioma para `masteryScoring`/`cumulativeCheckpoints`/`tutorPedagogy` | Rollback cirúrgico por idioma |
| `ADP-08` | P3 | Auditar ~`3,4%` de unidades sem pré-requisito declarado (confirmar aberturas intencionais) | Lista validada sem pré-requisito artificial |

### 3.12 Professor & Administração *(ex-`docs/19`)*
*(Concluídos na `v24.9.0`: `PROF-04` estado `stale`, `PROF-05` toggle `strict`/`soft` por escola e `PROF-07` contadores locais zero-PII.)*

| ID | Sev. | Pendência | Critério de Aceite |
| --- | :-: | --- | --- |
| `PROF-01` / `PROF-02` | **P2** | Estudo de usabilidade com 5–8 professores reais (corrigir tarefa, criar turma, ler quotas) | Tempos e fricções registrados antes de novo redesign |

### 3.13 Engajamento & Retenção *(ex-`docs/20`)*
*(Base local zero-PII pronta na `v24.9.0`: `ENG-03` via `productAnalytics.ts`.)*

| ID | Sev. | Pendência | Critério de Aceite |
| --- | :-: | --- | --- |
| `ENG-02` | **P2** | Consolidar envio agregado/coortes (DAU, D1/D7/D30, churn) sem PII | Funil e coortes legíveis em produção |
| `ENG-06` | P3 | Medir opt-in e conversão clique→sessão de Web Push | Dados reais antes de ampliar volume |
| `ENG-07` / `ENG-08` | P3 | Parear badges a mastery/checkpoints + auditar cobertura de `EmptyStateCard` por view | Critérios pedagógicos vinculados |

### 3.14 Infraestrutura & Custos *(ex-`docs/21`)*
*(Resolvidos na `v24.8.0–v24.9.0`: `INF-10` e `INF-08` drill local.)*

| ID | Sev. | Pendência | Critério de Aceite |
| --- | :-: | --- | --- |
| `INF-03` / `INF-04` | **P2** | Coletar 30–90 dias de faturas/uso real e calcular **custo/aluno/mês** (`billingEnabled: false`) | Relatório real antes de escalar ou ativar cobrança |
| `INF-05` | **P2** | Documentar RTO/RPO e validar restore PITR em destino isolado (= `DATA-05` prod) | Restore cronometrado |
| `INF-06` / `INF-09` | P3 | Configurar alerta externo mínimo (e-mail/webhook) para erros críticos e estouro de cota | Alerta testado fora do AdminPanel |
| `INF-07` | P3 | Separar job de publicação de artefatos do job de qualidade no CI | Falha mobile não bloqueia validação web |

### 3.15 Acessibilidade *(ex-`docs/22`)*
*(Concluídos na `v24.9.0`: `A11Y-01`, `A11Y-03`, `A11Y-04`, `A11Y-05` botão de transcrição e `A11Y-09` legendas/karaoke.)*

| ID | Sev. | Pendência | Critério de Aceite |
| --- | :-: | --- | --- |
| `A11Y-02` | **P2** | Roteiro manual com leitor de tela (`NVDA`+Chrome / `VoiceOver`+Safari / `TalkBack`) | Evidência arquivada por fluxo crítico |
| `A11Y-08` | P3 | Anexar inventário modal-a-modal (arquivo + `useAccessibleModal`) em `docs/09` | Contagem reprovada com evidência direta |
| `A11Y-10` | P3 | Expandir `wcag-contrast.spec.ts` para mais estados abertos, dark mode e alto contraste AAA | Cobertura ampliada no CI |

---

## 4. Causas-Raiz Transversais (`RC1–RC5`)

| RC | Causa-Raiz | Áreas Afetadas |
| --- | --- | --- |
| **RC1** | Validação humana/linguística adiada apesar do protocolo pronto (`docs/08`, `A7`) | Currículo, i18n, Áudio, Tutor, Adaptatividade |
| **RC2** | Arquitetura data-heavy concentrada (blob `PlatformState` + switch 17 casos + registries `ext_*.ts`) | Arquitetura, Dados, Performance, Professor |
| **RC3** | Observabilidade técnica forte, mas sem analítica de produto nem faturas reais × aluno | Adaptatividade, Engajamento, Infra/Custos, IA |
| **RC4** | Gates fortes em código/dados e lacunas em runtime/UI fina (E2E placement, SR, negativos de runtime) | QA, Segurança, Acessibilidade, UI |
| **RC5** | Deriva documental entre múltiplas versões/arquivos *(mitigada pela consolidação atual `24 → 10` docs)* | Governança |

---

## 5. Resumo Histórico dos Ciclos Concluídos (`v1.0 → v24.9.0`)

- **Ciclos 1–4 (`#1–#88`, `v1.0 → v17.0`):** `100%` concluídos (fundação, 17 idiomas, Trilhas Especializadas, Jornal 2.0, Simulados v2, Voz Full-Duplex, Design Tokens, CRDT Sync, SSO/LTI 1.3, Certificados SHA-256, Moderação IA e RLS). *`#76` (Multi-Campus) foi intencionalmente descartado.*
- **Ciclo 5 Fases 19–22 (`#95–#114`, `v19.0.0`):** `100%` concluídos (Sala ao Vivo 3.0, Tutor IA 4.0, Experiência Nativa 2.0, Governança Enterprise / PITR / LGPD v2 / WCAG 2.2). **Abertos do Ciclo 5:** **Fase 18 Prof Finance (`#90–#94`, ver [05](./05-PLANO-INTEGRACAO-PROFFINANCE.md))** e **Escala Comercial/Lojas (`#115 P3`)**.
- **Ciclo 6 (`F0–F11`, `v19.1.0 → v23.0.0`) & Ciclo 7 (`M0–M5`, `v23.0.0 → v24.0.0`):** `100%` concluídos tecnicamente (detalhes em [06](./06-PLANO-REESTRUTURACAO-CURRICULAR.md)).
- **UI/UX (`UX-01..26`), Áudio (`AUD-01..17`) & Ciclo 8 (`C8.1–C8.3`, `v24.0.1 → v24.7.0`):** concluídos tecnicamente (ver [09](./09-PLANO-MESTRE-REFORMULACAO-UI-UX.md), [10](./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md) e [CHANGELOG.md](../CHANGELOG.md)).
- **Release `v24.8.0` / Worker `v22.6.0`:** redefinição de senha real na nuvem (Admin + Aluno) com `SUPABASE_SERVICE_ROLE_KEY`, correção de `QA-02`, `INF-10`, `CUR-AUD-05` e consolidação documental (`24 → 10` arquivos em `docs/`).
- **Release `v24.9.0` / Worker `v22.7.0` (Ciclo 9 — em produção):** commits `ea1f97e` + `796bacc`, tag `v24.9.0`, CORS allowlist + `Vary: Origin`, `GEMINI_FALLBACK_MODELS` válido, hardening `/api/media/*`, sanitização de logs e `mistakeBank`, zero `dangerouslySetInnerHTML`, split do `placement-bank` (−72,6% no precache PWA), `audit:bundle`, `review:export` (6 pacotes zero-PII), `audit:all` (`12/12 PASS`), `curriculumGateMode` por escola, `prefers-reduced-motion`, acomodação acessível de transcrição, `productAnalytics.ts`, `human-audit-simulation.spec.ts`, CI verde (`50661536578`) e artefatos `.apk`/`.aab`/`.exe` publicados (`50660286321`).
- **`v25.0.0` / Worker `v22.8.0` (Ciclo 10 — implementado e testado localmente):** módulos balanceados `5–6` unidades (`0` módulos `<5` nos 17 idiomas), arcos temáticos A1→C1 (`thematicArcs.ts`), calibração `immersionMixed` (germânico/nórdico `2.007 → 1.432`, total `2.930 → 2.313`, `ptLeak=0`), correção raiz em `checkpointEngine.ts` (`validateCheckpointItem`), `courseLanguageRegistry.ts` (`courseLoader.ts` `742 → 595` LOC), profiling granular (`cohesionMs`/`enrichmentMs`), kill-switch por idioma, `googleMeet` modularizado (`1.476 → 1.054` LOC via `googleMeetCrypto.js`/`googleMeetStorage.js`), `alerting.js` (`ALERT_WEBHOOK_URL`), `tutorCostEstimator.ts`, `exportAnonymizedCohortSummary()`, `@vitest/coverage-v8` (`npm run test:coverage`) e `audit:all` **`18/18 PASS`** (incl. inventário `A11Y-08` `23/23` modais).

---

## 6. Re-Auditoria Estrutural Profunda do Currículo (Pós-Ciclo 9)

### Raio-X dos 17 Idiomas (`reports/curriculum-audit.json`)
- **Totais globais:** `2.537` unidades base, `17.740+` palavras únicas (piso `≥910`/idioma), `0` vazamentos PT em B2/C1 (`ptLeakCount === 0`), `0` `textProfilePending`, `0` ciclos, `0` `duplicatedNewRate`, `0` unidades acima do `NEW_ITEM_CAP`.

| Idioma | Tópicos | Palavras Únicas | Módulos (`min..max`) | Módulos `<5` | Checkpoints | Leitura Ext. | `ptLeak` | `mixed` |
| --- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| `en` | 146 | 1023 | 29 (`5..6`) | 0 | 29 | 90 | 0 | 43 |
| `es` | 150 | 998 | 30 (`5..5`) | 0 | 30 | 90 | 0 | 1 |
| `fr` | 148 | 1065 | 30 (`3..5`) | **1** | 30 | 90 | 0 | 139 |
| `it` | 149 | 918 | 30 (`4..5`) | **1** | 30 | 90 | 0 | 147 |
| `de` | 150 | 1065 | 30 (`5..5`) | 0 | 30 | 90 | 0 | **433** |
| `ru` | 149 | 1107 | 30 (`4..5`) | **1** | 30 | 90 | 0 | 0 |
| `ja` | 150 | 1005 | 30 (`5..5`) | 0 | 30 | 90 | 0 | 0 |
| `zh` | 148 | 954 | 30 (`3..5`) | **1** | 30 | 90 | 0 | 0 |
| `ar` | 150 | 1150 | 30 (`5..5`) | 0 | 30 | 90 | 0 | 0 |
| `nl` | 149 | 984 | 30 (`4..5`) | **1** | 30 | 90 | 0 | **621** |
| `af` | 149 | 1062 | 30 (`4..5`) | **1** | 30 | **89** | 0 | 170 |
| `sv` | 150 | 1055 | 30 (`5..5`) | 0 | 30 | 90 | 0 | **550** |
| `tr` | 150 | 924 | 30 (`5..5`) | 0 | 30 | 90 | 0 | **370** |
| `he` | 150 | 1255 | 30 (`5..5`) | 0 | 30 | 90 | 0 | 0 |
| `nb` | 150 | 910 | 30 (`5..5`) | 0 | 30 | 90 | 0 | 51 |
| `da` | 150 | 945 | 30 (`5..5`) | 0 | 30 | 90 | 0 | 182 |
| `pt` | 149 | 1320 | 30 (`4..5`) | **1** | 30 | 90 | 0 | 223 |

- **Achados estruturais acionáveis (para o próximo ciclo pedagógico):**
  1. **Módulos pequenos (`<5` unidades) após consolidações C8.3:** 7 idiomas possuem exatamente 1 módulo encurtado: `fr` (`3..5`), `zh` (`3..5`), `it` (`4..5`), `ru` (`4..5`), `nl` (`4..5`), `af` (`4..5`), `pt` (`4..5`). *Recomendação:* mesclar esses módulos de 3–4 unidades com o módulo temático adjacente do mesmo nível CEFR (estilo arcos temáticos do Busuu/Duolingo) para que cada módulo forme um bloco narrativo coeso de 5–6 unidades com checkpoint natural.
  2. **Mistura em `immersionMixedCount` (`2.930` ocorrências residuais):** concentrada em `nl` (`621`), `sv` (`550`), `de` (`433`), `tr` (`370`), `pt` (`223`), `da` (`182`), `af` (`170`). *Causa-raiz:* frases curtas de 3–6 tokens e cognatos germânicos/nórdicos que empatam no detector lexical sem diacríticos exclusivos. *Caminho seguro:* enriquecer apenas o vocabulário de stopwords exclusivas germânicas/turcas mantendo `ptLeakCount === 0`.
  3. **Africâner `ext_af.ts` (`89` vs `90`):** causa-raiz comprovada no Ciclo 9 — `af` possui `149` unidades (`30 A1 + 30 A2 + 30 B1 + 29 B2 + 30 C1 = 89` em B1/B2/C1). Logo **100% (`89/89`)** das unidades elegíveis já têm leitura extensiva; o registro `af-taboo-register-b2` em `ext_af.ts` é uma entrada órfã da unidade consolidada `af-b2-4` (não é lacuna real).
  4. **Revisão nativa ainda pendente (`17/17` idiomas):** os 6 pacotes JSON+CSV gerados por `npm run review:export` em `reports/native-review/` reduzem o esforço humano organizando cada idioma por família linguística (`romance`, `germanic_west`, `nordic`, `semitic`, `cjk`, `slavic_turkic`), mantendo **zero PII** e status explícito `REVISAO_HUMANA_PENDENTE`.
  5. **Evolução pedagógica recomendada (próximo ciclo):** adicionar metadado explícito de **arco temático** (`arcId`/`arcGoalPt`) conectando módulos A1→C1 (ex.: *Sobrevivência → Vida Urbana → Trabalho & Carreira → Cultura & Debate → Domínio Acadêmico*) e revisar manualmente o balanceamento de exercícios `dictation` vs `story` em `A2/B1`.
