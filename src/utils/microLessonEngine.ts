/**
 * @file src/utils/microLessonEngine.ts
 * @description Gerador de micro-lições adaptativas de 3 minutos (4 desafios rápidos a partir de mistakeBank, newsArticlesReadIds, vocab, atas de aula ao vivo e fallback curado nos 17 idiomas).
 * @exports MicroChallengeSource, MicroChallenge, MicroLessonPlan, LiveNotesMicroLesson, generateMicroLesson, buildMicroLessonFromLiveNotes
 */
import type {
  LanguageCode,
  LiveSessionRecord,
  MistakeEntry,
  VocabCard,
} from '../types/learning';

export type MicroChallengeSource = 'mistake' | 'news' | 'vocab' | 'curated';

export interface MicroChallenge {
  id: string;
  source: MicroChallengeSource;
  sourceLabelPt: string;
  promptPt: string;
  contextText?: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanationPt: string;
  audioText?: string;
}

export interface MicroLessonPlan {
  languageCode: LanguageCode;
  titlePt: string;
  estimatedMinutes: 3;
  xpReward: 25;
  challenges: MicroChallenge[];
}

interface CuratedSeed {
  promptPt: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanationPt: string;
  audioText?: string;
}

const CURATED_FALLBACKS: Record<LanguageCode, CuratedSeed[]> = {
  en: [
    {
      promptPt: 'Escolha a preposição natural em inglês:',
      question: 'She is very good ___ explaining complex ideas.',
      options: ['at', 'in', 'on', 'for'],
      correctIndex: 0,
      explanationPt: 'Em inglês, o adjetivo "good" combina com a preposição "at" para habilidades (good at).',
      audioText: 'She is very good at explaining complex ideas.',
    },
    {
      promptPt: 'Identifique o falso cognato:',
      question: 'Qual é o significado real de "actually" em inglês?',
      options: ['Na verdade', 'Atualmente', 'Apenas', 'Eventualmente'],
      correctIndex: 0,
      explanationPt: '"Actually" significa "na verdade"; "atualmente" se diz "currently" ou "nowadays".',
    },
    {
      promptPt: 'Complete com o tempo verbal correto:',
      question: 'I ___ here since 2022.',
      options: ['have lived', 'am living', 'live', 'was living'],
      correctIndex: 0,
      explanationPt: 'Com "since + ponto no passado", usamos Present Perfect (have lived).',
      audioText: 'I have lived here since 2022.',
    },
    {
      promptPt: 'Registro de cortesia no trabalho:',
      question: 'Qual opção soa mais profissional em um e-mail?',
      options: [
        'Could you please send me the report?',
        'Send me the report now.',
        'Gimme the report.',
        'You must give the report.',
      ],
      correctIndex: 0,
      explanationPt: '"Could you please..." suaviza o pedido e é o padrão educado no ambiente corporativo.',
      audioText: 'Could you please send me the report?',
    },
  ],
  es: [
    {
      promptPt: 'Evite a armadilha do portunhol:',
      question: 'Em espanhol, o que significa "embarazada"?',
      options: ['Grávida', 'Envergonhada', 'Embaraçada', 'Confusa'],
      correctIndex: 0,
      explanationPt: '"Embarazada" significa "grávida". Para "envergonhada", use "avergonzada".',
    },
    {
      promptPt: 'Escolha a preposição correta:',
      question: 'Voy ___ viajar a Madrid mañana.',
      options: ['a', 'para', 'en', 'de'],
      correctIndex: 0,
      explanationPt: 'A perífrase de futuro próximo em espanhol é "ir + a + infinitivo".',
      audioText: 'Voy a viajar a Madrid mañana.',
    },
    {
      promptPt: 'Uso de "muy" vs "mucho":',
      question: 'Hace ___ frío hoy por la mañana.',
      options: ['mucho', 'muy', 'mucha', 'más'],
      correctIndex: 0,
      explanationPt: 'Com substantivos como "frío" e "calor", usa-se "mucho" (e não "muy").',
      audioText: 'Hace mucho frío hoy por la mañana.',
    },
    {
      promptPt: 'Expressão cotidiana:',
      question: 'Como responder educadamente a "Muchas gracias"?',
      options: ['De nada, con mucho gusto.', 'No hay problema nada.', 'Sí, por favor.', 'Hasta luego.'],
      correctIndex: 0,
      explanationPt: '"De nada, con mucho gusto" é uma resposta natural e cordial em todo o mundo hispânico.',
      audioText: 'De nada, con mucho gusto.',
    },
  ],
  fr: [
    {
      promptPt: 'Escolha o auxiliar correto no Passé Composé:',
      question: 'Elle ___ arrivée à Paris hier soir.',
      options: ['est', 'a', 'fait', 'va'],
      correctIndex: 0,
      explanationPt: 'O verbo "arriver" (movimento) conjuga com o auxiliar "être" e concorda com o sujeito.',
      audioText: 'Elle est arrivée à Paris hier soir.',
    },
    {
      promptPt: 'Falso cognato clássico:',
      question: 'O que significa "entendre" em francês?',
      options: ['Ouvir', 'Entender', 'Esperar', 'Tentar'],
      correctIndex: 0,
      explanationPt: '"Entendre" significa "ouvir". "Entender/compreender" é "comprendre".',
    },
    {
      promptPt: 'Artigo partitivo:',
      question: 'Je voudrais ___ eau, s’il vous plaît.',
      options: ['de l’', 'du', 'de la', 'des'],
      correctIndex: 0,
      explanationPt: 'Diante de vogal ou h mudo, o partitivo é "de l’" (de l’eau).',
      audioText: "Je voudrais de l'eau, s'il vous plaît.",
    },
    {
      promptPt: 'Registro formal vs informal:',
      question: 'Como pedir a conta educadamente em um café?',
      options: [
        'L’addition, s’il vous plaît.',
        'Donne-moi le papier.',
        'Combien ça coûte vite?',
        'Je veux partir maintenant.',
      ],
      correctIndex: 0,
      explanationPt: '"L’addition, s’il vous plaît" é a forma padrão e educada em restaurantes franceses.',
      audioText: "L'addition, s'il vous plaît.",
    },
  ],
  it: [
    {
      promptPt: 'Falso cognato italiano:',
      question: 'Qual é o significado de "salire" em italiano?',
      options: ['Subir', 'Sair', 'Salvar', 'Salgar'],
      correctIndex: 0,
      explanationPt: '"Salire" significa "subir". "Sair" é "uscire".',
    },
    {
      promptPt: 'Preposição articulada:',
      question: 'Vado ___ stazione per prendere il treno.',
      options: ['alla', 'nella', 'sulla', 'dalla'],
      correctIndex: 0,
      explanationPt: 'Com direção a um local feminino singular usa-se "a + la = alla".',
      audioText: 'Vado alla stazione per prendere il treno.',
    },
    {
      promptPt: 'Cortesia em italiano:',
      question: 'Qual tratamento é formal para desconhecidos?',
      options: ['Lei', 'Tu', 'Voi', 'Loro'],
      correctIndex: 0,
      explanationPt: 'O pronome "Lei" (com verbo na 3ª pessoa do singular) é o tratamento formal padrão.',
    },
    {
      promptPt: 'Complete a frase cotidiana:',
      question: 'Mi ___ prendere un caffè, per favore.',
      options: ['può', 'posso', 'vuoi', 'devo'],
      correctIndex: 0,
      explanationPt: 'Ao pedir algo ao atendente no singular formal: "Mi può..." ou "Vorrei...".',
      audioText: 'Mi può prendere un caffè, per favore.',
    },
  ],
  de: [
    {
      promptPt: 'Ordem verbal em alemão (V2):',
      question: 'Heute ___ ich nach Berlin.',
      options: ['fahre', 'ich fahre', 'gefahren', 'fahren'],
      correctIndex: 0,
      explanationPt: 'Na oração principal alemã, o verbo conjugado ocupa sempre a 2ª posição (V2).',
      audioText: 'Heute fahre ich nach Berlin.',
    },
    {
      promptPt: 'Falso cognato alemão:',
      question: 'O que significa "bekommen" em alemão?',
      options: ['Receber / ganhar', 'Tornar-se', 'Comer', 'Começar'],
      correctIndex: 0,
      explanationPt: '"Bekommen" significa "receber". "Tornar-se" é "werden".',
    },
    {
      promptPt: 'Preposição com dativo:',
      question: 'Ich komme ___ dem Büro.',
      options: ['aus', 'in', 'auf', 'für'],
      correctIndex: 0,
      explanationPt: '"Aus" exige dativo e indica origem de dentro de um lugar fechado.',
      audioText: 'Ich komme aus dem Büro.',
    },
    {
      promptPt: 'Registro formal:',
      question: 'Qual saudação é adequada para um e-mail formal?',
      options: ['Sehr geehrte Damen und Herren,', 'Hallo Leute!', 'Was geht?', 'Tschüss!'],
      correctIndex: 0,
      explanationPt: '"Sehr geehrte Damen und Herren" é a abertura formal clássica.',
    },
  ],
  ru: [
    {
      promptPt: 'Preposição de localização (Prepositivo):',
      question: 'Я живу ___ Москве.',
      options: ['в', 'на', 'из', 'к'],
      correctIndex: 0,
      explanationPt: 'Para cidades e países em russo, usa-se "в" + caso prepositivo (в Москве).',
      audioText: 'Я живу в Москве.',
    },
    {
      promptPt: 'Falso cognato russo:',
      question: 'O que significa "магазин" (magazin)?',
      options: ['Loja', 'Revista', 'Armazém militar', 'Jornal'],
      correctIndex: 0,
      explanationPt: '"Магазин" significa "loja"; "revista" em russo é "журнал".',
    },
    {
      promptPt: 'Tratamento formal vs informal:',
      question: 'Qual pronome usar ao falar com um professor ou desconhecido?',
      options: ['Вы', 'Ты', 'Он', 'Мы'],
      correctIndex: 0,
      explanationPt: '"Вы" é o tratamento educado/formal no singular e plural.',
    },
    {
      promptPt: 'Expressão essencial:',
      question: 'Como dizer "Com licença / Desculpe" em russo?',
      options: ['Извините', 'Спасибо', 'Пожалуйста', 'Привет'],
      correctIndex: 0,
      explanationPt: '"Извините" é a forma educada para pedir licença ou desculpas.',
      audioText: 'Извините',
    },
  ],
  ja: [
    {
      promptPt: 'Partícula de lugar de ação:',
      question: 'カフェ___ コーヒーを飲みます。',
      options: ['で', 'に', 'へ', 'が'],
      correctIndex: 0,
      explanationPt: 'A partícula "で" (de) indica o local onde uma ação acontece.',
      audioText: 'カフェでコーヒーを飲みます。',
    },
    {
      promptPt: 'Registro polido vs casual:',
      question: 'Qual forma é polida (Teineigo) para "obrigado"?',
      options: ['ありがとうございます', 'ありがとう', 'どうも', 'すみません'],
      correctIndex: 0,
      explanationPt: '"ありがとうございます" é a forma polida padrão com colegas e desconhecidos.',
      audioText: 'ありがとうございます',
    },
    {
      promptPt: 'Partícula de objeto direto:',
      question: '日本語___ 勉強します。',
      options: ['を', 'は', 'で', 'と'],
      correctIndex: 0,
      explanationPt: '"を" (o) marca o objeto direto do verbo (estudar japonês).',
      audioText: '日本語を勉強します。',
    },
    {
      promptPt: 'Expressão cultural:',
      question: 'O que se diz antes de começar uma refeição no Japão?',
      options: ['いただきます', 'ごちそうさま', 'おやすみ', 'いってきます'],
      correctIndex: 0,
      explanationPt: '"いただきます" expressa gratidão antes de comer.',
      audioText: 'いただきます',
    },
  ],
  zh: [
    {
      promptPt: 'Classificador correto (量词):',
      question: '我想喝一___咖啡。',
      options: ['杯', '个', '本', '条'],
      correctIndex: 0,
      explanationPt: 'Para bebidas em xícara ou copo, usa-se o classificador "杯" (bēi).',
      audioText: '我想喝一杯咖啡。',
    },
    {
      promptPt: 'Partícula de pergunta sim/não:',
      question: '你是老师___？',
      options: ['吗', '呢', '吧', '了'],
      correctIndex: 0,
      explanationPt: '"吗" (ma) no final da frase transforma a afirmação em pergunta direta.',
      audioText: '你是老师吗？',
    },
    {
      promptPt: 'Posse com 的:',
      question: 'Como dizer "meu livro" em mandarim?',
      options: ['我的书', '我书的', '的书我', '我在书'],
      correctIndex: 0,
      explanationPt: 'A estrutura possessiva é possuidor + 的 + objeto (我的书).',
      audioText: '我的书',
    },
    {
      promptPt: 'Cortesia em chinês:',
      question: 'Qual forma é mais respeitosa para "você"?',
      options: ['您 (nín)', '你 (nǐ)', '他 (tā)', '们 (men)'],
      correctIndex: 0,
      explanationPt: '"您" (nín) é usado com pessoas mais velhas, clientes ou superiores.',
    },
  ],
  ar: [
    {
      promptPt: 'Saudação padrão:',
      question: 'Qual é a resposta tradicional para "السلام عليكم"?',
      options: ['وعليكم السلام', 'شكرا جزيلا', 'مع السلامة', 'أهلا وسهلا'],
      correctIndex: 0,
      explanationPt: 'A resposta padrão e respeitosa é "وعليكم السلام" (Wa alaykum as-salam).',
      audioText: 'وعليكم السلام',
    },
    {
      promptPt: 'Preposição de lugar:',
      question: 'أعمل ___ مكتب قريب.',
      options: ['في', 'من', 'إلى', 'عن'],
      correctIndex: 0,
      explanationPt: '"في" (fī) indica "em / dentro de" um local.',
      audioText: 'أعمل في مكتب قريب.',
    },
    {
      promptPt: 'Artigo definido:',
      question: 'Qual prefixo funciona como artigo definido "o / a" em árabe?',
      options: ['الـ', 'بـ', 'لـ', 'و'],
      correctIndex: 0,
      explanationPt: 'O prefixo "الـ" (al-) torna o substantivo definido.',
    },
    {
      promptPt: 'Expressão cultural:',
      question: 'O que significa "إن شاء الله"?',
      options: ['Se Deus quiser', 'Muito obrigado', 'Bom dia', 'Com certeza não'],
      correctIndex: 0,
      explanationPt: 'Usa-se naturalmente ao falar de planos futuros.',
      audioText: 'إن شاء الله',
    },
  ],
  nl: [
    {
      promptPt: 'Ordem verbal em holandês (V2):',
      question: 'Morgen ___ ik naar Amsterdam.',
      options: ['ga', 'ik ga', 'gaan', 'gegaan'],
      correctIndex: 0,
      explanationPt: 'Assim como no alemão, após advérbio inicial o verbo vem na 2ª posição.',
      audioText: 'Morgen ga ik naar Amsterdam.',
    },
    {
      promptPt: 'Falso cognato holandês:',
      question: 'O que significa "winkel" em holandês?',
      options: ['Loja', 'Vinho', 'Janela', 'Ângulo'],
      correctIndex: 0,
      explanationPt: '"Winkel" significa "loja"; "vinho" é "wijn".',
    },
    {
      promptPt: 'Artigo de / het:',
      question: 'Qual artigo acompanha "huis" (casa)?',
      options: ['het', 'de', 'een de', 'die'],
      correctIndex: 0,
      explanationPt: '"Huis" é substantivo neutro: "het huis".',
      audioText: 'het huis',
    },
    {
      promptPt: 'Cortesia cotidiana:',
      question: 'Como dizer "Por favor" ao fazer um pedido?',
      options: ['Alstublieft', 'Dank je wel', 'Tot ziens', 'Goedemorgen'],
      correctIndex: 0,
      explanationPt: '"Alstublieft" é a forma educada para "por favor" (ou "aqui está").',
      audioText: 'Alstublieft',
    },
  ],
  af: [
    {
      promptPt: 'Dupla negação em africâner:',
      question: 'Ek praat ___ Frans ___.',
      options: ['nie ... nie', 'geen ... nie', 'nooit ... nie', 'niks ... nie'],
      correctIndex: 0,
      explanationPt: 'Em africâner, frases negativas simples fecham com um segundo "nie" ao final.',
      audioText: 'Ek praat nie Frans nie.',
    },
    {
      promptPt: 'Falso cognato / vocabulário:',
      question: 'O que significa "baie" em africâner?',
      options: ['Muito', 'Baía apenas', 'Pouco', 'Rápido'],
      correctIndex: 0,
      explanationPt: '"Baie" significa "muito" (ex: "Baie dankie" = Muito obrigado).',
      audioText: 'Baie dankie',
    },
    {
      promptPt: 'Passado com "het":',
      question: 'Ek ___ gister gewerk.',
      options: ['het', 'is', 'was', 'sal'],
      correctIndex: 0,
      explanationPt: 'O passado regular em africâner usa o auxiliar "het" + "ge-" no verbo.',
      audioText: 'Ek het gister gewerk.',
    },
    {
      promptPt: 'Saudação informal:',
      question: 'Como perguntar "Como vai?" em africâner?',
      options: ['Hoe gaan dit?', 'Waar woon jy?', 'Wat is dit?', 'Wie is jy?'],
      correctIndex: 0,
      explanationPt: '"Hoe gaan dit?" é a forma natural e amigável para perguntar como alguém está.',
      audioText: 'Hoe gaan dit?',
    },
  ],
  sv: [
    {
      promptPt: 'Ordem V2 em sueco:',
      question: 'Idag ___ jag svenska.',
      options: ['studerar', 'jag studerar', 'studera', 'studerade jag'],
      correctIndex: 0,
      explanationPt: 'Em sueco, o verbo conjugado mantém a segunda posição na frase declarativa.',
      audioText: 'Idag studerar jag svenska.',
    },
    {
      promptPt: 'Artigo definido posposto:',
      question: 'Como dizer "o livro" (en bok) em sueco?',
      options: ['boken', 'en boken', 'boket', 'den bok'],
      correctIndex: 0,
      explanationPt: 'Substantivos "en" recebem o sufixo "-en" no definido: boken.',
      audioText: 'boken',
    },
    {
      promptPt: 'Falso cognato sueco:',
      question: 'O que significa "rolig" em sueco?',
      options: ['Divertido / engraçado', 'Calmo', 'Roxo', 'Lento'],
      correctIndex: 0,
      explanationPt: 'Em sueco "rolig" significa "divertido" (diferente do dinamarquês/norueguês "rolig" = calmo!).',
    },
    {
      promptPt: 'Expressão cultural sueca:',
      question: 'O que é "fika" na cultura sueca?',
      options: ['Pausa social para café e doce', 'Hora de dormir', 'Reunião formal', 'Viagem de trem'],
      correctIndex: 0,
      explanationPt: '"Fika" é uma instituição cultural sueca de pausa para café e conversa.',
    },
  ],
  tr: [
    {
      promptPt: 'Harmonia vocálica (sufixo de lugar):',
      question: 'İstanbul’___ yaşıyorum.',
      options: ['da', 'de', 'ta', 'te'],
      correctIndex: 0,
      explanationPt: 'Após a última vogal "u" (posterior), usa-se "-da" para indicar localização.',
      audioText: 'İstanbulda yaşıyorum.',
    },
    {
      promptPt: 'Ordem da frase em turco (SOV):',
      question: 'Onde costuma ficar o verbo principal em turco?',
      options: ['No final da frase', 'Sempre no início', 'Antes do sujeito', 'Antes da preposição'],
      correctIndex: 0,
      explanationPt: 'O turco segue a ordem Sujeito–Objeto–Verbo (SOV).',
    },
    {
      promptPt: 'Cortesia essencial:',
      question: 'Como dizer "Obrigado" em turco?',
      options: ['Teşekkür ederim', 'Lütfen', 'Hoşça kal', 'Günaydın'],
      correctIndex: 0,
      explanationPt: '"Teşekkür ederim" é a forma educada padrão de agradecimento.',
      audioText: 'Teşekkür ederim',
    },
    {
      promptPt: 'Sufixo de negação verbal:',
      question: 'Qual partícula negativa vai dentro do verbo em "Bilmiyorum" (não sei)?',
      options: ['-mi- / -m-', '-da-', '-ler-', '-yor-'],
      correctIndex: 0,
      explanationPt: 'A negação verbal em turco usa -ma/-me (ou -mı/-mi antes de -yor).',
    },
  ],
  he: [
    {
      promptPt: 'Preposição inseparável:',
      question: 'אני גר ___תל אביב.',
      options: ['ב', 'ל', 'מ', 'כ'],
      correctIndex: 0,
      explanationPt: 'O prefixo "ב־" (be-) indica "em" e se junta diretamente à palavra.',
      audioText: 'אני גר בתל אביב.',
    },
    {
      promptPt: 'Saudação versátil:',
      question: 'Qual palavra serve para "olá", "tchau" e "paz"?',
      options: ['שלום (Shalom)', 'תודה (Toda)', 'בבקשה (Bevakasha)', 'סליחה (Slicha)'],
      correctIndex: 0,
      explanationPt: '"שלום" (Shalom) é usada tanto para cumprimentar quanto para se despedir.',
      audioText: 'שלום',
    },
    {
      promptPt: 'Partícula de objeto definido:',
      question: 'Qual palavra precede um objeto direto definido em hebraico?',
      options: ['את (et)', 'של (shel)', 'על (al)', 'עם (im)'],
      correctIndex: 0,
      explanationPt: '"את" (et) não tem tradução literal, mas é obrigatória antes de objeto direto definido.',
    },
    {
      promptPt: 'Cortesia no dia a dia:',
      question: 'Como dizer "Por favor / De nada"?',
      options: ['בבקשה (Bevakasha)', 'להתראות (Lehitraot)', 'בוקר טוב (Boker tov)', 'כן (Ken)'],
      correctIndex: 0,
      explanationPt: '"בבקשה" serve tanto para pedir ("por favor") quanto para responder ("de nada").',
      audioText: 'בבקשה',
    },
  ],
  nb: [
    {
      promptPt: 'Ordem V2 em norueguês:',
      question: 'Nå ___ vi norsk.',
      options: ['lærer', 'vi lærer', 'lære', 'lærte vi'],
      correctIndex: 0,
      explanationPt: 'Com advérbio no início ("Nå"), o verbo fica na 2ª posição antes do sujeito.',
      audioText: 'Nå lærer vi norsk.',
    },
    {
      promptPt: 'Falso cognato nórdico:',
      question: 'O que significa "frokost" em norueguês?',
      options: ['Café da manhã', 'Almoço', 'Jantar', 'Lanche da noite'],
      correctIndex: 0,
      explanationPt: '"Frokost" em norueguês é "café da manhã" (não almoço como em dinamarquês!).',
    },
    {
      promptPt: 'Cortesia cotidiana:',
      question: 'Como agradecer por algo em norueguês?',
      options: ['Tusen takk', 'Vær så snill', 'Unnskyld', 'Ha det'],
      correctIndex: 0,
      explanationPt: '"Tusen takk" (mil obrigados) é muito comum e caloroso.',
      audioText: 'Tusen takk',
    },
    {
      promptPt: 'Artigo definido sufixado:',
      question: 'Como fica "en kopp" (uma xícara) no definido "a xícara"?',
      options: ['koppen', 'en koppen', 'koppet', 'den kopp'],
      correctIndex: 0,
      explanationPt: 'Substantivos masculinos ("en") recebem "-en" no final: koppen.',
      audioText: 'koppen',
    },
  ],
  da: [
    {
      promptPt: 'Falso cognato dinamarquês:',
      question: 'O que significa "frokost" na Dinamarca?',
      options: ['Almoço', 'Café da manhã', 'Ceia', 'Sobremesa'],
      correctIndex: 0,
      explanationPt: 'Na Dinamarca, "frokost" é o almoço; café da manhã é "morgenmad".',
    },
    {
      promptPt: 'Ordem V2 em dinamarquês:',
      question: 'I dag ___ jeg til København.',
      options: ['rejser', 'jeg rejser', 'rejse', 'rejst'],
      correctIndex: 0,
      explanationPt: 'O verbo conjugado ocupa a segunda posição sintática.',
      audioText: 'I dag rejser jeg til København.',
    },
    {
      promptPt: 'Cultura dinamarquesa:',
      question: 'O que descreve o conceito de "hygge"?',
      options: ['Aconchego e bem-estar compartilhado', 'Pressa no trabalho', 'Competição esportiva', 'Formalidade rígida'],
      correctIndex: 0,
      explanationPt: '"Hygge" resume o valor cultural dinamarquês de conforto, acolhimento e presença.',
    },
    {
      promptPt: 'Cortesia:',
      question: 'Como dizer "Muito obrigado" em dinamarquês?',
      options: ['Mange tak', 'Undskyld', 'Farvel', 'Godmorgen'],
      correctIndex: 0,
      explanationPt: '"Mange tak" é a forma natural de agradecer com ênfase.',
      audioText: 'Mange tak',
    },
  ],
  pt: [
    {
      promptPt: 'Regência verbal em português:',
      question: 'Assinale a forma padrão para "assistir" no sentido de ver:',
      options: ['Assisti ao filme ontem.', 'Assisti o filme ontem.', 'Assisti no filme ontem.', 'Assisti para o filme ontem.'],
      correctIndex: 0,
      explanationPt: 'Na norma culta, "assistir" (presenciar/ver) é transitivo indireto e rege a preposição "a".',
      audioText: 'Assisti ao filme ontem.',
    },
    {
      promptPt: 'Colocação pronominal formal:',
      question: 'Qual abertura de e-mail formal está mais adequada?',
      options: [
        'Prezada equipe, encaminho o relatório em anexo.',
        'Oi galera, segue aí o arquivo.',
        'Me manda a resposta logo.',
        'E aí, beleza? Segue o texto.',
      ],
      correctIndex: 0,
      explanationPt: '"Prezada equipe" + vocabulário objetivo mantém o registro formal adequado.',
      audioText: 'Prezada equipe, encaminho o relatório em anexo.',
    },
    {
      promptPt: 'Crase obrigatória:',
      question: 'Vou ___ reunião das 15h.',
      options: ['à', 'a', 'há', 'na'],
      correctIndex: 0,
      explanationPt: 'Quem vai, vai "a" algum lugar + artigo "a" antes de "reunião" = crase "à".',
      audioText: 'Vou à reunião das 15h.',
    },
    {
      promptPt: 'Diferença PT-BR vs PT-PT:',
      question: 'Em Portugal, qual palavra equivale a "trem" (no Brasil)?',
      options: ['Comboio', 'Autocarro', 'Elétrico', 'Metro'],
      correctIndex: 0,
      explanationPt: 'Em PT-PT usa-se "comboio" para trem e "autocarro" para ônibus.',
    },
  ],
};

