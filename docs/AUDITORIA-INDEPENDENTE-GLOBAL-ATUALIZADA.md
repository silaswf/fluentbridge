<!-- @file docs/AUDITORIA-INDEPENDENTE-GLOBAL-ATUALIZADA.md — Auditoria Global Independente completa (2026-12-29, FluentBridge Academy v26.3.0 / Worker v23.3.0, commit 001b9f0) com metodologia em 2 estágios, sondas Stage/Produção, investigação SQL 42601, auditoria individual dos 17 idiomas e contra-auditoria independente. -->

# Auditoria Global Independente Atualizada — FluentBridge Academy (`29/12/2026`)

> **Veredito final:** **`NÃO APTA`** (com 9 bloqueadores críticos `P0` e 26 problemas altos `P1` confirmados após contra-auditoria independente, além de desalinhamento ativo entre o código no repositório e as versões publicadas em Produção e Stage).
>
> **Natureza desta missão:** 100% diagnóstico e documentação (modo somente leitura). Nenhum arquivo de código-fonte, banco de dados, configuração de nuvem, segredo ou ambiente publicado foi alterado durante esta auditoria.
>
> **Documentos complementares:**
> - Visão para o responsável pelo produto e catálogo completo em duas camadas dos 60 problemas: **[RELATORIO-MESTRE-SAÚDE-PLATAFORMA.md](./RELATORIO-MESTRE-SAÚDE-PLATAFORMA.md)**
> - Plano de correção priorizado por fases (`A → E`): **[PLANO-CORRECAO-POS-AUDITORIA-GLOBAL.md](./PLANO-CORRECAO-POS-AUDITORIA-GLOBAL.md)**
> - Matriz histórica completa das Ondas 0–3: **[AUDITORIA-INDEPENDENTE-POS-ONDAS-0-A-3.md](./AUDITORIA-INDEPENDENTE-POS-ONDAS-0-A-3.md)**
> - Registro oficial de conformidade Google OAuth (`29/12/2026`): **[02-ARQUITETURA-NUVEM-E-PLATAFORMAS.md](./02-ARQUITETURA-NUVEM-E-PLATAFORMAS.md)**

---

## 1. Resumo em Linguagem Simples (Como ler este documento)

Esta auditoria foi feita como se o FluentBridge Academy estivesse sendo avaliado por uma equipe externa contratada antes de receber milhares de estudantes pagantes. Não partimos da ideia de que "tudo que está documentado como pronto funciona". Fomos diretamente ao código, aos arquivos do banco de dados, aos servidores de apoio, aos textos de aula dos 17 idiomas, aos simulados e aos testes automáticos.

O resultado mostrou um contraste importante:

- **Por fora, o painel de testes parece excelente:** todos os 875 testes unitários, os 75 testes de navegador e o compilador passaram sem erros.
- **Por dentro, existem falhas sérias que os testes atuais não enxergam:** há brechas que permitem falsificar certificados e ler dados confidenciais de escolas, falhas que quebram a avaliação de fala e a escrita em japonês/chinês/árabe/hebraico, simulados oficiais preenchidos com listas repetidas de palavras nos 17 idiomas, e versões desatualizadas rodando na internet.

Este documento apresenta **as provas técnicas** que sustentam o Relatório Mestre, sempre explicando o significado prático de cada descoberta.

---

## 2. Metodologia, Escopo e Regras de Proteção

A auditoria seguiu um processo independente em **duas camadas de verificação**:

1. **Estágio 1 — Descoberta e 6 auditorias especializadas em paralelo:**
   - Segurança, autenticação, Google OAuth, privacidade (LGPD) e banco de dados (SQL/RLS).
   - Arquitetura do frontend (parte visual), contratos do backend (servidores de apoio), sincronização offline, performance, desktop (Electron) e mobile (Android/Capacitor).
   - Pedagogia, currículo e conteúdo real dos **17 idiomas** + simulados + placement + certificação.
   - Tutor com Inteligência Artificial, áudio, síntese de voz (TTS), reconhecimento de fala (STT), pronúncia e proteção de custos de serviços externos.
   - Experiência do estudante (UX/UI), honestidade dos indicadores da interface, acessibilidade (WCAG 2.2 AA) e internacionalização (I18n/L10n).
   - Reconciliação histórica de todos os requisitos originais das **Ondas 0, 1, 2 e 3**, qualidade real da suíte de testes e coerência documental.
2. **Estágio 2 — Contra-auditoria independente (2 contra-auditores):**
   - Cada achado crítico (`P0`) e os principais altos (`P1`) foram contestados e relidos diretamente no código por agentes separados, com o objetivo de eliminar falsos positivos, ajustar severidades exageradas ou brandas e encontrar falhas que passaram despercebidas na primeira passagem (**falsos negativos**).
