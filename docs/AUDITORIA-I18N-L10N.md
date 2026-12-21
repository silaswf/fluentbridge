<!-- @file docs/AUDITORIA-I18N-L10N.md — Auditoria independente read-only de Internacionalização e Localização (I18n/L10n) dos 17 idiomas do FluentBridge Academy (v25.0.0 / Worker v22.8.0 / commit b4dc659). -->

# Auditoria G — Internacionalização e Localização (I18n / L10n)

## 1. Data e Identificação
- **Data da auditoria:** `2026-12-20`
- **Documento:** `docs/AUDITORIA-I18N-L10N.md`
- **Área:** Internacionalização, Localização, RTL/BiDi, Scripts Não-Latinos e Matriz dos 17 Idiomas (Auditoria G)
- **Modo de execução:** Read-only (sem alteração de código ou traduções)

## 2. Branch, Commit e Versão Examinados
- **Branch:** `main`
- **Commit:** `b4dc65923f1c0280fbaecceaf9ea40f322a3ecbe`
- **Versão do App:** `v25.0.0` (`package.json`)
- **Versão do Cloudflare Worker:** `v22.8.0` (`cloudflare-worker/`)

## 3. Escopo
Todos os 17 idiomas configurados (`en`, `es`, `fr`, `it`, `de`, `ru`, `ja`, `zh`, `ar`, `nl`, `af`, `sv`, `tr`, `he`, `nb`, `da`, `pt`), tradução da interface (`src/utils/i18n.ts`), imersão (`src/utils/immersion.ts`), suporte RTL/BiDi (`ar`/`he`), scripts não-latinos (`ScriptStrokeTrainer`, `vocabValidation`, `Intl.Segmenter`), formatação de datas/números, `PlacementTestModal` e fontes de metadados de idiomas.

## 4. Metodologia
Inspeção direta de código em `src/utils/i18n.ts`, `src/utils/immersion.ts`, `src/data/platformDefaults.ts`, `src/data/languages.ts`, `src/data/courseLanguageRegistry.ts`, `src/data/regionalAccents.ts`, `src/components/**` (contagem de classes físicas vs lógicas Tailwind e buscas `=== 'ar'`), `src/utils/vocabValidation.ts` e `src/utils/webSpeechFallback.ts`, cruzada com `docs/08` e `docs/10`.

## 5. Resumo Executivo
A amplitude técnica de conteúdo nos **17 idiomas** é notável (currículo A1–C1, leitura extensiva, simulados, trilhas, podcasts, vídeos, cenários de tutor e 65 sotaques configurados). **Porém, há falhas reais de I18n/L10n e nenhuma revisão humana nativa concluída (0/17):**
- **RTL duplamente quebrado (`I18N-NEW-01`, P1):** `App.tsx:730` aplica `dir="rtl"` no `<main>` inteiro (invertendo o chrome PT/EN/ES), enquanto **5 componentes** checam `=== 'ar'` em vez de `isRtlLanguage(...)` — forçando o **Hebraico (`he`)** em `dir="ltr"`!
- **Cobertura de tradução da UI muito baixa (`I18N-NEW-02`, P1):** `src/utils/i18n.ts` possui apenas **`74` chaves** usadas em **9 arquivos** (~5% das telas); o resto da interface permanece hardcoded em português.
- **Formatação `'pt-BR'` fixa em todo o app (`I18N-NEW-03`, P2).**
- **Hebraico ausente no `VocabIntroStep` stroke trainer e na normalização Niqqud de `vocabValidation.ts` (`I18N-NEW-05`, P2).**

**Contagem de achados desta área:** `0` P0 · `2` P1 · `4` P2 · `3` P3 (`9` achados `CONFIRMADO`).

## 6. Inventário
- **Idiomas de curso configurados (`17`):** `en`, `es`, `fr`, `it`, `de`, `ru`, `ja`, `zh`, `ar`, `nl`, `af`, `sv`, `tr`, `he`, `nb`, `da`, `pt` (PLE).
- **Idiomas de chrome UI (`3`):** `'pt' | 'en' | 'es'` (`74` chaves estáticas, `0` interpolação, `0` `Intl.PluralRules`).
- **Sotaques regionais mapeados:** `65` em `src/data/regionalAccents.ts`.
- **Classes direcionais Tailwind em `src/components/**/*.tsx`:** `79` físicas (`ml-`, `mr-`, `pl-`, `pr-`, `text-left`, `text-right`, `border-l-`, `border-r-`) vs **`1` lógica** (`ms-`/`me-`/`ps-`/`pe-`).

