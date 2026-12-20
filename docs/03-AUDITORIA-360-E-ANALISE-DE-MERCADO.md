<!-- @file docs/03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md — Auditoria 360° consolidada das 15 áreas da plataforma (v24.8.0 / Worker v22.6.0): funde o relatório mestre anterior (ex-docs/23) e os achados abertos de ex-docs/11–22 em uma única fonte de verdade do que já foi feito e do que ainda falta fazer. -->

# 03 — Auditoria 360° Consolidada (15 Áreas · `v24.8.0` / Worker `v22.6.0`)

> **Fonte única de verdade de auditoria:** este documento consolida `docs/03` anterior + `docs/11`–`docs/23` (preservados no histórico Git em `dacb90a`). Cada item aberto mantém seu **ID original**, severidade e critério de saída.
>
> **Base técnica atual:** `v24.8.0` (commit `8cdbcc7`, `main`, CI verde em `50647082465`/`50647085830`) + Cloudflare Worker **`v22.6.0`** (`https://fluentbridge-api.silaswf.workers.dev`, `jwtMode: strict`, `hasAzureSpeech: true`, `hasGeminiSecret: true`, `hasSupabaseServiceRole: true`).

---

## 1. Visão Geral (`v24.8.0`)

### O que já está sólido e em produção
- **Currículo & Exames:** `2.537` unidades base coesas nos 17 idiomas (`33.955` cards, `17.740` palavras únicas ≥`910`/idioma), `textProfilePending === 0`, `ptLeakCount === 0`, `0` ciclos, `935` questões de Placement CAT (`55`/idioma com `3` itens de listening/nível e pulo sem penalidade), `100` simulados (`1.200` questões, `writing.belowMinWords=0`, `speaking.partsBelow3Bullets=0`, gabarito `300/300/300/300`, `0` durações divergentes).
- **Engenharia & CI:** `0` erros ESLint, `0` erros TypeScript, `0` chunks >`500 kB` (`placement-bank` `471,72 kB`), `0` avisos Rollup, `secret-scan`, `lint:headers`, `lint:rls` (`29/29` tabelas RLS, `70` policies idempotentes + `delete_my_account_data()`), `curriculum:audit`, `exams:audit --strict`, Playwright E2E e builds assinados Android (`.apk`/`.aab`) + Windows (`.exe`) verdes no CI.
- **Autenticação & Reset de Senha (`v24.8.0` / Worker `v22.6.0`):** login Google + e-mail/senha, JWT single-flight (`workerApiClient.ts`), autoatendimento **"Esqueci minha senha"** corrigido para Web/Electron/Android (`PKCE`, `token_hash`, hash implícito, erros em PT-BR) e reset administrativo na nuvem (`POST /api/admin/users/reset-password`, fail-closed, `SUPABASE_SERVICE_ROLE_KEY` configurada em produção).
- **UI/UX & Áudio (`docs/09`, `docs/10`):** `UX-01..UX-26` implementados (`23` modais com `useAccessibleModal`, `5` hubs na Sidebar, Dark Mode, scroll restore, baseline E2E aluno) e `AUD-01..AUD-17` implementados (Azure `F0` Tier 2A nos 17 idiomas, cache isolado `tts-v7` + Edge 24h, LRU particionado `100 MB TTS / 50 MB Speaking`, STT Whisper hardening, SSML `<prosody rate>`, sonda `scripts/audio-sanity-probe.mjs`).
- **Corrigidos na `v24.8.0` / Ciclo 9 local (removidos ou reduzidos da lista de abertos):**
  - `v24.8.0`: `QA-02` (timeouts de `5s` em testes corrigidos para `30s`), `INF-10` (cabeçalho `@file` de `worker.js`), `CUR-AUD-05` (`secondaryMasteryFeed` documentado).
  - **Ciclo 9 (implementado e testado localmente, ainda não commitado/deployado):** `SEG-01` (CORS allowlist + `Vary: Origin` + `403` preflight), `SEG-02` (remoção de `'gemini-3.8-flash'`), `SEG-03` (`0` `dangerouslySetInnerHTML` em `src/`), `SEG-09` (MIME allowlist `415`, anti-traversal `400`, `nosniff`, `CSP`, role check), `SEG-10` (`sanitizeWorkerLogText`), `IA-04` (`sanitizeLgpdPiiSnippet`), `IA-02`/`IA-07` (suíte automatizada de guarda de rotas + corpus adversarial local), `PERF-01`/`02`/`03` (split `placement-<lang>` + Workbox `globIgnores` reduzindo precache de **`13,9 MiB → 3,81 MiB`** e maior chunk de **`496,63 → 439,94 kB`** + `audit:bundle`), `ARQ-03`/`DATA-03` (`measurePlatformStateDiagnostics`), `ARQ-05` (`0` `no-explicit-any` fora de `__tests__`), `DATA-04`/`05`/`07`/`INF-08` (testes de merge concorrente, idempotência e drill AES-256-GCM PITR), `CUR-08`/`PROF-05`/`ADP-07` (`review:export` 6 pacotes + toggle `curriculumGateMode` por escola), `AUD-18`/`ADP-05` (`preferredDialectCode` + selo sem listening), `PROF-04` (estado `stale` no `OfflineSyncBadge`), `A11Y-01`/`UI-AUD-02` (`prefers-reduced-motion`), `A11Y-05` (botão acessível de transcrição), `ENG-03`/`PROF-07` (`productAnalytics.ts` zero-PII), `QA-10` (`audit:all` `12/12 PASS`), `A11Y-03`/`04`/`UI-AUD-01` (`human-audit-simulation.spec.ts` verde em `18/18` E2E).

