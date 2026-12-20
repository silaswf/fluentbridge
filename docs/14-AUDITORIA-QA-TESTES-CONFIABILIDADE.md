<!--
@file docs/14-AUDITORIA-QA-TESTES-CONFIABILIDADE.md — Auditoria de garantia de qualidade (QA): suítes Vitest/Playwright, gates executáveis, flakiness conhecida e lacunas de cobertura verificável da base v24.7.0. Documento de auditoria somente-leitura; não altera código nem substitui evidência de execução em tempo real.
@description Inventaria testes unitários/integração/E2E e scripts de gate, classifica achados QA-01… com status epistêmico e severidade, e propõe plano de evolução por fases com critérios de aceite mensuráveis.
@exports Resumo executivo, inventário, matriz área→testes, achados, plano de evolução, pendências de validação
-->

# Auditoria QA — Testes e Confiabilidade

> **Data:** 2026-12-16 · **Base:** v24.7.0 (`37d5174`, branch `main`) · **Escopo:** suítes automatizadas (`src/**/__tests__`, `e2e/`), scripts de auditoria/gates, workflow de CI e limites do que a evidência registrada prova. · **Metodologia:** inspeção estática do repositório + relatórios/CI já registrados da entrega v24.7.0; **nenhum teste novo foi executado nesta auditoria** além dos resultados já documentados — contagens de arquivos foram re-verificadas por leitura/glob locais. · **Limitações:** sem ferramenta de cobertura percentual executada; sem teste em dispositivo físico; sem passe manual de leitor de tela; sem sessão OAuth real de aluno em produção (ver §5).

> Escala de severidade: **P0** bloqueia release/dados · **P1** degrada funcionalidade central · **P2** lacuna de confiabilidade/observabilidade relevante · **P3** melhoria de processo · **P4** cosmético/documental.
> Status: **Confirmado** (evidência direta) · **Indício** (sinal forte, sem prova completa) · **Hipótese** (possível, não demonstrado) · **Não validado** (não executado/observado nesta auditoria).

## 1. Resumo executivo

A base v24.7.0 apresenta uma das superfícies de teste mais amplas que uma aplicação deste porte costuma ter: **116 arquivos Vitest** em `src/**/__tests__` e **19 specs Playwright** em `e2e/`, com **710 testes verdes** no run registrado da entrega C8.3 (`npx vitest run src --maxWorkers=4`) e CI verde nas duas execuções da entrega (`49725711047` em `main`, `49725720966` na tag). Os gates são **executáveis** (scripts versionados), não apenas documentais: auditorias curricular/exames, lint de `@file`, RLS, typecheck e build fazem parte do pipeline.

Há, porém, três limites que impedem tratar "suíte verde" como sinônimo de confiabilidade total:

1. **Não existe percentual de cobertura medido** nesta auditoria — a amplitude é qualitativa (arquivos/linhas), não uma taxa sobre o código de produção.
2. Existe um **flake conhecido e documentado** em `courseLoaderCache.test.ts` sob paralelismo padrão na máquina de desenvolvimento (Confirmado, mas **não é regressão da C8.3**: passa isolado/com `--maxWorkers=4` e o CI com settings padrão estava verde em `37d5174`).
3. **Experiência real em dispositivo/ambiente** (`.exe`/`.apk` instalados, leitor de tela, OAuth Google de aluno em produção) permanece **Não testado** — suíte automatizada não substitui validação em ambiente real (AGENTS G7).

Conclusão: confiabilidade **automatizada forte**, confiabilidade **de campo não validada**. As recomendações concentram-se em medir cobertura, eliminar o flake na origem e fechar o gap de E2E do placement.

## 2. Inventário