3. **Sondas e execuções somente leitura:**
   - Execução real de `tsc`, `eslint`, `lint:headers`, `lint:rls`, `audit:all`, `curriculum:audit`, `exams:audit --strict`, `audit:bundle`, `npm test` (Vitest), `npx playwright test`, `node --check` (Worker e Electron), `npm audit` e 10 sondas HTTP leves (`GET`/negativas sem auth) contra Stage e Produção.
4. **Proteções respeitadas rigorosamente (§20):**
   - Nenhuma alteração em código-fonte, banco de dados, secrets, credenciais ou deploys.
   - Nenhum valor de segredo, senha ou token exibido neste relatório.
   - Nenhum teste de carga agressivo ou chamada paga massiva de IA.

---

## 3. Baseline Exato do Repositório (`29/12/2026`)

| Item | Valor Real Verificado |
| --- | --- |
| Branch atual | `main` (`origin/main`) |
| Commit SHA completo | `001b9f058ad3efea540895f93516710680d3a729` |
| Tag | `v26.3.0` |
| Último commit | `001b9f0` (`feat(v26.3.0): complete technical roadmap (opt-in leagues §22, 17/17 lexical packs, Web Push reminders, i18n teacher/admin, exams bundle split & modularization) + Worker v23.3.0`, 47 arquivos alterados) |
| Working tree inicial | `M test-results/.last-run.json` (Playwright altera arquivo rastreado porque `test-results/` não está no `.gitignore`) e `?? .kilo/` (diretório não rastreado) |
| Versão do App no código (`package.json`) | `v26.3.0` |
| Versão do Worker no código (`cloudflare-worker/lib/version.js`) | `v23.3.0` |
| Stack principal | React `^19.0.0`, Vite `^6.2.0`, TypeScript `^5.7.3`, Electron `^35.7.5`, Capacitor `^7.0.1` |
| Schema do banco (`supabase_schema.sql`) | Seções `1–22` (`31` tabelas, `91` políticas declaradas) |
| Branch `origin/stage` | Commit `bd042ae` (`v24.3.0` / Worker `v22.4.0`), **30 commits atrás de `origin/main`** |
| Últimos workflows GitHub Actions | `v26.3.0` (run `52543260818`) e `main` (run `52543253511`) em `2026-12-29` — **`success`** (`build-android-apk.yml`) |
| Histórico de segredo em `gerar-apk.bat` | Commit histórico `3278243` ainda contém senha antiga de keystore no histórico Git (removida do HEAD em `a6821b4`); rotação humana permanece obrigatória (`INF-NEW-01`) |

---

## 4. Evidências Objetivas Executadas (`29/12/2026`)

| Comando Executado | Resultado | Saída / Medição Real | Limitação / Ponto Cego Descoberto |
| --- | :---: | --- | --- |
| `npx tsc --noEmit` | ✅ EXIT 0 | `0` erros de tipagem | Não valida regras de negócio nem SQL |
| `npm run lint` (`eslint .`) | ✅ EXIT 0 | `0` erros, `0` warnings | Não detecta bugs de lógica ou acessibilidade dinâmica |
| `npm run lint:headers` | ✅ EXIT 0 | `870` arquivos OK | Só verifica `src/` e `cloudflare-worker/` (ignora `scripts/`, `e2e/`, `electron/`, `docs/`) |
| `npm run lint:rls` | ✅ EXIT 0 | `31` tabelas, `91` políticas, `12` multi-tenant | Usa `list.some(...)`; não verifica `USING (true)` fora das 12 tabelas nem `storage.objects`; não checa `search_path`/`REVOKE` em `SECURITY DEFINER` |
| `npm run audit:all` | ✅ EXIT 0 | `PASS=18 WARN=0 FAIL=0 PENDING=0`, `25/25` modais | Não roda no CI; usa `fs.existsSync` em 4 checagens; ignora modais inline dentro de `*Panel.tsx` e `LessonCompletionSummary` |
| `npm run curriculum:audit` | ✅ EXIT 0 | `17` idiomas, `2.537` unid., `34.179` cards, `17.964` palavras únicas, `0` sem `isRecycled`, `0` vazamentos PT B2/C1 | Não detecta listas de substantivos, frases repetidas, cláusulas de inglês em A1–B1 nem erros gramaticais árabes |
| `npm run exams:audit -- --strict` | ✅ EXIT 0 | `100` exames, `1.200` questões, `0,00%` PT B2/C1, gabarito `300/300/300/300` | Não detecta repetição literal (`153/208` passagens repetem frases até `18×`) nem listas de substantivos (`186/208`) |
| `npm run audit:bundle` | ✅ EXIT 0 | `329` chunks (`34,25 MiB`), `0` > `500 kB`, maior `ext_nl` `439,94 kB`, SW precache `13` entradas / `1,17 MiB` | Não alerta sobre `curriculum-idioms-slang` (`214 kB`) no preload inicial nem sobre `328` arquivos `.js.map` em `dist/assets/` |
| `npm test` (Vitest) | ✅ EXIT 0 | `145/145` arquivos, `875/875` testes em `119,86s` (`0` skips) | Cobertura V8 real: **`48,50%` linhas / `38,52%` branches**; **`0%`** em `App`, `LessonPlayer`, `AITutor`, `LearningPath`, `TeacherStudio`, `MockExamHub`, `PlacementTestModal`, `CommunityHub`, `SecurityCompliancePanel`, `translate.js`, `youtubeStudy.js`; `23` arquivos usam `readFileSync` frágil (subiu de `14`) |
| `npx playwright test` | ✅ EXIT 0 | `75/75` testes em `4m53s` | Apenas **Chromium desktop** (sem WebKit/iOS Safari ou Firefox), autenticação 100% mockada (`e2e/helpers/auth.ts`), `0` PNGs de baseline visual |
| `node --check` (Worker + Electron) | ✅ EXIT 0 | Sintaxe válida em todos os `.js` e `.cjs` | Apenas sintaxe, não executa rotas nem app desktop |
| `npm audit --omit=dev` | ✅ EXIT 0 | `0` vulnerabilidades em dependências web de produção | — |
| `npm audit` (completo) | ⚠️ EXIT 1 | **`14` vulnerabilidades (`10` moderadas, `4` altas)** | Inclui `electron ^35.7.5`, `@electron/packager`, `extract-zip`, `tar` — o `electron` vai **embarcado no instalador `.exe`** de produção |