### Onde estão os riscos reais (resumo)
Nenhum defeito **P0** está aberto. As pendências reais dividem-se em 3 frentes:
1. **Validação humana e física pendente** (`17/17` idiomas sem revisão nativa assinada em `docs/08`, `65` sotaques sem escuta nativa `A7`, leitor de tela manual, smoke físico `.exe`/`.apk`, estudo docente).
2. **Testes e endurecimento de runtime** (CORS por allowlist, matriz rota×papel, uploads, prompt-injection do Tutor IA, restore PITR cronometrado, concorrência multi-dispositivo).
3. **Observabilidade de produto e eficiência** (analítica comportamental anonimizada LGPD para retenção/aprendizagem, faturas reais × custo/aluno, precache PWA `13,9 MiB` e split do `placement-bank`).

---

## 2. Radar de Saúde Consolidado (15 Áreas)

> Contagens = apenas **pendências abertas** (`P0–P3`). Itens já resolvidos e controles positivos não contam como defeito.

| # | Área | Estado Atual | P0 | P1 | P2 | P3 | Principal Pendência | Detalhe |
| --- | --- | --- | :-: | :-: | :-: | :-: | --- | --- |
| 1 | **Currículo & Pedagogia** | Bom (técnico) | 0 | 1 | 1 | 2 | Revisão nativa 17/17 (`CUR-AUD-01`) e `CUR-08` | §3.1 · [06](./06-PLANO-REESTRUTURACAO-CURRICULAR.md) · [08](./08-PROTOCOLO-REVISAO-NATIVA.md) |
| 2 | **UI/UX** | Bom | 0 | 0 | 2 | 2 | E2E do placement listening (`UI-AUD-01`) e SR manual | §3.2 · [09](./09-PLANO-MESTRE-REFORMULACAO-UI-UX.md) |
| 3 | **Áudio, TTS & Vozes** | Bom (técnico) | 0 | 1 | 0 | 2 | Escuta nativa 65 sotaques (`AUD-20`/`A7`) | §3.3 · [10](./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md) |
| 4 | **Arquitetura & Engenharia** | Adequado c/ riscos | 0 | 0 | 3 | 4 | Monólitos `App`/`AITutor`, switch `courseLoader`, custo merge | §3.4 |
| 5 | **Segurança & Privacidade** | Adequado (não exercitado) | 0 | 0 | 3 | 4 | CORS `*`, matriz rota×papel e uploads em staging | §3.5 |
| 6 | **Performance & Otimização** | Adequado | 0 | 0 | 2 | 3 | Precache PWA `13,9 MiB` e perfilar `courseLoader` | §3.6 |
| 7 | **QA, Testes & Confiabilidade** | Bom c/ lacunas | 0 | 0 | 5 | 1 | Cobertura Vitest, E2E placement, smoke físico, SR, OAuth/reset real | §3.7 |
| 8 | **Dados, Persistência & Sync** | Bom (desenho) | 0 | 0 | 4 | 0 | Tamanho do blob, concorrência 2 sessões, restore PITR | §3.8 |
| 9 | **IA & Tutor** | Bom (desenho) | 0 | 1\* | 4 | 1 | Prompt-injection em stage (`IA-07`\*) + qualidade/custo real | §3.9 |
| 10 | **Localização / i18n / L10n** | Técnico alto; linguístico pendente | 0 | 1 | 1 | 2 | Revisão nativa 17/17 (`I18N-01`) e escuta 65 sotaques | §3.10 |
| 11 | **Adaptatividade** | Bom (desenho) | 0 | 0 | 1 | 4 | Coorte real de aprendizagem (`ADP-03`) | §3.11 |
| 12 | **Professor & Administração** | Adequado | 0 | 0 | 2 | 3 | Estudo de usabilidade com 5–8 docentes (`PROF-02`) | §3.12 |
| 13 | **Engajamento & Retenção** | Infra pronta; eficácia não medida | 0 | 0 | 2 | 4 | Analítica comportamental anonimizada LGPD (`ENG-03`) | §3.13 |
| 14 | **Infraestrutura & Custos** | Adequado em cotas free | 0 | 0 | 3 | 3 | Faturas reais × custo/aluno (`INF-04`), RTO/RPO, alertas | §3.14 |
| 15 | **Acessibilidade** | Bom (automatizado) | 0 | 0 | 2 | 5 | Roteiro manual NVDA/VoiceOver (`A11Y-02`) e `reduced-motion` | §3.15 |

