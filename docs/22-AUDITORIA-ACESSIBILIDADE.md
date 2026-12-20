<!-- @file docs/22-AUDITORIA-ACESSIBILIDADE.md — Auditoria de acessibilidade WCAG 2.2 AA do FluentBridge Academy (somente leitura) -->

# 22 — Auditoria de Acessibilidade (WCAG 2.2 AA)

> **Identificação:** Data 2026-12-16 · Base `v24.7.0` (commit `37d5174`, branch `main`) · CI runs `49725711047` e `49725720966` com sucesso ·
> **Escopo:** conformidade WCAG 2.2 AA — contraste e dark mode, teclado/foco, modais e diálogos, mobile 390×844, alvos de toque, movimento reduzido, alternativas de áudio/vídeo e uso com tecnologias assistivas ·
> **Metodologia:** auditoria somente leitura — greps no código, leitura de `docs/09`/`docs/06` e resultado das specs E2E no CI; sem teste manual com leitor de tela ·
> **Limitações:** **validação manual com screen readers (NVDA/JAWS/VoiceOver/TalkBack) NÃO realizada**; alvos de toque sem re-medição independente nesta auditoria; ordem de foco não auditada manualmente — esses itens estão marcados como **Não validado**, nunca como aprovado.

## 1. Resumo executivo

A base automatizada de acessibilidade é sólida para uma auditoria somente leitura: as specs `e2e/wcag-contrast.spec.ts` e `e2e/mobile-all-views.spec.ts` estão verdes no CI (run `49725711047`), os modais compartilham o hook `useAccessibleModal` (diálogo, Escape, focus trap e retorno de foco), há estilos `:focus-visible` em `src/index.css`, cerca de 151 ocorrências de `aria-label` em `src/` (excluindo testes), dark mode por `@custom-variant` com variantes explícitas e `ConfirmDialog` para ações destrutivas. O mobile 390×844 tem guarda automatizada de overflow horizontal (`scrollWidth ≤ innerWidth`).

As lacunas verificadas são concretas: **`prefers-reduced-motion` tem zero ocorrências em `src/`** (grep confirmado) — animações e transições não honram a preferência do sistema (A11Y-01, P3 Confirmado); **nenhum leitor de tela foi testado** (A11Y-02, P2 Não validado); os alvos de toque (UX-25 em docs/09) carecem de re-medição independente (A11Y-03). Nada disso invalida o trabalho automatizado, mas conformidade WCAG 2.2 AA **não pode ser declarada** sem validação manual com tecnologia assistiva e com pessoas usuárias.

### 1.1 Premissas e leitura dos resultados

- Esta auditoria separa três planos de evidência:
  - **automatizado** (specs E2E de contraste/overflow no CI);
  - **estrutural** (hook de modal, `:focus-visible`, `aria-label`, dark mode);
  - **manual com tecnologia assistiva** (leitor de tela, teclado, zoom 200%).
- Os dois primeiros planos são afirmáveis aqui.
- O terceiro está integralmente **Não validado**.
- Consequência: conformidade WCAG 2.2 AA **não é declarada**
  neste documento, em nenhuma linha.
- Qualquer leitura que transforme "spec verde" em
  "acessível aprovado" está fora do que a evidência sustenta.

### 1.2 O que foi verificado positivamente

- `wcag-contrast.spec.ts` e `mobile-all-views.spec.ts` verdes
  no CI run `49725711047` (pacote de evidências desta auditoria).
- Guarda de overflow horizontal em 390×844 executada por spec,
  não apenas por inspeção visual.
- Hook único de modal (`useAccessibleModal`) com Escape,
  focus trap e retorno de foco, usado em ampla gama de componentes.
- `:focus-visible` presente em `src/index.css`.
- ≈151 `aria-label` em `src/` (excl. testes) e ≈500 `data-testid`
  — o segundo número é infraestrutura de teste, não mérito de a11y.
- Dark mode por `@custom-variant` com variantes `dark:` explícitas,
  evitando texto claro sobre fundo claro por omissão.
- Ações destrutivas atrás de `ConfirmDialog`, conforme AGENTS §7.
- Placement com acomodação de áudio (pular listening sem penalidade)
  e nota de a11y registrada em docs/06 (F11).

### 1.3 O que deliberadamente não foi afirmado

- Nenhum leitor de tela é citado como testado.
- Nenhuma ordem de foco é descrita como lógica/verificada.
- Nenhum alvo de toque é declarado conforme sem medição.
- Nenhuma legenda de vídeo é afirmada ou negada em definitivo.
- A contagem "23/23 modais" é atribuída à sua fonte (docs/09),
  não reassinada por esta auditoria.

## 2. Inventário