| Ativo | Caminho real verificado | Escala registrada / re-verificada | Papel |
|---|---|---|---|
| Suíte Vitest | `src/**/__tests__/*.test.*` | 116 arquivos (conferido); pacote de evidência registra 18.574 linhas — recontagem local desta auditoria: 18.463 linhas (diferença de método de contagem, ver QA-08) | Unitários + integração de motores, currículo, sync, tutor, worker |
| Specs Playwright | `e2e/*.spec.ts` | 19 specs (conferido); evidência registra 2.852 linhas — recontagem local: 2.833 linhas (QA-08) | E2E de UI/flujos em navegador |
| Specs centrais | `e2e/fluentbridge.spec.ts`, `human-journey.spec.ts`, `curriculum-progression.spec.ts`, `checkpoint-flow.spec.ts`, `tutor-pedagogy.spec.ts`, `mobile-all-views.spec.ts`, `wcag-contrast.spec.ts`, `visual-regression.spec.ts`, `ui-baseline-student.spec.ts` | Presentes (conferido por glob) | Jornada, progressão, checkpoint, tutor, mobile `390×844`, WCAG, regressão visual |
| Specs versionadas | `e2e/v11-axes-ag.spec.ts` … `v19-cycle5-axes2to5.spec.ts` | Presentes | Cobertura por ciclo/feature |
| Gate curricular | `scripts/curriculum-audit.mjs` → `reports/curriculum-audit.json` (`npm run curriculum:audit`) | Executável, exit≠0 em regressão de KPI | Invariantes F0–F7, checkpoints, imersão |
| Gate de exames | `scripts/exams-audit.mjs` → `reports/exams-audit.json` (`npm run exams:audit -- --strict`) | Executável | Simulados/exames por idioma |
| Lint de cabeçalhos | `scripts/check-file-headers.mjs` (`npm run lint:headers`) | 800 arquivos OK (registrado) | Header `@file` obrigatório (AGENTS §1) |
| Lint + tipos + build | `npm run lint` (0 erros, 86 warnings registrados), `npx tsc --noEmit` (0 erros), `npm run build` (0 avisos Rollup) | Registrado na entrega | Qualidade estática e bundle `<500 kB`/chunk |
| CI | `.github/workflows/build-android-apk.yml` (jobs `secret-scan`, `e2e-playwright`, `build-apk`, `curriculum-audit`; `build-windows` em tags) | Runs `49725711047` + `49725720966` completed/success | Bloqueio de merge/tag vermelha |
| Flake conhecido | `src/data/__tests__/courseLoaderCache.test.ts` (`loadLanguageCourseData('en')`, linhas 21–66) | Timeout intermitente de 5 s sob paralelismo padrão local | Ver QA-02 |

Matriz **área funcional → tipos de teste → status** (síntese; detalhe por arquivo está nos caminhos acima):

| Área | Unitário/integração (Vitest) | E2E (Playwright) | Negativo/edge | Status |
|---|---|---|---|---|
| Currículo/planner/vocab | `curriculum.test.ts`, `curriculumPlanner`, `vocabLedger`, `f6f7FullIntegration` (17 idiomas) | `curriculum-progression.spec.ts` | Vazamento PT B2/C1, ciclos, duplicação | Confirmado forte |
| Checkpoint/mastery/scoring | `checkpointEngine/Flow/Reference`, `masteryEngine`, `lessonTelemetry` | `checkpoint-flow.spec.ts` | Reprovação/refazer sem farmar XP | Confirmado |
| Tutor IA | `tutorPromptBuilder`, `tutorMissionRubric`, `tutorSessionScoring`, `tutorOfflineDrill`, `tutorHumanSimulation*` | `tutor-pedagogy.spec.ts` | Negação em missão ("Não quero pedir a conta agora.", `tutorMissionRubric.test.ts:35`) | Confirmado (lógica); qualidade real: ver doc 16 |
| Placement | `placementEngine.test.ts` (picker/skip de listening em nível de engine) | **Sem spec dedicada** | Skip/retry em unidade | **Parcial — QA-03** |
| Sync/dados/migração | `cloudSync`, `migrateState`, `deltaSyncAndOffline`, `rlsPolicies` | Indireto via jornadas | Estado `v0`, tombstones, `reviewed>pending` | Confirmado (lógica); produção: doc 15 |
| UI/mobile/a11y | `ux*.test.tsx`, `p1Components.test.tsx` | `mobile-all-views`, `wcag-contrast`, `ui-baseline-student` | Overflow `390×844` | Confirmado automatizado; screen reader real Não validado |
| Worker/áudio/segurança | `workerRoutes`, `speech*`, `securityHardeningV2221`, `googleComplianceSecurity` | Parcial | Auth retry, quotas, headers | Confirmado (lógica/mock) |

