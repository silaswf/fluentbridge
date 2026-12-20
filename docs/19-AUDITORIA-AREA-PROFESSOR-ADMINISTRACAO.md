<!--
@file docs/19-AUDITORIA-AREA-PROFESSOR-ADMINISTRACAO.md — Auditoria da experiência do professor e da administração do FluentBridge Academy
@description Inventário de AdminPanel/TeacherStudio e subpainéis, controles de acesso e destrutivos, quotas/custos e gates escolares, achados PROF-01.. e plano de evolução. Documento de auditoria (somente leitura na origem).
@exports Inventário verificado, mapa de controles, achados, plano de evolução, pendências de validação
-->

# Auditoria de Professor/Admin — Experiência do professor e administração

> **Data:** 2026-12-16 · **Base:** `v24.7.0` (commit `37d5174`, branch `main`) ·
> **Escopo:** `TeacherStudio`, `AdminPanel` e subpainéis (`admin/*`, `teacher/*`),
> gestão de turmas/alunos/escolas, correção de submissões, quotas/custos,
> rotas administrativas de PITR e controles de acesso/destrutivos.
> **Metodologia:** inspeção estática do código-fonte (incl. contagem de linhas e
> `grep` de `isMasterAdminEmail`) + relatórios de auditoria curricular/exames +
> CI (runs `49725711047` e `49725720966`, `success`) + diretrizes de densidade
> visual de [`docs/09`](./09-PLANO-MESTRE-REFORMULACAO-UI-UX.md).
> **Limitações:** sem dados reais de professores/administradores; nenhum estudo
> de usabilidade docente esteve disponível. Estrutura de painéis e controles
> foram verificados; **usabilidade e tempo-de-tarefa com pessoas reais, não**.

## 1. Resumo executivo

A superfície docente/administrativa é ampla e funcionalmente completa no código:
turmas e alunos, correção de submissões (`reviewed`/`pending`), heatmap CEFR e
analytics de turma, construtor de tópicos/avaliações, gestão de escolas com
códigos/portal por QR, painel de quotas com projeções Azure (alertas 75%/90%,
AUD-14), painel de vozes/TTS e rotas administrativas de PITR. Os controles
sensíveis estão restritos ao Admin Mestre (`isMasterAdminEmail` em
`src/config/appConfig.ts`), exclusões exigem `ConfirmDialog`, e a exibição de
nomes docentes passa por `getTeacherDisplayName` — proteções confirmadas por
leitura de código.

Os dois problemas centrais não são de existência, e sim de **carga e evidência**:
(1) os painéis concentram muitas responsabilidades — a densidade visual tratada
em `docs/09` (abas/progressive disclosure, teto de altura inicial) é a mitigação
em curso, mas esta auditoria a classifica como **indício** P2 até haver medição
com professores reais; (2) **não há estudo de usabilidade docente** na base de
evidência — tempo de correção, taxa de erro de operação e satisfação não foram
medidos, então qualquer afirmação sobre a experiência do professor é
`Não validado`.

Há ainda uma dependência estrutural a vigiar: a consistência entre o que o
painel exibe e o estado real depende da sincronização por blob e de
`mergePlatformStates` (que preserva `reviewed` sobre `pending` e tombstones).
Isso está correto por desenho (§8), mas significa que latência/falha de sync
pode apresentar visão defasada ao professor — risco classificado como indício
P3, a monitorar com telemetria, não como defeito comprovado.

O opt-in escolar de gate `strict` (exigir pré-requisito/checkpoint como bloqueio)
segue pendente como `CUR-08` em [`docs/06`](./06-PLANO-REESTRUTURACAO-CURRICULAR.md)
§34: o toggle auditado por escola/tenant ainda não foi entregue, o que limita a
adoção institucional onde a escola quer trilha obrigatória.

Em síntese: **controles e proteções confirmados; experiência do professor não
validada**. As duas afirmações convivem sem se anularem (§G7).

## 2. Inventário

