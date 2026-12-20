<!-- @file docs/23-RELATORIO-MESTRE-SAUDE-PLATAFORMA.md — Relatório mestre da Auditoria Integral 2026-12-16 (somente-leitura, base v24.7.0/37d5174): radar de saúde das 15 áreas, topologia de riscos, causas-raiz, priorização, roadmap Ciclo 9 e critérios de saída. Consolida docs/06, 09, 10 (adendos) e docs/11–22. -->

# 23 — Relatório Mestre de Saúde da Plataforma

> **Identificação:** Auditoria Integral do FluentBridge Academy · **Data:** 2026-12-16 · **Base:** `v24.7.0` (commit `37d5174`, branch `main`; Worker `v22.5.0`) · **Modo:** somente-leitura — nenhuma alteração de código, configuração, dados ou infraestrutura; nenhum commit/push/deploy nesta execução. · **Metodologia:** inspeção estática do repositório, inventário medido (arquivos/linhas/rotas/schema/bundle), relatórios gerados na entrega (`reports/curriculum-audit.json`, `reports/exams-audit.json`), suítes existentes e evidência de CI (runs `49725711047`/`49725720966`, `completed/success` em todos os jobs). · **Limitações:** sem requisições a produção, sem testes invasivos, sem dados reais de alunos/professores/custos, sem validação com tecnologia assistida e sem revisão nativa — tudo classificado como **Não validado** onde aplicável.

---

## 1. Visão geral

O FluentBridge Academy chega à `v24.7.0` com a **engenharia automatizada em estado forte**: currículo íntegro e medido (2.537 unidades, `ptLeakCount=0`, `textProfilePending=0`), placement com listening opcional acessível (935 questões), gates bloqueantes verdes em CI (secret-scan, auditorias curricular/de exames, E2E, builds multiplataforma), RLS em 29/29 tabelas e sync não-destrutivo por merge. Nenhum achado **P0** foi confirmado em nenhuma área.

Os riscos reais concentram-se em três frentes: **(i) validação humana/linguística pendente em escala** — todos os 17 idiomas seguem `REVISÃO_HUMANA_PENDENTE` (currículo, listening, áudio A7), o que bloqueia apenas a *declaração* de paridade integral, não o uso; **(ii) superfícies runtime não exercitadas** — autorização efetiva do Worker por papel, uploads, concorrência multi-dispositivo e restore PITR foram desenhados/testados em lógica, mas não validados em ambiente real; **(iii) ausência de telemetria de produto** — há observabilidade técnica (erros/Web Vitals), mas nenhuma evidência de comportamento de aprendizagem/retenção, de modo que eficácia adaptativa e de engajamento permanecem **Não validadas**.

## 2. Radar de saúde

> Contagens = achados **problema** por severidade (linhas positivas P4 e controles críticos “P1\*” de `docs/15` não contam como defeito). Cobertura = quanto da área a auditoria conseguiu inspecionar (não é nota de qualidade).