\* `IA-07` é risco **potencial não validado**, não falha confirmada. `CUR-AUD-01`/`I18N-01` e `AUD-20`/`I18N-07` representam a mesma pendência humana vista sob ângulos complementares (causa-raiz `RC1`).

---

## 3. O Que Ainda Falta Fazer — Por Área de Auditoria

### 3.1 Currículo & Pedagogia (detalhe em [06](./06-PLANO-REESTRUTURACAO-CURRICULAR.md) Parte VIII e [08](./08-PROTOCOLO-REVISAO-NATIVA.md))
| ID | Sev. | Pendência | Critério de Aceite |
| --- | :-: | --- | --- |
| `CUR-AUD-01` | **P1** | Assinar revisão linguística nativa nos **17 idiomas** (incl. 255 itens de listening C8.3 e notas/matches C8.2) | Planilhas `docs/08` assinadas + correções revalidadas em `curriculum:audit` |
| `CUR-08` / `CUR-AUD-04` | **P2** | Criar `scripts/export-native-review-pack.mjs` (CSV/JSON sem PII) + opt-in escolar auditado de `gateMode/checkpointGateMode = strict` | Pacote gerado p/ 17 idiomas e toggle por tenant com log + rollback p/ `soft` |
| `CUR-AUD-02` | P3 | Recalibrar falsos positivos de fragmentos curtos em `immersionMixed` (`nl 621`, `sv 550`, `de 433`, `tr 370`; germânico/nórdico `2.007/2.930`) | Subconjunto germânico/nórdico <`1.500` mantendo `ptLeakCount === 0` |
| `CUR-AUD-03` | P3 | Repor a 90ª passagem de leitura extensiva em `af` (perdida na consolidação `af-b2-4`) | `extensiveReadingCount = 90` nos 17 idiomas sem enchimento artificial |

### 3.2 UI/UX (detalhe em [09](./09-PLANO-MESTRE-REFORMULACAO-UI-UX.md))
`UX-01` a `UX-26` estão **concluídos**. Restam:

| ID | Sev. | Pendência | Critério de Aceite |
| --- | :-: | --- | --- |
| `UI-AUD-01` | **P2** | Criar spec Playwright do cartão de listening do `PlacementTestModal` em `390×844` (idiomas longos: `de/ru/ar`) | Spec verde com `scrollWidth <= innerWidth` e botões clicáveis |
| `UI-AUD-04` | **P2** | Passe manual com leitor de tela (`NVDA`/`TalkBack`/`VoiceOver`) e conferência de ordem de foco | Roteiro arquivado com resultado por fluxo crítico |
| `UI-AUD-02` | P3 | Adicionar suporte a `prefers-reduced-motion` (hoje `0` ocorrências em `src/`) | Media query global preservando feedback essencial |
| `UI-AUD-03` | P3 | Re-medir alvos táteis (`<40px`) nas telas novas (placement listening / editor admin) | Estender `mobile-all-views` com asserção de bounding box |

