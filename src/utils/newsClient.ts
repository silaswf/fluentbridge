/**
 * @file src/utils/newsClient.ts
 * @description Cliente de notícias multinível (fetchDailyNewsForLanguage) com AbortController 12s e fallback editorial rico nos 17 idiomas.
 * @exports NewsCefrLevelKey, NewsGlossaryItem, NewsQuizQuestion, NewsLevelVariant, NewsArticle, DailyNewsResponse, fetchDailyNewsForLanguage
 */
import { DEFAULT_BACKEND_API_URL } from '../config/appConfig';
import type { LanguageCode } from '../types/learning';

export type NewsCefrLevelKey = 'A1_A2' | 'B1_B2' | 'C1';

export interface NewsGlossaryItem {
  word: string;
  translationPt: string;
  ipa?: string;
}

export interface NewsQuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanationPt: string;
}

export interface NewsLevelVariant {
  title: string;
  summary: string;
  body: string;
  glossary: NewsGlossaryItem[];
  questions: NewsQuizQuestion[];
}

export interface NewsArticle {
  id: string;
  sourceName: string;
  sourceUrl: string;
  publishedAt: string;
  levels: Record<NewsCefrLevelKey, NewsLevelVariant>;
}

export interface DailyNewsResponse {
  language: LanguageCode;
  date: string;
  generatedAt: string;
  sourceMode: string;
  articles: NewsArticle[];
}

interface EditorialSeed {
  sourceName: string;
  sourceUrl: string;
  titleA1: string;
  titleB1: string;
  titleC1: string;
  bodyA1: string;
  bodyB1: string;
  bodyC1: string;
  glossary: NewsGlossaryItem[];
  q1: NewsQuizQuestion;
  q2: NewsQuizQuestion;
}

