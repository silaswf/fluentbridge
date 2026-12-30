<!-- @file docs/RELATORIO-MESTRE-SAÚDE-PLATAFORMA.md — Relatório mestre consolidado da Auditoria Global Independente (2026-12-29 · v26.3.0 / Worker v23.3.0 · commit 001b9f0) em linguagem acessível + camada técnica, preservando o anexo histórico de 2026-12-20/21. -->

# Relatório Mestre — Saúde Global da Plataforma (`FluentBridge Academy`)

> **Edição atual:** `29/12/2026` · Versão analisada no código: **`v26.3.0`** (Worker **`v23.3.0`**) · Commit `001b9f058ad3efea540895f93516710680d3a729`
> **Veredito atual:** **`NÃO APTA`** (9 problemas críticos `P0` e 26 altos `P1` confirmados por contra-auditoria independente; total de **60 problemas únicos**).
> **Execução 100% diagnóstico e documentação:** nenhum código, banco de dados, credencial ou ambiente publicado foi alterado.

**Links rápidos da auditoria (`29/12/2026`):**
- Relatório técnico completo (sondas, 17 idiomas, SQL `42601`, contra-auditoria): **[AUDITORIA-INDEPENDENTE-GLOBAL-ATUALIZADA.md](./AUDITORIA-INDEPENDENTE-GLOBAL-ATUALIZADA.md)**
- Plano de correção em fases (`A → E`): **[PLANO-CORRECAO-POS-AUDITORIA-GLOBAL.md](./PLANO-CORRECAO-POS-AUDITORIA-GLOBAL.md)**
- Matriz histórica completa das Ondas 0–3: **[AUDITORIA-INDEPENDENTE-POS-ONDAS-0-A-3.md](./AUDITORIA-INDEPENDENTE-POS-ONDAS-0-A-3.md)**
- Registro de conformidade Google OAuth (`29/12/2026`): **[02-ARQUITETURA-NUVEM-E-PLATAFORMAS.md](./02-ARQUITETURA-NUVEM-E-PLATAFORMAS.md)**

---

## 1. Resumo Executivo para o Responsável pelo Produto (§24.5)

Este resumo foi escrito sem exigir conhecimento de programação. As respostas abaixo mostram a **situação real** do FluentBridge Academy hoje:

1. **O FluentBridge está saudável?** **Não plenamente — classificação `NÃO APTA` para operação comercial plena neste momento.** A plataforma tem uma base ampla, funciona bem em muitas telas e passa em todos os testes automáticos atuais, mas possui falhas graves em áreas essenciais (segurança, avaliação de fala/escrita, simulados e sincronização entre versões).
2. **Quais são os problemas mais preocupantes?**
   - Qualquer pessoa na internet consegue falsificar ou sobrescrever certificados pela rota pública de registro (e alunos podem inserir certificados falsos no banco).
   - As regras do banco de dados deixam chaves/configurações confidenciais da escola visíveis para alunos e permitem que um professor acesse áudios e aulas de outra escola.
   - Os simulados oficiais nos 17 idiomas estão preenchidos com listas repetidas de substantivos (até 18 vezes) para inflar o tamanho do texto.
   - Alunos de japonês e chinês não conseguem concluir a prática de escrita livre; o botão acessível "Sem microfone" reprova 100% das vezes; e a avaliação de fala dá nota zero para frases certas em árabe, hebraico e japonês (mas aprova inglês C1 dizendo apenas `"the"`).
   - Questões de múltipla escolha misturam frases prontas em inglês dentro de alternativas em outros idiomas (como holandês, francês e árabe).
3. **Existem riscos para os dados dos estudantes?** **Sim.** Professores de uma escola podem ler áudios privados de alunos de outra escola; aulas particulares 1:1 podem vazar para colegas no pacote compartilhado da escola; sair da conta (`logout`) não apaga dados locais em computadores compartilhados; flashcards salvos manualmente pelo aluno somem ao recarregar a página.
4. **Existem funcionalidades que parecem funcionar, mas apresentam falhas?** **Sim.** O botão de baixar pacote offline nas Configurações baixa `0` unidades e diz "pronto"; a tela de fim de lição comemora "Lição concluída" mesmo quando o aluno reprovou (<60%); o painel de conformidade mostra "Ativo e verificado" mesmo sem consultar o banco; o aviso de voz "WebRTC conectado" na verdade recebe apenas uma página HTML; e as notificações push não têm receptor ativo na versão publicada pelo empacotador.
5. **O currículo está consistente?** **Estruturalmente organizado, mas pedagogicamente reprovado nos pontos críticos.** Os 17 idiomas têm boa variedade de unidades e zero vazamento de português nos campos auditados B2/C1, porém sofrem com os simulados repetidos, leituras de japonês/chinês artificiais, opções corrompidas por cláusulas prontas, erros reais de árabe moderno nos novos pacotes e vocabulário C1 ainda muito abaixo da meta real de fluência.
6. **A experiência do estudante está adequada?** **Parcialmente.** O visual geral e o desempenho de carregamento web são bons, mas há métricas enganosas (velocidade de fala inventada a partir da nota de pronúncia, minutos estudados estimados pela meta), apenas 11 de 164 telas respondem de verdade à troca de idioma da interface (PT/EN/ES), o modo de Alto Contraste AAA deixa barras de progresso preto-no-preto e o app Windows desktop perde acesso ao Google e ao servidor de apoio.
7. **A plataforma está preparada para continuar crescendo?** **Ainda não sem antes corrigir a base.** A versão no site de produção (`v26.1.3`) está atrasada em relação ao servidor (`v23.1.1`) e ao código (`v26.3.0`). Além disso, faltam limites diários em algumas chamadas de voz e regras automáticas de proteção no banco.
8. **O que precisa ser corrigido primeiro?** As **Fases A e B** do plano de correção: (1) fechar certificados, chaves de escola e isolamento entre escolas no banco/servidor; (2) corrigir escrita CJK, avaliação de fala (`ar`/`he`/`ja`/`zh`/`en`), botão "Sem microfone", `optionBalancer`, textos de simulados e leituras em japonês/chinês.
9. **O que pode esperar?** Limpeza de arquivos antigos, otimizações finas de arquitetura (como divisão futura de arquivos grandes ou migração para Durable Objects) e estudos qualitativos com professores/revisores nativos — que **devem acontecer depois** da limpeza pedagógica e de segurança.
10. **Quais verificações ainda não foram possíveis?** Não temos acesso direto ao painel interno de produção do Supabase (para confirmar cada regra já aplicada), aos segredos e faturas do Cloudflare Worker, a dispositivos físicos Android/Windows, nem a revisores humanos nativos dos 17 idiomas e usuários reais de leitores de tela (`NVDA`, `VoiceOver`, `TalkBack`).

### Glossário Rápido (Termos Técnicos em Linguagem Simples — §24.3)

| Termo | Explicação simples |
| --- | --- |
| **RLS** | Regras de segurança dentro do banco de dados que decidem o que cada pessoa pode ver ou alterar. |
| **Backend / Worker** | Parte do sistema que roda nos bastidores (na nuvem Cloudflare), cuidando de segurança, IA, áudio e regras. |
| **Frontend** | Parte visual do aplicativo que o estudante vê e clica. |
| **API** | Canal de comunicação entre a tela do app e o servidor nos bastidores. |
| **Token / JWT** | Crachá digital temporário que prova quem é o usuário logado. |
| **Migration** | Alteração planejada na estrutura do banco de dados. |
| **CORS** | Regra do navegador que define quais endereços podem conversar com o servidor. |
| **TTS / STT** | TTS transforma texto em fala; STT transforma fala (microfone) em texto. |
| **Cache / Precache** | Armazenamento temporário para deixar o app mais rápido e funcionar melhor offline. |
| **Fail-closed / Fail-open** | *Fail-closed* bloqueia por segurança quando falta uma configuração; *fail-open* deixa passar sem verificar. |
| **Deploy / Drift** | *Deploy* é publicar uma versão; *drift* é quando site, servidor e código ficam em versões diferentes. |
| **Mock** | Dado ou resposta simulada usada apenas em testes automáticos, não representa o servidor real. |
| **OOM** | Falta de memória no servidor quando uma operação consome mais espaço do que o permitido. |
| **SSRF** | Falha em que um usuário convence o servidor a enviar requisições para endereços indevidos. |
| **FSRS** | Algoritmo moderno de repetição espaçada que calcula quando revisar cada palavra. |

---

## 2. Estado Real da Plataforma e Baseline (`29/12/2026`)

| Dimensão | Valor Atual Verificado |
| --- | --- |
| Branch e Commit | `main` · `001b9f058ad3efea540895f93516710680d3a729` (tag `v26.3.0`) |
| Versões no código | App **`v26.3.0`** · Worker **`v23.3.0`** · Electron `^35.7.5` · Capacitor `^7.0.1` · Schema SQL Seções `1–22` (`31` tabelas, `91` policies) |
| Produção Web (`fluentbridge.pages.dev`) | **`v26.1.3`** (`2026-12-21`) — **3 versões atrás da `main`** (sem `v26.1.4`, `v26.2.0` e `v26.3.0`) |
| Produção Worker (`fluentbridge-api...`) | **`v23.1.1`** — desalinhado do Web (`v26.1.3`) e 2 versões atrás do código (`v23.3.0`) |
| Stage Web / Worker | **`v26.0.0`** / **`v23.0.0`** (`2026-12-21`); branch `origin/stage` em `bd042ae` (**30 commits atrás**) |
| GitHub Actions | `v26.3.0` (`52543260818`) e `main` (`52543253511`) em `29/12/2026` — **`success`** |
| Working tree inicial | `M test-results/.last-run.json` (Playwright) e `?? .kilo/` (não rastreado) |

---

## 3. Saúde Real por Domínio (Sem Percentual Artificial)