### 2.1 Inventário detalhado das specs Playwright (`e2e/`)

- `e2e/fluentbridge.spec.ts` — fluxo principal da aplicação e smoke de rotas.
- `e2e/human-journey.spec.ts` — jornada humana ponta a ponta do aluno.
- `e2e/curriculum-progression.spec.ts` — progressão curricular e desbloqueios.
- `e2e/checkpoint-flow.spec.ts` — fluxo de checkpoint (responder, reprovar, refazer).
- `e2e/tutor-pedagogy.spec.ts` — pedagogia do Tutor em navegador (lógica mockada de rede).
- `e2e/mobile-all-views.spec.ts` — todas as views em viewport mobile, guarda de overflow.
- `e2e/wcag-contrast.spec.ts` — contraste WCAG AA automatizado.
- `e2e/visual-regression.spec.ts` — regressão visual por screenshots.
- `e2e/ui-baseline-student.spec.ts` — baseline de UI do aluno.
- `e2e/v11-axes-ag.spec.ts` — ciclo v11, eixos A–G.
- `e2e/v12-p1-features.spec.ts` — features P1 da v12.
- `e2e/v13-p2-and-fixes.spec.ts` — P2 e correções da v13.
- `e2e/v14-cycle3-features.spec.ts` — features do Ciclo 3 (v14).
- `e2e/v15-cycle3-p2-features.spec.ts` — P2 do Ciclo 3 (v15).
- `e2e/v16-cycle4-rbac-auth.spec.ts` — RBAC/auth do Ciclo 4 (v16).
- `e2e/v17-cycle4-final.spec.ts` — fechamento do Ciclo 4 (v17).
- `e2e/v18-live-schedule-icon.spec.ts` — live/agenda (v18).
- `e2e/v19-cycle5-axes2to5.spec.ts` — Ciclo 5, eixos 2–5 (v19).
- `e2e/v115-features.spec.ts` — features v11.5.
- Ausência confirmada: nenhuma spec referencia `PlacementTestModal` (busca em `e2e/` = 0 matches) — base do achado QA-03.

### 2.2 Suítes Vitest por domínio (amostra verificada por glob)

- Currículo: `curriculum.test.ts`, `curriculumPlanner.test.ts`, `curriculumAudit.test.ts`, `curriculumBaseline.test.ts`.
- Vocabulário: `vocabLedger.test.ts`, `vocabUnlock.test.ts`, `wordBankA1Coverage.test.ts`, `wordBankCjk.test.ts`.
- Avaliação: `checkpointEngine.test.ts`, `checkpointFlow.test.ts`, `checkpointReference.test.ts`, `masteryEngine.test.ts`.
- Telemetria/scoring: `lessonTelemetry.test.ts`, `examScoring.test.ts`, `examTextProfile.test.ts`, `examV2.test.ts`.
- Leitura/texto: `textProfile.test.ts`, `extensiveReading.test.ts` (+ ondas Authored/B/CD).
- Imersão/idioma: `immersionRules.test.ts`, `languageDetector.test.ts`, `m4ImmersionAudit.test.ts`.
- Exercícios: `exerciseMix.test.ts`, `applyExerciseMix.test.ts`, `courseCohesionMix.test.ts`, `optionBalancer.test.ts`.
- Tutor: ver inventário completo no doc 16 (9+ suítes dedicadas).
- Dados/sync: `cloudSync.test.ts`, `migrateState.test.ts`, `deltaSyncAndOffline.test.ts` (detalhe no doc 15).
- Áudio/voz: `speech.test.ts`, `speechAndAi2.test.ts`, `audioAud01To10/11To17.test.ts`, `audioRetention.test.ts`.
- Segurança/worker: `securityHardeningV2221.test.ts`, `rlsPolicies.test.ts`, `workerRoutes.test.ts`, `googleComplianceSecurity.test.ts`.
- Componentes/UX: `p1Components.test.tsx`, `ux08To12.test.tsx`, `ux13To18.test.tsx`, `ux19To25.test.tsx`, `qaV2401Fixes.test.tsx`.
- Loader/cache: `src/data/__tests__/courseLoaderCache.test.ts` — sede do flake QA-02.
- Integração total: `f6f7FullIntegration.test.ts` carrega os 17 idiomas via dados reais (QA-04).