const LOCAL_EDITORIAL_SEEDS: Record<LanguageCode, EditorialSeed> = {
  en: {
    sourceName: 'BBC / FluentBridge Desk',
    sourceUrl: 'https://www.bbc.com/news',
    titleA1: 'Cities Plant More Trees to Cool Streets',
    titleB1: 'Urban Planners Expand Green Corridors to Cut Summer Heat',
    titleC1: 'Municipalities Accelerate Nature-Based Cooling Strategies Across Dense Districts',
    bodyA1:
      'Many cities are planting new trees along busy streets. Shade helps people walk comfortably on hot days and makes neighborhoods greener.',
    bodyB1:
      'City planners across Europe and the Americas are turning asphalt avenues into shaded green corridors. Early measurements show lower street temperatures and more foot traffic for local shops.',
    bodyC1:
      'Confronted with intensifying urban heat-island effects, metropolitan authorities are integrating permeable pavements and native canopy corridors into long-term infrastructure budgets.',
    glossary: [
      { word: 'corridor', translationPt: 'corredor', ipa: '/ˈkɒr.ɪ.dɔːr/' },
      { word: 'shade', translationPt: 'sombra', ipa: '/ʃeɪd/' },
      { word: 'permeable', translationPt: 'permeável', ipa: '/ˈpɜː.mi.ə.bəl/' },
    ],
    q1: {
      question: 'Why are cities planting more trees along streets?',
      options: [
        'To reduce heat and make walking more comfortable',
        'To block public buses from entering',
        'To replace all schools with parks',
      ],
      correctIndex: 0,
      explanationPt: 'As árvores reduzem o calor urbano e tornam as ruas mais confortáveis.',
    },
    q2: {
      question: 'What benefit did local shops notice?',
      options: [
        'More foot traffic from pedestrians',
        'Higher electricity bills',
        'Fewer visitors on weekends',
      ],
      correctIndex: 0,
      explanationPt: 'Ruas mais frescas aumentam o fluxo de pedestres no comércio local.',
    },
  },
  es: {
    sourceName: 'El País / FluentBridge',
    sourceUrl: 'https://elpais.com',
    titleA1: 'Las bibliotecas abren nuevos clubes de lectura',
    titleB1: 'Las bibliotecas públicas amplían sus clubes de lectura digital',
    titleC1: 'La transformación digital revitaliza las redes de bibliotecas comunitarias',
    bodyA1:
      'Muchas bibliotecas ahora ofrecen libros en audio y reuniones cada semana. Jóvenes y mayores leen juntos y comparten ideas.',
    bodyB1:
      'Nuevos programas comunitarios conectan a lectores de distintas edades mediante audiolibros gratuitos y encuentros semanales en barrios urbanos.',
    bodyC1:
      'Al combinar catálogos digitales de acceso abierto con mediación presencial, las bibliotecas públicas consolidan su papel como espacios de cohesión social.',
    glossary: [
      { word: 'biblioteca', translationPt: 'biblioteca', ipa: '/bi.βljoˈte.ka/' },
      { word: 'lectura', translationPt: 'leitura', ipa: '/lekˈtu.ɾa/' },
      { word: 'cohesión', translationPt: 'coesão', ipa: '/ko.eˈsjon/' },
    ],
    q1: {
      question: '¿Qué ofrecen los nuevos programas de las bibliotecas?',
      options: [
        'Audiolibros y encuentros de lectura',
        'Clases de conducción',
        'Venta de teléfonos móviles',
      ],
      correctIndex: 0,
      explanationPt: 'Os programas oferecem audiolivros e encontros semanais de leitura.',
    },
    q2: {
      question: '¿Quiénes participan en estos clubes?',
      options: [
        'Lectores de distintas edades',
        'Solo escritores profesionales',
        'Únicamente turistas extranjeros',
      ],
      correctIndex: 0,
      explanationPt: 'Jovens e adultos de diferentes idades participam juntos.',
    },
  },
  fr: {
    sourceName: 'RFI / FluentBridge',
    sourceUrl: 'https://www.rfi.fr',
    titleA1: 'Le train de nuit revient en Europe',
    titleB1: 'Le train de nuit retrouve sa place dans les voyages européens',
    titleC1: 'La relance des liaisons ferroviaires nocturnes redessine la mobilité européenne',
    bodyA1:
      'De plus en plus de voyageurs choisissent le train de nuit. On dort pendant le trajet et on arrive au centre-ville le matin.',
    bodyB1:
      'Plusieurs capitales relancent des lignes ferroviaires nocturnes pour offrir une alternative écologique et pratique aux vols courts.',
    bodyC1:
      'Portée par la demande de décarbonation, la modernisation des voitures-lits relie désormais de grands pôles économiques sans escale aérienne.',
    glossary: [
      { word: 'ferroviaire', translationPt: 'ferroviário', ipa: '/fɛ.ʁɔ.vjɛʁ/' },
      { word: 'trajet', translationPt: 'trajeto', ipa: '/tʁa.ʒɛ/' },
      { word: 'durable', translationPt: 'sustentável', ipa: '/dy.ʁabl/' },
    ],
    q1: {
      question: 'Pourquoi les voyageurs choisissent-ils le train de nuit ?',
      options: [
        'C’est une alternative pratique et écologique',
        'Il est interdit de prendre le bus',
        'Les gares ferment pendant la journée',
      ],
      correctIndex: 0,
      explanationPt: 'O trem noturno é uma alternativa prática e ecológica aos voos curtos.',
    },
    q2: {
      question: 'Où arrive le train le matin ?',
      options: ['Au centre-ville', 'En pleine mer', 'Dans un autre continent'],
      correctIndex: 0,
      explanationPt: 'Os trens noturnos chegam diretamente ao centro das cidades.',
    },
  },
  de: {
    sourceName: 'DW / FluentBridge',
    sourceUrl: 'https://www.dw.com',
    titleA1: 'Firmen testen die Viertagewoche',
    titleB1: 'Mehr Unternehmen testen die Viertagewoche mit vollem Lohn',
    titleC1: 'Pilotprojekte zur Viertagewoche liefern neue Daten zur Arbeitsproduktivität',
    bodyA1:
      'Viele Mitarbeiter arbeiten jetzt vier Tage pro Woche. Sie haben mehr Zeit für Familie und Erholung.',
    bodyB1:
      'Aktuelle Studien zeigen eine höhere Zufriedenheit und stabile Produktivität in Pilotprojekten in verschiedenen Branchen.',
    bodyC1:
      'Während Gewerkschaften die bessere Vereinbarkeit von Beruf und Privatleben betonen, analysieren Ökonomen langfristige Effekte auf Fachkräftemangel und Innovation.',
    glossary: [
      { word: 'Unternehmen', translationPt: 'empresa', ipa: '/ʊntɐˈneːmən/' },
      { word: 'Zufriedenheit', translationPt: 'satisfação', ipa: '/t͡suˈfʁiːdn̩haɪ̯t/' },
      { word: 'Produktivität', translationPt: 'produtividade', ipa: '/pʁodʊktiviˈtɛːt/' },
    ],
    q1: {
      question: 'Was zeigen die Pilotprojekte zur Viertagewoche?',
      options: [
        'Höhere Zufriedenheit und stabile Produktivität',
        'Alle Büros wurden geschlossen',
        'Niemand arbeitet mehr am Montag',
      ],
      correctIndex: 0,
      explanationPt: 'Os estudos mostram maior satisfação e produtividade estável.',
    },
    q2: {
      question: 'Wofür haben Mitarbeiter mehr Zeit?',
      options: [
        'Für Familie und Erholung',
        'Für längere Flugreisen jeden Tag',
        'Für Überstunden am Sonntag',
      ],
      correctIndex: 0,
      explanationPt: 'Há mais tempo para família e descanso.',
    },
  },
  it: {
    sourceName: 'ANSA / FluentBridge',
    sourceUrl: 'https://www.ansa.it',
    titleA1: 'I musei aprono di sera per le famiglie',
    titleB1: 'I musei italiani aprono le porte di sera con visite guidate',
    titleC1: 'L’apertura serale dei poli museali amplia l’accesso al patrimonio culturale',
    bodyA1:
      'Molti musei restano aperti fino a tardi. Le famiglie possono visitare le mostre dopo il lavoro o la scuola.',
    bodyB1:
      'L’iniziativa culturale punta ad attrarre studenti e famiglie con tariffe ridotte e laboratori interattivi durante le ore serali.',
    bodyC1:
      'Integrando percorsi tematici e mediazione digitale, le istituzioni culturali trasformano la fruizione notturna in un volano per il turismo sostenibile.',
    glossary: [
      { word: 'museo', translationPt: 'museu', ipa: '/muˈzɛ.o/' },
      { word: 'patrimonio', translationPt: 'patrimônio', ipa: '/pa.triˈmɔ.njo/' },
      { word: 'accessibile', translationPt: 'acessível', ipa: '/at.tʃesˈsi.bi.le/' },
    ],
    q1: {
      question: 'Quando aprono i musei con questa iniziativa?',
      options: ['Di sera', 'Solo alle cinque del mattino', 'Solo a Natale'],
      correctIndex: 0,
      explanationPt: 'Os museus abrem à noite para facilitar o acesso.',
    },
    q2: {
      question: 'Chi può approfittare delle tariffe ridotte?',
      options: ['Studenti e famiglie', 'Solo direttori di banca', 'Solo piloti'],
      correctIndex: 0,
      explanationPt: 'Estudantes e famílias têm tarifas reduzidas.',
    },
  },
  ru: {
    sourceName: 'BBC Russian / FluentBridge',
    sourceUrl: 'https://www.bbc.com/russian',
    titleA1: 'Учёные улучшают солнечные батареи',
    titleB1: 'Учёные разрабатывают новые методы хранения солнечной энергии',
    titleC1: 'Перспективные накопители энергии повышают надёжность северных электросетей',
    bodyA1:
      'Инженеры создают новые батареи. Они сохраняют больше света и работают даже в холодные дни.',
    bodyB1:
      'Исследователи тестируют аккумуляторы повышенной ёмкости для северных регионов с коротким зимним днём.',
    bodyC1:
      'Внедрение твердотельных модулей хранения снижает потери при передаче и ускоряет переход к устойчивой генерации.',
    glossary: [
      { word: 'энергия', translationPt: 'energia', ipa: '/ɪˈnɛrɡʲɪjə/' },
      { word: 'учёные', translationPt: 'cientistas', ipa: '/ʊˈtɕɵnɨɪ/' },
      { word: 'батарея', translationPt: 'bateria', ipa: '/bətɐˈrʲejə/' },
    ],
    q1: {
      question: 'Что тестируют исследователи?',
      options: [
        'Аккумуляторы повышенной ёмкости',
        'Новые футбольные стадионы',
        'Поезда без рельсов',
      ],
      correctIndex: 0,
      explanationPt: 'Os pesquisadores testam baterias de maior capacidade.',
    },
    q2: {
      question: 'Для каких регионов важна эта технология?',
      options: [
        'Для северных регионов',
        'Только для пустынь',
        'Только для островов',
      ],
      correctIndex: 0,
      explanationPt: 'É especialmente útil para regiões do norte.',
    },
  },
  ja: {
    sourceName: 'NHK / FluentBridge',
    sourceUrl: 'https://www3.nhk.or.jp/news/',
    titleA1: '商店街でキャッシュレスが広がる',
    titleB1: '地域の商店街でキャッシュレス決済の導入が広がる',
    titleC1: '地域商業のデジタル化が観光消費と業務効率を押し上げる',
    bodyA1:
      'たくさんのお店でカードやスマホで払えるようになりました。買い物客も観光客もとても便利です。',
    bodyB1:
      '外国人観光客や若い世代の利便性を高めるため、各地の商店街でデジタル決済の支援が進んでいます。',
    bodyC1:
      '決済データの活用により在庫管理の最適化が進み、中小店舗の収益力強化につながっています。',
    glossary: [
      { word: '商店街', translationPt: 'rua comercial', ipa: '/ɕoːteŋɡaɪ/' },
      { word: '決済', translationPt: 'pagamento', ipa: '/kessaɪ/' },
      { word: '観光客', translationPt: 'turista', ipa: '/kaŋkoːkʲakɯ/' },
    ],
    q1: {
      question: '商店街で何が広がっていますか。',
      options: ['キャッシュレス決済', '手紙だけの注文', '夜間の通行止め'],
      correctIndex: 0,
      explanationPt: 'O pagamento sem dinheiro em espécie (cashless) está se expandindo.',
    },
    q2: {
      question: '誰にとって便利になりますか。',
      options: ['観光客や若い世代', '宇宙飛行士だけ', '動物だけ'],
      correctIndex: 0,
      explanationPt: 'Fica mais conveniente para turistas e jovens.',
    },
  },
  zh: {
    sourceName: 'BBC Chinese / FluentBridge',
    sourceUrl: 'https://www.bbc.com/zhongwen/simp',
    titleA1: '城市建设更多社区公园',
    titleB1: '多座城市推动社区公园升级与步行友好改造',
    titleC1: '精细化微更新重塑城市慢行系统与公共绿地生态',
    bodyA1:
      '很多社区现在有新的公园和步道。人们每天晚上可以散步和运动。',
    bodyB1:
      '新的城市规划项目旨在为居民提供更多绿色空间和安全的慢行步道，改善日常出行体验。',
    bodyC1:
      '通过串联零散绿地与无障碍人行廊道，地方政府显著提升了高密度街区的宜居度。',
    glossary: [
      { word: '城市', translationPt: 'cidade', ipa: '/ʈʂʰə̌ŋʂɻ̩̂/' },
      { word: '社区', translationPt: 'comunidade', ipa: '/ʂɤ̂tɕʰý/' },
      { word: '空间', translationPt: 'espaço', ipa: '/kʰʊ́ŋtɕjɛ́n/' },
    ],
    q1: {
      question: '新项目为居民提供什么？',
      options: ['更多绿色空间和步道', '更多高速公路', '更多工厂'],
      correctIndex: 0,
      explanationPt: 'Oferece mais áreas verdes e trilhas para caminhada.',
    },
    q2: {
      question: '人们可以在社区公园做什么？',
      options: ['散步和运动', '停放大型飞机', '开采煤炭'],
      correctIndex: 0,
      explanationPt: 'As pessoas podem caminhar e se exercitar.',
    },
  },
  ar: {
    sourceName: 'Al Jazeera / FluentBridge',
    sourceUrl: 'https://www.aljazeera.net',
    titleA1: 'منصات جديدة للتعليم المفتوح',
    titleB1: 'مبادرات رقمية جديدة لدعم التعليم المفتوح في الجامعات',
    titleC1: 'التحول الرقمي يعزز تكافؤ الفرص في التعليم العالي بالمنطقة',
    bodyA1:
      'تقدم الجامعات دروساً مجانية على الإنترنت. يمكن للطلاب التعلم من أي مكان.',
    bodyB1:
      'تهدف المنصات التعليمية الحديثة إلى توسيع الوصول إلى الدورات العلمية باللغة العربية لجميع الطلبة.',
    bodyC1:
      'يسهم التكامل بين المحاضرات التفاعلية والمختبرات الافتراضية في رفع جودة البحث العلمي.',
    glossary: [
      { word: 'التعليم', translationPt: 'educação', ipa: '/at.taʕ.liːm/' },
      { word: 'الجامعة', translationPt: 'universidade', ipa: '/al.dʒaː.mi.ʕa/' },
      { word: 'منصة', translationPt: 'plataforma', ipa: '/mi.nasˤ.sˤa/' },
    ],
    q1: {
      question: 'ما هدف المبادرات الرقمية الجديدة؟',
      options: [
        'توسيع الوصول إلى الدورات العلمية',
        'إغلاق المكتبات العامة',
        'منع استخدام الحواسيب',
      ],
      correctIndex: 0,
      explanationPt: 'O objetivo é ampliar o acesso a cursos científicos em árabe.',
    },
    q2: {
      question: 'من أين يمكن للطلاب التعلم؟',
      options: ['من أي مكان', 'من المطار فقط', 'من الملعب فقط'],
      correctIndex: 0,
      explanationPt: 'Os estudantes podem aprender de qualquer lugar.',
    },
  },
  nl: {
    sourceName: 'NOS / FluentBridge',
    sourceUrl: 'https://nos.nl',
    titleA1: 'Meer fietspaden tussen steden',
    titleB1: 'Fietsostrades tussen steden krijgen extra verlichting',
    titleC1: 'Investeringen in snelfietsroutes veranderen het dagelijkse woon-werkverkeer',
    bodyA1:
      'Veel mensen gaan met de fiets naar het werk. Nieuwe fietspaden zijn breed en veilig.',
    bodyB1:
      'Steeds meer forenzen kiezen voor de elektrische fiets voor dagelijkse ritten naar het werk dankzij betere verlichting.',
    bodyC1:
      'Regionale overheden koppelen snelfietsroutes aan treinstations om automobiliteit structureel te verminderen.',
    glossary: [
      { word: 'fiets', translationPt: 'bicicleta', ipa: '/fits/' },
      { word: 'forens', translationPt: 'passageiro diário', ipa: '/foːˈrɛns/' },
      { word: 'verlichting', translationPt: 'iluminação', ipa: '/vərˈlɪxtɪŋ/' },
    ],
    q1: {
      question: 'Waarom kiezen veel forenzen voor de elektrische fiets?',
      options: [
        'Voor snelle en veilige ritten naar het werk',
        'Omdat treinen verboden zijn',
        'Omdat het altijd sneeuwt',
      ],
      correctIndex: 0,
      explanationPt: 'As ciclovias iluminadas tornam o trajeto ao trabalho rápido e seguro.',
    },
    q2: {
      question: 'Wat krijgen de fietsostrades erbij?',
      options: ['Extra verlichting', 'Tolpoortjes voor voetgangers', 'Verkeerslichten voor boten'],
      correctIndex: 0,
      explanationPt: 'As rotas recebem iluminação extra.',
    },
  },
  af: {
    sourceName: 'SABC / FluentBridge',
    sourceUrl: 'https://www.sabcnews.com',
    titleA1: 'Skole brei leesprogramme uit',
    titleB1: 'Plaaslike skole brei digitale geletterdheid en leesprogramme uit',
    titleC1: 'Tweetalige digitale hulpbronne versterk leesvaardigheid in gemeenskapskole',
    bodyA1:
      'Leerders kry nuwe boeke en digitale stories by die skool. Onderwysers help elke dag.',
    bodyB1:
      'Onderwysers en ouers werk saam om meer tweetalige hulpbronne aan leerders te bied.',
    bodyC1:
      'Die inisiatief kombineer klankboeke met interaktiewe leesklubs om begrip in die vroeë grade te versnel.',
    glossary: [
      { word: 'skool', translationPt: 'escola', ipa: '/skʊəl/' },
      { word: 'onderwyser', translationPt: 'professor', ipa: '/ɔndərˈvəisər/' },
      { word: 'hulpbron', translationPt: 'recurso', ipa: '/ˈɦœlpbrɔn/' },
    ],
    q1: {
      question: 'Wie werk saam vir die leesprogramme?',
      options: ['Onderwysers en ouers', 'Net busbestuurders', 'Net toeriste'],
      correctIndex: 0,
      explanationPt: 'Professores e pais colaboram juntos.',
    },
    q2: {
      question: 'Wat kry leerders by die skool?',
      options: ['Nuwe boeke en digitale stories', 'Vliegtuigkaartjies', 'Motorbande'],
      correctIndex: 0,
      explanationPt: 'Os alunos recebem novos livros e histórias digitais.',
    },
  },
  sv: {
    sourceName: 'SVT / FluentBridge',
    sourceUrl: 'https://www.svt.se',
    titleA1: 'Bibliotek ordnar språkcaféer',
    titleB1: 'Bibliotek i hela landet satsar på språkcaféer för nyanlända',
    titleC1: 'Lokala språkcaféer fungerar som broar för social inkludering och vardagssvenska',
    bodyA1:
      'Människor träffas på biblioteket varje vecka. De dricker kaffe och pratar svenska tillsammans.',
    bodyB1:
      'Frivilliga och deltagare träffas varje vecka för att öva vardagssvenska över en fika i en avslappnad miljö.',
    bodyC1:
      'Genom informella samtal och läsecirklar skapas nätverk som underlättar både språkinlärning och inträde på arbetsmarknaden.',
    glossary: [
      { word: 'språkcafé', translationPt: 'café de idiomas', ipa: '/ˈsprɔːk.kaˌfeː/' },
      { word: 'vardag', translationPt: 'dia a dia', ipa: '/ˈvɑːrˌdɑːɡ/' },
      { word: 'frivillig', translationPt: 'voluntário', ipa: '/ˈfriːˌvɪlɪɡ/' },
    ],
    q1: {
      question: 'Vad gör deltagarna på språkcaféet?',
      options: [
        'Övar vardagssvenska över en fika',
        'Bygger hus',
        'Spelar ishockey inomhus',
      ],
      correctIndex: 0,
      explanationPt: 'Eles praticam sueco do dia a dia tomando um café.',
    },
    q2: {
      question: 'Var äger träffarna rum?',
      options: ['På bibliotek', 'På flygplatser', 'På motorvägar'],
      correctIndex: 0,
      explanationPt: 'Os encontros acontecem nas bibliotecas.',
    },
  },
  tr: {
    sourceName: 'BBC Türkçe / FluentBridge',
    sourceUrl: 'https://www.bbc.com/turkce',
    titleA1: 'Şehirlerde yeni elektrikli otobüsler',
    titleB1: 'Büyük şehirlerde toplu taşıma hatları yenileniyor',
    titleC1: 'Sıfır emisyonlu ulaşım yatırımları metropollerde hava kalitesini iyileştiriyor',
    bodyA1:
      'Belediyeler yeni elektrikli otobüsler alıyor. Yolculuk daha sessiz ve temiz oluyor.',
    bodyB1:
      'Yeni elektrikli otobüsler ve bisiklet yolları şehir içi ulaşımı hızlandırmayı ve trafiği azaltmayı hedefliyor.',
    bodyC1:
      'Akıllı sinyalizasyon sistemleriyle entegre edilen hatlar, yoğun saatlerde bekleme sürelerini belirgin biçimde düşürüyor.',
    glossary: [
      { word: 'toplu taşıma', translationPt: 'transporte público', ipa: '/topˈlu taʃɯˈma/' },
      { word: 'şehir', translationPt: 'cidade', ipa: '/ʃeˈhiɾ/' },
      { word: 'ulaşım', translationPt: 'transporte', ipa: '/uɫaˈʃɯm/' },
    ],
    q1: {
      question: 'Yeni otobüslerin özelliği nedir?',
      options: ['Elektrikli ve sessiz olmaları', 'Sadece gece çalışmaları', 'Bilet gerektirmemeleri'],
      correctIndex: 0,
      explanationPt: 'Os novos ônibus são elétricos e silenciosos.',
    },
    q2: {
      question: 'Bu proje neyi hedefliyor?',
      options: ['Şehir içi ulaşımı hızlandırmayı', 'Tüm yolları kapatmayı', 'Trenleri kaldırmayı'],
      correctIndex: 0,
      explanationPt: 'O projeto busca acelerar o transporte urbano.',
    },
  },
  he: {
    sourceName: 'Ynet / FluentBridge',
    sourceUrl: 'https://www.ynet.co.il',
    titleA1: 'מרכזי חדשנות חדשים לצעירים',
    titleB1: 'יוזמה חדשה מקדמת מרכזי חדשנות לצעירים בערים שונות',
    titleC1: 'מרחבי למידה טכנולוגיים מרחיבים את ההזדמנויות התעסוקתיות בפריפריה',
    bodyA1:
      'צעירים לומדים מחשבים ושפות במרכזים חדשים. הכניסה פתוחה לכולם.',
    bodyB1:
      'המרכזים מציעים סדנאות טכנולוגיה, יזמות ולמידת שפות ללא עלות לתושבי האזור.',
    bodyC1:
      'שיתוף הפעולה בין רשויות מקומיות לחברות היי-טק מאפשר לסטודנטים להתנסות בפרויקטים מעשיים.',
    glossary: [
      { word: 'חדשנות', translationPt: 'inovação', ipa: '/χadʃaˈnut/' },
      { word: 'יוזמה', translationPt: 'iniciativa', ipa: '/jozˈma/' },
      { word: 'סדנה', translationPt: 'oficina', ipa: '/sadˈna/' },
    ],
    q1: {
      question: 'מה מציעים מרכזי החדשנות?',
      options: ['סדנאות טכנולוגיה ושפות', 'טיסות לחלל', 'מכירת מכוניות'],
      correctIndex: 0,
      explanationPt: 'Eles oferecem oficinas de tecnologia e idiomas.',
    },
    q2: {
      question: 'כמה עולה ההשתתפות בסדנאות?',
      options: ['ללא עלות', 'אלף דולר ליום', 'רק במטבע זהב'],
      correctIndex: 0,
      explanationPt: 'A participação é gratuita.',
    },
  },
  nb: {
    sourceName: 'NRK / FluentBridge',
    sourceUrl: 'https://www.nrk.no',
    titleA1: 'Elektriske ferger langs kysten',
    titleB1: 'Flere kystkommuner tester utslippsfrie ferger i daglig drift',
    titleC1: 'Elektrifisering av kystfarten setter ny standard for maritim klimapolitikk',
    bodyA1:
      'Nye ferger bruker strøm i stedet for diesel. Det blir mindre støy på fjorden.',
    bodyB1:
      'Elektriske ferger reduserer støy og utslipp langs fjordene hele året og gir renere luft i havnene.',
    bodyC1:
      'Hurtiglading ved kaiene gjør at fartøyene kan operere kontinuerlig uten å forsinke rutetabellene.',
    glossary: [
      { word: 'ferge', translationPt: 'balsa', ipa: '/ˈfæɾɡə/' },
      { word: 'utslipp', translationPt: 'emissões', ipa: '/ˈʉːtʂlɪp/' },
      { word: 'fjord', translationPt: 'fiorde', ipa: '/fjuːr/' },
    ],
    q1: {
      question: 'Hva bruker de nye fergene?',
      options: ['Strøm', 'Kull', 'Treverk'],
      correctIndex: 0,
      explanationPt: 'As novas balsas usam eletricidade.',
    },
    q2: {
      question: 'Hva blir resultatet langs fjordene?',
      options: ['Mindre støy og utslipp', 'Mer røyk', 'Lengre vinter'],
      correctIndex: 0,
      explanationPt: 'Há menos ruído e menos emissões.',
    },
  },
  da: {
    sourceName: 'DR / FluentBridge',
    sourceUrl: 'https://www.dr.dk',
    titleA1: 'Naboer mødes til fællesspisning',
    titleB1: 'Unge vælger i stigende grad lokale kulturtorve og fællesspisning',
    titleC1: 'Nye byrum styrker lokalt sammenhold gennem åbne kulturhuse og fælleskøkkener',
    bodyA1:
      'Mange unge spiser aftensmad sammen i kulturhuset. Det er hyggeligt og billigt.',
    bodyB1:
      'Nye byrum samler naboer omkring mad, musik og åbne værksteder hver uge.',
    bodyC1:
      'Kommunale partnerskaber gør det lettere for frivillige foreninger at drive bæredygtige mødesteder.',
    glossary: [
      { word: 'fællesspisning', translationPt: 'jantar comunitário', ipa: '/ˈfɛləsˌsbiːsneŋ/' },
      { word: 'nabo', translationPt: 'vizinho', ipa: '/ˈnɛːbo/' },
      { word: 'værksted', translationPt: 'oficina', ipa: '/ˈvɛɐ̯ɡsdɛð/' },
    ],
    q1: {
      question: 'Hvad samler de nye byrum naboer omkring?',
      options: ['Mad, musik og værksteder', 'Bilvæddeløb', 'Flytning af huse'],
      correctIndex: 0,
      explanationPt: 'Os espaços reúnem vizinhos em torno de comida, música e oficinas.',
    },
    q2: {
      question: 'Hvor mødes man ofte?',
      options: ['I lokale kulturtorve og kulturhuse', 'På motorvejsbroer', 'I banker'],
      correctIndex: 0,
      explanationPt: 'Eles se encontram em centros culturais locais.',
    },
  },
  pt: {
    sourceName: 'Agência Brasil / FluentBridge',
    sourceUrl: 'https://agenciabrasil.ebc.com.br',
    titleA1: 'Universidades usam mais energia solar',
    titleB1: 'Universidades ampliam projetos de energia limpa em campi regionais',
    titleC1: 'Consórcios acadêmicos aceleram a transição energética e a pesquisa aplicada',
    bodyA1:
      'Muitas universidades instalaram painéis solares nos telhados. Isso gera energia limpa e economiza recursos.',
    bodyB1:
      'Painéis solares e laboratórios abertos reduzem custos operacionais e formam estudantes em tecnologia sustentável.',
    bodyC1:
      'A integração entre microrredes inteligentes e pesquisa interdisciplinar consolida os campi como laboratórios vivos de sustentabilidade.',
    glossary: [
      { word: 'energia limpa', translationPt: 'clean energy', ipa: '/e.neʁˈʒi.ɐ ˈlĩ.pɐ/' },
      { word: 'sustentável', translationPt: 'sustainable', ipa: '/sus.tẽˈta.vew/' },
      { word: 'laboratório', translationPt: 'laboratory', ipa: '/la.bo.ɾaˈtɔ.ɾju/' },
    ],
    q1: {
      question: 'O que as universidades estão ampliando?',
      options: [
        'Projetos de energia limpa',
        'Estacionamentos subterrâneos',
        'Fábricas de plástico',
      ],
      correctIndex: 0,
      explanationPt: 'As universidades estão ampliando projetos de energia limpa.',
    },
    q2: {
      question: 'Qual é um dos benefícios dos laboratórios abertos?',
      options: [
        'Formar estudantes em tecnologia sustentável',
        'Aumentar o consumo de carvão',
        'Fechar bibliotecas',
      ],
      correctIndex: 0,
      explanationPt: 'Os laboratórios formam estudantes em tecnologia sustentável.',
    },
  },
};