| Área | Estado geral | Principais problemas | P0 | P1 | P2 | P3 | Confiança | Cobertura da auditoria | Pendências-chave | Doc |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Currículo & pedagogia | Bom (técnico) | Revisão nativa ausente; `CUR-08` aberto; residuais `mixed` | 0 | 1 | 1 | 3 | Alta | Alta | `docs/08` assinado; C9.1/C9.2 | [06](./06-PLANO-REESTRUTURACAO-CURRICULAR.md) Parte VIII |
| UI/UX | Bom | Sem E2E do placement/listening; `reduced-motion` ausente; SR não testado | 0 | 0 | 2 | 2 | Média-Alta | Média-Alta | Spec do placement; roteiro SR | [09](./09-PLANO-MESTRE-REFORMULACAO-UI-UX.md) Adendo |
| Áudio/TTS/Vozes | Bom (técnico) | `A7` pendente; placement em dialeto padrão; sonda × roteiros | 0 | 1 | 0 | 2 | Média | Média | Escuta nativa 65 sotaques | [10](./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md) Adendo |
| Arquitetura/Engenharia | Adequado c/ riscos | Monólitos (`App.tsx`, `AITutor.tsx`); switch 17 casos no `courseLoader`; blob de estado | 0 | 0 | 3 | 4 | Alta | Alta | Decomposição incremental; medir blob | [11](./11-AUDITORIA-ARQUITETURA-ENGENHARIA.md) |
| Segurança/Privacidade | Adequado, não exercitado | CORS `*` c/ `Authorization` (indício); matriz rota×papel e uploads não validados | 0 | 0 | 3 | 3 | Média | Média | Testes negativos no Worker (staging) | [12](./12-AUDITORIA-SEGURANCA-PRIVACIDADE.md) |
| Performance | Adequado | Precache PWA 13,9 MiB; chunk `placement-bank` 461 kB monolítico; flake de carga | 0 | 0 | 2 | 3 | Média-Alta | Média-Alta | Split por idioma; dieta de precache | [13](./13-AUDITORIA-PERFORMANCE-OTIMIZACAO.md) |
| QA/Testes | Bom c/ lacunas | Sem % de cobertura medida; flake `courseLoaderCache`; sem E2E placement; físico/SR `NOT TESTED` | 0 | 0 | 6 | 3 | Alta | Alta | Medir cobertura; estabilizar flake | [14](./14-AUDITORIA-QA-TESTES-CONFIABILIDADE.md) |
| Dados/Persistência/Sync | Bom (desenho) | Blob whole-state (indício); concorrência e restore PITR não validados em runtime | 0 | 0 | 4 | 3 | Média | Média-Alta | Drill de restore; medição de payload | [15](./15-AUDITORIA-DADOS-PERSISTENCIA-SINCRONIZACAO.md) |
| IA/Tutor | Bom (desenho) | Fallback legado por flag (confirmado); qualidade/custo/injeção não validados | 0 | 1* | 4 | 3 | Média | Média | Avaliação em stage c/ conta sintética | [16](./16-AUDITORIA-IA-TUTOR-INTELIGENCIA.md) |
| i18n/L10n (17 idiomas) | Técnico alto; linguístico pendente | Paridade integral não demonstrável; chrome só pt/en/es; residuais nl/sv/de | 0 | 1 | 1 | 2 | Alta | Alta | Revisão nativa 17/17 | [17](./17-AUDITORIA-LOCALIZACAO-I18N-L10N.md) |
| Adaptatividade | Bom (desenho) | Eficácia em aprendizagem não medida; kill-switch granular parcial | 0 | 0 | 1 | 3 | Média | Média-Alta | Instrumentação de produto + estudo | [18](./18-AUDITORIA-ADAPTATIVIDADE-PERSONALIZACAO.md) |
| Professor/Admin | Adequado | Densidade dos painéis (indício); sem estudo de usabilidade docente; `strict` pendente | 0 | 0 | 2 | 3 | Média | Média | Estudo com professores; gates `CUR-08` | [19](./19-AUDITORIA-AREA-PROFESSOR-ADMINISTRACAO.md) |
| Engajamento/Retenção | Mecanismos presentes, eficácia desconhecida | Sem analítica comportamental; retenção não validada | 0 | 0 | 2 | 5 | Baixa-Média | Média | Eventos de produto + coortes | [20](./20-AUDITORIA-ENGAJAMENTO-RETENCAO.md) |
| Infraestrutura/Custos | Adequado em cotas free | `billingEnabled: false` sobre tetos gratuitos; custo/aluno desconhecido; SPOFs | 0 | 0 | 3 | 5 | Média | Média | Faturas reais × uso; projeção/aluno | [21](./21-AUDITORIA-INFRAESTRUTURA-CUSTOS.md) |
| Acessibilidade | Bom (automatizado) | `prefers-reduced-motion` ausente; leitores de tela não testados; toque não re-medido | 0 | 0 | 2 | 6 | Média | Média-Alta | Roteiro SR humano; auditoria tátil | [22](./22-AUDITORIA-ACESSIBILIDADE.md) |