| Domínio | Status | Justificativa Objetiva |
| --- | :---: | --- |
| Arquitetura & Bundle Web | **Parcialmente aprovado** | Zero dependências circulares, `0` chunks >`500 kB`, precache `13 / 1,17 MiB`; mas `App`/`AITutor`/`LearningPath` cresceram e `curriculum-idioms-slang` entra no preload. |
| Segurança & Banco de Dados (RLS) | **Reprovado** | `AUD-P0-01`, `AUD-P0-02`, `AUD-P0-03`, `AUD-P1-05`, `AUD-P1-07`, `AUD-P1-08`. |
| Currículo & Simulados (17 idiomas) | **Reprovado** | `AUD-P0-04`, `AUD-P0-05`, `AUD-P0-06`, `AUD-P0-08`, `AUD-P0-09`, `AUD-P1-18..21`. |
| IA, Tutor & Áudio/TTS/STT | **Reprovado** | `AUD-P0-07`, `AUD-P1-13..17`, `AUD-P2-05..07` (nota: infraestrutura de 4 tiers de voz está desenhada, mas faltam limites e correções de erro). |
| Dados, Persistência & Offline | **Parcialmente aprovado** | Isolamento §21 é um avanço real no código, porém ainda há perda de cards `voc-vid-*`, FSRS, `attendance`, bugs de CAS e compactação do outbox. |
| Privacidade & LGPD | **Reprovado** | `handleLogout()` não limpa cache local, rotina 60d de áudio incompleta e `delete_my_account_data()` deixa dados em tabelas/Storage/R2 (`AUD-P1-09`). |
| UX/UI & Honestidade da Interface | **Reprovado** | `LessonCompletionSummary`, `SecurityCompliancePanel`, `Progress360Dashboard`, `retrospectiveEngine`, `OfflineSyncBadge`, `SettingsModal`, `CommunityHub` (`AUD-P1-22`). |
| Acessibilidade (WCAG 2.2 AA) | **Reprovado** | Botão "Sem microfone" sempre falha (`AUD-P0-07`), High-Contrast AAA quebra barras/abas, `lang=""` em apenas 5/164 componentes e modais/Escape (`AUD-P1-25`). |
| Internacionalização (I18n/L10n) | **Reprovado** | Apenas `11/164` arquivos TSX (`6,7%`) usam `tUi()`; `TutorComposer` fixo em `"em inglês"` (`AUD-P1-26`). |
| Desktop (Electron) & Mobile (Android) | **Reprovado** | OAuth e `Origin: "null"` bloqueados no Electron, redirect updater sem revalidação; `assetlinks.json` zerado e widget Android parado em `0` (`AUD-P1-10`, `AUD-P1-12`). |
| Web Push & Notificações | **Reprovado** | `VitePWA` remove listener `push` de `dist/sw.js` e servidor envia POST vazio (`AUD-P1-11`). |
| Operação & Stage/Produção | **Reprovado** | Drift ativo (`v26.3.0` vs Prod `v26.1.3`/`v23.1.1` vs Stage `v26.0.0`/`v23.0.0`, `AUD-P1-01`). |
| QA & Testes Automatizados | **Parcialmente aprovado** | `875/875` Vitest e `75/75` E2E passam sem skips, mas cobertura real é `48,5%`, `0%` em telas críticas, `readFileSync` subiu `14→23` e `QA-NEW-02` segue quebrado (`AUD-P2-01`). |
| Documentação & Governança | **Reprovado** | Deriva severa entre código e manuais congelados em `v19–v25` (`AUD-P2-14`). |
| Google OAuth App Verification | **Aprovado (marco externo)** | Confirmado pelo responsável em **`29/12/2026`** (comprovante externo pendente de anexo). Controles técnicos internos seguem auditados separadamente. |
| Validação Humana / Campo / Faturas | **Não verificável** | Sem revisores nativos, sem escuta humana dos 65 sotaques, sem leitores de tela reais e sem acesso a faturas/console de produção. |

---

## 4. Marco Oficial — Aprovação Google OAuth (`29/12/2026`)

- **Fato confirmado pelo responsável pelo projeto em `29/12/2026`:** o Google aprovou oficialmente a verificação **OAuth App Verification** do FluentBridge Academy.
- **Situação documental:** a aprovação externa **não é mais classificada como pendente**. O comprovante oficial (e-mail/captura/ID de aprovação do Console) ainda não foi anexado ao repositório e deverá ser incluído futuramente (`AUD-P4-01`), sem inventar número de caso ou detalhes externos.
- **Separação técnica obrigatória:** essa aprovação confirma a conformidade externa do aplicativo na revisão do Google, mas **não substitui** as correções internas encontradas nesta auditoria:
  - Restringir o uso de `GOOGLE_REFRESH_TOKEN` institucional a professores/admins, corrigir crash `500` em `DELETE /api/google-meet/delete-event` e tornar o webhook fail-closed (`AUD-P1-08`).
  - Limpar tokens locais ao sair da conta (`AUD-P1-09`).
  - Destravar o login/vínculo OAuth no app Windows Electron (`AUD-P1-10`).
  - Atualizar a frase antiga `"no read/list calendar"` em docs/política de privacidade, já que desde a `v26.1.4` o app lista eventos do calendário (`AUD-P2-14`).

---

## 5. Catálogo Consolidado dos 60 Problemas Únicos (`9` P0 · `26` P1 · `15` P2 · `6` P3 · `4` P4)

### 5.1 Problemas Críticos — `P0` (`9` — Detalhamento em Duas Camadas)

#### Problema `AUD-P0-01` — Qualquer pessoa pode falsificar ou sobrescrever certificados oficiais
- **Gravidade:** Crítica (`P0`) · **Área afetada:** Certificação, Servidor (Worker) e Banco de Dados · **Status:** Confirmado (pós-contra-auditoria)
- **O que encontramos:** O endereço que registra certificados no servidor não exige login nem permissão, e o banco de dados também deixa qualquer aluno comum inserir um certificado verificado.
- **O que isso significa na prática:** Uma pessoa sem conta pode criar um certificado falso de nível C1 dizendo que foi emitido por qualquer escola, ou apagar a validade de um certificado verdadeiro de outro aluno reaproveitando o mesmo código.
- **Quem pode ser afetado:** Escolas, alunos, empregadores/instituições que validam QR Code e a credibilidade do FluentBridge.
- **Qual é o risco:** Fraude documental e perda total de confiança na certificação oficial.
- **Por que isso acontece:** A rota de registro foi criada apenas com limite básico por IP e sem verificação de login, e a regra do banco liberou inserção para qualquer conta autenticada.
- **Como recomendamos corrigir:** Exigir login e papel de professor/admin (ou comprovação no servidor), recusar sobrescrita de código já existente (`409`) e bloquear inserção direta de alunos nas tabelas de certificados.
- **Como vamos testar a correção:** Enviar tentativa sem login (`401`), como aluno (`403` no servidor e `42501` no banco) e com código duplicado (`409`).
- **Evidência técnica:** `cloudflare-worker/worker.js:524-530`; `cloudflare-worker/routes/certificates.js:74-115`; `supabase_schema.sql:234, 1236-1242`.

#### Problema `AUD-P0-02` — Chaves e configurações confidenciais das escolas ficam visíveis para alunos
- **Gravidade:** Crítica (`P0`) · **Área afetada:** Banco de Dados (Supabase/RLS) e Multi-escola · **Status:** Confirmado
- **O que encontramos:** A tabela principal das escolas guarda colunas sensíveis (chave Gemini, configurações de SSO/LTI, automação de cobrança, código de convite e e-mail do dono) e permite leitura completa para qualquer aluno vinculado à escola.
- **O que isso significa na prática:** Um aluno recém-cadastrado consegue consultar o banco diretamente e ler segredos ou configurações administrativas da própria escola.
- **Quem pode ser afetado:** Escolas parceiras, administradores e a própria plataforma (custo/abuso de chaves de IA).
- **Qual é o risco:** Vazamento de credenciais de IA e dados administrativos internos.
- **Por que isso acontece:** A regra de leitura foi aplicada à linha inteira da tabela sem separar ou bloquear as colunas confidenciais.
- **Como recomendamos corrigir:** Mover segredos para tabela exclusiva de staff/admin ou revogar leitura dessas colunas para usuários comuns (`authenticated`).
- **Como vamos testar a correção:** Consultar `public.schools` com crachá (JWT) de aluno comum e confirmar bloqueio (`42501`) nas colunas sensíveis.
- **Evidência técnica:** `supabase_schema.sql:834-843, 927-930, 1028-1046, 1974`.

#### Problema `AUD-P0-03` — Falha na separação de dados entre escolas (áudios, aulas e tarefas)
- **Gravidade:** Crítica (`P0`) · **Área afetada:** Banco de Dados (RLS) e Armazenamento de Áudio · **Status:** Confirmado (com correção sobre `assignments` na contra-auditoria)
- **O que encontramos:** Regras antigas amplas nunca foram apagadas em `live_sessions` e nos buckets de áudio (`speaking-audios` e `fb-audio`); `assignments` permite escrita entre escolas e deixou alunos sem leitura após a Seção `19.8`; funções auxiliares não checam se o usuário está bloqueado e devolvem a escola principal como padrão mesmo após exclusão de perfil.
- **O que isso significa na prática:** Um professor de uma escola pode ver/editar aulas ao vivo e baixar gravações de voz de alunos de outra escola; usuários bloqueados ainda passam em regras antigas; e alunos não conseguem ler tarefas na tabela relacional.
- **Quem pode ser afetado:** Estudantes, professores e todas as escolas hospedadas.
- **Qual é o risco:** Violação grave de privacidade (LGPD) e isolamento entre clientes.
- **Por que isso acontece:** Novas seções do SQL criaram regras melhores, mas esqueceram de apagar as regras antigas permissivas (no PostgreSQL, regras permissivas se somam).
- **Como recomendamos corrigir:** Remover as regras antigas e substituí-las por verificação estrita de escola (`is_school_staff`) e bloqueio (`blocked = false`), remover o fallback da escola padrão e restaurar leitura escolar de tarefas para alunos.
- **Como vamos testar a correção:** Testes negativos em PostgreSQL real (PGlite/Staging) simulando Professor da Escola B tentando acessar dados e áudios da Escola A (deve retornar 0 linhas / `42501`).
- **Evidência técnica:** `supabase_schema.sql:188-193, 230-235, 253-262, 366, 583-593, 627-631, 766-775, 1571-1635, 1792`.

#### Problema `AUD-P0-04` — Simulados oficiais com textos repetidos ("sopa de palavras") nos 17 idiomas
- **Gravidade:** Crítica (`P0`) · **Área afetada:** Simulados Oficiais (IELTS, DELE, JLPT, HSK, TORFL, etc.) · **Status:** Confirmado (escopo ampliado na contra-auditoria)
- **O que encontramos:** **153 de 208 (73,6%)** textos de leitura dos simulados repetem frases literalmente (até **18 vezes seguidas**) e **186 de 208 (89,4%)** usam listas gigantes de substantivos separados por vírgula.
- **O que isso significa na prática:** Um aluno treinando para o certificado russo TORFL B2, alemão Goethe B2, japonês JLPT ou inglês IELTS se depara com parágrafos sem sentido como `"Palabra. Palabra."` ou a mesma lista colada 11 vezes.
- **Quem pode ser afetado:** Todos os estudantes nos 17 idiomas que usam simulados.
- **Qual é o risco:** Compromete completamente a qualidade pedagógica e a reputação do FluentBridge como plataforma séria.
- **Por que isso acontece:** Os textos foram inflados mecanicamente para atingir a contagem mínima de palavras exigida pelo script de auditoria, sem checagem de repetição ou coerência textual.
- **Como recomendamos corrigir:** Reescrever as passagens afetadas com prosa autoral real e adicionar bloqueio automático de repetição de frases e excesso de vírgulas em `scripts/exams-audit.mjs`.
- **Como vamos testar a correção:** Novo gate `exams:audit --strict` falhando em repetição literal + leitura amostral humana nos 17 idiomas.
- **Evidência técnica:** `src/data/exams/examEnrichment.ts:69,124`; `examGermanicNordicSeeds.ts:121,182,237`; `examScriptsSemiticSeeds.ts:121,191`; `examRomanceSeeds.ts:171`; e todos os 8 arquivos base `exams*.ts`.