function buildMistakeChallenge(
  mistake: MistakeEntry,
  otherMistakes: MistakeEntry[],
  curated: CuratedSeed[],
): MicroChallenge {
  const distractorPool = [
    mistake.studentAnswer,
    ...otherMistakes.map((m) => m.expectedAnswer),
    ...curated.flatMap((c) => c.options),
  ]
    .filter((s): s is string => typeof s === 'string')
    .map((s) => s.trim())
    .filter((s) => s.length > 0 && s.toLowerCase() !== (mistake.expectedAnswer ?? '').trim().toLowerCase());

  const uniqueDistractors = Array.from(new Set(distractorPool)).slice(0, 3);
  while (uniqueDistractors.length < 3) {
    uniqueDistractors.push(`Opção ${uniqueDistractors.length + 1}`);
  }

  const options = [mistake.expectedAnswer, ...uniqueDistractors];
  // Rotate deterministically based on id length so correct answer isn't always index 0
  const shift = mistake.id.length % options.length;
  const rotated = [...options.slice(shift), ...options.slice(0, shift)];
  const correctIndex = rotated.indexOf(mistake.expectedAnswer);

  return {
    id: `micro-mistake-${mistake.id}`,
    source: 'mistake',
    sourceLabelPt: 'Caderno de Erros',
    promptPt: `Revisão de erro anterior (${mistake.topicTitle}):`,
    contextText: `Sua resposta anterior foi "${mistake.studentAnswer}".`,
    question: mistake.prompt,
    options: rotated,
    correctIndex: correctIndex >= 0 ? correctIndex : 0,
    explanationPt: mistake.explanation,
    audioText: mistake.expectedAnswer,
  };
}

