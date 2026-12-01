/**
 * @file src/data/multiAccentDialogues.ts
 * @description Diálogos multi-sotaque cobrindo todos os 17 idiomas com códigos de dialeto válidos de regionalAccents.ts.
 * @exports MultiAccentLine, MultiAccentDialogue, MULTI_ACCENT_DIALOGUES, getMultiAccentDialogues
 */
import type { CEFRLevel, LanguageCode } from '../types/learning';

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