### Por que todos os testes ficaram verdes mesmo com 9 problemas críticos (`P0`)?

Em termos simples: os testes verificam se o aplicativo abre, se as peças encaixam e se algumas regras isoladas funcionam com dados de mentira (**mocks**). Eles **não** simulavam:
- Um usuário comum tentando falsificar um certificado no servidor real (`POST /api/certificates/register`).
- Um aluno consultando diretamente o banco de dados real com as permissões do Supabase (`public.schools`, `live_sessions`, `storage.objects`).
- Um estudante japonês ou chinês tentando digitar uma redação sem espaços em `writing_free`.
- Um estudante árabe, hebraico ou japonês usando o microfone real em `Speaking`.
- Uma pessoa lendo um simulado de verdade para perceber se o texto faz sentido ou é uma lista repetida de substantivos.

---

## 5. Auditoria de Stage e Comparativo com Produção (Sondas Read-Only `29/12/2026`)

Foram executadas 10 sondas HTTP leves (sem alterar dados e sem credenciais) contra Stage e Produção:

| Sonda | Alvo | HTTP | Tempo | Resultado / Observação |
| --- | --- | :---: | :---: | --- |
| `STAGE_WEB_ROOT` | `https://stage.fluentbridge.pages.dev/` | `200` | `1247 ms` | HTML raiz servido corretamente |
| `STAGE_WEB_VER` | `https://stage.fluentbridge.pages.dev/version.json` | `200` | `335 ms` | **`version: "26.0.0"`** (`2026-12-21`) |
| `STAGE_WRK_HEALTH` | `https://fluentbridge-api-staging.silaswf.workers.dev/api/health` | `200` | `574 ms` | **`version: "23.0.0"`**, `accentCount: 65`, `expose-headers` presente |
| `STAGE_WRK_MEDIA_UNAUTH` | `GET /api/media/private/test.mp3` (sem auth) | `401` | `47 ms` | Rejeitado corretamente (`auth_required`) |
| `STAGE_WRK_BILLING_UNAUTH` | `POST /api/billing/webhook` (sem assinatura) | `503` | `131 ms` | Fail-closed (`webhook_secret_not_configured`) |
| `STAGE_WRK_TUTOR_UNAUTH` | `POST /api/gemini-tutor` (sem auth) | `401` | `61 ms` | Rejeitado corretamente (`missing_bearer`) |
| `STAGE_WRK_TTS_UNAUTH` | `GET /api/tts?lang=en-US&text=hello` (sem auth) | `401` | `43 ms` | Rejeitado corretamente (`missing_bearer`) |
| `STAGE_WRK_ADMIN_UNAUTH` | `GET /api/admin/quotas` (sem auth) | `401` | `54 ms` | Rejeitado corretamente (`auth_required`) |
| `PROD_WEB_VER` | `https://fluentbridge.pages.dev/version.json` | `200` | `210 ms` | **`version: "26.1.3"`** (`2026-12-21`) — **3 versões atrás da `main`!** |
| `PROD_WRK_HEALTH` | `https://fluentbridge-api.silaswf.workers.dev/api/health` | `200` | `177 ms` | **`version: "23.1.1"`** — **2 versões atrás da `main` e desalinhado do Web!** |

### Diagnóstico de Desalinhamento de Ambientes (`AUD-P1-01`)