### 2.1 Componentes (caminhos e tamanhos verificados por leitura direta)

| Componente | Caminho | Linhas* | Responsabilidade principal |
|---|---|---:|---|
| Painel administrativo (raiz) | `src/components/AdminPanel.tsx` | 475 | Hub admin; compõe as seções de `admin/*` |
| Estúdio do professor (raiz) | `src/components/TeacherStudio.tsx` | 531 | Hub docente; compõe as abas de `teacher/*` |
| Gestão de escolas | `src/components/admin/SchoolsManagementPanel.tsx` | — | Tenants/escolas, códigos de acesso e portal escolar |
| Painel corporativo escolar | `src/components/admin/SchoolEnterprisePanel.tsx` | — | Visão enterprise da escola |
| Coordenação escolar | `src/components/admin/SchoolCoordinatorPanel.tsx` | — | Coordenação pedagógica da escola |
| Códigos escolares (admin) | `src/components/admin/AdminSchoolCodesCard.tsx` | — | Códigos de acesso vinculados a escolas |
| Usuários (admin) | `src/components/admin/AdminUsersTab.tsx` | — | Gestão de contas/roles |
| Vozes/áudio (admin) | `src/components/admin/AdminVoicesTab.tsx` | — | Configuração de TTS/vozes (ver `docs/10`) |
| Quotas e billing | `src/components/admin/QuotasAndBillingPanel.tsx` | — | Consumo, cotas e projeções Azure (alertas 75%/90%) |
| Saúde/retenção | `src/components/admin/AdminHealthAndRetentionSection.tsx` | — | Indicadores de saúde e retenção |
| Auditoria/latência | `src/components/admin/AuditAndLatencyPanel.tsx`, `WorkerAuditPanel.tsx` | — | Logs operacionais e auditoria do Worker (sem PII/segredos) |
| Segurança/compliance | `src/components/admin/SecurityCompliancePanel.tsx` | — | Postura de segurança/LGPD |
| Turmas (professor) | `src/components/teacher/ClassesManagementTab.tsx` | — | Criar/editar turmas, vínculos |
| Analytics de turma | `src/components/teacher/ClassAnalyticsTab.tsx`, `ClassCefrHeatmapTab.tsx` | — | Progresso da turma e mapa CEFR |
| Correção de submissões | `src/components/teacher/SubmissionsGradingTab.tsx` | — | Fila `pending` → `reviewed`, feedback ao aluno |
| Criador de tópicos | `src/components/teacher/TopicCreatorTab.tsx` | — | Autoria de tópicos pelo docente |
| Avaliações | `src/components/teacher/AssessmentsBuilderTab.tsx` | — | Montagem de avaliações |
| Tarefas/agenda | `src/components/teacher/AssignmentsSection.tsx`, `StudentScheduleModal.tsx` | — | Atribuições e agenda do aluno |
| Relatório individual | `src/components/teacher/StudentIndividualReportModal.tsx` | — | Visão por aluno |
| VIP/config. escolar | `src/components/teacher/VipStudentsPanel.tsx`, `SchoolSettingsTab.tsx` | — | Alunos VIP e ajustes da escola |
| Porta de Admin Mestre | `src/config/appConfig.ts` (`isMasterAdminEmail`, linha 52) | — | Restringe códigos/ controles globais — gate usado em `App.tsx`, `useAuthSession`, `useAdminHandlers`, `useTeacherHandlers` (verificado por `grep`) |
| Nome docente canônico | `getTeacherDisplayName(teacher, state.teacherName)` | — | Exibição padronizada de nomes (AGENTS §7) |
| Confirmação destrutiva | `ConfirmDialog` | — | Exclusões/desvínculos/limpezas exigem confirmação (§7) |
| Cotas (Worker) | `cloudflare-worker/lib/quotas.js` + `/api/admin/quotas` | — | Rate limit/min + cota diária R2 por endpoint pago (Gemini/Workers AI/Deepgram), refletido no painel |

