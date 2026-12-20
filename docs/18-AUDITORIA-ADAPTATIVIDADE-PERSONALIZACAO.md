<!--
@file docs/18-AUDITORIA-ADAPTATIVIDADE-PERSONALIZACAO.md — Auditoria de aprendizagem adaptativa e personalização do FluentBridge Academy
@description Inventário dos motores adaptativos (mastery, SRS, mistakeBank, checkpoints, planner, evidência secundária C8.2, placement CAT C8.3), achados ADP-01.. e plano de evolução. Documento de auditoria (somente leitura na origem).
@exports Inventário verificado, fluxo de evidência, achados, plano de evolução, pendências de validação
-->

# Auditoria de Adaptatividade — Aprendizagem adaptativa e personalização

> **Data:** 2026-12-16 · **Base:** `v24.7.0` (commit `37d5174`, branch `main`) ·
> **Escopo:** motores de domínio/personalização F1–F9 aplicáveis — ledger de
> vocabulário, planner de pré-requisitos, scoring por evidência, checkpoints,
> SRS, banco de erros, tutor pedagógico, evidência secundária (C8.2) e placement
> adaptativo CAT (C8.3), nos 17 idiomas.
> **Metodologia:** inspeção estática do código-fonte + `reports/curriculum-audit.json`
> + auditoria de exames + CI (runs `49725711047` e `49725720966`, `success`) +
> leitura de `src/config/curriculumFlags.ts` (todas as flags pedagógicas `true`).
> **Limitações:** sem dados reais de alunos/professores; nenhum dado de
> aprendizagem real (retenção, ganho de proficiência, conclusão) esteve disponível
> a esta auditoria. Portanto: mecanismo implementado **não** é eficácia pedagógica
> comprovada — ver `ADP-03` e §5.

## 1. Resumo executivo

O subsistema adaptativo do FluentBridge é, por desenho, **evidência-orientado**:
não há ganho fixo de habilidade por lição; todo delta deriva de telemetria real
da tentativa (`total`, `correct`, `incorrect`, `hintsUsed`, `byStepType`,
`failedStepIds`) via `scoreLesson` em `src/utils/curriculum/masteryEngine.ts`, e a
fonte de verdade de domínio é `masteryByConcept`, não a conclusão de unidades.
Reprocessar o mesmo evento não duplica XP nem mastery (idempotência por
`lessonAttemptLog`/`checkpointId`), e o banco de erros (`mistakeBank`) carrega a
taxonomia de 10 `ErrorTag`s com agregação de reincidência injetada no prompt do
tutor e nas recomendações.

Na base auditada, todas as flags pedagógicas estão ligadas (`vocabLedger`,
`plannedOrder`, `masteryScoring`, `cumulativeCheckpoints`, `textProfiles`,
`exerciseMix`, `tutorPedagogy`, `tutorOfflineDrill`, `secondaryMasteryFeed`,
`immersion` — `src/config/curriculumFlags.ts`, linhas 36–49), com gates `soft`
padrão. A evidência secundária C8.2 (exames, leitores, podcasts) alimenta
`masteryByConcept`/`mistakeBank` de forma conservadora (±0,03, sem XP), e o
placement CAT C8.3 ganhou slots dedicados de listening com skip sem áudio que
preserva a estimativa pelos itens respondidos.

O que esta auditoria **não** pode afirmar: que a adaptação melhora aprendizagem
real. Não há dados de coorte, retenção ou ganho CEFR medido em ambiente real na
base de evidência. A conclusão honesta (§G7) é: mecanismos implementados e
testados automaticamente; eficácia pedagógica **não validada**. Qualquer leitura
de "personalização que funciona" além disso seria invenção — e é exatamente a
fronteira que o plano de evolução (§4) propõe fechar com instrumentação e estudo,
não com novas heurísticas.

## 2. Inventário

### 2.1 Motores e fontes (caminhos verificados)