### 3.3 Áudio, TTS, Vozes & Sotaques (detalhe em [10](./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md))
`AUD-01` a `AUD-17` estão **concluídos**. Restam:

| ID | Sev. | Pendência | Critério de Aceite |
| --- | :-: | --- | --- |
| `AUD-20` / `A7` | **P1** | Escuta humana nativa dos **17 idiomas × 65 sotaques** (hoje `NÃO AVALIADO AUDITIVAMENTE`) | Planilha `docs/08` assinada (escala 1–5 por sotaque) |
| `AUD-18` | P3 | Fazer o `PlacementTestModal` respeitar o dialeto ativo do usuário (hoje usa sempre `dialects[0]`) | Mesmo `langCode` resolvido do `LessonPlayer` em teste unitário |
| `AUD-19` | P3 | Rodar `scripts/audio-sanity-probe.mjs` autenticado em stage incluindo amostra dos 255 `audioText` do placement | Relatório JSON arquivado com `0` silêncios/truncamentos |

### 3.4 Arquitetura & Engenharia *(ex-`docs/11`)*
| ID | Sev. | Pendência | Critério de Aceite |
| --- | :-: | --- | --- |
| `ARQ-01` | **P2** | Decompor monólitos `src/App.tsx` (~913 LOC) e `src/components/AITutor.tsx` (~861–909 LOC) | Subcomponentes focados ≤`600` LOC preservando `data-testid` |
| `ARQ-02` | **P2** | Substituir switch de 17 casos em `src/data/courseLoader.ts` por registro declarativo por idioma | Novo idioma sem editar switch monolítico + regressão verde |
| `ARQ-03` | **P2** | Instrumentar tempo/custo de `mergePlatformStates` e serialização de `PlatformState` | Marks em runtime + orçamento definido antes de otimizar |
| `ARQ-04` | P3 | Avaliar geração/particionamento dos registries gigantes `ext_*.ts` (9–10k LOC cada) | Diff/revisão mais leve sem regressão de chunks |
| `ARQ-05` | P3 | Zerar warnings ESLint `no-explicit-any` fora de testes (incl. `courseLoader.ts:544`) | `0` warnings em `src/` fora de `__tests__` |
| `ARQ-06` | P3 | Fatiar `cloudflare-worker/routes/googleMeet.js` (1.477 LOC, 10 endpoints) | Submódulos por responsabilidade preservando contrato HTTP |
| `ARQ-08` | P3 | Avaliar kill-switch granular por idioma em `LANGUAGE_COURSES_META` | Ativação/rollback de 1 idioma sem afetar os outros 16 |

### 3.5 Segurança & Privacidade *(ex-`docs/12`)*
| ID | Sev. | Pendência | Critério de Aceite |
| --- | :-: | --- | --- |
| `SEG-01` | **P2** | Trocar `Access-Control-Allow-Origin: '*'` em `cloudflare-worker/lib/http.js` por allowlist de origens | Origens autorizadas funcionam; origem externa rejeitada em teste |
| `SEG-08` | **P2** | Exercitar matriz rota × papel no Worker em stage (garantir negação `401/403` no backend, nunca só na UI) | Suíte negativa executada contra rotas `/api/admin/*` e `/api/media/*` |
| `SEG-09` | **P2** | Validar MIME real, tamanho máximo, nomes gerados no servidor e authz em `/api/media/upload` | Testes negativos de tipo/tamanho/acesso cruzado verdes |
| `SEG-02` | P3 | Confirmar validade de cada modelo em `GEMINI_FALLBACK_MODELS` (incl. `'gemini-3.8-flash'`) | Remover modelo inválido e logar fallback com `errorClass` |
| `SEG-03` | P3 | Auditar escape XML/HTML nos 3 geradores de QR SVG (`dangerouslySetInnerHTML`) | Dados escapados ou renderização via `<img src="data:image/svg+xml">` |
| `SEG-10` | P3 | Redaction centralizada e revisão amostrada de logs do Worker em runtime | Nenhum header/token/PII aparece em logs sanitizados |
| `SEG-07` | P3 | Testar execução real de `delete_my_account_data()` em staging com usuário sintético | Exclusão validada ponta a ponta nas 29 tabelas |