\* Contagem por leitura direta na base `37d5174` (475/531). Divergência com o
pacote inicial desta auditoria (457/505) registrada em §5 — vale o valor verificado.

### 2.2 Fluxos críticos do professor/admin

1. **Turma → aluno → tarefa → correção:** o professor cria a turma (`ClassesManagementTab`),
   atribui tarefas (`AssignmentsSection`) e corrige em `SubmissionsGradingTab`,
   onde `reviewed` prevalece sobre `pending` no merge — correção publicada não
   pode ser rebaixada por sync atrasado (`mergePlatformStates`, §8).
2. **Escola → códigos/QR → acesso do aluno:** `SchoolsManagementPanel` e
   `AdminSchoolCodesCard` geram o vínculo escolar; o portal por QR reduz fricção
   de primeiro acesso sem abrir controles globais ao docente.
3. **Admin → quotas:** `QuotasAndBillingPanel` consome `/api/admin/quotas`
   (rate limit por minuto + cota diária no R2), incluindo projeções Azure F0 com
   alertas em 75%/90% (AUD-14) — custo visível **antes** de estourar a cota.
4. **Admin → vozes/PITR:** `AdminVoicesTab` (TTS/sotaques, ver `docs/10`) e rotas
   administrativas de PITR ficam atrás do gate de Admin Mestre; nenhuma chave ou
   segredo é exibida no cliente (§8).

### 2.3 Proteções confirmadas por leitura

- `isMasterAdminEmail` definido uma única vez em `src/config/appConfig.ts:52` e
  consumido nos handlers de sessão/admin/professor — fonte única da verdade (§G2).
- Exclusões (usuário, turma, tópico, tarefa), desvínculos e limpezas passam por
  `ConfirmDialog` (§7) — nenhum caminho destrutivo de um clique confirmado.
- `mergePlatformStates` preserva submissões `reviewed`, checkpoints aprovados,
  maior `masteryByConcept` e tombstones (`deletedUserIds` etc.) (§11.13/§8).
- Logs de auditoria do Worker são operacionais e sem segredos/PII (§G4): tokens,
  chaves e conteúdo pessoal não aparecem em painéis de diagnóstico variante.

## 3. Achados

