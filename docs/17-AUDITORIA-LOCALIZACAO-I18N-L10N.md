<!--
@file docs/17-AUDITORIA-LOCALIZACAO-I18N-L10N.md — Auditoria de internacionalização e localização (I18N/L10N) dos 17 idiomas do FluentBridge Academy
@description Matriz de paridade técnica por idioma, achados I18N-01.. e plano de evolução. Documento de auditoria (somente leitura na origem): não altera código, currículos ou flags.
@exports Inventário verificado, matriz 17 idiomas, achados, plano de evolução, pendências de validação
-->

# Auditoria de Localização — Internacionalização (I18N) e Localização (L10N): 17 idiomas

> **Data:** 2026-12-16 · **Base:** `v24.7.0` (commit `37d5174`, branch `main`) ·
> **Escopo:** camada de UI, strings de curso/placement, imersão B2/C1, escrita/RTL e
> sotaques regionais nos 17 idiomas (`en`, `es`, `fr`, `it`, `de`, `ru`, `ja`, `zh`,
> `ar`, `nl`, `af`, `sv`, `tr`, `he`, `nb`, `da`, `pt`-PLE).
> **Metodologia:** inspeção estática do código-fonte + `reports/curriculum-audit.json`
> (gerado em 2026-12-16) + auditoria de exames + CI (runs `49725711047` e `49725720966`,
> ambos `success`). Contagens de sotaques por idioma extraídas de
> `src/data/regionalAccents.ts` por leitura direta (soma = 65).
> **Limitações:** sem dados reais de alunos/professores; sem revisão nativa assinada —
> os 17 idiomas estão `REVISÃO_HUMANA_PENDENTE` (protocolo em
> [`docs/08-PROTOCOLO-REVISAO-NATIVA.md`](./08-PROTOCOLO-REVISAO-NATIVA.md)). Conteúdo
> autoral do agente; teste automatizado **não** é certificação linguística (AGENTS §G7).

## 1. Resumo executivo

A paridade **técnica** de localização é alta e mensurável: os 17 idiomas carregam
currículo completo (2.537 unidades no total), bancos de placement de 55 perguntas,
cenários de tutor, leitura extensiva (1.529 passagens) e sotaques regionais mapeados
cliente↔Worker. A política de imersão está implementada conforme a regra oficial —
B2/C1 100% no idioma-alvo, exceto `pt`-PLE (imersão invertida) — e o vazamento de
português pedagógico em B2/C1 é **zero** (`ptLeakCount=0` nos 17).

A paridade **linguística validada**, porém, é zero: nenhum idioma possui revisão
nativa qualificada assinada. Pela definição de `ADMITIDO — PARIDADE INTEGRAL`
(AGENTS §2.X.14), nenhum idioma pode ser anunciado como completo enquanto essa
pendência existir. Este é o achado central desta auditoria (`I18N-01`, P1).

Três frentes de localização têm coberturas diferentes — e isso precisa ser dito com
precisão, sem fundir os números:

1. **Chrome de UI** (`src/utils/i18n.ts`): chaves em `pt`/`en`/`es`, com fallback
   `'pt'` em `loadStoredUiLocale()` — decisão intencional para não quebrar usuários
   BR nem a suíte E2E em navegadores `en-US` (AGENTS §7).
2. **Strings de curso e de placement**: localizadas nos 17 idiomas. O placement usa
   `PlacementUiStrings` em `src/data/placement/index.ts` (consumido por
   `src/components/PlacementTestModal.tsx` via `getPlacementUiStrings`).
3. **Sotaques regionais**: 65 no total, sincronizados 1:1 entre
   `src/data/regionalAccents.ts` e `cloudflare-worker/routes/ttsVoices.js`
   (ver [`docs/10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md`](./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md)).

