/**
 * @file src/data/legalDocuments.ts
 * @description Fonte única da verdade (PT-BR) dos Termos de Serviço e da Política de Privacidade do FluentBridge Academy para todas as plataformas (Web, PWA, Windows Electron, Android Capacitor e iOS Safari PWA).
 * @exports LEGAL_DOCS_VERSION, LEGAL_WEB_URLS, LegalDocumentType, LegalTableRow, LegalSection, LegalDocument, PRIVACY_POLICY_DOC, TERMS_OF_SERVICE_DOC, getLegalDocument, resolveExternalLegalUrl
 */

export const LEGAL_DOCS_VERSION = '2026-12-13';

export const LEGAL_WEB_URLS = {
  privacy: 'https://fluentbridge.pages.dev/privacidade.html',
  terms: 'https://fluentbridge.pages.dev/termos.html',
} as const;

export type LegalDocumentType = 'privacy' | 'terms';

export interface LegalTableRow {
  category: string;
  retention: string;
  notes: string;
}

export interface LegalSection {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: [string, string, string];
    rows: LegalTableRow[];
  };
  callout?: string;
}

export interface LegalDocument {
  type: LegalDocumentType;
  title: string;
  shortTitle: string;
  subtitle: string;
  version: string;
  effectiveDate: string;
  contactEmail: string;
  sections: LegalSection[];
}