\* IA-07 (prompt injection) é **potencial/Não validado** — listado como risco a validar, não como falha confirmada. Total de problemas: **P0=0, P1=3** (I18N-01/CUR-AUD-01, AUD-20, IA-07 potencial), **P2≈33**, **P3≈47** (contagens por documento; positivas P4 excluídas).

## 3. Topologia de riscos

```mermaid
flowchart TD
  H["Validação humana pendente (docs/08 + A7)"] --> CUR["Currículo/Placement/Tutor: qualidade linguística não certificada"]
  H --> AUD["Áudio: naturalidade não avaliada (65 sotaques)"]
  BLOB["Blob PlatformState + fb_school_state"] --> SYNC["Sync/escala/concorrência"]
  SYNC --> PROF["Visões de professor/admin"]
  Q["Cotas de provedores (Gemini/Azure F0/Deepgram)"] --> DEG["Degradação TTS/Tutor/STT"]
  DEG --> HON["Honestidade de fallback (G4/G5)"]
  GAP["Lacunas de teste (placement E2E, SR, runtime)"] --> REG["Regressões silenciosas possíveis"]
  DRIFT["Deriva documental (versões/contagens)"] --> GOV["Risco de decisão sobre fonte errada (G2)"]
```

**Riscos que se amplificam:** validação humana ausente × escala multilíngue (cada onda nova de conteúdo nasce sem revisor); blob whole-state × crescimento de turmas/telemetria (payload e merge); cotas free × sucesso de adoção (degradação primeiro aparece como “robô/silêncio”, lida em `docs/10`); lacunas de E2E × UI nova (placement listening entrou sem spec dedicada).

## 4. Causas-raiz compartilhadas

| RC | Causa-raiz | Áreas afetadas | Evidência |
| --- | --- | --- | --- |
| **RC1** | Validação humana/linguística sistemicamente adiada apesar de protocolo pronto (`docs/08`, `A7`) | Currículo, i18n, áudio, tutor, adaptatividade | 17/17 `REVISÃO_HUMANA_PENDENTE`; `AUD-20`; I18N-01 |
| **RC2** | Arquitetura data-heavy monolítica: blob de estado único + `courseLoader` switch 17 casos + arquivos-registro por idioma | Arquitetura, dados, performance, professor | `docs/11` ARQ-*; `docs/15` DATA-03; `docs/19` |
| **RC3** | Observabilidade técnica sem analítica de produto (aprendizagem/engajamento/custo por aluno) | Adaptatividade, engajamento, infra/custos, IA | ENG-02/03; INF-04; ADP-03 |
| **RC4** | Gates fortes para dados/código, fracos para runtime/UI fina (sem E2E placement, sem SR manual, sem negativos de runtime) | QA, segurança, acessibilidade, UI | QA-01/02/03/06; SEG-08/09; A11Y-02; UI-AUD-01 |
| **RC5** | Deriva de fontes documentais (flags, versões, contagens) em repo com dezenas de pontos de sincronia | Governança (todas) | `docs/06` Parte VIII; divergências §7.4 abaixo |

## 5. Priorização (P0/P1 primeiro; depois impacto × custo × dependência)

