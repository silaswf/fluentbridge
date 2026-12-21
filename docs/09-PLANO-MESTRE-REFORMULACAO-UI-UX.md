<!-- @file docs/09-PLANO-MESTRE-REFORMULACAO-UI-UX.md — Plano Mestre Oficial de Simplificação Visual, Arquitetura de Navegação e Reformulação UI/UX do FluentBridge Academy (fases U0–U10, v25.0.0: UX-01..26 e UI-AUD-01..03/A11Y-08 concluídos; UI-AUD-04 aberto). -->

# FluentBridge Academy — Plano Mestre de Simplificação e Reformulação UI/UX (`U0–U10`)

> **Resumo Rápido (`v25.0.0`): Feito vs. Falta**
> - ✅ **Feito (`UX-01..UX-26`, `UI-AUD-01..03`, `A11Y-08`):** `23/23` modais acessíveis (`useAccessibleModal`/`role="dialog"` — inventário completo no final deste arquivo), `5` hubs na Sidebar, Dark Mode, scroll restore pós-`LessonPlayer`, `prefers-reduced-motion`, `data-testid="module-thematic-arc"` nos módulos, saneamento `overflow-y-auto`, ESLint `0` erros e E2E (`ui-baseline-student` + `human-audit-simulation`).
> - ⏳ **Falta (`UI-AUD-04`):** passe manual humano com leitor de tela (`NVDA`/`TalkBack`/`VoiceOver`) e conferência de ordem de foco.

> **Numeração documental:** este documento é oficialmente `docs/09-PLANO-MESTRE-REFORMULACAO-UI-UX.md` (`docs/08-PROTOCOLO-REVISAO-NATIVA.md` já existe; auditoria consolidada em `docs/03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md`).
>
> **Base empírica:** auditoria inicial realizada sobre a release **`v24.0.0` (commit `28574d6`)** e QA **`v24.0.1`**, combinando leitura de código-fonte, medições DOM via **Playwright Chromium** em `1440×900` (desktop) e `390×844` (mobile), inspeção visual de screenshots Light/Dark e testes de interação/rolagem reais (`vite preview`). **Nenhum problema foi inventado;** itens não inspecionados ao vivo estão marcados explicitamente como **`NOT TESTED`**.
>
> **Status atualizado (`v24.7.0`):** **todos os 26 itens (`UX-01` a `UX-26`) foram implementados** — Rodada 1 (`UX-01..UX-18`) concluída entre `v24.0.1` e `v24.3.0`, e **Rodada 2 (`UX-19..UX-26`)** implementada em código nesta entrega (`23/23` modais acessíveis via `useAccessibleModal`, `SurfaceCard` + Dark Mode explícito em `37` arquivos adicionais, `SidebarNavItems` em `5` hubs colapsáveis + `Gestão`, restauração de scroll pós-`LessonPlayer`, saneamento de `4` painéis `overflow-y-auto`, ESLint **`147 → 86` warnings / `0` erros / `0` `react-hooks/exhaustive-deps` / `0` `no-useless-assignment`**, alvos táteis mobile em `DualAudioButtons` e baseline E2E `e2e/ui-baseline-student.spec.ts`).

---

## PARTE 1 — Diagnóstico Global

### 1.1 Inventário da Interface Atual (`v24.0.0 / v24.0.1`)

**Rotas / Views principais (`NavView` em `src/components/Sidebar.tsx` — 15 destinos planos):**
- **Seção `Aprender` (5):** `learn` (Trilha de Aulas), `tracks` (Trilhas Especializadas), `tutor` (Conversação IA), `review` (Revisão & Vocab), `exams` (Simulados Oficiais).
- **Seção `Prática & Imersão` (6):** `community` (Comunidade & Ligas), `live` (Aulas ao Vivo), `immersion` (Imersão Áudio & Vídeo), `news` (Jornal Diário), `tips` (Guias & Gramática), `translator` (Tradutor).
- **Seção `Gestão` (3–4):** `certificates` (Certificados), `student_area` (Área do Aluno — *antes da v24.0.1 caía em seção órfã `"Outros"`*), `teacher` (Estúdio do Professor), `admin` (Admin Mestre).
- **Observação arquitetural:** `immersion` e `tips` renderizam o **mesmo componente** (`TipsLibrary.tsx`), diferindo apenas em `initialViewMode` (`podcasts` vs `tips`).

**Chrome persistente:**
- **Desktop (`lg+`, `1440×900`):** `Sidebar` sticky (`w-72` / `288px` expandida, `w-20` recolhida) contendo logo/escola, seletor de 17 idiomas, card do usuário + logout, grade Ofensiva/XP/Streak Freeze, 14–15 links em 3 seções, `OfflineSyncBadge`, `PomodoroFocusWidget`, botões `Resumo` + `Atalhos (?)`, `Conquistas & Medalhas`, `Configurações` (com badge de sotaque), `Tema` e links legais (`Privacidade · Termos`). **Altura medida:** `1419px` em viewport de `900px` (`+519px` de scroll vertical interno permanente).
- **Mobile (`<lg`, `390×844`):**
  - Header sticky (`51px`): avatar, `<select>` idioma, botão sotaque, badge ofensiva, badge XP, botão tema, botão **Configurações (`open-settings-btn-mobile`)**.
  - Bottom Tab Bar fixa (`56px`): `Trilha`, `Tutor IA`, `Revisão`, `Simulados` e **`Mais`**.
  - Gaveta **`Mais`** (`mobile-more-sheet`, `role="dialog"`): **23 botões + 2 links legais**, incluindo módulos restantes, `OfflineSyncBadge`, `Conquistas & Medalhas`, **Configurações (duplicado!)**, Idioma da Interface (`PT/EN/ES`), Tamanho da Fonte (`A-/A/A+/A++`), `Atualizar App`, `Privacidade & LGPD`, `Sincronizar Offline` (condicional), `Baixar App` e links legais.

**Modais gerenciados por `AppModalsLayer` (16+):**
`SettingsModal`, `PrivacyLgpdModal`, `LegalDocumentModal`, `AppDownloadGateway`, `AppUpdateModal`, `BadgesShowcaseModal`, `WeeklyRetrospectiveModal`, `KeyboardShortcutsModal`, `GoalOnboardingModal`, `Onboarding60sModal`, `MicroLessonModal`, `ExpressReviewModal`, `PlacementTestModal`, `TeacherLinkModal`, `TrailCheckpointModal`, `StudentAssessmentModal`, `OfflineConflictModal`, `PasswordRecoveryModal`.

### 1.2 Evidências Empíricas de Sobrecarga Visual (Playwright `1440×900` e `390×844`)

| Tela / View | Viewport | Altura (`scrollRatio`) | Botões visíveis | Botões *above the fold* | Alvos `<32px` | Pílulas `rounded-full` | Blocos/cards (`rounded-2xl/3xl`) | Scrolls aninhados | Overflow H |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| **`LearningPath` (Trilha)** | `1440×900` | `5633px` (`6.26×`) | **101** | **40** | 10 | **100** | **59** | 1 (`aside`) | Não |
| **`LearningPath` (Trilha)** | `390×844` | `9062px` (`10.74×`) | — | — | — | — | — | colisão `39px`* | Não |
| **`TeacherStudio` (Correções)** | `1440×900` | `1307px` (`1.45×`) | 49 | **47** | 10 | 12 | 18 | 1 (`aside`) | Não |
| **`SpecializedTracksHub`** | `1440×900` | `4671px` (`5.19×`) | 60 | 24 | 1 | 12 | **45** | 1 (`aside`) | Não |
| **`VocabReview`** | `1440×900` | `1035px` (`1.15×`) | 59 | **48** | 24 | 5 | 13 | 1 (`aside`) | Não |
| **`MockExamHub`** | `1440×900` | `2016px` (`2.24×`) | 55 | 32 | 1 | 23 | 31 | 1 (`aside`) | Não |
| **`TipsLibrary` (Imersão)** | `1440×900` | `1647px` (`1.83×`) | **166** | **51** | **141** | 22 | 26 | **2** | Não |
| **`TipsLibrary` (Guias)** | `1440×900` | `1206px` (`1.34×`) | **161** | **92** | **124** | 5 | 20 | 1 (`aside`) | Não |
| **`NewsHub` (Jornal)** | `1440×900` | `4041px` (`4.49×`) | **122** | 40 | **56** | 6 | 25 | 1 (`aside`) | Não |
| **`LiveClassroomView`** | `1440×900` | `1134px` (`1.26×`) | 41 | 26 | 5 | 6 | 13 | 1 (`aside`) | Não |
| **`CommunityHub`** | `1440×900` | `1890px` (`2.10×`) | 30 | 18 | 1 | 19 | 20 | 1 (`aside`) | Não |
| **`AdminPanel`** | `1440×900` | `5859px` (`6.51×`) | **84** | 31 | **46** | 16 | **38** | 1 (`aside`) | Não |

*\*Colisão `39px` abaixo do header mobile corrigida cirurgicamente na `v24.0.1` (`lg:sticky`).*