Persistem resíduos `immersionMixedCount` pós-calibração C8.3 em 12 idiomas (total
2.930), concentrados em `nl` (621), `sv` (550) e `de` (433). Como `ptLeakCount=0`,
esses resíduos **não** são vazamento de PT para B2/C1: são etapas mistas detectadas
pelo detector heurístico (andaime em outro idioma que não o português, ou mistura
legítima de glosas). A severidade é P3 — exige triagem idioma a idioma antes de
qualquer afirmação de imersão integral.

Em síntese: **implementado e testado automaticamente ≠ validado linguisticamente**.
As categorias desta auditoria seguem o §G7 do AGENTS: implementado, testado
automaticamente, testado manualmente, validado em ambiente real, não verificado e
bloqueado/pendente são relatados separadamente, sem conversão entre si.

## 2. Inventário

### 2.1 Fontes canônicas por camada

| Camada | Fonte canônica (verificada) | Cobertura |
|---|---|---|
| Metadados/fonte única de idiomas | `src/data/platformDefaults.ts` (`LANGUAGE_COURSES_META`) | 17 idiomas |
| Chrome de UI (`pt`/`en`/`es`) | `src/utils/i18n.ts` (`loadStoredUiLocale`, fallback `'pt'`) | 3 locales |
| Strings de placement | `src/data/placement/index.ts` (`PlacementUiStrings`, `getPlacementUiStrings`) | 17 idiomas |
| Bancos de placement | `src/data/placement/` (55 perguntas/idioma: 8 reading/language_use + 3 listening por nível CEFR) | 17 × 55 |
| Currículo/syllabus | `src/data/curriculum/blueprints.ts` + `syllabus.<lang>.ts` (`source: 'curated'`) | 2.537 unidades |
| Imersão | `src/utils/immersion.ts`, `src/utils/curriculum/immersionRules.ts`, `languageDetector.ts`, `src/config/curriculumFlags.ts` (`IMMERSION_ENABLED`: 17 × B2/C1) | B2/C1 alvo; `pt` invertido |
| Leitura extensiva | `extensive_reading` por unidade (auditoria) | 1.529 passagens (90/idioma; `af` 89) |
| Cenários do tutor | `tutorScenariosV9` (17 idiomas) | 17 |
| Sotaques/TTS regional | `src/data/regionalAccents.ts` ↔ `cloudflare-worker/routes/ttsVoices.js` | 65 sotaques |
| RTL/escrita especial | `isRtlLanguage()` (`ar`, `he` com `dir="rtl"`), toggle Niqqud (`hebrewNiqqud.ts`), modo 100% Kana (`japaneseKana.ts`) | `ar`/`he`/`ja` |
| Auditoria curricular | `reports/curriculum-audit.json` + `npm run curriculum:audit` | 17 idiomas |
| Auditoria de exames | `npm run exams:audit -- --strict` | simulados |

### 2.2 Matriz dos 17 idiomas (valores medidos)

Legenda: **Unidades** e **Palavras únicas** de `reports/curriculum-audit.json`;
**Placement** = 55 perguntas (8 reading/language_use + 3 listening por nível),
padrão pós-C8.3 nos 17; **UI traduzida** distingue chrome (`pt`/`en`/`es`) de
placement/curso (17); **mixed residual** = `immersionMixedCount` pós-calibração
C8.3; **Áudio** = sotaques regionais em `src/data/regionalAccents.ts` (verificado
por contagem direta; total 65 — detalhe e fidelidade (`native_bcp47`/
`prompt_guided`) em [`docs/10`](./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md));
**Validação técnica** = auditoria curricular + exames + CI `success` na base auditada;
**Revisão humana** = nenhuma assinada nos 17.