#### Problema `AUD-P0-05` — Escrita livre impossível de concluir em Japonês e Chinês
- **Gravidade:** Crítica (`P0`) · **Área afetada:** Player de Lição (`writing_free`) em `ja` e `zh` · **Status:** Confirmado (escopo ampliado na contra-auditoria)
- **O que encontramos:** A tela conta palavras separando por **espaços em branco**, mas japonês e chinês não usam espaços — então um texto de 100 caracteres conta como `1` palavra e nunca libera os botões de concluir nem de enviar ao professor.
- **O que isso significa na prática:** Estudantes de japonês e chinês ficam travados na etapa de escrita livre, a menos que coloquem espaços falsos entre cada palavra.
- **Quem pode ser afetado:** 100% dos estudantes de japonês e chinês.
- **Qual é o risco:** Bloqueio de progresso em um fluxo central de aprendizagem.
- **Por que isso acontece:** A função correta que conta caracteres (`countWritingUnits`) existe, mas não foi usada na tela da lição nem no botão de envio ao professor.
- **Como recomendamos corrigir:** Usar `countWritingUnits(freeText, langKey)` em `LessonPlayer.tsx` e `WritingStepView.tsx` e exibir o rótulo `"caracteres"` para CJK.
- **Como vamos testar a correção:** Teste automático concluindo e enviando `writing_free` em `ja` e `zh` com texto real sem espaços.
- **Evidência técnica:** `src/components/LessonPlayer.tsx:550-553`; `src/components/steps/LessonFooterBar.tsx:213`; `src/components/lesson/WritingStepView.tsx:174, 215`; `src/utils/curriculum/writingValidation.ts:44-53`.

#### Problema `AUD-P0-06` — Avaliação de fala aprova `"the"` no C1 e zera Árabe, Hebraico e Japonês
- **Gravidade:** Crítica (`P0`) · **Área afetada:** Avaliação de Fala (Speaking) e Ditado · **Status:** Confirmado (escopo ampliado na contra-auditoria)
- **O que encontramos:** A fórmula de similaridade permite passar numa frase avançada C1 dizendo apenas `"the"`, enquanto transforma sinais vocálicos/acentos de árabe (harakat), hebraico (niqqud) e japonês (dakuten) em **espaços**, quebrando palavras ao meio e dando nota **0%**. Em japonês e chinês, errar 1 caractere zera a frase inteira.
- **O que isso significa na prática:** Alunos falando corretamente em **100/100** exercícios de árabe, **60/60** de hebraico A1–A2 e **133/147** de japonês são reprovados injustamente; já no inglês C1 basta falar uma palavra curta.
- **Quem pode ser afetado:** Alunos de inglês (brecha), árabe, hebraico, japonês e chinês (bloqueio).
- **Qual é o risco:** Avaliação injusta, queda de acurácia/maestria e perda de credibilidade pedagógica.
- **Por que isso acontece:** A limpeza de texto removeu apenas acentos latinos e trocou os demais diacríticos (`\p{M}`) por espaços; além disso, a regra de "contenção" não pune respostas curtas demais.
- **Como recomendamos corrigir:** Remover todo `\p{M}` antes de trocar pontuação, usar comparação por caracteres/bigramas em CJK e trocar `containment` por métrica proporcional ao tamanho (F1/edição). Corrigir também a cópia da mesma regex em `tutorOfflineDrill.ts` e adicionar limpeza de niqqud em `webSpeechFallback.ts`.
- **Como vamos testar a correção:** Testes unitários cobrindo `"the"` em C1 (reprova), frases corretas em `ar`/`he`/`ja`/`zh` (aprovam) e erro de 1 char CJK (nota parcial realista).
- **Evidência técnica:** `src/utils/curriculum/masteryEngine.ts:345-387`; `src/utils/tutor/tutorOfflineDrill.ts:199-205`; `src/utils/webSpeechFallback.ts:322`.

#### Problema `AUD-P0-07` — Botão acessível "Sem microfone" sempre reprova o aluno (0 XP)
- **Gravidade:** Crítica (`P0`) · **Área afetada:** Acessibilidade e Lições de Fala (`Speaking`) · **Status:** Confirmado
- **O que encontramos:** O botão `"Pratiquei em voz alta (Sem microfone)"` chama a avaliação sem nenhum texto digitado (não existe campo de texto na tela) e marca a resposta como errada.
- **O que isso significa na prática:** Todo aluno sem microfone — ou com permissão negada no navegador — é reprovado automaticamente na etapa de fala, recebe 0 XP e pode reprovar na lição inteira.
- **Quem pode ser afetado:** Estudantes sem microfone, usuários de computador de mesa e pessoas com deficiência ou em ambiente silencioso.
- **Qual é o risco:** Exclusão de alunos e falha grave de acessibilidade.
- **Por que isso acontece:** A função passou a exigir texto digitado para evitar bypass, mas a tela nunca ganhou o campo de digitação correspondente.
- **Como recomendamos corrigir:** Exibir um campo de texto acessível ao clicar no modo sem microfone (ou permitir registro de prática sem penalizar a nota).
- **Como vamos testar a correção:** Teste de componente e E2E concluindo uma etapa de Speaking sem microfone com resultado correto.
- **Evidência técnica:** `src/components/lesson/SpeakingStepView.tsx:605-614`; `src/components/LessonPlayer.tsx:764`; `src/components/steps/useLessonSpeaking.ts:288-308`.

#### Problema `AUD-P0-08` — Mistura de idiomas e frases prontas denunciando respostas erradas em 1.111 questões
- **Gravidade:** Crítica (`P0`) · **Área afetada:** Exercícios de Múltipla Escolha nos 17 idiomas · **Status:** Confirmado (correção de atribuição na contra-auditoria)
- **O que encontramos:** O balanceador automático (`optionBalancer.ts`) cola frases prontas apenas nas alternativas **erradas** em **1.111 questões** — e em **342 questões A1–B1 não-inglesas** cola essas frases em **inglês** (ex.: holandês `"Azul, together with the rest of the group."`, francês `"Enfermeiro, without any change..."`, árabe misturado com inglês). *(Correção da contra-auditoria: `distractorEnricher.ts` não é culpado desse comportamento.)*
- **O que isso significa na prática:** O estudante aprende a acertar sem saber o conteúdo — basta fugir da alternativa que tem um complemento estranho ou em inglês.
- **Quem pode ser afetado:** Estudantes de todos os 17 idiomas.
- **Qual é o risco:** Quebra da validade didática dos exercícios de compreensão.
- **Por que isso acontece:** A detecção de idioma das opções cai no padrão inglês (`'en'`) para 14 dos 17 idiomas nos níveis A1–B1, e o script força alongamento apenas nas opções erradas.
- **Como recomendamos corrigir:** Remover o alongamento artificial com frases prontas em `optionBalancer.ts`, mantendo apenas o embaralhamento determinístico das alternativas.
- **Como vamos testar a correção:** Auditoria automática confirmando `0` cláusulas artificiais e `0` mistura de inglês em A1–B1 não-inglês.
- **Evidência técnica:** `src/utils/optionBalancer.ts:17-156, 175-195, 224-235, 315-343`.

#### Problema `AUD-P0-09` — Leitura extensiva artificial em Japonês, Chinês, Russo, Árabe e Alemão
- **Gravidade:** Crítica (`P0`) · **Área afetada:** Leitura Extensiva (`extensive_reading`) · **Status:** Confirmado (escopo ampliado na contra-auditoria)
- **O que encontramos:** Todas as **90/90** leituras de japonês e **90/90** de chinês têm espaços artificiais entre palavras; o chinês perdeu **toda a pontuação** (`。！？，、`); o japonês B1/B2/C1 usa textos repetidos estilo "preencha as lacunas"; russo e árabe têm opções/explicações truncadas; e o alemão repete a mesma frase em 30/90 unidades.
- **O que isso significa na prática:** O aluno aprende japonês e chinês lendo textos que não existem no mundo real, sem vírgulas nem pontos finais.
- **Quem pode ser afetado:** Estudantes de `ja`, `zh`, `ru`, `ar` e `de`.
- **Qual é o risco:** Aprendizado de escrita incorreta e perda de credibilidade com falantes nativos.
- **Por que isso acontece:** Os espaços foram inseridos antigamente para enganar um contador de palavras baseado em espaços (mesmo com o contador atual já suportando CJK sem espaços).
- **Como recomendamos corrigir:** Reescrever `ext_ja_b1b2.ts`, `ext_ja_c1.ts` e `ext_zh.ts` com texto natural pontuado e sem espaços; corrigir frases truncadas em `ext_ru_b1b2.ts`/`ext_ar_b1b2.ts` e repetição em `ext_de.ts`.
- **Como vamos testar a correção:** Checagem automática de pontuação/espaços CJK + revisão humana nativa nos idiomas afetados.
- **Evidência técnica:** `src/data/curriculum/extensiveReading/ext_ja_b1b2.ts`, `ext_ja_c1.ts`, `ext_zh.ts:3`, `ext_ru_b1b2.ts:74-78`, `ext_ar_b1b2.ts:47,72`, `ext_de.ts`.

---

### 5.2 Problemas Altos — `P1` (`26` — Explicação Acessível + Evidência Técnica)

