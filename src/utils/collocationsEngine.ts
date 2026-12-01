/**
 * @file src/utils/collocationsEngine.ts
 * @description Motor de colocações, phrasal verbs e expressões idiomáticas com acervo curado e extração automática de cartões e tópicos.
 * @exports CollocationEntry, buildCollocationsNotebook
 */
import type { CEFRLevel, LanguageCode, Topic, VocabCard } from '../types/learning';

export interface CollocationEntry {
  id: string;
  phrase: string;
  translationPt: string;
  category: 'phrasal_verb' | 'idiom' | 'collocation';
  level: CEFRLevel;
  exampleTarget: string;
  examplePt: string;
  source: 'curated' | 'extracted';
}

const CURATED_COLLOCATIONS: Partial<Record<LanguageCode, CollocationEntry[]>> = {
  en: [
    {
      id: 'cur-en-1',
      phrase: 'make up one’s mind',
      translationPt: 'decidir-se',
      category: 'idiom',
      level: 'B1',
      exampleTarget: 'I cannot make up my mind about which course to take.',
      examplePt: 'Não consigo me decidir sobre qual curso fazer.',
      source: 'curated',
    },
    {
      id: 'cur-en-2',
      phrase: 'look forward to',
      translationPt: 'estar ansioso por / aguardar com expectativa',
      category: 'phrasal_verb',
      level: 'B1',
      exampleTarget: 'We look forward to hearing from you soon.',
      examplePt: 'Aguardamos com expectativa o seu retorno em breve.',
      source: 'curated',
    },
    {
      id: 'cur-en-3',
      phrase: 'take into account',
      translationPt: 'levar em consideração',
      category: 'collocation',
      level: 'B2',
      exampleTarget: 'You should take the local traffic into account.',
      examplePt: 'Você deve levar o trânsito local em consideração.',
      source: 'curated',
    },
    {
      id: 'cur-en-4',
      phrase: 'run out of',
      translationPt: 'ficar sem / esgotar',
      category: 'phrasal_verb',
      level: 'A2',
      exampleTarget: 'We ran out of coffee this morning.',
      examplePt: 'Ficamos sem café hoje de manhã.',
      source: 'curated',
    },
    {
      id: 'cur-en-5',
      phrase: 'break the ice',
      translationPt: 'quebrar o gelo',
      category: 'idiom',
      level: 'B1',
      exampleTarget: 'A quick joke helped break the ice at the meeting.',
      examplePt: 'Uma piada rápida ajudou a quebrar o gelo na reunião.',
      source: 'curated',
    },
  ],
  es: [
    {
      id: 'cur-es-1',
      phrase: 'tener en cuenta',
      translationPt: 'levar em conta',
      category: 'collocation',
      level: 'B1',
      exampleTarget: 'Hay que tener en cuenta el horario de los trenes.',
      examplePt: 'É preciso levar em conta o horário dos trens.',
      source: 'curated',
    },
    {
      id: 'cur-es-2',
      phrase: 'echar de menos',
      translationPt: 'sentir falta de',
      category: 'idiom',
      level: 'A2',
      exampleTarget: 'Echo mucho de menos la comida de mi casa.',
      examplePt: 'Sinto muita falta da comida da minha casa.',
      source: 'curated',
    },
    {
      id: 'cur-es-3',
      phrase: 'ponerse de acuerdo',
      translationPt: 'entrar em acordo',
      category: 'collocation',
      level: 'B1',
      exampleTarget: 'Finalmente nos pusimos de acuerdo sobre la fecha.',
      examplePt: 'Finalmente entramos em acordo sobre a data.',
      source: 'curated',
    },
    {
      id: 'cur-es-4',
      phrase: 'dar la vuelta',
      translationPt: 'dar a volta / virar',
      category: 'phrasal_verb',
      level: 'A2',
      exampleTarget: 'Vamos a dar la vuelta por el centro histórico.',
      examplePt: 'Vamos dar uma volta pelo centro histórico.',
      source: 'curated',
    },
  ],
  fr: [
    {
      id: 'cur-fr-1',
      phrase: 'avoir envie de',
      translationPt: 'estar com vontade de',
      category: 'collocation',
      level: 'A2',
      exampleTarget: 'J’ai envie de boire un café chaud.',
      examplePt: 'Estou com vontade de tomar um café quente.',
      source: 'curated',
    },
    {
      id: 'cur-fr-2',
      phrase: 'prendre une décision',
      translationPt: 'tomar uma decisão',
      category: 'collocation',
      level: 'B1',
      exampleTarget: 'Il faut prendre une décision avant vendredi.',
      examplePt: 'É preciso tomar uma decisão antes de sexta-feira.',
      source: 'curated',
    },
    {
      id: 'cur-fr-3',
      phrase: 'coup de foudre',
      translationPt: 'amor à primeira vista',
      category: 'idiom',
      level: 'B2',
      exampleTarget: 'Pour eux, ce fut un véritable coup de foudre.',
      examplePt: 'Para eles, foi um verdadeiro amor à primeira vista.',
      source: 'curated',
    },
    {
      id: 'cur-fr-4',
      phrase: 'se rendre compte',
      translationPt: 'dar-se conta / perceber',
      category: 'phrasal_verb',
      level: 'B1',
      exampleTarget: 'Je ne me suis pas rendu compte de l’heure.',
      examplePt: 'Não me dei conta da hora.',
      source: 'curated',
    },
  ],
  de: [
    {
      id: 'cur-de-1',
      phrase: 'in Frage kommen',
      translationPt: 'ser cogitado / entrar em questão',
      category: 'idiom',
      level: 'B2',
      exampleTarget: 'Diese Lösung kommt für uns nicht in Frage.',
      examplePt: 'Essa solução não entra em questão para nós.',
      source: 'curated',
    },
    {
      id: 'cur-de-2',
      phrase: 'eine Entscheidung treffen',
      translationPt: 'tomar uma decisão',
      category: 'collocation',
      level: 'B1',
      exampleTarget: 'Wir müssen heute eine Entscheidung treffen.',
      examplePt: 'Precisamos tomar uma decisão hoje.',
      source: 'curated',
    },
    {
      id: 'cur-de-3',
      phrase: 'auf etwas achten',
      translationPt: 'prestar atenção em algo',
      category: 'phrasal_verb',
      level: 'A2',
      exampleTarget: 'Bitte achten Sie auf die Aussprache.',
      examplePt: 'Por favor, preste atenção na pronúncia.',
      source: 'curated',
    },
    {
      id: 'cur-de-4',
      phrase: 'Bescheid geben',
      translationPt: 'avisar / dar retorno',
      category: 'collocation',
      level: 'B1',
      exampleTarget: 'Ich gebe dir morgen früh Bescheid.',
      examplePt: 'Eu te aviso amanhã de manhã.',
      source: 'curated',
    },
  ],
  it: [
    {
      id: 'cur-it-1',
      phrase: 'andare d’accordo',
      translationPt: 'dar-se bem',
      category: 'idiom',
      level: 'B1',
      exampleTarget: 'I miei colleghi vanno molto d’accordo.',
      examplePt: 'Meus colegas se dão muito bem.',
      source: 'curated',
    },
    {
      id: 'cur-it-2',
      phrase: 'prendere in giro',
      translationPt: 'zombar / tirar sarro',
      category: 'idiom',
      level: 'B1',
      exampleTarget: 'Non prendermi in giro per il mio accento.',
      examplePt: 'Não tire sarro do meu sotaque.',
      source: 'curated',
    },
    {
      id: 'cur-it-3',
      phrase: 'fare una passeggiata',
      translationPt: 'dar um passeio',
      category: 'collocation',
      level: 'A2',
      exampleTarget: 'Facciamo una passeggiata dopo cena.',
      examplePt: 'Vamos dar um passeio depois do jantar.',
      source: 'curated',
    },
    {
      id: 'cur-it-4',
      phrase: 'mettere in pratica',
      translationPt: 'colocar em prática',
      category: 'phrasal_verb',
      level: 'B1',
      exampleTarget: 'È importante mettere in pratica ciò che impari.',
      examplePt: 'É importante colocar em prática o que você aprende.',
      source: 'curated',
    },
  ],
  pt: [
    {
      id: 'cur-pt-1',
      phrase: 'dar uma mão',
      translationPt: 'ajudar alguém',
      category: 'idiom',
      level: 'A2',
      exampleTarget: 'Você pode me dar uma mão com estas caixas?',
      examplePt: 'Você pode me ajudar com estas caixas?',
      source: 'curated',
    },
    {
      id: 'cur-pt-2',
      phrase: 'levar em consideração',
      translationPt: 'considerar um fator na decisão',
      category: 'collocation',
      level: 'B1',
      exampleTarget: 'Precisamos levar em consideração o prazo final.',
      examplePt: 'Precisamos considerar o prazo final.',
      source: 'curated',
    },
    {
      id: 'cur-pt-3',
      phrase: 'abrir mão de',
      translationPt: 'renunciar / desistir de',
      category: 'phrasal_verb',
      level: 'B2',
      exampleTarget: 'Ele não quis abrir mão da viagem.',
      examplePt: 'Ele não quis desistir da viagem.',
      source: 'curated',
    },
    {
      id: 'cur-pt-4',
      phrase: 'fazer sentido',
      translationPt: 'ter lógica / coerência',
      category: 'collocation',
      level: 'A2',
      exampleTarget: 'Essa explicação faz muito sentido.',
      examplePt: 'Essa explicação tem muita lógica.',
      source: 'curated',
    },
  ],
  ru: [
    {
      id: 'cur-ru-1',
      phrase: 'иметь в виду',
      translationPt: 'ter em mente / querer dizer',
      category: 'idiom',
      level: 'B1',
      exampleTarget: 'Что вы имеете в виду, когда говорите об этом?',
      examplePt: 'O que você quer dizer quando fala sobre isso?',
      source: 'curated',
    },
    {
      id: 'cur-ru-2',
      phrase: 'принять решение',
      translationPt: 'tomar uma decisão',
      category: 'collocation',
      level: 'B1',
      exampleTarget: 'Нам нужно принять важное решение до понедельника.',
      examplePt: 'Precisamos tomar uma decisão importante até segunda-feira.',
      source: 'curated',
    },
    {
      id: 'cur-ru-3',
      phrase: 'обратить внимание на',
      translationPt: 'prestar atenção em',
      category: 'phrasal_verb',
      level: 'A2',
      exampleTarget: 'Пожалуйста, обратите внимание на произношение.',
      examplePt: 'Por favor, preste atenção na pronúncia.',
      source: 'curated',
    },
    {
      id: 'cur-ru-4',
      phrase: 'найти общий язык',
      translationPt: 'encontrar uma linguagem comum / se entender',
      category: 'idiom',
      level: 'B2',
      exampleTarget: 'Коллеги быстро нашли общий язык на проекте.',
      examplePt: 'Os colegas rapidamente se entenderam no projeto.',
      source: 'curated',
    },
  ],
  ja: [
    {
      id: 'cur-ja-1',
      phrase: '気をつける',
      translationPt: 'tomar cuidado / prestar atenção',
      category: 'phrasal_verb',
      level: 'A2',
      exampleTarget: '健康に気をつけて、無理をしないでください。',
      examplePt: 'Cuide da sua saúde e não se esforce demais.',
      source: 'curated',
    },
    {
      id: 'cur-ja-2',
      phrase: '約束を守る',
      translationPt: 'cumprir uma promessa',
      category: 'collocation',
      level: 'B1',
      exampleTarget: '彼はいつも時間を守って約束を守ります。',
      examplePt: 'Ele sempre é pontual e cumpre suas promessas.',
      source: 'curated',
    },
    {
      id: 'cur-ja-3',
      phrase: '頭が痛い',
      translationPt: 'ser uma dor de cabeça / preocupação',
      category: 'idiom',
      level: 'B1',
      exampleTarget: '予算の問題には本当に頭が痛いです。',
      examplePt: 'O problema do orçamento é realmente uma dor de cabeça.',
      source: 'curated',
    },
    {
      id: 'cur-ja-4',
      phrase: '役に立つ',
      translationPt: 'ser útil',
      category: 'collocation',
      level: 'A2',
      exampleTarget: 'この辞書は日本語の勉強にとても役に立ちます。',
      examplePt: 'Este dicionário é muito útil para estudar japonês.',
      source: 'curated',
    },
  ],
  zh: [
    {
      id: 'cur-zh-1',
      phrase: '注意安全',
      translationPt: 'tomar cuidado / prestar atenção à segurança',
      category: 'collocation',
      level: 'A2',
      exampleTarget: '晚上回家的时候一定要注意安全。',
      examplePt: 'Ao voltar para casa à noite, tome muito cuidado.',
      source: 'curated',
    },
    {
      id: 'cur-zh-2',
      phrase: '做出决定',
      translationPt: 'tomar uma decisão',
      category: 'collocation',
      level: 'B1',
      exampleTarget: '在收集更多信息之前，不要急着做出决定。',
      examplePt: 'Antes de reunir mais informações, não tenha pressa em tomar uma decisão.',
      source: 'curated',
    },
    {
      id: 'cur-zh-3',
      phrase: '马马虎虎',
      translationPt: 'mais ou menos / sem muito capricho',
      category: 'idiom',
      level: 'B1',
      exampleTarget: '我的中文水平还只是马马虎虎。',
      examplePt: 'Meu nível de chinês ainda é apenas mais ou menos.',
      source: 'curated',
    },
    {
      id: 'cur-zh-4',
      phrase: '坚持下去',
      translationPt: 'persistir / continuar firme',
      category: 'phrasal_verb',
      level: 'B1',
      exampleTarget: '只要每天练习并坚持下去，你一定会进步。',
      examplePt: 'Contanto que pratique todos os dias e continue firme, você certamente vai evoluir.',
      source: 'curated',
    },
  ],
  ar: [
    {
      id: 'cur-ar-1',
      phrase: 'أخذ بعين الاعتبار',
      translationPt: 'levar em consideração',
      category: 'collocation',
      level: 'B2',
      exampleTarget: 'يجب أن نأخذ ظروف الطقس بعين الاعتبار.',
      examplePt: 'Devemos levar as condições climáticas em consideração.',
      source: 'curated',
    },
    {
      id: 'cur-ar-2',
      phrase: 'اتخذ قراراً',
      translationPt: 'tomar uma decisão',
      category: 'collocation',
      level: 'B1',
      exampleTarget: 'اتخذت قراراً مهماً بشأن مستقبلي المهني.',
      examplePt: 'Tomei uma decisão importante sobre o meu futuro profissional.',
      source: 'curated',
    },
    {
      id: 'cur-ar-3',
      phrase: 'تغاضى عن',
      translationPt: 'fazer vista grossa / relevar',
      category: 'phrasal_verb',
      level: 'B2',
      exampleTarget: 'حاول أن تتغاضى عن الأخطاء البسيطة.',
      examplePt: 'Tente relevar os pequenos erros.',
      source: 'curated',
    },
    {
      id: 'cur-ar-4',
      phrase: 'على أحر من الجمر',
      translationPt: 'estar muito ansioso / em brasa',
      category: 'idiom',
      level: 'B2',
      exampleTarget: 'أنتظر نتائج الامتحان على أحر من الجمر.',
      examplePt: 'Estou aguardando os resultados da prova com muita ansiedade.',
      source: 'curated',
    },
  ],
  nl: [
    {
      id: 'cur-nl-1',
      phrase: 'rekening houden met',
      translationPt: 'levar em conta',
      category: 'collocation',
      level: 'B1',
      exampleTarget: 'We moeten rekening houden met het slechte weer.',
      examplePt: 'Precisamos levar em conta o mau tempo.',
      source: 'curated',
    },
    {
      id: 'cur-nl-2',
      phrase: 'uitkijken naar',
      translationPt: 'aguardar com expectativa',
      category: 'phrasal_verb',
      level: 'B1',
      exampleTarget: 'Ik kijk erg uit naar onze vakantie in juli.',
      examplePt: 'Estou aguardando com muita expectativa nossas férias em julho.',
      source: 'curated',
    },
    {
      id: 'cur-nl-3',
      phrase: 'de knoop doorhakken',
      translationPt: 'tomar uma decisão difícil de vez',
      category: 'idiom',
      level: 'B2',
      exampleTarget: 'Na lang twijfelen hebben we eindelijk de knoop doorgehakt.',
      examplePt: 'Depois de hesitar muito, finalmente tomamos a decisão.',
      source: 'curated',
    },
    {
      id: 'cur-nl-4',
      phrase: 'een beslissing nemen',
      translationPt: 'tomar uma decisão',
      category: 'collocation',
      level: 'A2',
      exampleTarget: 'Zij moet morgen een beslissing nemen.',
      examplePt: 'Ela precisa tomar uma decisão amanhã.',
      source: 'curated',
    },
  ],
  af: [
    {
      id: 'cur-af-1',
      phrase: 'in gedagte hou',
      translationPt: 'ter em mente',
      category: 'collocation',
      level: 'B1',
      exampleTarget: 'Hou asseblief die sperdatum in gedagte.',
      examplePt: 'Por favor, tenha o prazo final em mente.',
      source: 'curated',
    },
    {
      id: 'cur-af-2',
      phrase: 'uitsien na',
      translationPt: 'aguardar com entusiasmo',
      category: 'phrasal_verb',
      level: 'A2',
      exampleTarget: 'Ek sien baie uit na die naweek saam met vriende.',
      examplePt: 'Estou muito animado para o fim de semana com amigos.',
      source: 'curated',
    },
    {
      id: 'cur-af-3',
      phrase: 'die ys breek',
      translationPt: 'quebrar o gelo',
      category: 'idiom',
      level: 'B1',
      exampleTarget: 'Sy vriendelike grap het dadelik die ys gebreek.',
      examplePt: 'A piada simpática dele quebrou o gelo imediatamente.',
      source: 'curated',
    },
    {
      id: 'cur-af-4',
      phrase: '’n besluit neem',
      translationPt: 'tomar uma decisão',
      category: 'collocation',
      level: 'B1',
      exampleTarget: 'Ons moet vandag nog ’n finale besluit neem.',
      examplePt: 'Ainda precisamos tomar uma decisão final hoje.',
      source: 'curated',
    },
  ],
  sv: [
    {
      id: 'cur-sv-1',
      phrase: 'ta hänsyn till',
      translationPt: 'levar em consideração',
      category: 'collocation',
      level: 'B1',
      exampleTarget: 'Vi måste ta hänsyn till allas åsikter.',
      examplePt: 'Precisamos levar em consideração a opinião de todos.',
      source: 'curated',
    },
    {
      id: 'cur-sv-2',
      phrase: 'se fram emot',
      translationPt: 'aguardar com expectativa',
      category: 'phrasal_verb',
      level: 'A2',
      exampleTarget: 'Jag ser fram emot att träffa dig nästa vecka.',
      examplePt: 'Estou ansioso para encontrar você na próxima semana.',
      source: 'curated',
    },
    {
      id: 'cur-sv-3',
      phrase: 'bryta isen',
      translationPt: 'quebrar o gelo',
      category: 'idiom',
      level: 'B1',
      exampleTarget: 'En kopp kaffe hjälpte till att bryta isen.',
      examplePt: 'Uma xícara de café ajudou a quebrar o gelo.',
      source: 'curated',
    },
    {
      id: 'cur-sv-4',
      phrase: 'fatta ett beslut',
      translationPt: 'tomar uma decisão',
      category: 'collocation',
      level: 'B1',
      exampleTarget: 'Styrelsen ska fatta ett beslut i morgon.',
      examplePt: 'A diretoria vai tomar uma decisão amanhã.',
      source: 'curated',
    },
  ],
  tr: [
    {
      id: 'cur-tr-1',
      phrase: 'göz önünde bulundurmak',
      translationPt: 'levar em consideração',
      category: 'collocation',
      level: 'B2',
      exampleTarget: 'Bu kararı verirken bütçeyi göz önünde bulundurmalıyız.',
      examplePt: 'Ao tomar essa decisão, devemos levar o orçamento em consideração.',
      source: 'curated',
    },
    {
      id: 'cur-tr-2',
      phrase: 'karar vermek',
      translationPt: 'tomar uma decisão / decidir',
      category: 'collocation',
      level: 'A2',
      exampleTarget: 'Hangi şehre taşınacağımıza henüz karar vermedik.',
      examplePt: 'Ainda não decidimos para qual cidade vamos nos mudar.',
      source: 'curated',
    },
    {
      id: 'cur-tr-3',
      phrase: 'vazgeçmek',
      translationPt: 'desistir de / abrir mão',
      category: 'phrasal_verb',
      level: 'B1',
      exampleTarget: 'Zorluklara rağmen hayallerinden asla vazgeçmedi.',
      examplePt: 'Apesar das dificuldades, ele nunca desistiu de seus sonhos.',
      source: 'curated',
    },
    {
      id: 'cur-tr-4',
      phrase: 'elinden geleni yapmak',
      translationPt: 'fazer o melhor possível',
      category: 'idiom',
      level: 'B1',
      exampleTarget: 'Sınavı geçmek için elimden geleni yapacağım.',
      examplePt: 'Vou fazer o meu melhor para passar na prova.',
      source: 'curated',
    },
  ],
  he: [
    {
      id: 'cur-he-1',
      phrase: 'לקחת בחשבון',
      translationPt: 'levar em conta',
      category: 'collocation',
      level: 'B1',
      exampleTarget: 'צריך לקחת בחשבון את הזמן של הנסיעה.',
      examplePt: 'É preciso levar em conta o tempo de viagem.',
      source: 'curated',
    },
    {
      id: 'cur-he-2',
      phrase: 'לקבל החלטה',
      translationPt: 'tomar uma decisão',
      category: 'collocation',
      level: 'B1',
      exampleTarget: 'הצוות יקבל החלטה סופית עד סוף השבוע.',
      examplePt: 'A equipe tomará uma decisão final até o fim de semana.',
      source: 'curated',
    },
    {
      id: 'cur-he-3',
      phrase: 'לוותר על',
      translationPt: 'desistir de / abrir mão de',
      category: 'phrasal_verb',
      level: 'B1',
      exampleTarget: 'אל תוותר על ההזדמנות הזאת ללמוד בחו״ל.',
      examplePt: 'Não abra mão dessa oportunidade de estudar no exterior.',
      source: 'curated',
    },
    {
      id: 'cur-he-4',
      phrase: 'לשבור את הקרח',
      translationPt: 'quebrar o gelo',
      category: 'idiom',
      level: 'B1',
      exampleTarget: 'בדיחה קצרה עזרה לשבור את הקרח בפגישה.',
      examplePt: 'Uma piada curta ajudou a quebrar o gelo na reunião.',
      source: 'curated',
    },
  ],
  nb: [
    {
      id: 'cur-nb-1',
      phrase: 'ta hensyn til',
      translationPt: 'levar em consideração',
      category: 'collocation',
      level: 'B1',
      exampleTarget: 'Vi må ta hensyn til værmeldingen før turen.',
      examplePt: 'Precisamos levar a previsão do tempo em consideração antes da viagem.',
      source: 'curated',
    },
    {
      id: 'cur-nb-2',
      phrase: 'glede seg til',
      translationPt: 'estar ansioso por / esperar com alegria',
      category: 'phrasal_verb',
      level: 'A2',
      exampleTarget: 'Jeg gleder meg til å besøke Bergen i sommer.',
      examplePt: 'Estou muito animado para visitar Bergen neste verão.',
      source: 'curated',
    },
    {
      id: 'cur-nb-3',
      phrase: 'bryte isen',
      translationPt: 'quebrar o gelo',
      category: 'idiom',
      level: 'B1',
      exampleTarget: 'Et hyggelig spørsmål bidro til å bryte isen.',
      examplePt: 'Uma pergunta simpática ajudou a quebrar o gelo.',
      source: 'curated',
    },
    {
      id: 'cur-nb-4',
      phrase: 'ta en avgjørelse',
      translationPt: 'tomar uma decisão',
      category: 'collocation',
      level: 'B1',
      exampleTarget: 'Vi må ta en avgjørelse innen fredag.',
      examplePt: 'Precisamos tomar uma decisão até sexta-feira.',
      source: 'curated',
    },
  ],
  da: [
    {
      id: 'cur-da-1',
      phrase: 'tage hensyn til',
      translationPt: 'levar em consideração',
      category: 'collocation',
      level: 'B1',
      exampleTarget: 'Vi skal tage hensyn til de lokale regler.',
      examplePt: 'Devemos levar as regras locais em consideração.',
      source: 'curated',
    },
    {
      id: 'cur-da-2',
      phrase: 'glæde sig til',
      translationPt: 'estar ansioso por / aguardar com alegria',
      category: 'phrasal_verb',
      level: 'A2',
      exampleTarget: 'Jeg glæder mig til at møde dig i København.',
      examplePt: 'Estou ansioso para encontrar você em Copenhague.',
      source: 'curated',
    },
    {
      id: 'cur-da-3',
      phrase: 'bryde isen',
      translationPt: 'quebrar o gelo',
      category: 'idiom',
      level: 'B1',
      exampleTarget: 'En lille spøg hjalp med at bryde isen.',
      examplePt: 'Uma pequena brincadeira ajudou a quebrar o gelo.',
      source: 'curated',
    },
    {
      id: 'cur-da-4',
      phrase: 'træffe en beslutning',
      translationPt: 'tomar uma decisão',
      category: 'collocation',
      level: 'B1',
      exampleTarget: 'Det er vigtigt at træffe en beslutning i dag.',
      examplePt: 'É importante tomar uma decisão hoje.',
      source: 'curated',
    },
  ],
};