| Idioma | Unidades | Palavras únicas | Placement (55: 8+3/nível) | UI traduzida | Imersão B2/C1 (ptLeak) | mixed residual | Áudio (sotaques) | Validação técnica | Revisão humana |
|---|---:|---:|---|---|---|---:|---:|---|---|
| en | 146 | 1.023 | 55 (8+3) | chrome pt/en/es; placement/curso 17 | 0 | 43 | 8 | Aprovada (audit+CI) | REVISÃO_HUMANA_PENDENTE |
| es | 150 | 998 | 55 (8+3) | chrome pt/en/es; placement/curso 17 | 0 | 1 | 6 | Aprovada (audit+CI) | REVISÃO_HUMANA_PENDENTE |
| fr | 148 | 1.065 | 55 (8+3) | chrome pt/en/es; placement/curso 17 | 0 | 139 | 4 | Aprovada (audit+CI) | REVISÃO_HUMANA_PENDENTE |
| it | 149 | 918 | 55 (8+3) | chrome pt/en/es; placement/curso 17 | 0 | 147 | 4 | Aprovada (audit+CI) | REVISÃO_HUMANA_PENDENTE |
| de | 150 | 1.065 | 55 (8+3) | chrome pt/en/es; placement/curso 17 | 0 | 433 | 4 | Aprovada (audit+CI) | REVISÃO_HUMANA_PENDENTE |
| ru | 149 | 1.107 | 55 (8+3) | chrome pt/en/es; placement/curso 17 | 0 | 0 | 3 | Aprovada (audit+CI) | REVISÃO_HUMANA_PENDENTE |
| ja | 150 | 1.005 | 55 (8+3) | chrome pt/en/es; placement/curso 17 | 0 | 0 | 3 | Aprovada (audit+CI) | REVISÃO_HUMANA_PENDENTE |
| zh | 148 | 954 | 55 (8+3) | chrome pt/en/es; placement/curso 17 | 0 | 0 | 3 | Aprovada (audit+CI) | REVISÃO_HUMANA_PENDENTE |
| ar | 150 | 1.150 | 55 (8+3) | chrome pt/en/es; placement/curso 17 | 0 | 0 | 5 | Aprovada (audit+CI) | REVISÃO_HUMANA_PENDENTE |
| nl | 149 | 984 | 55 (8+3) | chrome pt/en/es; placement/curso 17 | 0 | 621 | 3 | Aprovada (audit+CI) | REVISÃO_HUMANA_PENDENTE |
| af | 149 | 1.062 | 55 (8+3) | chrome pt/en/es; placement/curso 17 | 0 | 170 | 3 | Aprovada (audit+CI) | REVISÃO_HUMANA_PENDENTE |
| sv | 150 | 1.055 | 55 (8+3) | chrome pt/en/es; placement/curso 17 | 0 | 550 | 3 | Aprovada (audit+CI) | REVISÃO_HUMANA_PENDENTE |
| tr | 150 | 924 | 55 (8+3) | chrome pt/en/es; placement/curso 17 | 0 | 370 | 3 | Aprovada (audit+CI) | REVISÃO_HUMANA_PENDENTE |
| he | 150 | 1.255 | 55 (8+3) | chrome pt/en/es; placement/curso 17 | 0 | 0 | 3 | Aprovada (audit+CI) | REVISÃO_HUMANA_PENDENTE |
| nb | 150 | 910 | 55 (8+3) | chrome pt/en/es; placement/curso 17 | 0 | 51 | 3 | Aprovada (audit+CI) | REVISÃO_HUMANA_PENDENTE |
| da | 150 | 945 | 55 (8+3) | chrome pt/en/es; placement/curso 17 | 0 | 182 | 3 | Aprovada (audit+CI) | REVISÃO_HUMANA_PENDENTE |
| pt (PLE) | 149 | 1.320 | 55 (8+3) | chrome pt/en/es; placement/curso 17 | 0 (invertido) | 223 | 4 | Aprovada (audit+CI) | REVISÃO_HUMANA_PENDENTE |
| **Total** | **2.537** | **17.740** | **17 × 55** | — | **0** | **2.930** | **65** | — | **17/17 pendentes** |