- **Código no repositório (`main`):** App `v26.3.0` / Worker `v23.3.0`.
- **Produção Web:** **`v26.1.3`** — ou seja, **os usuários na web ainda NÃO receberam** as 9 correções de segurança da `v26.1.4`, nem o isolamento por aluno (§21) da `v26.2.0`, nem as entregas da `v26.3.0`!
- **Produção Worker:** **`v23.1.1`** (da `v26.1.4`), diferente da versão Web `v26.1.3`.
- **Stage Web/Worker:** congelado em **`v26.0.0` / `v23.0.0`**.
- **Branch Git `origin/stage`:** congelada em `bd042ae` (`v24.3.0` / `v22.4.0`), **30 commits atrás de `main`**.

---

## 6. Investigação SQL Obrigatória (`ERROR: 42601: syntax error at or near "drop"`)

### Explicação acessível

Houve um erro histórico ao rodar um comando de remoção de regra de segurança (`DROP POLICY IF EXISTS "fb_school_state_authenticated_scoped" ON public.fb_school_state;`) no editor do Supabase. Como o erro dizia `"syntax error at or near 'drop'"`, poderia parecer que o comando `DROP` estava escrito errado.

**Nossa investigação provou que o comando `DROP POLICY IF EXISTS` no arquivo atual está perfeitamente válido.** No PostgreSQL, quando aparece um erro "perto de drop", quase sempre significa que o comando **imediatamente anterior** foi colado sem o ponto e vírgula (`;`) no final — fazendo o banco ler dois comandos grudados como se fossem uma frase só.

### Prova técnica

- Inspecionadas todas as **479 instruções** de nível superior e todos os **32 blocos `$$`** (64 delimitadores balanceados) de `supabase_schema.sql` (`001b9f0`, 2.861 linhas).
- As 3 ocorrências de `drop policy if exists "fb_school_state_authenticated_scoped" on public.fb_school_state;` (linhas **24**, **1556** e **1900**) estão em minúsculas, com ponto e vírgula no comando anterior, sem BOM UTF-8, sem aspas inteligentes e sem caracteres invisíveis.
- Verificados todos os 7 commits históricos que tocaram nessa regra (`a6821b4`, `4b689de`, `05f1ca7`, `5698870`, `2f4374b`, `51948e9`, `001b9f0`) e o arquivo removido `20261221_section19_security_hardening.sql`: **nenhuma versão commitada** usou maiúsculas (`DROP POLICY`) como no erro reportado — confirmando que o `42601` ocorreu em uma colagem/edição manual parcial no Supabase SQL Editor sem `;` na instrução anterior.

### Problemas REAIS descobertos em `supabase_schema.sql` (`AUD-P1-07` e `AUD-P3-02`)

Embora o erro `42601` não exista no arquivo atual, a inspeção linha a linha revelou **3 problemas reais de execução/idempotência**:

1. **Crash `ERROR: 23514` ao reexecutar o script em banco com dados dos 17 idiomas:** a Seção 8 (`L372-380`) estreita `profiles_active_language_check` e `assignments_language_code_check` para apenas **8 idiomas**, e a Seção 10 (`L483-491`) para **12 idiomas**, antes de a Seção 11 (`L723-751`) voltar a permitir os 17 idiomas. Em qualquer banco que já tenha alunos em `ar`, `nl`, `af`, `sv`, `tr`, `he`, `nb`, `da` ou `pt`, reexecutar o arquivo inteiro falha na Seção 8.
2. **Corte §21.7 sem trava de verificação (`L2734, 2743`):** executar o arquivo completo de ponta a ponta roda imediatamente `migrate_legacy_school_snapshot_to_isolated()` e também a Seção `21.7` (que remove `cloud_sync_member` de `fb_school_state`), ignorando o aviso de esperar `verify_isolated_state_migration()` com zero e-mails órfãos e o deploy do `v26.2.0`.
3. **Seção 16 duplicada (`L669-697` e `L1317-1345`)** e referência antecipada à tabela `public.subscriptions` em §10 (`L661` antes de §12 `L781`).

---

## 7. Auditoria Individual dos 17 Idiomas (Currículo, Exercícios & Simulados)

> *Os números abaixo foram obtidos executando em modo somente leitura o próprio carregador curricular e os bancos de simulados/placement no commit `001b9f0`.*