| Item | Evidência (caminho verificado) | Estado |
|---|---|---|
| Meta WCAG AA | `AGENTS.md` §7 (contraste/dark mode) e §13 (UI/UX, overflow, modais tabulados); `docs/09` como plano mestre | Declarada |
| Spec de contraste | `e2e/wcag-contrast.spec.ts` — verde no CI run `49725711047` | Presente |
| Spec mobile todas as views | `e2e/mobile-all-views.spec.ts` — verde no CI; guarda `scrollWidth ≤ innerWidth` em 390×844 | Presente |
| Hook de modal acessível | `src/hooks/useAccessibleModal.ts`; uso amplo confirmado por grep (≥20 arquivos de componente); docs/09 e `src/utils/__tests__/ux19To25.test.tsx` afirmam 23/23 modais | Presente (contagem exata = ver nota) |
| Foco visível | Estilos `:focus-visible` em `src/index.css` | Presente |
| Rótulos ARIA | ≈151 ocorrências de `aria-label` em `src/` (excl. testes, conforme pacote de evidências) | Presente |
| Seletores de teste | ≈500 ocorrências de `data-testid` (não é evidência de acessibilidade por si só) | Presente |
| Dark mode | `@custom-variant dark` (`src/index.css`) + variantes `dark:` explícitas | Presente |
| Confirmação destrutiva | `ConfirmDialog` para exclusões/limpezas (`src/components/ConfirmDialog.tsx`, regra AGENTS §7) | Presente |
| Placement acessível | `PlacementTestModal` com nota de a11y em docs/06 (F11) | Presente (revisão manual pendente) |
| `prefers-reduced-motion` | **Zero ocorrências em `src/`** (grep desta auditoria) | **Ausente** |
| Validação com leitor de tela | Nenhum registro de teste NVDA/JAWS/VoiceOver/TalkBack; docs/09 registra NOT TESTED | **Não realizado** |
| Alternativas de áudio (listening) | Itens de listening são áudio-como-teste por desenho; modo sem áudio/pular (C8.3) como acomodação no placement | Presente (parcial — ver A11Y-05) |
| Legendas em vídeos interativos | Nenhuma ocorrência de caption/subtitle/transcript localizada em `src/data/interactiveVideos.ts`; possível implementação na camada de view não confirmada | **Não validado** |
| Alvos de toque (UX-25) | Reivindicado implementado em docs/09; sem re-medição independente nesta auditoria | **Não validado** |

Nota de contagem: o grep desta auditoria encontrou `useAccessibleModal` em ao menos 20 arquivos de componente (além do hook e do teste `ux19To25.test.tsx`). A afirmação "23/23 modais" é o **status registrado em docs/09**; a contagem exata modal a modal = **Não validada** independentemente aqui.

## 3. Achados