**Leituras-chave:**
- Em **`LearningPath` (`1440×900`)**, o usuário vê **40 botões, 100 pílulas e dezenas de caixas simultâneas** antes mesmo de rolar a primeira unidade. Entre o topo da tela e o primeiro card de unidade há **5 faixas horizontais empilhadas**: Hero azul (6 controles) → `TrailQuickActionsBar` (`Revisão Express`, `Trilhas Pro`, `Foco`) → `LearningPathFilters` sticky (título, busca, 6 filtros CEFR, `Baixar 3 próximas`, `Expandir todos`, `Recolher painel`) → card `retentionAlerts` → cabeçalho do `Módulo 1`.
- Em **`TipsLibrary` / `NewsHub`**, a alta contagem de botões (`122–166`) e alvos `<32px` (`56–141`) vem de **tokens de texto clicáveis / pares `🇺🇸 US` + `🇬🇧 UK` / `0.75x` + `1x` repetidos em cada card** (28 pares `US/UK` só em `TipsLibrary`).
- Em **`AdminPanel`**, tudo é empilhado verticalmente em uma única página de `5859px` (`6.51× vh`) sem abas nem seções recolhíveis.
- No **Windows**, bandeiras Unicode (`🇮🇳`, `🇺🇸`, `🇬🇧`) renderizam como duas letras (`IN`, `US`), gerando o rótulo visual duplicado **`"IN IN"`** no botão `Configurações` da `Sidebar` e da gaveta `"Mais"` (comprovado em `mobile-390-more-light.png` e `desktop-1440-admin.png`).

### 1.3 Mapa Sistemático de Redundâncias (8 Grupos Confirmados)

#### Caso prioritário: **Configurações no menu `"Mais"` vs. ícone no canto superior direito (Mobile)**
Análise das 5 questões obrigatórias:
1. **Executam exatamente a mesma função?** **Sim.** Ambos chamam o mesmo callback `onOpenSettings` e abrem o mesmo `SettingsModal`.
2. **Existe justificativa de UX para manter os dois?** **Não em simultâneo.** Com a gaveta aberta, o DOM exibe **2 controles ativos de Configurações ao mesmo tempo** (`settingsCountVisible: 2`), e `open-settings-btn-mobile` permanece visível no header acima do backdrop escurecido.
3. **Um deles deveria ser removido?** **Sim — remover a linha de Configurações de dentro da gaveta `"Mais"`** (ou mantê-la apenas em um dos locais; entre os dois, o **ícone de engrenagem no canto superior direito** é mais rápido — `1 toque` vs `2 toques` — e já segue a convenção padrão de apps mobile/PWA).
4. **Um deles deveria ser contextual ou condicional?** **Apenas para indicador de status:** o ícone no header mobile pode exibir um **dot sutil** quando houver atualização disponível (`hasAppUpdate`) ou pendência de sync (`pendingOutboxCount > 0`), sem precisar repetir o botão dentro do `"Mais"`.
5. **Qual organização oferece a experiência mais simples?**
   - **Mobile:** engrenagem única no header superior direito (1 toque) + remoção de `Configurações`, `Idioma da Interface` e `Tamanho da Fonte` inline da gaveta `"Mais"`.
   - **Desktop:** único item `Configurações` no rodapé da `Sidebar` (com indicador de status quando aplicável).

#### Outras 7 redundâncias comprovadas
| # | Funcionalidade | Onde aparece hoje (repetições) | Impacto |
| --- | --- | --- | --- |
| 1 | **Preferências (Tema, Idioma UI, Fonte, Alto Contraste)** | **4 superfícies:** `SettingsModal`, gaveta `"Mais"`, `StudentAreaView` (Aba 2) e `Sidebar` (rodapé + header mobile) | Usuário não sabe onde é a fonte oficial; manutenção quadruplicada |
| 2 | **Conquistas & Medalhas** | **3 locais:** `Sidebar`, gaveta `"Mais"` e `LearningPathHeader` (hero azul) | Disputa atenção com o CTA principal de estudo |
| 3 | **Retrospectiva / Resumo Semanal** | **2 locais:** `Sidebar` (`Resumo`) e `LearningPathHeader` (`Retrospectiva`) | Dois nomes diferentes para o mesmo modal |
| 4 | **Streak Freeze (`❄️`)** | **2 locais na mesma tela:** `Sidebar` e `LearningPathHeader` | Repetição visual sem nova informação |
| 5 | **Download Offline** | **3 locais:** `LearningPathFilters` (`Baixar 3 próximas`), `LearningPathHeader` (quando nível ≠ `ALL`) e `SettingsModal` (`Pacotes Offline CEFR`) | Três fluxos distintos para um único conceito |
| 6 | **Trilhas Especializadas (`Trilhas Pro`)** | **2 locais simultâneos:** `Sidebar` e `TrailQuickActionsBar` | Compete visualmente com `Revisão Express` |
| 7 | **Sincronização Offline (Outbox)** | **Duplicado dentro da própria gaveta `"Mais"`:** `OfflineSyncBadge` (topo) + botão `Sincronizar Offline` (rodapé) quando `pendingOutboxCount > 0` | Duas ações iguais a menos de 250px de distância |

### 1.4 Auditoria de Rolagem (Vertical, Horizontal, Fixos e Modais)

| Área / Teste | Estado `v24.0.0` | Estado pós-QA `v24.0.1` | Causa / Ação futura (`U1–U7`) |
| --- | --- | --- | --- |
| **Colisão sticky mobile (`390×844`)** | **FALHA:** barra `LearningPathFilters` (`sticky top-0 z-20`, `192px`) ficava **39px escondida** atrás do header (`51px`). Total de chrome fixo = **`299px` (`35,4%` da tela)**. | **CORRIGIDO (`lg:sticky`):** zero sobreposição no mobile; `192px` devolvidos ao fluxo natural. | Em `U7`, adotar filtros em modal/sheet compacto se necessário |
| **Reset de scroll ao trocar de view** | **FALHA:** trocar de aba mantinha `window.scrollY` anterior (`mobile-390-trilha-top.png` abriu no meio da página). | **CORRIGIDO (`window.scrollTo` em `activeView`).** | Em `U7`, preservar scroll apenas ao voltar de `LessonPlayer` |
| **Sidebar desktop (`1440×900`)** | **SCROLL INTERNO (`1419px` em `900px`)** — `Gestão`, `Pomodoro`, `Configurações` e `Privacidade` ficam fora da dobra. | Mantido (fora do escopo cirúrgico). | **`U1`:** reduzir navegação para 5 hubs + ocultar Pomodoro/atalhos em popover → **`0px` de scroll** |
| **`SettingsModal`** | **`1137px` em modal `808px`**, sem `role="dialog"` e **não fechava com `Escape`**. | **`role="dialog"`, `aria-modal`, `aria-labelledby` e `Escape` corrigidos.** | **`U2`/`U3`:** dividir em 3 abas curtas (`Voz`, `Aparência`, `Offline & Conta`) |
| **`TipsLibrary` (Guias)** | **2 scrolls aninhados** simultâneos (`aside` + container interno). | Mantido. | **`U6`:** eliminar container interno com altura fixa |
| **Overflow horizontal (11 views)** | **`0` views com overflow** (`docW === vw`). | Preservar. | Invariante obrigatório em todas as fases `U*` |
| **Páginas muito longas** | `LearningPath` (`5633px` / `9062px`), `AdminPanel` (`5859px`), `Tracks` (`4671px`), `NewsHub` (`4041px`). | Mantido. | **`U2`/`U5`/`U6`/`U8`:** abas, acordeões padrão recolhidos e paginação |

### 1.5 Pontos Fortes a Preservar (`G1`)
- **Zero overflow horizontal** em todas as 11 telas desktop e no mobile `390×844` / `360×800`.
- **Dark Mode estruturado** e suíte automatizada de contraste **WCAG 2.2 AA/AAA** (`e2e/wcag-contrast.spec.ts`).
- **Code-splitting real** (`React.lazy` + `Suspense` + `manualChunks`), `0` chunks > `500 kB`.
- **Split-pane produtivo no `TeacherStudio`** (lista à esquerda + editor de correção à direita, excelente em desktop).
- **Cards de `SpecializedTracksHub`** bem hierarquizados (precisam apenas de compactação vertical e remoção de duplicidade de botão).

---

## PARTE 2 — Radar de UI/UX (Matriz `P0–P3`)