### 2.3 Gates executáveis e onde rodam

- `npm run curriculum:audit` — `scripts/curriculum-audit.mjs`, saída em `reports/curriculum-audit.json`.
- `npm run exams:audit -- --strict` — `scripts/exams-audit.mjs`, saída em `reports/exams-audit.json`.
- `npm run lint:headers` — `scripts/check-file-headers.mjs`, também roda no job `secret-scan` (`.github/workflows/build-android-apk.yml:34`).
- `npm run lint:rls` — roda no mesmo job (`build-android-apk.yml:37`).
- `npx tsc --noEmit` — gate de tipos (§10/§12, 0 erros).
- `npm run build` — inclui `tsc`; exige 0 avisos Rollup e 0 chunks > 500 kB.
- `npx vitest run src` — suíte unitária; na entrega C8.3 registrada com `--maxWorkers=4`.
- `npx playwright test` — job `e2e-playwright` da CI.
- Workflow único: `.github/workflows/build-android-apk.yml` (nome histórico "Android" apesar de também buildar Windows em tags).

## 3. Achados

| ID | Achado | Evidência | Status | Sev. | Impacto | Recomendação |
|---|---|---|---|---|---|---|
| QA-01 | Sem percentual de cobertura medido; amplitude ≠ taxa de cobertura | Nenhuma ferramenta de coverage executada nesta auditoria; só contagens de arquivos/linhas | Não validado | P2 | Não é possível afirmar "X% coberto" nem priorizar lacunas por risco real | Rodar Vitest coverage (v8/istanbul) em entrega dedicada, publicar por diretório e fixar piso apenas onde houver baseline (sem relaxar thresholds existentes) |
| QA-02 | Flake intermitente em `courseLoaderCache.test.ts` sob paralelismo padrão local | Timeout 5 s documentado repetidamente; passa isolado e com `--maxWorkers=4`; CI padrão verde em `37d5174`; chamadas reais em `src/data/__tests__/courseLoaderCache.test.ts:21` | Confirmado | P2 | Risco de falso-vermelho local corroer confiança na suíte; CI verde não elimina o sintoma | Investigar causa (contenção de workers vs. timeout apertado vs. I/O de loader); corrigir na origem ou isolar o arquivo com justificativa — nunca aumentar timeout silenciosamente sem diagnóstico |
| QA-03 | `PlacementTestModal` sem spec Playwright dedicada | Busca por `PlacementTestModal` em `e2e/`: 0 matches; listening coberto apenas por simulação unitária em `placementEngine.test.ts` | Confirmado | P2 | Fluxo de entrada do aluno (placement + áudio) validado só abaixo da UI; regressão visual/interação pode passar | Criar `e2e/placement-listening.spec.ts` exercitando modal, picker, skip e retry com áudio mockado/controlado |
| QA-04 | Testes sobre dados curriculares **reais** (não fixtures sintéticas triviais) | Suítes usam `loadLanguageCourseData`; `f6f7FullIntegration` carrega os 17 idiomas; auditorias leem dados reais | Confirmado (positivo) | P3 | Alta fidelidade: regressão de conteúdo quebra teste — comportamento desejado | Manter; proteger essas suítes de qualquer afrouxamento de asserção (AGENTS §11.1/G1) |
| QA-05 | Casos negativos/property-style presentes e exigidos por governança | Ex.: rubrica de missão rejeita negação; detector com positivos/negativos; testes de migração `v0` | Confirmado (positivo) | P3 | Suíte prova não apenas "passa no válido", mas "rejeita o inválido" | Manter exigência; adicionar negativos novos junto de cada feature nova (gate de PR) |
| QA-06 | Instalação física de `.exe`/`.apk` em dispositivo limpo = NOT TESTED | Registrado em `docs/09-PLANO-MESTRE-REFORMULACAO-UI-UX.md` e pacote de evidência | Não validado | P2 | Builds de CI verdes não provam instalação/primeira execução em SO real | Smoke manual roteirizado em Windows limpo + Android físico/emulador limpo por release; registrar resultado |
| QA-07 | Passe manual com leitor de tela = NOT TESTED; contraste/overflow cobertos só via automação | `wcag-contrast`/`mobile-all-views` automatizados; nenhum registro de SR nesta auditoria | Não validado | P2 | Automação detecta contraste/overflow, não jornada completa com SR (NVDA/VoiceOver/TalkBack) | Passe SR roteirizado (lição, tutor, placement) com critérios WCAG AA; evidência separada de "teste automatizado aprovado" |
| QA-08 | Divergência menor de contagens entre pacote de evidência e recontagem local | Evidência: 18.574/2.852 linhas; recontagem `(Get-Content).Count`: 18.463/2.833; arquivos conferem (116/19) | Confirmado | P4 | Irrelevante para conclusão; afeta reprodutibilidade de métricas futuras | Padronizar método de contagem nas próximas auditorias e declarar o método |
| QA-09 | Sessão real de aluno com Google OAuth em produção não exercitada | Pacote de evidência: NOT TESTED nesta auditoria | Não validado | P2 | Fluxo auth real (redirect `com.fluentbridge.app://`, callbacks) só provado por mocks/unitários | Validar com conta de teste dedicada em ambiente controlado (sem dados de alunos), nunca com segredos no cliente |
| QA-10 | Gates executáveis cobrem currículo/exames/headers/RLS, mas não há "script de admissão por idioma" único | `curriculum:audit`/`exams:audit` existem; checklist §2.X tem itens `PENDÊNCIA_DE_AUTOMAÇÃO` declarados | Confirmado | P3 | Admissão de idioma novo depende de composição manual de evidências | Consolidar runner único de admissão (soma dos gates existentes) sem criar sistema paralelo (AGENTS G2) |