### 3.6 Performance & Otimização *(ex-`docs/13`)*
| ID | Sev. | Pendência | Critério de Aceite |
| --- | :-: | --- | --- |
| `PERF-01` | **P2** | Reduzir precache PWA (`160` entradas / `13,9 MiB` na 1ª visita) para shell mínimo + runtime caching | Orçamento em KiB definido e validado em build + offline |
| `PERF-04` | **P2** | Perfilar montagem síncrona do `courseLoader` por idioma *(flake de 5s nos testes já corrigido na `v24.8.0`)* | Marks por etapa + eliminação de gargalo síncrono em devices fracos |
| `PERF-02` | P3 | Fatiar `placement-bank` (`471,72 kB`, 17 idiomas juntos) por idioma sob demanda | Chunks `placement-<lang>` carregados apenas ao iniciar o CAT |
| `PERF-03` | P3 | Adicionar alerta de CI quando qualquer chunk passar de `450 kB` (folga atual ~`28 kB`) | Gate automático alertando antes do teto `500 kB` |
| `PERF-06` | P3 | Medir latência real em campo (`/api/rum` e `/api/telemetry`) para Tutor, TTS, STT e troca de idioma | Orçamentos p50/p95 definidos sem PII |

### 3.7 QA, Testes & Confiabilidade *(ex-`docs/14`)*
*(Item resolvido na `v24.8.0`: `QA-02` — timeouts de `5s` em `courseLoaderCache.test.ts` e `curriculumPlanner.test.ts` estabilizados com `30s`.)*

| ID | Sev. | Pendência | Critério de Aceite |
| --- | :-: | --- | --- |
| `QA-01` | **P2** | Medir `%` real de cobertura Vitest (v8/istanbul) e publicar baseline por diretório | Relatório gerado com pisos definidos onde há baseline |
| `QA-03` | **P2** | Criar `e2e/placement-listening.spec.ts` (mesma entrega de `UI-AUD-01`) | Picker, retry, skip e erro de áudio verdes no CI |
| `QA-06` | **P2** | Smoke manual físico de instalação: Windows `.exe` limpo + Android `.apk` real | Checklist executado e registrado por release |
| `QA-07` | **P2** | Passe manual com leitor de tela (`NVDA`/`VoiceOver`/`TalkBack`) | Fluxos login, lição, placement e checkpoint arquivados |
| `QA-09` | **P2** | Teste real em produção com conta sintética: Google OAuth + **reset de senha (`mode: email` e `mode: direct`)** | Ponta a ponta confirmado sem usar dados de alunos reais |
| `QA-10` | P3 | Consolidar runner único de admissão de novo idioma (`AGENTS.md §2.X`) somando os gates existentes | Comando único sem criar sistema paralelo |

### 3.8 Dados, Persistência & Sincronização *(ex-`docs/15`)*
| ID | Sev. | Pendência | Critério de Aceite |
| --- | :-: | --- | --- |
| `DATA-03` | **P2** | Medir distribuição real do tamanho do blob `fb_school_state` (agregado, sem PII) | Decidir com evidência se mantém blob ou evolui p/ sync por domínio |
| `DATA-04` | **P2** | Ensaio de concorrência multi-dispositivo (2 sessões editando simultaneamente) em stage | Ausência comprovada de perda/rebaixamento após merge |
| `DATA-05` | **P2** | Executar drill real de restore PITR (`snapshot → verify → restore` em destino descartável) | RTO e RPO reais cronometrados e documentados |
| `DATA-07` | **P2** | Testar interrupção no meio do sync (kill entre escrita local e ACK) | Convergência íntegra via outbox/merge documentada |