| ID | Área / Módulo | Problema | Evidência | Impacto | Sev. | Freq. | Causa-raiz | Recomendação | Dep. | Critério de aceite |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **UX-01** | `LearningPathFilters` (Mobile) | Colisão sticky `39px` + `35,4%` de chrome fixo | Playwright `mobileScrollOverlap`: `stickyFilterTop=12 < headerBottom=51` | Alto — oculta título e busca | **P0** | Sempre | `sticky top-0 z-20` sob header `sticky top-0 z-30` | **CORRIGIDO na `v24.0.1`** (`lg:sticky`) | — | `stickyFilterOverlappedByHeader === false` |
| **UX-02** | `SettingsModal` | Sem `role="dialog"`, `aria-modal`, `aria-labelledby` e sem `Escape` | Playwright: `hasRoleDialog=false`, `settingsClosesOnEscape=false` | Alto — bloqueia teclado/a11y | **P0** | Sempre | Modal construído sem contrato ARIA/Escape | **CORRIGIDO na `v24.0.1`** | — | `role="dialog"` + `Escape` fecha em 100% dos casos |
| **UX-03** | `retentionNotifications` / Trilha | Alerta mostra `1943` cards vs `193` na Sidebar/Express | Screenshot `desktop-1440-trilha-top.png` | Alto — quebra confiança nos números | **P0** | Sempre | `computeRetentionAlerts` lia `user.vocab` bruto | **CORRIGIDO na `v24.0.1`** (`dueVocabCountOverride`) | — | Alerta exibe exatamente `dueVocabCount` (`193`) |
| **UX-04** | `Sidebar` + `AppMainView` | Rótulos obsoletos: `Trilhas (24)` vs `28` e Admin `2550` vs `2546` | Screenshots `tracks` e `admin` + `AppMainView.tsx:642` | Médio/Alto — inconsistência pós-M5 | **P1** | Sempre | Valores hardcoded em vez de fonte única | **CORRIGIDO na `v24.0.1`** (`SPECIALIZED_UNITS_PER_LANGUAGE`, `2546`) | — | 100% dos contadores vêm da fonte única |
| **UX-05** | `MobileBottomNav` + `SidebarNavItems` | `"Mais"` apagado em `tracks/news/translator/student_area` e seção órfã `"Outros"` | Playwright `mobileTracksMoreActive = text-slate-500` | Médio — desorienta navegação | **P1** | Alta | Lista hardcoded desatualizada | **CORRIGIDO na `v24.0.1`** | — | Destaque azul em todo item do `"Mais"`; zero `"Outros"` |
| **UX-06** | `App.tsx` | Troca de view não reseta scroll vertical | Screenshot `mobile-390-trilha-top.png` | Médio — usuário cai no meio da página | **P1** | Alta | Ausência de `scrollTo(0,0)` em `activeView` | **CORRIGIDO na `v24.0.1`** | — | Toda troca de view inicia em `scrollY === 0` |
| **UX-07** | `Sidebar` + `MobileBottomNav` | 15 itens planos na Sidebar (`1419px` > `900px` vh) e 23 botões no `"Mais"` | **Concluído (`v24.3.0`):** `Sidebar` compactada (`py-3`, streak+XP em faixa única, `Resumo/Atalhos/Medalhas` em 1 linha, `Configurações`+`Tema` lado a lado, itens `py-1.5 text-xs`) + gaveta `"Mais"` enxuta (`12` botões) | Alto — fadiga de decisão e scroll oculto | **P1** | Sempre | Crescimento incremental sem consolidação | **CONCLUÍDO (`v24.3.0`)** | U0 | `aside.scrollHeight <= 900px` em `1440×900` |
| **UX-08** | `MobileBottomNav` + `SettingsModal` | Configurações duplicadas (topo + `"Mais"`) e preferências em 4 superfícies | Antes: `settingsCountVisible=2`, `"Mais"=23 botões` · **Depois:** `settingsCountVisible=1`, `"Mais"=12 botões` (`-48%`), `StudentAreaView` delega ao `SettingsModal` | Alto — dúvida e ruído | **P1** | Sempre | Atalhos adicionados sem remover os antigos | **CONCLUÍDO (`v24.1.0`)** | U0 | `1` entrada de Configurações por viewport |
| **UX-09** | `LearningPath` | 5 faixas empilhadas acima da 1ª lição; `101` botões / `100` pílulas / `59` cards | **Integralizado na `v24.2.0`:** topo simplificado + `ModuleAccordionCard` sem repetição de 5 `<SkillBadge />` por card, dicas em `<details>` fora de `isNext`, padding compactado | Alto — carga cognitiva elevada | **P1** | Sempre | Adição cumulativa de widgets no topo | **CONCLUÍDO (`v24.2.0`)** | U1 | Cards mais compactos e menor densidade de pílulas |
| **UX-10** | `AdminPanel` | Página única de `5859px` (`6.51× vh`), `84` botões, `38` cards | **Depois:** `docH 5859→1617px` (**`-72%`**, **`1.80× vh`**), `visibleButtons 84→42` (**`-50%`**), `roundedPills 16→5` (**`-69%`**), 4 abas `role="tablist"` | Alto — operação lenta e confusa | **P1** | Média | Seções empilhadas sem abas | **CONCLUÍDO (`v24.1.0`)** | U3 | Altura inicial `≤ 1.8× vh`; navegação por abas |
| **UX-11** | `TipsLibrary` / `NewsHub` | `122–166` botões, `56–141` alvos `<32px` e 2 scrolls aninhados | **`v24.1.0` + `v24.2.0`:** `TipsLibrary` `nestedScrolls 2→1` (`0` em `main`), `tipsVisibleCount 24→12`, `guideVisibleCount 40→20`; `NewsHub` com `DualAudioButtons compact` | Médio/Alto — poluição visual e toque difícil | **P2** | Alta | Botões `US/UK`/`0.75x/1x` repetidos por card + `VirtualList` 720px | **CONCLUÍDO (`v24.2.0`)** | U3 | `0` scrolls aninhados; paginação inicial enxuta |
| **UX-12** | `Sidebar` / `MobileBottomNav` / `SettingsModal` | Badge de sotaque exibe **`"IN IN"`** no Windows | **Depois:** `hasDuplicateIN: false` em 100% das views (`<AccentBadge />` + `formatAccentOptionLabel`) | Médio — aparência quebrada | **P2** | Sempre (Win) | Windows não renderiza emoji de bandeira + `label` já contém código | **CONCLUÍDO (`v24.1.0`)** | U0 | Zero rótulos duplicados tipo `"IN IN"` |
| **UX-13** | `MobileBottomNav` | Rótulos truncados no `"Mais"` (`"Trilhas Especializ..."`, `"Imersão (Áudio & ..."`, `"Estúdio do Prof..."`) | Screenshot `mobile-390-more-light.png` → **`shortLabel` aplicado na `v24.1.0`** | Médio — legibilidade ruim | **P2** | Sempre (mob) | Labels longos em grid de 2 colunas | **CONCLUÍDO (`v24.1.0`)** | U0 | `0` rótulos com reticências no `"Mais"` |
| **UX-14** | `MobileBottomNav` | `OfflineSyncBadge` + botão `Sincronizar Offline` duplicados no `"Mais"` | Botão duplicado removido na `v24.1.0`; mantido apenas `OfflineSyncBadge` único | Baixo/Médio — redundância interna | **P2** | Offline | Adição posterior sem consolidar | **CONCLUÍDO (`v24.1.0`)** | U0 | `1` controle de sync no `"Mais"` |
| **UX-15** | `PomodoroFocusWidget` | Widget fixo ocupando ~150px permanentes na `Sidebar` | Convertido em botão recolhível `h-9` (**`36px` fechado**), expande sob demanda e fecha com `Escape` | Médio — empurra `Configurações` para fora da dobra | **P2** | Sempre | Componente fixo no rodapé da barra lateral | **CONCLUÍDO (`v24.2.0`)** | U0 | Widget ocupa `≤ 36px` fechado |
| **UX-16** | `SettingsModal` | Modal com `1137px` de altura (rolagem interna longa) | Organizado em 3 abas (`Voz & Aparência`, `Offline & Push`, `Conta & Legal`) mantendo `role="dialog"`, `aria-modal`, `Escape` e Fechar como 1º botão | Baixo/Médio — excesso de seções numa coluna | **P2** | Média | Acúmulo de opções sem abas | **CONCLUÍDO (`v24.2.0`)** | U3 | Altura do modal `≤ 680px` sem scroll longo |
| **UX-17** | `SpecializedTracksHub` | `45` cards e `5.19× vh` de altura | Estado inicial alterado para `business` (1 trilha visível por vez) mantendo aba `Todas (28)` e banner superior compacto | Baixo/Médio — scroll longo para explorar trilhas | **P2** | Média | Todas as 5 trilhas expandidas ao mesmo tempo | **CONCLUÍDO (`v24.2.0`)** | U3 | Altura com filtro `≤ 2.2× vh` |
| **UX-18** | `AITutor` | Fluxo inicial de conversa ainda mistura múltiplos chips/controles | `ScenarioPicker` paginado em 12 cenários + metas limitadas a 2 linhas; botão Memória Episódica movido para `TutorHeaderBar` liberando ~52px no chat | Médio — espaço útil comprimido | **P3** | Média | Acúmulo de features V9/4.0 | **CONCLUÍDO (`v24.2.0`)** | U0 | Cenário + input principal acima da dobra |

---

## PARTE 3 — Princípios da Nova Experiência & Orçamento de Densidade

