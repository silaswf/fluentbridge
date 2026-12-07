/**
 * @file src/data/gradedReaders/readersGroup1.ts
 * @description Leitores Graduados do Grupo 1 (en, es, fr, it, de, pt) com 5 capítulos CEFR (A1–C1) por idioma, glossário com IPA e questões de compreensão.
 * @exports GRADED_READERS_GROUP_1, ReaderComprehensionQuestion, GradedChapterWithQuestions, GradedReaderBookWithQuestions
 */
import type { CEFRLevel, LanguageCode } from '../../types/learning';
import type { GradedChapter, GradedReaderBook } from '../gradedReaders';

export interface ReaderComprehensionQuestion {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface GradedChapterWithQuestions extends GradedChapter {
  questions: ReaderComprehensionQuestion[];
}

export interface GradedReaderBookWithQuestions extends Omit<GradedReaderBook, 'chapters'> {
  chapters: GradedChapterWithQuestions[];
}

interface RawChapterInput {
  level: CEFRLevel;
  titleTarget: string;
  titlePt: string;
  sentences: Array<[string, string]>;
  glossary: Array<[string, string, string]>;
  questions: ReaderComprehensionQuestion[];
}

function buildBook(
  lang: LanguageCode,
  seriesTitle: string,
  subtitlePt: string,
  chapters: RawChapterInput[],
): GradedReaderBookWithQuestions {
  return {
    id: `reader-${lang}`,
    languageCode: lang,
    seriesTitle,
    subtitlePt,
    chapters: chapters.map((ch, idx) => ({
      id: `reader-${lang}-ch${idx + 1}`,
      chapterNumber: idx + 1,
      level: ch.level,
      titleTarget: ch.titleTarget,
      titlePt: ch.titlePt,
      sentences: ch.sentences.map(([target, pt]) => ({ target, pt })),
      glossary: ch.glossary.map(([word, translation, ipa]) => ({
        word,
        translation,
        ipa,
      })),
      questions: ch.questions,
    })),
  };
}

export const GRADED_READERS_GROUP_1: GradedReaderBookWithQuestions[] = [
  // =========================================================================
  // 1. ENGLISH (en) — The Remote Architect
  // =========================================================================
  buildBook(
    'en',
    'The Remote Architect',
    'De Recife a Toronto: 5 capítulos progressivos (A1–C1)',
    [
      {
        level: 'A1',
        titleTarget: 'Arrival at Pearson Airport',
        titlePt: 'Chegada ao Aeroporto Pearson',
        sentences: [
          [
            'Lucas lands in Toronto on a crisp autumn morning.',
            'Lucas aterrissa em Toronto em uma manhã fresca de outono.',
          ],
          [
            'He grabs his blue suitcase and checks his boarding pass.',
            'Ele pega sua mala azul e confere seu cartão de embarque.',
          ],
          [
            'The airport is very big, but the signs are clear.',
            'O aeroporto é muito grande, mas as placas são claras.',
          ],
          [
            'At a small cafe, he orders a hot coffee and a warm croissant.',
            'Em um pequeno café, ele pede um café quente e um croissant morninho.',
          ],
          [
            'Then he buys a train ticket to the city center.',
            'Depois ele compra uma passagem de trem para o centro da cidade.',
          ],
          [
            'Lucas smiles and sends a quick message to his sister.',
            'Lucas sorri e envia uma mensagem rápida para sua irmã.',
          ],
        ],
        glossary: [
          ['crisp', 'fresco / nítido', '/krɪsp/'],
          ['suitcase', 'mala de viagem', '/ˈsuːtkeɪs/'],
          ['boarding pass', 'cartão de embarque', '/ˈbɔːrdɪŋ pæs/'],
          ['signs', 'placas / sinalizações', '/saɪnz/'],
          ['ticket', 'passagem / bilhete', '/ˈtɪkɪt/'],
        ],
        questions: [
          {
            prompt: 'O que Lucas pede no pequeno café do aeroporto?',
            options: [
              'Um chá gelado e um sanduíche',
              'Um suco de laranja e uma maçã',
              'Apenas uma garrafa de água',
              'Um café quente e um croissant morninho',
            ],
            correctIndex: 3,
            explanation: 'O texto afirma explicitamente que ele pede "a hot coffee and a warm croissant".',
          },
          {
            prompt: 'Como Lucas provavelmente se sente ao chegar a Toronto?',
            options: [
              'Confiante e animado, pois consegue se orientar e sorri ao avisar a irmã',
              'Perdido e com medo de não encontrar o trem',
              'Irritado com o tamanho do aeroporto',
              'Cansado demais para comprar comida',
            ],
            correctIndex: 0,
            explanation: 'As placas claras, o café tranquilo e o sorriso ao mandar mensagem indicam confiança e ânimo.',
          },
          {
            prompt: 'Na frase "on a crisp autumn morning", o adjetivo "crisp" significa:',
            options: [
              'abafada e úmida',
              'chuvosa e escura',
              'fresca e agradável',
              'barulhenta e agitada',
            ],
            correctIndex: 2,
            explanation: '"Crisp" descreve uma manhã de outono com ar fresco e seco.',
          },
        ],
      },
      {
        level: 'A2',
        titleTarget: 'The First Apartment Tour',
        titlePt: 'Visita ao Primeiro Apartamento',
        sentences: [
          [
            'The next day, Mrs. Chen shows Lucas a bright studio near the subway.',
            'No dia seguinte, a Sra. Chen mostra a Lucas um estúdio claro perto do metrô.',
          ],
          [
            'Large windows face a quiet street lined with red maple trees.',
            'Janelas grandes dão para uma rua tranquila arborizada com bordos vermelhos.',
          ],
          [
            'She explains that water and heating are included in the monthly rent.',
            'Ela explica que água e aquecimento estão incluídos no aluguel mensal.',
          ],
          [
            'That detail helps Lucas save money during his first winter in Canada.',
            'Esse detalhe ajuda Lucas a economizar dinheiro durante seu primeiro inverno no Canadá.',
          ],
          [
            'The kitchen is compact, yet it has a modern stove and plenty of shelves.',
            'A cozinha é compacta, mas tem um fogão moderno e bastante prateleiras.',
          ],
          [
            'Lucas checks the internet speed on his phone because he works remotely.',
            'Lucas verifica a velocidade da internet no celular porque trabalha remotamente.',
          ],
          [
            'Satisfied with the space, he signs the lease at the wooden table.',
            'Satisfeito com o espaço, ele assina o contrato de aluguel na mesa de madeira.',
          ],
          [
            'Mrs. Chen hands him the silver keys and welcomes him to the neighborhood.',
            'A Sra. Chen entrega as chaves prateadas a ele e lhe dá as boas-vindas ao bairro.',
          ],
        ],
        glossary: [
          ['studio', 'estúdio / quitinete', '/ˈstjuːdioʊ/'],
          ['heating', 'aquecimento', '/ˈhiːtɪŋ/'],
          ['rent', 'aluguel', '/rent/'],
          ['shelves', 'prateleiras', '/ʃelvz/'],
          ['lease', 'contrato de aluguel', '/liːs/'],
          ['neighborhood', 'bairro / vizinhança', '/ˈneɪbərhʊd/'],
        ],
        questions: [
          {
            prompt: 'Por que Lucas testa a velocidade da internet antes de assinar o contrato?',
            options: [
              'Porque ele quer assistir a filmes em alta definição',
              'Porque o celular dele está sem sinal',
              'Porque ele trabalha remotamente',
              'Porque a Sra. Chen pediu um teste técnico',
            ],
            correctIndex: 2,
            explanation: 'O texto explica diretamente: "because he works remotely".',
          },
          {
            prompt: 'O que podemos inferir sobre a localização do apartamento?',
            options: [
              'Fica em uma avenida barulhenta e industrial',
              'Fica longe de qualquer transporte público',
              'Combina acesso fácil ao metrô com uma rua arborizada e calma',
              'Não tem luz natural nem vista para a rua',
            ],
            correctIndex: 2,
            explanation: 'O estúdio fica perto do metrô ("near the subway") e em uma rua tranquila com árvores.',
          },
          {
            prompt: 'Qual é o sentido de "lease" no contexto da visita?',
            options: [
              'Recibo do depósito bancário',
              'Lista de móveis da cozinha',
              'Regulamento do metrô local',
              'Contrato formal de aluguel do imóvel',
            ],
            correctIndex: 3,
            explanation: 'Assinar o "lease" permite que ele receba as chaves e alugue o apartamento.',
          },
        ],
      },
      {
        level: 'B1',
        titleTarget: 'Stand-up Meeting & Bottlenecks',
        titlePt: 'Reunião Diária e Gargalos',
        sentences: [
          [
            'On Monday morning, Lucas joins his new engineering team for the daily stand-up meeting.',
            'Na segunda-feira de manhã, Lucas se junta à sua nova equipe de engenharia para a reunião diária.',
          ],
          [
            'Everyone speaks quickly, sharing updates about bug fixes and upcoming releases.',
            'Todos falam rápido, compartilhando atualizações sobre correções de bugs e próximos lançamentos.',
          ],
          [
            'Midway through the call, the lead developer points out a serious database bottleneck.',
            'No meio da chamada, a desenvolvedora líder aponta um gargalo sério no banco de dados.',
          ],
          [
            'Customer dashboards are loading slowly whenever traffic peaks at noon.',
            'Os painéis dos clientes estão carregando devagar sempre que o tráfego atinge o pico ao meio-dia.',
          ],
          [
            'Some colleagues suggest temporarily disabling analytics to reduce the pressure.',
            'Alguns colegas sugerem desativar temporariamente as análises para reduzir a pressão.',
          ],
          [
            'Lucas listens carefully before offering a more sustainable alternative.',
            'Lucas ouve com atenção antes de oferecer uma alternativa mais sustentável.',
          ],
          [
            'Instead of cutting corners, he proposes adding a lightweight cache layer for frequent queries.',
            'Em vez de pegar atalhos, ele propõe adicionar uma camada leve de cache para consultas frequentes.',
          ],
          [
            'He sketches a quick diagram on his shared screen to show how the load would drop.',
            'Ele esboça um diagrama rápido na tela compartilhada para mostrar como a carga cairia.',
          ],
          [
            'The team asks practical questions about memory limits and invalidation rules.',
            'A equipe faz perguntas práticas sobre limites de memória e regras de invalidação.',
          ],
          [
            'By the end of the call, his manager praises both the clear takeaway and his calm ownership.',
            'Ao fim da chamada, seu gestor elogia tanto a conclusão clara quanto seu protagonismo tranquilo.',
          ],
          [
            'Lucas closes his laptop feeling that his voice already carries real weight on the team.',
            'Lucas fecha o notebook sentindo que sua voz já tem peso real na equipe.',
          ],
          [
            'Later that afternoon, he pairs with a junior engineer to benchmark the new cache under simulated peak traffic.',
            'Mais tarde naquela tarde, ele trabalha em dupla com um engenheiro júnior para testar o novo cache sob pico de tráfego simulado.',
          ],
          [
            'The response time drops by nearly seventy percent, confirming that a thoughtful diagnosis beats a rushed workaround.',
            'O tempo de resposta cai quase setenta por cento, confirmando que um diagnóstico cuidadoso supera uma gambiarra apressada.',
          ],
        ],
        glossary: [
          ['bottleneck', 'gargalo', '/ˈbɒtəlnek/'],
          ['peaks', 'atinge o pico', '/piːks/'],
          ['cutting corners', 'pegar atalhos / reduzir qualidade', '/ˈkʌtɪŋ ˈkɔːrnərz/'],
          ['lightweight', 'leve / enxuto', '/ˈlaɪtweɪt/'],
          ['takeaway', 'conclusão principal', '/ˈteɪkəweɪ/'],
          ['ownership', 'protagonismo / responsabilidade', '/ˈoʊnərʃɪp/'],
        ],
        questions: [
          {
            prompt: 'Qual solução Lucas propôs para resolver a lentidão dos painéis?',
            options: [
              'Desativar as análises dos clientes durante o almoço',
              'Adicionar uma camada leve de cache para consultas frequentes',
              'Trocar todo o banco de dados no mesmo dia',
              'Limitar o número de usuários conectados ao meio-dia',
            ],
            correctIndex: 1,
            explanation: 'Lucas propôs uma camada de cache ("a lightweight cache layer") para consultas frequentes.',
          },
          {
            prompt: 'Por que a postura de Lucas impressionou o gestor?',
            options: [
              'Porque ele esperou os colegas falarem, apresentou dados visuais e assumiu responsabilidade sem pressa',
              'Porque ele criticou a ideia da desenvolvedora líder logo no início',
              'Porque ele prometeu trabalhar no fim de semana inteiro',
              'Porque ele resolveu o problema antes mesmo da reunião começar',
            ],
            correctIndex: 0,
            explanation: 'Ele ouviu com atenção, evitou atalhos, mostrou um diagrama claro e demonstrou "calm ownership".',
          },
          {
            prompt: 'A expressão "cutting corners" no texto significa:',
            options: [
              'desenhar gráficos com bordas arredondadas',
              'reduzir custos cortando horários da equipe',
              'fazer algo de modo apressado ou incompleto para ganhar tempo',
              'dividir tarefas entre vários times diferentes',
            ],
            correctIndex: 2,
            explanation: '"Cut corners" significa pegar atalhos sacrificando qualidade ou rigor técnico.',
          },
        ],
      },
      {
        level: 'B2',
        titleTarget: 'Cross-Cultural Nuance',
        titlePt: 'Nuances Culturais',
        sentences: [
          [
            'Three months into his new role, Lucas realizes that technical fluency is only half the job.',
            'Com três meses no novo cargo, Lucas percebe que fluência técnica é apenas metade do trabalho.',
          ],
          [
            'During a quarterly product review, a senior director calls his architecture proposal "an interesting approach" while glancing at her notes.',
            'Durante uma revisão trimestral de produto, uma diretora sênior chama sua proposta de arquitetura de "uma abordagem interessante" enquanto olha para suas anotações.',
          ],
          [
            'At first, Lucas takes the remark at face value and assumes she is ready to approve the rollout next week.',
            'A princípio, Lucas interpreta o comentário ao pé da letra e presume que ela está pronta para aprovar o lançamento na semana seguinte.',
          ],
          [
            'Later, a Canadian colleague gently explains that polite phrasing in corporate meetings often conceals unspoken reservations about operational risk.',
            'Mais tarde, uma colega canadense explica com delicadeza que formulações polidas em reuniões corporativas muitas vezes escondem ressalvas não ditas sobre risco operacional.',
          ],
          [
            'In Recife, direct disagreement among peers was usually a sign of lively engagement, shared urgency, and mutual trust.',
            'No Recife, a discordância direta entre colegas costumava ser sinal de engajamento vivo, urgência compartilhada e confiança mútua.',
          ],
          [
            'Here, excessive bluntness can unintentionally put stakeholders on the defensive before a productive technical debate even begins.',
            'Aqui, a franqueza excessiva pode colocar os interessados na defensiva sem querer, antes mesmo de um debate técnico produtivo começar.',
          ],
          [
            'Rather than feeling discouraged or silenced, Lucas treats cross-cultural communication like another complex system to observe and debug.',
            'Em vez de se sentir desanimado ou silenciado, Lucas trata a comunicação intercultural como mais um sistema complexo a observar e depurar.',
          ],
          [
            'He starts preparing concise executive summaries that frame architectural trade-offs around shared business risks and recovery timelines.',
            'Ele passa a preparar resumos executivos concisos que enquadram as escolhas arquiteturais em torno de riscos de negócio compartilhados e prazos de recuperação.',
          ],
          [
            'Instead of defending every single line of his design, he actively invites critique by asking targeted, open-ended questions.',
            'Em vez de defender cada linha de seu projeto, ele convida ativamente à crítica fazendo perguntas direcionadas e abertas.',
          ],
          [
            'For example, he asks which specific failure scenario worries the operations team most during seasonal traffic spikes.',
            'Por exemplo, ele pergunta qual cenário específico de falha preocupa mais a equipe de operações durante picos sazonais de tráfego.',
          ],
          [
            'The shift is immediate: meetings become noticeably sharper, and quiet team members begin speaking up with valuable context.',
            'A mudança é imediata: as reuniões ficam visivelmente mais objetivas e membros quietos passam a se manifestar com contexto valioso.',
          ],
          [
            'At the next quarterly review, the same director praises his ability to surface hidden constraints early without creating friction.',
            'Na revisão trimestral seguinte, a mesma diretora elogia sua capacidade de trazer restrições ocultas à tona cedo sem gerar atrito.',
          ],
          [
            'When she suggests a phased migration across two regions, Lucas recognizes the constructive signal and incorporates it into the roadmap.',
            'Quando ela sugere uma migração em fases entre duas regiões, Lucas reconhece o sinal construtivo e o incorpora ao roteiro.',
          ],
          [
            'Lucas understands that adapting his tone to a new context does not mean erasing his personality or lowering his standards.',
            'Lucas entende que adaptar o tom a um novo contexto não significa apagar sua personalidade nem baixar seus padrões.',
          ],
          [
            'It simply means building a durable bridge between two workplace cultures with patience, precision, and mutual respect.',
            'Significa apenas construir uma ponte duradoura entre duas culturas profissionais com paciência, precisão e respeito mútuo.',
          ],
          [
            'Driving home on the subway that evening, he jots down three phrases that helped turn polite hesitation into genuine collaboration.',
            'Voltando para casa de metrô naquela noite, ele anota três frases que ajudaram a transformar hesitação polida em colaboração genuína.',
          ],
        ],
        glossary: [
          ['at face value', 'ao pé da letra / sem desconfiar', '/æt feɪs ˈvæljuː/'],
          ['conceals', 'oculta / esconde', '/kənˈsiːlz/'],
          ['bluntness', 'franqueza abrupta', '/ˈblʌntnəs/'],
          ['stakeholders', 'partes interessadas', '/ˈsteɪkhoʊldərz/'],
          ['trade-offs', 'escolhas compensatórias', '/ˈtreɪd ɒfs/'],
          ['constraints', 'restrições / limitações', '/kənˈstreɪnts/'],
        ],
        questions: [
          {
            prompt: 'How did Lucas initially interpret the director calling his proposal "an interesting approach"?',
            options: [
              'He knew immediately that she wanted to reject it.',
              'He felt offended by her sarcastic tone.',
              'He asked her to rewrite the architecture herself.',
              'He took it literally and thought she was ready to approve the proposal.',
            ],
            correctIndex: 3,
            explanation: 'The text states he took the remark "at face value" and assumed she was ready to approve it.',
          },
          {
            prompt: 'What does Lucas learn by comparing workplace communication in Recife and Toronto?',
            options: [
              'That engineers should avoid expressing opinions in meetings.',
              'That indirect feedback is always dishonest.',
              'That adjusting how you frame disagreement helps people engage without feeling defensive.',
              'That technical fluency matters less than small talk.',
            ],
            correctIndex: 2,
            explanation: 'He learns to frame trade-offs around shared risks and invite critique rather than triggering defensiveness.',
          },
          {
            prompt: 'In the sentence "polite phrasing often conceals unspoken reservations," what does "reservations" mean?',
            options: [
              'Confirmed hotel bookings',
              'Doubts or concerns',
              'Written contracts',
              'Technical diagrams',
            ],
            correctIndex: 1,
            explanation: 'In this context, "unspoken reservations" refers to unstated doubts or concerns about a proposal.',
          },
        ],
      },
      {
        level: 'C1',
        titleTarget: 'Systems Architecture Keynote',
        titlePt: 'Palestra de Arquitetura de Sistemas',
        sentences: [
          [
            'A year after stepping off the plane, Lucas stands backstage at a downtown Toronto software summit with a cup of black tea.',
            'Um ano após desembarcar do avião, Lucas está nos bastidores de uma conferência de software no centro de Toronto com uma xícara de chá preto.',
          ],
          [
            'Through the heavy velvet curtain, he hears three hundred engineers settling into the main auditorium and testing the live translation headsets.',
            'Pela cortina pesada de veludo, ele ouve trezentos engenheiros se acomodando no auditório principal e testando os fones de tradução ao vivo.',
          ],
          [
            'His keynote examines why large distributed systems fail not only from subtle code defects, but also from fractured incentives across autonomous teams.',
            'Sua palestra examina por que grandes sistemas distribuídos falham não apenas por defeitos sutis de código, mas também por incentivos fragmentados entre equipes autônomas.',
          ],
          [
            'When his name is finally announced, he walks onto the brightly lit stage with unhurried composure and adjusts the lapel microphone.',
            'Quando seu nome é finalmente anunciado, ele caminha para o palco iluminado com serenidade sem pressa e ajusta o microfone de lapela.',
          ],
          [
            'Rather than opening with abstract mathematical theory, he recounts a real midnight outage triggered by a well-meaning retry storm.',
            'Em vez de abrir com teoria matemática abstrata, ele relata uma queda real à meia-noite causada por uma tempestade de retentativas bem-intencionada.',
          ],
          [
            'Every individual service had been optimized in isolation, yet their combined resilience collapsed completely under unexpected cascading load.',
            'Cada serviço individual havia sido otimizado isoladamente, mas sua resiliência combinada ruiu por completo sob carga inesperada em cascata.',
          ],
          [
            'He weaves clear architectural diagrams with candid organizational lessons, showing how Conway’s Law quietly shapes latency budgets and incident recovery.',
            'Ele entrelaça diagramas arquiteturais claros com lições organizacionais francas, mostrando como a Lei de Conway molda silenciosamente orçamentos de latência e recuperação de incidentes.',
          ],
          [
            'The audience leans in attentively when he compares microservices to a jazz ensemble whose players must listen closely before improvising.',
            'A plateia se inclina atentamente para frente quando ele compara microsserviços a um conjunto de jazz cujos músicos precisam ouvir com atenção antes de improvisar.',
          ],
          [
            'He demonstrates how circuit breakers and backpressure policies work best when product managers and engineers share the same reliability metrics.',
            'Ele demonstra como disjuntores e políticas de contrapressão funcionam melhor quando gestores de produto e engenheiros compartilham as mesmas métricas de confiabilidade.',
          ],
          [
            'During the Q&A session, a principal architect from a major bank challenges his stance on eventual consistency in distributed financial ledgers.',
            'Durante a sessão de perguntas, um arquiteto principal de um grande banco contesta sua posição sobre consistência eventual em livros-razão financeiros distribuídos.',
          ],
          [
            'Instead of retreating into defensive jargon, Lucas calmly acknowledges the exact boundary where strict serializability remains non-negotiable.',
            'Em vez de recuar para jargão defensivo, Lucas reconhece com calma o limite exato em que a serializabilidade estrita continua inegociável.',
          ],
          [
            'He distinguishes core ledger invariants from peripheral notification pipelines, earning a thoughtful nod of agreement from the questioner in the front row.',
            'Ele distingue invariantes centrais do livro-razão de fluxos periféricos de notificação, conquistando um aceno reflexivo de concordância do interlocutor na primeira fila.',
          ],
          [
            'Another attendee asks how small startups can adopt these practices without drowning in premature operational complexity.',
            'Outro participante pergunta como startups pequenas podem adotar essas práticas sem se afogar em complexidade operacional prematura.',
          ],
          [
            'Lucas recommends starting with a disciplined modular monolith and extracting services only when deployment bottlenecks genuinely demand separation.',
            'Lucas recomenda começar com um monólito modular disciplinado e extrair serviços apenas quando gargalos de implantação realmente exigirem separação.',
          ],
          [
            'After the applause fades, several young developers who recently moved from abroad approach him near the podium to share their own stories.',
            'Depois que os aplausos diminuem, vários jovens desenvolvedores que se mudaram recentemente do exterior se aproximam dele perto do pódio para compartilhar suas histórias.',
          ],
          [
            'They ask how he maintained technical confidence while learning to negotiate complex architectural decisions in a second language.',
            'Eles perguntam como ele manteve a confiança técnica enquanto aprendia a negociar decisões arquiteturais complexas em um segundo idioma.',
          ],
          [
            'Lucas tells them that true precision comes from genuine curiosity and preparation, never from imitating someone else’s accent.',
            'Lucas lhes diz que a verdadeira precisão vem da curiosidade genuína e do preparo, nunca de imitar o sotaque de outra pessoa.',
          ],
          [
            'Walking out into the crisp October evening, he notices how familiar the streetcar bells and harbor wind now sound; Toronto has become a chapter he actively co-authors.',
            'Saindo para a noite fresca de outubro, ele percebe como os sinos dos bondes e o vento do porto agora soam familiares; Toronto tornou-se um capítulo que ele coescreve ativamente.',
          ],
        ],
        glossary: [
          ['composure', 'serenidade / compostura', '/kəmˈpoʊʒər/'],
          ['outage', 'interrupção / queda de sistema', '/ˈaʊtɪdʒ/'],
          ['cascading', 'em cascata / encadeado', '/kæsˈkeɪdɪŋ/'],
          ['stance', 'posicionamento / postura', '/stæns/'],
          ['invariants', 'invariantes / regras imutáveis', '/ɪnˈveəriənts/'],
          ['premature', 'prematuro / precipitado', '/ˌpriːməˈtʃʊr/'],
        ],
        questions: [
          {
            prompt: 'According to Lucas’s keynote, what is an often-overlooked cause of distributed system failures?',
            options: [
              'Outdated hardware in downtown data centers',
              'Misaligned or fractured team incentives alongside local optimizations',
              'Using jazz metaphors in technical documentation',
              'Refusing to use any form of caching',
            ],
            correctIndex: 1,
            explanation: 'He argues that failures stem not only from code defects, but from fractured team incentives and isolated optimization.',
          },
          {
            prompt: 'Why did the principal architect nod in agreement during the Q&A?',
            options: [
              'Because Lucas abandoned his entire argument under pressure',
              'Because Lucas avoided answering and moved to the next question',
              'Because Lucas clearly separated strict invariants from peripheral pipelines',
              'Because Lucas promised to rewrite the company ledger in a single weekend',
            ],
            correctIndex: 2,
            explanation: 'Lucas acknowledged where strict serializability is non-negotiable while distinguishing peripheral notification flows.',
          },
          {
            prompt: 'In "with unhurried composure," what does "composure" convey about Lucas on stage?',
            options: [
              'Calm self-control and confidence',
              'Visible nervousness and haste',
              'Indifference toward the audience',
              'Reluctance to use the microphone',
            ],
            correctIndex: 0,
            explanation: '"Composure" means calmness and self-possession, especially in a demanding moment.',
          },
        ],
      },
    ],
  ),

  // =========================================================================
  // 2. SPANISH (es) — Crónicas de Madrid
  // =========================================================================
  buildBook(
    'es',
    'Crónicas de Madrid',
    'De Buenos Aires a Madri: 5 capítulos progressivos (A1–C1)',
    [
      {
        level: 'A1',
        titleTarget: 'Un café en Malasaña',
        titlePt: 'Um café em Malasaña',
        sentences: [
          [
            'Mateo llega a Madrid en una mañana soleada de primavera.',
            'Mateo chega a Madri em uma manhã ensolarada de primavera.',
          ],
          [
            'Camina por una plaza tranquila en el barrio de Malasaña.',
            'Ele caminha por uma praça tranquila no bairro de Malasaña.',
          ],
          [
            'En una terraza, pide un café con leche y una tostada con tomate.',
            'Em uma mesa externa, ele pede um café com leite e uma torrada com tomate.',
          ],
          [
            'El camarero es muy amable y sonríe mucho.',
            'O garçom é muito gentil e sorri bastante.',
          ],
          [
            'Mateo abre su cuaderno verde y escribe sus primeras impresiones.',
            'Mateo abre seu caderno verde e escreve suas primeiras impressões.',
          ],
          [
            'La ciudad parece viva, cálida y llena de historias.',
            'A cidade parece viva, acolhedora e cheia de histórias.',
          ],
        ],
        glossary: [
          ['soleada', 'ensolarada', '/soleˈaða/'],
          ['barrio', 'bairro', '/ˈbarjo/'],
          ['terraza', 'área externa de café/restaurante', '/teˈraθa/'],
          ['camarero', 'garçom', '/kamaˈɾeɾo/'],
          ['cuaderno', 'caderno', '/kwaˈðeɾno/'],
        ],
        questions: [
          {
            prompt: 'O que Mateo pede na cafeteria em Malasaña?',
            options: [
              'Um chá verde e um bolo de chocolate',
              'Um suco de laranja e um sanduíche',
              'Apenas um copo de água fria',
              'Um café com leite e uma torrada com tomate',
            ],
            correctIndex: 3,
            explanation: 'O texto diz que ele pede "un café con leche y una tostada con tomate".',
          },
          {
            prompt: 'Por que Mateo abre seu caderno verde?',
            options: [
              'Para conferir o endereço do hotel',
              'Para fazer contas do aluguel',
              'Para registrar suas primeiras impressões sobre a cidade',
              'Para desenhar o rosto do garçom',
            ],
            correctIndex: 2,
            explanation: 'Ele abre o caderno e escreve "sus primeras impresiones", mostrando interesse em observar Madri.',
          },
          {
            prompt: 'A palavra "terraza" nesse contexto significa:',
            options: [
              'o telhado fechado do prédio',
              'as mesas ao ar livre de um café',
              'a cozinha interna do restaurante',
              'a estação de metrô próxima',
            ],
            correctIndex: 1,
            explanation: 'Na Espanha, "terraza" refere-se à área externa com mesas na calçada ou praça.',
          },
        ],
      },
      {
        level: 'A2',
        titleTarget: 'El Mercado de San Miguel',
        titlePt: 'O Mercado de San Miguel',
        sentences: [
          [
            'El sábado por la mañana, Mateo visita un mercado tradicional cerca del centro.',
            'No sábado de manhã, Mateo visita um mercado tradicional perto do centro.',
          ],
          [
            'Los puestos muestran frutas frescas, aceitunas verdes y quesos curados.',
            'As bancas exibem frutas frescas, azeitonas verdes e queijos curados.',
          ],
          [
            'Mateo pregunta el precio del queso manchego a una vendedora simpática.',
            'Mateo pergunta o preço do queijo manchego a uma vendedora simpática.',
          ],
          [
            'Ella le ofrece una pequeña muestra antes de cortar el trozo.',
            'Ela lhe oferece uma pequena amostra antes de cortar o pedaço.',
          ],
          [
            'También compra tomates maduros, pan crujiente y aceite de oliva.',
            'Ele também compra tomates maduros, pão crocante e azeite de oliva.',
          ],
          [
            'Con la bolsa llena, vuelve caminando a su piso compartido.',
            'Com a sacola cheia, volta caminhando para seu apartamento compartilhado.',
          ],
          [
            'Por la noche, cocina una cena sencilla para sus nuevos compañeros.',
            'À noite, cozinha um jantar simples para seus novos colegas de casa.',
          ],
          [
            'Todos conversan alrededor de la mesa y brindan por la semana.',
            'Todos conversam ao redor da mesa e brindam pela semana.',
          ],
        ],
        glossary: [
          ['puestos', 'bancas de mercado', '/ˈpwestos/'],
          ['aceitunas', 'azeitonas', '/aθejˈtunas/'],
          ['muestra', 'amostra / prova', '/ˈmwestɾa/'],
          ['crujiente', 'crocante', '/kɾuˈxjente/'],
          ['piso compartido', 'apartamento compartilhado', '/ˈpiso kompaɾˈtiðo/'],
        ],
        questions: [
          {
            prompt: 'O que a vendedora faz antes de cortar o queijo manchego?',
            options: [
              'Oferece uma pequena amostra para Mateo provar',
              'Pede que ele volte no domingo',
              'Embrulha o queijo em papel azul',
              'Recomenda que ele compre apenas frutas',
            ],
            correctIndex: 0,
            explanation: 'O texto afirma: "Ella le ofrece una pequeña muestra antes de cortar el trozo."',
          },
          {
            prompt: 'O que a cena final sugere sobre a convivência de Mateo?',
            options: [
              'Ele prefere comer sozinho no quarto',
              'Ele usa a comida para criar vínculo com os colegas do apartamento',
              'Os colegas não gostaram do jantar preparado',
              'Ele ainda não conhece ninguém na cidade',
            ],
            correctIndex: 1,
            explanation: 'Cozinhar e brindar ao redor da mesa mostra acolhimento e integração com os colegas.',
          },
          {
            prompt: 'No texto, "crujiente" descreve o pão como:',
            options: [
              'duro e velho',
              'muito doce',
              'frio e úmido',
              'crocante por fora',
            ],
            correctIndex: 3,
            explanation: '"Crujiente" significa crocante.',
          },
        ],
      },
      {
        level: 'B1',
        titleTarget: 'Entrevista en el Estudio',
        titlePt: 'Entrevista no Estúdio',
        sentences: [
          [
            'El martes, Mateo tiene una entrevista en un estudio de arquitectura junto al parque del Retiro.',
            'Na terça-feira, Mateo tem uma entrevista em um estúdio de arquitetura junto ao parque do Retiro.',
          ],
          [
            'Lleva su portafolio impreso y una carpeta con bocetos de proyectos anteriores.',
            'Ele leva seu portfólio impresso e uma pasta com esboços de projetos anteriores.',
          ],
          [
            'Dos socias del estudio lo reciben en una sala luminosa llena de maquetas.',
            'Duas sócias do estúdio o recebem em uma sala iluminada cheia de maquetes.',
          ],
          [
            'Al principio se siente un poco nervioso, pero pronto entra en confianza.',
            'No início ele se sente um pouco nervoso, mas logo ganha confiança.',
          ],
          [
            'Explica cómo diseñó plazas públicas con sombra natural en su ciudad natal.',
            'Ele explica como projetou praças públicas com sombra natural em sua cidade natal.',
          ],
          [
            'Las arquitectas muestran interés por su enfoque en materiales locales y bajo consumo.',
            'As arquitetas demonstram interesse por seu foco em materiais locais e baixo consumo.',
          ],
          [
            'Luego le preguntan cómo colabora cuando surgen plazos ajustados en obra.',
            'Depois perguntam como ele colabora quando surgem prazos apertados na obra.',
          ],
          [
            'Mateo responde con honestidad y cuenta un ejemplo real de coordinación vecinal.',
            'Mateo responde com honestidade e conta um exemplo real de coordenação com moradores.',
          ],
          [
            'Antes de despedirse, le proponen hacer una prueba técnica presencial la semana siguiente.',
            'Antes de se despedir, propõem a ele fazer um teste técnico presencial na semana seguinte.',
          ],
          [
            'También le piden que prepare una breve presentación sobre cómo reducir el consumo eléctrico en viviendas antiguas.',
            'Também pedem que prepare uma breve apresentação sobre como reduzir o consumo elétrico em residências antigas.',
          ],
          [
            'Mateo agradece la oportunidad y promete enviar las referencias de dos antiguos profesores universitarios esa misma tarde.',
            'Mateo agradece a oportunidade e promete enviar as referências de dois antigos professores universitários naquela mesma tarde.',
          ],
          [
            'Al salir al parque del Retiro, respira hondo bajo los castaños y siente un profundo alivio.',
            'Ao sair para o parque do Retiro, respira fundo sob os castanheiros e sente um profundo alivio.',
          ],
        ],
        glossary: [
          ['bocetos', 'esboços / rascunhos', '/boˈθetos/'],
          ['maquetas', 'maquetes', '/maˈketas/'],
          ['enfoque', 'abordagem / foco', '/eŋˈfoke/'],
          ['plazos ajustados', 'prazos apertados', '/ˈplaθos axusˈtaðos/'],
          ['alivio', 'alívio', '/aˈliβjo/'],
        ],
        questions: [
          {
            prompt: 'Qual aspecto do trabalho de Mateo chamou mais a atenção das sócias?',
            options: [
              'O uso de materiais locais, sombra natural e baixo consumo',
              'A rapidez com que ele desenha arranha-céus de vidro',
              'Sua experiência em vendas imobiliárias',
              'O fato de ele já ter trabalhado no parque do Retiro',
            ],
            correctIndex: 0,
            explanation: 'As arquitetas se interessam por seu "enfoque en materiales locales y bajo consumo".',
          },
          {
            prompt: 'O convite para a prova técnica indica que:',
            options: [
              'a entrevista foi cancelada antes do fim',
              'Mateo avançou para a próxima etapa do processo seletivo',
              'o estúdio não gostou do portfólio impresso',
              'ele já assinou o contrato definitivo na hora',
            ],
            correctIndex: 1,
            explanation: 'Propor um teste técnico na semana seguinte mostra que ele passou na conversa inicial.',
          },
          {
            prompt: 'A expressão "plazos ajustados" refere-se a:',
            options: [
              'orçamentos muito altos',
              'salas de reunião pequenas',
              'prazos curtos ou apertados para entrega',
              'plantas arquitetônicas antigas',
            ],
            correctIndex: 2,
            explanation: '"Plazos ajustados" significa prazos apertados, com pouca margem de tempo.',
          },
        ],
      },
      {
        level: 'B2',
        titleTarget: 'Debate sobre Vivienda y Turismo',
        titlePt: 'Debate sobre Moradia e Turismo',
        sentences: [
          [
            'Ya instalado en el estudio, Mateo asiste a una asamblea vecinal en el barrio de Lavapiés.',
            'Já integrado ao estúdio, Mateo participa de uma assembleia de moradores no bairro de Lavapiés.',
          ],
          [
            'El centro cultural está repleto de residentes, comerciantes y jóvenes que comparten una preocupación común.',
            'O centro cultural está lotado de moradores, comerciantes e jovens que compartilham uma preocupação comum.',
          ],
          [
            'En los últimos años, decenas de edificios históricos se han transformado en alojamientos turísticos.',
            'Nos últimos anos, dezenas de edifícios históricos se transformaram em hospedagens turísticas.',
          ],
          [
            'Como resultado, los alquileres han subido con rapidez y muchas familias deben marcharse a la periferia.',
            'Como resultado, os aluguéis subiram rapidamente e muitas famílias precisam se mudar para a periferia.',
          ],
          [
            'Una librera toma la palabra y lamenta que las tiendas de toda la vida cierren una tras otra.',
            'Uma livreira toma a palavra e lamenta que as lojas tradicionais fechem uma após a outra.',
          ],
          [
            'Sin embargo, otro vecino recuerda con calma que el turismo también sostiene numerosos empleos en hostelería y comercio.',
            'No entanto, outro morador lembra com calma que o turismo também sustenta numerosos empregos em hotelaria e comércio.',
          ],
          [
            'La discusión se vuelve intensa, aunque mantiene en todo momento un tono respetuoso y constructivo.',
            'A discussão se torna intensa, embora mantenha em todo momento um tom respeitoso e construtivo.',
          ],
          [
            'Mateo escucha sin intervenir al principio, tomando notas detalladas sobre cómo el diseño urbano influye en la convivencia diaria.',
            'Mateo ouve sem intervir no início, fazendo anotações detalhadas sobre como o desenho urbano influencia a convivência diária.',
          ],
          [
            'Observa que varios edificios carecen de zonas comunes sombreadas donde los mayores puedan conversar sin consumir en bares.',
            'Observa que vários edifícios carecem de áreas comuns sombreadas onde os idosos possam conversar sem consumir em bares.',
          ],
          [
            'Cuando se abre el turno de propuestas, sugiere recuperar patios interiores abandonados como espacios comunitarios protegidos por normativa municipal.',
            'Quando se abre o turno de propostas, ele sugere recuperar pátios internos abandonados como espaços comunitários protegidos por norma municipal.',
          ],
          [
            'Explica con claridad que la arquitectura no resuelve por sí sola la especulación inmobiliaria, pero sí puede fortalecer el tejido social.',
            'Ele explica com clareza que a arquitetura não resolve sozinha a especulação imobiliária, mas pode fortalecer o tecido social.',
          ],
          [
            'Propone además establecer un límite claro de licencias turísticas por manzana para preservar la mezcla residencial.',
            'Propõe ainda estabelecer um limite claro de licenças turísticas por quarteirão para preservar a mistura residencial.',
          ],
          [
            'Varios asistentes asienten con entusiasmo y le piden que colabore en un informe técnico conjunto para el ayuntamiento.',
            'Vários participantes assentem com entusiasmo e pedem que ele colabore em um relatório técnico conjunto para a prefeitura.',
          ],
          [
            'Al volver a casa caminando, Mateo comprende que habitar una ciudad implica participar activamente en sus conflictos cotidianos.',
            'Ao voltar para casa caminhando, Mateo compreende que habitar uma cidade implica participar ativamente de seus conflitos cotidianos.',
          ],
          [
            'Ya no se siente un simple espectador extranjero, sino parte responsable de la vida compartida del barrio.',
            'Ele já não se sente um simples espectador estrangeiro, mas parte responsável da vida compartilhada do bairro.',
          ],
          [
            'La libreta que empezó en una terraza soleada ahora recoge voces reales que reclaman memoria y futuro.',
            'O caderno que começou em uma mesa de café ensolarada agora reúne vozes reais que reivindicam memória e futuro.',
          ],
        ],
        glossary: [
          ['asamblea', 'assembleia / reunião comunitária', '/asamˈblea/'],
          ['alquileres', 'aluguéis', '/alkiˈleɾes/'],
          ['hostelería', 'setor de bares, cafés e hotéis', '/osteleˈɾia/'],
          ['tejido social', 'tecido social / rede comunitária', '/teˈxiðo soˈθjal/'],
          ['ayuntamiento', 'prefeitura / câmara municipal', '/ajuntaˈmjento/'],
          ['asienten', 'assentem / concordam com a cabeça', '/aˈsjenten/'],
        ],
        questions: [
          {
            prompt: '¿Qué tensión principal se debate durante la asamblea en Lavapiés?',
            options: [
              'La construcción de una nueva línea de tren de alta velocidad',
              'El equilibrio entre los empleos turísticos y la pérdida de vivienda accesible para residentes',
              'El horario de cierre de los parques públicos en verano',
              'La falta de librerías en los aeropuertos españoles',
            ],
            correctIndex: 1,
            explanation: 'Los vecinos debaten cómo los alojamientos turísticos encarecen los alquileres mientras el turismo genera empleo.',
          },
          {
            prompt: '¿Por qué Mateo decide proponer la recuperación de patios interiores?',
            options: [
              'Para convertirlos en hoteles de lujo',
              'Para demostrar que el ayuntamiento no necesita informes técnicos',
              'Para evitar que los vecinos sigan hablando en la asamblea',
              'Para reforzar la convivencia comunitaria aunque la arquitectura no frene sola la especulación',
            ],
            correctIndex: 3,
            explanation: 'Mateo señala que el diseño urbano no elimina la especulación por sí solo, pero sí fortalece el tejido social.',
          },
          {
            prompt: 'En "mantenga el tejido social del barrio", la expresión "tejido social" alude a:',
            options: [
              'la ropa tradicional de los comerciantes',
              'la red de relaciones, apoyo y vida cotidiana entre vecinos',
              'el plano de las calles principales',
              'los toldos de tela instalados en las plazas',
            ],
            correctIndex: 1,
            explanation: '"Tejido social" designa el entramado de vínculos comunitarios que da cohesión a un barrio.',
          },
        ],
      },
      {
        level: 'C1',
        titleTarget: 'Memoria Urbana y Modernidad',
        titlePt: 'Memória Urbana e Modernidade',
        sentences: [
          [
            'Dos años después, Mateo presenta un ensayo visual extenso en un centro cultural instalado en el antiguo matadero de Madrid.',
            'Dois anos depois, Mateo apresenta um ensaio visual extenso em um centro cultural instalado no antigo matadouro de Madri.',
          ],
          [
            'El auditorio principal reúne a urbanistas, historiadores, estudiantes y vecinos que han seguido de cerca la transformación reciente de las plazas.',
            'O auditório principal reúne urbanistas, historiadores, estudantes e moradores que acompanharam de perto a transformação recente das praças.',
          ],
          [
            'Su ponencia parte de una paradoja evidente: muchas reformas contemporáneas prometen sostenibilidad ambiental mientras expulsan la sombra, el agua y el descanso gratuito.',
            'Sua apresentação parte de um paradoxo evidente: muitas reformas contemporâneas prometem sustentabilidade ambiental enquanto expulsam a sombra, a água e o descanso gratuito.',
          ],
          [
            'Proyecta fotografías comparativas de planchas de granito desnudo frente a antiguos paseos arbolados donde la gente mayor se detenía sin consumir.',
            'Ele projeta fotografias comparativas de placas de granito nu diante de antigos passeios arborizados onde pessoas idosas paravam sem consumir.',
          ],
          [
            'Argumenta con rigor que el espacio cívico pierde su vocación democrática cuando obliga implícitamente a pagar por cada asiento disponible.',
            'Argumenta com rigor que o espaço cívico perde sua vocação democrática quando obriga implicitamente a pagar por cada assento disponível.',
          ],
          [
            'Frente a esa tendencia homogeneizadora, reivindica soluciones vernáculas adaptadas al clima ibérico: pérgolas vegetales, fuentes accesibles y pavimentos permeables.',
            'Diante dessa tendência homogeneizadora, reivindica soluções vernáculas adaptadas ao clima ibérico: pérgulas vegetais, fontes acessíveis e pavimentos permeáveis.',
          ],
          [
            'No propone en absoluto congelar la ciudad en una postal nostálgica, sino adaptarla con inteligencia climática y memoria colectiva compartida.',
            'Não propõe de modo algum congelar a cidade em um cartão-postal nostálgico, mas adaptá-la com inteligência climática e memória coletiva compartilhada.',
          ],
          [
            'Señala también cómo los mercados municipales y las bibliotecas de barrio actúan como auténticos refugios térmicos durante los veranos cada vez más extremos.',
            'Aponta também como os mercados municipais e as bibliotecas de bairro atuam como autênticos refúgios térmicos durante os verões cada vez mais extremos.',
          ],
          [
            'Durante el coloquio final, un concejal de urbanismo cuestiona el coste de mantenimiento de las cubiertas vegetales frente a la durabilidad de la piedra dura.',
            'Durante o debate final, um vereador de urbanismo questiona o custo de manutenção das coberturas vegetais diante da durabilidade da pedra dura.',
          ],
          [
            'Mateo responde citando mediciones térmicas estivales realizadas en tres distritos que demuestran ahorros energéticos y menor estrés sanitario en barrios vulnerables.',
            'Mateo responde citando medições térmicas de verão realizadas em três distritos que demonstram economia energética e menor estresse sanitário em bairros vulneráveis.',
          ],
          [
            'Subraya que contabilizar únicamente el presupuesto de la obra inicial oculta el gasto invisible que asume la ciudadanía bajo olas de calor prolongadas.',
            'Ele ressalta que contabilizar apenas o orçamento da obra inicial oculta o gasto invisível assumido pela população sob ondas de calor prolongadas.',
          ],
          [
            'Una estudiante de arquitectura pregunta entonces qué papel deben desempeñar las asociaciones vecinales en el diseño previo de los proyectos públicos.',
            'Uma estudante de arquitetura pergunta então que papel devem desempenhar as associações de moradores no desenho prévio dos projetos públicos.',
          ],
          [
            'Mateo defiende presupuestos participativos reales con recorridos a pie donde quienes habitan la calle validen cada plano antes de licitar.',
            'Mateo defende orçamentos participativos reais com caminhadas onde quem habita a rua valide cada planta antes da licitação.',
          ],
          [
            'El intercambio resulta incisivo pero fértil, y obliga a varios responsables técnicos a revisar criterios rígidos de contratación pública.',
            'A troca se mostra incisiva porém fértil, e obriga vários responsáveis técnicos a revisar critérios rígidos de contratação pública.',
          ],
          [
            'Al concluir el acto, la librera de Lavapiés se acerca a felicitarlo con una copia anotada de su primer informe comunitario.',
            'Ao concluir o evento, a livreira de Lavapiés se aproxima para parabenizá-lo com uma cópia anotada de seu primeiro relatório comunitário.',
          ],
          [
            'Recordar aquella tarde fría en la asamblea le confirma hasta qué punto su mirada profesional y su dominio del español han madurado.',
            'Lembrar aquela tarde fria na assembleia confirma a ele até que ponto seu olhar profissional e seu domínio do espanhol amadureceram.',
          ],
          [
            'Saliendo hacia el río Manzanares, observa a niños jugando bajo los plátanos recién regados al caer la tarde dorada.',
            'Saindo em direção ao rio Manzanares, observa crianças brincando sob os plátanos recém-regados ao cair da tarde dourada.',
          ],
          [
            'Comprende entonces que diseñar ciudades consiste menos en imponer formas brillantes que en custodiar con humildad la vida cotidiana; en su cuaderno ya gastado anota una última frase antes de cruzar el puente.',
            'Compreende então que projetar cidades consiste menos em impor formas brilhantes do que em zelar com humildade pela vida cotidiana; em seu caderno já gasto anota uma última frase antes de atravessar a ponte.',
          ],
        ],
        glossary: [
          ['ponencia', 'palestra / comunicação acadêmica', '/poˈnenθja/'],
          ['vernáculas', 'locais / tradicionais de uma região', '/beɾˈnakulas/'],
          ['concejal', 'vereador', '/konθeˈxal/'],
          ['estivales', 'de verão', '/estiˈβales/'],
          ['incisivo', 'agudo / direto ao ponto', '/inθiˈsiβo/'],
          ['custodiar', 'zelar / proteger', '/kustoˈðjaɾ/'],
        ],
        questions: [
          {
            prompt: '¿Qué crítica central formula Mateo sobre ciertas reformas contemporáneas de plazas públicas?',
            options: [
              'Que priorizan superficies duras sin sombra y condicionan la estancia al consumo',
              'Que plantan demasiados árboles y ocultan los edificios antiguos',
              'Que resultan demasiado baratas para las arcas municipales',
              'Que prohíben el paso de bicicletas durante el invierno',
            ],
            correctIndex: 0,
            explanation: 'Critica el granito desnudo que elimina la sombra y reduce el espacio gratuito donde descansar sin pagar.',
          },
          {
            prompt: '¿Cómo refuta Mateo la objeción del concejal sobre el coste de las cubiertas vegetales?',
            options: [
              'Asegurando que las plantas no requieren ningún cuidado',
              'Mostrando que ignorar el calor extremo traslada un coste mayor a la salud y a la energía ciudadana',
              'Proponiendo cerrar las plazas durante los meses de julio y agosto',
              'Sugiriendo que los vecinos financien personalmente las obras',
            ],
            correctIndex: 1,
            explanation: 'Cita mediciones térmicas de verano y demuestra que ahorrar en obra inicial genera gastos invisibles bajo olas de calor.',
          },
          {
            prompt: '¿Qué significa "soluciones vernáculas" en el ensayo de Mateo?',
            options: [
              'Tecnologías importadas exclusivamente de países nórdicos',
              'Decoraciones temporales para festivales turísticos',
              'Técnicas constructivas adaptadas históricamente al clima y los recursos locales',
              'Normas legales redactadas en latín clásico',
            ],
            correctIndex: 2,
            explanation: '"Vernáculo" alude a lo propio de un lugar, adaptado a su clima, materiales y tradición constructiva.',
          },
        ],
      },
    ],
  ),

  // =========================================================================
  // 3. FRENCH (fr) — Carnets de Lyon
  // =========================================================================
  buildBook(
    'fr',
    'Carnets de Lyon',
    'Do Rio a Lyon: 5 capítulos progressivos (A1–C1)',
    [
      {
        level: 'A1',
        titleTarget: 'Matin au bord du Rhône',
        titlePt: 'Manhã às margens do Ródano',
        sentences: [
          [
            'Camille se réveille tôt dans son petit studio à Lyon.',
            'Camille acorda cedo em seu pequeno estúdio em Lyon.',
          ],
          [
            'Elle descend dans la rue et achète une baguette fraîche à la boulangerie.',
            'Ela desce para a rua e compra uma baguete fresca na padaria.',
          ],
          [
            'Ensuite, elle marche doucement au bord du fleuve Rhône.',
            'Em seguida, ela caminha devagar às margens do rio Ródano.',
          ],
          [
            'L’air est frais et le ciel est bleu.',
            'O ar está fresco e o céu está azul.',
          ],
          [
            'Camille s’assoit sur un banc en bois et ouvre son livre.',
            'Camille se senta em um banco de madeira e abre seu livro.',
          ],
          [
            'Elle adore ce moment calme avant le travail.',
            'Ela adora esse momento calmo antes do trabalho.',
          ],
        ],
        glossary: [
          ['se réveille', 'acorda', '/sə ʁevɛj/'],
          ['boulangerie', 'padaria', '/bulɑ̃ʒʁi/'],
          ['au bord du', 'às margens do', '/o bɔʁ dy/'],
          ['fleuve', 'rio (que deságua no mar)', '/flœv/'],
          ['banc', 'banco (de praça)', '/bɑ̃/'],
        ],
        questions: [
          {
            prompt: 'O que Camille compra logo depois de sair de casa?',
            options: [
              'Um café expresso',
              'Um jornal local',
              'Uma maçã vermelha',
              'Uma baguete fresca',
            ],
            correctIndex: 3,
            explanation: 'O texto diz que ela "achète une baguette fraîche à la boulangerie".',
          },
          {
            prompt: 'Por que Camille se senta no banco antes do trabalho?',
            options: [
              'Porque ela perdeu o ônibus',
              'Porque gosta de aproveitar a tranquilidade para ler',
              'Porque a padaria ainda estava fechada',
              'Porque está esperando um colega chegar',
            ],
            correctIndex: 1,
            explanation: 'Ela abre o livro e o texto afirma: "Elle adore ce moment calme avant le travail."',
          },
          {
            prompt: 'A expressão "au bord du fleuve" significa:',
            options: [
              'dentro de um barco',
              'longe da cidade',
              'em cima da ponte',
              'às margens do rio',
            ],
            correctIndex: 3,
            explanation: '"Au bord de" indica estar na beira ou margem de algo.',
          },
        ],
      },
      {
        level: 'A2',
        titleTarget: 'Le Marché de la Croix-Rousse',
        titlePt: 'O Mercado de la Croix-Rousse',
        sentences: [
          [
            'Le samedi matin, Camille monte la colline pour visiter le marché de la Croix-Rousse.',
            'No sábado de manhã, Camille sobe a colina para visitar o mercado de la Croix-Rousse.',
          ],
          [
            'Les étals colorés s’étendent le long du boulevard sous les platanes.',
            'As barracas coloridas se estendem ao longo da avenida sob os plátanos.',
          ],
          [
            'Elle choisit des poires mûres et demande conseil au fromager du coin.',
            'Ela escolhe peras maduras e pede conselho ao queijeiro da esquina.',
          ],
          [
            'Il lui fait goûter un fromage de chèvre crémeux avec des herbes.',
            'Ele a faz provar um queijo de cabra cremoso com ervas.',
          ],
          [
            'Plus loin, elle achète un bouquet de lavande pour parfumer son appartement.',
            'Mais adiante, ela compra um buquê de lavanda para perfumar seu apartamento.',
          ],
          [
            'Comme ses sacs deviennent lourds, elle décide de prendre le funiculaire pour redescendre.',
            'Como suas sacolas ficam pesadas, ela decide pegar o funicular para descer.',
          ],
          [
            'Par la fenêtre, elle admire les toits rouges de la vieille ville.',
            'Pela janela, ela admira os telhados vermelhos da cidade velha.',
          ],
        ],
        glossary: [
          ['colline', 'colina', '/kɔlin/'],
          ['étals', 'barracas de feira', '/etal/'],
          ['fromager', 'queijeiro', '/fʁɔmaʒe/'],
          ['goûter', 'provar / degustar', '/ɡute/'],
          ['funiculaire', 'funicular (trem inclinado)', '/fynikylɛʁ/'],
        ],
        questions: [
          {
            prompt: 'Por que Camille escolhe voltar de funicular em vez de ir a pé?',
            options: [
              'Porque começou a chover forte',
              'Porque o mercado fechou cedo',
              'Porque suas sacolas ficaram pesadas',
              'Porque ela se machucou na subida',
            ],
            correctIndex: 2,
            explanation: 'O texto explica: "Comme ses sacs deviennent lourds, elle décide de prendre le funiculaire".',
          },
          {
            prompt: 'O que a atitude do queijeiro revela sobre o mercado?',
            options: [
              'Um atendimento próximo e acolhedor, com troca de recomendações',
              'Falta de organização nas filas',
              'Preços muito mais altos do que nos supermercados',
              'Pouca variedade de produtos regionais',
            ],
            correctIndex: 0,
            explanation: 'Ele dá conselhos e oferece uma degustação ("lui fait goûter"), mostrando proximidade.',
          },
          {
            prompt: 'Na frase "les étals colorés s’étendent", a palavra "étals" refere-se a:',
            options: [
              'bancos de pedra',
              'barracas ou bancas de exposição de produtos',
              'faixas de pedestres',
              'varandas dos prédios',
            ],
            correctIndex: 1,
            explanation: '"Étals" são as bancas onde os feirantes expõem frutas, queijos e flores.',
          },
        ],
      },
      {
        level: 'B1',
        titleTarget: 'Stage au Musée des Confluences',
        titlePt: 'Estágio no Museu das Confluências',
        sentences: [
          [
            'En octobre, Camille commence un stage éditorial au Musée des Confluences.',
            'Em outubro, Camille começa um estágio editorial no Museu das Confluências.',
          ],
          [
            'Le bâtiment moderne se dresse là où le Rhône et la Saône se rejoignent.',
            'O edifício moderno se ergue onde o Ródano e o Saône se encontram.',
          ],
          [
            'Sa mission consiste à relire les textes d’une exposition consacrée aux récits de voyage.',
            'Sua missão consiste em revisar os textos de uma exposição dedicada a relatos de viagem.',
          ],
          [
            'Dès la deuxième journée, elle repère une erreur de date sur plusieurs cartels importants.',
            'Logo no segundo dia, ela identifica um erro de data em várias legendas importantes.',
          ],
          [
            'Plutôt que de paniquer, elle vérifie les archives et prépare une liste claire de corrections.',
            'Em vez de entrar em pânico, ela verifica os arquivos e prepara uma lista clara de correções.',
          ],
          [
            'La conservatrice apprécie sa rigueur et l’invite à interviewer un cartographe invité.',
            'A curadora aprecia seu rigor e a convida para entrevistar um cartógrafo convidado.',
          ],
          [
            'Pendant l’entretien, Camille pose des questions précises sur la façon dont les cartes racontent le pouvoir.',
            'Durante a entrevista, Camille faz perguntas precisas sobre o modo como os mapas contam o poder.',
          ],
          [
            'Elle découvre que chaque tracé reflète autant une vision culturelle qu’une mesure géographique.',
            'Ela descobre que cada traçado reflete tanto uma visão cultural quanto uma medida geográfica.',
          ],
          [
            'Le soir, elle rédige un court portrait vivant pour le bulletin numérique du musée et joint deux photographies d’archives.',
            'À noite, ela redige um breve perfil vivo para o boletim digital do museu e anexa duas fotografias de arquivo.',
          ],
          [
            'Le lendemain matin, son texte reçoit déjà des commentaires enthousiastes de la part des guides et des chercheurs associés.',
            'Na manhã seguinte, seu texto já recebe comentários entusiasmados dos guias e dos pesquisadores associados.',
          ],
          [
            'En rentrant chez elle le vendredi, elle se sent enfin légitime et confiante dans ce nouveau métier exigeant.',
            'Ao voltar para casa na sexta-feira, ela se sente enfim legítima e confiante nessa nova profissão exigente.',
          ],
        ],
        glossary: [
          ['stage', 'estágio', '/staʒ/'],
          ['cartels', 'legendas / placas de exposição', '/kaʁtɛl/'],
          ['conservatrice', 'curadora de museu', '/kɔ̃sɛʁvatʁis/'],
          ['rigueur', 'rigor / precisão', '/ʁiɡœʁ/'],
          ['tracé', 'traçado / linha do mapa', '/tʁase/'],
        ],
        questions: [
          {
            prompt: 'Qual problema Camille encontra logo no segundo dia de estágio?',
            options: [
              'A falta de energia elétrica no auditório',
              'O atraso na entrega dos quadros',
              'Um erro de data em várias legendas da exposição',
              'A perda das chaves da biblioteca',
            ],
            correctIndex: 2,
            explanation: 'Ela detecta "une erreur de date sur plusieurs cartels importants".',
          },
          {
            prompt: 'O que a entrevista com o cartógrafo ensina a Camille?',
            options: [
              'Que mapas são apenas medições matemáticas neutras',
              'Que os museus deveriam abandonar mapas antigos',
              'Que os mapas também expressam perspectivas culturais e relações de poder',
              'Que cartógrafos não usam arquivos históricos',
            ],
            correctIndex: 2,
            explanation: 'Ela percebe que cada traçado reflete uma visão cultural tanto quanto uma medida geográfica.',
          },
          {
            prompt: 'No contexto de um museu, "cartels" significa:',
            options: [
              'grupos empresariais',
              'bilhetes de entrada',
              'mapas dobráveis',
              'etiquetas explicativas ao lado das obras',
            ],
            correctIndex: 3,
            explanation: 'Em museologia francesa, "cartel" é a placa ou etiqueta com título, data e autor de uma peça.',
          },
        ],
      },
      {
        level: 'B2',
        titleTarget: 'Les Traboules et le Patrimoine',
        titlePt: 'As Traboules e o Patrimônio',
        sentences: [
          [
            'Pour le magazine culturel de la ville, Camille enquête sur les célèbres traboules du Vieux Lyon.',
            'Para a revista cultural da cidade, Camille investiga as célebres traboules da Velha Lyon.',
          ],
          [
            'Ces passages couverts permettent de traverser discrètement d’une rue à l’autre à travers les cours intérieures.',
            'Essas passagens cobertas permitem atravessar discretamente de uma rua à outra pelos pátios internos.',
          ],
          [
            'Autrefois empruntés par les ouvriers de la soie pour protéger leurs étoffes de la pluie, ils attirent aujourd’hui des foules.',
            'Outrora usados pelos trabalhadores da seda para proteger seus tecidos da chuva, eles atraem hoje multidões.',
          ],
          [
            'En suivant un guide bénévole, Camille observe la tension constante entre curiosité touristique et vie privée.',
            'Seguindo um guia voluntário, Camille observa a tensão constante entre curiosidade turística e vida privada.',
          ],
          [
            'Dans une cour Renaissance aux escaliers en colimaçon, des panneaux rappellent aux visiteurs de baisser la voix.',
            'Em um pátio renascentista com escadas em caracol, placas lembram os visitantes de baixar a voz.',
          ],
          [
            'Elle frappe ensuite chez Henri, un habitant de quatre-vingts ans qui vit au troisième étage depuis son enfance.',
            'Ela bate em seguida à porta de Henri, um morador de oitenta anos que vive no terceiro andar desde a infância.',
          ],
          [
            'Il lui confie que le silence matinal a disparu, mais qu’il refuse de voir son quartier devenir un décor figé.',
            'Ele lhe confidencia que o silêncio matinal desapareceu, mas que se recusa a ver seu bairro virar um cenário congelado.',
          ],
          [
            'Selon lui, le patrimoine reste vivant uniquement lorsque des voisins continuent d’y étendre leur linge et d’y échanger des nouvelles.',
            'Segundo ele, o patrimônio permanece vivo apenas quando vizinhos continuam a estender roupa ali e trocar novidades.',
          ],
          [
            'Camille note avec soin cette nuance essentielle, loin des brochures qui idéalisent la pierre sans mentionner les habitants.',
            'Camille anota com cuidado essa nuance essencial, longe dos folhetos que idealizam a pedra sem mencionar os moradores.',
          ],
          [
            'Elle réalise que préserver un lieu ne consiste pas à chasser le quotidien au profit d’une vitrine parfaite.',
            'Ela percebe que preservar um lugar não consiste em expulsar o cotidiano em favor de uma vitrine perfeita.',
          ],
          [
            'Le soir venu, elle structure son article autour de trois voix : l’historien, le guide et le résident.',
            'Ao cair da noite, ela estrutura seu artigo em torno de três vozes: o historiador, o guia e o morador.',
          ],
          [
            'En relisant son texte, elle veille à préserver la pudeur d’Henri tout en rendant justice à sa lucidité.',
            'Ao reler seu texto, ela cuida para preservar a discrição de Henri fazendo justiça à sua lucidez.',
          ],
          [
            'Son rédacteur en chef salue une enquête sensible qui évite aussi bien le cynisme amer que la nostalgie facile.',
            'Seu editor-chefe elogia uma reportagem sensível que evita tanto o cinismo amargo quanto a nostalgia fácil.',
          ],
          [
            'Quelques jours après la publication, plusieurs associations de quartier citent l’article lors d’une réunion publique à la mairie.',
            'Alguns dias após a publicação, várias associações de bairro citam o artigo durante uma reunião pública na prefeitura.',
          ],
          [
            'Pour la première fois, Camille voit son nom imprimé en pleine page dans une librairie animée de la Presqu’île.',
            'Pela primeira vez, Camille vê seu nome impresso em página inteira em uma livraria movimentada da Presqu’île.',
          ],
        ],
        glossary: [
          ['étoffes', 'tecidos / panos finos', '/etɔf/'],
          ['en colimaçon', 'em caracol / espiral', '/ɑ̃ kɔlimasɔ̃/'],
          ['figé', 'congelado / imobilizado', '/fiʒe/'],
          ['vitrine', 'vitrine / fachada artificial', '/vitʁin/'],
          ['pudeur', 'discrição / recato', '/pydœʁ/'],
          ['lucidité', 'lucidez / clareza crítica', '/lysidite/'],
        ],
        questions: [
          {
            prompt: 'À quoi servaient autrefois les traboules pour les ouvriers de la soie ?',
            options: [
              'À stocker des pierres Renaissance pendant l’hiver',
              'À circuler à l’abri de la pluie avec leurs tissus',
              'À organiser des marchés nocturnes',
              'À accueillir les voyageurs venus par le fleuve',
            ],
            correctIndex: 1,
            explanation: 'Le texte précise qu’elles permettaient aux ouvriers de protéger leurs étoffes de la pluie.',
          },
          {
            prompt: 'Que redoute Henri à propos de l’évolution du Vieux Lyon ?',
            options: [
              'Que les visiteurs parlent trop bas dans les escaliers',
              'Que la mairie détruise les cours intérieures',
              'Que son immeuble soit fermé aux historiens',
              'Que le quartier perde sa vie ordinaire et devienne un simple décor touristique',
            ],
            correctIndex: 3,
            explanation: 'Il refuse de voir son quartier devenir un « décor figé » sans voisins ni vie quotidienne.',
          },
          {
            prompt: 'Dans l’expression « un décor figé », l’adjectif « figé » signifie :',
            options: [
              'animé et bruyant',
              'immobilisé, privé d’évolution naturelle',
              'fragile et menacé par l’eau',
              'récemment repeint en couleurs vives',
            ],
            correctIndex: 1,
            explanation: '« Figé » désigne quelque chose de statique, comme un musée artificiel sans mouvement vivant.',
          },
        ],
      },
      {
        level: 'C1',
        titleTarget: 'L’Esthétique de la Transmission',
        titlePt: 'A Estética da Transmissão',
        sentences: [
          [
            'À l’automne suivant, Camille est invitée à animer une table ronde lors du festival des métiers d’art et de l’édition.',
            'No outono seguinte, Camille é convidada a mediar uma mesa-redonda durante o festival de ofícios artísticos e edição.',
          ],
          [
            'Le thème choisi interroge la manière dont les villes régionales résistent à l’uniformisation culturelle sans s’enfermer dans le folklore.',
            'O tema escolhido interroga o modo como as cidades regionais resistem à uniformização cultural sem se fechar no folclore.',
          ],
          [
            'Sur scène, elle réunit une relieuse d’art, un chef engagé dans les circuits courts et une chercheuse en design urbain.',
            'No palco, ela reúne uma encadernadora artística, um chef engajado em circuitos curtos e uma pesquisadora em design urbano.',
          ],
          [
            'D’emblée, Camille pose une question exigeante : comment transmettre un savoir-faire lent dans une économie obsédée par l’immédiateté ?',
            'De início, Camille faz uma pergunta exigente: como transmitir um saber-fazer lento em uma economia obcecada pelo imediatismo?',
          ],
          [
            'La relieuse explique que la valeur d’un geste artisanal ne réside pas dans sa rareté snob, mais dans sa durabilité réparable.',
            'A encadernadora explica que o valor de um gesto artesanal não reside em sua raridade esnobe, mas em sua durabilidade reparável.',
          ],
          [
            'Le chef ajoute que la gastronomie lyonnaise s’appauvrit dès qu’elle se contente de répéter des recettes figées pour séduire les guides.',
            'O chef acrescenta que a gastronomia lionesa empobrece assim que se contenta em repetir receitas engessadas para seduzir guias.',
          ],
          [
            'À ses yeux, la fidélité authentique exige au contraire d’écouter les saisons, les sols et les producteurs contemporains.',
            'Aos olhos dele, a fidelidade autêntica exige, ao contrário, ouvir as estações, os solos e os produtores contemporâneos.',
          ],
          [
            'Camille relance le débat en soulignant le parallèle frappant entre cuisine vivante, architecture habitée et presse locale.',
            'Camille relança o debate sublinhando o paralelo marcante entre cozinha viva, arquitetura habitada e imprensa local.',
          ],
          [
            'Dans chacun de ces domaines, la transmission suppose une prise de risque réelle : accepter que l’héritier transforme ce qu’il reçoit.',
            'Em cada um desses domínios, a transmissão supõe assumir um risco real: aceitar que o herdeiro transforme o que recebe.',
          ],
          [
            'Un auditeur dans la salle objecte aussitôt que les jeunes générations n’ont plus les moyens financiers de soutenir ces filières exigeantes.',
            'Um ouvinte na plateia objeta logo em seguida que as novas gerações não têm mais meios financeiros para sustentar essas cadeias exigentes.',
          ],
          [
            'La chercheuse répond avec précision en évoquant les coopératives d’ateliers partagés, les baux solidaires et les commandes publiques responsables.',
            'A pesquisadora responde com precisão evocando cooperativas de ateliês compartilhados, contratos solidários e encomendas públicas responsáveis.',
          ],
          [
            'Le chef rappelle de son côté qu’une cantine scolaire bien approvisionnée peut devenir un levier concret pour les maraîchers locaux.',
            'O chef lembra, por sua vez, que um refeitório escolar bem abastecido pode se tornar uma alavanca concreta para os produtores locais.',
          ],
          [
            'Camille synthétise les échanges avec une clarté remarquable, évitant tout discours moralisateur envers les consommateurs pressés.',
            'Camille sintetiza as trocas com clareza notável, evitando qualquer discurso moralista para com os consumidores apressados.',
          ],
          [
            'Elle rappelle que le goût collectif s’éduque patiemment par l’accès réel et la curiosité, jamais par l’injonction ou la culpabilité.',
            'Ela lembra que o gosto coletivo se educa pacientemente pelo acesso real e pela curiosidade, nunca pela imposição ou pela culpa.',
          ],
          [
            'Avant de clore la rencontre, elle invite le public à visiter les ateliers ouverts dans les cours du quartier tout au long du week-end.',
            'Antes de encerrar o encontro, ela convida o público a visitar os ateliês abertos nos pátios do bairro durante todo o fim de semana.',
          ],
          [
            'Après la séance, plusieurs étudiants en journalisme lui demandent comment construire une voix singulière sans céder à la précipitation médiatique.',
            'Após a sessão, vários estudantes de jornalismo lhe perguntam como construir uma voz singular sem ceder à pressa midiática.',
          ],
          [
            'Elle leur conseille de marcher longuement dans les quartiers périphériques et d’écouter les silences autant que les déclarations officielles.',
            'Ela lhes aconselha caminhar longamente pelos bairros periféricos e escutar os silêncios tanto quanto as declarações oficiais.',
          ],
          [
            'En regagnant les quais de Saône sous les lampadaires dorés, elle mesure avec gratitude le chemin parcouru depuis ses premiers carnets.',
            'Ao voltar ao cais do Saône sob os postes dourados, ela mede com gratidão o caminho percorrido desde seus primeiros cadernos.',
          ],
          [
            'Lyon ne lui apparaît plus comme une étape passagère, mais comme un laboratoire patient où l’exigence devient hospitalité durable.',
            'Lyon não lhe parece mais uma etapa passageira, mas um laboratório paciente onde a exigência se torna hospitalidade duradoura.',
          ],
        ],
        glossary: [
          ['uniformisation', 'padronização / homogeneização', '/ynifɔʁmizasjɔ̃/'],
          ['savoir-faire', 'saber-fazer / perícia prática', '/savwaʁfɛʁ/'],
          ['circuits courts', 'cadeias curtas de produção local', '/siʁkɥi kuʁ/'],
          ['filières', 'setores / cadeias produtivas', '/filjɛʁ/'],
          ['injonction', 'imposição / ordem moral', '/ɛ̃ʒɔ̃ksjɔ̃/'],
          ['quais', 'cais / margens urbanizadas', '/kɛ/'],
        ],
        questions: [
          {
            prompt: 'Selon Camille, quel paradoxe caractérise toute transmission culturelle réussie ?',
            options: [
              'Elle interdit toute modification des techniques anciennes.',
              'Elle exige d’accepter que la génération suivante transforme l’héritage reçu.',
              'Elle dépend exclusivement de la publicité dans les guides touristiques.',
              'Elle doit rester inaccessible au grand public pour garder sa valeur.',
            ],
            correctIndex: 1,
            explanation: 'Camille affirme que la transmission suppose d’accepter « que l’héritier transforme ce qu’il reçoit ».',
          },
          {
            prompt: 'Pourquoi la chercheuse mentionne-t-elle les coopératives d’ateliers et les commandes publiques ?',
            options: [
              'Pour répondre à l’objection sur le manque de moyens des jeunes générations',
              'Pour critiquer le travail des chefs cuisiniers lyonnais',
              'Pour prouver que l’artisanat doit disparaître des centres-villes',
              'Pour limiter le nombre d’étudiants en journalisme',
            ],
            correctIndex: 0,
            explanation: 'Face à la question du coût financier, elle propose des mécanismes collectifs et publics de soutien.',
          },
          {
            prompt: 'Que signifie « l’injonction » dans la phrase « et non par l’injonction ou la culpabilité » ?',
            options: [
              'La liberté totale de choix',
              'L’ordre imposé ou l’obligation morale stricte',
              'La subvention financière directe',
              'L’apprentissage progressif en atelier',
            ],
            correctIndex: 1,
            explanation: 'Une « injonction » est une obligation ou une consigne impérative adressée à autrui.',
          },
        ],
      },
    ],
  ),

  // =========================================================================
  // 4. ITALIAN (it) — Lettere da Bologna
  // =========================================================================
  buildBook(
    'it',
    'Lettere da Bologna',
    'De São Paulo a Bolonha: 5 capítulos progressivos (A1–C1)',
    [
      {
        level: 'A1',
        titleTarget: 'Sotto i Portici',
        titlePt: 'Sob os Pórticos',
        sentences: [
          [
            'Giulia arriva a Bologna in un pomeriggio di pioggia leggera.',
            'Giulia chega a Bolonha em uma tarde de chuva leve.',
          ],
          [
            'Cammina sotto i lunghi portici e non si bagna.',
            'Ela caminha sob os longos pórticos e não se molha.',
          ],
          [
            'In una piccola cartoleria compra un taccuino rosso.',
            'Em uma pequena papelaria, ela compra um caderninho vermelho.',
          ],
          [
            'Poi entra al bar all’angolo e ordina un caffè espresso.',
            'Depois entra no bar da esquina e pede um café expresso.',
          ],
          [
            'La città ha colori caldi, tra il rosso e il giallo.',
            'A cidade tem cores quentes, entre o vermelho e o amarelo.',
          ],
          [
            'Giulia è felice di iniziare il suo corso qui.',
            'Giulia está feliz por iniciar seu curso aqui.',
          ],
        ],
        glossary: [
          ['portici', 'pórticos / galerias cobertas', '/ˈpɔrtitʃi/'],
          ['pioggia', 'chuva', '/ˈpjɔddʒa/'],
          ['cartoleria', 'papelaria', '/kartoleˈria/'],
          ['taccuino', 'caderno de bolso', '/takˈkwino/'],
          ['angolo', 'esquina', '/ˈaŋɡolo/'],
        ],
        questions: [
          {
            prompt: 'Por que Giulia não se molha apesar da chuva?',
            options: [
              'Porque ela pega um táxi até o bar',
              'Porque comprou um guarda-chuva na papelaria',
              'Porque a chuva parou antes de ela sair',
              'Porque caminha sob os longos pórticos da cidade',
            ],
            correctIndex: 3,
            explanation: 'O texto explica: "Cammina sotto i lunghi portici e non si bagna."',
          },
          {
            prompt: 'O que provavelmente motivou a viagem de Giulia a Bolonha?',
            options: [
              'Um curso que ela vai começar na cidade',
              'Uma visita rápida de um dia apenas',
              'Um trabalho em uma fábrica de papel',
              'Um casamento de família',
            ],
            correctIndex: 0,
            explanation: 'A última frase indica que ela está feliz por iniciar seu curso ("iniziare il suo corso qui").',
          },
          {
            prompt: 'A palavra "cartoleria" significa:',
            options: [
              'cafeteria',
              'biblioteca',
              'papelaria',
              'estação de trem',
            ],
            correctIndex: 2,
            explanation: '"Cartoleria" é a loja onde se compram cadernos, canetas e artigos de papel.',
          },
        ],
      },
      {
        level: 'A2',
        titleTarget: 'La Biblioteca dell’Archiginnasio',
        titlePt: 'A Biblioteca do Archiginnasio',
        sentences: [
          [
            'La mattina seguente, Giulia entra nello storico palazzo dell’Archiginnasio.',
            'Na manhã seguinte, Giulia entra no histórico palácio do Archiginnasio.',
          ],
          [
            'Le pareti del cortile sono decorate con centinaia di antichi stemmi universitari.',
            'As paredes do pátio são decoradas com centenas de antigos brasões universitários.',
          ],
          [
            'Trova un posto silenzioso nella sala di lettura e apre i suoi appunti.',
            'Ela encontra um lugar silencioso na sala de leitura e abre suas anotações.',
          ],
          [
            'Dopo due ore di studio, conosce Marco, uno studente di storia dell’arte.',
            'Depois de duas horas de estudo, conhece Marco, um estudante de história da arte.',
          ],
          [
            'Insieme vanno in una trattoria vicina per mangiare tagliatelle fatte a mano.',
            'Juntos vão a uma tratória próxima para comer tagliatelle feitas à mão.',
          ],
          [
            'Marco le consiglia di visitare le sette chiese di Santo Stefano nel pomeriggio.',
            'Marco a aconselha a visitar as sete igrejas de Santo Stefano à tarde.',
          ],
          [
            'Prima di salutarsi, si scambiano il numero per studiare ancora venerdì.',
            'Antes de se despedirem, trocam o número para estudar novamente na sexta-feira.',
          ],
        ],
        glossary: [
          ['cortile', 'pátio interno', '/korˈtile/'],
          ['stemmi', 'brasões / escudos', '/ˈstɛmmi/'],
          ['appunti', 'anotações', '/apˈpunti/'],
          ['fatte a mano', 'feitas à mão', '/ˈfatte a ˈmano/'],
          ['si scambiano', 'trocam entre si', '/si ˈskambjano/'],
        ],
        questions: [
          {
            prompt: 'Quem Giulia conhece após estudar por duas horas?',
            options: [
              'A bibliotecária-chefe do palácio',
              'Marco, um estudante de história da arte',
              'O dono da tratória da esquina',
              'Uma turista brasileira',
            ],
            correctIndex: 1,
            explanation: 'O texto afirma que ela conhece "Marco, uno studente di storia dell’arte".',
          },
          {
            prompt: 'O que a troca de números no final do encontro indica?',
            options: [
              'Que ambos querem manter contato e continuar estudando juntos',
              'Que Giulia esqueceu suas anotações na tratória',
              'Que Marco precisa de ajuda para encontrar o endereço da biblioteca',
              'Que eles não gostaram da comida do restaurante',
            ],
            correctIndex: 0,
            explanation: 'Eles combinam de estudar novamente na sexta-feira ("per studiare ancora venerdì").',
          },
          {
            prompt: 'Na frase "apre i suoi appunti", "appunti" significa:',
            options: [
              'livros raros',
              'documentos de identidade',
              'anotações de estudo',
              'mapas turísticos',
            ],
            correctIndex: 2,
            explanation: '"Appunti" são notas ou apontamentos feitos durante aulas ou leituras.',
          },
        ],
      },
      {
        level: 'B1',
        titleTarget: 'Restauro di un Affresco',
        titlePt: 'Restauro de um Afresco',
        sentences: [
          [
            'Nel mese di novembre, Giulia partecipa a un laboratorio pratico sul restauro di un affresco cinquecentesco.',
            'No mês de novembro, Giulia participa de um laboratório prático sobre o restauro de um afresco do século XVI.',
          ],
          [
            'Il cantiere si trova in una piccola cappella che è rimasta chiusa al pubblico per decenni.',
            'O canteiro fica em uma pequena capela que permaneceu fechada ao público por décadas.',
          ],
          [
            'Prima di toccare l’intonaco, il gruppo deve misurare con attenzione l’umidità dei muri.',
            'Antes de tocar o reboco, o grupo precisa medir com atenção a umidade das paredes.',
          ],
          [
            'La docente spiega che ogni pigmento antico reagisce in modo diverso alla luce e all’acqua.',
            'A docente explica que cada pigmento antigo reage de modo diferente à luz e à água.',
          ],
          [
            'Giulia usa un pennello sottile per togliere la polvere accumulata negli angoli superiori.',
            'Giulia usa um pincel fino para retirar a poeira acumulada nos cantos superiores.',
          ],
          [
            'Mentre lavora sul ponteggio, nota una firma nascosta sotto uno strato di calce.',
            'Enquanto trabalha no andaime, nota uma assinatura escondida sob uma camada de cal.',
          ],
          [
            'Chiama subito la responsabile, che fotografa il dettaglio prima di qualsiasi intervento.',
            'Ela chama imediatamente a responsável, que fotografa o detalhe antes de qualquer intervenção.',
          ],
          [
            'Quella scoperta dimostra quanto sia importante procedere con pazienza e metodo scientifico.',
            'Aquela descoberta demonstra o quanto é importante avançar com paciência e método científico.',
          ],
          [
            'Alla fine della giornata, Giulia scrive nel taccuino rosso che restaurare significa ascoltare con umiltà il lavoro del tempo.',
            'Ao fim do dia, Giulia escreve no caderno vermelho que restaurar significa escutar com humildade o trabalho do tempo.',
          ],
          [
            'Prima di chiudere la cappella, aiuta i compagni a catalogare i campioni di polvere e a coprire i colori esposti.',
            'Antes de fechar a capela, ajuda os colegas a catalogar as amostras de poeira e a cobrir as cores expostas.',
          ],
          [
            'Sente che quel lavoro silenzioso e collettivo le ha insegnato più di molti manuali teorici studiati all’università.',
            'Ela sente que aquele trabalho silencioso e coletivo lhe ensinou mais do que muitos manuais teóricos estudados na universidade.',
          ],
        ],
        glossary: [
          ['intonaco', 'reboco / argamassa da parede', '/inˈtɔnako/'],
          ['pennello', 'pincel', '/penˈnɛllo/'],
          ['ponteggio', 'andaime', '/ponˈteddʒo/'],
          ['strato', 'camada', '/ˈstrato/'],
          ['intervento', 'intervenção', '/interˈvento/'],
        ],
        questions: [
          {
            prompt: 'O que o grupo precisa fazer antes de encostar no reboco do afresco?',
            options: [
              'Aplicar uma nova camada de tinta branca',
              'Medir com atenção a umidade das paredes',
              'Abrir todas as janelas da capela',
              'Remover os andaimes antigos',
            ],
            correctIndex: 1,
            explanation: 'O texto diz que "prima di toccare l’intonaco, il gruppo deve misurare con attenzione l’umidità dei muri".',
          },
          {
            prompt: 'Por que a responsável fotografa a assinatura antes de agir?',
            options: [
              'Para documentar o achado com rigor antes de alterá-lo',
              'Para publicar imediatamente nas redes sociais',
              'Porque o pincel de Giulia danificou a parede',
              'Para apagar a assinatura com cal',
            ],
            correctIndex: 0,
            explanation: 'O episódio ilustra o método científico e o cuidado documental no restauro.',
          },
          {
            prompt: 'A palavra "ponteggio" indica:',
            options: [
              'uma ponte sobre o rio',
              'um tipo de tinta mineral',
              'uma estrutura de andaime para alcançar partes altas',
              'um livro antigo de registros',
            ],
            correctIndex: 2,
            explanation: '"Ponteggio" é o andaime montado para restauradores alcançarem paredes e tetos.',
          },
        ],
      },
      {
        level: 'B2',
        titleTarget: 'La Città Universitaria e il Tempo',
        titlePt: 'A Cidade Universitária e o Tempo',
        sentences: [
          [
            'Con l’arrivo della primavera, Bologna cambia ritmo e riempie le sue piazze di dibattiti fino a tarda sera.',
            'Com a chegada da primavera, Bolonha muda de ritmo e enche suas praças de debates até tarde da noite.',
          ],
          [
            'Giulia attraversa Piazza Maggiore dopo una conferenza sull’accesso libero agli archivi storici.',
            'Giulia atravessa a Piazza Maggiore depois de uma conferência sobre o acesso livre aos arquivos históricos.',
          ],
          [
            'Intorno a lei, studenti di tutto il mondo discutono seduti sui gradini di pietra davanti alla basilica.',
            'Ao redor dela, estudantes do mundo todo discutem sentados nos degraus de pedra diante da basílica.',
          ],
          [
            'La sorprende il contrasto tra l’età quasi millenaria dell’ateneo e l’urgenza delle domande contemporanee.',
            'Surpreende-a o contraste entre a idade quase milenar da universidade e a urgência das perguntas contemporâneas.',
          ],
          [
            'In un bar della zona universitaria, lei e Marco confrontano due visioni diverse della cultura pubblica.',
            'Em um bar da região universitária, ela e Marco comparam duas visões diferentes da cultura pública.',
          ],
          [
            'Marco sostiene che la digitalizzazione immediata rischi di banalizzare opere che richiedono silenzio e presenza fisica.',
            'Marco sustenta que a digitalização imediata corre o risco de banalizar obras que exigem silêncio e presença física.',
          ],
          [
            'Giulia replica che chiudere gli archivi dietro permessi rigidi esclude ricercatori privi di risorse per viaggiare.',
            'Giulia replica que fechar os arquivos atrás de permissões rígidas exclui pesquisadores sem recursos para viajar.',
          ],
          [
            'La conversazione si fa appassionata, ma entrambi ascoltano le ragioni dell’altro senza cercare una vittoria dialettica facile.',
            'A conversa se torna apaixonada, mas ambos ouvem as razões do outro sem buscar uma vitória dialética fácil.',
          ],
          [
            'Marco ricorda l’emozione irripetibile di sfogliare un manoscritto medievale in una sala silenziosa illuminata dal sole invernale.',
            'Marco lembra a emoção irrepetível de folhear um manuscrito medieval em uma sala silenciosa iluminada pelo sol de inverno.',
          ],
          [
            'Giulia riconosce il valore di quell’esperienza, ma insiste sul fatto che le copie aperte permettono a studenti lontani di preparare ricerche serie.',
            'Giulia reconhece o valor dessa experiência, mas insiste no fato de que as cópias abertas permitem a estudantes distantes preparar pesquisas sérias.',
          ],
          [
            'Alla fine concordano su un punto cruciale: la tecnologia funziona bene solo quando accompagna l’educazione critica e il tempo lento dello studio.',
            'Ao final concordam sobre um ponto crucial: a tecnologia funciona bem apenas quando acompanha a educação crítica e o tempo lento do estudo.',
          ],
          [
            'Tornando verso casa lungo via Zamboni, Giulia osserva le locandine di concerti, mostre indipendenti e assemblee studentesche.',
            'Voltando para casa pela via Zamboni, Giulia observa os cartazes de shows, exposições independentes e assembleias estudantis.',
          ],
          [
            'Capisce che la vitalità della città non dipende dalla nostalgia immobile del passato, bensì dalla discussione aperta sul presente.',
            'Ela entende que a vitalidade da cidade não depende da nostalgia imóvel do passado, mas da discussão aberta sobre o presente.',
          ],
          [
            'Anche i muri antichi e i portici di mattoni sembrano respirare attraverso i pensieri nuovi di chi li attraversa ogni giorno.',
            'Até os muros antigos e os pórticos de tijolos parecem respirar por meio dos pensamentos novos de quem os atravessa todo dia.',
          ],
          [
            'Giulia riprende il taccuino rosso, ormai quasi pieno di citazioni e domande, e abbozza con sicurezza la struttura della sua tesi finale.',
            'Giulia retoma o caderno vermelho, agora quase cheio de citações e perguntas, e esboça com segurança a estrutura de sua tese final.',
          ],
          [
            'Non è più soltanto un’ospite curiosa arrivata da lontano, ma una voce partecipe e rispettata di questa comunità intellettuale.',
            'Ela não é mais apenas uma hóspede curiosa chegada de longe, mas uma voz participante e respeitada dessa comunidade intelectual.',
          ],
        ],
        glossary: [
          ['gradini', 'degraus', '/ɡraˈdini/'],
          ['ateneo', 'universidade / instituição acadêmica', '/ateˈnɛo/'],
          ['banalizzare', 'banalizar / simplificar demais', '/banalidˈdzare/'],
          ['locandine', 'cartazes / pôsteres', '/lokanˈdine/'],
          ['bensì', 'mas sim / pelo contrário', '/benˈsi/'],
          ['abbozza', 'esboça / rascunha', '/abˈbɔttsa/'],
        ],
        questions: [
          {
            prompt: 'Quale preoccupazione esprime Marco riguardo alla digitalizzazione degli archivi?',
            options: [
              'Che i file digitali costino troppo per le biblioteche',
              'Che possa banalizzare opere che richiedono attenzione lenta e presenza fisica',
              'Che gli studenti smettano di frequentare Piazza Maggiore',
              'Che i ricercatori stranieri non conoscano l’italiano',
            ],
            correctIndex: 1,
            explanation: 'Marco teme che la digitalizzazione immediata banalizzi opere legate al silenzio e alla presenza.',
          },
          {
            prompt: 'Su quale principio trovano infine un accordo Giulia e Marco?',
            options: [
              'Che tutti gli archivi debbano restare chiusi al pubblico',
              'Che i concerti studenteschi siano più importanti della ricerca',
              'Che la tecnologia è utile se sostenuta da un’educazione critica',
              'Che nessuno debba viaggiare per consultare documenti',
            ],
            correctIndex: 2,
            explanation: 'Concordano sul fatto che la tecnologia funziona bene solo quando accompagna l’educazione critica.',
          },
          {
            prompt: 'Nel testo, la congiunzione «bensì» introduce:',
            options: [
              'una correzione o contrapposizione rispetto a ciò che è stato negato prima',
              'una data precisa del passato',
              'un dubbio irrisolto',
              'un elenco di edifici storici',
            ],
            correctIndex: 0,
            explanation: '«Non dipende da X, bensì da Y» contrappone e precisa l’affermazione precedente.',
          },
        ],
      },
      {
        level: 'C1',
        titleTarget: 'Etica della Conservazione',
        titlePt: 'Ética da Conservação',
        sentences: [
          [
            'Nel giugno successivo, Giulia presenta la propria ricerca conclusiva in un seminario internazionale sulla tutela del patrimonio.',
            'No junho seguinte, Giulia apresenta sua pesquisa conclusiva em um seminário internacional sobre a proteção do patrimônio.',
          ],
          [
            'Il suo intervento affronta una questione delicata: fino a che punto la ricostruzione digitale può sostituire la materia ferita?',
            'Sua fala enfrenta uma questão delicada: até que ponto a reconstrução digital pode substituir a matéria ferida?',
          ],
          [
            'Mostra due immagini dello stesso affresco: una lacuna autentica consolidata e una simulazione cromatica generata al computer.',
            'Ela mostra duas imagens do mesmo afresco: uma lacuna autêntica consolidada e uma simulação cromática gerada por computador.',
          ],
          [
            'Spiega che il modello virtuale offre al pubblico una lettura immediata della composizione perduta senza alterare l’originale.',
            'Explica que o modelo virtual oferece ao público uma leitura imediata da composição perdida sem alterar o original.',
          ],
          [
            'Tuttavia, avverte che l’illusione di completezza rischia di cancellare la traccia storica dell’usura e degli eventi traumatici.',
            'Contudo, adverte que a ilusão de completude corre o risco de apagar o rastro histórico do desgaste e dos eventos traumáticos.',
          ],
          [
            'Richiamando i principi del restauro critico novecentesco, difende la leggibilità onesta di ogni aggiunta contemporanea.',
            'Retomando os princípios do restauro crítico do século XX, defende a legibilidade honesta de cada acréscimo contemporâneo.',
          ],
          [
            'Un docente ospite le chiede se questa cautela non renda alcune opere troppo frammentarie per i visitatori non specialisti.',
            'Um docente convidado lhe pergunta se essa cautela não torna certas obras fragmentárias demais para visitantes não especialistas.',
          ],
          [
            'Giulia risponde che sottovalutare la sensibilità del pubblico costituisce un errore culturale prima ancora che tecnico.',
            'Giulia responde que subestimar a sensibilidade do público constitui um erro cultural antes mesmo de ser técnico.',
          ],
          [
            'Propone invece pannelli trasparenti, proiezioni reversibili e schede accessibili che invitino lo spettatore a immaginare senza essere ingannato.',
            'Propõe, em vez disso, painéis transparentes, projeções reversíveis e fichas acessíveis que convidem o espectador a imaginar sem ser enganado.',
          ],
          [
            'Aggiunge che proprio l’incompletezza visibile educa lo sguardo a riconoscere la fragilità condivisa delle opere umane nel tempo.',
            'Acrescenta que justamente a incompletude visível educa o olhar para reconhecer a fragilidade compartilhada das obras humanas no tempo.',
          ],
          [
            'La sua argomentazione unisce rigore filologico, esperienza diretta di cantiere e attenzione concreta all’accessibilità museale contemporanea.',
            'Sua argumentação une rigor filológico, experiência direta de canteiro e atenção concreta à acessibilidade museológica contemporânea.',
          ],
          [
            'Una giovane archivista chiede inoltre come documentare le decisioni prese oggi affinché i restauratori futuri comprendano ogni scelta.',
            'Uma jovem arquivista pergunta ainda como documentar as decisões tomadas hoje para que futuros restauradores compreendam cada escolha.',
          ],
          [
            'Giulia illustra un protocollo aperto che associa fotografie ad alta risoluzione, analisi chimiche e note critiche consultabili pubblicamente.',
            'Giulia ilustra um protocolo aberto que associa fotografias em alta resolução, análises químicas e notas críticas consultáveis publicamente.',
          ],
          [
            'In prima fila, la sua relatrice annuisce con evidente soddisfazione mentre altri colleghi prendono appunti fitti sui loro quaderni.',
            'Na primeira fila, sua orientadora assente com evidente satisfação enquanto outros colegas fazem anotações densas em seus cadernos.',
          ],
          [
            'Al termine della sessione, Marco le porge un caffè e osserva che la sua voce ora suona autorevole anche nei dettagli tecnici più sottili.',
            'Ao término da sessão, Marco lhe entrega um café e observa que sua voz agora soa autorizada mesmo nos detalhes técnicos mais sutis.',
          ],
          [
            'Uscendo nel chiostro illuminato dal sole estivo, Giulia ripensa alla pioggia leggera del primo giorno sotto i portici bolognesi.',
            'Saindo para o claustro iluminado pelo sol de verão, Giulia relembra a chuva leve do primeiro dia sob os pórticos bolonheses.',
          ],
          [
            'Ogni scelta lessicale, proprio come ogni pennellata di restauro, richiede misura, trasparenza e rispetto per chi verrà dopo.',
            'Cada escolha lexical, assim como cada pincelada de restauro, exige medida, transparência e respeito por quem virá depois.',
          ],
          [
            'Prima di partire per un nuovo incarico di ricerca a Firenze, lascia un messaggio di gratitudine nella bacheca del laboratorio.',
            'Antes de partir para um novo trabalho de pesquisa em Florença, deixa uma mensagem de gratidão no mural do laboratório.',
          ],
          [
            'Bologna rimane dentro il suo metodo di lavoro come una lezione permanente di equilibrio tra memoria, critica e futuro.',
            'Bolonha permanece dentro de seu método de trabalho como uma lição permanente de equilíbrio entre memória, crítica e futuro.',
          ],
          [
            'Sul treno verso la Toscana, apre il taccuino nuovo consapevole che ogni restauro ben riuscito custodisce insieme il visibile e l’invisibile.',
            'No trem rumo à Toscana, ela abre o caderno novo ciente de que todo restauro bem-sucedido guarda juntos o visível e o invisível.',
          ],
        ],
        glossary: [
          ['tutela', 'proteção / salvaguarda', '/tuˈtɛla/'],
          ['lacuna', 'lacuna / parte faltante', '/laˈkuna/'],
          ['usura', 'desgaste pelo tempo', '/uˈzura/'],
          ['leggibilità', 'legibilidade / clareza de leitura', '/leddʒibiliˈta/'],
          ['relatrice', 'orientadora acadêmica', '/relaˈtritʃe/'],
          ['chiostro', 'claustro / pátio cercado por colunas', '/ˈkjɔstro/'],
        ],
        questions: [
          {
            prompt: 'Quale rischio segnala Giulia quando la ricostruzione digitale crea un’illusione di completezza?',
            options: [
              'Che i visitatori dimentichino i nomi degli artisti del Novecento',
              'Che si cancelli la testimonianza storica del tempo e del deterioramento',
              'Che i musei chiudano i propri laboratori fisici',
              'Che le fotografie perdano risoluzione cromatica',
            ],
            correctIndex: 1,
            explanation: 'Avverte che l’illusione di completezza può cancellare la traccia storica dell’usura e degli eventi subiti.',
          },
          {
            prompt: 'Come risponde Giulia all’obiezione che le opere frammentarie risultino difficili per il pubblico?',
            options: [
              'Sostenendo che solo gli specialisti dovrebbero entrare nelle cappelle',
              'Accettando di ridipingere completamente gli affreschi danneggiati',
              'Eliminando qualsiasi spiegazione scritta accanto alle opere',
              'Proponendo strumenti trasparenti che stimolino l’immaginazione senza ingannare lo spettatore',
            ],
            correctIndex: 3,
            explanation: 'Difende il pubblico e propone pannelli trasparenti e schede chiare per accompagnare la visione onesta.',
          },
          {
            prompt: 'Che cosa indica il termine «lacuna» nel contesto del restauro descritto?',
            options: [
              'Un laghetto artificiale nel giardino del chiostro',
              'Una pausa nella presentazione orale',
              'Una zona dell’opera dove la pittura originale è andata perduta',
              'Un errore grammaticale nella tesi di laurea',
            ],
            correctIndex: 2,
            explanation: 'Nel restauro, una «lacuna» è una parte mancante dello strato pittorico originale.',
          },
        ],
      },
    ],
  ),

  // =========================================================================
  // 5. GERMAN (de) — Berliner Notizen
  // =========================================================================
  buildBook(
    'de',
    'Berliner Notizen',
    'De Curitiba a Berlim: 5 capítulos progressivos (A1–C1)',
    [
      {
        level: 'A1',
        titleTarget: 'Ankunft am Hauptbahnhof',
        titlePt: 'Chegada à Estação Central',
        sentences: [
          [
            'Jonas kommt am Abend am Berliner Hauptbahnhof an.',
            'Jonas chega à noite à Estação Central de Berlim.',
          ],
          [
            'Der Bahnhof ist modern, hell und sehr groß.',
            'A estação é moderna, clara e muito grande.',
          ],
          [
            'Er kauft eine Fahrkarte für die S-Bahn am Automaten.',
            'Ele compra um bilhete para o trem urbano na máquina.',
          ],
          [
            'Nach zwanzig Minuten findet er sein Hostel in Kreuzberg.',
            'Depois de vinte minutos, ele encontra seu hostel em Kreuzberg.',
          ],
          [
            'An der Ecke kauft er eine warme Brezel.',
            'Na esquina, ele compra um pretzel quentinho.',
          ],
          [
            'Jonas ist müde, aber glücklich über den Start.',
            'Jonas está cansado, mas feliz com o começo.',
          ],
        ],
        glossary: [
          ['Hauptbahnhof', 'estação central', '/ˈhaʊ̯ptˌbaːnhoːf/'],
          ['Fahrkarte', 'bilhete / passagem', '/ˈfaːɐ̯ˌkaʁtə/'],
          ['Automaten', 'máquina automática', '/aʊ̯toˈmaːtn̩/'],
          ['Ecke', 'esquina', '/ˈɛkə/'],
          ['müde', 'cansado', '/ˈmyːdə/'],
        ],
        questions: [
          {
            prompt: 'Onde Jonas compra sua passagem de trem?',
            options: [
              'Com um motorista de táxi',
              'Na máquina automática da estação',
              'Na recepção do hostel',
              'Na padaria da esquina',
            ],
            correctIndex: 1,
            explanation: 'O texto diz: "Er kauft eine Fahrkarte für die S-Bahn am Automaten."',
          },
          {
            prompt: 'Em que período do dia Jonas chega a Berlim?',
            options: [
              'De manhã bem cedo',
              'Ao meio-dia',
              'À noite',
              'Na madrugada de domingo',
            ],
            correctIndex: 2,
            explanation: '"Am Abend" indica que ele chega no início da noite.',
          },
          {
            prompt: 'A palavra "Fahrkarte" significa:',
            options: [
              'cartão postal',
              'mapa da cidade',
              'chave do quarto',
              'bilhete de transporte',
            ],
            correctIndex: 3,
            explanation: '"Fahrkarte" é o bilhete usado para viajar de trem, metrô ou ônibus.',
          },
        ],
      },
      {
        level: 'A2',
        titleTarget: 'Ein Fahrrad für den Sommer',
        titlePt: 'Uma Bicicleta para o Verão',
        sentences: [
          [
            'Am Sonntag besucht Jonas den großen Flohmarkt im Mauerpark.',
            'No domingo, Jonas visita o grande mercado de pulgas no Mauerpark.',
          ],
          [
            'Er sucht ein gebrauchtes Fahrrad für seinen Weg zur Arbeit.',
            'Ele procura uma bicicleta usada para seu caminho até o trabalho.',
          ],
          [
            'Bei einem älteren Mann entdeckt er ein blaues Stadtrad mit Gepäckträger.',
            'Com um senhor mais velho, ele descobre uma bicicleta urbana azul com bagageiro.',
          ],
          [
            'Jonas testet die Bremsen und prüft das Licht am Lenker.',
            'Jonas testa os freios e confere a luz no guidão.',
          ],
          [
            'Sie einigen sich freundlich auf einen fairen Preis.',
            'Eles entram em acordo amigável sobre um preço justo.',
          ],
          [
            'Kurz darauf fährt er langsam entlang des Kanals nach Hause.',
            'Logo depois, ele pedala devagar ao longo do canal para casa.',
          ],
          [
            'Die warmen Sonnenstrahlen zeigen ihm, wie grün und ruhig die Stadt im Sommer wirkt.',
            'Os raios quentes de sol mostram a ele como a cidade parece verde e tranquila no verão.',
          ],
          [
            'Am Abend stellt Jonas das Rad sicher in den Innenhof und freut sich auf den Montag.',
            'À noite, Jonas guarda a bicicleta com segurança no pátio interno e fica animado para a segunda-feira.',
          ],
        ],
        glossary: [
          ['Flohmarkt', 'mercado de pulgas / feira de usados', '/ˈfloːˌmaʁkt/'],
          ['gebrauchtes', 'usado / de segunda mão', '/ɡəˈbʁaʊ̯xtəs/'],
          ['Bremsen', 'freios', '/ˈbʁɛmzn̩/'],
          ['Lenker', 'guidão', '/ˈlɛŋkɐ/'],
          ['entlang', 'ao longo de', '/ɛntˈlaŋ/'],
        ],
        questions: [
          {
            prompt: 'Para que Jonas quer comprar uma bicicleta?',
            options: [
              'Para participar de uma corrida profissional',
              'Para viajar para outra cidade no inverno',
              'Para vender na semana seguinte',
              'Para fazer seu trajeto até o trabalho',
            ],
            correctIndex: 3,
            explanation: 'O texto diz que ele procura a bicicleta "für seinen Weg zur Arbeit".',
          },
          {
            prompt: 'O que a checagem dos freios e da luz mostra sobre Jonas?',
            options: [
              'Que ele é cuidadoso e verifica a segurança antes de comprar',
              'Que ele não confia em ninguém em Berlim',
              'Que a bicicleta estava completamente quebrada',
              'Que ele é mecânico profissional',
            ],
            correctIndex: 0,
            explanation: 'Testar freios e luz demonstra atenção prática à segurança e ao estado do produto.',
          },
          {
            prompt: 'A palavra "Flohmarkt" refere-se a:',
            options: [
              'uma loja de bicicletas novas',
              'um parque fechado para esportes',
              'uma feira ao ar livre de objetos usados',
              'um supermercado de bairro',
            ],
            correctIndex: 2,
            explanation: '"Flohmarkt" significa mercado de pulgas / feira de itens usados.',
          },
        ],
      },
      {
        level: 'B1',
        titleTarget: 'Das Projekt im Coworking-Space',
        titlePt: 'O Projeto no Espaço de Coworking',
        sentences: [
          [
            'Im September beginnt Jonas einen Vertrag als UX-Designer in einem Coworking-Space in Mitte.',
            'Em setembro, Jonas começa um contrato como designer de UX em um espaço de coworking em Mitte.',
          ],
          [
            'Sein Team entwickelt eine Anwendung, die kleinen Betrieben hilft, ihren Stromverbrauch zu senken.',
            'Sua equipe desenvolve um aplicativo que ajuda pequenas empresas a reduzir seu consumo de energia.',
          ],
          [
            'Schon in der ersten Woche fällt ihm auf, dass die Navigation für neue Nutzer zu kompliziert ist.',
            'Logo na primeira semana, ele percebe que a navegação para novos usuários está complicada demais.',
          ],
          [
            'Viele Grafiken zeigen zwar präzise Zahlen, aber kaum klare Handlungsempfehlungen.',
            'Muitos gráficos mostram números precisos, mas quase nenhuma recomendação clara de ação.',
          ],
          [
            'Jonas skizziert neue Entwürfe und führt kurze Interviews mit zwei Cafébesitzern in der Nähe.',
            'Jonas esboça novos protótipos e conduz entrevistas curtas com dois donos de café da região.',
          ],
          [
            'Ihre Rückmeldungen zeigen sofort, welche Begriffe im Alltag unverständlich bleiben.',
            'O retorno deles mostra imediatamente quais termos continuam incompreensíveis no dia a dia.',
          ],
          [
            'Beim nächsten Teamtreffen präsentiert er einen ruhigen, übersichtlichen Prototyp mit klaren Farben und kurzen Sätzen.',
            'Na reunião seguinte da equipe, ele apresenta um protótipo calmo e bem organizado com cores claras e frases curtas.',
          ],
          [
            'Die Entwickler freuen sich, weil der neue Aufbau weniger komplexe Ausnahmen im Code erfordert und schneller lädt.',
            'Os desenvolvedores ficam satisfeitos, pois a nova estrutura exige menos exceções complexas no código e carrega mais rápido.',
          ],
          [
            'Nach der Präsentation trinken alle gemeinsam Tee auf der Dachterrasse und besprechen die nächsten Aufgaben.',
            'Depois da apresentação, todos tomam chá juntos no terraço do prédio e conversam sobre as próximas tarefas.',
          ],
          [
            'Am Nachmittag schickt eine der Cafébesitzerinnen eine begeisterte Nachricht, weil sie die neue Übersicht sofort versteht.',
            'À tarde, uma das donas de café envia uma mensagem entusiasmada, pois entende a nova visão geral imediatamente.',
          ],
          [
            'Jonas merkt, dass gutes Design oft darin besteht, Unnötiges mutig wegzulassen und echte Nutzer ernst zu nehmen.',
            'Jonas percebe que bom design muitas vezes consiste em retirar com coragem o que é desnecessário e levar usuários reais a sério.',
          ],
        ],
        glossary: [
          ['Stromverbrauch', 'consumo de energia elétrica', '/ˈʃtʁoːmfɛɐ̯ˌbʁaʊ̯x/'],
          ['Handlungsempfehlungen', 'recomendações de ação', '/ˈhandlʊŋsʔɛmpˌfeːlʊŋən/'],
          ['Entwürfe', 'esboços / projetos preliminares', '/ɛntˈvʏʁfə/'],
          ['übersichtlich', 'claro / bem organizado visualmente', '/ˈyːbɐzɪçtlɪç/'],
          ['wegzulassen', 'omitir / deixar de fora', '/ˈvɛkt͡suˌlasn̩/'],
        ],
        questions: [
          {
            prompt: 'Qual problema principal Jonas identifica na primeira versão do aplicativo?',
            options: [
              'Os números mostrados estavam todos errados',
              'A navegação era complexa e faltavam recomendações claras para o usuário agir',
              'O aplicativo não abria em computadores',
              'Os donos de café não queriam economizar energia',
            ],
            correctIndex: 1,
            explanation: 'Ele nota que a navegação é complicada e os gráficos têm números sem recomendações claras.',
          },
          {
            prompt: 'Por que os desenvolvedores aprovaram o novo protótipo de Jonas?',
            options: [
              'Porque simplificou a estrutura e reduziu exceções complexas no código',
              'Porque ele removeu todas as telas do aplicativo',
              'Porque ele prometeu programar tudo sozinho',
              'Porque o projeto foi adiado para o ano seguinte',
            ],
            correctIndex: 0,
            explanation: 'O texto informa que a nova estrutura "weniger komplexe Ausnahmen erfordert".',
          },
          {
            prompt: 'O adjetivo "übersichtlich" descreve algo que é:',
            options: [
              'escuro e apertado',
              'muito caro para produzir',
              'claro, organizado e fácil de compreender',
              'cheio de cores brilhantes',
            ],
            correctIndex: 2,
            explanation: '"Übersichtlich" significa claro, bem estruturado e fácil de visualizar.',
          },
        ],
      },
      {
        level: 'B2',
        titleTarget: 'Zwischen Wandel und Erinnerung',
        titlePt: 'Entre Transformação e Memória',
        sentences: [
          [
            'Im Laufe des Jahres beginnt Jonas, sich intensiver mit der schnellen Veränderung seines Viertels zu beschäftigen.',
            'Ao longo do ano, Jonas começa a se interessar mais intensamente pela rápida transformação de seu bairro.',
          ],
          [
            'Wo früher alte Werkstätten standen, entstehen heute verglaste Büros und teure Eigentumswohnungen.',
            'Onde antes ficavam antigas oficinas, surgem hoje escritórios envidraçados e apartamentos caros.',
          ],
          [
            'Gleichzeitig verwandeln engagierte Nachbargruppen brachliegende Flächen in offene Gemeinschaftsgärten und Kulturorte.',
            'Ao mesmo tempo, grupos engajados de moradores transformam terrenos ociosos em hortas comunitárias abertas e espaços culturais.',
          ],
          [
            'Für ein kleines Stadtmagazin interviewt Jonas eine Stadtplanerin, die seit zwanzig Jahren in Berlin arbeitet.',
            'Para uma pequena revista urbana, Jonas entrevista uma urbanista que trabalha em Berlim há vinte anos.',
          ],
          [
            'Sie erklärt ihm, dass Berlins kreative Anziehungskraft historisch auf bezahlbaren Nischen beruhte.',
            'Ela explica a ele que o poder de atração criativo de Berlim historicamente se baseou em nichos acessíveis.',
          ],
          [
            'Wenn Künstlerinnen, Handwerker und soziale Projekte verdrängt werden, verliert die Stadt ihren eigenen Charakter.',
            'Quando artistas, artesãos e projetos sociais são deslocados, a cidade perde seu próprio caráter.',
          ],
          [
            'Doch sie warnt auch vor einfacher Schwarz-Weiß-Malerei: Neue Wohnungen werden angesichts des starken Wachstums der Stadt dringend gebraucht.',
            'Mas ela também alerta contra visões simplistas em preto e branco: novas moradias são urgentemente necessárias diante do forte crescimento da cidade.',
          ],
          [
            'Die eigentliche politische Aufgabe bestehe darin, bezahlbare Mieten rechtlich und langfristig für Familien und Kulturschaffende abzusichern.',
            'A verdadeira tarefa política consiste em garantir aluguéis acessíveis jurídica e duradouramente para famílias e trabalhadores da cultura.',
          ],
          [
            'Sie verweist auf genossenschaftliche Modelle, bei denen Bewohner gemeinsam Verantwortung übernehmen und Spekulation dauerhaft begrenzt bleibt.',
            'Ela aponta para modelos cooperativos em que moradores assumem responsabilidade juntos e a especulação permanece limitada de forma duradoura.',
          ],
          [
            'Während des intensiven Gesprächs erkennt Jonas deutliche Parallelen zu Diskussionen, die er aus brasilianischen Großstädten kennt.',
            'Durante a conversa intensa, Jonas reconhece paralelos claros com discussões que conhece de grandes cidades brasileiras.',
          ],
          [
            'Auf dem Rückweg hält er an einem ehemaligen Bahngelände an, auf dem nun junge Birken zwischen alten Gleisen wachsen.',
            'No caminho de volta, ele para em um antigo terreno ferroviário onde agora crescem jovens bétulas entre os velhos trilhos.',
          ],
          [
            'Er fotografiert das leise Nebeneinander von industrieller Vergangenheit, spontaner Natur und lebendiger Gegenwart.',
            'Ele fotografa a convivência silenciosa entre o passado industrial, a natureza espontânea e o presente vivo.',
          ],
          [
            'Ein älterer Nachbar kommt mit seinem Hund vorbei und erzählt, wie die Anwohner diesen Park vor Jahren gegen Baupläne verteidigt haben.',
            'Um vizinho mais velho passa com seu cachorro e conta como os moradores defenderam esse parque anos atrás contra planos de construção.',
          ],
          [
            'Abends fasst er seine Eindrücke in einem präzisen Artikel zusammen, der bewusst Raum für offene Widersprüche lässt.',
            'À noite, ele resume suas impressões em um artigo preciso que deixa conscientemente espaço para contradições abertas.',
          ],
          [
            'Sein Deutsch klingt noch nicht fehlerfrei, trägt aber inzwischen Genauigkeit, Rhythmus und eigene Haltung.',
            'Seu alemão ainda não soa livre de erros, mas já carrega precisão, ritmo e postura própria.',
          ],
          [
            'Die Redakteurin schreibt ihm kurz zurück, dass genau diese neugierige und respektvolle Distanz dem Heft gefehlt habe.',
            'A editora responde brevemente dizendo que exatamente esse olhar curioso e respeitoso faltava à revista.',
          ],
          [
            'Beim nächsten Kaffeetreffen in Neukölln lädt sie ihn bereits ein, eine dreiteilige Serie über wandelbare Quartiere vorzubereiten.',
            'No encontro seguinte para um café em Neukölln, ela já o convida a preparar uma série em três partes sobre bairros em transformação.',
          ],
        ],
        glossary: [
          ['Werkstätten', 'oficinas', '/ˈvɛʁkˌʃtɛtn̩/'],
          ['brachliegende', 'ociosos / abandonados', '/ˈbʁaːxˌliːɡn̩də/'],
          ['verdrängt', 'deslocados / expulsos', '/fɛɐ̯ˈdʁɛŋt/'],
          ['langfristig', 'a longo prazo', '/ˈlaŋˌfʁɪstɪç/'],
          ['Gleisen', 'trilhos de trem', '/ˈɡlaɪ̯zn̩/'],
          ['Haltung', 'postura / posicionamento', '/ˈhaltʊŋ/'],
        ],
        questions: [
          {
            prompt: 'Worauf beruhte laut der Stadtplanerin historisch Berlins kreative Anziehungskraft?',
            options: [
              'Auf besonders hohen Bürotürmen im Stadtzentrum',
              'Auf bezahlbaren Freiräumen und Nischen für vielfältige Projekte',
              'Auf strengen Bauverboten in allen Bezirken',
              'Auf staatlichen Preisen für Fotografen',
            ],
            correctIndex: 1,
            explanation: 'Sie betont, dass Berlins Anziehungskraft auf bezahlbaren Nischen beruhte.',
          },
          {
            prompt: 'Warum lehnt die Stadtplanerin eine einfache „Schwarz-Weiß-Malerei“ ab?',
            options: [
              'Weil einerseits Schutz vor Verdrängung nötig ist, andererseits aber tatsächlich neue Wohnungen gebraucht werden',
              'Weil niemand mehr in die Stadt ziehen möchte',
              'Weil alte Bahngelände sofort abgerissen werden sollten',
              'Weil Magazine keine politischen Themen drucken dürfen',
            ],
            correctIndex: 0,
            explanation: 'Sie verbindet die Kritik an Verdrängung mit der Anerkennung des realen Bedarfs an neuem Wohnraum.',
          },
          {
            prompt: 'Was bedeutet „verdrängt werden“ im Zusammenhang mit Stadtvierteln?',
            options: [
              'Durch steigende Kosten gezwungen sein, das Viertel zu verlassen',
              'Finanziell durch die Stadt gefördert werden',
              'In größere Werkstätten umziehen',
              'Von Touristen begeistert fotografiert werden',
            ],
            correctIndex: 0,
            explanation: '„Verdrängt werden“ beschreibt das Herausdrängen von Bewohnern oder Projekten durch steigende Mieten.',
          },
        ],
      },
      {
        level: 'C1',
        titleTarget: 'Digitale Souveränität und Öffentlichkeit',
        titlePt: 'Soberania Digital e Esfera Pública',
        sentences: [
          [
            'Ein weiteres Jahr später moderiert Jonas eine Podiumsdiskussion in einem gut besuchten Forum nahe der Spree.',
            'Mais um ano depois, Jonas modera um painel de discussão em um fórum bem frequentado perto do rio Spree.',
          ],
          [
            'Auf der Bühne sitzen eine erfahrene Informatikerin aus einer Forschungsgruppe, ein engagierter Kommunalpolitiker und eine Juristin für Datenschutzrecht.',
            'No palco estão sentados uma cientista da computação experiente de um grupo de pesquisa, um político municipal engajado e uma jurista de proteção de dados.',
          ],
          [
            'Das gemeinsame Thema des Abends lautet, wie digitale Infrastruktur als verlässliches, langfristig überprüfbares öffentliches Gut gestaltet werden kann.',
            'O tema comum da noite é como a infraestrutura digital pode ser estruturada como um bem público confiável e verificável a longo prazo.',
          ],
          [
            'Jonas eröffnet den Abend mit einer knappen, eindringlichen Beobachtung aus seinem Designalltag über unsichtbare Abhängigkeiten in städtischen Diensten.',
            'Jonas abre a noite com uma observação concisa e marcante de seu cotidiano de design sobre dependências invisíveis em serviços urbanos.',
          ],
          [
            'Wenn kommunale Dienste ausschließlich auf geschlossenen Plattformen laufen, verliert die demokratische Verwaltung langfristig ihre eigene Handlungsfähigkeit und Kostensicherheit.',
            'Quando serviços municipais rodam exclusivamente em plataformas fechadas, a administração democrática perde a longo prazo sua própria capacidade de agir e previsibilidade de custos.',
          ],
          [
            'Der Politiker wendet ein, dass offene Alternativen im Alltag oft als umständlicher wahrgenommen werden als kommerzielle Produkte.',
            'O político objeta que alternativas abertas são frequentemente percebidas no dia a dia como mais complicadas do que produtos comerciais.',
          ],
          [
            'Anstatt diesen Einwand abzutun, lenkt Jonas ihn produktiv auf die Verantwortung von Gestaltung und Bedienbarkeit.',
            'Em vez de descartar essa objeção, Jonas a direciona produtivamente para a responsabilidade de design e usabilidade.',
          ],
          [
            'Die Informatikerin bestätigt, dass offene Standards nur dann breite Akzeptanz finden, wenn ihre Oberfläche konsequent vom Menschen her gedacht wird.',
            'A cientista da computação confirma que padrões abertos só ganham ampla aceitação quando sua interface é pensada com rigor a partir das pessoas.',
          ],
          [
            'Die Juristin ergänzt nachdrücklich, dass algorithmische Transparenz im öffentlichen Sektor keine akademische Spielerei sei, sondern unverzichtbare Voraussetzung demokratischer Kontrolle durch die Bürger.',
            'A jurista acrescenta enfaticamente que transparência algorítmica no setor público não é capricho acadêmico, mas condição indispensável do controle democrático pelos cidadãos.',
          ],
          [
            'Im Publikumsgespräch fragt eine Lehrerin nachdenklich, wie Schulen Kinder auf diese Themen vorbereiten können, ohne sie technisch zu überfordern.',
            'Na conversa com a plateia, uma professora pergunta reflexivamente como as escolas podem preparar crianças para esses temas sem sobrecarregá-las tecnicamente.',
          ],
          [
            'Jonas bittet jede Person auf dem Podium um eine konkrete, überprüfbare Maßnahme für das kommende Haushaltsjahr.',
            'Jonas pede a cada pessoa no painel uma medida concreta e verificável para o próximo ano orçamentário.',
          ],
          [
            'Die Informatikerin schlägt offene Dokumentationswerkstätten für Schulen vor, während die Juristin verpflichtende Prüfkriterien für neue Software nennt.',
            'A cientista da computação sugere oficinas abertas de documentação para escolas, enquanto a jurista cita critérios obrigatórios de auditoria para novos softwares.',
          ],
          [
            'Dadurch bleibt die Debatte nicht im Grundsätzlichen stecken, sondern mündet in konkrete Schritte für Verwaltung und Zivilgesellschaft.',
            'Com isso, o debate não fica preso a princípios abstratos, mas desemboca em passos concretos para administração e sociedade civil.',
          ],
          [
            'Nach dem offiziellen Ende bleiben zahlreiche Zuhörer noch lange im hellen Foyer stehen und tauschen engagiert Kontakte aus.',
            'Após o encerramento oficial, numerosos ouvintes ainda permanecem no saguão iluminado trocando contatos com entusiasmo.',
          ],
          [
            'Ein junger Designer aus Warschau bedankt sich bei Jonas dafür, dass Gestaltung endlich als politische Frage ernst genommen wurde.',
            'Um jovem designer de Varsóvia agradece a Jonas por o design finalmente ter sido levado a sério como questão política.',
          ],
          [
            'Auf dem Heimweg schiebt Jonas sein altes Fahrrad über die Brücke und spürt die kühle Brise vom dunklen Fluss.',
            'No caminho de volta, Jonas empurra sua velha bicicleta sobre a ponte e sente a brisa fresca vinda do rio escuro.',
          ],
          [
            'Er denkt daran, wie fremd und verschlossen ihm jedes einzelne Wort noch am ersten Abend am Hauptbahnhof geklungen hatte.',
            'Ele pensa em como cada palavra ainda lhe soara estranha e fechada na primeira noite na Estação Central.',
          ],
          [
            'Damals reichte sein Wortschatz gerade für eine Brezel und ein kurzes Ticketgespräch am Schalter.',
            'Naquela época, seu vocabulário mal bastava para um pretzel e uma conversa rápida sobre bilhetes no guichê.',
          ],
          [
            'Heute nutzt er dieselbe Sprache souverän, um komplexe Perspektiven zusammenzuführen und öffentliche Räume demokratisch mitzugestalten.',
            'Hoje ele usa o mesmo idioma com segurança para reunir perspectivas complexas e ajudar a moldar democraticamente espaços públicos.',
          ],
          [
            'Unter den Straßenlaternen am Ufer spürt er, dass echte Zugehörigkeit nicht durch Anpassung entsteht, sondern durch gemeinsame Verantwortung im Alltag.',
            'Sob os lampiões da margem, ele sente que o verdadeiro pertencimento não nasce da mera adaptação, mas da responsabilidade compartilhada no dia a dia.',
          ],
        ],
        glossary: [
          ['Handlungsfähigkeit', 'capacidade de agir / autonomia', '/ˈhandlʊŋsˌfɛːɪçkaɪ̯t/'],
          ['umständlich', 'complicado / pouco prático', '/ˈʊmʃtɛntlɪç/'],
          ['Bedienbarkeit', 'usabilidade / facilidade de uso', '/bəˈdiːnbaːɐ̯kaɪ̯t/'],
          ['Spielerei', 'capricho / passatempo fútil', '/ʃpiːləˈʁaɪ̯/'],
          ['Haushaltsjahr', 'ano orçamentário / fiscal', '/ˈhaʊ̯shaltsˌjaːɐ̯/'],
          ['mündet in', 'desemboca em / resulta em', '/ˈmʏndət ɪn/'],
        ],
        questions: [
          {
            prompt: 'Welches Risiko nennt Jonas, wenn öffentliche Dienste nur auf geschlossenen Plattformen laufen?',
            options: [
              'Dass die Verwaltung langfristig ihre eigene Handlungsfähigkeit verliert',
              'Dass Lehrerinnen keine digitalen Tafeln mehr nutzen dürfen',
              'Dass Fahrräder im Winter nicht mehr vermietet werden',
              'Dass die Stromkosten sofort auf null sinken',
            ],
            correctIndex: 0,
            explanation: 'Er warnt davor, dass die Verwaltung durch unsichtbare Abhängigkeiten ihre Handlungsfähigkeit verliert.',
          },
          {
            prompt: 'Wie verhindert Jonas als Moderator, dass die Diskussion rein theoretisch bleibt?',
            options: [
              'Er beendet die Fragerunde vorzeitig',
              'Er verteilt gedruckte Gesetzestexte an das Publikum',
              'Er widerspricht dem Politiker lautstark',
              'Er bittet alle Beteiligten um eine konkrete Maßnahme für das nächste Haushaltsjahr',
            ],
            correctIndex: 3,
            explanation: 'Indem er konkrete Maßnahmen für das kommende Haushaltsjahr einfordert, entstehen überprüfbare Schritte.',
          },
          {
            prompt: 'Was bedeutet „keine akademische Spielerei“ in der Aussage der Juristin?',
            options: [
              'Etwas Unwichtiges ohne praktischen Nutzen, das sie hier ausdrücklich verneint',
              'Ein beliebtes Kinderspiel an Berliner Schulen',
              'Ein streng verbotenes Computerprogramm',
              'Eine neue Prüfungsform an der Universität',
            ],
            correctIndex: 0,
            explanation: '„Spielerei“ bezeichnet etwas Nebensächliches; sie betont im Gegenteil die demokratische Notwendigkeit.',
          },
        ],
      },
    ],
  ),

  // =========================================================================
  // 6. PORTUGUESE PLE (pt) — Horizontes Lusófonos (INVERTED IMMERSION!)
  // A1–B1: subtitlePt, glossary.translation, and questions in ENGLISH
  // B2–C1: questions 100% in PORTUGUESE
  // =========================================================================
  buildBook(
    'pt',
    'Horizontes Lusófonos',
    'From Lisbon to Rio: 5 progressive chapters (A1–C1)',
    [
      {
        level: 'A1',
        titleTarget: 'Chegada ao Cais do Sodré',
        titlePt: 'Arrival at Cais do Sodré',
        sentences: [
          [
            'Claire chega a Lisboa em uma manhã clara de outono.',
            'Claire arrives in Lisbon on a bright autumn morning.',
          ],
          [
            'Ela pega o bonde amarelo perto do Cais do Sodré.',
            'She takes the yellow tram near Cais do Sodré.',
          ],
          [
            'Pela janela, vê o rio Tejo e muitos telhados antigos.',
            'Through the window, she sees the Tagus River and many old rooftops.',
          ],
          [
            'Depois, entra em uma padaria pequena e pede um café.',
            'Later, she enters a small bakery and orders a coffee.',
          ],
          [
            'Ela também prova um pastel de nata bem quentinho.',
            'She also tries a warm pastel de nata.',
          ],
          [
            'Claire sorri e anota suas primeiras palavras em português.',
            'Claire smiles and writes down her first words in Portuguese.',
          ],
        ],
        glossary: [
          ['bonde', 'tram / streetcar', '/ˈbõdʒi/'],
          ['rio', 'river', '/ˈʁiu/'],
          ['telhados', 'rooftops', '/teˈʎadus/'],
          ['padaria', 'bakery', '/padaˈɾiɐ/'],
          ['anota', 'writes down', '/aˈnɔtɐ/'],
        ],
        questions: [
          {
            prompt: 'What does Claire see from the window of the yellow tram?',
            options: [
              'A modern train station and tall glass towers',
              'The Tagus River and many old rooftops',
              'A quiet forest outside the city',
              'A crowded soccer stadium',
            ],
            correctIndex: 1,
            explanation: 'The text states: "Pela janela, vê o rio Tejo e muitos telhados antigos."',
          },
          {
            prompt: 'How does Claire feel about starting her trip in Lisbon?',
            options: [
              'Frustrated because she cannot order coffee',
              'Eager and happy, smiling as she writes down new Portuguese words',
              'Too tired to leave the station',
              'Disappointed by the weather',
            ],
            correctIndex: 1,
            explanation: 'She explores the city, tries local food, smiles, and actively records new words.',
          },
          {
            prompt: 'In this chapter, the word "padaria" means:',
            options: [
              'bookshop',
              'train ticket',
              'bakery',
              'riverfront square',
            ],
            correctIndex: 2,
            explanation: '"Padaria" is a bakery where bread, pastries, and coffee are served.',
          },
        ],
      },
      {
        level: 'A2',
        titleTarget: 'Feira da Ladra e Azulejos',
        titlePt: 'Feira da Ladra and Tiles',
        sentences: [
          [
            'No sábado de manhã, Claire visita a famosa Feira da Ladra em Alfama.',
            'On Saturday morning, Claire visits the famous Feira da Ladra flea market in Alfama.',
          ],
          [
            'Entre livros usados e discos antigos, ela encontra uma mesa cheia de azulejos pintados à mão.',
            'Among used books and old records, she finds a table full of hand-painted tiles.',
          ],
          [
            'Um artesão simpático explica como cada desenho azul conta uma parte da cidade.',
            'A friendly artisan explains how each blue design tells a part of the city’s story.',
          ],
          [
            'Claire pergunta quanto custa um azulejo pequeno com flores amarelas.',
            'Claire asks how much a small tile with yellow flowers costs.',
          ],
          [
            'Ela pratica números em português e agradece com calma ao vendedor.',
            'She practices numbers in Portuguese and calmly thanks the vendor.',
          ],
          [
            'Mais tarde, descansa em um miradouro e toma um suco de laranja natural.',
            'Later, she rests at a scenic viewpoint and drinks fresh orange juice.',
          ],
          [
            'Ao pôr do sol, envia uma foto do rio para seus amigos em Londres.',
            'At sunset, she sends a photo of the river to her friends in London.',
          ],
        ],
        glossary: [
          ['feira', 'outdoor market / fair', '/ˈfejɾɐ/'],
          ['azulejos', 'decorative ceramic tiles', '/azuˈleʒus/'],
          ['artesão', 'artisan / craftsperson', '/aʁteˈzɐ̃w/'],
          ['miradouro', 'scenic viewpoint', '/miɾaˈdowɾu/'],
          ['pôr do sol', 'sunset', '/poʁ du sɔw/'],
        ],
        questions: [
          {
            prompt: 'What does Claire choose to ask the price of at the artisan’s table?',
            options: [
              'An old vinyl record',
              'A used dictionary',
              'A glass of orange juice',
              'A small tile with yellow flowers',
            ],
            correctIndex: 3,
            explanation: 'She asks "quanto custa um azulejo pequeno com flores amarelas."',
          },
          {
            prompt: 'Why is this market visit valuable for Claire’s Portuguese learning?',
            options: [
              'She practices real-life numbers and polite expressions in conversation',
              'She buys a grammar textbook in English',
              'She avoids speaking with anyone at the market',
              'She only reads street signs silently',
            ],
            correctIndex: 0,
            explanation: 'She listens to the artisan’s explanation, asks the price, practices numbers, and thanks him.',
          },
          {
            prompt: 'What is a "miradouro" in Lisbon?',
            options: [
              'A ceramic workshop',
              'A scenic viewpoint overlooking the city',
              'An underground metro stop',
              'A traditional bakery',
            ],
            correctIndex: 1,
            explanation: '"Miradouro" refers to an elevated terrace or viewpoint with a panoramic view.',
          },
        ],
      },
      {
        level: 'B1',
        titleTarget: 'Travessia para o Rio de Janeiro',
        titlePt: 'Crossing to Rio de Janeiro',
        sentences: [
          [
            'Três meses depois, Claire atravessa o Atlântico para trabalhar em um documentário no Rio de Janeiro.',
            'Three months later, Claire crosses the Atlantic to work on a documentary in Rio de Janeiro.',
          ],
          [
            'O projeto investiga como a arquitetura costeira mistura influências portuguesas, africanas e tropicais.',
            'The project investigates how coastal architecture blends Portuguese, African, and tropical influences.',
          ],
          [
            'Logo no primeiro dia em Santa Teresa, ela conhece Rafael, um fotógrafo local muito atento.',
            'On her very first day in Santa Teresa, she meets Rafael, a very attentive local photographer.',
          ],
          [
            'Durante o almoço, Claire percebe pequenas diferenças de vocabulário e ritmo entre Lisboa e o Rio.',
            'During lunch, Claire notices small differences in vocabulary and rhythm between Lisbon and Rio.',
          ],
          [
            'Às vezes precisa pedir que falem mais devagar, mas Rafael sempre explica as gírias com bom humor.',
            'Sometimes she has to ask people to speak more slowly, yet Rafael always explains slang with good humor.',
          ],
          [
            'Juntos, eles planejam o roteiro de gravação pelas escadarias, casas antigas e oficinas do bairro.',
            'Together, they plan the filming route through the neighborhood’s staircases, old houses, and workshops.',
          ],
          [
            'Uma moradora os convida para conhecer um quintal cheio de mangueiras e ladrilhos coloridos.',
            'A local resident invites them to see a backyard full of mango trees and colorful floor tiles.',
          ],
          [
            'Claire anota cada detalhe enquanto observa como a luz da tarde muda as cores das fachadas.',
            'Claire writes down every detail while watching how the afternoon light changes the colors of the facades.',
          ],
          [
            'Ao fim da jornada, ela percebe que aprender um idioma também significa acolher seus sotaques diversos.',
            'At the end of the day, she realizes that learning a language also means welcoming its diverse accents.',
          ],
          [
            'Volta ao hotel cansada, porém animada para editar as primeiras entrevistas da semana.',
            'She returns to the hotel tired, yet excited to edit the week’s first interviews.',
          ],
        ],
        glossary: [
          ['jornada', 'journey / workday', '/ʒoʁˈnadɐ/'],
          ['roteiro', 'script / filming route', '/ʁoˈtejɾu/'],
          ['gírias', 'slang expressions', '/ˈʒiɾjɐs/'],
          ['quintal', 'backyard', '/kĩˈtaw/'],
          ['sotaques', 'accents', '/soˈtakis/'],
        ],
        questions: [
          {
            prompt: 'What is the main focus of the documentary Claire is working on in Rio?',
            options: [
              'Modern airports in South America',
              'How coastal architecture blends Portuguese, African, and tropical influences',
              'The history of coffee plantations',
              'Comparing hotel prices between London and Rio',
            ],
            correctIndex: 1,
            explanation: 'The text states the project examines how coastal architecture mixes those three influences.',
          },
          {
            prompt: 'How does Claire handle the differences between European and Brazilian Portuguese?',
            options: [
              'She switches exclusively to English with Rafael',
              'She asks people to slow down when needed and learns local slang with curiosity',
              'She stops taking notes during interviews',
              'She decides to return to Lisbon immediately',
            ],
            correctIndex: 1,
            explanation: 'She asks people to speak more slowly and embraces the diverse accents and slang.',
          },
          {
            prompt: 'In "planejam o roteiro de gravação", the word "roteiro" means:',
            options: [
              'filming itinerary or plan',
              'camera lens',
              'hotel reservation',
              'soundtrack album',
            ],
            correctIndex: 0,
            explanation: '"Roteiro" here refers to the planned route and schedule for filming.',
          },
        ],
      },
      {
        level: 'B2',
        titleTarget: 'O Som das Cidades Atlânticas',
        titlePt: 'The Sound of Atlantic Cities',
        sentences: [
          [
            'Na segunda etapa das filmagens, Claire e Rafael passam uma semana gravando paisagens sonoras na zona portuária do Rio.',
            'In the second stage of filming, Claire and Rafael spend a week recording soundscapes in Rio’s port zone.',
          ],
          [
            'Entre armazéns antigos e novos centros culturais, a equipe registra conversas de estivadores aposentados e jovens músicos.',
            'Between old warehouses and new cultural centers, the team records conversations with retired dockworkers and young musicians.',
          ],
          [
            'Claire descobre que a memória de um bairro não vive apenas nas pedras restauradas, mas sobretudo nas vozes que o atravessam.',
            'Claire discovers that a neighborhood’s memory lives not only in restored stones, but above all in the voices that cross it.',
          ],
          [
            'Durante uma roda de samba improvisada no fim da tarde, ela nota como o ritmo organiza o espaço coletivo.',
            'During an improvised samba circle in the late afternoon, she notices how rhythm organizes the collective space.',
          ],
          [
            'Rafael comenta que muitos projetos de renovação urbana falham quando ignoram quem sempre cuidou daquela região.',
            'Rafael remarks that many urban renewal projects fail when they ignore the people who have always cared for that area.',
          ],
          [
            'Para evitar um olhar meramente turístico, Claire decide incluir longas pausas, ruídos de rua e falas sem legenda apressada na montagem.',
            'To avoid a merely tourist gaze, Claire decides to include long pauses, street sounds, and unhurried speech in the edit.',
          ],
          [
            'Ela quer que o espectador escute a cadência própria de cada entrevistado antes de qualquer explicação externa ou música de fundo.',
            'She wants the viewer to hear each interviewee’s own cadence before any external explanation or background music.',
          ],
          [
            'Em uma entrevista emocionante, Dona Lúcia relembra festas comunitárias que mantiveram os vizinhos unidos em épocas difíceis de escassez.',
            'In a moving interview, Dona Lúcia recalls community celebrations that kept neighbors united during hard times of scarcity.',
          ],
          [
            'Ao revisar o material à noite, Claire percebe que sua compreensão do português ganhou profundidade emocional e escuta atenta.',
            'Reviewing the footage at night, Claire realizes her grasp of Portuguese has gained emotional depth and attentive listening.',
          ],
          [
            'Já não traduz mentalmente cada frase; ela acompanha ironias, afetos, hesitações e silêncios com naturalidade surpreendente.',
            'She no longer mentally translates every sentence; she follows irony, affection, hesitations, and silences with surprising ease.',
          ],
          [
            'Ainda assim, discute com Rafael o limite ético de editar histórias íntimas e memórias familiares para um público internacional.',
            'Even so, she discusses with Rafael the ethical boundary of editing intimate stories and family memories for an international audience.',
          ],
          [
            'Juntos, combinam enviar o corte preliminar a todos os participantes antes da estreia oficial em sala pública.',
            'Together, they agree to send the rough cut to all participants before the official public premiere.',
          ],
          [
            'Quando Dona Lúcia aprova a cena com um sorriso tranquilo, Claire sente o peso real da confiança recebida naquela tarde.',
            'When Dona Lúcia approves the scene with a calm smile, Claire feels the real weight of the trust placed in her that afternoon.',
          ],
          [
            'O documentário deixa de ser apenas um trabalho estrangeiro para tornar-se um diálogo honesto entre margens vivas do Atlântico.',
            'The documentary ceases to be merely a foreign project and becomes an honest dialogue across living Atlantic shores.',
          ],
        ],
        glossary: [
          ['armazéns', 'galpões / depósitos antigos', '/aʁmaˈzẽjs/'],
          ['estivadores', 'trabalhadores do porto', '/istʃivaˈdoɾis/'],
          ['cadência', 'ritmo / entonação natural', '/kaˈdẽsjɐ/'],
          ['montagem', 'edição de vídeo', '/mõˈtaʒẽj/'],
          ['corte preliminar', 'primeira versão editada', '/ˈkɔʁtʃi pɾelimiˈnaʁ/'],
          ['estreia', 'primeira exibição pública', '/isˈtɾɛjɐ/'],
        ],
        questions: [
          {
            prompt: 'Por que Claire decide manter pausas longas e falas sem pressa na edição do documentário?',
            options: [
              'Para aumentar a duração do filme e cobrar mais caro',
              'Porque a equipe esqueceu de gravar a narração em estúdio',
              'Porque os equipamentos de som apresentaram defeito',
              'Para permitir que o público escute a cadência própria de cada entrevistado sem um olhar turístico',
            ],
            correctIndex: 3,
            explanation: 'Ela evita um olhar apressado para valorizar o ritmo natural e a voz própria de quem vive no bairro.',
          },
          {
            prompt: 'Que cuidado ético Claire e Rafael adotam antes da estreia oficial?',
            options: [
              'Retiram todas as entrevistas de moradores idosos',
              'Exibem o filme apenas em Londres',
              'Enviam o corte preliminar aos participantes para aprovação',
              'Substituem os nomes reais por pseudônimos sem avisar',
            ],
            correctIndex: 2,
            explanation: 'Eles combinam mostrar a versão preliminar aos entrevistados antes da estreia, garantindo respeito e confiança.',
          },
          {
            prompt: 'Na frase «acompanha ironias, afetos e silêncios», a palavra «cadência» no parágrafo anterior refere-se a:',
            options: [
              'queda de volume do microfone',
              'ritmo e musicalidade próprios da fala de cada pessoa',
              'número de câmeras usadas na rua',
              'velocidade de leitura das legendas',
            ],
            correctIndex: 1,
            explanation: '«Cadência» designa o ritmo e a entonação característicos da fala de alguém.',
          },
        ],
      },
      {
        level: 'C1',
        titleTarget: 'Poética da Língua em Movimento',
        titlePt: 'Poetics of a Language in Motion',
        sentences: [
          [
            'Um ano após o início das gravações, Claire apresenta o documentário concluído em um fórum de cinema lusófono em Lisboa.',
            'One year after filming began, Claire presents the finished documentary at a Lusophone film forum in Lisbon.',
          ],
          [
            'Na plateia estão cineastas angolanos, poetas cabo-verdianos, pesquisadores brasileiros e antigos moradores de Alfama.',
            'In the audience are Angolan filmmakers, Cape Verdean poets, Brazilian researchers, and longtime residents of Alfama.',
          ],
          [
            'Antes da projeção, ela faz uma breve fala inteiramente em português, refletindo sobre o que significa habitar uma língua plural.',
            'Before the screening, she gives a brief talk entirely in Portuguese, reflecting on what it means to inhabit a plural language.',
          ],
          [
            'Reconhece que, ao começar seus estudos, temia escolher entre a norma europeia e a variante brasileira como se fossem mundos incompatíveis.',
            'She admits that when she began studying, she feared choosing between the European norm and the Brazilian variant as if they were incompatible worlds.',
          ],
          [
            'A convivência nos dois países ensinou-lhe que essa suposta fronteira empobrece a compreensão da própria vitalidade linguística.',
            'Living in both countries taught her that this supposed border impoverishes our understanding of linguistic vitality itself.',
          ],
          [
            'Em sua análise, o português sobrevive e se reinventa justamente porque absorve travessias, mares, resistências e invenções cotidianas.',
            'In her analysis, Portuguese survives and reinvents itself precisely because it absorbs crossings, seas, resilience, and everyday invention.',
          ],
          [
            'Durante o debate após o filme, uma diretora de Luanda elogia a escuta paciente das paisagens sonoras sem hierarquizar sotaques.',
            'During the post-film discussion, a director from Luanda praises the patient listening to soundscapes without ranking accents.',
          ],
          [
            'Contudo, um crítico questiona se o tom contemplativo da obra não atenua conflitos concretos ligados à especulação imobiliária.',
            'However, a critic questions whether the film’s contemplative tone softens concrete conflicts tied to real-estate speculation.',
          ],
          [
            'Claire acolhe a provocação com serenidade e esclarece que a escolha estética não pretende suavizar a injustiça social.',
            'Claire welcomes the challenge calmly and clarifies that the aesthetic choice is not meant to soften social injustice.',
          ],
          [
            'Argumenta que devolver tempo de tela e dignidade narrativa aos moradores constitui, por si só, uma forma firme de posicionamento político.',
            'She argues that returning screen time and narrative dignity to residents constitutes, in itself, a firm political stance.',
          ],
          [
            'Um jovem tradutor cabo-verdiano acrescenta que a literatura contemporânea em língua portuguesa nasce justamente dessas fricções criativas entre margens distantes.',
            'A young Cape Verdean translator adds that contemporary literature in Portuguese is born precisely from these creative frictions between distant shores.',
          ],
          [
            'Em vez de transformar vidas reais em estatísticas apressadas ou slogans fáceis, o filme aposta na presença duradoura como ferramenta de memória.',
            'Instead of turning real lives into hasty statistics or easy slogans, the film bets on enduring presence as a tool of memory.',
          ],
          [
            'Rafael, que viajou do Rio para a estreia, sorri discretamente da segunda fileira ao ouvir a firmeza serena da parceira.',
            'Rafael, who traveled from Rio for the premiere, smiles discreetly from the second row upon hearing his partner’s calm poise.',
          ],
          [
            'Quando as luzes da sala se acendem, o artesão de azulejos da Feira da Ladra aproxima-se para abraçá-la com orgulho sincero.',
            'When the theater lights come up, the tile artisan from Feira da Ladra approaches to hug her with sincere pride.',
          ],
          [
            'Ele lhe diz que reconheceu no filme a mesma paciência de quem pinta uma peça delicada traço por traço, sem atalhos.',
            'He tells her he recognized in the film the same patience as someone painting a delicate tile stroke by stroke, without shortcuts.',
          ],
          [
            'Mais tarde, caminhando pela beira do Tejo sob o vento fresco da noite, Claire abre um novo caderno em branco na mochila.',
            'Later, walking along the Tagus under the cool night breeze, Claire opens a fresh blank notebook from her backpack.',
          ],
          [
            'Lembra-se daquela manhã em que mal sabia pedir um café na padaria e compara o medo inicial com a liberdade atual.',
            'She remembers that morning when she barely knew how to order a coffee at the bakery and compares her early fear with her present freedom.',
          ],
          [
            'Sabe agora que dominar um idioma não significa apagar o próprio rastro nem imitar um modelo único, mas aprender a dialogar em movimento.',
            'She knows now that mastering a language does not mean erasing one’s own trace or imitating a single model, but learning to converse in motion.',
          ],
        ],
        glossary: [
          ['lusófono', 'de língua portuguesa', '/luˈzɔfunu/'],
          ['hierarquizar', 'ordenar por suposta superioridade', '/jeɾaʁkiˈzaʁ/'],
          ['atenua', 'suaviza / reduz a força', '/ateˈnuɐ/'],
          ['dignidade narrativa', 'respeito na forma de contar uma história', '/dʒiɡniˈdadʒi naʁaˈtʃivɐ/'],
          ['contemplativo', 'reflexivo / atento aos detalhes', '/kõtẽplaˈtʃivu/'],
          ['rastro', 'marca / vestígio', '/ˈʁastɾu/'],
        ],
        questions: [
          {
            prompt: 'Que percepção equivocada Claire admite ter tido no início de seus estudos de português?',
            options: [
              'Achar que o português não tinha relação com a música',
              'Temer ter de escolher entre as variantes europeia e brasileira como se fossem incompatíveis',
              'Acreditar que só existiam falantes em Lisboa e no Rio',
              'Pensar que documentários não precisam de som ambiente',
            ],
            correctIndex: 1,
            explanation: 'Ela reconhece que inicialmente temia escolher entre a norma europeia e a variante brasileira.',
          },
          {
            prompt: 'Como Claire responde ao crítico que questiona o tom contemplativo do filme?',
            options: [
              'Concorda em cortar todas as pausas silenciosas na versão final',
              'Afirma que filmes culturais não devem tratar de política',
              'Defende que dar tempo e dignidade narrativa aos moradores já é um posicionamento político firme',
              'Explica que não houve conflitos imobiliários nos bairros filmados',
            ],
            correctIndex: 2,
            explanation: 'Claire argumenta que evitar estatísticas apressadas e devolver dignidade narrativa é uma posição política clara.',
          },
          {
            prompt: 'No contexto da crítica feita ao filme, o verbo «atenua» significa:',
            options: [
              'amplifica e exagera',
              'suaviza ou diminui a percepção de algo',
              'traduz literalmente',
              'interrompe bruscamente',
            ],
            correctIndex: 1,
            explanation: '«Atenuar» significa tornar menos intenso ou suavizar.',
          },
        ],
      },
    ],
  ),
];