export const PRIVACY_POLICY_DOC: LegalDocument = {
  type: 'privacy',
  title: 'Política de Privacidade e Proteção de Dados',
  shortTitle: 'Política de Privacidade',
  subtitle:
    'Em conformidade com a LGPD (Lei nº 13.709/2018), Marco Civil da Internet (Lei nº 12.965/2014) e Google API Services User Data Policy (Limited Use).',
  version: LEGAL_DOCS_VERSION,
  effectiveDate: '13 de dezembro de 2026',
  contactEmail: 'privacidade@fluentbridge.edu.br',
  sections: [
    {
      id: 'identificacao',
      number: '1',
      title: 'Controlador, Escopo Multiplataforma e Canal do Encarregado (DPO)',
      paragraphs: [
        'O FluentBridge Academy é uma plataforma educacional de idiomas (17 idiomas, níveis CEFR A1 a C1) operada com compromisso estrito de privacidade, minimização de dados e transparência.',
        'Esta Política aplica-se integralmente a todas as versões e canais oficiais do aplicativo: Web (navegadores), Progressive Web App (PWA), aplicativo desktop Windows (Electron .exe), aplicativo Android (APK Capacitor) e instalação via Safari no iOS/iPadOS.',
      ],
      bullets: [
        'Encarregado de Proteção de Dados (DPO): privacidade@fluentbridge.edu.br',
        'Suporte Geral e Solicitações de Conta: suporte@fluentbridge.edu.br',
        'Prazo de resposta a solicitações LGPD: até 15 (quinze) dias corridos, nos termos do Art. 19 da Lei nº 13.709/2018.',
      ],
    },
    {
      id: 'categorias-dados',
      number: '2',
      title: 'Categorias de Dados Tratados',
      paragraphs: [
        'Coletamos apenas os dados estritamente necessários para autenticação, entrega do currículo personalizado, avaliação pedagógica, sincronização entre dispositivos e segurança operacional.',
      ],
      bullets: [
        'Identificação e autenticação: nome, e-mail, foto/avatar opcional, provedor de login (e-mail/senha com hash seguro no provedor de autenticação ou Google OAuth), papel na plataforma (aluno ou professor) e identificador de escola/turma quando vinculado.',
        'Progresso pedagógico: idioma ativo, dialeto preferido, nível CEFR recomendado, unidades concluídas, checkpoints realizados (`checkpointResults`), domínio por conceito (`masteryByConcept`), histórico de tentativas (`lessonAttemptLog`), XP, ofensiva (streak), metas semanais, certificados emitidos e vocabulário revisado via SRS/FSRS.',
        'Caderno de erros pedagógicos (`mistakeBank`): apenas recortes curtos mínimos relacionados ao erro linguístico (prompt, resposta do aluno, resposta esperada, explicação e tag de erro). O caderno não armazena conversas completas, senhas, tokens ou dados pessoais sensíveis.',
        'Áudio de Speaking e Pronúncia: gravações realizadas voluntariamente pelo aluno durante exercícios de fala e simulados, processadas para transcrição e avaliação de pronúncia, além de feedback escrito e notas do professor quando houver vínculo.',
        'Dados escolares B2B: nome da instituição, turmas, tarefas atribuídas, envios, avaliações customizadas, frequência em aulas ao vivo e configurações institucionais (white-label, SSO ou LTI 1.3).',
        'Telemetria técnica sanitizada: rota, tipo de erro, versão do app e identificador de correlação — sem senhas, tokens JWT, chaves de API, e-mail ou conteúdo pessoal.',
        'Armazenamento local e offline: estado de estudo em cache (`localStorage`), fila de sincronização offline (`offlineOutbox`) e pacotes/áudios temporários em IndexedDB para continuidade de estudo sem internet.',
      ],
    },
    {
      id: 'bases-legais',
      number: '3',
      title: 'Finalidades e Bases Legais (LGPD Art. 7º)',
      paragraphs: [
        'Cada tratamento de dados pessoais no FluentBridge Academy possui uma base legal específica definida pela Lei Geral de Proteção de Dados:',
      ],
      bullets: [
        'Execução de contrato ou procedimento preliminar (Art. 7º, V): criação de conta, autenticação automática, salvamento de progresso, emissão de certificados com código/QR/SHA-256 e disponibilização dos cursos.',
        'Legítimo interesse pedagógico e de segurança (Art. 7º, IX): recomendação adaptativa de revisões, prevenção a fraudes, limitação de requisições (rate limiting), monitoramento de estabilidade e proteção contra abuso.',
        'Consentimento explícito (Art. 7º, I): integrações opcionais como Google Calendar, notificações Push/lembretes diários e compartilhamento de áudio/envios com professor vinculado.',
        'Cumprimento de obrigação legal ou regulatória (Art. 7º, II): guarda mínima exigida pelo Marco Civil da Internet e atendimento a requisições de autoridades competentes.',
      ],
    },
    {
      id: 'google-limited-use',
      number: '4',
      title: 'Google API Services User Data Policy — Limited Use',
      paragraphs: [
        'O uso e a transferência pelo FluentBridge Academy de informações recebidas das APIs do Google para qualquer outro aplicativo respeitam integralmente a Google API Services User Data Policy (https://developers.google.com/terms/api-services-user-data-policy), bem como a Google Workspace API User Data Policy (https://developers.google.com/workspace/workspace-api-developer-policy), incluindo os requisitos de Uso Limitado (Limited Use).',
      ],
      bullets: [
        'Escopos mínimos solicitados: `openid`, `email` e `profile` (exclusivamente para login seguro e criação automática do perfil). Quando ativada pelo usuário, a integração opcional com Google Calendar solicita apenas o escopo mínimo https://www.googleapis.com/auth/calendar.events.',
        'Não vendemos, não alugamos e não compartilhamos dados provenientes do Google com corretores de dados, anunciantes ou redes de publicidade.',
        'Não utilizamos dados obtidos por meio das APIs do Google para treinar modelos gerais de inteligência artificial de terceiros ou construir perfis comportamentais de marketing.',
        'O acesso humano aos dados de usuário do Google é proibido, exceto mediante consentimento explícito, por necessidade de segurança/investigação de abuso ou para cumprimento legal.',
      ],
      callout:
        'A revogação do acesso Google pode ser feita a qualquer momento em myaccount.google.com/permissions, sem prejuízo à exportação dos seus dados na Central LGPD.',
    },
    {
      id: 'ia-subprocessadores',
      number: '5',
      title: 'Inteligência Artificial, Voz e Subprocessadores',
      paragraphs: [
        'Para viabilizar sincronização em nuvem, proteção de borda, geração de voz (TTS), reconhecimento de fala (STT) e o Tutor de Conversação IA, utilizamos provedores especializados sob padrões modernos de segurança:',
      ],
      bullets: [
        'Supabase (Auth e PostgreSQL): autenticação automática (e-mail/senha e Google OAuth), armazenamento relacional e políticas de Row Level Security (RLS) isolando dados entre usuários e escolas.',
        'Cloudflare (Pages, Workers e R2): hospedagem web segura, API proxy autenticada com validação JWT, rate limiting por minuto, cotas diárias de uso e armazenamento de objetos/backups.',
        'Google Gemini API, Cloudflare Workers AI e serviços de TTS/STT: processamento sob demanda de respostas do Tutor IA, correção assistida de redação e síntese/transcrição de voz. Os prompts enviados não incluem senhas, tokens ou dados financeiros, e os dados pedagógicos não são usados pelo FluentBridge para treinar modelos públicos.',
        'Quando os serviços externos de IA estão indisponíveis ou sem conexão, o app adota fallback honesto local (drill determinístico offline e síntese de voz do dispositivo), sem simular respostas de IA.',
      ],
    },
    {
      id: 'multi-tenant-b2b',
      number: '6',
      title: 'Contas Institucionais (B2B Multi-Tenant)',
      paragraphs: [
        'Quando o aluno se vincula a uma escola ou professor utilizando um código de convite institucional, a escola ou o professor atua como Controlador dos dados pedagógicos daquela turma, cabendo ao FluentBridge Academy a função de Operador técnico.',
      ],
      bullets: [
        'O isolamento lógico é aplicado em todas as tabelas por `schoolId` e reforçado por políticas RLS no banco de dados.',
        'Professores acessam apenas o progresso, envios e atividades dos alunos vinculados às suas turmas/escolas, nunca os dados privados de outras instituições.',
        'Alunos independentes (sem vínculo escolar) mantêm seu progresso visível exclusivamente à própria conta.',
      ],
    },
    {
      id: 'menores',
      number: '7',
      title: 'Crianças e Adolescentes (LGPD Art. 14)',
      paragraphs: [
        'O tratamento de dados pessoais de crianças e adolescentes é realizado exclusivamente no seu melhor interesse educacional. Para usuários menores de 18 anos, o uso da plataforma deve ocorrer com ciência e consentimento específico de ao menos um dos pais, responsável legal ou instituição de ensino contratante devidamente autorizada.',
        'Responsáveis legais podem solicitar revisão, exportação ou exclusão imediata dos dados de menores pelo e-mail privacidade@fluentbridge.edu.br.',
      ],
    },
    {
      id: 'seguranca',
      number: '8',
      title: 'Segurança da Informação',
      paragraphs: [
        'Adotamos medidas técnicas e administrativas alinhadas às boas práticas de mercado para proteger os dados contra acesso não autorizado, destruição, perda, alteração ou vazamento acidental:',
      ],
      bullets: [
        'Comunicação integralmente criptografada em trânsito via HTTPS/TLS.',
        'Arquitetura Zero Segredos no cliente: chaves de API privadas permanecem exclusivamente nos servidores/Workers protegidos.',
        'Validação obrigatória de token JWT no Cloudflare Worker e políticas RLS no PostgreSQL.',
        'Backups automatizados com criptografia AES-256-GCM (PITR) para recuperação contra falhas.',
        'Notificações Web Push protegidas por chaves VAPID e revogáveis a qualquer momento pelo navegador ou sistema operacional.',
      ],
    },
    {
      id: 'retencao',
      number: '9',
      title: 'Tabela de Retenção e Descarte',
      paragraphs: [
        'Mantemos os dados apenas pelo tempo necessário para cumprir as finalidades educacionais, operacionais e legais informadas nesta Política:',
      ],
      table: {
        headers: ['Categoria de dado', 'Prazo de retenção', 'Observações'],
        rows: [
          {
            category: 'Conta e progresso pedagógico',
            retention: 'Enquanto a conta estiver ativa',
            notes: 'Excluído mediante solicitação na Central LGPD.',
          },
          {
            category: 'Áudios de Speaking / Pronúncia',
            retention: 'Até 60 dias',
            notes: 'Transcrição, rubrica e notas escritas são preservadas no histórico do aluno.',
          },
          {
            category: 'Caderno de erros (`mistakeBank`)',
            retention: 'Enquanto a conta estiver ativa (limite FIFO)',
            notes: 'Apenas snippets pedagógicos curtos sem PII.',
          },
          {
            category: 'Cache local e fila offline',
            retention: 'Até sincronização ou logout/limpeza',
            notes: 'Armazenados apenas no dispositivo do usuário.',
          },
          {
            category: 'Logs técnicos sanitizados',
            retention: 'Até 90 dias (ou prazo legal aplicável)',
            notes: 'Sem tokens, senhas, e-mail ou conteúdo pessoal.',
          },
        ],
      },
    },
    {
      id: 'direitos-titular',
      number: '10',
      title: 'Seus Direitos como Titular (LGPD Art. 18)',
      paragraphs: [
        'Você pode exercer diretamente no aplicativo (Configurações → Privacidade & LGPD) ou pelo canal do DPO todos os direitos previstos na LGPD:',
      ],
      bullets: [
        'Confirmação da existência de tratamento e acesso aos seus dados.',
        'Correção de dados incompletos, inexatos ou desatualizados.',
        'Portabilidade e exportação completa do seu progresso em formato JSON com verificação de integridade SHA-256.',
        'Anonimização, bloqueio ou eliminação de dados desnecessários ou excessivos.',
        'Revogação de consentimento a qualquer momento (incluindo lembretes Push e integrações Google).',
        'Exclusão definitiva da conta e remoção em nuvem/local diretamente pela Central LGPD dentro do aplicativo.',
      ],
    },
    {
      id: 'transferencia-internacional',
      number: '11',
      title: 'Transferência Internacional e Armazenamento Local',
      paragraphs: [
        'Em razão da infraestrutura global de nuvem (Cloudflare, Supabase e Google), determinados dados podem ser processados em servidores localizados fora do Brasil, sempre sob cláusulas contratuais adequadas e padrões de segurança compatíveis com o Art. 33 da LGPD.',
        'O aplicativo utiliza armazenamento local técnico (`localStorage` e IndexedDB) estritamente para manter sua sessão autenticada, preferências de tema/idioma/fonte, cache curricular e operação offline. Não utilizamos cookies de rastreamento publicitário de terceiros.',
      ],
    },
    {
      id: 'atualizacoes',
      number: '12',
      title: 'Alterações nesta Política e Contato',
      paragraphs: [
        'Esta Política pode ser atualizada periodicamente para refletir novos recursos, requisitos legais ou melhorias de segurança. Mudanças relevantes serão sinalizadas no aplicativo com a nova data de vigência.',
        'Dúvidas sobre privacidade, proteção de dados ou exercício de direitos LGPD: privacidade@fluentbridge.edu.br.',
      ],
    },
  ],
};