| ID | Achado | Evidência | Status | Sev | Impacto | Recomendação |
|---|---|---|---|---|---|---|
| A11Y-01 | Preferência de movimento reduzido ignorada: `prefers-reduced-motion` com **zero** ocorrências em `src/` | Grep em `src/` = 0 resultados (confirmado nesta auditoria) | Confirmado | P3 | Usuários com vestibulopatias/TPDAH-enjoo expostos a animações/transições sem opt-out do sistema (WCAG 2.3.3/2.2.2 relacionados) | Adicionar media query global desligando/reduzindo animações e transições decorativas; manter feedback essencial; cobrir com teste |
| A11Y-02 | Nenhuma validação manual com leitor de tela (NVDA/JAWS/VoiceOver/TalkBack) | docs/09 registra NOT TESTED; nenhum roteiro/resultado de screen reader no repo | **Não validado** | P2 | Ordem de foco, anúncios (`aria-live`), nomes acessíveis e operabilidade por teclado-só não são comprováveis por grep/spec de contraste | Roteiro manual mínimo por fluxo crítico (login, lição, placement, checkpoint, modal) com NVDA+Chrome e VoiceOver+Safari; registrar resultados por tela |
| A11Y-03 | Alvos de toque (UX-25) sem re-medição independente | Afirmação de implementação em docs/09; nenhuma medição executada nesta auditoria | **Não validado** | P3 | Botões/controles abaixo de 24×24 CSS px (WCAG 2.2 AA alvo mínimo 2.5.8) podem persistir em telas não medidas | Medir todos os controles interativos em 390×844 (script de auditoria de bounding boxes) e publicar a lista de exceções justificadas |
| A11Y-04 | Foco visível existe globalmente, mas ordem de foco e armadilha de foco fora dos modais não foram auditadas manualmente | `:focus-visible` em `index.css`; focus trap apenas via `useAccessibleModal` | Indício | P3 | Navegação por teclado pode ser ilógica em views densas mesmo com indicador visível | Percurso Tab manual documentado por view crítica; corrigir `tabindex` positivo e heróis fora de ordem |
| A11Y-05 | Listening sem transcrição é desenho intencional (áudio é o teste), com acomodação de pular sem penalidade no placement; equivalência para usuários surdos em lições regulares = não evidenciada | `placementEngine.ts` (itens de listening puláveis, modo sem áudio); nenhum transcript localizado nos dados de listening | Indício | P2 | Critério 1.2.x (mídia temporizada) e inclusão de alunos surdos dependem de política pedagógica explícita | Definir e documentar a acomodação (pular sem penalidade em toda lição? transcrição pós-resposta?) e aplicá-la uniformemente |
| A11Y-06 | Contraste e overflow mobile têm guarda automatizada verde no CI | `wcag-contrast.spec.ts` + `mobile-all-views.spec.ts` no run `49725711047` | Confirmado | — (positivo) | Regressão visual/overflow é detectada em CI | Manter as specs bloqueantes; adicionar estados não cobertos (ex.: modais abertos) ao escopo |
| A11Y-07 | Modais usam hook compartilhado com Escape, focus trap e retorno de foco | `src/hooks/useAccessibleModal.ts`; suíte `ux19To25.test.tsx` | Confirmado (desde que a contagem 23/23 seja reprovada por A11Y-08) | — (positivo) | Experiência de diálogo consistente | Manter proibição de modal sem o hook (lint/teste) |
| A11Y-08 | Contagem "23/23 modais" não reprovada modal a modal nesta auditoria | Grep encontrou ≥20 componentes com o hook; afirmação origina-se de docs/09 | **Não validado** (contagem) | P3 | Modal fora do hook escaparia da afirmação | Inventário modal a modal (arquivo, hook sim/não) anexado à docs/09 com data |
| A11Y-09 | Legendas/descrições em vídeos interativos não localizadas no arquivo de dados | Grep caption/subtitle/transcript em `src/data/interactiveVideos.ts` = 0 | **Não validado** | P3 | Critérios 1.2.2/1.2.3 podem ficar descobertos se a implementação estiver só na view (ou ausente) | Verificar `InteractiveVideoView` e afins; registrar onde as legendas vivem ou implementar por dado |
| A11Y-10 | Dark mode com variantes explícitas; contraste em dark depende da spec, não de inspeção manual | `@custom-variant` + `dark:`; `wcag-contrast.spec.ts` | Indício | P3 | Combinações novas de token podem regredir sem a spec cobrir o estado | Incluir dark mode e alto contraste AAA (tokens) nas asserções da spec |

### 3.1 Notas detalhadas por achado

**A11Y-01 (reduced-motion — Confirmado, P3).**
É a única lacuna "provável por ausência":
o grep em `src/` retornou zero para
`prefers-reduced-motion`. Não é preciso teste com
usuário para afirmar a ausência no código.
A correção é pequena (media query global) —
mas animações intrínsecas de feedback (pulso de XP,
transição de etapa) precisam de substituto estático,
não apenas de desligamento em bloco.

**A11Y-02 (screen readers — Não validado, P2).**
É a pendência mais grave do documento, porque é
impeditiva: sem NVDA/VoiceOver/TalkBack, não há como
saber se nomes acessíveis, `aria-live` e ordem de
leitura funcionam. Spec de contraste não responde
pergunta de leitor de tela. Docs/09 já registra
NOT TESTED — esta auditoria apenas reitera o bloqueio.

**A11Y-03 (alvos de toque — Não validado, P3).**
UX-25 é afirmação de docs/09. Re-medição independente
exige executar a aplicação e medir bounding boxes;
nesta auditoria somente leitura, isso não foi feito.
O critério de referência é o alvo mínimo da WCAG 2.2 AA
(2.5.8: 24×24 CSS px, com exceções).

**A11Y-04 (foco/teclado — Indício, P3).**
Indicador visível existe (global). Ordem lógica de Tab,
ausência de `tabindex` positivo e foco inicial correto
em views densas são perguntas de percurso manual,
não respondíveis por grep. Nos modais, o hook cobre o caso.

**A11Y-05 (listening — Indício, P2).**
Não é defeito de implementação; é decisão pedagógica
com consequência de acessibilidade: se o áudio é o teste,
transcrição permanente destruiria o item.
A acomodação correta precisa ser uniforme e documentada
(pular sem penalidade em toda lição? transcrição após
a resposta?) — hoje a evidência cobre o placement.

**A11Y-06 (contraste/overflow — positivo).**
Guarda automatizada verde é o melhor tipo de evidência
desta auditoria para esses dois critérios.
Limite honesto: a spec cobre os estados que ela visita;
modais abertos e dark mode dependem do escopo dela.