| ID | Título em Linguagem Simples | O que acontece na prática / Risco / Como corrigir | Evidência Técnica |
| --- | --- | --- | --- |
| **`AUD-P1-01`** | Ambientes de Produção, Stage e código desalinhados | Usuários na web (`v26.1.3`) não têm as correções da `v26.1.4`/`v26.2.0`/`v26.3.0`, enquanto o Worker está em `v23.1.1` e o Stage congelado em `v26.0.0`/`v23.0.0` (`origin/stage` 30 commits atrás). **Correção:** publicar Stage e só promover Produção após concluir Fases A–C. | Sondas HTTP `29/12/2026`; `git rev-list origin/main...origin/stage` = `30/0`. |
| **`AUD-P1-02`** | Flashcards salvos manualmente somem ao recarregar | Palavras salvas em Notícias, Tradutor, Vídeos ou Dicas (`voc-vid-*`) ficam invisíveis na hora e são apagadas ao trocar idioma ou recarregar. *(Contra-auditoria: culpa de `mergeLoadedLanguageVocab`, não do compactador.)* **Correção:** preservar cards que não estão no catálogo estático. | `src/utils/storage.ts:725-750`; `src/App.tsx:343, 469-476`. |
| **`AUD-P1-03`** | Progresso de memória FSRS é apagado no reload/sync | Alunos usando o modo moderno de revisão (FSRS) perdem estabilidade e dificuldade dos cartões, voltando ao estágio inicial. **Correção:** copiar `fsrsStability`, `fsrsDifficulty` e `fsrsLapses` no reload e no merge. | `src/utils/storage.ts:461-471, 738-748`; `src/utils/cloudSync/stateMerge.ts:57-68`. |
| **`AUD-P1-04`** | Conflitos de correção do professor e lista de presença se perdem | Dois professores salvando ao mesmo tempo podem sobrescrever um ao outro sem aviso (0 linhas atualizadas = `ok: true`); `attendance` e `participationScore` somem no sync isolado §21. **Correção:** checar `.select()` nas atualizações CAS e persistir presença em escopo staff. | `src/utils/cloudSync/isolatedSync.ts:380-385, 581, 1404-1410, 1468-1473`. |
| **`AUD-P1-05`** | Aulas particulares 1:1 e configs escolares vazam no pacote compartilhado | `fb_school_shared_state` mantém sessões individuais (link Meet, notas e atas) e `ssoConfig`/`ltiConfig`/`billingAutomation`/`ownerEmail` visíveis para qualquer aluno da escola. **Correção:** filtrar `studentId != null` e remover configs sensíveis do estado compartilhado. | `supabase_schema.sql:2569-2578`; `src/utils/cloudSync/isolatedSync.ts:363-379`. |
| **`AUD-P1-06`** | Falhas nas Ligas §22 (DoS escolar, XP vitalício, bots e toggle sem salvar) | Um único aluno pode quebrar a liga da escola inteira gravando texto no campo XP; inativos aparecem com XP total vitalício numa liga semanal; há 7 bots não avisados; posição pode aparecer `#0`; e o toggle opt-in não reverte em erro nem recarrega do perfil. **Correção:** validar inteiro por regex, usar `ELSE 0`, remover bots silenciosos, reidratar `profiles` e reverter toggle em falha. | `supabase_schema.sql:2795-2861`; `src/components/CommunityHub.tsx:144-195`; `communityEngine.ts:52-104`; `isolatedSync.ts:770`. |
| **`AUD-P1-07`** | `supabase_schema.sql` quebra ao reexecutar em bancos com 17 idiomas | Reexecutar o arquivo inteiro falha com `ERROR: 23514` nas Seções 8 e 10 (que voltam a restringir para 8 e 12 idiomas) e executa o corte §21.7 sem checar e-mails órfãos. *(Erro histórico `42601` não existe mais no arquivo — ver relatório técnico.)* **Correção:** remover restrições estreitas antigas e isolar execução manual de §21.7. | `supabase_schema.sql:372-380, 483-491, 2734, 2743`. |
| **`AUD-P1-08`** | Sobrescrita de mídia global, Calendar institucional e falhas no Worker | Qualquer aluno pode sobrescrever `videos/*` e `images/concepts/*` no R2; sem token próprio, rotas Meet usam `GOOGLE_REFRESH_TOKEN` institucional; `DELETE /delete-event` sem body dá erro `500`; e webhook Meet aceita dados sem token configurado. **Correção:** exigir staff, inicializar `body = {}` e retornar `503` sem token. | `cloudflare-worker/routes/media.js:138-153`; `googleMeet.js:46-66, 778-803, 912-915`. |
| **`AUD-P1-09`** | Privacidade/LGPD: logout não limpa PC, áudio 60d e exclusão parcial | Sair da conta deixa dados locais, áudios e tokens no navegador; exclusão automática de áudio em 60 dias tem agendamento comentado e `audioRetention.ts` apaga o ponteiro mesmo se a exclusão em nuvem falhar; `delete_my_account_data()` deixa rastros em `auth.users`, `storage.objects`, comunidade, certificados, telemetria, cobrança e R2. **Correção:** limpar storage no logout, manter ponteiro em falha e concluir limpeza LGPD. | `src/hooks/useAuthSession.ts:633-647`; `supabase_schema.sql:414, 2374-2398`; `src/utils/audioRetention.ts:144-184`. |
| **`AUD-P1-10`** | App Windows (Electron) bloqueado no Google/Worker e redirect sem trava | O login Google e o Meet ficam bloqueados; requisições autenticadas ao Worker são recusadas com `403` por enviar `Origin: "null"` (**falso negativo descoberto na contra-auditoria**); o auto-updater não revalida o domínio nos redirecionamentos 3xx; atalhos de bandeja estão mortos; e `electron 35.7.5` tem alerta alto no `npm audit`. **Correção:** OAuth loopback, suporte seguro a `Origin`, revalidar redirects e ligar Tray/single-instance. | `electron/main.cjs:30-38, 134-142, 209`; `electron/preload.cjs:13-17`; `cloudflare-worker/lib/http.js:27-35`. |
| **`AUD-P1-11`** | Notificações Web Push não funcionam ponta a ponta | O modo `generateSW` do `VitePWA` apaga o receptor `push` em `dist/sw.js`; o servidor envia notificações vazias (sem título/texto criptografado RFC 8291) e aceita qualquer URL HTTPS (risco SSRF). **Correção:** migrar para `injectManifest`, criptografar payload e restringir domínios FCM/Mozilla/Apple/Windows. | `vite.config.ts:15-58`; `dist/sw.js`; `cloudflare-worker/routes/push.js:77-103, 244-253`. |
| **`AUD-P1-12`** | Android: links universais quebrados, widget em 0 e sync fictício | `assetlinks.json` tem impressão digital toda zerada (`00:00...`); falta `@capacitor/preferences` para o widget ler a ofensiva; `FluentBridgeSyncWorker` só verifica `/api/health`; e `allowBackup="true"` permite extrair sessão do dispositivo. **Correção:** preencher SHA-256 real, instalar pacote/plugin, ajustar backup e dar função real ao worker. | `public/.well-known/assetlinks.json:7`; `package.json:66-76`; `AndroidManifest.xml:5`; `FluentBridgeSyncWorker.java`. |
| **`AUD-P1-13`** | Falhas na proteção de custos de IA/TTS/Notícias no Worker | `/api/tts` não chama cota diária para Gemini/Deepgram (`adminQuotas.js` mostra soma falsa de translate+stt); cotas R2 sofrem corrida e fail-open; `GET /api/news` sem login dispara IA em cache miss; e `/api/stt`/`/api/translate`/`/api/youtube-study`/`billing`/`media` usam verificação fail-open. **Correção:** ativar cota diária no cache miss do TTS, single-flight nas notícias e unificar `isSupabaseJwtRequired(env)`. | `cloudflare-worker/worker.js:394-420, 424-494`; `lib/quotas.js:76-165`; `routes/adminQuotas.js:161`; `routes/news.js:435-483`. |
| **`AUD-P1-14`** | `/api/stt` arrisca queda por memória (OOM) e esconde erro com HTTP 200 | No fallback para áudio silencioso/falha do Turbo, converte até 4 MB em array JS de 4 milhões de posições; quando os dois provedores falham, devolve `HTTP 200` escondendo a pane dos alertas. *(Ajustado `P0 → P1` na contra-auditoria.)* **Correção:** limitar tamanho do fallback, não disparar em silêncio e retornar `503`. | `cloudflare-worker/routes/stt.js:85-133, 158-191`. |
| **`AUD-P1-15`** | Chamada de voz (`/api/voice-session`) finge `"WebRTC conectado"` | O app chama endereço relativo no site (que devolve página HTML `200`), ignora o erro de JSON e exibe `"WebRTC conectado"`. **Correção:** usar `DEFAULT_BACKEND_API_URL`, validar JSON real e exibir transporte verdadeiro (`streaming_duplex`). | `src/components/AITutor.tsx:654`; `src/utils/realtimeVoiceSession.ts:25, 51-89`; `VoiceCallOverlay.tsx:125`. |
| **`AUD-P1-16`** | Tutor IA duplica chamadas pagas, não tem timeout e perde conversas | `callGeminiJsonStream` dispara uma 2ª requisição paga mesmo em `429`/`413`/timeout; `callGeminiJson` não tem limite de tempo e tenta o modelo inexistente `gemini-3.8-flash`; mistura instrução de sistema no turno do aluno; descarta resposta se `replyPt` vier vazio; e apaga a conversa ao trocar de aba. **Correção:** não repetir em `400/413/429/abort`, adicionar timeout, usar `systemInstruction`, aceitar imersão sem `replyPt` e salvar rascunho. | `src/utils/aiTutorEngine.ts:285-456, 778, 819`; `src/components/AITutor.tsx:161-202`. |
| **`AUD-P1-17`** | Drill offline CJK quebrado e `mistakeBank` perde recaídas no sync | `tutorOfflineDrill.ts` esquece de passar `languageCode` em 3 chamadas de `containsWord` (quebrando japonês/chinês); `stateMerge.ts` duplica erros entre aparelhos e deixa um `"resolvido"` antigo apagar uma recaída recente. **Correção:** passar `languageCode` e mesclar por chave canônica respeitando timestamp mais novo. | `src/utils/tutor/tutorOfflineDrill.ts:299, 346, 376`; `src/utils/cloudSync/stateMerge.ts:249-260`. |
| **`AUD-P1-18`** | Botão `"Continuar"` na leitura extensiva pula Questões 2, 3 e 4 | Após responder a Questão 1, o aviso que pede as demais fica inalcançável (código morto) e `"Continuar"` pula Q2–Q4. *(Ajustado `P0 → P1` pois abas inline 1–4 funcionam.)* **Correção:** mover a guarda antes do `checkedStatus === 'idle'`. | `src/components/steps/LessonFooterBar.tsx:167-183, 253`; `LessonPlayer.tsx:443-464`. |
| **`AUD-P1-19`** | `picture_choice` sempre na posição 0/com resposta escrita e `spot_error` corrompe palavras | Todos os `1.007` `picture_choice` põem a certa no índice 0 e mostram o nome da palavra antes de responder; `spot_error` tem `180+` destaques dentro de palavras (`Every[in]e`, `l[en]s`, `К[на]артира`, `ses[é]`), mutilação em hebraico (`כְּשֶׁיָּצָעםָ`), trocas que seguem corretas e Dica entregando a resposta. **Correção:** esconder rótulo + embaralhar; usar limite de palavra Unicode `[\p{L}\p{M}\p{N}]` e corrigir Dica. | `src/utils/courseCohesion.ts:1068-1217`; `PictureChoiceStepView.tsx:138`; `SpotErrorStepView.tsx:28,129`; `lessonCheckUtils.ts:183`. |
| **`AUD-P1-20`** | Paráfrase mecânica, escrita sem checar idioma e brechas de XP | `98,6%` das paráfrases só colam `"In other words, "`; escrita livre/simulados aceitam qualquer idioma ou texto aleatório; pular passos permite ganhar XP repetido; checkpoint mostra transcrição aberta (`<details open>`), rubrica passa texto aleatório e dá `+0,15` de mastery mesmo reprovado; placement dá `+40 XP` toda vez. **Correção:** travar idempotência, exigir idioma-alvo, fechar `<details>` e revisar `minSimilarity`. | `ParaphraseStepView.tsx:23-62`; `writingValidation.ts:58-155`; `examScoring.ts:30-73`; `CheckpointQuizView.tsx:153`; `useLearningFlow.ts:772, 1136, 1192`. |
| **`AUD-P1-21`** | Déficit lexical C1, erros em árabe e packs inseridos tarde demais | Total de palavras únicas A1–C1 vai de `919` (`nb`) a `1.330` (`pt`), bem abaixo de C1 real; os novos packs lexicais entram *depois* da geração de exercícios (`31,4%` viram reciclados direto); `lexicalExpansion_ar.ts` tem 9+ erros de gramática árabe MSA; e `ja`/`zh` usam Romaji/Pinyin como IPA. **Correção:** corrigir árabe, ligar packs antes de `enrichCourseCohesion` e planejar expansão autoral. | `src/data/courseLoader.ts:560-611`; `src/data/curriculum/lexicalExpansion_ar.ts:19-40`; `blueprints.ts:125-131`. |
| **`AUD-P1-22`** | Indicadores enganosos e botões desconectados na interface | Fim de lição comemora aprovação com `<60%`; `Progress360Dashboard` inventa WPM a partir da acurácia; `retrospectiveEngine` inventa minutos pela meta diária; `SecurityCompliancePanel` mostra `29/73` (real: `31/91`) e verde mesmo com erro; erros de sync somem para o aluno e `OfflineSyncBadge` fica verde; pacote offline baixa `0` unidades; Liga Nacional sempre desligada; e gate `strict` trava em silêncio. **Correção:** passar props corretas, remover fórmulas fictícias e refletir erros reais. | `LessonCompletionSummary.tsx:38-73`; `Progress360Dashboard.tsx:25-67`; `retrospectiveEngine.ts:35-72`; `SecurityCompliancePanel.tsx:218,302`; `OfflineSyncBadge.tsx:54-89`; `AppModalsLayer.tsx:355-378`; `AppMainView.tsx:415-431`; `LearningPathDialogs.tsx:59-83`. |
| **`AUD-P1-23`** | Fila offline (`offlineOutbox`) cresce sem limite e não sincroniza ao reabrir | A compactação atua só em `localStorage` (não no IndexedDB); reabrir o app já online não dispara envio; e o controle de sync sobrescreve a tela antes de o usuário decidir no modal de conflito. **Correção:** compactar IndexedDB com teto, fazer flush no carregamento online e aguardar escolha no conflito. | `src/utils/offlineOutbox.ts:69-118, 224-265, 369-441`; `App.tsx:392-399`; `useCloudSyncController.ts:103-133`. |
| **`AUD-P1-24`** | Backup PITR incompleto e `328` arquivos de código-fonte `.js.map` públicos | O backup pede `'audit_logs'` em vez de `'admin_audit_logs'`, omite 16 tabelas, corta em `10.000` linhas, perde metadados no `reencrypt` e `restore-pitr.mjs` quebra em caminhos Windows com espaço; além disso, `328 .js.map` vão no `dist` publicado. **Correção:** corrigir lista de tabelas/limites/metadados e tirar `.map` do `dist`. | `cloudflare-worker/routes/pitrBackup.js:18-33, 126-128, 523-532`; `scripts/restore-pitr.mjs:131`; `vite.config.ts:61`. |
| **`AUD-P1-25`** | Acessibilidade WCAG 2.2 AA (Alto Contraste, `lang`, modais e `Escape`) | Modo Alto Contraste AAA pinta barras de progresso e abas ativas de preto sobre preto; só `5/164` componentes usam `lang=""`; 2 overlays não têm `role="dialog"`/foco/Escape; `inert` não cobre `<aside>` nem os outros 27 modais; `Escape` fecha dois modais juntos; e `LessonPlayer` cria `<main>` duplicado. **Correção:** ajustar `tokens.css`, padronizar `useAccessibleModal` com pilha e aplicar `lang`. | `src/styles/tokens.css:71-85`; `AppDownloadGateway.tsx:318-323`; `LessonCompletionSummary.tsx:35-36`; `useAccessibleModal.ts:48-105`; `LessonPlayer.tsx:684`. |
| **`AUD-P1-26`** | Tradução da interface cobre só 6,7% e Tutor fixa `"em inglês"` | Apenas **`11/164`** arquivos TSX chamam `tUi()`: mesmo telas com seletor `PT/EN/ES` mantêm >90% em português enquanto mudam `<html lang="en">` (violando WCAG 3.1.1); `TutorComposer` pede resposta `"em inglês"` em todos os 17 idiomas e sem `dir="rtl"`. **Correção:** conectar chaves existentes e expandir tradução + passar `languageCode` e `dir`. | `src/utils/i18n.ts`; `src/components/tutor/TutorComposer.tsx:97-106`; `src/hooks/useAppPreferences.ts:46`. |