| Idioma | Unid. (A1–C1) | Palavras únicas (Total · A1/A2/B1/B2/C1) | `lex12` adic./recicl. | `optionBalancer` (EN em não-EN) | `spot_error` `indexOf` / trocas | `paraphrase` mecânico | `picture_choice` `idx===0` | Simulados c/ "sopa de palavras" | Principais falhas linguísticas e pedagógicas encontradas |
| --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | --- |
| **en** | 146 | **1.047** (230/276/287/296/307) | 24/11 | 73 (0) | 13 | 86/90 (95,6%) | 56/56 (100%) | **17** | `en-v4-b1-7` destaca `on` em `Everyone`; IELTS/Cambridge cheios de listas de 20 substantivos; fala C1 aprova dizendo só `"the"`. |
| **es** | 150 | **1.005** (229/272/260/284/286) | 7/1 | 59 (0) | **59** | 82/90 (91,1%) | 60/60 (100%) | **4** | Pior taxa de `indexOf` (`es-a2-5` destaca `a` em `las`, TTS lê `"lens"`); `dele-sim-4` repete lista 4×; DELE C1 termina em `"Palabra. Palabra."`. |
| **fr** | 148 | **1.074** (248/272/281/293/286) | 9/0 | 53 (**14**) | 4 | 87/90 (96,7%) | 58/58 (100%) | **4** | `fr-a1-10` `"Enfermeiro, without any change..."`; `fr-a2-8` destaca `par` em `part` (TTS lê `"pourt"`). |
| **it** | 149 | **929** (228/270/275/279/281) | 11/0 | 40 (**13**) | **29** | 88/90 (97,8%) | 59/59 (100%) | **15** | 15/16 textos CILS/CELI repetidos até 5× sem vírgula; 29 corrupções `a` dentro de palavra. |
| **de** | 150 | **1.075** (241/277/273/293/286) | 10/0 | 49 (**12**) | 0 | 88/90 (97,8%) | 60/60 (100%) | **16** | 100% dos textos Goethe/TestDaF com listas repetidas (até 11×); `ext_de.ts` repete frase-modelo em 30/90 unidades. |
| **pt** | 149 | **1.330** (280/339/326/346/349) | 10/7 | **122** (**84**) | 3 | 88/90 (97,8%) | 59/59 (100%) | **8** | Maior léxico, mas 84 cláusulas trocadas (`pt-a1-1` inglês + português); `pt-exp-b1-8` destaca `são` em `sessão` (TTS `"sesé"`). |
| **ru** | 149 | **1.118** (247/264/265/274/274) | 11/1 | 46 (**6**) | **35** | **90/90 (100%)** | 59/59 (100%) | **8** | `torfl-sim-3` repete lista agramatical **11×**; erro `мосаика` (correto `мозаика`); opções truncadas em `ext_ru_b1b2`; `ru-a2-8` TTS `"Кнаартира"`. |
| **ja** | 150 | **1.030** (228/265/280/286/301) | 25/8 | 86 (**16**) | 120 trocas | **90/90 (100%)** | 60/60 (100%) | **8** | **`P0`**: `writing_free` impossível de concluir; **90/90** `ext_ja` com espaços artificiais e Mad-Libs (B1/B2/C1); **133/147** falas quebradas por NFD dakuten; `34` falas zeram por 1 char; Romaji como IPA. |
| **zh** | 148 | **964** (220/265/281/282/295) | 10/0 | 68 (**12**) | 120 trocas | **90/90 (100%)** | 58/58 (100%) | **8** | **`P0`**: `writing_free` impossível de concluir; **90/90** `ext_zh` com espaços artificiais e **zero pontuação chinesa**; **141** falas zeram por 1 char; `不错→没错` falso erro; Pinyin como IPA. |
| **ar** | 150 | **1.180** (242/257/255/265/277) | 30/12 | 66 (**37**) | 6 | **90/90 (100%)** | 60/60 (100%) | **8** | **9+ erros gramaticais MSA** em `lexicalExpansion_ar.ts` (gênero, tanwīn, iḍāfa, preposição); **100/100** falas quebradas por harakat; 37 opções misturando árabe + inglês; opções truncadas em `ext_ar`. |
| **he** | 150 | **1.269** (248/252/281/279/264) | 14/9 | 72 (**43**) | mutila `\p{M}` | **90/90 (100%)** | 60/60 (100%) | **8** | **`P0`**: **60/60** falas A1–A2 zeram com niqqud; ditado omite limpeza de niqqud; `he-a2-26` mutila palavra para `כְּשֶׁיָּצָעםָ`; 43 opções com cláusula em inglês; `VocabIntroStep` exclui `'he'`. |
| **nl** | 149 | **998** (221/248/282/269/289) | 14/2 | 54 (**9**) | 5 | **90/90 (100%)** | 59/59 (100%) | **8** | `nl-v5-a1-1` `"Azul, together with the rest of the group."`; `nl-a2-1` troca possessivo `zijn` por verbo `is`. |
| **af** | 149 | **1.068** (251/274/289/292/308) | 6/0 | 67 (**19**) | 2 | **89/89 (100%)** | 60/60 (100%) | **8** | 19 cláusulas em inglês; vazamento holandês `"fruit"` em vez de `"vrugte"` no simulado Taaltoets. |
| **sv** | 150 | **1.067** (230/266/267/273/280) | 12/2 | 65 (**19**) | 8 | **90/90 (100%)** | 60/60 (100%) | **8** | `sv-a2-9` falso erro (`är→var`); Swedex menciona `"körsbär"` (cerejas) em biblioteca de ferramentas. |
| **tr** | 150 | **934** (212/237/294/240/308) | 10/3 | 72 (**18**) | 4 | **90/90 (100%)** | 60/60 (100%) | **8** | Trocas `ve↔veya` e `bir↔bu` mudam significado; distrator fora do tema (`tr-a1-2`); 18 cláusulas em inglês. |
| **nb** | 150 | **919** (185/190/252/271/281) | 9/1 | 57 (**22**) | 11 | **90/90 (100%)** | 60/60 (100%) | **8** | **Menor vocabulário único (919)**; `nb-a2-17` falso erro (`er→var`); 22 cláusulas em inglês. |
| **da** | 150 | **957** (189/243/294/214/301) | 12/7 | 62 (**21**) | 9 | **90/90 (100%)** | 60/60 (100%) | **8** | `da-a2-1` falso erro (`er→var`); 21 cláusulas em inglês; PD3 repetido 4–5×. |

