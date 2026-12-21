<!-- @file docs/AUDITORIA-ACESSIBILIDADE.md — Auditoria independente read-only de Acessibilidade (WCAG 2.2 AA) do FluentBridge Academy (v25.0.0 / Worker v22.8.0 / commit b4dc659). -->

# Auditoria L — Acessibilidade (WCAG 2.2 AA)

## 1. Data e Identificação
- **Data da auditoria:** `2026-12-20`
- **Documento:** `docs/AUDITORIA-ACESSIBILIDADE.md`
- **Área:** Acessibilidade Digital — Referência WCAG 2.2 AA (Auditoria L)
- **Modo de execução:** Read-only (sem alteração de componentes nem estilos)

## 2. Branch, Commit e Versão Examinados
- **Branch:** `main`
- **Commit:** `b4dc65923f1c0280fbaecceaf9ea40f322a3ecbe`
- **Versão do App:** `v25.0.0` (`package.json`)
- **Versão do Cloudflare Worker:** `v22.8.0` (`cloudflare-worker/`)

## 3. Escopo
Teclado, foco visível, semântica/ARIA, formulários, mensagens de erro (`aria-live`), modais/focus trap, `lang` e `dir` RTL para 17 idiomas, áreas de toque (`SC 2.5.8`), contraste, zoom/reflow, legendas/transcrições, `prefers-reduced-motion` e cobertura de `@axe-core/playwright`.

## 4. Metodologia
Inspeção estática de `index.html`, `src/index.css`, `src/hooks/useAccessibleModal.ts`, modais/dialogs/sheets, `AuthScreen.tsx`, `LessonPlayer.tsx`, `useLessonKeyboard.ts`, `LessonFooterBar.tsx`, `InteractiveVideoView.tsx` e `e2e/wcag-contrast.spec.ts`, cruzada com **medições reais de bounding boxes via Playwright Chromium headless** em `localhost:4173` (`1440×900` e `390×844`).

## 5. Resumo Executivo
Existem boas fundações (`useAccessibleModal` em 20/23 `*Modal.tsx`, `prefers-reduced-motion`, tokens de Alto Contraste AAA, escala de fonte `sm`–`xl`, skip de listening acessível). **Porém, a plataforma ainda NÃO atinge conformidade WCAG 2.2 AA**, com barreiras reais para teclado e leitores de tela:
- **`A11Y-NEW-01` (P0):** `AuthScreen.tsx` tem **`26` pares `<label>`/`<input>` sem `htmlFor`/`id`** e erros de login sem `role="alert"`.
- **`A11Y-NEW-02` (P1):** **`0` atributos `lang`** em todo o conteúdo dos 17 idiomas (`<html lang="pt-BR">` fixo) — leitores de tela leem inglês/japonês/árabe em voz de português!
- **`A11Y-NEW-03..06` (P1):** `<div>`s clicáveis sem teclado, controles aninhados, `6` superfícies de diálogo/overlay sem `useAccessibleModal` (incl. `ConfirmDialog`, `MobileBottomNav`, modais inline admin e `LessonPlayer`), `useLessonKeyboard.ts` sequestrando `Enter` em botões e `Ctrl+R`, e `LessonFooterBar` sem `aria-live`.
- **Evidência real Playwright de alvos `<24px`:** `TipsLibrary Guias` (`40`), `Imersão` (`29`), `NewsHub` (`11`), `VocabReview` (`8`), `AITutor` (`7`), `LearningPath` (`6` desktop / `3` mobile).

**Contagem de achados desta área:** `1` P0 · `5` P1 · `3` P2 · `1` P3 (`10` achados `CONFIRMADO`).

## 6. Inventário — Limite Automatizado vs. Manual/AT
- **Verificado estaticamente / Playwright:** `lang`, `dir`, `<label>`, `role`/`aria-*`, `outline-none`, `useAccessibleModal`, `prefers-reduced-motion`, `<track>`, tamanhos de botões em runtime.
- **Requer validação manual/AT (NÃO verificado):** ordem de leitura real em NVDA/JAWS/VoiceOver/TalkBack, cursor virtual em `aria-modal`, pronúncia RTL em leitores de tela, zoom 200%–400% em todas as 15 views e sincronia temporal de legendas (`UI-AUD-04` / `A11Y-02`).