const PHRASAL_PARTICLES = new Set([
  'up', 'down', 'out', 'in', 'on', 'off', 'away', 'back', 'over', 'through',
  'into', 'onto', 'for', 'with', 'about', 'after', 'de', 'em', 'por', 'para',
  'con', 'a', 'en', 'auf', 'an', 'mit', 'zu', 'di', 'da', 'su',
]);

function normalizePhrase(text: string): string {
  return text.trim().replace(/\s+/g, ' ').toLowerCase();
}

function classifyExtractedPhrase(
  phrase: string,
  categoryHint?: string
): 'phrasal_verb' | 'idiom' | 'collocation' {
  const hint = (categoryHint ?? '').toLowerCase();
  if (hint.includes('phrasal')) return 'phrasal_verb';
  if (hint.includes('idiom') || hint.includes('slang')) return 'idiom';

  const tokens = phrase.toLowerCase().split(/\s+/).filter(Boolean);
  if (tokens.length >= 2 && tokens.some((t) => PHRASAL_PARTICLES.has(t))) {
    return 'phrasal_verb';
  }
  if (tokens.length >= 4) {
    return 'idiom';
  }
  return 'collocation';
}

function isMultiWordOrCompound(text: string): boolean {
  const cleaned = text.trim();
  if (!cleaned) return false;
  if (/\s+/.test(cleaned)) {
    return cleaned.split(/\s+/).filter(Boolean).length >= 2;
  }
  // Suporte a expressões compostas em idiomas CJK sem espaços (ex: 4+ caracteres)
  if (/[\u3040-\u30ff\u4e00-\u9fff]/.test(cleaned) && cleaned.length >= 4) {
    return true;
  }
  return false;
}