Totais conferem com o agregado de `reports/curriculum-audit.json`
(`topics: 2537`, `uniqueWords: 17740`, `vocabCards: 33955`,
`minPrerequisiteCoverage: 0.9658`). A faixa de palavras únicas por idioma vai de
910 (`nb`) a 1.320 (`pt`), sem contagem fixa artificial entre idiomas (AGENTS §2/§11.1).

### 2.3 Notas por grupo linguístico

- **`pt` (PLE, para falantes de Inglês):** imersão invertida correta — A1–B1 com
  andaime em Inglês, B2–C1 100% em Português; o placement de `pt` usa scaffold em
  EN, coerente com a política PLE. O residual misto de 223 não é vazamento: é o
  andaime A1–B1 esperado sendo contado como "misto" pelo detector.
- **RTL (`ar`, `he`):** `dir="rtl"` via `isRtlLanguage()` preservado; `he` mantém
  toggle de Niqqud e `ar`/`he` mantêm etapas `script_phonics` no A1. Residual misto
  zero nos dois — melhor situação medida do grupo.
- **`ja`:** modo 100% Kana preservado (`japaneseKana.ts`), Pitch Oscilloscope
  intacto; residual misto zero.
- **`nl`/`sv`/`de`:** piores resíduos mistos (621/550/433). São idiomas germânicos
  próximos ao Inglês — hipótese (não confirmada por esta auditoria) de que o
  detector heurístico confunde cognatos/scaffold em EN com etapa mista; exige
  triagem por amostragem antes de tratar como defeito de conteúdo.
- **`af`:** leitura extensiva com 89 passagens (único abaixo de 90) — diferença de
  uma unidade, severidade P4, registrar e não compensar com enchimento (§11.2).

## 3. Achados

Severidade: P0 crítico · P1 alto · P2 médio · P3 baixo · P4 observação. Achados
positivos são marcados "— (positivo)" na coluna de severidade.