## 7. Resultados e 8. Evidências

### `A11Y-NEW-01` — Formulários sem `<label htmlFor>` e erros não anunciados em `AuthScreen.tsx`
- **Área:** WCAG 2.2 SC 1.3.1 (A), 3.3.2 (A), 4.1.3 (AA)
- **Evidência / Arquivo e linha:** `src/components/AuthScreen.tsx:583-630` (**`26` pares sem `htmlFor`/`aria-label`**; erro de login sem `role="alert"` em `625-629`). `e2e/wcag-contrast.spec.ts:127-134` checou apenas `color-contrast` no `AuthScreen`.
- **Impacto:** Leitores de tela não identificam campos nem anunciam falhas na tela de entrada.
- **Severidade:** **P0** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Ligar cada `<label htmlFor>` ao `id`, adicionar `aria-describedby` e `role="alert"`, e rodar regras completas `wcag2a/wcag2aa/wcag22aa` no `AuthScreen`.
- **Critério de aceitação futuro:** Zero violações `label` no axe em Login/Cadastro/Recuperação; erro anuncia via `role="alert"`.

### `A11Y-NEW-02` — Zero atributos `lang` em conteúdos de 17 idiomas e `<html lang="pt-BR">` estático
- **Área:** WCAG 2.2 SC 3.1.1 (A) e 3.1.2 (AA)
- **Evidência / Arquivo e linha:** `index.html:3` (`<html lang="pt-BR">`); `0` atualizações de `document.documentElement.lang` em `src/`; `0` atributos `\blang=` em `src/**/*.tsx`.
- **Impacto:** Leitores de tela pronunciam textos estrangeiros com sintetizador português.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Sincronizar `document.documentElement.lang` com `uiLocale` e aplicar `lang={courseBcp47}` em blocos no idioma-alvo.
- **Critério de aceitação futuro:** `<html lang>` muda com `uiLocale` e blocos de lição/revisão/tutor expõem BCP-47 válido.

### `A11Y-NEW-03` — `<div>`s clicáveis sem suporte a teclado e controles interativos aninhados
- **Área:** WCAG 2.2 SC 2.1.1 (A) e 4.1.2 (A)
- **Evidência / Arquivo e linha:** `src/components/steps/Phase8StepsView.tsx:194`, `src/components/GradedReadersView.tsx:219` (`div onClick` sem `role`/`tabIndex`/teclado); `src/components/steps/MatchingStepView.tsx:58-87`, `src/components/PodcastImmersionView.tsx:409-443` (`<button>` dentro de `<div role="button">`).
- **Impacto:** Teclado não reproduz falas de histórias/leitores; erro `nested-interactive`.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Usar `<button type="button">` nativo e separar botões irmãos em vez de aninhar.
- **Critério de aceitação futuro:** Zero `nested-interactive` e zero `div onClick` não acessível nos players/readers/podcasts.

### `A11Y-NEW-04` — 6 diálogos/overlays fora do `useAccessibleModal` (sem Focus Trap/Escape/Return Focus)
- **Área:** WCAG 2.2 SC 2.1.2 (A), 2.4.3 (A), 4.1.2 (A)
- **Evidência / Arquivo e linha:** `ConfirmDialog.tsx:31-123` (só Escape), `MobileBottomNav.tsx:215, 230-255` (sheet sem trap/Escape/`aria-expanded`), `SchoolsManagementPanel.tsx:449-451, 503-505` (2 dialogs inline), `SchoolCoordinatorPanel.tsx:745-747` (dialog inline), `LessonPlayer.tsx:504` (`fixed inset-0 z-50` sem `role="dialog"`/`aria-modal`/`inert`), `useAccessibleModal.ts:23-28` (não filtra elementos ocultos).
- **Impacto:** Foco escapa para a Sidebar/fundo atrás dos diálogos e do `LessonPlayer`.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Migrar os 6 overlays para `useAccessibleModal`, aplicar `inert` ao shell de fundo e filtrar elementos ocultos em `getFocusableElements`.
- **Critério de aceitação futuro:** Todas as 29 superfícies modais/overlays retêm foco, fecham com `Escape` e restauram foco.