## 7. Resultados e 8. Evidências

### `I18N-NEW-01` — Inversão RTL do chrome inteiro em `App.tsx` e RTL quebrado em Hebraico (`he`) em 5 componentes
- **Área:** RTL / BiDi / Layout
- **Descrição:** `<main dir="rtl">` inverte botões e menus em PT/EN/ES, enquanto 5 componentes de conteúdo/exame checam apenas `=== 'ar'`.
- **Evidência / Arquivo e linha:** `src/App.tsx:730` (`dir={isRtlLanguage(activeLanguage) ? 'rtl' : 'ltr'}`); hardcoded `=== 'ar'`: `CommunityPostCard.tsx:106`, `ExamRunnerView.tsx:182,243,293,314,460`, `ExamSpeakingSection.tsx:130`, `ExamWritingSection.tsx:71,94`, `ScriptPhonicsStepView.tsx:52`; `WordBankStepView.tsx:157-215` sem `dir` e com ícone `<ArrowLeft />` fixo (`line 188`).
- **Método de validação:** Inspeção estática e busca regex em `src/components/`.
- **Resultado observado:** Dupla inversão para alunos de Hebraico (`he`): chrome vira RTL enquanto provas, prompts e texto hebraico ficam LTR.
- **Impacto:** Usabilidade severamente comprometida em `ar` e `he`.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Manter `<main dir="ltr">` para locales LTR, substituir `=== 'ar'` por `isRtlLanguage(...)` apenas nos blocos/inputs do idioma-alvo, usar `dir="auto"` em campos mistos e migrar espaçamento para classes lógicas Tailwind (`ms-`/`me-`/`text-start`).
- **Critério de aceitação futuro:** Chrome permanece LTR; 100% dos blocos/inputs `ar` e `he` renderizam `dir="rtl"` (verificado por Playwright RTL snapshot).

### `I18N-NEW-02` — Tradução da UI cobre apenas `74` chaves em `9` arquivos (~5% das telas)
- **Área:** Localização de Interface (`pt`/`en`/`es`)
- **Descrição:** Telas centrais (`LessonPlayer`, `AITutor`, `VocabReview`, `MockExamHub`, `NewsHub`, `CommunityHub`, `TeacherStudio`, `AdminPanel`, `Progress360Dashboard`, `Toast`, `ConfirmDialog`) têm texto hardcoded em português brasileiro.
- **Evidência / Arquivo e linha:** `src/utils/i18n.ts:10-231` (`74` chaves, `59` chamadas `tUi()` em `9` arquivos: `Sidebar`, `SettingsModal`, `LearningPathFilters`, `MobileBottomNav`, `LearningPathHeader`, `AppDownloadGateway`, `AuthScreen`, `App`, `LessonHeaderBar`).
- **Método de validação:** Contagem estática e inspeção.
- **Resultado observado:** Mesmo aceitando o banner do curso PLE (`ptBanner.title`), >90% da interface continua em português.
- **Impacto:** Experiência híbrida confusa para falantes de inglês (curso `pt`) e espanhol (`uiLocale = 'es'`).
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Extrair chaves `en`/`es` priorizando fluxos do aluno (especialmente `pt` PLE) e adicionar interpolação + `Intl.PluralRules`.
- **Critério de aceitação futuro:** Fluxos principais de aluno sem strings PT hardcoded quando `uiLocale !== 'pt'`; teste de paridade de chaves.