### 3.1 Os 11 Princípios
1. **Simplicidade antes de ornamentação** — remover bordas, pílulas e gradientes que não comunicam estado ou ação.
2. **Clareza antes de quantidade** — um número oficial por métrica em toda a tela.
3. **Ação principal em destaque; secundárias discretas** — 1 CTA primário por tela/card.
4. **Progressive disclosure** — recursos avançados (Pomodoro, Atalhos, Filtros de Foco, Alertas extras, Enterprise B2B) ficam recolhidos ou em popover até serem solicitados.
5. **Menos redundância, zero perda funcional** — toda ação continua acessível, mas com **1 ponto canônico por viewport**.
6. **Navegação previsível** — rótulos curtos e idênticos entre desktop e mobile.
7. **Menos etapas para tarefas frequentes** — retomar lição, revisar SRS e abrir Configurações em `1 clique/toque`.
8. **Contexto por papel** — alunos não veem chrome de gestão; professores veem correções primeiro; admin vê operação tabulada.
9. **Respiro e ritmo tipográfico** — hierarquia clara entre título, subtítulo, meta e corpo.
10. **Consistência de Design System** — mesmo padrão de sotaque, botão, card, badge e modal em todo o app.
11. **Fluidez Desktop & Mobile** — zero sobreposição sticky, zero scroll aninhado desnecessário e alvos táteis `≥ 44×44px` em telas sensíveis ao toque.

### 3.2 Orçamento Objetivo de Densidade (Metas Mensuráveis)

| Métrica | Atual (`v24.0.0`) | Meta pós-`U1–U9` |
| --- | ---: | ---: |
| Destinos principais na Sidebar (desktop) | `14–15` planos | **`5` hubs + contexto de papel (`≤ 7`)** |
| Scroll interno na Sidebar (`1440×900`) | `+519px` (`1419px`) | **`0px` (`≤ 900px`)** |
| Botões *above the fold* na Trilha (`1440×900`) | `40` | **`≤ 22`** |
| Faixas entre topo e 1ª unidade (Trilha) | `5` | **`2` (Hero enxuto + barra de filtro)** |
| Chrome fixo no mobile (`390×844`) | `299px` (`35,4%`) | **`≤ 115px` (`≤ 13,6%`)** |
| Entradas de `Configurações` por viewport | `2` (mobile) / `4` superfícies | **`1` por viewport** |
| Botões na gaveta `"Mais"` (mobile) | `23` | **`≤ 10`** |
| Rótulos truncados (`...`) no `"Mais"` | `3+` | **`0`** |
| Scrolls aninhados em conteúdo (`main`) | até `2` (`TipsLibrary`) | **`0`** |
| Altura inicial de `AdminPanel` (`1440×900`) | `5859px` (`6.51× vh`) | **`≤ 1620px` (`≤ 1.8× vh`, em abas)** |

---

## PARTE 4 — Proposta de Arquitetura Futura

### 4.1 Consolidação da Navegação (`15` itens planos → `5` hubs + papel)

```mermaid
flowchart LR
  subgraph DESKTOP["Sidebar Desktop (<= 900px, zero scroll)"]
    A["1. Aprender (Trilha · Trilhas Pro · Simulados)"]
    B["2. Praticar (Revisao SRS · Tutor IA)"]
    C["3. Imersao (Podcasts · Videos · Jornal · Guias · Tradutor)"]
    D["4. Comunidade & Aulas (Ligas · Forum · Ao Vivo)"]
    E["5. Meu Progresso (Area do Aluno · Certificados · Medalhas)"]
    F["Condicional: Professor / Admin"]
    G["Rodape: Idioma/Sotaque · Pomodoro (popover) · Configuracoes"]
  end
```

**Mobile (`390×844`):**
- **Header fixo (`≤ 52px`):** Seletor de idioma/sotaque compacto + Ofensiva + **1 único botão de Configurações** (com dot opcional de atualização/sync).
- **Bottom Tab Bar (`≤ 58px`, 5 slots):** `Aprender`, `Praticar`, `Tutor IA`, `Imersão`, `Mais`.
- **Gaveta `"Mais"` enxuta (`≤ 10` controles, sem scroll, zero truncamento):** `Simulados`, `Comunidade`, `Ao Vivo`, `Certificados`, `Meu Progresso`, `Professor/Admin` (por papel), `OfflineSyncBadge` único e links legais (`Privacidade · Termos`). **Removidos do `"Mais"`:** botão `Configurações` duplicado, `Idioma UI`, `Tamanho da Fonte`, `Sincronizar Offline` duplicado e `Conquistas` solto (movido para `Meu Progresso`).

### 4.2 Unificação de Configurações (Fonte Única)
- **`SettingsModal` (único local oficial de preferências):** 3 abas curtas:
  1. `Voz & Aparência` (sotaque, tema Claro/Escuro/Sistema, idioma UI, fonte, alto contraste).
  2. `Offline & Notificações` (Wi-Fi only, pacotes CEFR, Web Push, fila offline).
  3. `Conta & Legal` (atualizar app, baixar app, LGPD/exportar dados, Privacidade, Termos, Sair).
- **`StudentAreaView` (Aba 2):** mantém apenas **Identidade** (nome, cor do avatar, vínculo docente, meta diária) e um link direto `"Abrir preferências de voz e aparência"` que abre o `SettingsModal`.
- **Header mobile / Rodapé desktop:** único ponto de entrada com `1 clique/toque`.

### 4.3 Decisões por Componente

| Componente / Bloco | Decisão | Justificativa |
| --- | --- | --- |
| `LearningPathHeader` | **Simplificar** | 1 CTA principal (`Continuar lição`) + barra de progresso discreta; mover `Retrospectiva`, `Medalhas`, `Teste de Nivelamento` e `Definir Objetivo` para menu `•••` / `Meu Progresso` |
| `TrailQuickActionsBar` | **Agrupar / Absorver** | Integrar `Foco` ao filtro CEFR e manter `Revisão Express` como pill contextual apenas quando `dueVocabCount > 0` |
| `LearningPathFilters` | **Simplificar** | Busca + pills CEFR em 1 linha compacta; `Download offline` e `Expandir todos` em popover `Opções` |
| `PomodoroFocusWidget` | **Progressive Disclosure** | Ícone/chip de timer compacto na barra/rodapé que abre popover ao clicar |
| `TipsLibrary` + `NewsHub` | **Unificar padrão** | Usar sotaque global do usuário (remover 28 pares duplicados `US/UK`) + toggle discreto de velocidade apenas no player ativo |
| `AdminPanel` | **Segmentar em Abas** | Quebrar `5859px` em 5 abas temáticas (`Resumo`, `Escolas & Usuários`, `Enterprise`, `Vozes & Quotas`, `Segurança`) |
| `SpecializedTracksHub` | **Compactar** | Abrir por aba da trilha selecionada (`Negócios` / `Tech` / `Saúde` / `Viagens` / `Sobrevivência`) em vez de empilhar 45 cards |
| `OfflineSyncBadge` | **Manter (único)** | Remover o botão duplicado de sync dentro da gaveta `"Mais"` |
| `TeacherStudio` | **Manter estrutura** | Split-pane já é eficiente em desktop; apenas padronizar cabeçalho e contraste Dark |