| Subsistema | Arquivo(s) | Contrato verificado |
|---|---|---|
| Scoring por evidência / domínio | `src/utils/curriculum/masteryEngine.ts` (`scoreLesson`, `masteryByConcept`, `lessonAttemptLog`) | Delta por accuracy/hints/tempo/falhas; sem `+7` fixo; idempotente (§11.7) |
| Ledger de vocabulário | `src/utils/curriculum/vocabLedger.ts` | Dono único por palavra/idioma; `NEW_ITEM_CAP` A1/A2=6, B1=7, B2=8, C1=9; `MIN_RECYCLE_GAP` 4/5/6 (§11.2) |
| Planner/pré-requisitos | `src/utils/curriculum/curriculumPlanner.ts` (`planCurriculum`), `syllabus.ts` | Ordem determinística; cobertura mínima de pré-requisitos 96,58%; 0 não resolvidos; 0 ciclos (auditoria) |
| Checkpoints cumulativos | `src/utils/curriculum/checkpointEngine.ts` | ≥10 itens A1/A2, ≥12 B1–C1, cobrindo o módulo; aprovação 70/75/80; bônus XP idempotente por `checkpointId` (§11.6) |
| Perfis de texto | `src/utils/curriculum/textProfile.ts` | `TEXT_PROFILE` por CEFR; `textProfilePending=0`, `unitsBelowTextProfile=0` na auditoria |
| Mix de exercícios | `src/utils/curriculum/exerciseMix.ts` + `EXERCISE_MIX_ENABLED` (`curriculumFlags.ts`) | Ativação granular 17×5 = 85 combinações (`lang::level`) |
| Banco de erros / taxonomia | `mistakeBank` + `ErrorTag` (10 tags, §11.11); agregação de reincidência | Erros injetados no prompt do tutor e nas recomendações; com gate LGPD de snippets mínimos |
| SRS de vocabulário | `retentionNotifications`/`dueVocab` (revisão espaçada tipo SM-2) | Vocabulário devido reaparece por intervalo; cards reciclados permanecem (§11.2) |
| Tutor pedagógico | `aiTutorEngine` + rubrica de missão (`tutorMissionRubric`), prompt com contexto curricular e modelo do aluno | Máx. 1 correção/turno com `errorTag`; sem banco canned como IA (§11.9/§11.10) |
| Fallback offline honesto | `tutorOfflineDrill.ts` + `TutorOfflineBanner` (flag `tutorOfflineDrill`) | Drill explícito sem simular conversa com IA (F9) |
| Evidência secundária C8.2 | `src/utils/curriculum/secondaryEvidence.ts` (flag `secondaryMasteryFeed=true`) | Exames/leitores/podcasts → `masteryByConcept` ±0,03 + `mistakeBank`; **sem XP**; desligar não apaga histórico |
| Placement CAT C8.3 | `src/data/placement/` + motor CAT | 55/idioma (8+3 por nível); slots de listening 4/9/13; skip sem áudio preserva estimativa só com respondidos |
| Flags globais | `src/config/curriculumFlags.ts` (`CURRICULUM_FLAGS`) | Todas `true` na base; `gateMode`/`checkpointGateMode` = `'soft'` |
| Migração de estado | `src/utils/curriculum/migrateState.ts` (`curriculumSchemaVersion`) | Campos novos opcionais; estado v0 tolerado (§11.13) |

### 2.2 Fluxo de evidência (como a personalização decide)

1. **Tentativa** emite telemetria completa e alimenta `lessonAttemptLog`.
2. **`scoreLesson`** converte desempenho em delta de `masteryByConcept` por
   conceito — nunca por unidade concluída.
3. **Erros** viram `MistakeEntry` com `ErrorTag`; reincidências são agregadas e
   re-injetadas no prompt do tutor (F8) e nas recomendações de revisão.
4. **Checkpoints** cumulativos testam o módulo inteiro e também alimentam
   mastery e o banco de erros; refazer não farma XP (bônus idempotente).
5. **Planner** ordena a trilha por pré-requisitos (`soft` por padrão: selo +
   confirmação; `strict` só por opt-in/escola — pendente, ver `docs/19` PROF-05).
6. **Evidência secundária** (C8.2) ajusta mastery em passo pequeno (±0,03) a
   partir de simulados, leitores e podcasts, sem conceder XP — desenho
   deliberadamente conservador para não inflar domínio por atividade leve.