| ID | Achado | Evidência | Status | Sev | Impacto | Recomendação |
|---|---|---|---|---|---|---|
| PROF-01 | Densidade/complexidade dos painéis admin e docente concentra muitas responsabilidades | `AdminPanel.tsx` (475 linhas) + 11 subpainéis em `admin/*`; `TeacherStudio.tsx` (531) + 11 abas em `teacher/*`; mitigação de altura/abas em [`docs/09`](./09-PLANO-MESTRE-REFORMULACAO-UI-UX.md) | Indício | P2 | Curva de aprendizado do painel e risco de erro operacional em telas longas; mitigação existe (abas/progressive disclosure, `AdminPanel ≤1,8×vh`) mas sem medição com usuários | Medir com professores reais (tempo de tarefa, erros) antes de nova simplificação; priorizar abas no topo da hierarquia (`docs/09`) e preservar `data-testid` (§13) |
| PROF-02 | Ausência de estudo de usabilidade com professores/administradores reais | Nenhuma fonte de estudo, sessão ou métrica de tarefa docente na base de evidência | Não validado | P2 | Não se pode afirmar que corrigir, montar turma ou ler quotas é eficiente; melhorias de UI ficam sem baseline | Rodar estudo mínimo (5–8 docentes, tarefas nomeadas: corrigir submissão, criar turma, interpretar quota) com protocolo e resultados anexados; repetir após mudanças em `docs/09` |
| PROF-03 | Controles destrutivos com confirmação obrigatória e acessos sensíveis restritos ao Admin Mestre | `ConfirmDialog` (§7); `isMasterAdminEmail` (`appConfig.ts:52`, usos verificados por `grep`); `teacherAccessCode` restrito (§8) | Positivo confirmado | — (positivo) | Exclusão acidental e escalonamento de privilégio são bloqueados por desenho; fonte única do gate | Preservar em qualquer refactor de painéis; novo controle global nasce atrás do mesmo gate, com teste de negação |
| PROF-04 | Consistência exibido×real depende de blob sync + `mergePlatformStates` | Fluxo de sincronização e regras de precedência `reviewed`> `pending` e tombstones (§8/§11.13) | Indício | P3 | Professor pode ver fila defasada se o sync atrasar/falhar; o desenho é não-destrutivo, mas a **percepção** pode divergir do estado servidor | Telemetria de defasagem exibida (ex.: "sincronizado há Xs"/estado `stale` explícito); nunca mostrar sucesso fictício em falha de sync (§G4/G5) |
| PROF-05 | Opt-in de gate `strict` por escola pendente (`CUR-08`) | [`docs/06`](./06-PLANO-REESTRUTURACAO-CURRICULAR.md) §34–§35: `gateMode`/`checkpointGateMode` seguem `soft` globalmente; exportador de revisão nativa também aberto | Confirmado | P3 | Escolas não conseguem exigir pré-requisito/checkpoint aprovado como bloqueio; adoção institucional fica limitada ao modo recomendativo | Entregar toggle `strict` por tenant com trilha de auditoria, log e rollback para `soft` sem perda (plano C8.4/C9.3 de `docs/06`); testes de negação por escola |
| PROF-06 | Visibilidade de custos/quotas madura (projeções Azure e alertas 75%/90%) | `QuotasAndBillingPanel.tsx` + `/api/admin/quotas`; cotas R2 por endpoint pago (§6/§G6) | Positivo confirmado | — (positivo) | Admin enxerga consumo e projeção antes do estouro; linguagem de alerta explícita, sem transformar `quota` em sucesso | Manter endpoint pago novo **só** com rate limit + cota diária + reflexo no painel; revisar limiares 75%/90% com dados reais de consumo |
| PROF-07 | Sem telemetria de tarefa docente (tempo de correção, gargalos de fila) | Nenhum contador de tempo-de-tarefa/throughput de correção na base de evidência | Não validado | P3 | Sem baseline, não há como saber se a fila `pending` cresce por volume, fricção de UI ou sync (PROF-04) | Instrumentar eventos agregados sem PII (abertura→conclusão da correção, tamanho de fila por turma) respeitando §G4; publicar baseline antes de otimizar |
| PROF-08 | Hubs ainda relativamente grandes, porém já decompostos em subpainéis focados | 475/531 linhas nos hubs com extração para `admin/*` e `teacher/*` (§2.1) contra o teto anti-monólito de §5 do AGENTS | Confirmado | P4 | Risco residual de acoplamento nos hubs, mitigado pela decomposição existente; refatorar sem evidência de dor violaria §G1 | Só extrair mais quando PROF-02/PROF-07 apontarem dor concreta; toda extração preserva `data-testid` e fluxos aprovados |

## 4. Plano de evolução

| Fase | Ação | Aceite / validação |
|---|---|---|
| PROF-F1 — Baseline de uso docente | Instrumentação agregada sem PII: tempo de correção, tamanho de fila `pending`, uso por aba, erros de operação | Baseline publicado; zero PII/segredo em eventos (§G4); painel exibe estado de sync (`fresh`/`stale`) |
| PROF-F2 — Estudo de usabilidade | Sessões moderadas com professores reais nas tarefas críticas (turma, correção, quota) | Relatório com n, tarefas, sucesso/tempo/erros; achados viram backlog nomeado — não opinião |
| PROF-F3 — Gate `strict` escolar (fecha CUR-08) | Toggle `gateMode`/`checkpointGateMode = strict` por escola/tenant, com log e rollback | Teste de negação por tenant; rollback para `soft` sem perda de progresso; unidade concluída nunca some (§11.3) |
| PROF-F4 — Densidade guiada por evidência | Aplicar abas/progressive disclosure (`docs/09`) **onde** PROF-F2 apontar fricção, mantendo uma única entrada de Configurações por viewport | Re-teste das tarefas de PROF-F2 com melhora medida; zero regressão em `data-testid`/acessibilidade (WCAG AA, 390×844) |
| PROF-F5 — Sincronia percebida | Indicador honesto de frescor do estado nos painéis e retry visível em falha de sync | Falha de sync nunca aparece como sucesso (§G4); `reviewed` nunca rebaixado em teste de merge |

