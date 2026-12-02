/**
 * @file src/data/multiAccentDialogues.ts
 * @description Diálogos multi-sotaque e cenários de debate multi-locutor (2+ personas) cobrindo todos os 17 idiomas com códigos de dialeto válidos de regionalAccents.ts.
 * @exports MultiAccentLine, MultiAccentDialogue, MULTI_ACCENT_DIALOGUES, getMultiAccentDialogues, DebatePersona, MultiSpeakerDebateScenario, MULTI_SPEAKER_DEBATE_SCENARIOS, getDebateScenariosForLanguage
 */
import type { AITutorScenario, CEFRLevel, LanguageCode } from '../types/learning';

export interface MultiAccentLine {
  speaker: string;
  dialectCode: string;
  accentLabel: string;
  text: string;
  translationPt: string;
}

export interface MultiAccentDialogue {
  id: string;
  languageCode: LanguageCode;
  titlePt: string;
  contextPt: string;
  level: CEFRLevel;
  lines: MultiAccentLine[];
}

export const MULTI_ACCENT_DIALOGUES: MultiAccentDialogue[] = [
  {
    id: 'ma-en-1',
    languageCode: 'en',
    titlePt: 'Reunião Global: Nova York, Londres & Sydney',
    contextPt: 'Alinhamento rápido de projeto entre três sotaques do inglês.',
    level: 'B1',
    lines: [
      {
        speaker: 'Maya (NY)',
        dialectCode: 'en-US',
        accentLabel: 'EUA · en-US',
        text: 'Hey team, can we schedule the product demo for Thursday morning?',
        translationPt: 'Oi equipe, podemos agendar a demo do produto para quinta de manhã?',
      },
      {
        speaker: 'Oliver (Londres)',
        dialectCode: 'en-GB',
        accentLabel: 'Reino Unido · en-GB',
        text: 'Thursday works brilliantly. Let me double-check the slides beforehand.',
        translationPt: 'Quinta funciona perfeitamente. Deixe-me conferir os slides antes.',
      },
      {
        speaker: 'Chloe (Sydney)',
        dialectCode: 'en-AU',
        accentLabel: 'Austrália · en-AU',
        text: 'No worries, I will join from Sydney and share the customer metrics.',
        translationPt: 'Sem problemas, entro de Sydney e compartilho as métricas dos clientes.',
      },
    ],
  },
  {
    id: 'ma-es-1',
    languageCode: 'es',
    titlePt: 'Café Internacional: Madri, CDMX & Buenos Aires',
    contextPt: 'Comparando expressões e sotaques do espanhol.',
    level: 'A2',
    lines: [
      {
        speaker: 'Lucía (Madri)',
        dialectCode: 'es-ES',
        accentLabel: 'Espanha · es-ES',
        text: '¿Vosotros queréis pedir un café con leche antes de empezar?',
        translationPt: 'Vocês querem pedir um café com leite antes de começar?',
      },
      {
        speaker: 'Mateo (CDMX)',
        dialectCode: 'es-MX',
        accentLabel: 'México · es-MX',
        text: 'Claro que sí, aquí el café de olla está buenísimo.',
        translationPt: 'Com certeza, aqui o café tradicional está ótimo.',
      },
      {
        speaker: 'Sofía (Buenos Aires)',
        dialectCode: 'es-AR',
        accentLabel: 'Argentina · es-AR',
        text: 'Yo prefiero un cortado y después charlamos sobre el viaje.',
        translationPt: 'Eu prefiro um pingado e depois conversamos sobre a viagem.',
      },
    ],
  },
  {
    id: 'ma-fr-1',
    languageCode: 'fr',
    titlePt: 'Projet Francophone: Paris, Montréal & Bruxelles',
    contextPt: 'Contrastes entre francês europeu e quebequense.',
    level: 'B1',
    lines: [
      {
        speaker: 'Camille (Paris)',
        dialectCode: 'fr-FR',
        accentLabel: 'França · fr-FR',
        text: 'Bonjour à tous, nous avons quatre-vingts dossiers à valider aujourd’hui.',
        translationPt: 'Olá a todos, temos oitenta dossiês para validar hoje.',
      },
      {
        speaker: 'Marc (Montréal)',
        dialectCode: 'fr-CA',
        accentLabel: 'Canadá · fr-CA',
        text: 'Pas de trouble, je commence par les rapports du matin.',
        translationPt: 'Sem problema, eu começo pelos relatórios da manhã.',
      },
      {
        speaker: 'Élise (Bruxelles)',
        dialectCode: 'fr-BE',
        accentLabel: 'Bélgica · fr-BE',
        text: 'Parfait, il me reste septante pages à relire d’ici midi.',
        translationPt: 'Perfeito, ainda me restam setenta páginas para revisar até o meio-dia.',
      },
    ],
  },
  {
    id: 'ma-it-1',
    languageCode: 'it',
    titlePt: 'Viaggio in Treno: Roma, Milano & Napoli',
    contextPt: 'Entonações regionais da Itália.',
    level: 'A2',
    lines: [
      {
        speaker: 'Giulia (Roma)',
        dialectCode: 'it-IT',
        accentLabel: 'Itália · it-IT',
        text: 'Buongiorno, questo treno ferma anche a Firenze?',
        translationPt: 'Bom dia, este trem também para em Florença?',
      },
      {
        speaker: 'Lorenzo (Milano)',
        dialectCode: 'it-IT-MIL',
        accentLabel: 'Milão · it-IT-MIL',
        text: 'Sì, arriva puntuale alle dieci e trenta in stazione centrale.',
        translationPt: 'Sim, chega pontualmente às dez e meia na estação central.',
      },
      {
        speaker: 'Ciro (Napoli)',
        dialectCode: 'it-IT-NAP',
        accentLabel: 'Nápoles · it-IT-NAP',
        text: 'Allora prendiamo un buon caffè prima di partire!',
        translationPt: 'Então vamos tomar um bom café antes de partir!',
      },
    ],
  },
  {
    id: 'ma-de-1',
    languageCode: 'de',
    titlePt: 'DACH Meeting: Berlin, Wien & Zürich',
    contextPt: 'Alemão da Alemanha, Áustria e Suíça.',
    level: 'B1',
    lines: [
      {
        speaker: 'Lukas (Berlin)',
        dialectCode: 'de-DE',
        accentLabel: 'Alemanha · de-DE',
        text: 'Guten Morgen, können wir den Termin auf Freitag verschieben?',
        translationPt: 'Bom dia, podemos adiar a reunião para sexta-feira?',
      },
      {
        speaker: 'Anna (Wien)',
        dialectCode: 'de-AT',
        accentLabel: 'Áustria · de-AT',
        text: 'Gerne, am Freitag im Jänner habe ich noch Zeit.',
        translationPt: 'Com prazer, na sexta-feira em janeiro ainda tenho tempo.',
      },
      {
        speaker: 'Jonas (Zürich)',
        dialectCode: 'de-CH',
        accentLabel: 'Suíça · de-CH',
        text: 'Super, ich schicke euch gleich die Unterlagen aus Zürich.',
        translationPt: 'Ótimo, envio os documentos de Zurique já já.',
      },
    ],
  },
  {
    id: 'ma-ru-1',
    languageCode: 'ru',
    titlePt: 'Культурный обмен: Москва и Санкт-Петербург',
    contextPt: 'Comparação entre russo de Moscou e São Petersburgo.',
    level: 'B1',
    lines: [
      {
        speaker: 'Анна (Москва)',
        dialectCode: 'ru-RU',
        accentLabel: 'Moscou · ru-RU',
        text: 'Привет! Как прошла твоя неделя в Москве?',
        translationPt: 'Oi! Como foi sua semana em Moscou?',
      },
      {
        speaker: 'Дмитрий (СПб)',
        dialectCode: 'ru-SPB',
        accentLabel: 'São Petersburgo · ru-SPB',
        text: 'Отлично, но завтра я уже возвращаюсь в Петербург.',
        translationPt: 'Excelente, mas amanhã já volto para São Petersburgo.',
      },
    ],
  },
  {
    id: 'ma-ja-1',
    languageCode: 'ja',
    titlePt: '東京と大阪の会話 (Tóquio & Kansai)',
    contextPt: 'Diferença de entonação entre Tóquio e Osaka.',
    level: 'A2',
    lines: [
      {
        speaker: '健太 (東京)',
        dialectCode: 'ja-JP',
        accentLabel: 'Tóquio · ja-JP',
        text: 'こんにちは、週末はどちらへ行きますか。',
        translationPt: 'Olá, para onde você vai no fim de semana?',
      },
      {
        speaker: '美咲 (大阪)',
        dialectCode: 'ja-KANSAI',
        accentLabel: 'Kansai · ja-KANSAI',
        text: '大阪で友達とおいしいものを食べるつもりですよ。',
        translationPt: 'Pretendo comer coisas deliciosas com amigos em Osaka.',
      },
    ],
  },
  {
    id: 'ma-zh-1',
    languageCode: 'zh',
    titlePt: '跨区域交流: 北京, 台北 & 新加坡',
    contextPt: 'Mandarim padrão, Taiwan e Singapura.',
    level: 'B1',
    lines: [
      {
        speaker: '小王 (北京)',
        dialectCode: 'zh-CN',
        accentLabel: 'Pequim · zh-CN',
        text: '你好，我们今天下午两点开会可以吗？',
        translationPt: 'Olá, podemos fazer a reunião hoje às duas da tarde?',
      },
      {
        speaker: '怡君 (台北)',
        dialectCode: 'zh-TW',
        accentLabel: 'Taipé · zh-TW',
        text: '沒問題，我這邊會準時上線。',
        translationPt: 'Sem problemas, estarei online pontualmente do meu lado.',
      },
      {
        speaker: '伟明 (新加坡)',
        dialectCode: 'zh-SG',
        accentLabel: 'Singapura · zh-SG',
        text: '好的，我也准备好了新的项目资料。',
        translationPt: 'Certo, também já preparei os novos materiais do projeto.',
      },
    ],
  },
  {
    id: 'ma-ar-1',
    languageCode: 'ar',
    titlePt: 'حوار عربي: الفصحى، القاهرة وبيروت',
    contextPt: 'Árabe padrão moderno, egípcio e levantino.',
    level: 'B1',
    lines: [
      {
        speaker: 'سارة (الرياض)',
        dialectCode: 'ar-SA',
        accentLabel: 'Fusha/Golfo · ar-SA',
        text: 'مرحباً بكم في لقائنا الأسبوعي لتبادل الخبرات.',
        translationPt: 'Bem-vindos ao nosso encontro semanal para troca de experiências.',
      },
      {
        speaker: 'أحمد (القاهرة)',
        dialectCode: 'ar-EG',
        accentLabel: 'Egito · ar-EG',
        text: 'أهلاً بيكم، أنا مبسوط جداً إني معاكم النهارده.',
        translationPt: 'Olá a todos, estou muito feliz de estar com vocês hoje.',
      },
      {
        speaker: 'ليلى (بيروت)',
        dialectCode: 'ar-LB',
        accentLabel: 'Líbano · ar-LB',
        text: 'كتير حلو، خلينا نبدأ بخطة المشروع الجديد.',
        translationPt: 'Muito bom, vamos começar com o plano do novo projeto.',
      },
    ],
  },
  {
    id: 'ma-nl-1',
    languageCode: 'nl',
    titlePt: 'Lage Landen: Amsterdam & Antwerpen',
    contextPt: 'Holandês dos Países Baixos e Flamengo da Bélgica.',
    level: 'A2',
    lines: [
      {
        speaker: 'Daan (Amsterdam)',
        dialectCode: 'nl-NL',
        accentLabel: 'Países Baixos · nl-NL',
        text: 'Hoi Lotte, heb je zin in een kopje koffie na de les?',
        translationPt: 'Oi Lotte, está a fim de um cafezinho depois da aula?',
      },
      {
        speaker: 'Lotte (Antwerpen)',
        dialectCode: 'nl-BE',
        accentLabel: 'Bélgica · nl-BE',
        text: 'Amai, dat klinkt heel goed! Laten we naar het plein wandelen.',
        translationPt: 'Nossa, isso soa muito bem! Vamos caminhar até a praça.',
      },
    ],
  },
  {
    id: 'ma-af-1',
    languageCode: 'af',
    titlePt: 'Gesprek tussen Pretoria en Kaapstad',
    contextPt: 'Africâner padrão e da Cidade do Cabo.',
    level: 'A2',
    lines: [
      {
        speaker: 'Pieter (Pretoria)',
        dialectCode: 'af-ZA',
        accentLabel: 'Pretória · af-ZA',
        text: 'Goeiemôre! Hoe gaan dit vandag met die werk?',
        translationPt: 'Bom dia! Como vai o trabalho hoje?',
      },
      {
        speaker: 'Annelize (Kaapstad)',
        dialectCode: 'af-CPT',
        accentLabel: 'Cidade do Cabo · af-CPT',
        text: 'Dit gaan baie goed, dankie! Die weer by die see is pragtig.',
        translationPt: 'Vai muito bem, obrigado! O tempo perto do mar está lindo.',
      },
    ],
  },
  {
    id: 'ma-sv-1',
    languageCode: 'sv',
    titlePt: 'Fika i Stockholm, Göteborg & Helsingfors',
    contextPt: 'Sueco de Estocolmo, Gotemburgo e Finlândia.',
    level: 'A2',
    lines: [
      {
        speaker: 'Erik (Stockholm)',
        dialectCode: 'sv-SE',
        accentLabel: 'Estocolmo · sv-SE',
        text: 'Hej! Ska vi ta en fika klockan tre?',
        translationPt: 'Oi! Vamos fazer uma pausa para café às três?',
      },
      {
        speaker: 'Freja (Göteborg)',
        dialectCode: 'sv-GBG',
        accentLabel: 'Gotemburgo · sv-GBG',
        text: 'Ja absolut, jag tar med kanelbullar!',
        translationPt: 'Sim com certeza, eu levo rolinhos de canela!',
      },
      {
        speaker: 'Mikko (Helsingfors)',
        dialectCode: 'sv-FI',
        accentLabel: 'Finlândia · sv-FI',
        text: 'Toppen, vi ses vid kaféet vid hamnen.',
        translationPt: 'Ótimo, nos vemos no café perto do porto.',
      },
    ],
  },
  {
    id: 'ma-tr-1',
    languageCode: 'tr',
    titlePt: 'İstanbul ve Ankara Sohbeti',
    contextPt: 'Turco de Istambul e Ancara.',
    level: 'A2',
    lines: [
      {
        speaker: 'Elif (İstanbul)',
        dialectCode: 'tr-TR',
        accentLabel: 'Istambul · tr-TR',
        text: 'Merhaba, yarınki toplantı için hazır mısın?',
        translationPt: 'Olá, você está pronto para a reunião de amanhã?',
      },
      {
        speaker: 'Emre (Ankara)',
        dialectCode: 'tr-TR-ANK',
        accentLabel: 'Ancara · tr-TR-ANK',
        text: 'Evet, sunumu tamamladım ve şimdi çay içiyorum.',
        translationPt: 'Sim, terminei a apresentação e agora estou tomando chá.',
      },
    ],
  },
  {
    id: 'ma-he-1',
    languageCode: 'he',
    titlePt: 'שיחה בין תל אביב לירושלים',
    contextPt: 'Hebraico contemporâneo de Tel Aviv e Jerusalém.',
    level: 'A2',
    lines: [
      {
        speaker: 'נועה (תל אביב)',
        dialectCode: 'he-IL',
        accentLabel: 'Tel Aviv · he-IL',
        text: 'היי! מה נשמע? בא לך להיפגש לקפה הערב?',
        translationPt: 'Oi! Tudo bem? Quer se encontrar para um café hoje à noite?',
      },
      {
        speaker: 'דניאל (ירושלים)',
        dialectCode: 'he-IL-JER',
        accentLabel: 'Jerusalém · he-IL-JER',
        text: 'בשמחה רבה, אני אגיע למרכז העיר בשבע.',
        translationPt: 'Com muito prazer, chego ao centro da cidade às sete.',
      },
    ],
  },
  {
    id: 'ma-nb-1',
    languageCode: 'nb',
    titlePt: 'Samtale mellom Oslo og Bergen',
    contextPt: 'Norueguês Bokmål de Oslo e Bergen.',
    level: 'A2',
    lines: [
      {
        speaker: 'Ingrid (Oslo)',
        dialectCode: 'nb-NO',
        accentLabel: 'Oslo · nb-NO',
        text: 'Hei! Hvordan er været i Bergen i dag?',
        translationPt: 'Oi! Como está o tempo em Bergen hoje?',
      },
      {
        speaker: 'Henrik (Bergen)',
        dialectCode: 'nb-NO-BGO',
        accentLabel: 'Bergen · nb-NO-BGO',
        text: 'Det regner litt, men stemningen på kontoret er kjempebra.',
        translationPt: 'Está chovendo um pouco, mas o clima no escritório está ótimo.',
      },
    ],
  },
  {
    id: 'ma-da-1',
    languageCode: 'da',
    titlePt: 'Møde mellem København og Aarhus',
    contextPt: 'Dinamarquês de Copenhague e Aarhus.',
    level: 'A2',
    lines: [
      {
        speaker: 'Sofie (København)',
        dialectCode: 'da-DK',
        accentLabel: 'Copenhague · da-DK',
        text: 'Hej Mikkel, har du tid til et hurtigt opkald nu?',
        translationPt: 'Oi Mikkel, tem tempo para uma ligação rápida agora?',
      },
      {
        speaker: 'Mikkel (Aarhus)',
        dialectCode: 'da-DK-AAR',
        accentLabel: 'Aarhus · da-DK-AAR',
        text: 'Ja selvfølgelig, lad os gennemgå planen sammen.',
        translationPt: 'Sim claro, vamos revisar o plano juntos.',
      },
    ],
  },
  {
    id: 'ma-pt-1',
    languageCode: 'pt',
    titlePt: 'Conexão Lusófona: São Paulo, Rio & Lisboa',
    contextPt: 'Contrastes entre português brasileiro e europeu.',
    level: 'A2',
    lines: [
      {
        speaker: 'Mariana (São Paulo)',
        dialectCode: 'pt-BR-SP',
        accentLabel: 'Brasil SP · pt-BR-SP',
        text: 'Oi pessoal, vocês já estão prontos para começar a apresentação?',
        translationPt: 'Oi pessoal, vocês já estão prontos para começar a apresentação?',
      },
      {
        speaker: 'Lucas (Rio)',
        dialectCode: 'pt-BR-RJ',
        accentLabel: 'Brasil RJ · pt-BR-RJ',
        text: 'Tudo certo por aqui, o áudio está ótimo!',
        translationPt: 'Tudo certo por aqui, o áudio está ótimo!',
      },
      {
        speaker: 'Inês (Lisboa)',
        dialectCode: 'pt-PT',
        accentLabel: 'Portugal · pt-PT',
        text: 'Estou a ouvir-vos perfeitamente, podemos avançar quando quiserem.',
        translationPt: 'Estou ouvindo vocês perfeitamente, podemos avançar quando quiserem.',
      },
    ],
  },
];

