<!-- @file docs/01-MANUAL-COMPLETO-FUNCIONALIDADES.md — Manual funcional completo passo a passo da plataforma FluentBridge Academy v25.0.0 (Aluno, Professor, Coordenador Escolar, Admin Mestre, Acessibilidade e Multiplataforma). -->

# 01 — Manual Completo de Funcionalidades (`v24.1.0`)

> **Novidades da `v24.1.0` — Simplificação UI/UX (`UX-08` a `UX-12`):**
> - **Configurações:** no celular há um único acesso (engrenagem no topo, com ponto verde quando há atualização ou fila offline). A gaveta "Mais" ficou com 12 botões e só traz módulos, sincronização, medalhas e links legais.
> - **Painel Admin em abas:** `Escolas & Códigos`, `Usuários & Acessos`, `Vozes, Cotas & Planos` e `Segurança, Worker & Saúde`.
> - **Dicas e Jornal:** áudio com um único botão "Ouvir" no sotaque escolhido e carregamento progressivo ("Carregar mais dicas"), sem rolagem aninhada.
> - **Trilha:** topo mais enxuto (meta diária em um botão que alterna 10/15/20 min) e badge de sotaque sem duplicação no Windows.

> **Novidades da `v24.0.1` — QA Pós-Release `v24.0.0` & Plano Mestre UI/UX (`docs/09`):**
> - **Mobile & Rolagem:** barra de filtros da trilha (`LearningPathFilters`) deixa de ficar fixa sobre o header mobile (`lg:sticky`), eliminando sobreposição de `39px` e devolvendo espaço útil à leitura. Trocar de aba principal agora retorna automaticamente ao topo.
> - **Modal de Configurações acessível:** `SettingsModal` agora expõe `role="dialog"`, `aria-modal="true"`, `aria-labelledby` e fecha com `Escape`.
> - **Números consistentes:** alerta SM-2 da trilha usa exatamente os cards desbloqueados devidos (`dueVocabCount`), menu lateral exibe **`Trilhas Especializadas (28)`**, Admin exibe **`2537`** unidades base (`146` EN + `fr/zh 148`, `it/ru/nl/af/pt 149`, demais `9×150`; consolidação C8.3 CUR-07), aba `"Mais"` fica destacada para todos os seus módulos e `Área do Aluno` fica agrupada em `Gestão`.
> - **Plano Mestre de Reformulação UI/UX:** publicado em [`docs/09-PLANO-MESTRE-REFORMULACAO-UI-UX.md`](./09-PLANO-MESTRE-REFORMULACAO-UI-UX.md) (`U0–U10`).

> **Novidades da `v24.0.0` — Ciclo 7 `M4` & `M5` + Auditoria UI/UX + ESLint:**
> - **Barra Ecossistema no Módulo (`ModuleAccordionCard`):** ao expandir qualquer módulo da trilha, aparecem atalhos 1-clique para **Gramática** (pré-filtrada por nível/tema), **Escrita/Pré-A1** (prioritário em A1 para `ja/zh/ar/he/ru`), **Podcast**, **Vídeo Interativo**, **Tutor IA** e **Trilha Pro**.
> - **Conteúdo Complementar Expandido (`M5`):** `85` vídeos interativos (`5`/idioma), cenários **Tutor IA V9** completos nos **17 idiomas** (`+50` em `tr/he/nb/da/pt`) e nova 5ª trilha especializada **`survival` (Sobrevivência & Viagem Essencial, A1–A2)** com `4` unidades/idioma (`476` unidades especializadas totais sem colisões).
> - **UI/UX, Dark Mode & Acessibilidade:** Dark Mode completo no cabeçalho/seletor/gaveta mobile (`MobileBottomNav`, agora com `role="dialog"` + tecla `Escape`), `LEVEL_COLORS`/selo `Revisão Espiral`/botão `Revisar Checagem` (`ModuleAccordionCard`), abas das Trilhas Pro (`SpecializedTracksHub`), `aria-current="page"` + `focus-visible` (`SidebarNavItems`), e `role="progressbar"` semântico na meta diária (`LearningPathHeader`) e na barra da lição (`LessonHeaderBar`).

> **Novidades da `v23.0.0` — Auth/JWT Single-Flight, Legal Multiplataforma, Ciclo 6 F10/F11 & Ciclo 7 M0–M3 (17 idiomas):**
> - **Reconexão de Nuvem & Auth/JWT:** `cloud-auth-reconnect-banner` orienta o usuário quando a sessão Supabase expira ou está em modo local fallback, com trava *single-flight* no refresh e `prefetch` de TTS seguro sem flood de `401`.
> - **Documentos Legais em todas as plataformas:** Política de Privacidade (12 seções: LGPD, Google Limited Use, retenção incl. áudio 60 dias, subprocessadores, direitos Art. 18) e Termos de Serviço (12 seções: limites de certificação, IA/voz, cotas, propriedade intelectual, B2B, exclusão e foro brasileiro) acessíveis em 1 clique via `LegalDocumentModal` (offline-first, focus trap, Escape, Dark Mode WCAG AA e impressão/PDF) no Gateway inicial, Login, Sidebar, menu Mobile `"Mais"`, Configurações e Central LGPD — em Web, PWA, Windows Electron, Android Capacitor e iOS Safari PWA.
> - **Nivelamento com pulo opcional (F10):** ao concluir o teste de nivelamento (`PlacementTestModal`, agora com focus trap, Escape, retorno de foco e Dark Mode WCAG AA), o app semeia `masteryByConcept` (`0.75` abaixo do nível recomendado, `0.62` nos níveis testados com ≥ `65%`) e exibe caixa de confirmação opcional (desmarcada por padrão) para pular unidades de níveis anteriores sem XP retroativo (`placementSkippedTopicIds`).
> - **Certificados com 3 critérios claros (F10):** `CertificatesView` exibe pílulas objetivas para (1) conclusão de todas as unidades do nível na ordem planejada, (2) domínio médio `masteryByConcept ≥ 70%` e (3) aprovação real no checkpoint final do nível (`!legacyInferred && passed === true`).
> - **Checkpoints acessíveis (F11) & M0–M3 nos 17 idiomas:** foco preso no modal, tecla Escape, `aria-live="polite"` no progresso/score, Dark Mode WCAG AA em `TrailCheckpointModal`/`CheckpointQuizView` e **`textProfilePending === 0`** nos 17 idiomas (`2.546` unidades coesas, `17.740` palavras únicas).

> **Novidades da `v22.2.1` — Hardening final:**
> - **Segurança:** JWT/RBAC sem cache stale, `ADMIN_EMAILS`, `app_metadata.role`, Tutor Bearer, Google OAuth `state` + replay + revogação `res.ok`, webhook + rate + validação, rotas protegidas, PITR/OAuth `dryRun`, paginação + keyring, telemetria sanitizada, web/PWA/Electron/mobile. Detalhes: `docs/02` + Changelog. Sem novos escopos Google; conformidade externa pendente.
> - **Offline/demo:** cache local + Web Speech + fallback pedagógico + `cloudConfigured=false` + no session + mobile/PWA/Electron; novos checks administrativos remotos exigem sessão válida.

> **Novidades da `v22.2.0` — Simulados E2 + Onda final de autoria:**
> - **Perfil de texto completo:** `textProfile.pendingExams === 0` — **100/100** simulados nos **17 idiomas** atendem o perfil `TEXT_PROFILE` por CEFR; **nenhuma passagem `aboveMax`**; selo **"Conteúdo em expansão"** só aparece quando há conteúdo abaixo do perfil; baseline `~58k` palavras faltantes reduzida a `0`.
> - **Conteúdo autoral:** passagens reais em idioma-alvo; expansões coerentes; critério anti-simulação preservado; `0` vazamentos de PT em B2/C1 (`4.312` campos verificados).
> - **Gate:** `npm run exams:audit -- --strict` falha quando `pendingExams > 0` ou `aboveMax`; build **sem chunks > 500 kB**; **0 avisos Rollup**.