7. **Placement CAT** (C8.3) estima o nível inicial com itens de leitura/uso +
   slots de listening; sem áudio disponível, o item é pulado e a estimativa usa
   apenas os respondidos (não pontua zero por falta de hardware).

### 2.3 Números estruturais que sustentam a adaptação

- Pré-requisitos: cobertura mínima 96,58% entre idiomas (`en` é o piso medido),
  **0** `unresolvedPrerequisites` e **0** ciclos na auditoria curricular.
- Vocabulário: 17.740 palavras únicas e 33.955 cards nos 17 idiomas; duplicação
  de itens novos cross-topic = 0; repetição sem `isRecycled` = 0.
- Tetos/gaps: `NEW_ITEM_CAP` 6/6/7/8/9 por nível; `MIN_RECYCLE_GAP` 4 (A1/A2),
  5 (B1), 6 (B2/C1) — reciclagem espaçada, nunca repetição imediata.
- Flags: 10 flags pedagógicas booleanas todas `true`; ativação granular por
  `lang::level` existe para imersão (34 combinações) e exercise mix (85).

### 2.4 Fronteiras — o que este subsistema deliberadamente não faz

Delimitar o não-escopo evita tanto cobrar do motor o que ele nunca prometeu
quanto creditar a ele efeitos que pertencem a outras camadas:

| Fronteira | Comportamento verificado | Por que importa |
|---|---|---|
| Sem aceleração artificial de trilha | Pré-requisito não resolvido bloqueia a **recomendação**, não o acesso; gate padrão `soft` | Personalização sugere próximo passo; não tranca conteúdo já alcançável (§11.3) |
| Sem XP por atividade leve | Evidência secundária C8.2 não concede XP; bônus de checkpoint é idempotente | Impede inflar progresso por podcast/leitor consumidos sem evidência |
| Sem perfil comportamental opaco | Decisões derivam de telemetria de tentativa e `masteryByConcept` auditáveis | Recomendação é explicável por conceito fraco/erro recorrente, não por caixa-preta |
| Sem escrita destrutiva no fallback | `tutorOfflineDrill` é drill explícito; desligar `secondaryMasteryFeed` não apaga histórico | Rollback de flag nunca rebaixa mastery/checkpoint já gravados |
| Sem certificação por inferência | Certificado exige blueprint completo + checkpoint + domínio médio ≥ 0,7 (§11.7) | Placement estima; não certifica — as duas funções não se confundem |

## 3. Achados