### 4.4 Contrato de Rolagem (Desktop vs. Mobile)
- **Um único scroll principal por tela** (`document.scrollingElement`), sem containers internos com `overflow-y: auto` em páginas de catálogo.
- **No mobile (`<lg`):** somente o header (`≤52px`) e a bottom nav (`≤58px`) podem ser fixos; filtros, buscas e banners **nunca** usam `sticky top-0`.
- **Ao trocar de aba principal:** `scrollTo(0, 0)` (já corrigido na `v24.0.1`). Ao fechar `LessonPlayer`, preservar a posição anterior da Trilha.
- **Modais longos:** divididos em abas curtas com `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, foco inicial, focus trap e `Escape`.

---

## PARTE 5 — Plano de Execução por Fases (`U0`–`U10`)

> Cada fase deve ser executada em PR/commit isolado, com gates completos (`lint`, `lint:headers`, `lint:rls`, `tsc`, `vitest`, `build`, `playwright`) antes de avançar.

| Fase | Objetivo | Escopo | IDs do Radar | Arquivos principais | Dep. | Risco | Testes / Aceite | Rollback |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **U0 — Baseline Visual** | Fechar lacunas de screenshots (`AITutor`, `LessonPlayer`, conta aluno real) | Capturar baseline completa e congelar métricas `metrics.json` | UX-18 | `scripts/`, `e2e/` | — | Baixo | Relatório visual de 100% das views + conta aluno | N/A (somente leitura) |
| **U1 — Simplificação da Navegação** | 15 itens → 5 hubs + eliminação das duplicações de Configurações/Mais/Pomodoro | Consolidar `Sidebar`, `MobileBottomNav`, remover duplicatas no `"Mais"`, corrigir truncamentos | UX-07, UX-08, UX-13, UX-14, UX-15 | `Sidebar.tsx`, `SidebarNavItems.tsx`, `MobileBottomNav.tsx` | U0 | Médio (seletores E2E) | `aside.scrollHeight <= 900`, `1` Settings/viewport, `"Mais"` `≤10` botões, `0` truncamentos | Revert PR / manter aliases `NavView` |
| **U2 — Redução de Densidade Visual** | Limpar topo da Trilha e quebrar `SettingsModal` em 3 abas | Hero enxuto (1 CTA), unificar `TrailQuickActionsBar`, compactar `LearningPathFilters`, `SettingsModal` tabulado | UX-09, UX-16 | `LearningPathHeader.tsx`, `TrailQuickActionsBar.tsx`, `LearningPathFilters.tsx`, `SettingsModal.tsx` | U1 | Médio | `≤22` botões *above the fold*; modal `≤680px` | Revert PR |
| **U3 — Design System & Tokens** | Padronizar botões, badges ISO (corrigir `"IN IN"`), cards e touch targets | Componente `<AccentBadge />`, `<SurfaceCard />`, `<ActionOverflowMenu />`, escala de altura mínima | UX-12 | `src/components/common/`, `src/styles/tokens.css`, `accentPreference.ts` | U0 | Baixo | `0` `"IN IN"`, tokens documentados, dark/light AA | Revert PR |
| **U4 — Dashboard & Onboarding** | Reduzir fricção inicial e concentrar progresso em `Meu Progresso` | Consolidar Medalhas/Retrospectiva/Metas em `StudentAreaView`, limpar banners duplicados | UX-08, UX-09 | `StudentAreaView.tsx`, `Progress360Dashboard.tsx`, `App.tsx` | U1, U3 | Baixo | ≤2 cliques para retomar estudo; zero banners conflitantes | Revert PR |
| **U5 — Core Learning Experience** | Melhorar fluidez de leitura e foco na Trilha e no `LessonPlayer` | Preservar scroll ao voltar de `LessonPlayer`, compactar `ModuleAccordionCard`, reduzir pílulas | UX-09 | `LearningPath.tsx`, `ModuleAccordionCard.tsx`, `LessonPlayer.tsx` | U2, U3 | Médio | Fluxo completo de lição + E2E `checkpoint-flow` verdes | Revert PR |
| **U6 — Módulos Especializados** | Limpar `TipsLibrary`, `NewsHub`, `SpecializedTracksHub` e `AITutor` | Remover botões `US/UK` repetidos por card, eliminar scrolls aninhados, abas em Trilhas | UX-11, UX-17, UX-18 | `TipsLibrary.tsx`, `NewsHub.tsx`, `SpecializedTracksHub.tsx`, `AITutor.tsx` | U3 | Médio | `≤45` botões/dobra, `0` scrolls aninhados, tracks `≤2.2× vh` | Revert PR |
| **U7 — Mobile, PWA, Rolagem & A11y** | Garantir conforto tátil `≥44px` e navegação por teclado/leitor de tela | Auditar `360×800`, `390×844`, `768×1024`; focus trap consistente em todos os modais | UX-01, UX-02, UX-11 | `MobileBottomNav.tsx`, `src/components/*Modal.tsx`, `index.css` | U1–U6 | Médio | `wcag-contrast.spec.ts` + `mobile-all-views.spec.ts` + axe 0 violações | Revert PR |
| **U8 — Professor & Admin** | Tornar `AdminPanel` e `TeacherStudio` operacionais sem scroll gigante | Abas no `AdminPanel` (`Resumo`, `Escolas & Usuários`, `Enterprise`, `Vozes & Quotas`, `Segurança`) | UX-10 | `AdminPanel.tsx`, `TeacherStudio.tsx` | U3 | Médio | `AdminPanel` altura inicial `≤1.8× vh` | Revert PR |
| **U9 — Performance Percebida** | Reduzir CLS, melhorar skeletons e eliminar warnings ESLint de hooks/efeitos | Revisar `ViewSkeleton`, memoização medida, reduzirwarnings `@typescript-eslint/no-explicit-any` críticos | — | `ViewSkeleton.tsx`, `AppMainView.tsx`, hooks | U1–U8 | Baixo | `0` chunks `>500 kB`, CLS `≤0.05`, `0` regressões | Revert PR |
| **U10 — Auditoria Independente Final** | Re-executar baseline completa de screenshots, métricas e E2E | Comparar antes (`v24.0.0`) × depois (`U1–U9`) em todas as telas e perfis | Todos | `docs/09`, `CHANGELOG.md`, `e2e/` | U0–U9 | Baixo | 100% do orçamento §3.2 atingido + aprovação humana | Bloquear release se houver regressão |

**Definition of Done padrão de cada fase (`U0–U10`):**
1. Nenhum contrato funcional, `data-testid` essencial, idioma ou política de segurança (`JWT/RBAC/RLS`) removido ou enfraquecido (`G1`).
2. `npm run lint` (`0` erros), `lint:headers`, `lint:rls`, `tsc --noEmit`, `exams:audit --strict`, `curriculum:audit`, `vitest run src`, `npm run build` (`0` warnings Rollup, `0` chunks `>500 kB`) e `npx playwright test` **100% verdes**.
3. Comparativo visual before/after (desktop `1440×900` + mobile `390×844`, Light & Dark) anexado.
4. Documentação atualizada (`CHANGELOG.md`, `docs/README.md`, `docs/09-PLANO-MESTRE-REFORMULACAO-UI-UX.md`).

---

## PARTE 6 — Governança, Validação e Escopo `NOT TESTED`

- **Conformidade obrigatória:** `AGENTS.md` (`§1` `@file`, `G1–G7`, `F0–F11`). Qualquer alteração de navegação preserva compatibilidade de `NavView` e redirecionamento de rotas antigas (`/privacidade`, `/termos`, `/verificar`, `/aula-fixa`).
- **Estratégia de `data-testid`:** manter `data-testid` existentes durante a transição (`U1–U2`); se um controle mudar de lugar, mover o `data-testid` ou atualizar apenas os testes da própria fase no mesmo PR.
- **Revisão linguística/nativa:** todos os **17 idiomas** permanecem **`REVISÃO_HUMANA_PENDENTE`** conforme [08-PROTOCOLO-REVISAO-NATIVA.md](./08-PROTOCOLO-REVISAO-NATIVA.md).

### Itens explicitamente registrados como `NOT TESTED` nesta auditoria
- **Instalação física do `FluentBridge-Setup-24.0.0.exe` / `24.0.1.exe`** em máquina Windows limpa.
- **Execução física do APK/AAB** em aparelho Android real (incluindo Android App Links, Widget e WorkManager).
- **Inspeção manual com leitores de tela** (NVDA / TalkBack / VoiceOver).
- **Sessão OAuth Google real de aluno em produção** percorrendo `AITutor` (com screenshot completo), `LessonPlayer` e `StudentAreaView` (testes automatizados usaram conta de admin local em `vite preview` + smoke test público em produção).

---

## PARTE 7 — Auditoria Rodada 2 (Pós-`v24.3.0`) & Novas Sugestões (`UX-19` a `UX-26`)

> **Escopo desta rodada:** varredura estática sistemática sobre `src/components/` (`*Modal.tsx`, cobertura Dark Mode, `overflow-y-auto`, `scrollTo`/`savedScroll`) e triage completo do ESLint (`npx eslint . --format json`) após a conclusão de `UX-01` a `UX-18`. Nenhum código de produção foi alterado nesta etapa.

### 7.1 Diagnóstico Estrutural Pós-`UX-01..UX-18`

Enquanto a **Rodada 1 (`UX-01..UX-18`)** resolveu as dores imediatas de densidade, duplicações, `AdminPanel`, `SettingsModal` em abas, `TipsLibrary`, `SpecializedTracksHub` e altura da `Sidebar` (`UX-07`), a **Rodada 2** identificou **6 lacunas estruturais** que ainda afetam acessibilidade, manutenção e fluidez:
1. **Acessibilidade heterogênea nos `23` modais** (apenas `3/23` cumprem o contrato completo de diálogo acessível).
2. **`45` componentes com `bg-white >= 3` e `0` classes `dark:bg-` explícitas**, dependendo de overrides CSS globais frágeis.
3. **`25` containers `overflow-y-auto` distribuídos em `24` arquivos** (incluindo painéis de dashboard/admin).
4. **`147` warnings ESLint** (`0` erros), sendo **`15` de `react-hooks/exhaustive-deps`** com risco real de closures obsoletas na UI.
5. **Sidebar ainda com `15` destinos planos:** `UX-07` eliminou o excesso vertical em `1440×900`, mas a consolidação cognitiva em **`5` hubs temáticos (§4.1)** segue em aberto como `U1-B`.
6. **Zero restauração de scroll pós-`LessonPlayer`:** `src/App.tsx` tem `2` chamadas `scrollTo` (reset para `0`) e `0` registros de `savedScroll`/`lastScroll`.

### 7.2 Inventário Verificado de Acessibilidade dos `23` Modais (`src/components/*Modal.tsx`)

| Modal | `role="dialog"` | `aria-modal` | `Escape` | Focus Trap | Return Focus | Status |
| --- | :---: | :---: | :---: | :---: | :---: | --- |
| `LegalDocumentModal.tsx` | ✅ | ✅ | ✅ | ✅ | ✅ | **Completo** |
| `PlacementTestModal.tsx` | ✅ | ✅ | ✅ | ✅ | ✅ | **Completo** |
| `TrailCheckpointModal.tsx` | ✅ | ✅ | ✅ | ✅ | ✅ | **Completo** |
| `SettingsModal.tsx` | ✅ | ✅ | ✅ | ✅ | ❌ | Parcial (falta retorno de foco) |
| `BadgesShowcaseModal.tsx` | ✅ | ✅ | ✅ | ❌ | ❌ | Parcial |
| `KeyboardShortcutsModal.tsx` | ✅ | ✅ | ✅ | ❌ | ❌ | Parcial |
| `WeeklyRetrospectiveModal.tsx` | ✅ | ✅ | ✅ | ❌ | ❌ | Parcial |
| `exams/ChainedOralExamModal.tsx` | ✅ | ✅ | ❌ | ❌ | ❌ | Incompleto |
| `ExpressReviewModal.tsx` | ✅ | ✅ | ❌ | ❌ | ❌ | Incompleto |
| `MicroLessonModal.tsx` | ✅ | ✅ | ❌ | ❌ | ❌ | Incompleto |
| `OfflineConflictModal.tsx` | ✅ | ✅ | ❌ | ❌ | ❌ | Incompleto |
| `PasswordRecoveryModal.tsx` | ✅ | ✅ | ❌ | ❌ | ❌ | Incompleto |
| `teacher/StudentIndividualReportModal.tsx` | ✅ | ✅ | ❌ | ❌ | ❌ | Incompleto |
| `TeacherLinkModal.tsx` | ✅ | ✅ | ❌ | ❌ | ❌ | Incompleto |
| `sidebar/LanguageSwitcherModal.tsx` | ❌ | ❌ | ✅ | ❌ | ❌ | Crítico (sem semântica dialog) |
| `AppUpdateModal.tsx` | ❌ | ❌ | ❌ | ❌ | ❌ | Crítico |
| `GoalOnboardingModal.tsx` | ❌ | ❌ | ❌ | ❌ | ❌ | Crítico |
| `HandsFreeAudioModal.tsx` | ❌ | ❌ | ❌ | ❌ | ❌ | Crítico |
| `Onboarding60sModal.tsx` | ❌ | ❌ | ❌ | ❌ | ❌ | Crítico |
| `PrivacyLgpdModal.tsx` | ❌ | ❌ | ❌ | ❌ | ❌ | Crítico |
| `steps/LessonHeartRecoveryModal.tsx` | ❌ | ❌ | ❌ | ❌ | ❌ | Crítico |
| `StudentAssessmentModal.tsx` | ❌ | ❌ | ❌ | ❌ | ❌ | Crítico |
| `teacher/StudentScheduleModal.tsx` | ❌ | ❌ | ❌ | ❌ | ❌ | Crítico |

**Totais verificados:** **`9/23`** sem `role="dialog"` nem `aria-modal`; **`15/23`** sem `Escape`; **`19/23`** sem Focus Trap; **`20/23`** sem retorno de foco ao elemento anterior.

### 7.3 Radar UI/UX Rodada 2 (`UX-19` a `UX-26` — Matriz `P0–P3`)

| ID | Área / Módulo | Problema / Oportunidade | Evidência Verificada | Impacto | Sev. | Recomendação | Critério de Aceite |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **UX-19** | **Modais (`23` arquivos)** | Contrato ARIA/teclado ausente ou parcial em `20/23` modais | Tabela §7.2: `9/23` sem `role="dialog"`, `15/23` sem `Escape`, `19/23` sem Focus Trap, `20/23` sem `returnFocus` | Alto — barreira real para teclado e leitores de tela (`WCAG 2.1.1 / 2.4.3`) | **P0** | Criar primitivo único `<BaseModal>` / hook `useAccessibleModal` (unificando `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, `Escape`, Focus Trap e restauração de foco) e migrar os `20` modais | `23/23` modais com contrato completo + teste E2E de Tab/Escape/returnFocus |
| **UX-20** | **Dark Mode (`45` componentes)** | `45` componentes usam `bg-white` (`≥ 3×`) com `0` classes `dark:bg-` explícitas | Top ofensores: `TopicCreatorTab.tsx` (`27`), `InteractiveVideoView.tsx` (`18`), `SchoolsManagementPanel.tsx` (`13`), `ClassesManagementTab.tsx` (`13`), `SchoolEnterprisePanel.tsx` (`12`), `CourseTranslatorView.tsx` (`9`), `ExamEvolutionPanel.tsx` (`9`), `HandsFreeAudioModal.tsx` (`9`), `AssessmentsBuilderTab.tsx` (`9`), `AdminUsersTab.tsx` (`8`), `SpeakingStepView.tsx` (`8`), `WritingStepView.tsx` (`8`), `PodcastImmersionView.tsx` (`8`), `VocabReview.tsx` (`7`), `GradedReadersView.tsx` (`6`) | Médio/Alto — risco de contraste instável ou superfícies claras vazando em Dark Mode | **P1** | Adotar `<SurfaceCard>` / tokens semânticos (`U3`) em vez de `bg-white` rígido e ampliar `wcag-contrast.spec.ts` para cobrir as views de Professor/Admin e passos de lição | `0` componentes críticos com `bg-white >= 3 && dark:bg- === 0` e contraste AA verde |
| **UX-21** | **Sidebar Desktop (`U1-B`)** | `UX-07` compactou altura (`≤ 900px`), mas manteve `15` destinos planos | Estrutura `SidebarNavItems.tsx` ainda lista `14–15` links simultâneos vs. arquitetura alvo de **`5` hubs temáticos (§4.1)** | Médio — carga cognitiva de varredura ainda acima da meta `§3.2` | **P1** | Agrupar progressivamente os `15` destinos nos `5` hubs (`Aprender`, `Praticar`, `Imersão`, `Comunidade & Aulas`, `Meu Progresso`) + seção contextual por papel, mantendo aliases `NavView` e `data-testid` | `≤ 7` itens de topo na Sidebar desktop sem perda de acesso em `≤ 2` cliques |
| **UX-22** | **Navegação `LearningPath ↔ LessonPlayer`** | Zero restauração de posição de scroll ao voltar de uma lição | `src/App.tsx`: `2` ocorrências de `scrollTo` (reset para `0`), `0` de `savedScroll`/`lastScroll`/`scrollY` | Médio — obriga o aluno a rolar novamente centenas/milhares de pixels até a unidade atual | **P2** | Salvar `window.scrollY` (ou `activeTopicId`) antes de abrir `LessonPlayer` e restaurar ao fechar mantendo reset `0` apenas em trocas de aba principal | Retorno de `LessonPlayer` restaura visualmente a posição da unidade anterior |
| **UX-23** | **Containers `overflow-y-auto`** | `25` ocorrências de `overflow-y-auto` em `24` arquivos | Inclui `PlacementTestModal` (`2`), `AdminHealthAndRetentionSection`, `AuditAndLatencyPanel`, `SchoolCoordinatorPanel`, `DualAudioButtons`, `LessonPlayer`, `BadgesShowcaseModal`, `SettingsModal` | Médio — risco de scroll traps aninhados em telas menores | **P2** | Manter `overflow-y-auto` somente onde é estruturalmente exigido (modais `max-h-[85vh]`, `VirtualList`, `LiveTranscriptPanel`) e remover scrolls internos em painéis de dashboard/admin | `0` scrolls aninhados em páginas de catálogo/admin fora de modais e listas virtuais |
| **UX-24** | **Saúde de Código & `U9` (`ESLint`)** | `147` warnings ESLint acumulados (`0` erros) | `byRule`: `@typescript-eslint/no-explicit-any` (`89`), `no-useless-assignment` (`33`), **`react-hooks/exhaustive-deps` (`15`)**, `@typescript-eslint/no-unused-vars` (`5`), `no-useless-escape` (`5`). Top arquivos: `courseCohesionMix.test.ts` (`21`), `applyExerciseMix.test.ts` (`20`), `wordBankA1Coverage.test.ts` (`11`), `googleMeet.js` (`8`), `courseBuilder.ts` (`4`), `srsEngine.ts` (`4`), `tts.js` (`3`) | Baixo/Médio — os `15` `exhaustive-deps` podem causar closures obsoletas e renders inconsistentes | **P2** | Priorizar primeiro os **`15` warnings de `react-hooks/exhaustive-deps`** em componentes/hooks de produção, depois `no-useless-assignment` e `any` em módulos de core (`googleMeet.js`, `courseBuilder.ts`, `srsEngine.ts`, `tts.js`) | `0` warnings `react-hooks/exhaustive-deps` e redução de `≥ 50%` no total de warnings |
| **UX-25** | **Alvos Táteis Mobile (`U7`)** | Botões secundários compactos podem ficar abaixo da área ideal em toque | Controles compactos em `DualAudioButtons`, `NewsHub`, `VocabReview` e tabelas de gestão em `<lg` | Médio — toques acidentais ou dificuldade motora em smartphones (`WCAG 2.5.8`) | **P2** | Garantir padding/hit-area mínima (`min-h-[44px]`/`min-w-[44px]` ou expansão invisível via pseudo-elemento) nos controles interativos primários/áudio em `<lg` | Auditoria Playwright mobile confirma `0` alvos de áudio/ação principal `< 40px` |
| **UX-26** | **Baseline Visual Conta Aluno (`U0`/`U10`)** | Falta suíte E2E dedicada capturando telas autenticadas de aluno | As medições da Rodada 1 usaram conta admin local; `AITutor`, `LessonPlayer` (Speaking/Writing/Listening) e `StudentAreaView` carecem de regressão visual automatizada | Baixo/Médio — mudanças futuras podem reintroduzir densidade sem alerta | **P3** | Criar `e2e/ui-baseline-student.spec.ts` cobrindo `AITutor`, `LessonPlayer` e `StudentAreaView` em `1440×900` e `390×844` (Light & Dark) com asserções do orçamento §3.2 | Suíte executada no CI validando altura, overflow H e ausência de sobreposição |

### 7.4 Mapeamento para Fases Restantes

| Fase (`docs/09`) | Novos Itens da Rodada 2 | Prioridade |
| --- | --- | --- |
| **`U1-B` (Navegação em Hubs)** | `UX-21` (`15 → 5` hubs na Sidebar) | P1 |
| **`U3` (Design System & Dark Mode)** | `UX-20` (`45` componentes sem `dark:bg-` explícito) | P1 |
| **`U5` (Core Learning Experience)** | `UX-22` (restauração de scroll pós-`LessonPlayer`) | P2 |
| **`U7` (Mobile, Rolagem & A11y)** | **`UX-19`** (P0, `23` modais), `UX-23` (`overflow-y-auto`), `UX-25` (alvos táteis) | **P0/P2** |
| **`U9` (Performance & Saúde de Código)** | `UX-24` (`147` warnings ESLint, foco em `15` `exhaustive-deps`) | P2 |
| **`U10` (Auditoria Final & Baseline)** | `UX-26` (`e2e/ui-baseline-student.spec.ts`) | P3 |

> **Escopo `NOT TESTED` mantido (honestidade `§G7`):** instalação física do `.exe` em Windows limpo, execução física de `.apk`/`.aab` em Android real, validação manual com leitores de tela (`NVDA` / `TalkBack` / `VoiceOver`) e sessão OAuth Google real de aluno em produção permanecem **`NOT TESTED`**.

---

# Adendo — Reauditoria Integral 2026-12-16 (`v24.7.0`, somente-leitura)

> **Método:** revalidação estática + evidência CI da entrega `v24.7.0` (runs `49725711047`/`49725720966`, todos os jobs `success`, incluindo `e2e-playwright` com `wcag-contrast`, `mobile-all-views` e `ui-baseline-student`). Nenhuma tela foi alterada nesta auditoria. Auditoria completa de acessibilidade consolidada em: [03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md](./03-AUDITORIA-360-E-ANALISE-DE-MERCADO.md) (§3.15).

## Situação revalidada

- **Confirmado:** os 26 itens `UX-01..UX-26` permanecem implementados (status no cabeçalho); as suítes `wcag-contrast`/`mobile-all-views`/`ui-baseline-student` foram executadas no CI da `v24.7.0` com sucesso; `:focus-visible` existe em `src/index.css`; `useAccessibleModal` cobre os modais; ~500 ocorrências de `data-testid` preservadas.
- O `PlacementTestModal` ganhou na C8.3 o cartão de listening (play / pular / erro de áudio) e o toggle de modo sem áudio — componentes novos que herdam o padrão de acessibilidade do modal, mas **sem spec Playwright dedicada** (ver UI-AUD-01).

## Novos achados (próximo ciclo UI — não executado)

| ID | Achado | Evidência | Status | Sev. |
| --- | --- | --- | --- | --- |
| **UI-AUD-01** | Cartão de listening do placement sem regressão visual/E2E dedicada em `390×844` (risco de overflow/empilhamento dos botões em idiomas com rótulos longos) | `src/components/PlacementTestModal.tsx` (`placement-listen-card`); `e2e/` sem spec de placement | **Confirmado** | P2 |
| **UI-AUD-02** | `prefers-reduced-motion` **ausente** em todo o `src/` — animações/transições não respeitam a preferência do sistema (WCAG 2.3.3/2.2.2) | grep `prefers-reduced-motion` = 0 ocorrências; `:focus-visible` presente em `src/index.css` | **Confirmado** | P3 |
| **UI-AUD-03** | Alvos de toque (`UX-25`) implementados, porém **não re-medidos** nesta auditoria em telas novas (listening/editor admin) | `docs/09` UX-25 (status anterior); sem medição nova | **Não validado** | P3 |
| **UI-AUD-04** | Leitura de tela (NVDA/TalkBack/VoiceOver) e ordem de foco manual seguem sem validação humana | escopo `NOT TESTED` acima | **Não validado** | P2 |

## Plano (próxima rodada UI — proposta, sem execução)

1. **Spec E2E do placement** (`UI-AUD-01`): abrir o CAT, forçar passo de listening (seed determinístico ou rota de teste), assertar cartão visível, botões ≥ área mínima e `scrollWidth ≤ innerWidth` em `390×844` nos idiomas com rótulos longos (de/ru/ar). Aceite: spec verde no CI.
2. **Reduced motion** (`UI-AUD-02`): media query global desligando animações não essenciais; aceite: contraste/animação com `prefers-reduced-motion: reduce` emulado sem quebra de layout.
3. **Auditoria tátil automatizada** (`UI-AUD-03`): estender `mobile-all-views` p/ medir alvos interativos principais < 40px em telas-alvo (placement, admin denso).
4. **Validação assistiva humana** (`UI-AUD-04`): roteiro NVDA+Chrome e VoiceOver/iOS com checklist arquivado; até lá, **não** declarar conformidade WCAG integral.

---

## Inventário Automatizado de Modais (`A11Y-08` · `v25.0.0` · `23/23`)

Gerado por `npm run audit:all` (`reports/platform-audit-complete.json`):

- `src/components/AppUpdateModal.tsx` ✅
- `src/components/BadgesShowcaseModal.tsx` ✅
- `src/components/exams/ChainedOralExamModal.tsx` ✅
- `src/components/ExpressReviewModal.tsx` ✅
- `src/components/GoalOnboardingModal.tsx` ✅
- `src/components/HandsFreeAudioModal.tsx` ✅
- `src/components/KeyboardShortcutsModal.tsx` ✅
- `src/components/LegalDocumentModal.tsx` ✅
- `src/components/MicroLessonModal.tsx` ✅
- `src/components/OfflineConflictModal.tsx` ✅
- `src/components/Onboarding60sModal.tsx` ✅
- `src/components/PasswordRecoveryModal.tsx` ✅
- `src/components/PlacementTestModal.tsx` ✅
- `src/components/PrivacyLgpdModal.tsx` ✅
- `src/components/SettingsModal.tsx` ✅
- `src/components/sidebar/LanguageSwitcherModal.tsx` ✅
- `src/components/steps/LessonHeartRecoveryModal.tsx` ✅
- `src/components/StudentAssessmentModal.tsx` ✅
- `src/components/teacher/StudentIndividualReportModal.tsx` ✅
- `src/components/teacher/StudentScheduleModal.tsx` ✅
- `src/components/TeacherLinkModal.tsx` ✅
- `src/components/TrailCheckpointModal.tsx` ✅
- `src/components/WeeklyRetrospectiveModal.tsx` ✅


---

# Adendo II — Reauditoria Independente Integral UI/UX (`2026-12-20` · `v25.0.0` / commit `b4dc659`)

## 1. Data e Identificação
- **Data:** `2026-12-20` · **Documento:** `docs/09-PLANO-MESTRE-REFORMULACAO-UI-UX.md` (Adendo II não-destrutivo)
- **Área:** UI/UX, Densidade Visual, Navegação, Rolagem, Mobile e Experiência (Auditoria N) · **Modo:** Read-only

## 2. Branch, Commit e Versão Examinados
- **Branch:** `main` · **Commit:** `b4dc65923f1c0280fbaecceaf9ea40f322a3ecbe` · **App:** `v25.0.0` · **Worker:** `v22.8.0`

## 3. Escopo & 4. Metodologia
Inspeção visual e funcional em **Playwright Chromium headless isolado** (com tráfego externo bloqueado) contra `vite preview` local (`http://localhost:4173/`) em **`1440×900`** (desktop) e **`390×844`** (mobile), capturando screenshots reais (`learn-desktop-1440`, `learn-mobile-390`, `lesson-player-1440`) e medindo DOM, scroll, overflow horizontal, botões, pílulas, cards, alvos `<24px`/`<32px` e scrolls aninhados. *(Nota: Chrome externo não estava com DevTools remoto ativo; inspeção visual realizada via Playwright Chromium headless sobre screenshots PNG.)*

## 5. Resumo Executivo & Revalidação `UX-01..UX-26` / `UI-AUD-01..04`
- **Confirmados como melhorados:**
  - `UX-08` (Configurações mobile única): `settingsVisibleCount === 1` no mobile!
  - `UX-10` (`AdminPanel` em abas): altura reduzida de `5.859px` → **`1.716px` (`1,91× vh`)**.
  - `UX-13` (Gaveta `"Mais"` mobile): `12` botões, **`0` truncamentos** na gaveta.
  - `UX-16` (`SettingsModal` em 3 abas): `role="dialog"`, `aria-modal="true"`, altura **`514px`**, fecha com **`Escape`**.
  - Zero overflow horizontal em **100% das telas medidas** (`1440×900` e `390×844`).
- **Regressões e achados reais persistentes (`UI-NEW-01`..`UI-NEW-07`):**
  - Sidebar desktop voltou a exceder `900px` (`924px`, `6` hubs expandidos, `20` botões visíveis).
  - Rótulos duplicados de bandeira no Windows (`us US`, `GB UK`) **reaparecem dentro do `LessonPlayer`**!
  - Trilha mobile ainda muito longa (`8.664px` / `10,27× vh`, `150` pílulas, `46` cards, `5` faixas antes do Módulo 1).
  - Dezenas de alvos `<24px` persistem em views autenticadas (contradizendo `UI-AUD-03` marcado como concluído em `docs/03`).

## 6. Inventário Medido ao Vivo (Playwright `2026-12-20`)
| Tela / View | Viewport | Altura (`scrollRatio`) | Overflow H | Botões | *Above Fold* | `<24px` | `<32px` | Pílulas | Cards | Scrolls Aninhados |
|---|---|---:|:-:|---:|---:|---:|---:|---:|---:|---:|
| **Landing (`AppDownloadGateway`)** | `1440×900` | `900px` (`1,00×`) | Não | 6 | 6 | 0 | 3 | 6 | 5 | 0 |
| **AuthScreen** | `1440×900` | `900px` (`1,00×`) | Não | 10 | 10 | 1 | 4 | 2 | 7 | 0 |
| **Trilha Mobile (`LearningPath`)** | `390×844` | **`8.664px` (`10,27×`)** | Não | **81** | 28 | **3** | **30** | **150** | **46** | 0 |
| **Trilhas Pro (`SpecializedTracks`)** | `1440×900` | `1.223px` (`1,36×`) | Não | 41 | 38 | 6 | 24 | 11 | 10 | 1 (`aside`) |
| **Simulados (`MockExamHub`)** | `1440×900` | `1.959px` (`2,18×`) | Não | 58 | 46 | 6 | 24 | 23 | 27 | 1 (`aside`) |
| **Revisão (`VocabReview`)** | `1440×900` | `1.030px` (`1,14×`) | Não | 62 | 62 | **8** | **47** | 11 | 9 | 1 (`aside`) |
| **Tutor IA (`AITutor`)** | `1440×900` | `1.910px` (`2,12×`) | Não | 65 | 51 | **7** | **31** | 25 | 15 | 1 (`aside`) |
| **Imersão (`TipsLibrary`)** | `1440×900` | `1.644px` (`1,83×`) | Não | **174** | **111** | **29** | **147** | 5 | 15 | 1 (`aside`) |
| **Jornal (`NewsHub`)** | `1440×900` | **`4.062px` (`4,51×`)** | Não | **110** | 54 | **11** | **64** | 6 | 20 | 1 (`aside`) |
| **Guias (`TipsLibrary`)** | `1440×900` | **`3.653px` (`4,06×`)** | Não | **96** | 57 | **40** | **90** | 26 | 15 | 1 (`aside`) |
| **Comunidade (`CommunityHub`)** | `1440×900` | `1.781px` (`1,98×`) | Não | 33 | 33 | 6 | 24 | 29 | 16 | 1 (`aside`) |
| **Admin (`AdminPanel`)** | `1440×900` | `1.716px` (`1,91×`) | Não | 46 | 38 | 6 | 30 | 5 | 14 | 1 (`aside`) |
| **LessonPlayer (`B1` aberto)** | `1440×900` | `10.215px`* | Não | **231** | 99 | **38** | **147** | **231** | **66** | **2** (`aside`+`main`) |

*\*Overlay `fixed inset-0 z-50` cobre a viewport, mas o DOM subjacente da Trilha continua montado com `10.215px`, mantendo todos os controles acessíveis por Tab.*

## 7. Resultados e 8. Evidências (`UI-NEW-01` .. `UI-NEW-07`)
- **`UI-NEW-01` (P2 · CONFIRMADO):** **Sidebar desktop voltou a ter scroll interno (`924px > 900px`)** com `6` hubs expandidos simultaneamente (`20` botões no `<nav>`). Contraria a meta `≤ 900px` de `UX-07`. Recomendação: iniciar `Imersão`/`Comunidade` recolhidos ou compactar espaçamento vertical em `SidebarNavItems.tsx`.
- **`UI-NEW-02` (P2 · CONFIRMADO):** **Bandeiras Unicode duplicadas no Windows dentro do `LessonPlayer` (`us US`, `GB UK`)** — observado visualmente em `lesson-player-1440.png` no header (`us US`) e em todos os botões de áudio de `VocabIntroStep` (`us US`, `GB UK`). Regressão parcial frente a `UX-12`. Recomendação: aplicar `<AccentBadge />` em `LessonHeaderBar` e `DualAudioButtons`.
- **`UI-NEW-03` (P1 · CONFIRMADO):** **Dezenas de alvos `<24×24px` (WCAG 2.2 SC 2.5.8) em views autenticadas** (`Guias`: 40, `Imersão`: 29, `NewsHub`: 11, `VocabReview`: 8, `AITutor`: 7, `LearningPath`: 6 desktop / 3 mobile). Contraria `UI-AUD-03` declarado concluído em `docs/03`. Recomendação: auditar e expandir `hit-area` mínima para `>= 24×24px` (ideal `44px` em mobile).
- **`UI-NEW-04` (P2 · CONFIRMADO):** **Trilha mobile com `8.664px` (`10,27× vh`), `150` pílulas, `5` faixas antes do Módulo 1 e truncamento/idioma misto** (screenshot `learn-mobile-390.png`: `"Continuar lição (A1): Cumprimentos e..."`, `"Módulo 1 · First Contacts, Identity & Ba..."` misturando PT e EN no título). Recomendação: simplificar topo para 2 faixas e localizar títulos de módulo.
- **`UI-NEW-05` (P2 · CONFIRMADO):** **`TipsLibrary` (Imersão/Guias) mantém densidade extrema** (`174` botões / `147` `<32px` em Imersão; `96` botões / `90` `<32px` em Guias; `NewsHub` `4.062px` / `110` botões). Recomendação: paginação mais enxuta e remoção de pares `US/UK` repetidos por card.
- **`UI-NEW-06` (P1 · CONFIRMADO):** **Overlay `LessonPlayer` não oculta DOM subjacente (`aria-modal`/`inert`) e tem excesso de chips no cabeçalho** (`lesson-player-1440.png` mostra barra de progresso + vidas + som + sotaque + ritmo + IRT + vocab + dica + 9–14 chips de passos em 2 linhas horizontais). Recomendação: aplicar `role="dialog" aria-modal="true"` + `inert` no fundo e simplificar header em mobile/desktop.
- **`UI-NEW-07` (P2 · CONFIRMADO):** **Rótulo/Badge redundante `"Revisão & Vocab (44)"` + pílula `"41"`** na Sidebar (`sidebar.navBtns`). Recomendação: exibir apenas 1 número claro (cards pendentes agora).

## 9. Resumo por Severidade · 10. Pontos Positivos · 11. Riscos · 12. Recomendações · 13. Critérios de Aceitação · 14. Pendências · 15. Limitações
- **Severidade (Adendo II):** `0` P0 · `2` P1 (`UI-NEW-03`, `UI-NEW-06`) · `5` P2 (`UI-NEW-01`, `02`, `04`, `05`, `07`).
- **Pontos positivos:** `SettingsModal` excelente (`514px`, 3 abas, `Escape`), `AdminPanel` tabulado (`1.716px`), mobile `"Mais"` sem duplicação de Configurações e zero overflow horizontal em todas as views.
- **Riscos:** Fadiga visual no mobile (`10,27× vh`), dificuldade motora nos `<24px` e perda de foco no `LessonPlayer`.
- **Recomendações:** Corrigir `<24px`, isolar `LessonPlayer` com `inert`, remover `"us US"`/`"GB UK"` via `<AccentBadge />`, colapsar hubs secundários na Sidebar e reduzir faixas do topo mobile.
- **Critérios de aceitação:** `aside.scrollHeight <= 900`, `0` `"us US"`, `0` alvos `<24px` em views principais e `LessonPlayer` isolado com `inert`.
- **Pendências:** Passe manual com leitor de tela (`UI-AUD-04` / `A11Y-02`).
- **Limitações (`§G7`):** Inspeção automatizada Playwright Chromium headless local (sem Chrome DevTools conectado, sem teste físico Android/iOS, sem leitor de tela humano).