1. **P1 — Desbloquear a verdade linguística:** executar o pacote `docs/08` + `A7` (revisores por idioma na amostra estratificada; escuta dos 65 sotaques via sonda `AUD-17`). Sem isso, nenhuma declaração de paridade/naturalidade é honesta.
2. **P1 potencial — Validar IA em stage:** prompt injection, qualidade de correção e custo/latência do Tutor com conta sintética (IA-06/IA-07), sem dados reais.
3. **P2 — Segurança exercitada, não só desenhada:** matriz rota×papel com negativos (401/403), uploads, CORS por allowlist (SEG-01/08/09).
4. **P2 — Estabilizar QA:** causa-raiz do flake `courseLoaderCache`, E2E do placement (UI-AUD-01), medição de cobertura (QA-01/02/03).
5. **P2 — Medir antes de otimizar:** tamanho real do blob/payload de sync (DATA-03), restore PITR em staging (DATA-05), custo/aluno com faturas (INF-04).
6. **P2/P3 — Fechar lacunas UX/a11y:** `prefers-reduced-motion`, auditoria tátil, roteiro de leitor de tela (UI-AUD-02/03/04, A11Y-01/02).
7. **P3 — Dieta de performance:** split do `placement-bank` por idioma e revisão do precache (PERF-01/02), recalibração fina do detetor (CUR-AUD-02).

## 6. Roadmap recomendado — Ciclo 9 (proposto; nada executado)

> As ondas **C9.1–C9.3** detalham o recorte curricular já registrado em `docs/06` Parte VIII; **C9.4–C9.6** são as ondas transversais desta auditoria.

| Onda | Foco | Entregas | Depende de | Critério de aceite |
| --- | --- | --- | --- | --- |
| **C9.1** | Revisão nativa operacional (`CUR-08` + `A7`) | Exportador de pacotes por família; sign-off `docs/08`; escuta 65 sotaques; revisão dos 255 listening | — | Planilhas assinadas + correções revalidadas (`curriculum:audit` verde) |
| **C9.2** | Imersão fina & leitura extensiva | Recalibração nl/sv/de/tr; 90ª passagem `af` | C9.1 p/ textos novos | `mixed` germânico/nórdico < 1.500 c/ `ptLeak=0`; `extensive=90`/idioma |
| **C9.3** | Gates escolares `strict` | Opt-in por tenant c/ auditoria e rollback p/ `soft` | — | Teste de negação + log; sem perda de progresso |
| **C9.4** | Segurança & QA exercitados | Matriz rota×papel; negativos de upload/auth; CORS allowlist; E2E placement; anti-flake | staging c/ contas sintéticas | Negativos 401/403/400 verdes; flake reproduzido→corrigido→20 runs verdes |
| **C9.5** | Dados, performance & custos medidos | Medição blob/payload; drill de restore PITR; fatura×uso/aluno; split `placement-bank`; dieta precache | acessos de billing/admin | Relatório com números reais; restore cronometrado; chunk placement/idioma |
| **C9.6** | Produto & experiência medida | Eventos de aprendizagem/engajamento (LGPD); `reduced-motion`; auditoria tátil; roteiro SR | C9.5 (instrumentação) | Coortes legíveis; specs a11y/mobile verdes c/ SR arquivado |

**Ordem deliberada:** verdade linguística e segurança/QA antes de otimizações visíveis; instrumentação (C9.5/C9.6) antes de qualquer alegação de eficácia adaptativa ou retenção.

## 7. Critérios de saída (evidências p/ considerar cada área validada)

| Área | Evidência mínima futura |
| --- | --- |
| Currículo/i18n/Áudio | `docs/08` assinado por idioma/família + laudo `A7` por sotaque + `curriculum:audit` verde pós-correções |
| Segurança | Matriz rota×papel executada (negativos) em stage + CORS por origem testado + scan de logs sem PII |
| Performance | Métricas em conexão lenta/device baixo + budget de precache/chunks com relatório de build |
| QA | Cobertura medida e arquivada; flake com causa-raiz; specs críticas (placement, auth, sync) verdes |
| Dados/Sync | Restore PITR executado em stage; payloads de sync medidos sob carga sintética; concorrência com 2 sessões |
| IA/Tutor | Avaliação c/ conta sintética: rubrica, injeção, latência p50/p95, custo/sessão, coerência por nível |
| Adaptatividade/Engajamento | Coortes reais anonimizadas (ganho por conceito, retenção D7/D30) com cortes LGPD |
| Professor/Admin | Estudo de usabilidade com ≥5 professores (tarefas nucleares cronometradas) |
| Infra/Custos | Faturas × uso por provedor; projeção custo/aluno/mês com alertas testados |
| Acessibilidade | Roteiro SR (NVDA/VoiceOver) arquivado + `prefers-reduced-motion` + auditoria tátil automatizada |