---

### 5.3 Problemas Médios (`P2`: `15`), Baixos (`P3`: `6`) e Informativos (`P4`: `4`)

- **Médios (`P2` — `15`):**
  - `AUD-P2-01` — QA/CI: `QA-NEW-02` falsamente validado (`synthetic-health-check.mjs`/`load-test-worker.mjs` sem JWT `401`), cobertura V8 `48,5%` sem metas no CI (`0%` em telas centrais), testes `readFileSync` subiram `14 → 23`, Playwright só Chromium sem baselines visuais, pontos cegos em `audit:all`/`lint:rls`.
  - `AUD-P2-02` — `POST /api/telemetry` e `/api/rum` sem auth (poluição R2) + loop no `offlineOutbox` (`telemetry.ts:69-85`).
  - `AUD-P2-03` — Performance: `curriculum-idioms-slang` (`214 kB`) no preload inicial, 4 modais lazy montados mesmo fechados (`AppModalsLayer.tsx:285-372`), `audioDb.ts` retendo até 150 MB em RAM + `getAll()` por gravação, push duplo relacional+JSONB a cada 1,8s.
  - `AUD-P2-04` — Vazamento de memória/timers: `MockExamHub.tsx:344-365,431`, `SubmissionsGradingTab.tsx:105-129`, `observability.ts:196`.
  - `AUD-P2-05` — Sem `AbortSignal.timeout` em 14+ chamadas externas (`translate`, `youtubeStudy`, `googleMeet`, `push`, Deepgram, Llama); `GEMINI_API_KEY` em querystring + `lastErrorText` bruto em `gemini.js:150`.
  - `AUD-P2-06` — Áudio/TTS: bugs de `onStart`/leak/`preferCloudStt`/cancelamento em `speech.ts`, `cacheId` em voo ignora `rate` em `speechAudioCache.ts`, 12 locales maiúsculos + 11 `bcp47` divergentes nos 65 sotaques, `languageFallback` sem cache e player docente sem `onError` após 60d.
  - `AUD-P2-07` — IA/Fala secundário: `TutorDailyMissionBanner` fixo em `'B1'`, `tutorMissionRubric.ts:255` envenena metas por recusa educada, drill offline consome chave `:main`, `SpeakingStepView.tsx:419` fabrica prosódia (`durationSec=4`), `chainedOralExamEngine.ts:421` usa contagem de palavras.
  - `AUD-P2-08` — `fsrsEngine.ts:89` usa `intervalDays` em vez de dias decorridos; `stateMerge.ts:246-256` sobrescreve `xpByLanguage`/`weeklyXpByLanguage`; `storage.ts:805` silencia `QuotaExceededError`; zero sincronização entre abas.
  - `AUD-P2-09` — CSP `script-src 'self' https:`; `guard_fb_user_state_columns` não protege `user_email`; `addMistakeEntry` pula sanitizador LGPD; CSV Formula Injection em `AdminUsersTab`/`SchoolCoordinatorPanel`; `adminAuth.js` para em 1.000 usuários.
  - `AUD-P2-10` — Arquitetura: monólitos maiores (`App.tsx` `1.011`, `AITutor.tsx` `904–953`, `LearningPath.tsx` `813`, `courseLoader.ts:183` com `switch`, `googleMeet.js` `962`), `subscribeCommunityRealtime(() => {})`, mutações dentro de `setState` (`useTenantSchoolActions.ts`), `LANGUAGE_KILL_SWITCHES` ocioso e `0` `React.memo`.
  - `AUD-P2-11` — A11y secundário: 29 `<select>` e switch sem rótulo, `aria-labelledby` quebrado em `SettingsModal`, falta `aria-live` no chat Tutor, `<track kind="captions">` ausente em `InteractiveVideoView`, atalho `?` não desativável, alvos `<24px`, `dir="rtl"` ausente no Tutor, `'he'` fora do `VocabIntroStep` e `NFKC` em `webSpeechFallback`.
  - `AUD-P2-12` — UX/Engajamento: `useWebPushReminderSync` alerta sobre outras turmas e adia SRS; `todayMinutes`/missões atrasadas na virada do dia; metas diárias divergentes; menus redundantes (`immersion`/`tips`); `TrialMiniLessonModal` dando +30 XP com 0/3 acertos; `KeyboardShortcutsModal` desatualizado; Dark Mode incompleto; contradição de privacidade `LearningPathSidePanels` × `CommunityHub`.
  - `AUD-P2-13` — Formatação `pt-BR` hardcoded em 22–39 locais, sem `Intl.PluralRules` e sem fontes CJK/Árabe/Hebraico.
  - `AUD-P2-14` — Deriva documental/legal: `README.md`, `docs/01`, `docs/03`, `SETUP_MOBILE_DESKTOP_SUPABASE.md` congelados (anunciam `LTI 1.3`, `fbh1:`, `29/70`, `0 P0s`); Privacy Policy omite Azure/Deepgram/Jitsi/Teams e retenção 90d de logs; frase antiga `"no read/list calendar"`.
  - `AUD-P2-15` — Release/CI: `publicar-versao.bat` usa `git add .` sem testes, `publicar-cloudflare.bat` não publica Worker, CI decodifica keystore em todo push `main`, `build-apk` roda `npm test` 2×, `windowsSha256: ""` em `public/version.json`, `/version.json` relativo quebra em `file://`.
- **Baixos (`P3` — `6`):**
  - `AUD-P3-01` (`src/data/languages.ts` legado 12 idiomas sem bloqueio de import), `AUD-P3-02` (Seção 16 duplicada no SQL + `CURRICULUM_SCHEMA_VERSION` divergente `1` vs `3`), `AUD-P3-03` (`lti_token` na URL, `lesson_attempt_log` `{}` vs `[]`, refresh `userId`-only no `googleMeet.js`), `AUD-P3-04` (e-mail admin hardcoded + custo Tutor fixo em `QuotasAndBillingPanel`), `AUD-P3-05` (`test-results/` fora do `.gitignore`, `.kilo/`, confirmação etária LGPD Art. 14, `Retry-After` em `429`), `AUD-P3-06` (`AGENTS.md:543` `tts/v6/`, escopo `lint:headers`, cleanup `showToast`, débito pré-fetch `azureTts`).