## 4. Plano de evolução

| Fase | O quê / por quê | Resultado esperado | Dependências | Risco | Aceite | Validação futura |
|---|---|---|---|---|---|---|
| Q1 — Medir | Rodar coverage real e publicar taxa por área (src/utils, components, worker) | Baseline honesto; lacunas priorizáveis por risco | Nenhuma | Baixo | Relatório versionado; nenhum threshold novo sem baseline | `npx vitest run src --coverage` + leitura do relatório |
| Q2 — Desflake | Diagnosticar `courseLoaderCache` (contenção/timeout/loader) e corrigir na origem | Suíte local padrão verde repetidamente (N runs) | Q1 não exigida | Médio (toca loader) | 10 execuções locais padrão sem timeout; CI verde | Re-run local + CI; diff revisado |
| Q3 — Placement E2E | Spec dedicada do modal + listening (picker/skip/retry) | Fecha QA-03 | Áudio controlável em E2E | Baixo | Spec verde em CI `e2e-playwright` | `npx playwright test e2e/placement-listening.spec.ts` |
| Q4 — Campo | Roteiros manuais: install limpo Win/Android, SR, OAuth aluno (conta de teste) | Evidência "ambiente real" separada da automatizada (G7) | Dispositivos/conta teste | Baixo | Checklist assinado por executor com data/versão | Ata de teste manual anexada à release |
| Q5 — Consolidação | Runner único de gates de admissão reaproveitando scripts existentes | Menos composição manual; sem sistema paralelo | Q1–Q3 | Baixo | Um comando roda gates atuais com saída unificada | Execução completa + CI |