## 8. Compatibilidade de governança e divergências registradas

- **Compatível:** nenhuma recomendação viola `AGENTS.md` (G1–G7, §2.X, §11–§14): sem afrouxar thresholds, sem listas hardcoded de idiomas, sem downgrade silencioso de áudio, sem telemetria com PII/segredos, rollback preservado por flags/aliases.
- **Divergências encontradas (evidência dos dois lados):**
  1. Flags: §34 do `docs/06` omitia `secondaryMasteryFeed`; fonte vigente `src/config/curriculumFlags.ts` (corrigido na Parte VIII, `CUR-AUD-05`).
  2. Policies RLS: **70** (`docs/02`, `CHANGELOG`) vs **71** (recontagem SQL desta auditoria) — contagem exata **Não validada**; `docs/21` INF registra a divergência.
  3. Versão do Worker: cabeçalho de `worker.js` cita `v22.4.0`; runtime usa `lib/version.js` (`v22.5.0`) — produção **Não validada** nesta auditoria (INF-10).
  4. Contagens de linhas variam por método (ex.: `AITutor.tsx` 861 × 909) — cada documento de área registra seu método; números de negócio (unidades/cards/policies) conferem.
  5. `billingEnabled: false` vive em `src/utils/subscriptionEngine.ts:51` (não em `appConfig.ts` como o pacote inicial supôs) — `docs/12` cita a fonte correta.

## 9. Controle de qualidade desta auditoria

1. ✅ 15 áreas avaliadas (radar §2; documentos `06`, `09`, `10` + `11`–`22`).
2. ✅ Três documentos anteriores atualizados por adendo, sem duplicação nem perda de histórico.
3. ✅ Novos documentos `11`–`22` criados; numeração adaptada e registrada (índice em `docs/README.md`).
4. ✅ Relatório mestre (`23`) consolida radar, riscos, causas-raiz, roadmap e critérios de saída.
5. ✅ Achados repetidos tratados como causas-raiz transversais (§4), sem duplicar severidades como defeitos distintos quando são o mesmo fato visto de duas áreas (ex.: revisão humana em `06`/`10`/`17`).
6. ✅ Sem recomendações contraditórias entre áreas (sequência única no Ciclo 9).
7. ✅ Severidades coerentes: nenhum P0 confirmado; P1 restrito a bloqueio de declaração/validação (não inflado).
8. ✅ Conclusões com evidência arquivo:linha/comando/relatório nos documentos de área.
9. ✅ Hipóteses rotuladas (DATA-07, ADP-05, ENG-*); ausências classificadas como Não validado.
10. ✅ Pendências de validação explícitas em cada documento (§5).
11. ✅ Nenhuma métrica inventada: números provêm de relatórios da entrega, inventário executado ou CI citados.
12. ✅ Links relativos entre documentos (índice `docs/README.md` + referências cruzadas).
13. ✅ Histórico preservado: adendos anexados; releases/`CHANGELOG` intocados.

**Verificação final do Git (somente documentação):** `git status` ao término — alterações restritas a `docs/` (arquivos `06`, `09`, `10`, `README` modificados por adendo e `11`–`23` novos). Nenhum commit, push, tag ou deploy foi realizado nesta execução. (As sujidades pré-existentes `docs/08…le1xical`, `test-results/.last-run.json` e `.kilo/` **não** foram tocadas.)