### `A11Y-NEW-05` — Conflitos de atalhos em `useLessonKeyboard.ts` (`Enter` em botões e `Ctrl+R`)
- **Área:** WCAG 2.2 SC 2.1.4 (A) e 2.1.1 (A)
- **Evidência / Arquivo e linha:** `src/components/steps/useLessonKeyboard.ts:44-138` (`1–4` e `r/R` sem checar `ctrlKey/metaKey/altKey` nem opção de desligar; `Enter` global intercepta botões focados; `useEffect` sem array de dependências).
- **Impacto:** `Ctrl+R` dispara áudio; `Enter` no botão "Dica" ou "Sair" pode avançar/verificar a lição em vez de acionar o botão.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Ignorar modificadores, ignorar `Enter` quando foco estiver em `button,a,[role="button"]`, oferecer toggle em `SettingsModal` e adicionar array de dependências.
- **Critério de aceitação futuro:** `Enter` em qualquer botão aciona apenas ele; `Ctrl+R` não dispara TTS; toggle desativa atalhos de tecla única.

### `A11Y-NEW-06` — Feedback de resposta no `LessonFooterBar` sem `aria-live`
- **Área:** WCAG 2.2 SC 4.1.3 (AA)
- **Evidência / Arquivo e linha:** `src/components/steps/LessonFooterBar.tsx:57-125`.
- **Impacto:** Leitor de tela não anuncia acerto/erro nem explicação após verificar resposta.
- **Severidade:** **P1** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Envolver feedback em `<div role="status" aria-live="polite" aria-atomic="true">`.
- **Critério de aceitação futuro:** Resultado + explicação anunciados dinamicamente em leitores de tela.

### `A11Y-NEW-07` — Foco invisível (`outline-none` sem `focus-visible`) e alvos táteis `<24×24px`
- **Área:** WCAG 2.2 SC 2.4.7 (AA) e 2.5.8 (AA)
- **Evidência / Arquivo e linha:** `InteractiveVideoView.tsx:495, 524-530` (botões timeline `h-2.5` = **10px**), `NewsHub.tsx:288`, `MistakeNotebookView.tsx:205`, `NewsDictationGapFill.tsx:228`, `LiveSessionSchedulerForm.tsx:750`, `AssessmentsBuilderTab.tsx:330`; **medição Playwright real (`2026-12-20`)**: botões `<24px` em `TipsLibrary Guias` (`40`), `Imersão` (`29`), `NewsHub` (`11`), `VocabReview` (`8`), `AITutor` (`7`), `LearningPath` (`6` desktop / `3` mobile).
- **Severidade:** **P2** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Garantir `focus-visible:ring-2` onde há `outline-none` e aumentar hit-areas para `≥ 24×24px` (`≥ 44px` em mobile).
- **Critério de aceitação futuro:** Zero controles sem indicador de foco e zero alvos não-inline `<24×24px`.

### `A11Y-NEW-08` — Lacunas RTL no `LessonPlayer` e em `ScriptPhonicsStepView` (hebraico)
- **Área:** Acessibilidade RTL
- **Evidência / Arquivo e linha:** `src/components/LessonPlayer.tsx:504` (overlay fora de `<main>`, sem `dir`); `src/components/steps/ScriptPhonicsStepView.tsx:52` (checa só `=== 'ar'`).
- **Severidade:** **P2** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Usar `isRtlLanguage(...)` apenas nas áreas de conteúdo `ar` e `he`.
- **Critério de aceitação futuro:** Árabe e Hebraico exibem `dir="rtl"` corretamente no `LessonPlayer` e no `ScriptPhonicsStepView`.