### `I18N-NEW-03` — Formatação `'pt-BR'` hardcoded em datas, horas, números e certificados
- **Área:** Formatação Regional (L10n)
- **Descrição:** Todas as chamadas `toLocaleDateString`/`toLocaleString`/`toLocaleTimeString` fixam `'pt-BR'`.
- **Evidência / Arquivo e linha:** `Progress360Dashboard.tsx:282`, `PronunciationTrajectoryChart.tsx:199`, `PublicCertificateVerifyPage.tsx:199`, `certificatePdf.ts:42`, `badgesEngine.ts:265`, `pedagogicalReportPdf.ts:86`, `classReportEngine.ts:68,294`, `AdminVoicesTab.tsx:136-137`, `QuotasAndBillingPanel.tsx:295-296,504`, `SchoolCoordinatorPanel.tsx:705`, `AssessmentsBuilderTab.tsx:477`, `SchoolSettingsTab.tsx:415`, `useLearningFlow.ts:428,485`, `appUpdater.ts:74,115,159`.
- **Método de validação:** Busca estática.
- **Resultado observado:** Usuários `en`/`es` veem `dd/mm/aaaa` e `1.250` mesmo em certificados e medalhas.
- **Severidade:** **P2** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Criar helpers `formatLocaleDate`/`formatLocaleNumber` em `src/utils/i18n.ts` mapeando `UiLocale`.
- **Critério de aceitação futuro:** Datas/números respeitam `uiLocale` em dashboards, badges e certificados.

### `I18N-NEW-04` — Chrome do `PlacementTestModal` forçado no idioma-alvo para iniciantes A1 + mistura com PT
- **Área:** UX / I18n
- **Descrição:** Controles de acessibilidade (`noAudioToggle`, `skipAudioBtn`, `nextQuestionBtn`) são exibidos no idioma-alvo (ex.: japonês/árabe) misturados com texto PT na tela final.
- **Evidência / Arquivo e linha:** `src/components/PlacementTestModal.tsx:69-72, 568-585`, `src/data/placement/uiStrings.ts:29-394`.
- **Método de validação:** Inspeção estática.
- **Resultado observado:** Iniciante em `ja`/`zh`/`ar`/`he` não consegue ler o botão "Continuar sem ouvir".
- **Severidade:** **P2** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Renderizar chrome/controles do modal via `uiLocale` mantendo apenas enunciados/alternativas no idioma-alvo.
- **Critério de aceitação futuro:** Zero mistura de idioma no resumo do Placement; controles legíveis no `uiLocale`.

### `I18N-NEW-05` — Hebraico ausente no `VocabIntroStep` stroke trainer e na normalização Niqqud
- **Área:** Paridade de Scripts Não-Latinos
- **Descrição:** Botão de traços inline exclui `'he'`; `variantMatchesExample` trata `ja`/`zh`/`ar`, mas não remove Niqqud hebraico.
- **Evidência / Arquivo e linha:** `src/components/steps/VocabIntroStep.tsx:150, 169` (checa só `ja|zh|ru|ar`), `src/utils/vocabValidation.ts:285-292`.
- **Método de validação:** Inspeção estática.
- **Resultado observado:** Alunos de `he` perdem o drawer de traços inline apesar do suporte em `ScriptStrokeTrainer.tsx:83-92`.
- **Severidade:** **P2** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Incluir `'he'` em `VocabIntroStep` e strip de `[\u0591-\u05C7]` em `vocabValidation.ts`.
- **Critério de aceitação futuro:** Botão de traços visível em `he` e testes de matching apontado/não-apontado verdes.

### `I18N-NEW-06` — Fonte legada `src/data/languages.ts` com apenas 12 idiomas (`§G2`)
- **Área:** Fonte Única da Verdade
- **Descrição:** `LANGUAGE_COURSES` omite `tr`, `he`, `nb`, `da`, `pt` e `INITIAL_USERS[0].dialectByLanguage` lista só 12 idiomas.
- **Evidência / Arquivo e linha:** `src/data/languages.ts:86-277, 576-579`, `src/data/platformDefaults.ts:300-315`.
- **Método de validação:** Inspeção estática.
- **Resultado observado:** Fallback silencioso para inglês em `getLanguageCourse()` legado.
- **Severidade:** **P2** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Re-exportar `LANGUAGE_COURSES_META` em `languages.ts` e completar os 17 dialetos em `INITIAL_USERS[0]`.
- **Critério de aceitação futuro:** `LANGUAGE_COURSES.length === 17` em todo ponto exportado.

### `I18N-NEW-07` — Strings PT hardcoded em `WordBankStepView` vazando na imersão B2/C1 e `pt` PLE
- **Área:** Imersão / I18n
- **Evidência / Arquivo e linha:** `src/components/steps/WordBankStepView.tsx:151, 177, 188`.
- **Severidade:** **P3** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Mover as 3 strings para `getStepUiStrings()` em `src/utils/immersion.ts`.
- **Critério de aceitação futuro:** Zero PT vazando em `WordBankStepView` em B2/C1 e `pt` A1–B1.