**Resumo quantitativo dos simulados oficiais (`AUD-P0-04`):**
- `4` arquivos de enriquecimento (`96` passagens `readingText`): `74/96` com repetição literal (até `18×`), `84/96` com listas de ≥12 vírgulas.
- `8` arquivos base (`exams*.ts`, `112` passagens `passageText`): `79/112` com repetição literal (até `18×`), `102/112` com listas de ≥12 vírgulas.
- **Total combinado: `153/208 (73,6%)` passagens com repetição literal e `186/208 (89,4%)` com "sopa de palavras".**

---

## 8. Relatório da Contra-Auditoria Independente (§18)

Dois contra-auditores independentes reexaminaram os achados do Estágio 1 diretamente nos arquivos-fonte (`001b9f0`).

### 8.1 Tabela de Vereditos

| Achado Original | Sev. Inicial | Veredito da Contra-Auditoria | Prova Técnica / Ajuste |
| --- | :---: | :---: | --- |
| Cards customizados (`voc-vid-*`) apagados | P0 | **PARCIALMENTE CONFIRMADO (`P0 → P1`)** | `compactPlatformStateForStorage` (`storage.ts:774-792`) **não** apaga `voc-vid-*` porque `nextReviewAt` é preenchido. O culpado real é `mergeLoadedLanguageVocab` (`storage.ts:725-750`, `App.tsx:469-476, 343`), que torna os cards invisíveis e os apaga no reload/troca de idioma. Consolidado em **`AUD-P1-02`**. |
| `POST /api/certificates/register` sem auth | P0 | **CONFIRMADO (`P0`)** | `worker.js:524-530` e `certificates.js:74-115` sem JWT, sem limites, sobrescrevem `certificates/index.json`. **`AUD-P0-01`**. |
| `public.schools` vaza chaves/configs | P0 | **CONFIRMADO (`P0`)** | `schools_read_member_or_admin` (`L927-930`) + colunas sensíveis (`L1028-1046`) + `GRANT SELECT` (`L1974`); nenhuma seção posterior revoga colunas. **`AUD-P0-02`**. |
| `/api/stt` `Array.from` 4 MB OOM | P0 | **CONFIRMADO (`P0 → P1`)** | Confirmado no caminho de fallback (`stt.js:125`), disparável por silêncio, mas protegido por JWT + rate limit + cota diária. Consolidado em **`AUD-P1-14`**. |
| SQL `23514` re-run, `42601` inexistente, policies legadas | P1 | **PARCIALMENTE CONFIRMADO** | `23514` confirmado (§8 `L372-380`, §10 `L483-491`); `42601` não existe no arquivo; `live_sessions` e `storage.objects` nunca removidas; correção: `assignments_select_all` **foi** removida em §19.8 (`L1792`), mas sem policy substituta para alunos (alunos ficam com 0 linhas!). **`AUD-P0-03`** / **`AUD-P1-07`**. |
| Ligas §22 DoS + vazamento XP vitalício | P1 | **CONFIRMADO (`P1`)** | Cast `::integer` sem validação (`L2833-2836`) e `ELSE xp` (`L2829-2834`). **`AUD-P1-06`**. |
| FSRS apagado + `isolatedSync` CAS/attendance | P1 | **CONFIRMADO (`P1`)** | `storage.ts:461-471, 738-748`, `stateMerge.ts:57-68`, `isolatedSync.ts:380-385, 581, 1404-1410, 1468-1473`. **`AUD-P1-03`** / **`AUD-P1-04`**. |
| Web Push, `/api/voice-session`, `/api/tts` cota, Android | P1 | **CONFIRMADO (`P1`, c/ 2 nuances)** | `public/sw.js` tem handler `push`, mas `VitePWA` (`generateSW`) sobrescreve `dist/sw.js` deixando 0 listeners; Azure Tier 2A tem cota diária de chars, mas `/api/tts` nunca chama `checkPersistentDailyQuota` para Gemini/Deepgram. **`AUD-P1-11..13, 15`**. |
| Electron OAuth/redirect + `328 .js.map` | P1 | **CONFIRMADO (`P1`)** | Verificados `electron/main.cjs:30-38, 134-142, 209, 222, 229` e `328` arquivos `.js.map` em `dist/assets/`. **`AUD-P1-10`** / **`AUD-P1-24`**. |
| `QA-NEW-02` falsamente validado | P1 | **CONFIRMADO (`P1 → P2`)** | `synthetic-health-check.mjs:25-39` e `load-test-worker.mjs:39-44, 94` sem `Authorization`. **`AUD-P2-01`**. |
| Simulados com "sopa de palavras" | P0 | **CONFIRMADO (`P0`, escopo ampliado)** | Além das 96 passagens de enrichment, todos os 8 arquivos base (`exams*.ts`, 112 passagens) estão afetados (`153/208` repetição literal). **`AUD-P0-04`**. |
| `writing_free` CJK impossível | P0 | **CONFIRMADO (`P0`, escopo ampliado)** | Além de `LessonPlayer.tsx:550-553` + `LessonFooterBar.tsx:213`, `WritingStepView.tsx:174, 215` trava envio ao professor. **`AUD-P0-05`**. |
| `extensive_reading` pula Q2–Q4 | P0 | **CONFIRMADO (`P0 → P1`)** | `LessonFooterBar.tsx:167-183` é código morto; `handleNext` não bloqueia. Ajustado para `P1` pois abas inline Q1–Q4 em `ExtensiveReadingStepView.tsx:157-189` ainda funcionam manualmente. **`AUD-P1-18`**. |
| `masteryEngine.similarity()` quebra fala | P0 | **CONFIRMADO (`P0`, escopo ampliado)** | Confirmados `"the" → 1.0`, CJK 0%, Hebraico 60/60 0% — **mais** 100/100 Árabe e 133/147 Japonês! **`AUD-P0-06`**. |
| Botão "Sem microfone" sempre reprova | P0 | **CONFIRMADO (`P0`)** | Sem campo de texto, chama `onManualSpeakingComplete()` vazio, sempre `incorrect`/0 XP. **`AUD-P0-07`**. |
| `optionBalancer` + `distractorEnricher` + CJK ext | P0 | **PARCIALMENTE CONFIRMADO (`P0`)** | **Correção de atribuição:** `distractorEnricher.ts` **não** cola cláusulas nem injeta inglês — somente `optionBalancer.ts` faz isso. Tudo mais confirmado e ampliado (`ext_ja_b1b2` B2 e `ext_ja_c1`). **`AUD-P0-08`** / **`AUD-P0-09`**. |
| `picture_choice` `idx===0` + label visível | P1 | **CONFIRMADO (`P1`)** | Linha ativa exata: `courseCohesion.ts:1161-1217` (`correctIndex: 0`) e `PictureChoiceStepView.tsx:138-140`. **`AUD-P1-19`**. |
| `LessonCompletionSummary`, `SettingsModal`, `CommunityHub`, `SecurityCompliancePanel`, `OfflineSyncBadge` | P1 | **CONFIRMADO (`P1`)** | Todos confirmados + extra: `SecurityCompliancePanel.tsx:218` retorna `true` sempre que `cloudConfigured === true` mesmo com `relationalReady === false`. **`AUD-P1-22`**. |
| High-Contrast AAA, `tUi` 11/164, `TutorComposer`, `tutorOfflineDrill`, `callGeminiJsonStream` | P1 | **CONFIRMADO (`P1`)** | Todos confirmados com linhas e contagens exatas. **`AUD-P1-16, 17, 25, 26`**. |
| `lexicalExpansion_ar.ts` + ordem `courseLoader.ts` | P1 | **CONFIRMADO (`P1`)** | 9+ erros reais de árabe MSA confirmados; `FLAGSHIP_LEX_LOADERS` roda após `enrichCourseCohesion` e `applyExerciseMixInjections`. **`AUD-P1-21`**. |