### `A11Y-NEW-09` — `<video>` sem `<track kind="captions">`
- **Área:** WCAG 2.2 SC 1.2.2 (A)
- **Evidência / Arquivo e linha:** `src/components/InteractiveVideoView.tsx:454-469`.
- **Impacto:** Em tela cheia nativa, não há legendas acessíveis pelo player do navegador.
- **Severidade:** **P2** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Gerar Blob WebVTT dinâmico a partir de `activeClip.lines` e anexar `<track kind="captions" default />`.
- **Critério de aceitação futuro:** Player nativo exibe opção de legendas ativável em fullscreen.

### `A11Y-NEW-10` — Skip link sem `tabIndex={-1}` / PT hardcoded e escopo estreito do `axe`
- **Área:** WCAG 2.2 SC 2.4.1 (A) / Proteção de Regressão
- **Evidência / Arquivo e linha:** `src/App.tsx:673-679, 728-729`; `e2e/wcag-contrast.spec.ts:79, 127-214` (regras completas só em `LearningPath` e `VocabReview`).
- **Severidade:** **P3** | **Confiança / Classificação:** **CONFIRMADO**
- **Recomendação:** Adicionar `tabIndex={-1}` em `<main>`, localizar texto do skip link e estender `wcag2a/wcag2aa/wcag22aa` a todas as views principais.
- **Critério de aceitação futuro:** Ativar skip link move foco para `#main-content`; suíte `axe` completa cobre todas as views.

## 9. Resumo por Severidade
- **P0 (1):** `A11Y-NEW-01`. · **P1 (5):** `A11Y-NEW-02`..`06`. · **P2 (3):** `A11Y-NEW-07`..`09`. · **P3 (1):** `A11Y-NEW-10`.

## 10. Pontos Positivos
`useAccessibleModal` bem estruturado (20/23 `*Modal.tsx`), `prefers-reduced-motion`, tokens Alto Contraste AAA, escala de fonte (`sm`–`xl`), botão de transcrição acessível em `ListeningStepView` e integração existente com `@axe-core/playwright`.

## 11. Riscos
Exclusão funcional de alunos cegos ou dependentes de teclado nas telas de login, lição e áudio/vídeo.

## 12. Recomendações Prioritárias
Corrigir labels/alertas no `AuthScreen` (`A11Y-NEW-01`), atributos `lang` (`A11Y-NEW-02`), `aria-live` no `LessonFooterBar` (`A11Y-NEW-06`), atalhos de teclado (`A11Y-NEW-05`), fechar os 6 overlays fora do hook (`A11Y-NEW-04`) e alvos `<24px` (`A11Y-NEW-07`).

## 13. Critérios de Aceitação
Detalhados em `A11Y-NEW-01`..`A11Y-NEW-10`.

## 14. Pendências
Roteiro manual com NVDA, VoiceOver e TalkBack (`A11Y-02` / `UI-AUD-04`) e expansão de contraste AAA (`A11Y-10`).

## 15. Limitações (Honestidade `§G7`)
**Conformidade integral WCAG 2.2 AA NÃO declarada.** Testes manuais com leitores de tela reais e zoom 400% não foram executados nesta auditoria read-only.


---

## Atualização Pós-Remediação — Onda 0 (2026-12-20 / 2026-12-21)

### Rastreabilidade (§10)

| ID | Estado anterior | Causa-raiz | Alteração | Arquivos | Testes | Evidência | Risco residual | Estado final |
|---|---|---|---|---|---|---|---|---|
| `A11Y-NEW-01` | CONFIRMADO (P0) | 26 campos em `AuthScreen.tsx` sem associação `htmlFor`/`id` nem `role="alert"` em erros | Adicionados `id` único e `<label htmlFor>` em todos os inputs de Login/Recuperação/Cadastro (aluno, professor, escola), `role="alert" aria-live="assertive"` em erros e `role="status" aria-live="polite"` em sucesso de recuperação | `src/components/AuthScreen.tsx` | `src/components/__tests__/AuthScreen.a11y.test.tsx` | Vitest 128/128 arquivos (770/770 testes) verdes | Validação manual com leitor de tela (NVDA/VoiceOver) permanece recomendada | `RESOLVIDO E VALIDADO` |