**A11Y-07 (modais — positivo).**
Concentrar comportamento acessível num hook só é a
decisão arquitetural certa: corrige uma vez, vale em tudo.

**A11Y-08 (contagem 23/23 — Não validado).**
Grep encontrou ≥20 componentes com o hook, o que torna
o número plausível, mas "plausível" não é "contado".
A fase A3 fecha a conta modal a modal.

**A11Y-09 (legendas de vídeo — Não validado).**
O arquivo de dados não contém caption/subtitle/transcript.
Isso não prova ausência no produto (pode morar na view),
apenas que a evidência não foi localizada onde se esperava.

**A11Y-10 (dark mode — Indício).**
Variantes explícitas reduzem o risco clássico
(escuro sobre escuro), mas token novo sem visita da
spec continua sendo risco residual.

## 4. Plano de evolução

| Fase | Ação | Aceite / validação |
|---|---|---|
| A0 — Movimento reduzido | Media query `prefers-reduced-motion` global + revisão de animações em cascata (XP, confetes, transições de tela) | Grep ≥1 ocorrência efetiva; teste provando animações desligadas sob a preferência; feedback não-animado mantido |
| A1 — Screen reader readiness | Roteiro manual NVDA/Chrome + VoiceOver/Safari nos fluxos críticos; corrigir nomes acessíveis, `aria-live` e ordem de leitura | Relatório por fluxo com resultado passa/falha e evidência (gravação/prints anonimizados); falhas viram issues com Sev |
| A2 — Alvos de toque medidos | Auditoria automática de bounding boxes ≥24×24 px (alvo WCAG 2.2 AA 2.5.8) em 390×844, com exceções justificadas | Relatório com lista de violações zerada ou exceções aprovadas e documentadas |
| A3 — Inventário de modais | Tabela modal a modal confirmando `useAccessibleModal`, `role="dialog"`, `aria-modal`, Escape e retorno de foco | Contagem fecha com a afirmação de docs/09 ou a afirmação é corrigida |
| A4 — Mídia acessível | Política de legendas/transcrição para vídeos e acomodação uniforme para listening (A11Y-05/A11Y-09) | Critérios 1.2.2/1.2.3 cobertos por dado ou exceção pedagógica documentada |

## 5. Pendências de validação

- **Leitores de tela (NVDA/JAWS/VoiceOver/TalkBack): NÃO TESTADO** — pendência impeditiva para declarar conformidade WCAG 2.2 AA (A11Y-02).
- **`prefers-reduced-motion`: ausência Confirmada** (zero ocorrências em `src/`) — correção é implementação, não validação (A11Y-01).
- **Alvos de toque: Não validado** independentemente (A11Y-03).
- **Ordem de foco fora de modais: Não validado** manualmente (A11Y-04).
- **Contagem exata 23/23 de modais: Não validada** modal a modal (A11Y-08).
- **Legendas em vídeos interativos: Não validado** (A11Y-09).
- **Acomodação de listening para usuários surdos: Indício** — política uniforme não evidenciada (A11Y-05).
- **Zoom 200%/400% e reflow (WCAG 1.4.10) em views densas:
  Não validado** — a guarda de overflow cobre 390×844,
  não ampliação de texto.
- **Teclado completo (operar lição, checkpoint e placement
  só com Tab/Enter/Espaço/setas): Não validado** manualmente.
- **Anúncios dinâmicos (`aria-live`) em feedback de lição,
  XP e erros de formulário: Não validado** com leitor de tela.
- **Contraste de estados não visitados pela spec
  (modais abertos, dark mode, alto contraste): Não validado**
  além do escopo atual de `wcag-contrast.spec.ts`.

## 6. Referências cruzadas

- Plano mestre UI/UX, specs e status dos modais: [09 — Plano Mestre de Reformulação UI/UX](./09-PLANO-MESTRE-REFORMULACAO-UI-UX.md)
- PlacementTestModal e nota F11: [06 — Plano de Reestruturação Curricular](./06-PLANO-REESTRUTURACAO-CURRICULAR.md)
- Áudio, listening e TTS/STT (alternativas e degradação): [10 — Auditoria Mestre de Áudio, TTS, Vozes e Sotaques](./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md)
- Engajamento/onboarding (primeira impressão e fricção): [20 — Engajamento, Onboarding e Retenção](./20-AUDITORIA-ENGAJAMENTO-RETENCAO.md)
- Infraestrutura (CI, specs E2E como gate): [21 — Infraestrutura, Custos e Sustentabilidade](./21-AUDITORIA-INFRAESTRUTURA-CUSTOS.md)
- Auditorias irmãs: docs/11–19 (demais dimensões) · Documento mestre de auditorias: docs/23 (consolidação)