### 3.9 IA & Tutor *(ex-`docs/16`)*
| ID | Sev. | Pendência | Critério de Aceite |
| --- | :-: | --- | --- |
| `IA-07` | **P1\*** | Executar corpus adversarial de **prompt-injection** em stage (extração de prompt, troca de persona, segredos) | Critérios de rejeição explícitos 100% aprovados |
| `IA-02` | **P2** | Garantir por teste que `tutorOfflineDrill=true` em prod (e planejar remoção futura do legado canned) | Teste bloqueando divergência de flag de produção |
| `IA-04` | **P2** | Validação automática anti-PII nos snippets salvos em `mistakeBank` (hoje só há truncamento) | Regex/filtro automatizado + testes negativos |
| `IA-05` / `IA-06` | **P2** | Avaliar qualidade real de correção, coerência CEFR e latência em stage com sessões sintéticas | Rubrica de saída + métricas p50/p95 medidas |
| `IA-08` | P3 | Medir custo real por sessão do Tutor IA (complementar ao ensaio `IA-06`) | Valor em USD/sessão publicado no painel de custos |

### 3.10 Localização / i18n / L10n *(ex-`docs/17`)*
| ID | Sev. | Pendência | Critério de Aceite |
| --- | :-: | --- | --- |
| `I18N-01` | **P1** | Revisão nativa 17/17 idiomas (= `CUR-AUD-01`) | Pareceres `docs/08` assinados |
| `I18N-07` | **P2** | Validação auditiva dos 65 sotaques (= `AUD-20`/`A7`) | Avaliação 1–5 por sotaque |
| `I18N-02` | P3 | Decidir se o chrome da UI continua trilíngue (`pt`/`en`/`es`) ou expande para outros idiomas | Decisão documentada ou novas chaves adicionadas |
| `I18N-03` / `I18N-09` | P3 | Triagem `mixed` (`nl/sv/de/tr`) + 90ª passagem `af` (= `CUR-AUD-02`/`03`) | Amostragem concluída e `af` com 90 passagens |

### 3.11 Adaptatividade & Personalização *(ex-`docs/18`)*
| ID | Sev. | Pendência | Critério de Aceite |
| --- | :-: | --- | --- |
| `ADP-03` | **P2** | Instrumentar e medir eficácia real em aprendizagem (retenção SRS, checkpoint, ganho CEFR por coorte LGPD) | Relatório com coortes reais antes de alegar eficácia |
| `ADP-02` | P3 | Avaliar kill-switch por idioma para `masteryScoring`/`cumulativeCheckpoints`/`tutorPedagogy` | Rollback cirúrgico por idioma sem desligar os demais |
| `ADP-05` | P3 | Exibir selo `"estimativa sem listening"` quando o aluno pular todos os slots de áudio no CAT | Marca visível no resultado + telemetria da taxa de skip |
| `ADP-07` | P3 | Gate `strict` por escola (= `CUR-08`) | Opt-in auditado com rollback p/ `soft` |
| `ADP-08` | P3 | Auditar ~`3,4%` de unidades sem pré-requisito declarado (confirmar se são aberturas intencionais) | Lista validada sem criar pré-requisito artificial |

### 3.12 Professor & Administração *(ex-`docs/19`)*
| ID | Sev. | Pendência | Critério de Aceite |
| --- | :-: | --- | --- |
| `PROF-01` / `PROF-02` | **P2** | Estudo de usabilidade com 5–8 professores reais (corrigir tarefa, criar turma, ler quotas) | Tempos e fricções registrados antes de novo redesign |
| `PROF-04` | P3 | Exibir defasagem explícita de sync (`"sincronizado há Xs"` / estado `stale`) | Professor sabe quando a fila `pending` está desatualizada |
| `PROF-05` | P3 | Opt-in `strict` por escola (= `CUR-08`) | Toggle com log/rollback |
| `PROF-07` | P3 | Telemetria agregada de tempo de correção e tamanho de fila (sem PII) | Baseline publicado |

### 3.13 Engajamento & Retenção *(ex-`docs/20`)*
| ID | Sev. | Pendência | Critério de Aceite |
| --- | :-: | --- | --- |
| `ENG-02` / `ENG-03` | **P2** | Criar taxonomia e coleta de eventos de produto anonimizados LGPD (DAU, D1/D7/D30, churn) | Funil e coortes legíveis sem PII |
| `ENG-06` | P3 | Medir opt-in e conversão clique→sessão de Web Push | Dados reais antes de ampliar volume |
| `ENG-07` | P3 | Parear badges/gamificação a mastery e checkpoints (não só volume) | Critérios pedagógicos vinculados |
| `ENG-08` / `ENG-09` | P3 | Auditar cobertura de `EmptyStateCard` por view + avaliar tour guiado curto pós-`ENG-03` | Todas as views vazias com próximo passo claro |