export function buildCollocationsNotebook(
  languageCode: LanguageCode,
  vocabCards: VocabCard[],
  topics: Topic[]
): CollocationEntry[] {
  const results: CollocationEntry[] = [];
  const seen = new Set<string>();

  const curated = CURATED_COLLOCATIONS[languageCode] ?? [];
  for (const entry of curated) {
    const key = normalizePhrase(entry.phrase);
    if (!seen.has(key)) {
      seen.add(key);
      results.push(entry);
    }
  }

  const topicLevelById = new Map<string, CEFRLevel>();
  const matchingTopics = topics.filter(
    (t) => (t.languageCode ?? 'en') === languageCode
  );
  for (const t of matchingTopics) {
    topicLevelById.set(t.id, t.level);
  }

  const matchingCards = vocabCards.filter(
    (c) => (c.languageCode ?? 'en') === languageCode
  );

  let extractedIdx = 1;

  for (const card of matchingCards) {
    if (!isMultiWordOrCompound(card.word)) continue;
    const key = normalizePhrase(card.word);
    if (seen.has(key)) continue;
    seen.add(key);

    results.push({
      id: `ext-card-${languageCode}-${extractedIdx++}`,
      phrase: card.word.trim(),
      translationPt: card.translation.trim() || 'Expressão extraída do vocabulário',
      category: classifyExtractedPhrase(card.word, card.category),
      level: topicLevelById.get(card.topicId) ?? 'B1',
      exampleTarget: card.exampleEn.trim() || card.word.trim(),
      examplePt: card.examplePt.trim() || card.translation.trim(),
      source: 'extracted',
    });
  }

  for (const topic of matchingTopics) {
    for (const step of topic.steps) {
      if (step.type === 'matching') {
        for (const pair of step.pairs) {
          if (!isMultiWordOrCompound(pair.target)) continue;
          const key = normalizePhrase(pair.target);
          if (seen.has(key)) continue;
          seen.add(key);

          results.push({
            id: `ext-topic-${languageCode}-${extractedIdx++}`,
            phrase: pair.target.trim(),
            translationPt: pair.pt.trim(),
            category: classifyExtractedPhrase(pair.target),
            level: topic.level,
            exampleTarget: pair.target.trim(),
            examplePt: pair.pt.trim(),
            source: 'extracted',
          });
        }
      } else if (step.type === 'vocab_intro') {
        for (const card of step.cards) {
          if (!isMultiWordOrCompound(card.word)) continue;
          const key = normalizePhrase(card.word);
          if (seen.has(key)) continue;
          seen.add(key);

          results.push({
            id: `ext-intro-${languageCode}-${extractedIdx++}`,
            phrase: card.word.trim(),
            translationPt: card.translation.trim(),
            category: classifyExtractedPhrase(card.word, card.category),
            level: topic.level,
            exampleTarget: card.exampleEn.trim() || card.word.trim(),
            examplePt: card.examplePt.trim() || card.translation.trim(),
            source: 'extracted',
          });
        }
      }
    }
  }

  return results;
}