| ID | Achado | Evidência | Status | Sev | Impacto | Recomendação |
|---|---|---|---|---|---|---|
| I18N-01 | Paridade técnica alta × validação linguística zero nos 17 idiomas | Matriz §2.2; protocolo [`docs/08`](./08-PROTOCOLO-REVISAO-NATIVA.md); nenhum parecer nativo assinado na base | Confirmado | P1 | Bloqueia qualquer declaração de `ADMITIDO — PARIDADE INTEGRAL` (§2.X.14); risco de superpromessa se a cobertura técnica for lida como qualidade linguística | Executar o protocolo `docs/08` por idioma (amostras estratificadas + revisor qualificado nomeado); manter status `REVISÃO_HUMANA_PENDENTE` até evidência assinada; nunca converter audit verde em certificação |
| I18N-02 | Chrome de UI só em `pt`/`en`/`es`, apesar de strings de curso/placement em 17 | `src/utils/i18n.ts` (`loadStoredUiLocale` fallback `'pt'`); `src/data/placement/index.ts` (`PlacementUiStrings` ×17) | Confirmado | P3 | Usuário de `fr`/`ja`/`ar` etc. vê chrome em PT/EN/ES embora o curso seja localizado; experiência percebida de "idioma pela metade" | Decidir escopo: ou expandir chaves de chrome por idioma priorizado, ou documentar explicitamente que o chrome é trilingue e o conteúdo é o produto localizado; não afirmar "UI traduzida em 17" sem qualificar a camada |
| I18N-03 | Residual misto de imersão concentrado em `nl` (621), `sv` (550), `de` (433), `tr` (370) | `immersionMixedCount` pós-C8.3 na matriz §2.2 (total 2.930); `ptLeakCount=0` em todos | Confirmado | P3 | Sem triagem, não é possível distinguir andaime legítimo de defeito de conteúdo B2/C1; KPIs de imersão ficam ambíguos | Amostragem estratificada das etapas mistas por idioma (começando por `nl`/`sv`/`de`), classificação detector×conteúdo, correção só onde houver defeito real; manter threshold bloqueante de PT (§12.1) intacto |
| I18N-04 | `ptLeakCount=0` nos 17 idiomas e imersão invertida de `pt`-PLE correta | Auditoria curricular; política em `src/utils/curriculum/immersionRules.ts` + `IMMERSION_ENABLED` (`curriculumFlags.ts`) | Positivo confirmado | — (positivo) | Invariante §11.5 preservado; B2/C1 sem boilerplate em PT (exceto `pt`, onde o alvo é PT) | Manter auditoria como gate de release (§12); não relaxar threshold para acomodar resíduo misto |
| I18N-05 | Placement de `pt` usa scaffold em EN — coerente com PLE, não é vazamento | Política PLE (§11.5); bancos de placement ×17 (55 cada) | Positivo confirmado | — (positivo) | Evita falso positivo de auditoria contra o único curso com inversão documentada | Preservar a exceção nominal `pt` nos scripts de auditoria; documentar junto ao KPI para leitores futuros |
| I18N-06 | Listening do placement era zero antes de C8.3; hoje há slots dedicados (55 = 5 níveis × (8+3)) | Matriz §2.2; regra C8.3 (slots 4/9/13 + skip sem áudio preservando estimativa) | Positivo confirmado | — (positivo) | Placement deixou de ser só leitura/uso da língua; estimativa passou a poder incluir compreensão oral | Manter teste negativo: banco sem listening deve reprovar na auditoria; revisão nativa deve avaliar os itens de listening (ver `docs/19` e matriz de adaptatividade) |
| I18N-07 | Audiência de sotaques regionalmente rica (65) sem validação auditiva | `src/data/regionalAccents.ts` (contagem verificada: en 8, es 6, ar 5, fr/it/de/pt 4, demais 3); sincronia com Worker em [`docs/10`](./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md) | Confirmado (técnico) / Não verificado (auditivo) | P2 | Existência de mapeamento BCP47 não prova naturalidade; declarar sotaque "nativo" sem escuta viola §14/G7 | Manter selo `NÃO AVALIADO AUDITIVAMENTE`/`REVISÃO_HUMANA_PENDENTE` por sotaque até avaliação com falante qualificado; priorizar `en` (8) e `es` (6) |
| I18N-08 | Scripts especiais preservados: RTL `ar`/`he`, Niqqud `he`, Kana `ja` | `isRtlLanguage()`, `hebrewNiqqud.ts`, `japaneseKana.ts` (AGENTS §2) | Positivo confirmado | — (positivo) | Sem essas preservações, os três cursos perderiam legibilidade/identidade de escrita | Manter testes de regressão de direção/escrita na suíte curricular; qualquer novo idioma com escrita especial entra pelo §2.X completo |
| I18N-09 | `af` com 89 passagens de leitura extensiva (demais: 90) | Auditoria: 1.529 passagens (90/idioma; `af` 89) | Confirmado | P4 | Inconsistência menor de completude; compensar com texto artificial violaria §11.4 | Autoria real da passagem faltante em afrikaans ou justificativa linguística registrada; proibido enchimento para fechar contagem |

## 4. Plano de evolução

| Fase | Ação | Aceite / validação |
|---|---|---|
| L10N-F1 — Triagem do resíduo misto | Amostrar etapas `immersionMixed` em `nl`/`sv`/`de`/`tr`, classificar (andaime legítimo × defeito × falso positivo do detector) | Relatório por idioma com permil de falsos positivos; só defeitos reais viram tarefa de conteúdo; `ptLeakCount` permanece 0 |
| L10N-F2 — Revisão nativa operacional (`docs/08` + CUR-08) | Gerar pacotes estratificados de amostras por família linguística (sem PII), distribuir a revisores qualificados nomeados | Planilhas assinadas por idioma/nível; correções revalidadas por `curriculum:audit`; status sai de `REVISÃO_HUMANA_PENDENTE` só com evidência |
| L10N-F3 — Decisão de chrome de UI | Ou expandir chaves de `src/utils/i18n.ts` por idioma priorizado, ou declarar chrome trilingue como política pública | Decisão registrada em `docs/06`/`docs/09`; se expandir, teste de paridade de chaves `pt`/`en`/`es`+novos locales verdes |
| L10N-F4 — Validação auditiva por sotaque | Escuta avaliada por falantes para os 65 sotaques, começando por `en`/`es`/`ar` | Selo por sotaque (`native_bcp47` ouvido × `prompt_guided` não avaliado); nenhum sotaque declarado natural sem avaliador nomeado (ver `docs/10`) |
| L10N-F5 — Fechar lacunas menores | Passagem `af` faltante; revisão ortográfica dos itens de listening C8.3 na revisão nativa | Contagem 90/idioma ou justificativa; itens de listening com parecer registrado |