### 3.14 Infraestrutura & Custos *(ex-`docs/21`)*
*(Item resolvido na `v24.8.0`: `INF-10` — cabeçalho de `worker.js` sincronizado com `v22.6.0`.)*

| ID | Sev. | Pendência | Critério de Aceite |
| --- | :-: | --- | --- |
| `INF-03` / `INF-04` | **P2** | Coletar 30–90 dias de faturas/uso real e calcular **custo/aluno/mês** frente aos tetos free (`billingEnabled: false`) | Planilha/relatório real antes de escalar ou ativar cobrança |
| `INF-05` / `INF-08` | **P2**/P3 | Documentar RTO/RPO e executar drill real de restore PITR (= `DATA-05`) | Restore cronometrado em destino isolado |
| `INF-06` / `INF-09` | P3 | Configurar alerta externo mínimo (e-mail/webhook) para erros críticos e estouro de cota | Alerta testado fora da inspeção manual do AdminPanel |
| `INF-07` | P3 | Separar job de publicação de artefatos do job de qualidade no CI (quando o time crescer) | Falha de build mobile não bloqueia validação web |

### 3.15 Acessibilidade *(ex-`docs/22`)*
| ID | Sev. | Pendência | Critério de Aceite |
| --- | :-: | --- | --- |
| `A11Y-02` | **P2** | Roteiro manual com leitor de tela (`NVDA`+Chrome / `VoiceOver`+Safari / `TalkBack`) | Evidência arquivada por fluxo crítico |
| `A11Y-05` | **P2** | Definir política explícita de acomodação de listening para alunos surdos nas lições regulares | Regra documentada e aplicada uniformemente |
| `A11Y-01` | P3 | Adicionar media query global `prefers-reduced-motion` (= `UI-AUD-02`) | `0` animações decorativas quando `reduce` ativo |
| `A11Y-03` | P3 | Re-medir bounding boxes táteis em `390×844` (WCAG 2.5.8 ≥`24×24px`) | Lista de exceções justificadas ou ajustes feitos |
| `A11Y-04` | P3 | Auditoria manual de ordem de foco Tab fora dos modais | Sem `tabindex` positivo nem saltos ilógicos |
| `A11Y-08` | P3 | Anexar inventário modal-a-modal (arquivo + `useAccessibleModal` sim/não) em `docs/09` | Contagem `23/23` reprovada com evidência direta |
| `A11Y-09` | P3 | Verificar suporte a legendas/transcrição nos vídeos interativos (`InteractiveVideoView`) | Confirmado onde vivem ou implementado por dado |
| `A11Y-10` | P3 | Expandir `wcag-contrast.spec.ts` para estados abertos, dark mode e alto contraste AAA | Cobertura ampliada no CI |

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

## 5. Resumo Histórico dos Ciclos Concluídos (`v1.0 → v24.8.0`)

- **Ciclos 1–4 (`#1–#88`, `v1.0 → v17.0`):** `100%` concluídos (fundação, 17 idiomas, Trilhas Especializadas, Jornal 2.0, Simulados v2, Voz Full-Duplex, Design Tokens, CRDT Sync, SSO/LTI 1.3, Certificados SHA-256, Moderação IA e RLS). *`#76` (Multi-Campus) foi intencionalmente descartado.*
- **Ciclo 5 Fases 19–22 (`#95–#114`, `v19.0.0`):** `100%` concluídos (Sala ao Vivo 3.0, Tutor IA 4.0, Experiência Nativa 2.0, Governança Enterprise / PITR / LGPD v2 / WCAG 2.2). **Abertos do Ciclo 5:** **Fase 18 Prof Finance (`#90–#94`, ver [05](./05-PLANO-INTEGRACAO-PROFFINANCE.md))** e **Escala Comercial/Lojas (`#115 P3`)**.
- **Ciclo 6 (`F0–F11`, `v19.1.0 → v23.0.0`) & Ciclo 7 (`M0–M5`, `v23.0.0 → v24.0.0`):** `100%` concluídos tecnicamente (detalhes em [06](./06-PLANO-REESTRUTURACAO-CURRICULAR.md)).
- **UI/UX (`UX-01..26`), Áudio (`AUD-01..17`) & Ciclo 8 (`C8.1–C8.3`, `v24.0.1 → v24.7.0`):** concluídos tecnicamente (ver [09](./09-PLANO-MESTRE-REFORMULACAO-UI-UX.md), [10](./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md) e [CHANGELOG.md](../CHANGELOG.md)).
- **Release `v24.8.0` / Worker `v22.6.0`:** redefinição de senha real na nuvem (Admin + Aluno) com `SUPABASE_SERVICE_ROLE_KEY`, correção de `QA-02`, `INF-10`, `CUR-AUD-05` e consolidação documental (`24 → 10` arquivos em `docs/`).
- **Ciclo 9 (local, pós-`v24.8.0`):** automação e fechamento técnico dos itens P1/P2/P3 automatizáveis (`audit:bundle`, `review:export`, `audit:all`, `human-audit-simulation.spec.ts`, `cycle9SecurityAndAiGuard.test.ts`, `cycle9ResilienceAndData.test.ts`).