### `I18N-NEW-08` — `cleanToken` em `webSpeechFallback.ts` usa `NFKC` em vez de `NFD`, quebrando comparação sem acento
- **Área:** Avaliação STT Multilíngue
- **Evidência / Arquivo e linha:** `src/utils/webSpeechFallback.ts:294-301` (`NFKC` mantém `é` composto; regex `[\u0300-\u036f]` não remove acento).
- **Severidade:** **P3** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Usar `.normalize('NFD').replace(/[\u0300-\u036f\u064B-\u065F\u0670\u0591-\u05C7]/g,'').normalize('NFKC')` com cuidado para `ı/İ` turco.
- **Critério de aceitação futuro:** Testes unitários aprovam comparação tolerante a diacríticos em `fr/es/pt/de/tr/ar/he`.

### `I18N-NEW-09` — Word Bank CJK some sem `Intl.Segmenter` e falta ajuda IME/Pinyin/Romaji
- **Área:** Scripts Não-Latinos / UX
- **Evidência / Arquivo e linha:** `src/utils/courseCohesion.ts:296-305`.
- **Severidade:** **P3** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Adicionar fallback bigram CJK quando `Intl.Segmenter` faltar e orientação/teclado leve para scripts não-latinos.
- **Critério de aceitação futuro:** Fallback CJK testado em ambiente sem `Intl.Segmenter`.

### Matriz Comparativa dos 17 Idiomas × 9 Dimensões (§10)
| Idioma | 1. Config. | 2. UI Traduzida | 3. Currículo | 4. Exercícios | 5. Áudio (T1/T2A/T2B) | 6. Recursos (Tracks/Vid/Pod/Tutor/Script) | 7. Valid. Técnica | 8. Valid. Linguística | 9. Revisão Nativa |
|---|:---:|---|---|---|---|---|---|---|:-:|
| `en` | Sim (8 sotaques) | Parcial (74 chaves) | 146u A1–C1 | F7 + 55 CAT + 25 sim. | T1(8) / T2A(7+1) / **DG** | 28u/5v/5p/Tutor/Latim | Pass automat. | Heurística | **PENDENTE** |
| `es` | Sim (6) | Parcial (74 chaves) | 150u A1–C1 | F7 + 55 CAT + 10 sim. | T1(6) / T2A(6) / **DG** | 28u/5v/5p/Tutor/Latim | Pass automat. | Heurística | **PENDENTE** |
| `fr` | Sim (4) | Não (PT/EN/ES) | 148u A1–C1 | F7 + 55 CAT + 10 sim. | T1(4) / T2A(4) / — | 28u/5v/5p/Tutor/Latim | Pass automat. | Heurística | **PENDENTE** |
| `it` | Sim (4) | Não | 149u A1–C1 | F7 + 55 CAT + 10 sim. | T1(4) / T2A(1+3) / — | 28u/5v/5p/Tutor/Latim | Pass automat. | Heurística | **PENDENTE** |
| `de` | Sim (4) | Não | 150u A1–C1 | F7 + 55 CAT + 10 sim. | T1(4) / T2A(3+1) / — | 28u/5v/5p/Tutor/Latim | Pass automat. | Heurística | **PENDENTE** |
| `ru` | Sim (3) | Não | 149u A1–C1 | F7 + 55 CAT + 5 sim. | T1(3) / T2A(1+2) / — | 28u/5v/5p/Tutor/Cirílico | Pass automat. | Heurística | **PENDENTE** |
| `ja` | Sim (3) | Não | 150u A1–C1 | F7 + 55 CAT + 5 sim. | T1(3) / T2A(1+2)* / — | 28u/5v/5p/Tutor/Kana+Kanji | Pass (*bug 0.64x CORS) | Heurística | **PENDENTE** |
| `zh` | Sim (3) | Não | 148u A1–C1 | F7 + 55 CAT + 5 sim. | T1(3) / T2A(2+1)* / — | 28u/5v/5p/Tutor/Hanzi+Tons | Pass (*bug 0.64x CORS) | Heurística | **PENDENTE** |
| `ar` | Sim (5) | Não | 150u A1–C1 | F7 + 55 CAT + 5 sim. | T1(5) / T2A(5) / — | 28u/5v/5p/Tutor/Árabe RTL* | Pass (*chrome invertido) | Heurística | **PENDENTE** |
| `nl` | Sim (3) | Não | 149u A1–C1 | F7 + 55 CAT + 5 sim. | T1(3) / T2A(2+1) / — | 28u/5v/5p/Tutor/Latim | Pass automat. | Heurística | **PENDENTE** |
| `af` | Sim (3) | Não | 149u A1–C1 | F7 + 55 CAT + 5 sim. | T1(3) / T2A(1+2) / — | 28u/5v/5p/Tutor/Latim | Pass automat. | Heurística | **PENDENTE** |
| `sv` | Sim (3) | Não | 150u A1–C1 | F7 + 55 CAT + 5 sim. | T1(3) / T2A(1+2) / — | 28u/5v/5p/Tutor/Nórdico | Pass automat. | Heurística | **PENDENTE** |
| `tr` | Sim (3) | Não | 150u A1–C1 | F7 + 55 CAT + 5 sim. | T1(3) / T2A(1+2) / — | 28u/5v/5p/Tutor/Turco | Pass automat. | Heurística | **PENDENTE** |
| `he` | Sim (3) | Não | 150u A1–C1 | F7 + 55 CAT + 5 sim. | T1(3) / T2A(1+2) / — | 28u/5v/5p/Tutor/Alefbet* | **Bugs (`I18N-NEW-01/05`)** | Heurística | **PENDENTE** |
| `nb` | Sim (3) | Não | 150u A1–C1 | F7 + 55 CAT + 5 sim. | T1(3) / T2A(1+2) / — | 28u/5v/5p/Tutor/Nórdico | Pass automat. | Heurística | **PENDENTE** |
| `da` | Sim (3) | Não | 150u A1–C1 | F7 + 55 CAT + 5 sim. | T1(3) / T2A(1+2) / — | 28u/5v/5p/Tutor/Nórdico | Pass automat. | Heurística | **PENDENTE** |
| `pt` | Sim (4) | Base PT (EN parcial) | 149u A1–C1 | F7 + 55 CAT + 5 sim. | T1(4) / T2A(2+2) / — | 28u/5v/5p/Tutor/Latim | Pass automat. | Heurística | **PENDENTE** |