Critério de parada (§12.3): se uma fase não melhorar o indicador correspondente
(resíduo classificado, revisões assinadas, sotaques avaliados), não avançar
declarando conclusão — investigar causa-raiz e revalidar.

## 5. Pendências de validação

Relatório no vocabulário do §G7 (sem conversão entre categorias):

- **Implementado:** matriz técnica 17 idiomas (currículo, placement 55, tutor,
  leitura extensiva, 65 sotaques), política de imersão com inversão `pt`, RTL/Kana/Niqqud.
- **Testado automaticamente:** auditoria curricular e de exames verdes na base
  `v24.7.0`/`37d5174`; CI runs `49725711047` + `49725720966` com `success`.
  Isso prova invariantes estruturais — não prova correção linguística.
- **Testado manualmente:** não declarado por esta auditoria (nenhum cenário com
  falante nativo executado ou anexado).
- **Validado em ambiente real:** não verificado para qualidade linguística/auditiva
  (sem revisão nativa, sem escuta de sotaques).
- **Não verificado:** naturalidade de exemplos/distratores, pronúncia de sotaques,
  adequação cultural — dependem de revisor qualificado (`docs/08`).
- **Bloqueado ou pendente:** `I18N-01` (17/17 `REVISÃO_HUMANA_PENDENTE`) bloqueia
  `ADMITIDO — PARIDADE INTEGRAL`; `I18N-03` bloqueia leitura fina de imersão em
  `nl`/`sv`/`de`/`tr` até a triagem L10N-F1; `I18N-02` exige decisão de produto
  sobre o chrome trilingue.

## 6. Referências cruzadas

- Currículo e plano de fases: [`docs/06-PLANO-REESTRUTURACAO-CURRICULAR.md`](./06-PLANO-REESTRUTURACAO-CURRICULAR.md)
- Protocolo de revisão nativa: [`docs/08-PROTOCOLO-REVISAO-NATIVA.md`](./08-PROTOCOLO-REVISAO-NATIVA.md)
- UI/UX e densidade visual: [`docs/09-PLANO-MESTRE-REFORMULACAO-UI-UX.md`](./09-PLANO-MESTRE-REFORMULACAO-UI-UX.md)
- Áudio, TTS e sotaques (fonte da sincronia 65): [`docs/10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md`](./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md)
- Irmãos desta série de auditoria: [`docs/17-AUDITORIA-LOCALIZACAO-I18N-L10N.md`](./17-AUDITORIA-LOCALIZACAO-I18N-L10N.md) (este), [`docs/18-AUDITORIA-ADAPTATIVIDADE-PERSONALIZACAO.md`](./18-AUDITORIA-ADAPTATIVIDADE-PERSONALIZACAO.md), [`docs/19-AUDITORIA-AREA-PROFESSOR-ADMINISTRACAO.md`](./19-AUDITORIA-AREA-PROFESSOR-ADMINISTRACAO.md) e demais documentos da série 11–22, conforme o documento-mestre `23` da mesma rodada de auditoria (2026-12-16).
- Regras permanentes: `AGENTS.md` §2 (paridade), §2.X (admissão de idiomas), §11.5 (imersão), §12 (gate de verificação) e §14 (honestidade auditiva).