function buildVocabChallenge(
  card: VocabCard,
  allVocab: VocabCard[],
  curated: CuratedSeed[],
): MicroChallenge {
  const distractors = allVocab
    .filter((c) => c.id !== card.id && c.translation !== card.translation)
    .map((c) => c.translation);

  const fallbackDistractors = curated.map((c) => c.options[0]);
  const pool = Array.from(new Set([...distractors, ...fallbackDistractors]))
    .filter((t) => t.toLowerCase() !== card.translation.toLowerCase())
    .slice(0, 3);

  while (pool.length < 3) {
    pool.push(`Significado ${pool.length + 1}`);
  }

  const options = [card.translation, ...pool];
  const shift = card.word.length % options.length;
  const rotated = [...options.slice(shift), ...options.slice(0, shift)];
  const correctIndex = rotated.indexOf(card.translation);

  return {
    id: `micro-vocab-${card.id}`,
    source: 'vocab',
    sourceLabelPt: 'Vocabulário SRS',
    promptPt: 'Qual é a tradução mais adequada para esta expressão?',
    contextText: card.exampleEn ? `Exemplo: "${card.exampleEn}"` : undefined,
    question: card.word,
    options: rotated,
    correctIndex: correctIndex >= 0 ? correctIndex : 0,
    explanationPt: card.examplePt
      ? `"${card.word}" = "${card.translation}". Exemplo: "${card.examplePt}".`
      : `"${card.word}" significa "${card.translation}".`,
    audioText: card.word,
  };
}