| ID | Achado | Evidência | Status | Sev | Impacto | Recomendação |
|---|---|---|---|---|---|---|
| ADP-01 | Motor é evidência-based e idempotente: sem ganho fixo, mastery por conceito, replay não duplica estado | `masteryEngine.ts` (`scoreLesson` por accuracy/hints/tempo/falhas); `lessonAttemptLog`; bônus de checkpoint idempotente por `checkpointId` (§11.6/§11.7) | Positivo confirmado | — (positivo) | Personalização deriva de desempenho observável, não de conclusão; retomar/refazer não infla XP nem mastery | Preservar o contrato; qualquer novo delta deve nascer de telemetria e vir com teste de idempotência |
| ADP-02 | Flags pedagógicas todas ligadas, sem kill-switch por idioma para o núcleo (scoring/checkpoints/tutor) | `curriculumFlags.ts` linhas 36–49 (globais `true`); granularidade `lang::level` existe **só** para imersão/exercise mix (linhas 100–122) | Indício | P3 | Se um idioma degradar (ex.: `nl`/`sv` no resíduo misto), não há desligamento cirúrgico de F3/F4/F8 só para ele — rollback é global | Avaliar kill-switch por idioma para `masteryScoring`/`cumulativeCheckpoints`/`tutorPedagogy` com teste de regressão; não inventar flag sem consumidor (§G2) |
| ADP-03 | Impacto real em aprendizagem não medido: sem coorte, retenção ou ganho CEFR observados | Nenhuma fonte de dados de alunos reais na base de evidência desta auditoria | Não validado | P2 | Não é possível afirmar que a adaptação acelera/melhora aprendizagem; apenas que os mecanismos existem e passam nos testes estruturais | Instrumentar coorte mínima (anonimizada/LGPD): retenção SRS, aprovação em checkpoint por conceito, progressão CEFR por trilha; publicar relatório antes de qualquer alegação de eficácia |
| ADP-04 | Evidência secundária C8.2 é conservadora e sem XP — desenho correto contra inflação de mastery | `secondaryEvidence.ts`; flag `secondaryMasteryFeed=true`; passo ±0,03; desligar preserva histórico (`curriculumFlags.ts` linhas 83–91) | Positivo confirmado | — (positivo) | Leitores/podcasts/simulados informam a recomendação sem virarem fazenda de pontos | Manter teto ±0,03 e ausência de XP; telemetrar taxa de escrita secundária para detectar ruído em `docs/18` futuro |
| ADP-05 | Risco de viés no CAT quando o aluno sempre pula o listening (sem áudio) | Regra C8.3: slots 4/9/13, skip preserva estimativa pelos respondidos | Hipótese | P3 | Quem nunca tem áudio sistematicamente é estimado só por leitura/uso — estimativa pode superestimar o nível oral | Mitigação já parcial (slots dedicados + estimativa só com respondidos); adicionar marca de "estimativa sem listening" no resultado e telemetria de taxa de skip por idioma/dispositivo |
| ADP-06 | Banco de erros + SRS fecham o ciclo de personalização (erro → tutor → revisão espaçada) | `mistakeBank` com 10 `ErrorTag`s; reincidência injetada no prompt; `dueVocab`/notificações de retenção | Positivo confirmado | — (positivo) | A recomendação seguinte nasce do erro real do aluno, não de sequência fixa; vocabulário fraco volta em revisão | Preservar gates LGPD de snippet mínimo (nunca conversa inteira); medir cobertura: % de erros que geram revisão/tutor em janela útil |
| ADP-07 | Gate padrão `soft` preserva acesso; `strict` escolar segue pendente (CUR-08) | `gateMode`/`checkpointGateMode` = `'soft'` (`curriculumFlags.ts`); aberto em [`docs/06`](./06-PLANO-REESTRUTURACAO-CURRICULAR.md) §34 | Confirmado | P3 | Sem opt-in auditado, escolas não conseguem exigir pré-requisito/checkpoint como bloqueio | Implementar opt-in `strict` por escola com log/rollback (tratar em `docs/19` PROF-05); nunca esconder unidade já concluída (§11.3) |
| ADP-08 | Cobertura de pré-requisitos alta, mas não total (mínimo 96,58%) | `reports/curriculum-audit.json` (`minPrerequisiteCoverage: 0.9658`); 0 não resolvidos; 0 ciclos | Confirmado | P4 | Margem de ~3,4% de unidades sem pré-requisito declarado — aceitável se intencional (conteúdo de abertura), problemático se for omissão | Auditar as unidades sem pré-requisito por idioma: ou declaram o conceito devido, ou registram o motivo; não forçar pré-requisito artificial para fechar 100% |

## 4. Plano de evolução

| Fase | Ação | Aceite / validação |
|---|---|---|
| ADP-F1 — Instrumentar eficácia | Telemetria agregada e anonimizada: retenção SRS em 7/30 dias, aprovação de checkpoint por tentativa, tempo até domínio por conceito, taxa de skip de listening no CAT | Painel sem PII; nenhum dado pessoal em logs (§8/G4); baseline publicado antes de mudanças de tuning |
| ADP-F2 — Estudo de efetividade | Coorte piloto (escola ou opt-in) comparando trilha adaptativa × ordem sequencial, com revisão pedagógica nomeada | Relatório com n, janela, perdas e resultado; sem alegação de eficácia antes do relatório; aprovação pedagógica separada da técnica (§2.X.12) |
| ADP-F3 — Kill-switch por idioma (núcleo) | Estender ativação granular (`lang`/`lang::level`) a `masteryScoring`, `cumulativeCheckpoints` e `tutorPedagogy`, com fallback honesto documentado | Teste negativo: desligar por idioma não quebra conclusão nem apaga histórico; rollback ensaiado |
| ADP-F4 — Transparência do CAT | Exibir no resultado do placement se a estimativa incluiu listening; registrar taxa de skip por dispositivo/idioma | Usuário/avaliador distingue "nível estimado" de "nível estimado sem áudio"; ADP-05 sai de hipótese para monitorado |
| ADP-F5 — Fechar pré-requisitos | Revisar unidades sem `prerequisiteConcepts` até o piso de cobertura subir ou cada ausência tiver motivo registrado | `curriculum:audit` verde com justificativas; zero ciclos mantido |