Critério de parada: simplificação visual sem melhora medida em PROF-F2/F4 não
avança como "melhoria de UX" — fica registrada como hipótese (§G7). Nenhuma fase
autoriza commit, deploy ou publicação por si só (autonomia e gates do AGENTS).

## 5. Pendências de validação

Relatório no vocabulário do §G7 (sem conversão entre categorias):

- **Implementado:** hubs e subpainéis de `admin/*` e `teacher/*`, filas
  `pending`/`reviewed`, quotas com projeções Azure, gate Admin Mestre,
  `ConfirmDialog`, `getTeacherDisplayName`, merge não-destrutivo.
- **Testado automaticamente:** suíte e CI verdes na base `v24.7.0`/`37d5174`
  (runs `49725711047` + `49725720966`); proteções de acesso/destrutivo verificadas
  por leitura de código nesta auditoria.
- **Testado manualmente:** não declarado por esta auditoria (sem sessões com
  docentes/admins reais anexadas).
- **Validado em ambiente real:** **não verificado** para usabilidade docente e
  throughput de correção (`PROF-02`, `PROF-07`).
- **Não verificado:** tempo-de-tarefa, taxa de erro operacional, percepção de
  frescor do sync (`PROF-04`, indício a monitorar).
- **Bloqueado ou pendente:** `strict` escolar bloqueado por `CUR-08`
  (`docs/06` §34, desbloqueio = PROF-F3); avaliação auditiva de vozes depende de
  `docs/10`.

**Discrepância registrada:** o pacote inicial desta auditoria citava
`AdminPanel.tsx` com 457 linhas e `TeacherStudio.tsx` com 505; a contagem direta
na base auditada é **475** e **531**, respectivamente. Os valores verificados são
os que constam em §2.1; a diferença não altera nenhum achado (os dois hubs já
estavam decompostos em subpainéis nos dois casos).

## 6. Referências cruzadas

- Currículo, gates e radar CUR-08: [`docs/06-PLANO-REESTRUTURACAO-CURRICULAR.md`](./06-PLANO-REESTRUTURACAO-CURRICULAR.md)
- Revisão nativa e pacotes de avaliação: [`docs/08-PROTOCOLO-REVISAO-NATIVA.md`](./08-PROTOCOLO-REVISAO-NATIVA.md)
- Densidade visual, abas e limites de altura dos painéis: [`docs/09-PLANO-MESTRE-REFORMULACAO-UI-UX.md`](./09-PLANO-MESTRE-REFORMULACAO-UI-UX.md)
- Vozes/TTS nos painéis admin: [`docs/10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md`](./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md)
- Irmãos desta série de auditoria: [`docs/17-AUDITORIA-LOCALIZACAO-I18N-L10N.md`](./17-AUDITORIA-LOCALIZACAO-I18N-L10N.md), [`docs/18-AUDITORIA-ADAPTATIVIDADE-PERSONALIZACAO.md`](./18-AUDITORIA-ADAPTATIVIDADE-PERSONALIZACAO.md), [`docs/19-AUDITORIA-AREA-PROFESSOR-ADMINISTRACAO.md`](./19-AUDITORIA-AREA-PROFESSOR-ADMINISTRACAO.md) (este) e demais documentos da série 11–22, conforme o documento-mestre `23` da mesma rodada de auditoria (2026-12-16).
- Regras permanentes: `AGENTS.md` §7 (UI/confirmação/`getTeacherDisplayName`), §8 (segurança/LGPD/`mergePlatformStates`), §13 (diretrizes de UI/UX) e §G1/G4 (não regressão e observabilidade).