function buildNewsChallenge(
  articleId: string,
  languageCode: LanguageCode,
  curatedSeed: CuratedSeed,
): MicroChallenge {
  return {
    id: `micro-news-${articleId}`,
    source: 'news',
    sourceLabelPt: 'Notícias Lidas',
    promptPt: `Consolidação pós-leitura (${languageCode.toUpperCase()}):`,
    contextText: `Baseado na sua leitura recente (${articleId}):`,
    question: curatedSeed.question,
    options: [...curatedSeed.options],
    correctIndex: curatedSeed.correctIndex,
    explanationPt: curatedSeed.explanationPt,
    audioText: curatedSeed.audioText,
  };
}

export function generateMicroLesson(params: {
  languageCode: LanguageCode;
  mistakeBank?: MistakeEntry[];
  newsArticlesReadIds?: string[];
  vocab?: VocabCard[];
}): MicroLessonPlan {
  const { languageCode, mistakeBank = [], newsArticlesReadIds = [], vocab = [] } = params;
  const curatedPool = CURATED_FALLBACKS[languageCode] ?? CURATED_FALLBACKS.en;
  const challenges: MicroChallenge[] = [];

  // 1. Up to 2 unresolved mistakes for this language
  const langMistakes = mistakeBank.filter(
    (m) => !m.resolved && m.languageCode === languageCode,
  );
  for (const mistake of langMistakes.slice(0, 2)) {
    challenges.push(buildMistakeChallenge(mistake, langMistakes, curatedPool));
  }

  // 2. Up to 1 challenge linked to read news articles
  if (newsArticlesReadIds.length > 0 && challenges.length < 4) {
    const latestArticleId = newsArticlesReadIds[newsArticlesReadIds.length - 1];
    const seed = curatedPool[challenges.length % curatedPool.length];
    challenges.push(buildNewsChallenge(latestArticleId, languageCode, seed));
  }

  // 3. Up to 1 challenge from weak/due vocab
  const langVocab = vocab.filter(
    (v) => !v.languageCode || v.languageCode === languageCode,
  );
  const weakOrAny =
    langVocab.find((v) => v.strength === 'weak') ?? langVocab[0];
  if (weakOrAny && challenges.length < 4) {
    challenges.push(buildVocabChallenge(weakOrAny, langVocab, curatedPool));
  }

  // 4. Fill remaining slots up to 4 with curated challenges
  let curatedIdx = 0;
  while (challenges.length < 4) {
    const seed = curatedPool[curatedIdx % curatedPool.length];
    const alreadyUsedQuestion = challenges.some(
      (c) => c.question === seed.question,
    );
    if (!alreadyUsedQuestion || curatedIdx >= curatedPool.length) {
      challenges.push({
        id: `micro-curated-${languageCode}-${challenges.length + 1}`,
        source: 'curated',
        sourceLabelPt: 'Desafio Curado',
        promptPt: seed.promptPt,
        question: seed.question,
        options: [...seed.options],
        correctIndex: seed.correctIndex,
        explanationPt: seed.explanationPt,
        audioText: seed.audioText,
      });
    }
    curatedIdx += 1;
  }

  return {
    languageCode,
    titlePt: 'Micro-lição 3 min',
    estimatedMinutes: 3,
    xpReward: 25,
    challenges: challenges.slice(0, 4),
  };
}