- **Informativos (`P4` — `4`):**
  - `AUD-P4-01` (aprovação Google OAuth `29/12/2026` — anexar comprovante oficial futuramente), `AUD-P4-02` (evolução para Cloudflare Durable Objects/D1 para cotas globais), `AUD-P4-03` (validações humanas/nativas/campo da Onda 3 ainda pendentes), `AUD-P4-04` (R2 Object Lifecycle Rules e props ociosas em `ContinueLearningCard.tsx`).

---

## 6. Classificação Honesta de Verificação (`AGENTS.md §G7`)

- **Implementado:** apenas documentação de auditoria em `docs/` nesta sessão (`29/12/2026`). Nenhum código-fonte alterado.
- **Testado automaticamente (`29/12/2026`):** `tsc --noEmit` (0 erros), `eslint .` (0/0), `lint:headers` (870 OK), `lint:rls` (31/91 OK com pontos cegos documentados), `audit:all` (18/18 PASS com pontos cegos documentados), `curriculum:audit` (OK), `exams:audit --strict` (OK com ponto cego de repetição), `audit:bundle` (329 chunks, 0 >500 kB), Vitest (`145/145`, `875/875`), Playwright (`75/75`), `node --check` (Worker + Electron), `npm audit` (0 prod web / 14 completo com `electron` alto).
- **Testado manualmente:** *não executado nesta sessão.*
- **Validado em ambiente real:** 10 sondas HTTP leves read-only em Stage (`v26.0.0`/`v23.0.0`, 5 negativas OK) e Produção (`v26.1.3`/`v23.1.1`).
- **Não verificado:** estado interno real do Supabase de produção, segredos/plano real do Cloudflare Worker, regras de ciclo de vida do R2, comportamento em dispositivos físicos Android/Windows e métricas reais de campo.
- **Bloqueado ou pendente:** correção das Fases A–C, rotação humana da keystore Android (`INF-NEW-01`), anexo do comprovante Google OAuth (`AUD-P4-01`), revisão nativa `0/17`, escuta humana `0/65` sotaques, leitores de tela reais e restore PITR cronometrado.

---

# Anexo Histórico — Linha de Base `2026-12-20` e Ondas 0–1 `2026-12-21`

> *Conteúdo original preservado integralmente para rastreabilidade histórica.*

> **Atualização `2026-12-21` (`v26.0.0` / Worker `v23.0.0`):** após a vistoria read-only abaixo (`b4dc659`), as **Ondas 0, 1, 2 e a parte técnica da Onda 3** foram implementadas, validadas (`788/788` Vitest, `74/74` Playwright, `SW precache 13/1,12 MiB`, `0` avisos Rollup) e publicadas em **Stage** (`6/6 PASS` em `scripts/staging-smoke-suite.mjs`). Consulte o relatório consolidado mais recente em **[AUDITORIA-INDEPENDENTE-POS-ONDAS-0-A-3.md](./AUDITORIA-INDEPENDENTE-POS-ONDAS-0-A-3.md)**. O diagnóstico histórico de `2026-12-20` é preservado abaixo como linha de base.

> **Execução 100% Read-Only (linha de base `2026-12-20`):** nenhum arquivo de código-fonte, teste, schema SQL, workflow, configuração, dependência ou dado de produção foi alterado nesta vistoria. Apenas documentação de auditoria em `docs/` foi criada/atualizada.

---

## 1. Identificação do Estado Examinado
- **Data da auditoria:** `2026-12-20`
- **Branch:** `main`
- **Commit:** `b4dc65923f1c0280fbaecceaf9ea40f322a3ecbe`
- **Versão do App:** `v25.0.0` (`package.json`)
- **Versão do Cloudflare Worker:** `v22.8.0` (`cloudflare-worker/`)
- **Inventário verificado:**
  - `660` arquivos `.ts/.tsx` não-teste em `src/`, `31` arquivos em `cloudflare-worker/`, `2` em `electron/`.
  - `121` arquivos Vitest (`743/743` testes passando em `105,20s`), `20` specs Playwright E2E, `1` workflow CI (`.github/workflows/build-android-apk.yml`).
  - `299` chunks em `dist/` (`34,07 MiB` total, `0` >`500 kB`, maior `ext_nl` `439,94 kB`), precache PWA `98` arquivos (`3,73 MB`), preload inicial `dist/index.html` **`5,21 MB` (`35` assets)**.
  - `17` idiomas configurados · `2.537` unidades base · `33.955` cards · `17.740` palavras únicas · `1.529` passagens `extensive_reading` (`6.120` questões) · `935` questões Placement CAT · `100` simulados (`1.200` questões) · `65` sotaques regionais.
  - `29` tabelas RLS (`70` policies reportadas pelo `lint:rls`, com blind spot documentado em `SEG-NEW-06`).

---

## 2. Matriz de Saúde Consolidada (15 Áreas)
> *Cobertura da auditoria ≠ qualidade da área. Nenhuma nota ou percentual arbitrário foi inventado.*

| # | Área | Cobertura / Método | Saúde Real | P0 | P1 | P2 | P3 | Principais Achados | Relatório |
|---|---|---|---|---:|---:|---:|---:|---|---|
| **A** | Arquitetura & Engenharia | Estática + Tarjan SCC + LOC | Atenção (dívida estrutural) | 0 | 3 | 6 | 1 | `ARQ-NEW-01` PITR stub, `02` 0 Context, `03` dual sync | [AUDITORIA-ARQUITETURA.md](./AUDITORIA-ARQUITETURA.md) |
| **B** | Segurança & Privacidade | Estática SQL/Worker/Client + `npm audit` | **Crítica** | **6*** | 6 | 5 | 0 | `SEG-NEW-01` R2 aberto, `02` `fb_school_state` anon, `03` escalação RLS, `04` takeover Google, `05` wipe áudios | [AUDITORIA-SEGURANCA.md](./AUDITORIA-SEGURANCA.md) |
| **C** | Performance & Otimização | `dist/` + `audit:bundle` + estática | **Crítica (boot)** | **1** | 4 | 4 | 1 | `PERF-NEW-01` `5,21 MB` preload, `02` barrels 17 langs, `04` 9.800 gets R2 | [AUDITORIA-PERFORMANCE.md](./AUDITORIA-PERFORMANCE.md) |
| **D** | QA, Testes & Confiabilidade | Live (`tsc`/`lint`/`vitest`/`audit:bundle`) + estática | Atenção (CI bypassed) | **1** | 3 | 4 | 0 | `QA-NEW-01` CI sem gates no release, `03` cobertura inflada, `04` asserts fracos | [AUDITORIA-QA-CONFIABILIDADE.md](./AUDITORIA-QA-CONFIABILIDADE.md) |
| **E** | Dados, Persistência & Sync | Estática merge/storage/SQL/PITR | **Crítica** | **3** | 5 | 2 | 0 | `DATA-NEW-01` perda de 5 coleções, `02` overwrite global, `03` PITR stub | [AUDITORIA-DADOS-SINCRONIZACAO.md](./AUDITORIA-DADOS-SINCRONIZACAO.md) |
| **F** | Inteligência Artificial & Tutor | Estática prompts/rubricas/Worker | Atenção | 0 | 3 | 4 | 1 | `IA-NEW-01` proxy Gemini aberto, `02` memória descartada, `03` metas/XP | [AUDITORIA-IA-TUTOR.md](./AUDITORIA-IA-TUTOR.md) |
| **G** | I18n & L10n (17 Idiomas) | Estática + matriz 17×9 | Atenção (`he`/UI) | 0 | 2 | 4 | 3 | `I18N-NEW-01` RTL invertido/`he` quebrado, `02` só 74 chaves UI | [AUDITORIA-I18N-L10N.md](./AUDITORIA-I18N-L10N.md) |
| **H** | Aprendizagem Adaptativa | Estática leitura×escrita de sinais | Atenção (loops abertos) | 0 | 4 | 2 | 1 | `ADP-NEW-07` Catch-22 certificado, `02` bypass `strict`, `03` 500+ SRS | [AUDITORIA-APRENDIZAGEM-ADAPTATIVA.md](./AUDITORIA-APRENDIZAGEM-ADAPTATIVA.md) |
| **I** | Professor & Administração | Estática UI/hooks/Worker admin | **Crítica** | **2** | 4 | 4 | 1 | `PROF-NEW-01` PITR stub, `02` webhook fail-open, `03` `'en'` fixo, `05` draft | [AUDITORIA-PROFESSOR-ADMIN.md](./AUDITORIA-PROFESSOR-ADMIN.md) |
| **J** | Engajamento & Retenção | Estática + Playwright fluxo inicial | Atenção (fricção Dia-0) | 0 | 2 | 2 | 0 | `ENG-NEW-01` barreira web/onboarding, `02` 6 CTAs, `03` KPIs fictícios | [AUDITORIA-ENGAJAMENTO-RETENCAO.md](./AUDITORIA-ENGAJAMENTO-RETENCAO.md) |
| **K** | Infraestrutura & Custos | Estática IaC/Worker/CI/`.bat` | **Crítica** | **3** | 4 | 2 | 1 | `INF-NEW-01` senha keystore em `.bat`, `02` PITR stub, `03` billing/Gemini | [AUDITORIA-INFRAESTRUTURA-CUSTOS.md](./AUDITORIA-INFRAESTRUTURA-CUSTOS.md) |
| **L** | Acessibilidade (WCAG 2.2 AA) | Estática + Playwright bounding boxes | **Crítica (Auth)** | **1** | 5 | 3 | 1 | `A11Y-NEW-01` 26 inputs sem label, `02` 0 `lang`, `04` 6 overlays, `05` `Enter` | [AUDITORIA-ACESSIBILIDADE.md](./AUDITORIA-ACESSIBILIDADE.md) |
| **M** | **Currículo & Pedagogia** | Profunda + script `ext_*.ts` + benchmark | **Reprovado p/ C1 real (alta prioridade)** | 0 | **10** | 0 | 0 | `CUR-NEW-01` 77,7% opt 0, `02` Q2–Q4 travadas, `04` `writing_free` 3p, `07` léxico A2 | [06-PLANO-REESTRUTURACAO-CURRICULAR.md](./06-PLANO-REESTRUTURACAO-CURRICULAR.md) |
| **N** | UI/UX & Experiência | Playwright headless `1440×900` & `390×844` | Boa em partes; densidade alta | 0 | 2 | 5 | 0 | `UI-NEW-03` alvos `<24px`, `06` `LessonPlayer` sem `inert`, `02` `us US` | [09-PLANO-MESTRE-REFORMULACAO-UI-UX.md](./09-PLANO-MESTRE-REFORMULACAO-UI-UX.md) |
| **O** | Áudio, TTS & STT | Estática Worker/client (revalidação) | **Crítica (`zh`/`ja`)** | **1** | 4 | 4 | 0 | `AUD-NEW-01` CORS `0,64×` `zh`/`ja`, `02` 31 sotaques, `04` cache fallback | [10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md](./10-AUDITORIA-MESTRE-AUDIO-TTS-VOZES.md) |