### 8.2 Falsos Negativos Críticos Descobertos na Contra-Auditoria

1. **Electron `Origin: "null"` bloqueado com `HTTP 403` no Worker (`AUD-P1-10`):** apps `file://` enviam `"null"` no cabeçalho `Origin`, rejeitado por `cloudflare-worker/lib/http.js:27-35`.
2. **100/100 falas de Árabe + 133/147 falas de Japonês quebradas por `\p{M}` / NFD em `masteryEngine.ts:348-352` e `tutorOfflineDrill.ts:199-205` (`AUD-P0-06`).**
3. **Todos os 8 arquivos base `exams*.ts` também contêm "sopa de palavras" (até `18×` repetição literal) (`AUD-P0-04`).**
4. **Inserção direta de certificados forjados via Supabase `certificate_verifications_auth_write` (`supabase_schema.sql:1236-1242`) (`AUD-P0-01`).**
5. **Sobrescrita de `videos/*` e `images/concepts/*` por qualquer aluno no R2 (`media.js:138-153`) (`AUD-P1-08`).**
6. **Crash HTTP 500 garantido em `DELETE /api/google-meet/delete-event?eventId=abc` sem body + webhook fail-open (`googleMeet.js:778-803, 912-915`) (`AUD-P1-08`).**
7. **PITR pede `'audit_logs'` em vez de `'admin_audit_logs'` + omite 16 tabelas + perde metadados no `reencrypt` (`AUD-P1-24`).**
8. **`WritingStepView.tsx:174, 215` trava envio CJK ao professor e `SecurityCompliancePanel.tsx:218` dá falso verde com `cloudConfigured` (`AUD-P0-05`, `AUD-P1-22`).**