## 5. Pendências de validação

- **Implementado:** suítes e gates acima existem no repositório (inspeção direta).
- **Testado automaticamente (registrado, não reexecutado aqui):** 710 testes verdes C8.3 com `--maxWorkers=4`; CI `49725711047`/`49725720966` success; `lint:headers` 800 OK; `tsc` 0; build 0 avisos.
- **Testado manualmente:** não declarado nesta auditoria.
- **Validado em ambiente real:** **Não validado** para item QA-06/07/09 (install físico, leitor de tela, OAuth produção).
- **Não verificado:** cobertura percentual (QA-01); causa-raiz do flake (QA-02) — sintoma confirmado, causa não diagnosticada aqui.
- **Bloqueado/pendente:** Q1–Q5 dependem de entregas futuras autorizadas; nenhuma exige mudança de código nesta auditoria documental.

### 5.1 Detalhamento por pendência

- QA-01 (coverage): desbloqueio = rodar ferramenta e publicar baseline; responsável sugerido: QA/engenharia.
- QA-02 (flake): desbloqueio = diagnóstico de contenção/timeout no loader; aceitar N runs verdes como prova.
- QA-03 (placement E2E): desbloqueio = spec nova com áudio controlado; entra no job `e2e-playwright` existente.
- QA-06 (install físico): desbloqueio = máquina Windows limpa + aparelho Android limpo por release.
- QA-07 (leitor de tela): desbloqueio = roteiro SR (NVDA/JAWS/VoiceOver/TalkBack) com avaliador.
- QA-09 (OAuth real): desbloqueio = conta Google de teste dedicada, sem dados de alunos, em stage/produção controlada.
- QA-10 (runner único): desbloqueio = compor gates existentes num comando; proibido sistema paralelo (G2).
- Nenhuma pendência acima foi tratada como `CONFIRMED` por esta auditoria — todas seguem com seu status da tabela §3.
- Re-auditoria recomendada após Q1–Q3: mesmos comandos registrados + diff de contagens com método declarado.
- Critério de parada: se Q2 não eliminar o flake na origem, escalar para investigação do loader (não afrouxar teste).

## 6. Referências cruzadas

- Currículo e gates pedagógicos: [`./06-PLANO-REESTRUTURACAO-CURRICULAR.md`](./06-PLANO-REESTRUTURACAO-CURRICULAR.md)
- UI/UX, mobile e "NOT TESTED" de dispositivos: [`./09-PLANO-MESTRE-REFORMULACAO-UI-UX.md`](./09-PLANO-MESTRE-REFORMULACAO-UI-UX.md)
- Áudio/TTS e voz (testes `speech*`/`audio*`): [`./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md`](./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md)
- Auditorias irmãs (documentos 11–22 desta série) e síntese final: [`./23-RELATORIO-MESTRE-SAUDE-PLATAFORMA.md`](./23-RELATORIO-MESTRE-SAUDE-PLATAFORMA.md)
- Complementos diretos desta auditoria: [`./15-AUDITORIA-DADOS-PERSISTENCIA-SINCRONIZACAO.md`](./15-AUDITORIA-DADOS-PERSISTENCIA-SINCRONIZACAO.md) · [`./16-AUDITORIA-IA-TUTOR-INTELIGENCIA.md`](./16-AUDITORIA-IA-TUTOR-INTELIGENCIA.md)