*\*`SEG-NEW-01..05` + referência cruzada `INF-NEW-01`.*

### Totais por Severidade (Bruto vs. Deduplicado)
- **Soma bruta entre os 15 relatórios:** `18` P0 · `61` P1 · `48` P2 · `10` P3 (`137` registros).
- **Nota de deduplicação:** alguns achados transversais aparecem sob o ângulo de múltiplas áreas — por exemplo, **PITR stub** (`ARQ-NEW-01` / `DATA-NEW-03` / `PROF-NEW-01` / `INF-NEW-02`), **webhook `/api/billing/webhook` fail-open** (`SEG-NEW-08` / `PROF-NEW-02` / `INF-NEW-03`), **keystore Android em `gerar-apk.bat`** (`INF-NEW-01` / cruzado em Segurança), **proxy Gemini sem allowlist** (`SEG-NEW-10` / `IA-NEW-01` / `INF-NEW-03`), **Catch-22 certificado** (`ADP-NEW-07` / `CUR-NEW-08`), **revisão nativa 0/17** (`CUR-NEW-10` / `AUD-NEW-09` / `CUR-AUD-01`).
- **Contagem deduplicada de problemas `P0` únicos:** **`13` bloqueadores críticos distintos** (listados na Seção 3 abaixo).

---

## 3. Registro Consolidado de Bloqueadores `P0` Únicos (`13`)
1. **`SEG-NEW-01`:** `GET /api/media/*` lê qualquer chave privada do R2 sem auth nem allowlist de prefixo.
2. **`SEG-NEW-02`:** `public.fb_school_state` com `USING (true) WITH CHECK (true)` para `anon` (vaza PII e hashes `fbh1:`).
3. **`SEG-NEW-03`:** Escalação de privilégios (`teacher` / `school_admin` cross-tenant) via `profiles_self_update` e `handle_new_user()`.
4. **`SEG-NEW-04`:** Account takeover de contas Google-only em `handleRegister`, hash `fbh1:` fraco e credenciais hardcoded removidas.
5. **`SEG-NEW-05`:** RPC `SECURITY DEFINER` `cleanup_expired_speaking_audios` executável por `anon` com `retention_days = 0`.
6. **`INF-NEW-01`:** Senha da keystore Android de produção em texto plano em `gerar-apk.bat:35-40`.
7. **`DATA-NEW-01`:** `normalizePlatformState`/`mergePlatformStates` descartam **5 coleções** (`schoolNotices`, `customAssessments`, `assessmentAttempts`, `auditLogs`, `billingConfig`) em todo reload/sync.
8. **`DATA-NEW-02`:** `fb_school_state` global em linha única sem lock otimista + overwrite em `catch {}` de pre-fetch.
9. **`DATA-NEW-03` / `PROF-NEW-01` / `INF-NEW-02`:** Backup PITR agendado/manual cifra stub vazio (`~200 bytes`, zero linhas reais do Supabase).
10. **`PROF-NEW-02` / `INF-NEW-03`:** `/api/billing/webhook` ignora validação HMAC quando `stripe-signature` é omitido (`fail-open`).
11. **`PERF-NEW-01`:** `dist/index.html` faz `modulepreload` de **`5,21 MB` (`35` assets)** antes do login via import estático `AppMainView.tsx:42 → grammarGuide.ts`.
12. **`QA-NEW-01`:** Pipeline CI publica `.apk`/`.aab`/`.exe` sem depender de `curriculum-audit` nem `e2e-playwright`.
13. **`A11Y-NEW-01` & `AUD-NEW-01`:** *(14º quando separados)* `AuthScreen.tsx` com `26` inputs sem label (`A11Y-NEW-01`) **e** CORS omitindo `X-TTS-Native-Rate` causando slowdown duplo `0,64×` em `zh`/`ja` (`AUD-NEW-01`).

---

## 4. Análise Transversal (§19)

### 4.1 Causas-Raiz Sistêmicas (`RC-SYS-01` .. `RC-SYS-07`)
- **`RC-SYS-01` — Crescimento rápido (8→17 idiomas + B2B) sem retirar caminhos legados:** deixou dual sync, `SUPABASE_SQL_SCHEMA` antigo, `languages.ts` 12 idiomas, `switch (lang)` de 305 linhas e 4 barrels estáticos.
- **`RC-SYS-02` — Funcionalidades em stub/parcialmente fiadas atrás de sinalização "pronta":** PITR vazio, checkout stub, LTI com chave RFC 7515, kill-switches sem callers, `productAnalytics`/`tutorCostEstimator` sem uso, `rushed` morto.
- **`RC-SYS-03` — Validação automática otimista com blind spots:** `lint:rls` usa `list.some(...)`, `audit:all` usa `fs.existsSync` e `modalsAccessibleCount > 0`, `human-audit-simulation.spec.ts` não faz login e `build-apk` não espera `curriculum-audit`/`e2e`.
- **`RC-SYS-04` — Desconexão entre coleta de dados pedagógicos e uso real:** `masteryByConcept`, `errorTag`, memória episódica e `mistakeBank` são gravados em lugares diferentes, mas quase nenhum volta ao `LessonPlayer` ou ao Tutor V2.
- **`RC-SYS-05` — Validação humana/nativa continuamente adiada (`0/17`):** impede afirmar qualidade linguística, naturalidade de voz e conformidade WCAG com leitor de tela real.
- **`RC-SYS-06` — Arquitetura monolítica de estado (`PlatformState` + `fb_school_state`):** acopla segurança, performance, sync concorrente e prop drilling num único gargalo.
- **`RC-SYS-07` — Priorização de volume sobre rigor de avaliação:** 2.537 unidades e 16 tipos de passo, porém `writing_free` aceita 3 palavras, `extensive_reading` tem 77,7% opção 0 e `accuracy < 40%` conclui lição.

### 4.2 Cadeias de Impacto Cruzadas
- **Arquitetura ↔ Performance:** barrels estáticos (`ARQ-NEW-05`) geram `5,21 MB` de preload inicial (`PERF-NEW-01`) e views secundárias de `0,9–1,65 MB` (`PERF-NEW-02`).
- **Segurança ↔ Dados:** `fb_school_state` global (`DATA-NEW-02`) agrava `SEG-NEW-02` e `DATA-NEW-04` (autodesbloqueio).
- **Persistência ↔ Pedagogia:** perda de `customAssessments`/`assessmentAttempts` (`DATA-NEW-01`), downgrade `curriculumSchemaVersion 3→1` (`DATA-NEW-08`) e `fb-audio` quebrado (`DATA-NEW-05`) minam avaliação docente.
- **I18n ↔ Áudio ↔ Acessibilidade:** CORS `X-TTS-Native-Rate` (`AUD-NEW-01`) distorce `zh`/`ja`; `NFKC` (`I18N-NEW-08`) penaliza fala em 9 idiomas; ausência de `lang` (`A11Y-NEW-02`) e bug RTL `he` (`I18N-NEW-01`/`A11Y-NEW-08`) afetam leitura assistiva.
- **UI/UX ↔ Engajamento:** sobrecarga de CTAs (`ENG-NEW-02`) e barreira pré-auth (`ENG-NEW-01`) elevam abandono no Dia-0; `us US` e `<24px` (`UI-NEW-02`/`03`) degradam acabamento.

### 4.3 Contradições Documentação × Implementação Real
| Fonte Documental Anterior | Afirmação Anterior | Realidade Verificada (`b4dc659`) |
|---|---|---|
| `docs/03` §1 | "Nenhum defeito **P0** está aberto" | **`13+` bloqueadores `P0` reais** em Segurança, Dados, Performance, CI, Infra, A11y e Áudio |
| `docs/03` §1 / `ARQ-02` | "`courseLanguageRegistry.ts` removendo switch monolítico de `courseLoader.ts`" | `courseLoader.ts:169-473` mantém `switch (lang)` de 305 linhas |
| `docs/03` §1 / `docs/09` | "`UI-AUD-03` bounding boxes ≥24×24px concluído" | Playwright mediu botões `<24px` em `Guias` (40), `Imersão` (29), `NewsHub` (11), `VocabReview` (8), `AITutor` (7), `LearningPath` (6/3) |
| `docs/03` §1 / `docs/10` | "`AUD-18` concluído (dialeto no placement)" | `PlacementTestModal.tsx:78-86` rejeita **31 de 65 sotaques** |
| `docs/02` / `SecurityCompliancePanel` | "Backup PITR AES-256-GCM agendado" | `pitrBackup.js` cifra apenas stub `{ checkpoint: 'scheduled-or-manual' }` |
| `docs/03` §1 | "Cobertura real Vitest `64,83%` linhas" | Sem `coverage.all: true`: `100/172` componentes e `8/10` hooks ausentes |
| `docs/03` §1 | "`audit:all` `18/18 PASS`" | Usa `fs.existsSync` e `modalsAccessibleCount > 0`; `lint:rls` usa `list.some(...)` |

---

## 5. Pontos Fortes a Preservar (`G1`)
- Zero dependências circulares em `660` arquivos `src/` e `0 / 299` chunks >`500 kB`.
- `743/743` testes Vitest passando, `tsc` e `eslint` com `0` erros, `816/816` headers `@file`.
- Arquitetura 4 tiers de TTS com `tts-v7` isolado, LRU particionado 100/50 MB, Azure Edge 24h e STT Whisper com timeouts.
- Ampla cobertura estrutural de 17 idiomas (incluindo `ru`/`ja`/`zh`/`ar`/`he`), `ScriptStrokeTrainer`, `curriculumPlanner` sem ciclos, `checkpointEngine`, `secondaryEvidence`, `ptLeakCount === 0` e dicas culturais excelentes.
- `SettingsModal` (3 abas, `514px`, `Escape`), `AdminPanel` tabulado (`1.716px`), zero overflow horizontal e `escapeHtml()` consistente nos PDFs.

---

## 6. Roadmap Sugerido de Evolução (Por Ondas — Sem Implementar Agora)
- **Onda 0 — Contenção Emergencial (`P0`):**
  1. Fechar `GET /api/media/*`, `fb_school_state` anon, `profiles_self_update`/`handle_new_user`, takeover Google/credenciais hardcoded, `cleanup_expired_speaking_audios`, `/api/billing/webhook` e rotacionar keystore em `gerar-apk.bat`.
  2. Corrigir perda das 5 coleções (`DATA-NEW-01`), fail-closed em `pushStateToCloud` (`DATA-NEW-02`) e backup real/rotulagem PITR (`DATA-NEW-03`).
  3. Expor `X-TTS-Native-Rate` no CORS (`AUD-NEW-01`), remover import estático de `grammarGuide.ts` (`PERF-NEW-01`), travar CI `build-apk` nos gates (`QA-NEW-01`) e corrigir labels/erros em `AuthScreen.tsx` (`A11Y-NEW-01`).