export function getMultiAccentDialogues(languageCode: LanguageCode): MultiAccentDialogue[] {
  const scoped = MULTI_ACCENT_DIALOGUES.filter((d) => d.languageCode === languageCode);
  return scoped.length > 0
    ? scoped
    : MULTI_ACCENT_DIALOGUES.filter((d) => d.languageCode === 'en');
}

export interface DebatePersona {
  id: string;
  name: string;
  role: string;
  dialectCode: string;
  accentLabel: string;
  stancePt: string;
}

export interface MultiSpeakerDebateScenario extends AITutorScenario {
  personas: [DebatePersona, DebatePersona];
}

export const MULTI_SPEAKER_DEBATE_SCENARIOS: MultiSpeakerDebateScenario[] = [
  {
    id: 'debate-en-remote-work',
    languageCode: 'en',
    titlePt: 'Debate: Trabalho Remoto vs. Presencial',
    titleEn: 'Debate: Remote vs. In-Office Culture',
    level: 'B2',
    personaName: 'Maya & Oliver',
    personaRole: 'Painel NY (en-US) vs. Londres (en-GB)',
    settingPt: 'Mesa-redonda sobre futuro do trabalho com duas perspectivas e sotaques distintos.',
    goalsPt: [
      'Defender sua posição com pelo menos um exemplo concreto',
      'Responder ao argumento de ambos os debatedores',
    ],
    openingEn: 'Welcome to our panel! I love remote flexibility, while Oliver swears by office collaboration. Where do you stand?',
    openingPt: 'Bem-vindo ao painel! Eu adoro a flexibilidade remota, enquanto Oliver defende o escritório. Qual é a sua posição?',
    initialSuggestions: [
      'I think a hybrid model balances focus and team culture.',
      'Remote work saves commuting time, though mentoring is harder.',
      'What metrics do you both use to measure productivity?',
    ],
    personas: [
      { id: 'en-p1', name: 'Maya', role: 'Tech Lead · NY', dialectCode: 'en-US', accentLabel: 'en-US', stancePt: 'Defende trabalho remoto' },
      { id: 'en-p2', name: 'Oliver', role: 'Operations · Londres', dialectCode: 'en-GB', accentLabel: 'en-GB', stancePt: 'Defende modelo presencial' },
    ],
  },
  {
    id: 'debate-es-tourism',
    languageCode: 'es',
    titlePt: 'Debate: Turismo Sostenible en Ciudades Históricas',
    titleEn: 'Debate: Turismo Sostenible',
    level: 'B1',
    personaName: 'Lucía & Mateo',
    personaRole: 'Madri (es-ES) vs. CDMX (es-MX)',
    settingPt: 'Debate sobre limites de turismo urbano entre Espanha e México.',
    goalsPt: ['Expressar opinião com conectores', 'Comparar vantagens econômicas e preservação'],
    openingEn: '¡Bienvenidos! Yo creo que limitar los alquileres turísticos protege el barrio, pero Mateo opina distinto. ¿Tú qué piensas?',
    openingPt: 'Bem-vindos! Acredito que limitar aluguéis turísticos protege o bairro, mas Mateo pensa diferente. O que você acha?',
    initialSuggestions: [
      'Creo que hace falta un equilibrio entre turismo y residentes.',
      'El turismo genera empleo, pero encarece la vivienda.',
    ],
    personas: [
      { id: 'es-p1', name: 'Lucía', role: 'Urbanista · Madri', dialectCode: 'es-ES', accentLabel: 'es-ES', stancePt: 'Regulação urbana' },
      { id: 'es-p2', name: 'Mateo', role: 'Empreendedor · CDMX', dialectCode: 'es-MX', accentLabel: 'es-MX', stancePt: 'Incentivo econômico' },
    ],
  },
  {
    id: 'debate-fr-ai',
    languageCode: 'fr',
    titlePt: 'Débat : L’IA dans l’Éducation',
    titleEn: 'Debate: AI in Education',
    level: 'B2',
    personaName: 'Camille & Marc',
    personaRole: 'Paris (fr-FR) vs. Montréal (fr-CA)',
    settingPt: 'Discussão sobre uso de IA nas escolas entre França e Quebec.',
    goalsPt: ['Formular argumentos estruturados', 'Reagir às falas dos dois painelistas'],
    openingEn: 'Bonjour ! Je pense que l’IA doit être encadrée en classe, alors que Marc y voit un outil d’autonomie. Quel est votre avis ?',
    openingPt: 'Olá! Penso que a IA deve ser regulada em sala, enquanto Marc vê nela autonomia. Qual é a sua opinião?',
    initialSuggestions: [
      'À mon avis, l’IA est utile si l’élève garde un esprit critique.',
      'Il faut former les enseignants avant d’adopter ces outils.',
    ],
    personas: [
      { id: 'fr-p1', name: 'Camille', role: 'Professeure · Paris', dialectCode: 'fr-FR', accentLabel: 'fr-FR', stancePt: 'Uso guiado e cauteloso' },
      { id: 'fr-p2', name: 'Marc', role: 'EdTech · Montréal', dialectCode: 'fr-CA', accentLabel: 'fr-CA', stancePt: 'Inovação aberta' },
    ],
  },
  {
    id: 'debate-it-mobility',
    languageCode: 'it',
    titlePt: 'Dibattito: Mobilità Verde nelle Città',
    titleEn: 'Debate: Green Urban Mobility',
    level: 'B1',
    personaName: 'Giulia & Lorenzo',
    personaRole: 'Roma (it-IT) vs. Milão (it-IT-MIL)',
    settingPt: 'Debate sobre zonas de tráfego limitado e transporte público.',
    goalsPt: ['Opinar sobre transporte urbano', 'Responder aos dois sotaques italianos'],
    openingEn: 'Ciao! Io sostengo le zone pedonali in centro, mentre Lorenzo preferisce potenziare prima la metro. Tu cosa ne pensi?',
    openingPt: 'Oi! Eu apoio áreas de pedestres no centro, enquanto Lorenzo prefere reforçar o metrô antes. O que você acha?',
    initialSuggestions: [
      'Secondo me servono entrambi: piste ciclabili e mezzi puntuali.',
      'Senza trasporti efficienti, chiudere il centro è difficile.',
    ],
    personas: [
      { id: 'it-p1', name: 'Giulia', role: 'Architetta · Roma', dialectCode: 'it-IT', accentLabel: 'it-IT', stancePt: 'Centros sem carros' },
      { id: 'it-p2', name: 'Lorenzo', role: 'Ingegnere · Milão', dialectCode: 'it-IT-MIL', accentLabel: 'it-IT-MIL', stancePt: 'Foco em metrô e trens' },
    ],
  },
  {
    id: 'debate-de-energy',
    languageCode: 'de',
    titlePt: 'Debatte: Energiewende und Alltag',
    titleEn: 'Debate: Energy Transition',
    level: 'B2',
    personaName: 'Lukas & Anna',
    personaRole: 'Berlin (de-DE) vs. Wien (de-AT)',
    settingPt: 'Painel DACH sobre sustentabilidade e custos de energia.',
    goalsPt: ['Usar conectores causais em alemão', 'Contrastar os dois pontos de vista'],
    openingEn: 'Willkommen! Ich setze auf schnellen Solar-Ausbau, während Anna auf bezahlbare Übergangslösungen pocht. Wie sehen Sie das?',
    openingPt: 'Bem-vindo! Aposto na expansão solar rápida, enquanto Anna defende soluções acessíveis de transição. Como você vê isso?',
    initialSuggestions: [
      'Meiner Meinung nach müssen Klimaziele sozial verträglich bleiben.',
      'Beide Perspektiven sind wichtig für eine stabile Versorgung.',
    ],
    personas: [
      { id: 'de-p1', name: 'Lukas', role: 'Klimaexperte · Berlin', dialectCode: 'de-DE', accentLabel: 'de-DE', stancePt: 'Transição acelerada' },
      { id: 'de-p2', name: 'Anna', role: 'Ökonomin · Wien', dialectCode: 'de-AT', accentLabel: 'de-AT', stancePt: 'Equilíbrio de custos' },
    ],
  },
  {
    id: 'debate-ru-megacities',
    languageCode: 'ru',
    titlePt: 'Дебаты: Жизнь в мегаполисе или в тихом городе',
    titleEn: 'Debate: Megacity vs. Quiet City',
    level: 'B1',
    personaName: 'Анна & Дмитрий',
    personaRole: 'Moscou (ru-RU) vs. São Petersburgo (ru-SPB)',
    settingPt: 'Debate sobre ritmo de vida e oportunidades profissionais.',
    goalsPt: ['Comparar vantagens de cidades grandes e médias', 'Interagir com ambos'],
    openingEn: 'Привет! Я обожаю быстрый ритм Москвы, а Дмитрий ценит спокойствие Петербурга. А что выбираете вы?',
    openingPt: 'Oi! Eu adoro o ritmo rápido de Moscou, e Dmitry valoriza a calma de São Petersburgo. O que você escolhe?',
    initialSuggestions: [
      'Мне нравится энергия большого города, но важен и отдых.',
      'В спокойном городе легче сосредоточиться на творчестве.',
    ],
    personas: [
      { id: 'ru-p1', name: 'Анна', role: 'Менеджер · Москва', dialectCode: 'ru-RU', accentLabel: 'ru-RU', stancePt: 'Ritmo de metrópole' },
      { id: 'ru-p2', name: 'Дмитрий', role: 'Дизайнер · СПб', dialectCode: 'ru-SPB', accentLabel: 'ru-SPB', stancePt: 'Qualidade de vida' },
    ],
  },
  {
    id: 'debate-ja-workstyle',
    languageCode: 'ja',
    titlePt: 'ディベート：東京のスピード vs 大阪の柔軟さ',
    titleEn: 'Debate: Work Culture Tokyo vs. Kansai',
    level: 'B1',
    personaName: '健太 & 美咲',
    personaRole: 'Tóquio (ja-JP) vs. Kansai (ja-KANSAI)',
    settingPt: 'Discussão sobre estilo de trabalho e comunicação no Japão.',
    goalsPt: ['Expressar preferência em japonês educado', 'Responder aos dois debatedores'],
    openingEn: 'こんにちは！私は計画重視の東京スタイルが好きですが、美咲さんは柔軟な関西スタイル派です。どちらが良いと思いますか？',
    openingPt: 'Olá! Eu gosto do estilo planejado de Tóquio, mas Misaki prefere a flexibilidade de Kansai. Qual você acha melhor?',
    initialSuggestions: [
      '計画性と柔軟性のバランスが一番大切だと思います。',
      'チームによって合うスタイルが変わりますね。',
    ],
    personas: [
      { id: 'ja-p1', name: '健太', role: '企画 · 東京', dialectCode: 'ja-JP', accentLabel: 'ja-JP', stancePt: 'Estrutura e pontualidade' },
      { id: 'ja-p2', name: '美咲', role: '広報 · 大阪', dialectCode: 'ja-KANSAI', accentLabel: 'ja-KANSAI', stancePt: 'Flexibilidade e diálogo' },
    ],
  },
  {
    id: 'debate-zh-cashless',
    languageCode: 'zh',
    titlePt: '辩论：无现金社会与隐私平衡',
    titleEn: 'Debate: Cashless Society & Privacy',
    level: 'B1',
    personaName: '小王 & 怡君',
    personaRole: 'Pequim (zh-CN) vs. Taipé (zh-TW)',
    settingPt: 'Debate sobre pagamentos digitais vs. dinheiro físico.',
    goalsPt: ['Apresentar prós e contras em mandarim', 'Dialogar com ambos os perfis'],
    openingEn: '你好！我觉得移动支付非常方便，不过怡君提醒大家要保留现金选择。你怎么看？',
    openingPt: 'Olá! Acho o pagamento móvel super prático, mas Yijun lembra de manter opção em dinheiro. O que você acha?',
    initialSuggestions: [
      '数字支付很高效，但也应该照顾老年人使用现金的习惯。',
      '安全与便利同样重要。',
    ],
    personas: [
      { id: 'zh-p1', name: '小王', role: '产品经理 · 北京', dialectCode: 'zh-CN', accentLabel: 'zh-CN', stancePt: '100% digital' },
      { id: 'zh-p2', name: '怡君', role: '研究员 · 台北', dialectCode: 'zh-TW', accentLabel: 'zh-TW', stancePt: 'Inclusão e privacidade' },
    ],
  },
  {
    id: 'debate-ar-media',
    languageCode: 'ar',
    titlePt: 'نقاش: الفصحى أم اللهجات في الإعلام الرقمي',
    titleEn: 'Debate: MSA vs. Dialects in Digital Media',
    level: 'B1',
    personaName: 'سارة & أحمد',
    personaRole: 'Riade (ar-SA) vs. Cairo (ar-EG)',
    settingPt: 'Debate sobre árabe padrão e dialetos em podcasts e vídeos.',
    goalsPt: ['Comparar alcance regional vs. clareza pan-árabe', 'Responder a ambos'],
    openingEn: 'مرحباً! أفضّل الفصحى في البرامج التعليمية، بينما يرى أحمد أن اللهجة أقرب للجمهور. ما رأيك؟',
    openingPt: 'Olá! Prefiro o árabe padrão em programas educativos, enquanto Ahmed vê o dialeto mais próximo do público. Qual sua opinião?',
    initialSuggestions: [
      'أعتقد أن المزج بين الفصحى واللهجة هو الحل الأفضل.',
      'الفصحى توحد الجميع واللهجة تضيف دفئاً.',
    ],
    personas: [
      { id: 'ar-p1', name: 'سارة', role: 'إعلامية · الرياض', dialectCode: 'ar-SA', accentLabel: 'ar-SA', stancePt: 'Defende Fusha' },
      { id: 'ar-p2', name: 'أحمد', role: 'صانع محتوى · القاهرة', dialectCode: 'ar-EG', accentLabel: 'ar-EG', stancePt: 'Defende dialeto egípcio' },
    ],
  },
  {
    id: 'debate-nl-cycling',
    languageCode: 'nl',
    titlePt: 'Debat: Fietsinfrastructuur vs. Openbaar Vervoer',
    titleEn: 'Debate: Cycling vs. Public Transit',
    level: 'A2',
    personaName: 'Daan & Lotte',
    personaRole: 'Amsterdam (nl-NL) vs. Antwerpen (nl-BE)',
    settingPt: 'Debate sobre prioridade entre ciclovias e trens regionais.',
    goalsPt: ['Opinar sobre mobilidade sustentável', 'Interagir com ambos'],
    openingEn: 'Hoi! Ik kies altijd voor de fiets in de stad, maar Lotte investeert liever in snelle treinen. Wat vind jij?',
    openingPt: 'Oi! Eu sempre escolho a bicicleta na cidade, mas Lotte prefere investir em trens rápidos. O que você acha?',
    initialSuggestions: [
      'Ik denk dat de fiets en de trein elkaar goed aanvullen.',
      'Voor lange afstanden is de trein natuurlijk praktischer.',
    ],
    personas: [
      { id: 'nl-p1', name: 'Daan', role: 'Stadsplanner · Amsterdam', dialectCode: 'nl-NL', accentLabel: 'nl-NL', stancePt: 'Prioridade para bicicletas' },
      { id: 'nl-p2', name: 'Lotte', role: 'Beleidsmaker · Antwerpen', dialectCode: 'nl-BE', accentLabel: 'nl-BE', stancePt: 'Prioridade para trens' },
    ],
  },
  {
    id: 'debate-af-conservation',
    languageCode: 'af',
    titlePt: 'Debat: Ekotoerisme en Natuurbewaring',
    titleEn: 'Debate: Ecotourism & Conservation',
    level: 'B1',
    personaName: 'Pieter & Annelize',
    personaRole: 'Pretória (af-ZA) vs. Cidade do Cabo (af-CPT)',
    settingPt: 'Debate sobre turismo sustentável em reservas naturais.',
    goalsPt: ['Argumentar sobre proteção ambiental', 'Responder aos dois debatedores'],
    openingEn: 'Hallo! Ek dink ekotoerisme befonds natuurbewaring, maar Annelize wil besoekersgetalle beperk. Wat dink jy?',
    openingPt: 'Olá! Acho que o ecoturismo financia a conservação, mas Annelize quer limitar visitantes. O que você acha?',
    initialSuggestions: [
      'Beperkte en goed beheerde toerisme beskerm die natuur die beste.',
      'Plaaslike gemeenskappe moet ook daarby baat vind.',
    ],
    personas: [
      { id: 'af-p1', name: 'Pieter', role: 'Gids · Pretoria', dialectCode: 'af-ZA', accentLabel: 'af-ZA', stancePt: 'Expansão do ecoturismo' },
      { id: 'af-p2', name: 'Annelize', role: 'Bioloog · Kaapstad', dialectCode: 'af-CPT', accentLabel: 'af-CPT', stancePt: 'Controle rigoroso' },
    ],
  },
  {
    id: 'debate-sv-workweek',
    languageCode: 'sv',
    titlePt: 'Debatt: Sex Timmars Arbetsdag',
    titleEn: 'Debate: 6-Hour Workday',
    level: 'B1',
    personaName: 'Erik & Freja',
    personaRole: 'Estocolmo (sv-SE) vs. Gotemburgo (sv-GBG)',
    settingPt: 'Debate sueco sobre jornada de 6 horas e equilíbrio vida-trabalho.',
    goalsPt: ['Apresentar argumentos de produtividade e bem-estar', 'Dialogar com ambos'],
    openingEn: 'Hej! Jag tycker sex timmars arbetsdag ökar fokus, medan Freja oroar sig för kostnaderna. Vad tycker du?',
    openingPt: 'Oi! Acho que a jornada de 6h aumenta o foco, enquanto Freja se preocupa com os custos. O que você acha?',
    initialSuggestions: [
      'Kortare arbetsdagar kan ge bättre hälsa och färre sjukdagar.',
      'Det beror mycket på vilken bransch man arbetar i.',
    ],
    personas: [
      { id: 'sv-p1', name: 'Erik', role: 'HR-chef · Stockholm', dialectCode: 'sv-SE', accentLabel: 'sv-SE', stancePt: 'A favor de 6 horas' },
      { id: 'sv-p2', name: 'Freja', role: 'Ekonom · Göteborg', dialectCode: 'sv-GBG', accentLabel: 'sv-GBG', stancePt: 'Cautela financeira' },
    ],
  },
  {
    id: 'debate-tr-cuisine',
    languageCode: 'tr',
    titlePt: 'Tartışma: Geleneksel Mutfak vs. Modern Füzyon',
    titleEn: 'Debate: Traditional vs. Modern Cuisine',
    level: 'B1',
    personaName: 'Elif & Emre',
    personaRole: 'Istambul (tr-TR) vs. Ancara (tr-TR-ANK)',
    settingPt: 'Debate gastronômico sobre preservar receitas ou inovar.',
    goalsPt: ['Expressar gosto e argumento em turco', 'Responder aos dois debatedores'],
    openingEn: 'Merhaba! Ben geleneksel tariflerin korunmasından yanayım, Emre ise modern yorumları seviyor. Senin fikrin ne?',
    openingPt: 'Olá! Sou a favor de preservar receitas tradicionais, já Emre gosta de releituras modernas. Qual sua opinião?',
    initialSuggestions: [
      'Geleneksel lezzetleri koruyarak yaratıcı dokunuşlar eklemek harika.',
      'İki yaklaşım da mutfak kültürünü zenginleştiriyor.',
    ],
    personas: [
      { id: 'tr-p1', name: 'Elif', role: 'Şef · İstanbul', dialectCode: 'tr-TR', accentLabel: 'tr-TR', stancePt: 'Tradição culinária' },
      { id: 'tr-p2', name: 'Emre', role: 'Gurme · Ankara', dialectCode: 'tr-TR-ANK', accentLabel: 'tr-TR-ANK', stancePt: 'Gastronomia moderna' },
    ],
  },
  {
    id: 'debate-he-tech',
    languageCode: 'he',
    titlePt: 'דיון: חדשנות מהירה מול רגולציה טכנולוגית',
    titleEn: 'Debate: Fast Innovation vs. Tech Regulation',
    level: 'B1',
    personaName: 'נועה & דניאל',
    personaRole: 'Tel Aviv (he-IL) vs. Jerusalém (he-IL-JER)',
    settingPt: 'Debate sobre startups, inovação e ética digital.',
    goalsPt: ['Posicionar-se sobre regulação e inovação', 'Responder a ambos'],
    openingEn: 'שלום! אני בעד חדשנות חופשית לסטארטאפים, אבל דניאל מדגיש שצריך רגולציה ברורה. מה דעתך?',
    openingPt: 'Olá! Sou a favor de inovação livre para startups, mas Daniel enfatiza regulação clara. O que você acha?',
    initialSuggestions: [
      'צריך איזון חכם שמגן על המשתמשים בלי לעצור יזמות.',
      'שקיפות טכנולוגית בונה אמון לטווח ארוך.',
    ],
    personas: [
      { id: 'he-p1', name: 'נועה', role: 'יזמית · תל אביב', dialectCode: 'he-IL', accentLabel: 'he-IL', stancePt: 'Inovação ágil' },
      { id: 'he-p2', name: 'דניאל', role: 'משפטן · ירושלים', dialectCode: 'he-IL-JER', accentLabel: 'he-IL-JER', stancePt: 'Regulação ética' },
    ],
  },
  {
    id: 'debate-nb-digital',
    languageCode: 'nb',
    titlePt: 'Debatt: Papirbøker eller Digitale Lærebøker',
    titleEn: 'Debate: Paper vs. Digital Textbooks',
    level: 'A2',
    personaName: 'Ingrid & Henrik',
    personaRole: 'Oslo (nb-NO) vs. Bergen (nb-NO-BGO)',
    settingPt: 'Debate educacional sobre leitura em papel versus telas.',
    goalsPt: ['Comparar leitura impressa e digital', 'Interagir com ambos'],
    openingEn: 'Hei! Jeg lærer best med papirbøker, mens Henrik foretrekker digitale verktøy. Hva fungerer best for deg?',
    openingPt: 'Oi! Eu aprendo melhor com livros de papel, enquanto Henrik prefere ferramentas digitais. O que funciona melhor para você?',
    initialSuggestions: [
      'Papirbøker gir mindre distraksjon, men digitale er lettere å søke i.',
      'En kombinasjon av begge deler er ofte best.',
    ],
    personas: [
      { id: 'nb-p1', name: 'Ingrid', role: 'Lærer · Oslo', dialectCode: 'nb-NO', accentLabel: 'nb-NO', stancePt: 'Livros impressos' },
      { id: 'nb-p2', name: 'Henrik', role: 'Utvikler · Bergen', dialectCode: 'nb-NO-BGO', accentLabel: 'nb-NO-BGO', stancePt: 'Recursos digitais' },
    ],
  },
  {
    id: 'debate-da-design',
    languageCode: 'da',
    titlePt: 'Debat: Minimalisme vs. Farverig Arkitektur',
    titleEn: 'Debate: Minimalism vs. Colorful Architecture',
    level: 'B1',
    personaName: 'Sofie & Mikkel',
    personaRole: 'Copenhague (da-DK) vs. Aarhus (da-DK-AAR)',
    settingPt: 'Debate sobre design nórdico clássico e novas tendências urbanas.',
    goalsPt: ['Descrever preferências estéticas em dinamarquês', 'Responder a ambos'],
    openingEn: 'Hej! Jeg elsker nordisk minimalisme, mens Mikkel savner flere farver i bybilledet. Hvad foretrækker du?',
    openingPt: 'Oi! Eu amo o minimalismo nórdico, enquanto Mikkel sente falta de mais cores na cidade. O que você prefere?',
    initialSuggestions: [
      'Minimalisme er roligt, men varme farver skaber mere liv.',
      'Det vigtigste er funktionelle og bæredygtige bygninger.',
    ],
    personas: [
      { id: 'da-p1', name: 'Sofie', role: 'Arkitekt · København', dialectCode: 'da-DK', accentLabel: 'da-DK', stancePt: 'Minimalismo nórdico' },
      { id: 'da-p2', name: 'Mikkel', role: 'Designer · Aarhus', dialectCode: 'da-DK-AAR', accentLabel: 'da-DK-AAR', stancePt: 'Cores e expressão' },
    ],
  },
  {
    id: 'debate-pt-lusophone',
    languageCode: 'pt',
    titlePt: 'Debate Lusófono: Ortografia e Expressões Regionais',
    titleEn: 'Debate: Lusophone Expressions',
    level: 'B1',
    personaName: 'Mariana & Inês',
    personaRole: 'São Paulo (pt-BR-SP) vs. Lisboa (pt-PT)',
    settingPt: 'Mesa-redonda sobre diversidade do português no Brasil e em Portugal.',
    goalsPt: ['Comparar usos do gerúndio e infinitivo', 'Dialogar com as duas variantes'],
    openingEn: 'Oi! Aqui no Brasil usamos muito o gerúndio, enquanto a Inês prefere "estar a fazer" em Lisboa. Qual forma você acha mais expressiva?',
    openingPt: 'Oi! Aqui no Brasil usamos muito o gerúndio, enquanto a Inês prefere "estar a fazer" em Lisboa. Qual forma você acha mais expressiva?',
    initialSuggestions: [
      'As duas variantes são riquíssimas e fáceis de entender com prática.',
      'Gosto de aprender expressões de ambos os lados do Atlântico.',
    ],
    personas: [
      { id: 'pt-p1', name: 'Mariana', role: 'Editora · São Paulo', dialectCode: 'pt-BR-SP', accentLabel: 'pt-BR-SP', stancePt: 'Português brasileiro' },
      { id: 'pt-p2', name: 'Inês', role: 'Linguista · Lisboa', dialectCode: 'pt-PT', accentLabel: 'pt-PT', stancePt: 'Português europeu' },
    ],
  },
];

export function getDebateScenariosForLanguage(
  languageCode: LanguageCode,
): MultiSpeakerDebateScenario[] {
  const scoped = MULTI_SPEAKER_DEBATE_SCENARIOS.filter(
    (s) => s.languageCode === languageCode,
  );
  return scoped.length > 0
    ? scoped
    : MULTI_SPEAKER_DEBATE_SCENARIOS.filter((s) => s.languageCode === 'en');
}