---

## 9. Divergências Documentação × Realidade

Além do código, grande parte da documentação anterior ficou congelada entre `v19.0.0` e `v25.0.0`, gerando afirmações falsas ou contraditórias (`AUD-P2-14`):
- `README.md`, `docs/01`, `docs/02` e `public/privacidade.html`/`termos.html` ainda anunciam **`LTI 1.3`** (quando `routes/lti.js` foi rebaixado na `v26.1.4` para um stub fail-closed sem OIDC/JWT/AGS/NRPS).
- `docs/01` e `docs/02` ainda citam hash legado **`fbh1:`** (removido na Onda 0 em favor de PBKDF2 `fbp2:`).
- `docs/03` ainda afirma **"Nenhum defeito P0 está aberto"** (refutado por 9 P0s reais).
- `docs/02:253` e `docs/06:1463` dizem `"no read/list calendar"`, o que deixou de ser verdade na `v26.1.4` (`GET /api/google-meet/events`).
- `AGENTS.md:543` ainda cita `tts/v6/` (atual `tts/v7/`).
- `SETUP_MOBILE_DESKTOP_SUPABASE.md` cita `Electron 34`, `29/70` RLS e o script inexistente `npm run electron:dev`.

*(Os documentos `docs/02`, `docs/04`, `docs/06`, `docs/AUDITORIA-SEGURANCA.md`, `docs/AUDITORIA-INDEPENDENTE-POS-ONDAS-0-A-3.md` e `docs/README.md` foram atualizados nesta sessão para refletir o estado real e a aprovação Google OAuth de `29/12/2026`. Demais ajustes em `README.md`, `docs/01`, `docs/03`, `public/privacidade.html` e `SecurityCompliancePanel.tsx` estão rastreados no plano de correção como `AUD-P2-14` / `AUD-P1-22`.)*

---

## 10. Limitações (`Não Verificáveis Localmente`) e Declaração Final

### Não verificável sem acesso externo / dispositivos físicos
1. Estado real aplicado no Postgres do Supabase de produção (`wyonvrrcdoikrspbpeis.supabase.co`), incluindo se §19, §21.7, §22 e `pg_cron` estão ativos.
2. Segredos e plano real do Cloudflare Worker (`REQUIRE_SUPABASE_JWT`, `ADMIN_EMAILS`, `GOOGLE_WEBHOOK_TOKEN`, `GOOGLE_REFRESH_TOKEN`, `PITR_ENCRYPTION_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `ALERT_WEBHOOK_URL`, Free vs Paid CPU/subrequests).
3. Políticas de ciclo de vida (Lifecycle Rules) e volume real no bucket R2.
4. Comportamento real de áudio/microfone, OAuth, notificações e WebView em dispositivos físicos Android e Windows.
5. Revisão linguística por falantes nativos (`0/17`), escuta dos 65 sotaques (`0/65`) e leitores de tela reais (`NVDA`, `VoiceOver`, `TalkBack`).
6. Comprovante documental oficial da aprovação Google OAuth (`29/12/2026`), confirmada pelo responsável pelo projeto, ainda não anexado ao repositório.

### Declaração Final

**Classificação: `NÃO APTA`**

O FluentBridge Academy possui uma base arquitetural ampla, 17 idiomas estruturados, zero dependências circulares, bom fatiamento de bundle web e 0 vulnerabilidades em dependências web de produção. **Entretanto**, com **9 bloqueadores críticos `P0`** (incluindo falsificação de certificados, vazamento de configurações de escolas, falha de isolamento cross-school de áudios/aulas, simulados oficiais corrompidos nos 17 idiomas, quebra de escrita e fala em idiomas não-latinos, botão acessível "Sem microfone" sempre reprovando e cláusulas erradas em inglês no meio de opções A1–B1), **26 problemas altos `P1`** e **desalinhamento ativo entre repositório (`v26.3.0`) e Produção (`v26.1.3`/`v23.1.1`)**, a plataforma **não está apta** para ser declarada saudável ou pronta para escala comercial antes da conclusão das Fases A e B (e itens críticos da Fase C) do **[PLANO-CORRECAO-POS-AUDITORIA-GLOBAL.md](./PLANO-CORRECAO-POS-AUDITORIA-GLOBAL.md)**.