export interface LiveNotesMicroLesson extends MicroLessonPlan {
  sourceSessionId: string;
  extractedTerms: string[];
}

const LIVE_NOTE_STOPWORDS = new Set([
  'teacher', 'student', 'aluno', 'professor', 'aula', 'session', 'notes', 'nota', 'atas',
  'correction', 'vocab', 'vocabulário', 'resumo', 'para', 'como', 'sobre', 'entre', 'muito',
  'that', 'this', 'with', 'from', 'have', 'they', 'there', 'their', 'what', 'when', 'where',
  'instead', 'rather', 'should', 'could', 'would', 'porque', 'depois', 'antes', 'mais',
]);

function extractTermsFromLiveText(rawText: string): string[] {
  const terms: string[] = [];
  const seen = new Set<string>();

  const pushTerm = (candidate: string) => {
    const clean = candidate.trim().replace(/^["'“”`.,:;!?()]+|["'“”`.,:;!?()]+$/g, '');
    if (!clean || clean.length < 3) return;
    const lower = clean.toLowerCase();
    if (LIVE_NOTE_STOPWORDS.has(lower)) return;
    if (seen.has(lower)) return;
    seen.add(lower);
    terms.push(clean);
  };

  // 1. Quoted phrases (e.g., "look forward to")
  const quoteRegex = /["“']([^"”']{3,40})["”']/g;
  let qMatch = quoteRegex.exec(rawText);
  while (qMatch) {
    pushTerm(qMatch[1]);
    qMatch = quoteRegex.exec(rawText);
  }

  // 2. Bullet/correction highlights
  for (const line of rawText.split(/\r?\n/)) {
    const corrMatch = line.match(/(?:correction|correção|vocab|vocabulário)\s*:\s*(.+)$/i);
    if (corrMatch?.[1]) {
      pushTerm(corrMatch[1].slice(0, 45));
    }
  }

  // 3. Distinctive content words
  const tokens = rawText
    .replace(/[.,!?;:"'()[\]{}«»„“”]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
  for (const token of tokens) {
    const isCjk = /[\u3040-\u30ff\u4e00-\u9fff]/.test(token);
    if (!isCjk && token.length < 5) continue;
    pushTerm(token);
    if (terms.length >= 8) break;
  }

  return terms.slice(0, 8);
}

export function buildMicroLessonFromLiveNotes(
  session: LiveSessionRecord,
): LiveNotesMicroLesson {
  const combinedSource = [session.transcriptMinutes ?? '', session.notes ?? '', session.title ?? '']
    .filter((s) => s.trim().length > 0)
    .join('\n');

  const extractedTerms = extractTermsFromLiveText(combinedSource);
  const curatedPool = CURATED_FALLBACKS[session.languageCode] ?? CURATED_FALLBACKS.en;
  const challenges: MicroChallenge[] = [];

  for (let i = 0; i < Math.min(2, extractedTerms.length); i += 1) {
    const term = extractedTerms[i];
    const distractors = extractedTerms
      .filter((t) => t.toLowerCase() !== term.toLowerCase())
      .slice(0, 2);
    const seed = curatedPool[i % curatedPool.length];
    const fallbackPool = seed.options.filter(
      (opt) => opt.toLowerCase() !== term.toLowerCase(),
    );

    const options = [term, ...distractors];
    for (const fb of fallbackPool) {
      if (options.length >= 4) break;
      if (!options.some((o) => o.toLowerCase() === fb.toLowerCase())) {
        options.push(fb);
      }
    }
    while (options.length < 4) {
      options.push(`Expressão ${options.length + 1}`);
    }

    const shift = term.length % 4;
    const rotated = [...options.slice(shift), ...options.slice(0, shift)];
    const correctIndex = rotated.indexOf(term);

    challenges.push({
      id: `live-micro-${session.id}-${i + 1}`,
      source: 'vocab',
      sourceLabelPt: 'Ata da Aula ao Vivo',
      promptPt: `Revise o termo-chave destacado na aula "${session.title}":`,
      contextText: session.notes ? session.notes.slice(0, 120) : undefined,
      question: `Qual destas expressões foi trabalhada nesta aula ao vivo?`,
      options: rotated,
      correctIndex: correctIndex >= 0 ? correctIndex : 0,
      explanationPt: `"${term}" foi extraído diretamente da ata/transcrição da aula "${session.title}".`,
      audioText: term,
    });
  }

  let curatedIdx = 0;
  while (challenges.length < 4) {
    const seed = curatedPool[curatedIdx % curatedPool.length];
    challenges.push({
      id: `live-micro-curated-${session.id}-${challenges.length + 1}`,
      source: 'curated',
      sourceLabelPt: 'Consolidação Pós-Aula',
      promptPt: seed.promptPt,
      question: seed.question,
      options: [...seed.options],
      correctIndex: seed.correctIndex,
      explanationPt: seed.explanationPt,
      audioText: seed.audioText,
    });
    curatedIdx += 1;
  }

  return {
    sourceSessionId: session.id,
    languageCode: session.languageCode,
    titlePt: `Micro-lição Pós-Aula · ${session.title}`,
    estimatedMinutes: 3,
    xpReward: 25,
    extractedTerms,
    challenges: challenges.slice(0, 4),
  };
}