## 9. Resumo por Severidade
- **P0 (0).** · **P1 (2):** `I18N-NEW-01`, `I18N-NEW-02`. · **P2 (4):** `I18N-NEW-03`..`06`. · **P3 (3):** `I18N-NEW-07`..`09`.

## 10. Pontos Positivos
Cobertura estrutural rara de 17 idiomas (incluindo scripts não-latinos `ru`, `ja`, `zh`, `ar`, `he`, `tr`), `ScriptStrokeTrainer`, `languageDetector` Unicode e imersão invertida EN→PT para `pt` PLE.

## 11. Riscos
Inviabilidade prática para falantes nativos de inglês/espanhol e alunos de hebraico/árabe enquanto `I18N-NEW-01/02` não forem corrigidos; ausência de revisão nativa mantém risco de erros idiomáticos em 17/17 cursos.

## 12. Recomendações Prioritárias
Corrigir escopo RTL e hebraico (`I18N-NEW-01`, `I18N-NEW-05`), expandir `i18n.ts` nas telas de aluno (`I18N-NEW-02`), centralizar formatação de datas/números (`I18N-NEW-03`), usar `uiLocale` no chrome do Placement (`I18N-NEW-04`) e executar `docs/08` (`CUR-AUD-01`).

## 13. Critérios de Aceitação
Detalhados em `I18N-NEW-01`..`I18N-NEW-09`.

## 14. Pendências
Revisão humana/nativa assinada para todos os 17 idiomas (`CUR-AUD-01` / `I18N-01`) e escuta dos 65 sotaques (`AUD-20` / `I18N-07`).

## 15. Limitações (Honestidade `§G7`)
Nenhum dos 17 idiomas passou por revisão linguística nativa ou avaliação auditiva humana nesta auditoria (`REVISÃO_HUMANA_PENDENTE` / `NÃO AVALIADO AUDITIVAMENTE`).