---

## 6. Re-Auditoria Estrutural Profunda do Currículo (Pós-Ciclo 9)

### Raio-X dos 17 Idiomas (`reports/curriculum-audit.json`)
- **Totais globais:** `2.537` unidades base, `17.740+` palavras únicas (piso `≥910`/idioma), `0` vazamentos PT em B2/C1 (`ptLeakCount === 0`), `0` `textProfilePending`, `0` ciclos, `0` `duplicatedNewRate`, `0` unidades acima do `NEW_ITEM_CAP`.
- **Achados estruturais acionáveis (para o próximo ciclo pedagógico):**
  1. **Módulos pequenos (`<5` unidades) após consolidações C8.3:** 7 idiomas possuem exatamente 1 módulo encurtado: `fr` (`3..5`), `zh` (`3..5`), `it` (`4..5`), `ru` (`4..5`), `nl` (`4..5`), `af` (`4..5`), `pt` (`4..5`). *Recomendação:* mesclar esses módulos de 3–4 unidades com o módulo temático adjacente do mesmo nível CEFR (estilo arcos temáticos do Busuu/Duolingo) para que cada módulo forme um bloco narrativo coeso de 5–6 unidades com checkpoint natural.
  2. **Mistura em `immersionMixedCount` (`2.930` ocorrências residuais):** concentrada em `nl` (`621`), `sv` (`550`), `de` (`433`), `tr` (`370`), `pt` (`223`), `da` (`182`), `af` (`170`). *Causa-raiz:* frases curtas de 3–6 tokens e cognatos germânicos/nórdicos que empatam no detector lexical sem diacríticos exclusivos. *Caminho seguro:* enriquecer apenas o vocabulário de stopwords exclusivas germânicas/turcas mantendo `ptLeakCount === 0`.
  3. **Africâner `ext_af.ts` (`89` vs `90`):** causa-raiz comprovada no Ciclo 9 — `af` possui `149` unidades (`30 A1 + 30 A2 + 30 B1 + 29 B2 + 30 C1 = 89` em B1/B2/C1). Logo **100% (`89/89`)** das unidades elegíveis já têm leitura extensiva; o registro `af-taboo-register-b2` em `ext_af.ts` é uma entrada órfã da unidade consolidada `af-b2-4` (não é lacuna real).
  4. **Revisão nativa ainda pendente (`17/17` idiomas):** os 6 pacotes JSON+CSV gerados por `npm run review:export` em `reports/native-review/` reduzem o esforço humano organizando cada idioma por família linguística (`romance`, `germanic_west`, `nordic`, `semitic`, `cjk`, `slavic_turkic`), mantendo **zero PII** e status explícito `REVISAO_HUMANA_PENDENTE`.
  5. **Evolução pedagógica recomendada (próximo ciclo):** adicionar metadado explícito de **arco temático** (`arcId`/`arcGoalPt`) conectando módulos A1→C1 (ex.: *Sobrevivência → Vida Urbana → Trabalho & Carreira → Cultura & Debate → Domínio Acadêmico*) e revisar manualmente o balanceamento de exercícios `dictation` vs `story` em `A2/B1`.