function buildLocalFallback(lang: LanguageCode): DailyNewsResponse {
  const date = new Date().toISOString().slice(0, 10);
  const seed = LOCAL_EDITORIAL_SEEDS[lang] ?? LOCAL_EDITORIAL_SEEDS.en;
  const questions = [seed.q1, seed.q2];

  return {
    language: lang,
    date,
    generatedAt: new Date().toISOString(),
    sourceMode: 'local_editorial_fallback',
    articles: [
      {
        id: `${lang}-${date}-local-1`,
        sourceName: seed.sourceName,
        sourceUrl: seed.sourceUrl,
        publishedAt: new Date().toISOString(),
        levels: {
          A1_A2: {
            title: seed.titleA1,
            summary: seed.bodyA1,
            body: seed.bodyA1,
            glossary: seed.glossary,
            questions,
          },
          B1_B2: {
            title: seed.titleB1,
            summary: seed.bodyB1,
            body: seed.bodyB1,
            glossary: seed.glossary,
            questions,
          },
          C1: {
            title: seed.titleC1,
            summary: seed.bodyC1,
            body: seed.bodyC1,
            glossary: seed.glossary,
            questions,
          },
        },
      },
    ],
  };
}

export async function fetchDailyNewsForLanguage(
  lang: LanguageCode,
  forceRefresh = false,
): Promise<DailyNewsResponse> {
  const baseUrl = DEFAULT_BACKEND_API_URL.replace(/\/+$/, '');
  const endpoint = forceRefresh
    ? `${baseUrl}/api/news/refresh?lang=${encodeURIComponent(lang)}`
    : `${baseUrl}/api/news?lang=${encodeURIComponent(lang)}`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);

  try {
    const res = await fetch(endpoint, {
      method: forceRefresh ? 'POST' : 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    if (!res.ok) {
      return buildLocalFallback(lang);
    }
    const data = (await res.json()) as DailyNewsResponse;
    if (!data || !Array.isArray(data.articles) || data.articles.length === 0) {
      return buildLocalFallback(lang);
    }
    return data;
  } catch {
    return buildLocalFallback(lang);
  } finally {
    clearTimeout(timer);
  }
}