Este manual descreve **em profundidade e passo a passo** todas as telas, fluxos, algoritmos, permissões RBAC, modos offline e recursos de acessibilidade do **FluentBridge Academy (`v19.0.0`)** — abrangendo **17 idiomas** (`2.550` unidades base + `408` unidades em Trilhas Especializadas), **Ciclos 1–4 (`100%` concluídos)** e as entregas do **Ciclo 5 (`v19.0.0` · Fases 19–22 `#95–#114`: Sala ao Vivo 3.0, Tutor IA 4.0, Experiência Nativa 2.0 e Governança Enterprise; Fase 18 `#90–#94` Prof Finance e `#115 P3` mantidos em aberto)**, além de **Ícone Oficial Multiplataforma (`v18.0.0`)** e **Sala ao Vivo 2.5/3.0**.

---

## Sumário

1. [Primeiros Passos, Autenticação, Google OAuth, Recuperação de Senha & Portal Escolar](#1-primeiros-passos-autenticação-google-oauth-recuperação-de-senha--portal-escolar)
2. [Guia Completo do Aluno](#2-guia-completo-do-aluno)
3. [Guia Completo do Professor](#3-guia-completo-do-professor)
4. [Guia Completo do Coordenador Escolar (`isSchoolAdmin`)](#4-guia-completo-do-coordenador-escolar-isschooladmin)
5. [Guia Completo do Administrador Mestre (`isMasterAdmin`)](#5-guia-completo-do-administrador-mestre-ismasteradmin)
6. [Acessibilidade, Offline-First & Instalação Multiplataforma](#6-acessibilidade-offline-first--instalação-multiplataforma)

---

## 1. Primeiros Passos, Autenticação, Google OAuth, Recuperação de Senha & Portal Escolar

### 1.1 Gateway Multiplataforma (`AppDownloadGateway.tsx`)
Na primeira visita pela Web (ou a qualquer momento em **Configurações → Baixar App**), o usuário visualiza o Gateway Dark Sober (`#090D16`) com seletor de idioma da interface (`PT / EN / ES`) e acesso direto às plataformas:
- **Windows Desktop (`.exe`):** download do instalador NSIS 64-bit (`FluentBridge-Setup-19.0.0.exe`), com **System Tray**, **Jump List**, alertas nativos `fb:notify`, acesso direto ao microfone sem bloqueios de navegador e auto-atualizador (`appUpdater.ts`).
- **Android Mobile (`.apk`):** download do APK assinado (`FluentBridge-v19.0.0.apk`, Android 8.0+) com **App Links** (`assetlinks.json`, `/aula-fixa`), widget nativo de Streak & Próxima Aula (`FluentBridgeWidgetProvider.java`), sync em segundo plano a cada 6h via WorkManager (`FluentBridgeSyncWorker.java`), notificações locais e OAuth via Chrome Custom Tabs.
- **iPhone / iPad (iOS Safari PWA — `$0/ano`):** guia visual em 3 toques (*Safari → Compartilhar → Adicionar à Tela de Início*).
- **Validar Certificado (acesso público sem login):** botão **"Validar Certificado"** (`gateway-verify-cert-btn`) na barra inferior do Gateway abre diretamente o portal público `/verificar` (`PublicCertificateVerifyPage.tsx`) para qualquer empregador, escola ou visitante conferir códigos `FB-...` ou hashes SHA-256 sem precisar de conta.
- **Continuar na Versão Web:** abre a tela de login/cadastro, com caixa **"Ir direto para o login web nas próximas visitas"**.

### 1.2 Portal Escolar Institucional (`?escola=<slug>`)
Quando uma escola parceira compartilha o link `https://fluentbridge.pages.dev/?escola=<slug>` (ou QR Code gerado no painel):
1. `detectSchoolFromUrl()` identifica o tenant correspondente na lista `schools`.
2. A tela de login (`AuthScreen.tsx`) aplica **White-Label imediato**: nome da escola, cor primária (`primaryColor`), logotipo (`logoUrl`) e **favicon dinâmico** na aba do navegador.
3. Novos cadastros iniciados nesse portal são automaticamente pré-vinculados ao `schoolId` da unidade.

### 1.3 Login com Google, E-mail/Senha & Vinculação Automática Sem Perda de Progresso
Na aba **Entrar** de `AuthScreen.tsx`:
- **Entrar com Google:**
  - **Web:** redireciona para o fluxo OAuth do Supabase Auth e retorna autenticado para a sessão da plataforma.
  - **Android (Capacitor):** abre o Google OAuth em **Chrome Custom Tabs** (`@capacitor/browser`) e retorna ao aplicativo via deep link `com.fluentbridge.app://auth-callback` (`@capacitor/app`).
- **Vinculação Automática Sem Perda de Progresso:**
  - Se o usuário já possuía uma conta criada com e-mail/senha (ou progresso local sincronizado) com o **mesmo e-mail** da conta Google, o motor de sessão (`useAuthSession.ts` + `mergePlatformStates`) **vincula automaticamente o provedor `'google'` ao perfil existente** (`authProviders: ['password', 'google']`), preservando **100% do XP, unidades concluídas, deck SM-2/FSRS, submissões e certificados**.
- **Definição de Senha após Login Google (`AccountSecurityCard.tsx`):**
  - Quem entrou inicialmente apenas com Google (`hasPasswordAuth: false`) pode acessar **Área do Aluno → Segurança** (ou **Perfil Docente** no Estúdio do Professor) e definir uma senha de acesso (mínimo 6 caracteres). A partir desse momento, a conta passa a aceitar **tanto Google quanto E-mail e Senha** (`updateSupabaseUserPassword` + hash local `fbh1:`).
- **SSO Corporativo & Integração LMS LTI 1.3 (`ssoEnterpriseEngine.ts`, `ltiEngine.ts`):**
  - Escolas e redes parceiras podem habilitar login federado via **Google Workspace**, **Microsoft Entra ID** ou **OIDC** diretamente no `AuthScreen.tsx`.
  - Docentes e alunos em **Canvas**, **Moodle** ou **Google Classroom** também podem lançar unidades e simulados via **LTI 1.3** (`/api/lti/launch`) com retorno automático de notas (`/api/lti/grade-passback`).
- **E-mail e Senha:**
  - Valida na nuvem Supabase; caso o dispositivo esteja sem internet ou a credencial exista apenas localmente, faz fallback contra o hash local com salt (`fbh1:` em `storage.ts`) exibindo aviso de que **Tutor IA, Vozes Neurais, Tradutor e Corretor IA exigem sessão na nuvem**. Quando a sessão Supabase expira ou não está conectada, um banner discreto no topo (`cloud-auth-reconnect-banner`) oferece **"Reconectar com Google"** ou **"Entrar novamente"** sem perder o progresso local. Contas suspensas pelo Admin exibem imediatamente a justificativa (`blockedReason`).
- **Validar Certificado (Público) na Tela de Login:**
  - Abaixo do botão de download no painel esquerdo do `AuthScreen.tsx`, o botão **"Validar Certificado (Público)"** (`auth-verify-cert-btn`) permite que qualquer pessoa sem conta acesse `/verificar` em 1 clique.

### 1.4 Recuperação de Senha ("Esqueci minha senha")
1. Na aba **Entrar** de `AuthScreen.tsx`, clique em **"Esqueci minha senha"**.
2. Informe o e-mail cadastrado (funciona tanto para contas de e-mail/senha quanto para contas criadas via Google que queiram definir senha) e confirme o envio (`requestPasswordReset` em `supabaseAuth.ts`).
3. O Supabase envia um link seguro para o e-mail do usuário com redirecionamento `?recovery=1` (em Electron `file://` e Android nativo, `resolvePasswordResetRedirectUrl()` aponta automaticamente para a URL pública web configurada em `PUBLIC_WEB_APP_URL`, evitando links quebrados).
4. Ao abrir o link, a plataforma garante a sessão de recuperação (`ensureRecoverySessionFromUrl()` suporta `?code=`, `?token_hash=...&type=recovery` e `#access_token=...&refresh_token=...`), detecta o evento `PASSWORD_RECOVERY` e abre o modal **`PasswordRecoveryModal.tsx`** (`Definir nova senha`), exigindo confirmação da nova senha (mín. 6 caracteres).
5. Em caso de link expirado (`otp_expired`) ou limite de e-mail (`rate limit`), mensagens claras em português orientam o próximo passo; ao concluir ou fechar a modal, os parâmetros de recuperação são limpos da URL (`clearPasswordRecoveryUrlParams()`).

### 1.5 Criação de Conta (Aluno vs. Professor vs. Admin Mestre)
Na aba **Criar Conta**:
- **Sou Aluno(a):** preenche nome, e-mail, senha (mín. 6 caracteres) e escolhe o vínculo inicial:
  1. **Turma:** código da turma (ex.: `TURMA-A1`, `TURMA-B1`, `VIP-2026`).
  2. **Aluno VIP:** código de convite do professor (`PROF-SILAS` etc.) para correção individual.
  3. **Sem vínculo (Autônomo):** libera todas as `2.550` unidades, Tutor IA, SM-2/FSRS, Jornal 2.0, Simulados e Imersão; envios de *Speaking/Writing* que dependem de correção humana ficam aguardando vínculo posterior via `TeacherLinkModal.tsx`.
- **Sou Professor(a):** exige **Código de Autorização Docente** (configurável pelo Admin Mestre nas configurações da escola).
- **Admin Mestre:** o e-mail `silaswf@gmail.com` recebe automaticamente privilégios globais de Administrador Mestre.

### 1.6 Onboarding Interativo de 60 Segundos (`Onboarding60sModal.tsx`)
No primeiro acesso do aluno (ou quando reaberto pela Área do Aluno), um fluxo guiado em **3 etapas rápidas** configura a trilha em menos de 1 minuto:
1. **Objetivo Principal (`learningGoal`):** *Viagens* (`travel`), *Carreira* (`career`), *Certificação* (`exam`), *Morar fora* (`abroad`) ou *Cultura & Lazer* (`culture`).
2. **Nível CEFR Autoavaliado (`recommendedLevel`):** de `A1 · Iniciante` a `C1 · Proficiente`.
3. **Meta Diária & Idioma Ativo (`dailyGoalMinutes` + `activeLanguage`):** escolha do ritmo diário em minutos e de qualquer um dos **17 idiomas** da plataforma, marcando `onboarding60sCompleted: true`.

---

## 2. Guia Completo do Aluno

### 2.1 Navegação Global (`Sidebar.tsx` + `SidebarNavItems.tsx`)
- **Desktop:** barra lateral retrátil (`lg:w-72` / `lg:w-20`) exibindo identidade white-label da escola, seletor rápido dos 17 idiomas, avatar, ofensiva (`Streak`), `Total XP`, badge de sincronização offline (`OfflineSyncBadge`) e **3 grupos semânticos** de navegação:
  - *Aprender & Praticar:* `Trilha de Aulas (150)`, `Conversação IA`, `Revisão & Vocab`, `Simulados Oficiais`.
  - *Imersão & Comunidade:* `Comunidade & Ligas`, `Aulas ao Vivo`, `Imersão (Áudio & Vídeo)`, `Guias & Gramática`.
  - *Minha Conta & Conquistas:* `Área do Aluno`, `Certificados`.
- **Mobile (`< 1024px`):** barra superior compacta (com seletor de idioma, globo de sotaque, streak, XP, alternador de tema e configurações) + **barra inferior fixa (`MobileBottomNav.tsx`)** com acesso em 1 toque a `Trilha`, `Tutor IA`, `Revisão`, `Simulados` e gaveta `Mais`.

### 2.2 Área do Aluno (`StudentAreaView.tsx`)
Centraliza o acompanhamento e a personalização do estudante em **3 abas**:
1. **Meu Progresso 360° (`Progress360Dashboard.tsx`):**
   - **Horas Líquidas de Estudo:** cálculo consolidado a partir de unidades concluídas, minutos diários e XP acumulado.
   - **Evolução CEFR por Idioma:** barra e indicador de progresso (`A1 → C1`) no idioma ativo e visão multi-idioma.
   - **Retenção SM-2 / FSRS:** percentual de retenção calculado sobre cards dominados (`mastered`), médios (`medium`) e fracos (`weak`), indicando o algoritmo ativo (`SM2` ou `FSRS`).
   - **Velocidade, Pronúncia & Curva de 90 Dias (`PronunciationTrajectoryChart.tsx`):** média de **WPM (palavras por minuto)**, pontuação fonética registrada em `pronunciationHistory` e gráfico SVG longitudinal de `90` dias (`Trajetória de Pronúncia (90 dias)`) — acessível diretamente em **Área do Aluno → aba "Meu Progresso 360°"**.
   - **Histórico de Simulados:** contagem e evolução das tentativas em `examAttempts`.
   - **Atalhos Rápidos:** botões diretos para iniciar uma **Micro-lição Express de 3 min** e refazer o **Onboarding de 60s**.
2. **Meu Perfil & Personalização:**
   - Edição do nome de exibição, cor do avatar, meta diária (`5` a `180` minutos/dia), idioma da interface (`PT / EN / ES`), tema (**Claro**, **Escuro**, **Automático**), **Modo Alto Contraste WCAG AAA (`highContrastMode`)**, **Escala de Fonte** (`fontScale`) e gerenciamento de vínculo com professor/turma.
3. **Conta, Segurança & Privacidade LGPD v2 (`AccountSecurityCard.tsx` + `PrivacyLgpdModal.tsx`):**
   - Exibe os provedores vinculados (`Google` e/ou `E-mail/Senha`) e permite **definir senha** (para quem entrou via Google) ou **atualizar a senha** atual.
   - Para exercer portabilidade LGPD v2 (Art. 18): abra **Configurações** (ícone de engrenagem no cabeçalho/barra lateral) → clique em **Privacidade & LGPD** → escolha **"Exportar Meus Dados (JSON)"** (JSON simples), **"Exportar JSON Assinado (LGPD v2)"** (pacote completo com hash SHA-256 exibido na tela e trilha de auditoria) ou **"Gerar Relatório PDF (Art. 18)"** (resumo imprimível/PDF).

### 2.3 Trilha de Aulas (`LearningPath.tsx`), Grafo Pré-Requisito CEFR & Micro-lições 3 min
- **17 Idiomas × 150 Unidades = `2.550` Unidades Base:** Inglês (`en`), Espanhol (`es`), Francês (`fr`), Italiano (`it`), Alemão (`de`), Russo (`ru`), Japonês (`ja`), Chinês Mandarim (`zh`), Árabe (`ar` RTL), Holandês (`nl`), Africâner (`af`), Sueco (`sv`), Turco (`tr`), Hebraico (`he` RTL), Norueguês Bokmål (`nb`), Dinamarquês (`da`) e **Português PLE (`pt`)** para falantes de inglês.
- **Layout Mobile-First Enxuto (Lições Primeiro · `LearningPath.tsx`, `LearningPathHeader.tsx`, `TrailQuickActionsBar.tsx`, `LearningPathFilters.tsx`):**
  - **Hero Compacto & Meta Diária Inline:** o banner superior reúne saudação, botão principal `Continuar lição`, pílula compacta de meta diária (`10m / 15m / 20m` + proteções), `Nivelamento CAT`, `Objetivo`, `Retrospectiva` e `Medalhas` sem cartões aninhados altos.
  - **Barra Rápida Enxuta (`TrailQuickActionsBar.tsx`):** mantém **`Revisão Express 5 min`**, **`Trilhas Pro`** e o botão recolhível **`Foco`** para filtrar por `Todos | Viagem | Negócios | Exames | Carreira` sob demanda.
  - **Módulos & Unidades Logo Abaixo dos Filtros (`LearningPathFilters.tsx`):** busca instantânea via Web Worker (`searchIndex.worker.ts`) e filtros CEFR (`Todos`, `A1–C1`) levam o aluno diretamente às unidades sem precisar rolar blocos secundários.
  - **Seção "Planejamento, Avisos & Recomendações" Abaixo dos Módulos:** reúne o card compacto **`Continuar de onde parei`**, o **Grafo Adaptativo** + **`Micro-lição 3 min`**, e os painéis recolhíveis **`Plano Semanal Adaptativo`** (`Ver semana`) e **`Mural de Avisos da Escola`** (`Abrir` / `Publicar / Abrir`).
- **Grafo Pré-Requisito Adaptativo (`knowledgeGraphEngine.ts`):**
  - Mapeia dependências conceituais (`conceptKey` e `prerequisiteConcepts`) entre as unidades de `A1` a `C1`.
  - Calcula `getUnitPrerequisiteStatus()` e `getAdaptiveNextRecommendation()`: recomenda a próxima unidade ideal considerando pré-requisitos cumpridos e habilidades com menor pontuação (`skillScores`), evitando saltos sem base.
- **Micro-lições Express de 3 Minutos (`MicroLessonModal.tsx` + `microLessonEngine.ts`):**
  - Gera automaticamente **4 desafios rápidos** a partir dos erros reais do aluno no `mistakeBank`, leituras recentes do Jornal (`newsArticlesReadIds`) e cards fracos do deck (`vocab`).
  - Oferece áudio nativo, explicação imediata a cada resposta e recompensa de **`+25 XP`** ao concluir.
- **Módulos, Checkpoints & Offline (`ModuleAccordionCard.tsx` + `TrailCheckpointModal.tsx`):**
  - Módulos desdobráveis com botão **`Baixar 3 próximas`** (`offlineUnitPack.ts`), **Pré-carregamento Preditivo** em background e **Checkpoints de consolidação** ao fim de cada bloco.
- **Ciclo 6 — Ordem Planejada, Vocabulário com Dono Único & Gate Suave (`v19.1.0`):**
  - A trilha agora é ordenada por `planCurriculum` (`curriculumPlanner.ts`): inglês usa um syllabus curado (30 IDs por nível) e os demais idiomas um rank derivado determinístico, sem depender da ordem de `import`. Cada nível mantém **6 módulos de 5 unidades** e cada unidade ganha um `canDoPt` ("Ao final, você consegue…").
  - O `vocab_intro` mostra apenas as palavras **donas** (primeira unidade que as introduz), limitadas ao teto do nível (**A1/A2 6 · B1 7 · B2 8 · C1 9**). Repetições e excedentes continuam na unidade e no SRS como prática, marcados como `isRecycled` — nenhum card é apagado.
  - Unidade com pré-requisito explícito pendente exibe o selo **"Recomendado após X"**; ao clicar, o aluno vê um `ConfirmDialog` explicando a recomendação e pode escolher **"Praticar mesmo assim"**. Unidades já concluídas nunca são bloqueadas e o scaffold linear não vira bloqueio.
- **Ciclo 6 — Scoring por Evidência & Checkpoints Reais (`v20.0.0` · F3–F4):**
  - **Progresso = evidência (F3):** não há mais `+7` fixo. `scoreLesson(stats, level)` calcula `accuracy`, `hintsUsed`, tempo, `failedStepIds`, `conceptDeltas`; `skillDelta` clamp −2…+5; `masteryByConcept` 0..1 é fonte de verdade; `lessonAttemptLog` cap 200; idempotente por `lessonId`. `MistakeEntry.errorTag`. `curriculumSchemaVersion=1`, migração `v0`, merge não-destrutivo. Certificado exige 30/30 + domínio médio `≥0.7`.
  - **Speaking real:** `correct` só com similaridade ≥ `SPEAKING_PASS` (A1 0,5 · A2 0,55 · B1 0,6 · B2 0,7 · C1 0,75); STT sem confiança não pontua; sem XP por áudio vazio; modo acessível permite digitar a frase com o mesmo limiar.
  - **Checkpoints cumulativos (F4):** cada módulo termina em **checkpoint de quiz real** (`kind:'quiz'`); `checkpointEngine` gera **≥10/12 itens** cobrindo todas as unidades do módulo; uma questão por tela, sem pular; score calculado; itens errados com explicação; **Refazer** reembaralha; sem `score=100` sem responder; `CHECKPOINT_PASS` 70/70/75/80/80; `checkpointResults` + `completedCheckpoints`; XP bônus só se `passed`, idempotente por `checkpointId`; `checkpointGateMode soft|strict`.

### 2.4 Todos os 16 Tipos de Exercícios (`LessonPlayer.tsx` + `LessonStepRenderer.tsx`)
Cada unidade conduz o aluno por etapas modulares dentre **16 formatos distintos**:
1. **`vocab_intro` (`VocabIntroStep`):** apresentação do vocabulário-chave com IPA, tradução, frase contextual e áudio duplo (`Normal` + `0.75x`). Ao concluir, desbloqueia as palavras no deck SM-2/FSRS.
2. **`script_phonics` (`ScriptPhonicsStepView`):** introdução guiada a sistemas de escrita não-latinos (Cirílico, Kana/Kanji, Hanzi, Árabe, Hebraico) com áudio e reconhecimento.
3. **`tip` (`TipStepView`):** explicação em português com foco em armadilhas reais, fórmulas `[+] / [-] / [?]` e exemplos clicáveis.
4. **`listening` (`ListeningStepView`):** compreensão auditiva com controle de **Ruído Ambiente** em 3 intensidades (*Suave*, *Real*, *Desafio* via `ambientNoiseEngine.ts`) e alternativas balanceadas (`optionBalancer.ts`).
5. **`reading` (`ReadingStepView`):** textos em formatos reais (`chat`, `menu`, `email`, `boarding_pass`, `article`) com **glossário clicável inline** para salvar palavras no deck.
6. **`speaking` (`SpeakingStepView` + `ShadowingPanel` + `PitchOscilloscope`):**
   - Gravação via microfone (`32 kbps` no IndexedDB) + transcrição Whisper (`/api/stt`).
   - **Alinhamento IPA Fonema-a-Fonema (`IpaPhonemeHighlight.tsx` + `ipaAlignmentEngine.ts`):** exibe cada palavra com sua transcrição IPA e chips coloridos (`match` verde, `near` âmbar, `miss` vermelho) indicando acertos, aproximações e dicas articulatórias.
   - **Shadowing Cronometrado (`TimedShadowingLadder.tsx`):** escada progressiva em **3 estágios (`0.85x Aquecimento` → `1.0x Ritmo Nativo` → `1.15x Fluência Rápida`)** com timer integrado.
   - **Espectrograma Fonêmico Leve (`PhonemicSpectrogramCard.tsx`):** comparação visual de duração silábica e curva de entonação (nativo vs. aluno) + análise prosódica (WPM).
7. **`writing_builder` (`WritingBuilderStepView`):** montagem estruturada de frases clicando em blocos de palavras.
8. **`writing_free` (`WritingFreeStepView`):** redação livre avaliada pelo motor híbrido `analyzeWritingHybrid` (Gemini na nuvem + diff local offline) com opção de envio ao professor.
9. **`matching` (`MatchingStepView`):** associação de pares idioma-alvo ↔ português com áudio ao tocar.
10. **`fill_blank` (`FillBlankStepView`):** preenchimento de lacunas contextuais.
11. **`dictation` (`DictationStepView`):** ditado auditivo com comparação normalizada e tolerância inteligente.
12. **`minimal_pairs` (`Phase8StepsView`):** contraste fonético entre palavras parecidas (ex.: *live* × *leave*).
13. **`story` (`Phase8StepsView`):** mini-diálogo multi-voz com tradução ocultável e pergunta de interpretação.
14. **`picture_choice` (`PictureChoiceStepView`):** associação visual em grade 2×2 usando os **605 conceitos visuais** armazenados no R2.
15. **`word_bank` (`WordBankStepView`):** construção de sentenças em nível A2–B1 com banco de palavras clicáveis.
16. **`spot_error` (`SpotErrorStepView`):** identificação e correção de erro gramatical em sentenças B1–C1.

**Escritas Especiais (RTL / Kana / Niqqud):**
- **Árabe (`ar`) e Hebraico (`he`):** renderização **RTL** automática (`dir="rtl"`). Em Hebraico, toggle **Niqqud ON/OFF** (`hebrewNiqqud.ts`) alterna entre texto vocalizado e leitura sem diacríticos.
- **Japonês (`ja`):** toggle **100% Kana** (`japaneseKana.ts`) converte Kanji para leitura em Kana sob demanda.

**Mecânicas Transversais:** calibração adaptativa **IRT/CAT (`irtDifficultyEngine.ts`)** com badge na lição, 5 corações com **Modo Sem Pressão** opcional e atalhos `1–4`, `Space`, `R`, `Enter`, `Esc`.

### 2.5 Trilhas Especializadas (`SpecializedTracksHub.tsx`)
- **408 unidades inéditas (`24` por idioma × `17` idiomas):** 4 domínios práticos (*Viagens & Imigração*, *Negócios & Carreira*, *Exames & Acadêmico*, *Cultura & Vida Diária*) com `6` unidades cada, 100% nativas e sem colisão com a trilha principal.

### 2.6 Tutor IA de Conversação (`AITutor.tsx`)
- **850 Cenários + Debates Multi-Locutor (`50`/idioma + `MULTI_SPEAKER_DEBATE_SCENARIOS` nos 17 idiomas):**
  - Na aba **Conversação IA**, role até o bloco **"Debate Multi-Locutor (2+ Personas)"** (`ScenarioPicker.tsx` + `multiAccentDialogues.ts`) e clique em **"Iniciar Debate Multi-Locutor"** para praticar simulações com 2 ou mais personas simultâneas (ex.: entrevista em painel ou mesa-redonda) nos **17 idiomas**, além dos `50` cenários individuais A1–C1 com **Roleplay Ramificado** e checklist de missões (`TutorMissionsBar.tsx`).
- **Modo Chat com Streaming SSE (`/api/gemini-tutor?stream=1`) & Memória Episódica 7/30/90d (`TutorMemoryDrawer.tsx`):**
  - Resposta progressiva em tempo real, correção gramatical inline, tradução sob demanda e salvamento de expressões no deck.
  - **Como usar a Memória Episódica:** dentro de qualquer conversa ativa no Tutor IA, clique no botão **"Memória Episódica"** no topo do chat para abrir o painel **`Memória Episódica & Pedagógica da IA`** (`buildEpisodicMemoryProfile` em `tutorMemory.ts`), filtrando erros recorrentes e vocabulário fraco nas janelas de **`7`**, **`30`** ou **`90` dias** (a IA também injeta esse histórico automaticamente no prompt para retomar seus pontos fracos).
- **Chamada Full-Duplex com Barge-In `< 150ms` (`VoiceCallOverlay.tsx` + `voiceBargeIn.ts` + `voiceVadEngine.ts`):** detecção automática de voz (VAD) que interrompe a fala do tutor em menos de `150ms` assim que o aluno começa a falar, com TTS progressivo por frase.
- **Sessão Real-Time `/api/voice-session` (`realtimeVoiceSession.ts`):** estabelece sessão de baixa latência (`webrtc` com fallback automático para HTTP/TTS) e registra telemetria de **RTT por turno** (`lastRttMs`, `avgRttMs`).

### 2.7 Revisão Espaçada SM-2/FSRS & Caderno de Colocações (`VocabReview.tsx`)
- **Algoritmos `SM-2` e `FSRS` (`srsEngine.ts` + `fsrsEngine.ts`):** seletor direto no cabeçalho (`VocabReviewHeader.tsx`) com retenção alvo FSRS configurável (`85%`, `90%`, `95%`).
- **5 Abas Integradas:**
  1. `FlashcardsTab`: revisão clássica frente/verso com áudio neural e **Comparador de Sotaques (`AccentComparatorBar.tsx`)**.
  2. `ClozeReviewTab`: exercício de lacuna contextual sobre a frase de exemplo.
  3. `CollocationsTab` (`collocationsEngine.ts`): **Caderno de Colocações & Phrasal Verbs** agrupando expressões idiomáticas capturadas no Jornal, Graded Readers e Trilhas Especializadas.
  4. `VocabCatalogTab`: catálogo pesquisável via Web Worker com **virtualização real O(1) (`VirtualList.tsx`)** para listas extensas (`> 1.000` cards).
  5. `MistakeBankTab` / `MistakeNotebookView`: prática focada nos erros registrados até zerar a pendência.
- **Modo Hands-Free (`HandsFreeAudioModal.tsx`):** reprodução contínua em loop para treinar sem olhar para a tela.

### 2.8 Simulados Oficiais v2, Writing Coach & Exame Oral Encadeado (`MockExamHub.tsx`)
- **100+ Simulados Oficiais (`24+` formatos × `4` simulações):** IELTS, TOEFL iBT, CELPIP, Duolingo English Test (DET `10–160`), DELE, DELF/DALF, CILS, Goethe, ТРКИ, JLPT, HSK, ALPT, CNaVT, TISUS, Swedex, TÖMER, YAEL, Norskprøve, PD3 e CELPE-Bras.
- **Modo Prova Real:** cronômetro regressivo, limite de reproduções no Listening, painel de evolução (`ExamEvolutionPanel.tsx`) e exportação CSV.
- **Writing Coach IA (`ExamWritingSection.tsx` + `writingCoachEngine.ts`):** rubrica analítica com feedback de gramática, coesão, registro e sugestão de reescrita nível C1.
- **Exame Oral Encadeado & Proctoring Auditável (`ChainedOralExamModal.tsx` + `chainedOralExamEngine.ts`):**
  - Acesse **Simulados Oficiais → Exame Oral Encadeado** (Partes 1–3). Cada pergunta reage dinamicamente à resposta anterior, exibindo o selo **`Microfone Verificado`** / **`Proctoring SHA-256`** no cabeçalho.
  - Ao enviar cada turno de resposta, o sistema calcula análise prosódica (WPM), gera **hashes SHA-256 individuais por turno (`buildOralProctoringAudit`)** e exibe a **rubrica CEFR estruturada** (`Fluency`, `Lexical Resource`, `Grammar`, `Pronunciation`) com fingerprint auditável vinculável ao certificado em `/verificar?cert=...`.

### 2.9 Jornal FluentBridge 2.0 (`NewsHub.tsx`)
- Atualização diária automática às `06:00 UTC` via Cron R2 (`0 6 * * *`) nos **17 idiomas**.
- **5 Categorias Temáticas (`newsCategories.js`):** *Atualidades*, *Política*, *Esportes*, *Curiosidades*, *Cultura & Pop*.
- **Arquivo Histórico de 14 Dias:** seletor de datas (`GET /api/news?lang=xx&list=1` e `&date=YYYY-MM-DD`).
- **3 Níveis CEFR (`A1–A2`, `B1–B2`, `C1`):** mesma reportagem adaptada ao nível do aluno.
- **Barra Guiada de 4 Etapas:** `1. Ler` (áudio dual + texto 100% idioma-alvo) → `2. Glossário` (8–10 termos + *Vocabulary Match*) → `3. Quiz` (6–8 questões balanceadas) → `4. Dictation Gap-Fill` (`NewsDictationGapFill.tsx` sobre trechos reais do artigo).

### 2.10 Imersão: Podcasts, Vídeos, YouTube Study Lab & Diálogos Multi-Sotaque
- **Podcasts (`PodcastImmersionView.tsx`):** episódios multi-personagem com áudio neural contínuo, legendas estilo **Karaokê** (clique em qualquer palavra para salvar no SM-2) e checkpoints.
- **Vídeos Interativos (`InteractiveVideoView.tsx`):** clipes + descoberta dinâmica no R2 (`/api/media/list`) com streaming **HTTP `206 Partial Content` (`Range`)**, controle de velocidade e legendas Karaokê.
- **YouTube Study Lab (`YouTubeStudyLab.tsx` + `youtubeStudy.ts`):** análise via `POST /api/youtube-study` (ou parser manual `.SRT`/`.VTT`, com fallback offline após `12s`) gerando **Legendas Interativas**, **Gramática & Uso Real** e **Quiz de Fixação**.
- **Diálogos Multi-Sotaque (`MultiAccentDialogueLab.tsx` + `multiAccentDialogues.ts`):** cenas interativas nos **17 idiomas** contrapondo **dois sotaques nativos distintos na mesma conversa** (ex.: `en-GB` × `en-US`, `es-ES` × `es-MX`, `pt-BR` × `pt-PT`), com reprodução individual por fala ou sequencial e tradução ocultável.

### 2.11 Guias Gramaticais, Interferência L1→L2 & Registro Pragmático
- **Guias Gramaticais (`TipsLibrary.tsx`):** `3.200+` entradas pesquisáveis com **virtualização real O(1) (`VirtualList.tsx`)** e áudio.
- **Registro Pragmático (`PragmaticRegisterPanel.tsx` + `pragmaticRegisterEngine.ts`):** contraste guiado entre **Formal**, **Neutro** e **Coloquial/Regional** para situações reais, acompanhado de nota sociolinguística e áudio nativo.
- **Grammar Drill Lab & Interferência L1→L2 (`GrammarDrillLab.tsx` + `L1InterferencePanel.tsx` + `l1InterferenceEngine.ts`):** além dos drills de transformação, oferece filtros dedicados para **Falsos Cognatos**, **Armadilhas de Preposição** e **Interferência Sintática** (`PT → idioma-alvo`), registrando erros automaticamente no `mistakeBank`.
- **Graded Readers (`GradedReadersView.tsx`) & Script/Stroke Trainer (`ScriptStrokeTrainer.tsx`):** leitura graduada contínua e treino de traços para Hiragana, Katakana, Kanji, Hanzi, Cirílico, Árabe, Hebraico (incl. *Sofit*) e caracteres especiais turcos/nórdicos.

### 2.12 Tradutor Bidirecional (`CourseTranslatorView.tsx`)
- Tradução instantânea via `POST /api/translate` entre Português e qualquer um dos 17 idiomas, com troca de direção, áudio neural nos sotaques disponíveis (`AccentComparatorBar`) e salvamento direto no deck SM-2/FSRS.

### 2.13 Comunidade 3.0 (`CommunityHub.tsx`)
- **Ligas Semanais por Idioma (`CommunityLeaderboardTable.tsx`):** ranking semanal isolado por idioma.
- **Fórum & Moderação Assistida por IA (`CommunityPostCard.tsx` + `aiModerationEngine.ts` + `/api/moderate`):** criação de tópicos com triagem semântica pré-publicação por IA + filtro anti-spam (`moderateCommunityText`), reações (`👏🔥💡🎯`), áudio nos trechos e correção entre pares com *diff* visual (`+10 XP`).
- **Clube de Leitura do Jornal, Gincana Entre Turmas & Liga Nacional Interescolas (`CommunityClubCards.tsx` + `NationalLeagueCard.tsx` + `nationalLeagueEngine.ts`):** debates semanais vinculados à reportagem destaque do Jornal, desafios cooperativos entre turmas da mesma escola e participação **opt-in** na **Liga Nacional Interescolas**.

### 2.14 Aulas ao Vivo 3.0 (`LiveClassroomView.tsx`) & Certificados PDF Verificáveis (`CertificatesView.tsx`)
- **Hub Centralizado da Sala Fixa (`fixed-classroom-hub`) & Materialização Automática (`14` dias):**
  - Alunos VIP e membros de turmas com agenda recorrente cadastrada visualizam no topo da tela **Aulas ao Vivo** a contagem regressiva dinâmica (`"AO VIVO AGORA"`, `"Começa em X min"`, `"Hoje às HH:mm"`) e o botão de 1 clique **"Entrar na Sala Fixa"** (Jitsi, Google Meet ou Microsoft Teams).
  - Professores, coordenadores e Admin Mestre visualizam ainda o botão **"Materializar 14 dias"** no topo do Hub: ao clicar, `materializeUpcomingSessions` gera automaticamente no calendário todas as ocorrências dos próximos `14` dias a partir da agenda recorrente, sem duplicar aulas já reagendadas ou excluídas.
- **Agenda Bidirecional (Google Calendar & Outlook), Lembretes `T-15m` & WhatsApp:**
  - Cada card de aula agendada oferece exportação **`.ics`**, **Google Calendar** (com sincronização bidirecional `PATCH/DELETE/webhook` no Worker `/api/google-meet/*` ao reagendar ou excluir), botão **"Outlook"** (`buildOutlookCalendarUrl`) e botão **"WhatsApp"** (`buildWhatsAppReminderUrl`, abrindo mensagem pronta com data, horário e link da sala).
  - O motor `liveReminderEngine.ts` dispara ainda alertas automáticos **`15` minutos antes** da aula (`T-15m`) quando o Web Push VAPID ou notificação nativa está ativo.
- **Lousa Interativa, Presença Automática & Ata → Micro-Lição:**
  - Ao clicar em **"Entrar na Sala"** em qualquer sessão, abre-se o painel integrado com a **Lousa Interativa & Correções Rápidas** (`LiveWhiteboardPanel.tsx`): desenhe/anote no canvas e clique no botão de anexar anotações à ata pós-aula.
  - No painel de chamada (`LiveAttendancePanel.tsx`), clique em **"Sugerir Presença"** (`suggestAttendanceFromDuration`) para preencher automaticamente `present` / `late` / `absent` conforme o tempo real de permanência na sala.
  - No painel de transcrição e ata pós-aula (`LiveTranscriptPanel.tsx`), após gerar a ata, clique em **"Converter Ata em Micro-Lição / Tarefa"** (`buildMicroLessonFromLiveNotes`) para transformar vocabulário e erros da aula em uma micro-lição pronta para o aluno.
- **Reagendamento & Exclusão RBAC:** botões de reagendar (badge **`"Reagendada"`** com data anterior e motivo) e excluir (com `ConfirmDialog` e tombstone CRDT) respeitando `canManageLiveSession`.
- **Certificados PDF + Validação Pública (`/verificar?cert=...`, `PublicCertificateVerifyPage.tsx`, `certificateVerification.ts`, `qrCodeSvg.ts`):** emitidos automaticamente por nível CEFR (`A1–C1`), exibindo **QR Code SVG**, **hash SHA-256 verificável** (`/api/certificates/*`), carga horária, identidade visual white-label da escola e **assinatura digital do coordenador**. Qualquer empregador ou instituição sem acesso ao app pode validar a autenticidade diretamente pelo botão **"Validar Certificado"** na **tela inicial (Gateway)**, na **tela de Login (`Validar Certificado (Público)`)** ou acessando `/verificar?cert=...` (além do botão **"Validar Certificado"** no topo da aba **Certificados** quando logado). Também inclui **Relatório Pedagógico PDF (`pedagogicalReportPdf.ts`)**.

---

## 3. Guia Completo do Professor

O acesso ao **Estúdio do Professor (`TeacherStudio.tsx`)** é regido por **RBAC estrito** (`isTeacherOnly = !isMaster && !isCoordinator`):

### 3.1 Permissões RBAC Estritas do Professor (`SchoolSettingsTab.tsx`)
Um professor regular (`role: 'teacher'`, sem `isSchoolAdmin` nem `isMasterAdmin`) tem acesso **exclusivamente** ao seu **Perfil Docente**:
- **O que o professor PODE editar:** seu nome público de exibição (`teacherDisplayName`), preferências de **voz neural** (`us` / `uk` / idioma) e **sua própria senha** (`AccountSecurityCard`).
- **O que é BLOQUEADO para o professor regular:** ele **não** visualiza nem altera nome da escola, assinatura do diploma, chave Gemini global ou da escola, credenciais Supabase, backup/restauração JSON do tenant ou reset da plataforma (essas configurações pertencem exclusivamente ao Coordenador Escolar e ao Admin Mestre).

### 3.2 Fila de Correções: **Abertas** vs **Corrigidas** (`SubmissionsGradingTab.tsx`)
- **Abas de Status:** alternância clara entre **`Abertas`** (`pending`) e **`Corrigidas`** (`reviewed`).
- **Filtros Combinados:** por tipo (`Todos`, `Writing`, `Speaking`), idioma (`17` idiomas), turma e busca por nome do aluno.
- **Áudio Cross-Device:** reproduz diretamente no navegador/PC a gravação de Speaking feita pelo aluno no celular (`resolveSubmissionAudioUrl` / IndexedDB).
- **Rubrica & Selos:** preenchimento de rubrica analítica de pronúncia (`pronunciationRubric`), texto corrigido (`correctedDraft`), feedback escrito e concessão de **Selos** (*"Ótima estrutura!"*, *"Pronúncia nítida!"*, etc.) + XP.

### 3.3 Turmas / Alunos, VIPs, Mapa de Calor CEFR & Boletim 1:1
- **Aba Turmas / Alunos (`ClassesManagementTab.tsx` + `VipStudentsPanel.tsx` + `ClassAnalyticsTab.tsx`):** criação de turmas com código de convite, listagem de alunos da escola/turma, analytics de engajamento e acompanhamento de alunos VIP.
- **Mapa de Calor CEFR (`ClassCefrHeatmapTab.tsx` + `cefrHeatmapEngine.ts`):** matriz visual de competências (`Listening`, `Reading`, `Speaking`, `Writing`) por aluno e nível CEFR da turma, destacando gargalos coletivos.
- **Boletim Individual 1:1 (`StudentIndividualReportModal.tsx` + `studentReportEngine.ts`):** relatório completo por aluno (progresso, retenção, médias de simulados, frequência) com exportação **PDF** e **CSV**.

### 3.4 Provas Customizadas, Criador de Tópicos & Aulas ao Vivo
- **Provas Customizadas (`AssessmentsBuilderTab.tsx` + `StudentAssessmentModal.tsx`):** criação de quizzes/provas com 4 alternativas, prazo de entrega e correção automática com atribuição de XP.
- **Criador de Tópicos (`TopicCreatorTab.tsx`):** publicação de unidades extras personalizadas na trilha da turma.
- **Aulas ao Vivo 2.5 (`LiveClassroomView.tsx` + `LiveSessionSchedulerForm.tsx` + `StudentScheduleModal.tsx` + `recurringScheduleEngine.ts` + `useTeacherHandlers.ts` + `LiveTranscriptPanel.tsx` + `LiveAttendancePanel.tsx`):**
  - Agendador simplificado em **2 passos** com data dinâmica padrão e **autopreenchimento inteligente** do link da sala fixa quando o aluno VIP ou turma já possui sala permanente configurada.
  - **Agenda Semanal Recorrente & Sala Fixa Permanente (`StudentScheduleModal.tsx`):** professores, coordenadores e Admin Mestre (respeitando RBAC `canManageStudentSchedule` / `canManageClassSchedule`) podem cadastrar dias da semana (`mon..sun`), horário (`HH:mm`), duração, idioma e link permanente (**Jitsi** determinístico `https://meet.jit.si/FluentBridge-...`, **Google Meet** recorrente ou **Microsoft Teams**).
  - **Reagendamento & Exclusão com RBAC (`canManageLiveSession`):** alteração de data/horário com registro de motivo (`ConfirmDialog`, badge `"Reagendada"` com data anterior), exclusão segura com tombstone `deletedLiveSessionIds` e convergência CRDT-safe por `rescheduledAt`.
  - Suporte a **Jitsi**, **Microsoft Teams** e **Google Meet 1-clique** (`/api/google-meet/create-event`, com Modo A Zero-Setup e Modo B OAuth 2.0 **persistente por usuário**: uma vez conectada a conta Google, a sessão permanece salva e renovada automaticamente em nuvem até o docente clicar em **Desconectar**).
  - **Conexão Google Calendar por conta (`v19.0.5`):** qualquer **professor** ou **coordenador** cadastrado conecta a própria conta Google, com o vínculo guardado pelo `user.id` do Supabase (funciona igual em Windows, Web e Android e sobrevive à limpeza de cache). O selo **"Google Conectado"** só aparece quando o servidor confirma a conexão; se houver apenas token efêmero (1h), a tela mostra **"Conexão temporária (~1h) — toque para salvar"** com botão de reconexão. No Android, o retorno da autorização revalida automaticamente o status (deep link + `intent://` + `browserFinished` + polling).
  - Controle de presença (`LiveAttendancePanel`) e **Transcrição + Ata Pós-Aula** automática com vocabulário novo e erros recorrentes.

---

## 4. Guia Completo do Coordenador Escolar (`isSchoolAdmin`)

O **Coordenador Escolar** (`isSchoolAdmin: true`) possui um painel dedicado (`SchoolCoordinatorPanel.tsx`) **100% isolado ao `schoolId` da sua unidade** (garantido no frontend por `scopePlatformStateForUser` e no backend por RLS multi-tenant):
- **Identidade da Escola & Assinatura Digital no Diploma (`SchoolSettingsTab.tsx`):** edição do nome da escola, cor primária, logotipo (`logoUrl`), favicon dinâmico, URL institucional (`?escola=<slug>`), **nome e cargo do coordenador para assinatura digital nos certificados PDF** (`coordinatorSignatureName`, `coordinatorTitle`).
- **Chave IA Gemini Própria da Escola (`schoolGeminiApiKey`):** o coordenador pode cadastrar uma chave Gemini dedicada da sua escola, que passa a atender **todos os alunos e professores vinculados àquela unidade** sem depender da cota global.
- **Importação CSV & QR Code (`qrCodeSvg.ts`):** importação em lote de alunos via planilha CSV e geração de **QR Code SVG** imprimível apontando diretamente para o portal `?escola=<slug>`.
- **Remanejamento em Lote & Histórico (`bulkReassignStudentsInSchool`):** seleção múltipla de alunos para transferir de turma ou professor dentro da mesma escola, mantendo trilha de auditoria (`allocationHistory`).
- **Mural de Avisos (`SchoolNoticeBoard.tsx`):** publicação e fixação de comunicados visíveis apenas para alunos e docentes da escola.
- **Boletim Mensal & Heatmap (`classReportEngine.ts`):** geração de relatório mensal consolidado por turma/escola (PDF e CSV) com alerta de **risco de evasão (`> 7` dias inativos)**, além de acesso ao Heatmap CEFR e Boletim 1:1.
- **Enterprise B2B (`SchoolEnterprisePanel.tsx`):** configuração de **SSO Corporativo** (Google Workspace / Entra ID / OIDC), **LTI 1.3** (Canvas / Moodle / Google Classroom) e adesão opt-in à **Liga Nacional Interescolas** (`nationalLeagueEngine.ts`).

---

## 5. Guia Completo do Administrador Mestre (`isMasterAdmin`)

Exclusivo para o e-mail mestre (`silaswf@gmail.com`, `isMasterAdmin: true`) no **`AdminPanel.tsx`**:
- **Criação de Escolas com Coordenador Obrigatório (`SchoolsManagementPanel.tsx`):** provisionamento de novos tenants (`SchoolTenant`) exigindo obrigatoriamente o **e-mail do coordenador responsável (`ownerEmail`)**, código de convite (`ESCOLA-...`), cor primária e ativação/suspensão de escolas, além de filtro global por escola.
- **Gestão Global de Usuários (`AdminUsersTab.tsx`):** busca, filtros (`Todos`, `Alunos`, `Professores`, `Bloqueados`), troca de escola/turma, promoção/rebaixamento de papel, atribuição de `isSchoolAdmin`, **redefinição de senha na nuvem** (**"Enviar e-mail"** via `/auth/v1/recover` ou **"Definir senha"** direta via `/api/admin/users/reset-password` com `SUPABASE_SERVICE_ROLE_KEY` e sincronização local somente após confirmação da nuvem) e bloqueio com justificativa.
- **Códigos Docentes (`AdminSchoolCodesCard.tsx`):** visualização e edição do **Código de Autorização Docente** global.
- **Auditoria do Worker & Web Vitals RUM (`WorkerAuditPanel.tsx` + `AuditAndLatencyPanel.tsx`):**
  - Consulta `/api/admin/quotas` para inspecionar bloqueios de **Rate Limit**, saúde dos **feeds RSS do Jornal**, consumo de armazenamento **R2** por prefixo e status booleano dos secrets (`geminiKey`, `aiBinding`, `supabaseJwtSecret`, `googleMeetOAuth`, etc.).
  - Exibe resumo de **Web Vitals RUM (`LCP`, `CLS`, `INP`, `FCP`, `TTFB` em `p50`/`p75`)** persistidos no R2 via `/api/rum` e rastreados por **`X-Correlation-Id`**.
- **Cotas R2, Billing B2B Opcional, Custos Preditivos, PITR & Segurança SOC2 (`QuotasAndBillingPanel.tsx` + `SecurityCompliancePanel.tsx` + `pitrBackup.js` + `scripts/restore-pitr.mjs`):**
  - **Painel Governança SOC2, RLS, PITR & Segurança (`SecurityCompliancePanel.tsx`):** dentro do **Admin Mestre**, exibe saúde das políticas RLS, status de secrets (`Gemini`, `VAPID`, `PITR`), taxa de bloqueios e trilha RBAC. Para criar um backup criptografado **AES-256-GCM** no R2 sob demanda, clique em **"Gerar Snapshot PITR"**; para validar integridade SHA-256 do último snapshot, clique no botão de verificação ao lado. Para restauração completa em CLI, execute `node scripts/restore-pitr.mjs --list` e `--id <snapshot-id>`.
  - **Observabilidade Preditiva de Custo & Cota por Tenant (30 dias) (`QuotasAndBillingPanel.tsx` + `adminQuotas.js`):** exibe projeção mensal de tokens Gemini, caracteres TTS e armazenamento R2 por `schoolId` com alertas preventivos antes de estourar limites.
  - Inclui ainda diagnóstico interativo de voz para os **17 idiomas**, Health-Check Sintético ao vivo, logs de telemetria (`/api/telemetry`), limpeza de áudios com mais de **60 dias** (`runAudioRetentionCleanup`) e automação opcional de assentos B2B estritamente **desativada por padrão (`billingEnabled: false`)**.
- **Nuvem Supabase, LGPD v2 & Backup JSON (`SchoolSettingsTab.tsx` + `PrivacyLgpdModal.tsx` + `lgpdExportEngine.ts`):** configuração global de Supabase/Gemini, sincronização manual (`pushStateToCloud` / `pullStateFromCloud`), exportação e importação completa de snapshot JSON, restauração controlada e **exportação granular LGPD v2 em JSON assinado e PDF (`lgpdExportEngine.ts`)**.

---

## 6. Acessibilidade, Offline-First & Instalação Multiplataforma

### 6.1 Acessibilidade (`tokens.css`, `accessibility.ts`, `KeyboardShortcutsModal.tsx`)
- **3 Modos Visuais Tokenizados (`src/styles/tokens.css`):**
  - **Claro (`:root`):** paleta de alto conforto visual.
  - **Escuro (`html.dark`):** contraste WCAG AA validado automaticamente pelo `@axe-core/playwright`.
  - **Alto Contraste WCAG AAA (`html.high-contrast`):** razão de contraste `>= 7:1` (`#000000` / `#FFFFFF` / `#FDE047`), bordas nítidas de `2px` e anel de foco de `3px` em `:focus-visible`.
- **Escala de Fonte & Redução de Movimento:** ajuste de tamanho tipográfico (`fontScale`) e respeito a animações reduzidas.
- **Gate Contínuo WCAG 2.2 AA/AAA (`e2e/wcag-contrast.spec.ts`):** validação automatizada de contraste, *Focus Not Obscured* e *Target Size Minimum `24×24px`* em Light, Dark e Alto Contraste AAA.
- **Atalhos de Teclado (`?`):** pressionar `?` em qualquer tela (fora de campos de texto) abre o `KeyboardShortcutsModal` com os atalhos universais (`Space`, `1–4`, `R`, `Enter`, `Esc`, `?`), além de navegação por teclado (`useKeyboardNavigation.ts`) e suporte a leitores de tela (`role="dialog"`, `aria-modal`, `aria-live`).

### 6.2 Offline-First, CRDT Sync, Web Push VAPID & Background Fetch (`crdtSyncEngine.ts`, `OfflineSyncBadge.tsx`, `OfflineConflictModal.tsx`)
- **Persistência Local & Último Idioma Ativo:** estado em `localStorage` (`fluentbridge_state_v1`), chave dedicada `fluentbridge_last_lang_v1` (`src/utils/storage.ts`) + `activeLanguageUpdatedAt` em `UserProfile` garantindo restauração exata do idioma ativo da última sessão, áudios gravados e cache TTS com **compressão Gzip/Opus** (`Cache LRU 150 MB`) em `IndexedDB` (`audioDb.ts`), além de pacotes offline de unidades (`offlineUnitPack.ts`) e pré-carregamento preditivo.
- **Service Worker Background Fetch & Web Push VAPID (`public/sw.js` + `offlineUnitPack.ts` + `pushNotifications.ts` + `SettingsModal.tsx`):**
  - Permite baixar pacotes CEFR completos em Wi-Fi (*Configurações → Sincronização Offline em Wi-Fi*).
  - **Como ativar Web Push VAPID:** abra **Configurações** → role até **"Notificações Web Push (VAPID)"** → ative o toggle (aceite a permissão do navegador) → clique em **"Testar Push"** para confirmar a entrega imediata via Cloudflare Worker (`cloudflare-worker/routes/push.js`). Você receberá alertas mesmo com a aba fechada quando aulas forem reagendadas, tarefas publicadas ou `15` minutos antes da aula.
- **CRDT Sync Engine & Fila Offline (`crdtSyncEngine.ts` + `offlineOutbox.ts` + `useCloudSyncController.ts`):** convergência determinística multi-dispositivo via **Vector Clock + LWW-Element-Set**, com guard `isAutomatedBrowserSession()` impedindo push acidental de sessões automatizadas.
- **Resolução Visual de Conflitos (`OfflineConflictModal.tsx`):** caso dois dispositivos editem o mesmo progresso offline antes da sincronização, a plataforma exibe uma tela visual comparando as alterações para o usuário escolher ou mesclar com segurança sem perder XP nem histórico.

### 6.3 Instalação Multiplataforma & Recursos Nativos (`v19.0.0`)
- **Web / PWA:** acesse `https://fluentbridge.pages.dev` (ou `?escola=<slug>`) e instale pelo ícone da barra de endereços do Chrome/Edge. Links diretos `/aula-fixa` e `/verificar?cert=...` abrem diretamente a visão correspondente após login/validação.
- **iPhone / iPad (iOS Safari PWA — `$0/ano`):** abra no **Safari** → toque em **Compartilhar** → **Adicionar à Tela de Início**.
- **Windows Desktop (`.exe`):** execute `FluentBridge-Setup-19.0.0.exe` (atalho no Menu Iniciar e Área de Trabalho, auto-atualizador e ícone oficial).
  - **System Tray & Jump List:** clique com o botão direito no ícone do FluentBridge na bandeja do relógio do Windows (System Tray) ou na barra de tarefas (Jump List) para acessar atalhos rápidos (*Continuar Lição*, *Entrar na Sala Fixa*, *Iniciar Pomodoro 25m*) e receber notificações nativas do Windows 10/11 via `fb:notify`.
- **Android Mobile (`.apk`):** instale `FluentBridge-v19.0.0.apk` (Android 8.0+, permissões de microfone, notificações nativas e ícone adaptativo `#116DFF`).
  - **App Links (`/aula-fixa` & `/verificar?cert=...`):** tocar em links `https://fluentbridge.pages.dev/aula-fixa` no WhatsApp ou e-mail abre diretamente a Sala Fixa dentro do app Android.
  - **Widget Nativo na Tela Inicial:** pressione e segure um espaço vazio na tela inicial do Android → **Widgets** → procure **FluentBridge** e arraste para a tela para acompanhar sua ofensiva (Streak) e entrar na próxima aula fixa em 1 toque.
  - **Sincronização em Segundo Plano (WorkManager):** o `FluentBridgeSyncWorker` sincroniza progresso e outbox automaticamente a cada `6` horas quando houver rede, mesmo com o aplicativo fechado.