export const TERMS_OF_SERVICE_DOC: LegalDocument = {
  type: 'terms',
  title: 'Termos de Serviço',
  shortTitle: 'Termos de Serviço',
  subtitle:
    'Regras de uso, segurança, propriedade intelectual, recursos de IA e responsabilidades para o uso do FluentBridge Academy em todas as plataformas.',
  version: LEGAL_DOCS_VERSION,
  effectiveDate: '13 de dezembro de 2026',
  contactEmail: 'suporte@fluentbridge.edu.br',
  sections: [
    {
      id: 'aceitacao',
      number: '1',
      title: 'Aceitação e Abrangência Multiplataforma',
      paragraphs: [
        'Ao criar uma conta, acessar ou utilizar o FluentBridge Academy — seja pela Web, PWA, aplicativo Windows (Electron .exe), aplicativo Android (APK Capacitor) ou iOS/iPadOS via Safari PWA — você declara ter lido, compreendido e concordado com estes Termos de Serviço e com a nossa Política de Privacidade.',
        'Se você utiliza a plataforma em nome de uma escola, empresa ou instituição de ensino, declara possuir poderes para vincular a organização a estes Termos.',
      ],
    },
    {
      id: 'cadastro-auth',
      number: '2',
      title: 'Cadastro, Autenticação Automática e Segurança da Conta',
      paragraphs: [
        'O acesso às funcionalidades sincronizadas e aos recursos de Inteligência Artificial exige conta autenticada. O cadastro via Google Sign-In ou e-mail/senha provisiona automaticamente seu perfil no sistema, sem necessidade de ativação manual por administrador (observando eventual confirmação de e-mail exigida na criação por senha).',
      ],
      bullets: [
        'Modos de participação disponíveis: Aluno Independente, Aluno vinculado a Turma/Escola (via código de convite) e Professor.',
        'Você é responsável por manter a confidencialidade de suas credenciais e notificar imediatamente qualquer acesso suspeito.',
        'É proibido compartilhar contas individuais ou utilizar a conta de terceiros sem autorização.',
      ],
    },
    {
      id: 'servicos-certificados',
      number: '3',
      title: 'Serviços Educacionais e Limites de Certificação',
      paragraphs: [
        'O FluentBridge Academy oferece trilhas estruturadas em 17 idiomas nos níveis CEFR A1 a C1, vocabulário com repetição espaçada (SM-2/FSRS), checkpoints cumulativos, guias de gramática, leitores graduados, podcasts, vídeos interativos, simulados preparatórios e recursos de conversação com IA ou professor real.',
      ],
      bullets: [
        'Os certificados digitais emitidos pela plataforma possuem código único, QR Code e hash SHA-256 para validação pública de conclusão dos requisitos internos do FluentBridge (conclusão das unidades do nível, domínio médio mínimo de 70% e aprovação no checkpoint final).',
        'Os certificados FluentBridge são certificados internos de conclusão de curso livre e NÃO substituem exames ou diplomas oficiais externos de proficiência (como IELTS, TOEFL, Cambridge, CELPIP, DET, DELE, SIELE, DELF/DALF, TCF, CILS, CELI, Goethe, TestDaF, TORFL, JLPT, HSK, ALPT, NT2, Taaltoets, Swedex, TÖMER, YAEL, Norskprøve, PD3 ou CELPE-Bras).',
      ],
    },
    {
      id: 'ia-voz',
      number: '4',
      title: 'Recursos de Inteligência Artificial, TTS e STT',
      paragraphs: [
        'Algumas funcionalidades utilizam modelos de Inteligência Artificial (como o Tutor de Conversação IA e correção assistida de redação) e serviços de síntese/reconhecimento de voz (TTS/STT).',
      ],
      bullets: [
        'As respostas geradas por IA têm finalidade estritamente pedagógica e de apoio ao aprendizado, podendo ocasionalmente conter imprecisões linguísticas ou contextuais.',
        'O aluno deve sempre utilizar julgamento crítico e, em dúvidas acadêmicas ou profissionais de alto impacto, consultar material de referência ou professor qualificado.',
        'Quando os serviços de IA ou rede estiverem indisponíveis, o sistema exibirá aviso explícito e oferecerá exercícios locais determinísticos (drill offline), sem simular respostas de IA.',
      ],
    },
    {
      id: 'cotas-conduta',
      number: '5',
      title: 'Cotas de Uso Justo, Rate Limits e Conduta Aceitável',
      paragraphs: [
        'Para garantir disponibilidade, segurança e sustentabilidade operacional para todos os alunos, os recursos de IA e voz estão sujeitos a limites de taxa por minuto (rate limiting) e cotas diárias de consumo.',
      ],
      bullets: [
        'É proibido tentar contornar autenticação JWT, cotas, rate limits ou controles de acesso.',
        'É proibido realizar automação abusiva, scraping massivo, engenharia reversa maliciosa ou ataques de negação de serviço.',
        'Na Comunidade e em Aulas ao Vivo, é vedado publicar conteúdo ilícito, ofensivo, discriminatório, spam, dados pessoais de terceiros sem consentimento ou material que viole direitos autorais.',
      ],
    },
    {
      id: 'propriedade-intelectual',
      number: '6',
      title: 'Propriedade Intelectual e Conteúdo Autoral',
      paragraphs: [
        'O código-fonte, interface, marca, logotipo, estrutura curricular, exercícios, áudios originais e documentação do FluentBridge Academy são protegidos pelas leis brasileiras e tratados internacionais de propriedade intelectual.',
      ],
      bullets: [
        'Concedemos a você uma licença pessoal, não exclusiva, intransferível e revogável para utilizar o aplicativo para fins educacionais e de estudo.',
        'Professores e escolas mantêm a titularidade sobre materiais autorais criados em suas turmas (como tópicos e avaliações customizadas), concedendo licença técnica limitada apenas para armazenamento e exibição aos alunos autorizados.',
      ],
    },
    {
      id: 'contas-b2b',
      number: '7',
      title: 'Contas Institucionais (B2B), SSO e LTI 1.3',
      paragraphs: [
        'Escolas e instituições parceiras que utilizam recursos multi-tenant, personalização visual (white-label), login corporativo (SSO) ou integração com LMS (LTI 1.3) são responsáveis pela gestão adequada dos convites, permissões de seus professores e cumprimento da LGPD perante seus alunos e responsáveis.',
      ],
    },
    {
      id: 'integracoes-terceiros',
      number: '8',
      title: 'Integrações e Links de Terceiros',
      paragraphs: [
        'O aplicativo pode interagir com serviços externos como Google OAuth, Google Calendar, YouTube (Study Lab) e ferramentas de videoconferência (Jitsi Meet, Google Meet, Microsoft Teams). O uso desses serviços também está sujeito aos respectivos termos e políticas de privacidade de cada provedor.',
      ],
    },
    {
      id: 'planos-disponibilidade',
      number: '9',
      title: 'Planos, Gratuidade, Atualizações e Modo Offline',
      paragraphs: [
        'Funcionalidades atualmente gratuitas (`billingEnabled: false`) podem coexistir com eventuais planos institucionais ou avançados futuros. Caso venham a existir cobranças aplicáveis a novos recursos, os preços, condições e formas de cancelamento serão informados de maneira prévia, clara e transparente.',
        'O modo offline é oferecido em regime de melhor esforço (best-effort) e depende da capacidade de armazenamento do navegador ou dispositivo. Funcionalidades que dependem de IA ou sincronização exigem conexão ativa.',
      ],
    },
    {
      id: 'suspensao-encerramento',
      number: '10',
      title: 'Suspensão, Encerramento e Exclusão Voluntária',
      paragraphs: [
        'Você pode encerrar sua conta e excluir definitivamente seus dados a qualquer momento dentro do aplicativo em Configurações → Privacidade & LGPD.',
        'O FluentBridge Academy reserva-se o direito de suspender ou encerrar contas que violem gravemente estes Termos, comprometam a segurança da plataforma ou abusem de recursos compartilhados, assegurando notificação quando aplicável.',
      ],
    },
    {
      id: 'limitacao-responsabilidade',
      number: '11',
      title: 'Isenções e Limitação de Responsabilidade',
      paragraphs: [
        'O FluentBridge Academy envida esforços contínuos para manter a plataforma disponível, segura e atualizada, mas não garante operação ininterrupta ou isenta de erros de rede, provedores de nuvem ou serviços de terceiros.',
        'Na máxima extensão permitida pela legislação brasileira — e sem excluir direitos inderrogáveis previstos no Código de Defesa do Consumidor (Lei nº 8.078/1990) e no Marco Civil da Internet —, não nos responsabilizamos por perdas indiretas decorrentes de indisponibilidade externa, uso indevido de credenciais ou decisões tomadas exclusivamente com base em saídas de IA.',
      ],
    },
    {
      id: 'lei-foro',
      number: '12',
      title: 'Lei Aplicável, Foro e Contato',
      paragraphs: [
        'Estes Termos são regidos pelas leis da República Federativa do Brasil. Fica eleito o foro do domicílio do usuário para relações de consumo ou, nos demais casos, o foro da comarca competente nos termos da legislação brasileira.',
        'Dúvidas ou notificações formais: suporte@fluentbridge.edu.br.',
      ],
    },
  ],
};

export function getLegalDocument(type: LegalDocumentType): LegalDocument {
  return type === 'privacy' ? PRIVACY_POLICY_DOC : TERMS_OF_SERVICE_DOC;
}

/**
 * Resolve o link externo seguro para abrir a versão HTML standalone sem gerar
 * caminhos quebrados como `file:///C:/privacidade.html` no Electron ou Capacitor.
 */
export function resolveExternalLegalUrl(type: LegalDocumentType): string {
  const filename = type === 'privacy' ? './privacidade.html' : './termos.html';
  if (typeof window === 'undefined') return LEGAL_WEB_URLS[type];
  const protocol = window.location?.protocol ?? '';
  if (protocol === 'http:' || protocol === 'https:') {
    return filename;
  }
  return LEGAL_WEB_URLS[type];
}