Critério de parada (§12.3): tuning de scoring/parâmetros só avança com evidência
da fase ADP-F1/F2; sem ela, o comportamento atual permanece — ajuste fino sem
medição é proibido tratar como melhoria comprovada.

## 5. Pendências de validação

Relatório no vocabulário do §G7 (sem conversão entre categorias):

- **Implementado:** `scoreLesson` evidência-based, `masteryByConcept` como fonte
  de verdade, SRS/`mistakeBank` com taxonomia, checkpoints cumulativos
  idempotentes, planner com pré-requisitos, evidência secundária C8.2 sem XP,
  CAT C8.3 com listening opcional, flags F1–F9 ligadas.
- **Testado automaticamente:** auditorias curricular/exames verdes na base
  `v24.7.0`/`37d5174`; invariantes estruturais (caps, gaps, checkpoints ≥10/12,
  0 ciclos, 0 não resolvidos) verificados por suíte (§12).
- **Testado manualmente:** não declarado por esta auditoria (sem estudo com
  alunos reais anexado).
- **Validado em ambiente real:** **não verificado** — nenhum dado de aprendizagem
  real esteve disponível (`ADP-03`).
- **Não verificado:** eficácia adaptativa, adequação do teto ±0,03 da C8.2,
  viés residual do CAT sem áudio (`ADP-05`, hipótese), calibração de
  `SPEAKING_PASS`/scoring em uso real.
- **Bloqueado ou pendente:** eficácia bloqueada por ausência de coorte
  (desbloqueio = ADP-F1/F2); `strict` escolar bloqueado por CUR-08 (c/ `docs/19`);
  kill-switch por idioma do núcleo é indício (`ADP-02`), decisão depende de
  evidência de degradação por idioma.

## 6. Referências cruzadas

- Currículo, scoring, checkpoints e radar CUR: [`docs/06-PLANO-REESTRUTURACAO-CURRICULAR.md`](./06-PLANO-REESTRUTURACAO-CURRICULAR.md)
- Revisão nativa (qualidade linguística do conteúdo adaptado): [`docs/08-PROTOCOLO-REVISAO-NATIVA.md`](./08-PROTOCOLO-REVISAO-NATIVA.md)
- Interface dos painéis que exibem analytics adaptativos: [`docs/09-PLANO-MESTRE-REFORMULACAO-UI-UX.md`](./09-PLANO-MESTRE-REFORMULACAO-UI-UX.md)
- Áudio do placement/speaking: [`docs/10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md`](./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md)
- Irmãos desta série de auditoria: [`docs/17-AUDITORIA-LOCALIZACAO-I18N-L10N.md`](./17-AUDITORIA-LOCALIZACAO-I18N-L10N.md), [`docs/18-AUDITORIA-ADAPTATIVIDADE-PERSONALIZACAO.md`](./18-AUDITORIA-ADAPTATIVIDADE-PERSONALIZACAO.md) (este), [`docs/19-AUDITORIA-AREA-PROFESSOR-ADMINISTRACAO.md`](./19-AUDITORIA-AREA-PROFESSOR-ADMINISTRACAO.md) e demais documentos da série 11–22, conforme o documento-mestre `23` da mesma rodada de auditoria (2026-12-16).
- Regras permanentes: `AGENTS.md` §11 (invariantes F1–F9), §11.7 (scoring), §11.11 (taxonomia), §12 (gate) e §G5/G7 (fallback honesto e evidência).