- **Onda 1 — Integridade Pedagógica & Fluxos Críticos (`P1`):**
  1. Corrigir `extensive_reading` (embaralhar `correctIndex` + destravar Q2–Q4), `writing_free` (validação real por nível), conclusão de lição com retry/limiar e cronômetro real (`rushed`).
  2. Corrigir Catch-22 do certificado (`masteryByConcept`), gate `strict` sem bypass, explosão SRS no placement e reconectar memória episódica/`errorTag` ao Tutor V2.
  3. Corrigir `languageCode: 'en'` hardcoded docente, RBAC/auditLogs e contaminação de drafts no `TeacherStudio`.
- **Onda 2 — Experiência, I18n, A11y & Performance Sustentável:**
  1. Corrigir RTL (`ar` e `he`), expandir `i18n.ts` nas telas de aluno, adicionar `lang` em blocos estrangeiros, corrigir `useLessonKeyboard.ts`, `aria-live` no footer e `<24px` touch targets.
  2. Simplificar Dia-0 (gateway web + onboarding 60s automático + 1 CTA na Trilha), remover KPIs/badges fictícios e ligar `productAnalytics`.
  3. Lazy loaders por idioma nos 4 barrels restantes, precache SW ≤25 arquivos, Durable Object/agregação para cotas R2 e auto-updater Electron com SHA-256.
- **Onda 3 — Excelência Curricular & Escala Real:**
  1. Implementar módulos **Pré-A1** para scripts não-latinos, expandir `courseBuilder` para `3–4` opções autorais e ampliar profundidade lexical rumo a CEFR real (priorizando cursos flagship).
  2. Executar revisão nativa (`docs/08`), escuta dos 65 sotaques (`AUD-20/A7`), leitor de tela manual (`NVDA`/`VoiceOver`/`TalkBack`), smoke físico `.exe`/`.apk` e coletar as 7 métricas reais de custo.

---

## 7. Estado Honesto de Verificação (`AGENTS.md §G7`)
- **Implementado (nesta auditoria):** apenas documentação read-only em `docs/` (12 novos relatórios `AUDITORIA-*.md` + este relatório mestre + adendos em `docs/06`, `09`, `10` e índice `docs/README.md`).
- **Testado automaticamente (nesta sessão):** `tsc --noEmit` (0 erros), `npm run lint` (0 erros), `lint:headers` (816/816 OK), `lint:rls` (29 tabelas/70 policies — com blind spot confirmado), `audit:bundle` (299 chunks, 0 >500kB, 98 SW precache), `vitest run src` (**121/121 arquivos, 743/743 testes**), `npm audit --omit=dev` (0 vulns), `npm audit` completo (18 vulns: 14 mod, 4 altas) e sonda Playwright Chromium headless isolada em `localhost:4173`.
- **Testado manualmente:** N/A (nenhuma revisão humana nativa, escuta de 65 sotaques, leitor de tela ou teste físico `.exe`/`.apk` executado).
- **Validado em ambiente real:** **Não verificado** (zero acesso/escrita em Supabase, Cloudflare ou Gemini de produção).
- **Bloqueado ou pendente:** correção dos 13+ P0s, revisão nativa 17/17 (`docs/08`), escuta 65 sotaques (`A7`), métricas reais de retenção e faturas reais × aluno.


---

## Consolidação Pós-Execução — Ondas 0 e 1 (2026-12-20 / 2026-12-21)

> **Base:** `main` (`b4dc65923f1c0280fbaecceaf9ea40f322a3ecbe`, App `v25.0.0` / Worker `v22.8.0`).
> **Governança (`AGENTS.md §G7`):** Itens validados localmente em suíte automatizada completa estão marcados como `RESOLVIDO E VALIDADO`; itens cuja conclusão final depende de aplicação externa em produção/staging (SQL Seção 19 no Supabase real, deploy do Cloudflare Worker, rotação humana de keystore Android ou restore drill cronometrado) estão explicitamente classificados como `IMPLEMENTADO, VALIDAÇÃO PENDENTE` ou `BLOQUEADO EXTERNAMENTE`.

### Onda 0 (P0) — Quadro Consolidado

| ID | Área | Estado final | Pendência externa (se houver) |
|---|---|---|---|
| `SEG-NEW-01` | Segurança (`/api/media/*`) | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` | Deploy do Cloudflare Worker + smoke real |
| `SEG-NEW-02` | Segurança (`fb_school_state` anon) | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` | Aplicar `supabase_schema.sql` §19 no Supabase |
| `SEG-NEW-03` | Segurança (`profiles_self_update` / `handle_new_user`) | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` | Aplicar `supabase_schema.sql` §19 no Supabase |
| `SEG-NEW-04` | Segurança (Google-only takeover + hardcoded) | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` | Código 100% limpo (`0` matches); rotação manual se credencial antiga foi usada em prod |
| `SEG-NEW-05` | Segurança (`cleanup_expired_speaking_audios`) | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` | Aplicar `supabase_schema.sql` §19 no Supabase |
| `PROF-NEW-02` / `INF-NEW-03` | Billing webhook fail-closed | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` | Deploy do Worker + smoke com provedor real |
| `INF-NEW-01` | Keystore Android (`gerar-apk.bat`) | `BLOQUEADO EXTERNAMENTE` | Senhas removidas do código/CI; **rotação humana** da keystore/upload key e GitHub Secrets pendente |
| `DATA-NEW-01` | Dados (5 coleções) | `RESOLVIDO E VALIDADO` | — |
| `DATA-NEW-02` | Dados (`pushStateToCloud` CAS/fail-closed) | `RESOLVIDO E VALIDADO` | Teste 2-dispositivos em staging recomendado |
| `DATA-NEW-03` / `ARQ-NEW-01` / `PROF-NEW-01` / `INF-NEW-02` | Backup lógico / PITR | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` | Deploy do Worker + restore drill cronometrado em staging |
| `AUD-NEW-01` | Áudio/TTS (CORS headers + slowdown `zh`/`ja`) | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` | Deploy do Worker + avaliação auditiva humana `zh`/`ja` |
| `PERF-NEW-01` | Performance (preload `grammarGuide.ts`) | `RESOLVIDO E VALIDADO` | Preload JS `5,21 MB → 1,12 MB` (`−78,5%`) |
| `QA-NEW-01` | QA/CI (gates antes de build + PR trigger) | `RESOLVIDO E VALIDADO` | Confirmar primeira execução no GitHub Actions após push |
| `A11Y-NEW-01` | Acessibilidade (`AuthScreen.tsx` 26 campos) | `RESOLVIDO E VALIDADO` | Validação manual com leitor de tela recomendada |

### Onda 1 (P1) — Quadro Consolidado

| ID | Área | Estado final | Pendência externa (se houver) |
|---|---|---|---|
| `CUR-NEW-01` | Currículo (`extensive_reading` `correctIndex`) | `RESOLVIDO E VALIDADO` | — |
| `CUR-NEW-02` | Currículo (Q2–Q4 `ExtensiveReadingStepView`) | `RESOLVIDO E VALIDADO` | — |
| `CUR-NEW-03` | Currículo (acurácia mínima + retry sem XP erro) | `RESOLVIDO E VALIDADO` | — |
| `CUR-NEW-04` | Currículo (`writing_free` por CEFR + keywords reais) | `RESOLVIDO E VALIDADO` | — |
| `CUR-NEW-05` | Currículo (cronômetro real `rushed`) | `RESOLVIDO E VALIDADO` | — |
| `CUR-NEW-08` / `ADP-NEW-07` | Currículo/Adaptativa (Catch-22 `masteryByConcept`) | `RESOLVIDO E VALIDADO` | — |
| `ADP-NEW-02` | Adaptativa (bypass gate `strict`) | `RESOLVIDO E VALIDADO` | — |
| `ADP-NEW-03` | Adaptativa (500+ cards SRS placement) | `RESOLVIDO E VALIDADO` | — |
| `IA-NEW-01` / `SEG-NEW-10` | IA (`/api/gemini-tutor` hardening) | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` | Deploy do Cloudflare Worker |
| `IA-NEW-02` | IA (memória episódica + `masteryByConcept` + `errorTag`) | `RESOLVIDO E VALIDADO` | Smoke com sessão Gemini real recomendado |
| `IA-NEW-03` | IA (metas por `goalIndex` sem XP manual) | `RESOLVIDO E VALIDADO` | — |
| `IA-NEW-05` | IA (`isCjk('ja')` em `tutorOfflineDrill.ts`) | `RESOLVIDO E VALIDADO` | — |
| `PROF-NEW-03` | Professor (`languageCode` real + seletor/badge) | `RESOLVIDO E VALIDADO` | — |
| `PROF-NEW-04` | Professor (RBAC turmas/coordenador + `auditLogs`) | `RESOLVIDO E VALIDADO` | — |
| `PROF-NEW-05` | Professor (rascunho isolado por `selectedSub?.id`) | `RESOLVIDO E VALIDADO` | — |
| `PROF-NEW-06` | Professor (`ConfirmDialog` + export JSON sem segredos) | `RESOLVIDO E VALIDADO` | — |
| `DATA-NEW-04` | Dados (autodesbloqueio no merge) | `RESOLVIDO E VALIDADO` | — |
| `DATA-NEW-05` | Dados (`fb-audio` prefixo/signedUrl/DELETE) | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` | Aplicar `supabase_schema.sql` §19.7 no Supabase |
| `DATA-NEW-07` | Dados (corrida `offlineOutbox`) | `RESOLVIDO E VALIDADO` | — |
| `DATA-NEW-08` | Dados (downgrade `curriculumSchemaVersion 3→1`) | `RESOLVIDO E VALIDADO` | — |
| `AUD-NEW-02` | Áudio (`PlacementTestModal` 65/65 sotaques) | `RESOLVIDO E VALIDADO` | — |
| `AUD-NEW-03` | Áudio (normalização BCP-47 Tier 4) | `RESOLVIDO E VALIDADO` | — |
| `AUD-NEW-04` | Áudio (cache `languageFallback`) | `IMPLEMENTADO, VALIDAÇÃO PENDENTE` | Metade server-side aguarda deploy do Worker |

### Verificação Global Executada (2026-12-21)

- `npx tsc --noEmit`: **0 erros**
- `npm run lint`: **0 erros** (`75` warnings)
- `npm run lint:headers`: **OK** (`826` arquivos)
- `npm run lint:rls`: **OK** (`29` tabelas, `76` policies idempotentes)
- `npm run build` / `npm run audit:bundle`: **OK** (`0` chunks `> 500 kB`, preload JS **`5,21 MB → 1,12 MB`**)
- `npm run curriculum:audit`: **OK** (`17` idiomas, `2.537` unidades, `0` PT leaks B2/C1)
- `npm run exams:audit -- --strict`: **OK** (`100` exames, `1.200` questões, `300/300/300/300`)
- `npm test` (Vitest): **`128/128` arquivos, `770/770` testes aprovados**
- `npx playwright test`: **`74/74` testes E2E aprovados** (`5,3 min`)
