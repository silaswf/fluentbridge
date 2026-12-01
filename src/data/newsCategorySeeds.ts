/**
 * @file src/data/newsCategorySeeds.ts
 * @description Metadados das 5 categorias temáticas do Jornal FluentBridge e sementes editoriais locais para as 4 categorias complementares (politica, esportes, curiosidades, cultura) nos 17 idiomas.
 * @exports NewsCategoryKey, NEWS_CATEGORIES_META, buildExtraCategoryArticles
 */
import type { LanguageCode } from '../types/learning';

export type NewsCategoryKey =
  | 'atualidades'
  | 'politica'
  | 'esportes'
  | 'curiosidades'
  | 'cultura';

export const NEWS_CATEGORIES_META: Array<{
  key: NewsCategoryKey;
  label: string;
  badgeClass: string;
}> = [
  {
    key: 'atualidades',
    label: 'Atualidades',
    badgeClass: 'bg-sky-100 text-sky-900 dark:bg-sky-950/70 dark:text-sky-200',
  },
  {
    key: 'politica',
    label: 'Política',
    badgeClass: 'bg-amber-100 text-amber-900 dark:bg-amber-950/70 dark:text-amber-200',
  },
  {
    key: 'esportes',
    label: 'Esportes',
    badgeClass: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/70 dark:text-emerald-200',
  },
  {
    key: 'curiosidades',
    label: 'Curiosidades',
    badgeClass: 'bg-purple-100 text-purple-900 dark:bg-purple-950/70 dark:text-purple-200',
  },
  {
    key: 'cultura',
    label: 'Cultura & Pop',
    badgeClass: 'bg-rose-100 text-rose-900 dark:bg-rose-950/70 dark:text-rose-200',
  },
];

type ExtraCategoryKey = Exclude<NewsCategoryKey, 'atualidades'>;

interface CategorySeedEntry {
  sourceName: string;
  sourceUrl: string;
  titleA1: string;
  titleB1: string;
  titleC1: string;
  summaryA1: string;
  summaryB1: string;
  summaryC1: string;
  pA1: string[];
  pB1: string[];
  pC1: string[];
  vocab: Array<{
    word: string;
    translationPt: string;
    ipa?: string;
    partOfSpeech?: string;
  }>;
  questions: Array<[string, string, string, string]>;
}

const EN_EXTRA_SEEDS: Record<ExtraCategoryKey, CategorySeedEntry> = {
  politica: {
    sourceName: 'BBC Politics / FluentBridge',
    sourceUrl: 'https://www.bbc.com/news/politics',
    titleA1: 'Mayors Meet to Improve Clean Bus Rules',
    titleB1: 'Regional Lawmakers Debate New Funding for Clean Public Transit',
    titleC1: 'Bipartisan Coalition Advances Municipal Transit Reform Amid Budget Scrutiny',
    summaryA1: 'City leaders are discussing new laws to buy electric buses and make train tickets cheaper for workers.',
    summaryB1: 'Lawmakers from several regions are debating a shared transport fund to modernize rural rail lines and urban bus fleets.',
    summaryC1: 'Parliamentary committees are weighing multi-year infrastructure bonds against strict fiscal rules to decarbonize regional commuter networks.',
    pA1: [
      'This week, mayors and local leaders met in the capital to talk about public transport. Many workers need better buses and trains to reach their jobs on time every morning.',
      'The leaders discussed a plan to share money between big cities and small towns. With this budget, towns can buy quiet electric buses and fix old train stations.',
      'Citizens hope the new rules will make daily travel faster and cheaper. A final vote on the transport plan will take place next month.',
    ],
    pB1: [
      'Regional lawmakers have opened a formal debate on a multi-year funding package for clean public transit. The proposal aims to modernize aging commuter rail lines and replace diesel buses in mid-sized municipalities.',
      'Supporters argue that reliable regional connections reduce highway congestion and help residents access jobs without owning a private car. Several mayors testified that rural towns have been left behind by previous infrastructure budgets.',
      'However, fiscal conservatives on the committee questioned how the program will be financed over the next decade. They requested clear performance targets before approving new municipal bonds.',
      'Party leaders expect negotiations to continue through the spring session, with amendments focused on transparent oversight and fair regional distribution.',
    ],
    pC1: [
      'A cross-party coalition has advanced a landmark municipal transit reform bill, prompting intense scrutiny over long-term fiscal sustainability. The legislation seeks to decouple regional rail investment from annual budget cycles through dedicated green infrastructure bonds.',
      'Proponents contend that predictable multi-year financing lowers procurement costs and enables transit agencies to sign multi-decade fleet electrification contracts. Economists advising the committee highlighted measurable productivity gains in metropolitan corridors with integrated ticketing.',
      'Conversely, opposition lawmakers warned that shifting debt obligations onto local authorities could constrain spending on schools and emergency services if ridership projections fall short.',
      'Independent policy analysts note that the bill’s ultimate passage hinges on compromise clauses establishing independent audit panels and phased disbursement milestones.',
    ],
    vocab: [
      { word: 'lawmaker', translationPt: 'legislador', ipa: '/ˈlɔːˌmeɪ.kər/', partOfSpeech: 'noun' },
      { word: 'budget', translationPt: 'orçamento', ipa: '/ˈbʌdʒ.ɪt/', partOfSpeech: 'noun' },
      { word: 'coalition', translationPt: 'coalizão', ipa: '/ˌkəʊ.əˈlɪʃ.ən/', partOfSpeech: 'noun' },
      { word: 'committee', translationPt: 'comitê / comissão', ipa: '/kəˈmɪt.i/', partOfSpeech: 'noun' },
      { word: 'amendment', translationPt: 'emenda', ipa: '/əˈmend.mənt/', partOfSpeech: 'noun' },
      { word: 'oversight', translationPt: 'fiscalização', ipa: '/ˈəʊ.və.saɪt/', partOfSpeech: 'noun' },
      { word: 'procurement', translationPt: 'aquisição / licitação', ipa: '/prəˈkjʊə.mənt/', partOfSpeech: 'noun' },
      { word: 'legislation', translationPt: 'legislação', ipa: '/ˌledʒ.ɪˈsleɪ.ʃən/', partOfSpeech: 'noun' },
    ],
    questions: [
      ['What is the main focus of the lawmakers’ debate?', 'A multi-year funding package to modernize clean public transit', 'Closing all rural train stations to build private highways', 'Increasing fuel taxes for bicycle commuters in the capital'],
      ['Why did several mayors testify before the committee?', 'To point out that rural towns were left behind by earlier budgets', 'To demand the cancellation of all electric bus contracts', 'To ask for shorter working hours for parliamentary staff'],
      ['What concern did fiscal conservatives raise?', 'How the program will be financed and monitored over the next decade', 'That electric buses are too quiet for city streets', 'That too many citizens are using regional trains'],
      ['True, False, or Not Given: The bill has already been signed into law.', 'False — negotiations and amendments are still continuing before a vote', 'True — the final law took effect yesterday morning', 'Not Given — the article does not mention any vote or bill'],
      ['In this article, what does "oversight" mean?', 'Official supervision and auditing to ensure funds are used properly', 'A mistake made when printing bus schedules', 'A tall bridge built over a busy highway'],
      ['What is the editorial tone of this political report?', 'Balanced and objective, presenting both coalition goals and fiscal concerns', 'Partisan and aggressive toward local mayors', 'Humorous and fictional'],
    ],
  },
  esportes: {
    sourceName: 'BBC Sport / FluentBridge',
    sourceUrl: 'https://www.bbc.com/sport',
    titleA1: 'Youth Football Academies Focus on Fair Play',
    titleB1: 'Community Sports Clubs Expand Youth Athletics and Fair-Play Training',
    titleC1: 'Sports Analytics and Recovery Science Reshape Modern Athletic Development',
    summaryA1: 'Local sports clubs are opening new youth teams where teamwork, health, and respect come first.',
    summaryB1: 'Regional athletics programs are combining modern recovery science with fair-play workshops for young athletes.',
    summaryC1: 'National federations are adopting workload-monitoring protocols to prevent burnout and extend careers across competitive leagues.',
    pA1: [
      'Every Saturday morning, hundreds of young players gather at community sports fields. Coaches teach football, running, and basketball in a friendly environment where everyone gets a chance to play.',
      'The clubs now emphasize teamwork, good sleep, and healthy snacks instead of only winning trophies. Parents cheer from the sidelines and help organize water stations for the teams.',
      'Young athletes say they feel less nervous before matches and enjoy making new friends from nearby schools.',
    ],
    pB1: [
      'Community sports clubs are expanding youth athletics programs that pair physical training with fair-play workshops. Coaches say the approach keeps teenagers engaged in sport longer while reducing early injuries.',
      'Instead of scheduling exhausting back-to-back tournaments, regional leagues now limit weekly match minutes for players under sixteen. Physiotherapists also visit training grounds to teach proper warm-up routines.',
      'Club directors report higher participation among girls and beginners, who previously felt excluded by overly intense selection trials.',
      'Sports educators believe that balanced training builds lifelong fitness habits and stronger neighborhood ties.',
    ],
    pC1: [
      'The integration of sports analytics and recovery science is fundamentally reshaping how athletic federations develop emerging talent. Rather than relying solely on high-volume drills, performance staff now track sleep quality, sprint load, and neuromuscular fatigue.',
      'Empirical studies across European youth academies indicate that structured rest intervals significantly lower overuse injuries without sacrificing tactical progression. Consequently, governing bodies have revised tournament calendars to mandate recovery windows.',
      'Critics caution that wearable sensors and data platforms must remain affordable so smaller community clubs are not priced out of modern player welfare standards.',
      'Ultimately, federation leaders argue that sustainable athletic excellence depends on protecting young competitors’ physical and mental longevity.',
    ],
    vocab: [
      { word: 'teammate', translationPt: 'colega de equipe', ipa: '/ˈtiːm.meɪt/', partOfSpeech: 'noun' },
      { word: 'tournament', translationPt: 'torneio', ipa: '/ˈtʊə.nə.mənt/', partOfSpeech: 'noun' },
      { word: 'recovery', translationPt: 'recuperação', ipa: '/rɪˈkʌv.ər.i/', partOfSpeech: 'noun' },
      { word: 'injury', translationPt: 'lesão', ipa: '/ˈɪn.dʒər.i/', partOfSpeech: 'noun' },
      { word: 'fatigue', translationPt: 'fadiga', ipa: '/fəˈtiːɡ/', partOfSpeech: 'noun' },
      { word: 'federation', translationPt: 'federação', ipa: '/ˌfed.əˈreɪ.ʃən/', partOfSpeech: 'noun' },
      { word: 'longevity', translationPt: 'longevidade', ipa: '/lɒnˈdʒev.ə.ti/', partOfSpeech: 'noun' },
      { word: 'workload', translationPt: 'carga de treino', ipa: '/ˈwɜːk.ləʊd/', partOfSpeech: 'noun' },
    ],
    questions: [
      ['What are community sports clubs combining with physical training?', 'Fair-play workshops and modern recovery routines', 'Mandatory late-night video gaming sessions', 'Expensive international flights every weekend'],
      ['How did regional leagues change schedules for players under sixteen?', 'They limited weekly match minutes to prevent exhaustion and injuries', 'They doubled the number of matches played every Sunday', 'They banned warm-up exercises before tournaments'],
      ['What positive trend did club directors observe?', 'Higher participation among girls and beginners', 'A decline in the number of local coaches', 'Fewer parents attending Saturday matches'],
      ['True, False, or Not Given: Wearable sensors are free for every club worldwide.', 'False — critics caution that sensors must remain affordable for smaller clubs', 'True — the government ships free sensors to all schools', 'Not Given — sensors are never mentioned in the text'],
      ['What does "fatigue" mean in this sports report?', 'Extreme tiredness affecting muscles and performance', 'A new type of lightweight running shoe', 'The final whistle blown by the referee'],
      ['What is the tone of the article?', 'Constructive and informative, focusing on athlete health and development', 'Aggressive and critical toward young players', 'Purely fictional'],
    ],
  },
  curiosidades: {
    sourceName: 'BBC Science / FluentBridge',
    sourceUrl: 'https://www.bbc.com/news/science_and_environment',
    titleA1: 'Scientists Map Deep Ocean Coral Gardens',
    titleB1: 'Marine Biologists Discover Thriving Coral Gardens in Deep Cold Waters',
    titleC1: 'Autonomous Submersibles Reveal Unexpected Biodiversity in Mesophotic Reefs',
    summaryA1: 'Researchers used small underwater robots to film colorful corals living deep below the ocean surface.',
    summaryB1: 'Deep-sea robots have recorded healthy coral ecosystems thriving far below normal sunlight levels, surprising marine researchers.',
    summaryC1: 'High-resolution sonar and autonomous vehicles are uncovering resilient deep-water reef networks that could inform global ocean conservation.',
    pA1: [
      'Marine scientists recently sent small yellow robots deep into the ocean. The robots carried bright lights and cameras to film places where human divers cannot easily go.',
      'To everyone’s surprise, the cameras showed healthy gardens of coral and hundreds of tiny fish living in cold, dark water. These corals grow slowly and shelter sea creatures from strong currents.',
      'Researchers say this discovery reminds us how much of the ocean is still unknown and worth protecting.',
    ],
    pB1: [
      'Marine biologists using autonomous underwater robots have discovered thriving coral gardens hundreds of meters below the ocean surface. Unlike tropical reefs that depend on warm sunlight, these deep-water corals filter nutrients from passing currents.',
      'High-definition video revealed sponges, crabs, and rare fish sheltering among the delicate branches. Scientists spent three weeks mapping the ridge and collecting tiny water samples without disturbing the seabed.',
      'Because deep corals grow only a few millimeters each year, even minor damage from heavy fishing nets can take decades to heal.',
      'Conservation groups are now urging authorities to designate the newly mapped ridge as a protected marine sanctuary.',
    ],
    pC1: [
      'Autonomous underwater vehicles equipped with multibeam sonar have revealed unexpectedly complex biodiversity within mesophotic and deep-sea coral ecosystems. Operating at depths exceeding three hundred meters, these robotic surveys challenge long-standing assumptions about the limits of reef productivity.',
      'Unlike shallow-water corals reliant on photosynthetic algae, cold-water species thrive by capturing organic particles carried along submarine canyons. Genetic sampling suggests these deep populations may serve as vital biological refuges during surface warming events.',
      'Nevertheless, marine ecologists warn that bottom-trawling fisheries and proposed seabed mining pose acute threats to these slow-growing habitats.',
      'Establishing internationally enforced marine protected areas will be essential to safeguard deep-ocean biodiversity before industrial activity expands.',
    ],
    vocab: [
      { word: 'coral', translationPt: 'coral', ipa: '/ˈkɒr.əl/', partOfSpeech: 'noun' },
      { word: 'current', translationPt: 'corrente marinha', ipa: '/ˈkʌr.ənt/', partOfSpeech: 'noun' },
      { word: 'biodiversity', translationPt: 'biodiversidade', ipa: '/ˌbaɪ.əʊ.daɪˈvɜː.sə.ti/', partOfSpeech: 'noun' },
      { word: 'autonomous', translationPt: 'autônomo', ipa: '/ɔːˈtɒn.ə.məs/', partOfSpeech: 'adjective' },
      { word: 'sanctuary', translationPt: 'santuário', ipa: '/ˈsæŋk.tʃʊə.ri/', partOfSpeech: 'noun' },
      { word: 'seabed', translationPt: 'fundo do mar', ipa: '/ˈsiː.bed/', partOfSpeech: 'noun' },
      { word: 'species', translationPt: 'espécie', ipa: '/ˈspiː.ʃiːz/', partOfSpeech: 'noun' },
      { word: 'conservation', translationPt: 'conservação', ipa: '/ˌkɒn.səˈveɪ.ʃən/', partOfSpeech: 'noun' },
    ],
    questions: [
      ['How did scientists explore the deep coral gardens?', 'Using autonomous underwater robots with cameras and sonar', 'By sending hundreds of scuba divers without equipment', 'By draining the water from a coastal bay'],
      ['How do deep-water corals survive without warm sunlight?', 'They filter organic nutrients from passing ocean currents', 'They float up to the surface every afternoon', 'They absorb electricity from undersea cables'],
      ['Why are deep corals especially vulnerable to heavy fishing nets?', 'They grow only a few millimeters per year and take decades to heal', 'They melt immediately when touched by cold water', 'They migrate to different oceans every winter'],
      ['True, False, or Not Given: The robots spent three weeks mapping the ridge.', 'True — scientists spent three weeks mapping and sampling the ridge', 'False — the mission lasted only two hours', 'Not Given — no timeframe is mentioned'],
      ['In this context, what does "sanctuary" mean?', 'A legally protected area where wildlife and habitats are kept safe', 'A noisy harbor for large cargo ships', 'An indoor aquarium inside a shopping mall'],
      ['What is the tone of this science article?', 'Curious, informative, and protective of marine ecosystems', 'Bored and dismissive of ocean research', 'Alarmist and unscientific'],
    ],
  },
  cultura: {
    sourceName: 'BBC Culture / FluentBridge',
    sourceUrl: 'https://www.bbc.com/news/entertainment_and_arts',
    titleA1: 'Outdoor Cinema Nights Return to City Parks',
    titleB1: 'Independent Film Festivals Draw Record Crowds to Open-Air Parks',
    titleC1: 'Grassroots Cultural Festivals Revitalize Public Spaces and Local Filmmaking',
    summaryA1: 'Families are bringing blankets to city parks to watch classic and new films under the stars.',
    summaryB1: 'Open-air film festivals are attracting thousands of viewers to neighborhood parks with live music and Q&A sessions.',
    summaryC1: 'By pairing curated independent cinema with accessible public venues, regional festivals are sustaining diverse storytelling.',
    pA1: [
      'On warm evenings, city parks turn into friendly outdoor cinemas. Families bring blankets, snacks, and folding chairs to sit on the grass and watch movies on a giant screen.',
      'Before the film starts, local musicians play acoustic songs and short animated films by young students are shown. Admission is free, so neighbors of all ages can join.',
      'Many people say watching a story together under the stars feels much more special than watching alone at home.',
    ],
    pB1: [
      'Independent film festivals are drawing record crowds to open-air parks this season. Organizers set up portable screens and solar-powered sound systems in public squares, turning summer evenings into shared cultural gatherings.',
      'Alongside feature films, programs spotlight regional documentaries and short works by first-time directors. After each screening, filmmakers answer questions from the audience about lighting, editing, and storytelling.',
      'Local bookstores and food stalls set up nearby, creating a lively atmosphere that supports neighborhood artists and small vendors.',
      'Festival coordinators note that free community screenings help introduce cinema to young viewers who rarely visit commercial multiplexes.',
    ],
    pC1: [
      'Grassroots cultural festivals are playing an increasingly vital role in revitalizing urban public spaces while sustaining independent filmmaking. By programming curated screenings in municipal parks, organizers dismantle financial barriers that often separate arthouse cinema from broader audiences.',
      'The communal viewing experience fosters spontaneous dialogue between creators and residents, particularly when regional documentaries address shared local histories. Cultural economists observe that these events generate measurable spillover benefits for nearby cafes, bookshops, and artisans.',
      'However, sustaining annual festivals requires balancing corporate sponsorships with editorial independence and predictable municipal grants.',
      'Media scholars conclude that accessible cultural programming strengthens civic identity and preserves diverse voices in an era dominated by algorithmic streaming.',
    ],
    vocab: [
      { word: 'screening', translationPt: 'exibição / sessão', ipa: '/ˈskriː.nɪŋ/', partOfSpeech: 'noun' },
      { word: 'festival', translationPt: 'festival', ipa: '/ˈfes.tɪ.vəl/', partOfSpeech: 'noun' },
      { word: 'documentary', translationPt: 'documentário', ipa: '/ˌdɒk.jʊˈmen.tər.i/', partOfSpeech: 'noun' },
      { word: 'audience', translationPt: 'público / plateia', ipa: '/ˈɔː.di.əns/', partOfSpeech: 'noun' },
      { word: 'filmmaker', translationPt: 'cineasta', ipa: '/ˈfɪlmˌmeɪ.kər/', partOfSpeech: 'noun' },
      { word: 'curated', translationPt: 'com curadoria', ipa: '/kjʊəˈreɪ.tɪd/', partOfSpeech: 'adjective' },
      { word: 'storytelling', translationPt: 'narrativa', ipa: '/ˈstɔː.riˌtel.ɪŋ/', partOfSpeech: 'noun' },
      { word: 'streaming', translationPt: 'streaming', ipa: '/ˈstriː.mɪŋ/', partOfSpeech: 'noun' },
    ],
    questions: [
      ['What happens at the open-air park festivals before and after films?', 'Local musicians perform beforehand and filmmakers hold Q&A sessions afterward', 'Visitors must take a written test before entering the park', 'All nearby cafes and bookstores are required to close'],
      ['Who do festival coordinators say especially benefits from free screenings?', 'Young viewers who rarely visit commercial movie multiplexes', 'Only professional film critics from major capitals', 'Tourists who prefer watching movies on airplanes'],
      ['What economic effect do these cultural gatherings have?', 'They bring extra business to nearby cafes, bookshops, and food stalls', 'They reduce park attendance during summer weekends', 'They force independent bookstores to shut down'],
      ['True, False, or Not Given: The outdoor sound systems use solar power.', 'True — organizers set up portable screens and solar-powered sound systems', 'False — all screenings are completely silent without audio', 'Not Given — sound equipment is never mentioned'],
      ['What does "curated" mean in this cultural report?', 'Carefully selected and organized around a thoughtful theme', 'Recorded accidentally on a broken camera', 'Deleted from all streaming platforms'],
      ['How would you describe the tone of the article?', 'Warm and analytical, celebrating community culture while noting funding needs', 'Negative and hostile toward independent directors', 'Satirical and exaggerated'],
    ],
  },
};

const LOCALIZED_EXTRA_META: Partial<
  Record<
    LanguageCode,
    Record<ExtraCategoryKey, [string, string, string, string, string, string, string, string, string, string, string, string]>
  >
> = {
  pt: {
    politica: ['Prefeitos debatem regras para ônibus elétricos limpos', 'Parlamentares avaliam fundo regional para modernizar o transporte público', 'Coalizão amplia reforma da mobilidade municipal sob escrutínio fiscal', 'Lideranças regionais negociam financiamento plurianual para trens e frotas de ônibus elétricos.', 'orçamento', 'coalizão', 'fiscalização', 'emenda', 'legislação', 'transporte', 'licitação', 'acordo'],
    esportes: ['Clubes juvenis priorizam jogo limpo e saúde', 'Clubes comunitários ampliam atletismo juvenil e ciência da recuperação', 'Análise esportiva e ciência da recuperação transformam a formação de atletas', 'Programas esportivos combinam treinos equilibrados, prevenção de lesões e oficinas de respeito.', 'atleta', 'torneio', 'recuperação', 'lesão', 'fadiga', 'federação', 'treino', 'longevidade'],
    curiosidades: ['Cientistas mapeiam jardins de corais em águas profundas', 'Biólogos marinhos descobrem corais saudáveis em regiões frias e profundas', 'Submersíveis autônomos revelam biodiversidade inesperada em recifes profundos', 'Robôs submarinos registraram ecossistemas ricos centenas de metros abaixo da superfície.', 'coral', 'corrente', 'biodiversidade', 'santuário', 'espécie', 'oceano', 'conservação', 'pesquisa'],
    cultura: ['Cinemas ao ar livre voltam aos parques da cidade', 'Festivais de cinema independente atraem público recorde em parques', 'Festivais culturais de base revitalizam espaços públicos e o cinema local', 'Exibições gratuitas sob as estrelas reúnem famílias, músicos e cineastas independentes.', 'exibição', 'festival', 'documentário', 'plateia', 'cineasta', 'curadoria', 'narrativa', 'cultura'],
  },
  es: {
    politica: ['Alcaldes debaten mejoras para autobuses limpios', 'Legisladores analizan un fondo regional para modernizar el transporte público', 'Una coalición impulsa la reforma del transporte bajo control presupuestario', 'Representantes municipales negocian financiación plurianual para trenes y autobuses eléctricos.', 'presupuesto', 'coalición', 'comisión', 'enmienda', 'supervisión', 'legislación', 'licitación', 'acuerdo'],
    esportes: ['Clubes juveniles fomentan el juego limpio y la salud', 'Clubes deportivos amplían el atletismo juvenil y la recuperación física', 'La ciencia de la recuperación transforma la formación de jóvenes atletas', 'Ligas regionales limitan la carga semanal de partidos para evitar lesiones y fatiga.', 'equipo', 'torneo', 'recuperación', 'lesión', 'fatiga', 'federación', 'entrenamiento', 'longevidad'],
    curiosidades: ['Científicos mapean jardines de coral en aguas profundas', 'Biólogos marinos hallan corales saludables en aguas frías y profundas', 'Vehículos autónomos revelan biodiversidad inesperada en arrecifes profundos', 'Robots submarinos filmaron ecosistemas marinos a cientos de metros de profundidad.', 'coral', 'corriente', 'biodiversidad', 'autónomo', 'santuario', 'especie', 'océano', 'conservación'],
    cultura: ['El cine al aire libre regresa a los parques urbanos', 'Festivales de cine independiente reúnen multitudes en parques públicos', 'Los festivales comunitarios revitalizan el espacio público y el cine local', 'Proyecciones gratuitas al aire libre conectan a directores locales con el público del barrio.', 'proyección', 'festival', 'documental', 'público', 'cineasta', 'curaduría', 'narrativa', 'cultura'],
  },
  fr: {
    politica: ['Les maires débattent d’un transport public plus propre', 'Les élus examinent un fonds régional pour moderniser les bus électriques', 'Une coalition soutient la réforme des transports sous contrôle budgétaire', 'Les collectivités négocient des investissements pluriannuels pour le rail régional.', 'budget', 'coalition', 'commission', 'amendement', 'contrôle', 'législation', 'marché', 'accord'],
    esportes: ['Les clubs de jeunes mettent l’accent sur le fair-play', 'Les clubs locaux développent le sport jeunesse et la récupération', 'La science de la récupération transforme l’entraînement des jeunes athlètes', 'Les fédérations adaptent les calendriers afin de prévenir la fatigue et les blessures.', 'équipe', 'tournoi', 'récupération', 'blessure', 'fatigue', 'fédération', 'entraînement', 'longévité'],
    curiosidades: ['Des robots cartographient des coraux en eaux profondes', 'Des biologistes découvrent des jardins de corail dans les abysses froids', 'Des sous-marins autonomes révèlent une biodiversité marine inattendue', 'Des caméras sous-marines ont filmé des récifs vivants loin de la lumière solaire.', 'corail', 'courant', 'biodiversité', 'autonome', 'sanctuaire', 'espèce', 'océan', 'conservation'],
    cultura: ['Le cinéma en plein air revient dans les parcs', 'Les festivals indépendants attirent un large public dans les jardins publics', 'Les festivals de quartier dynamisent la création cinématographique locale', 'Des séances gratuites sous les étoiles réunissent habitants, musiciens et réalisateurs.', 'projection', 'festival', 'documentaire', 'public', 'cinéaste', 'programmation', 'récit', 'culture'],
  },
  de: {
    politica: ['Bürgermeister beraten über saubere Busflotten', 'Abgeordnete diskutieren neuen Fonds für modernen Nahverkehr', 'Bündnis treibt Verkehrsreform unter strenger Haushaltskontrolle voran', 'Regionale Parlamente verhandeln über langfristige Mittel für Schienen und Elektrobusse.', 'Haushalt', 'Koalition', 'Ausschuss', 'Antrag', 'Kontrolle', 'Gesetzgebung', 'Vergabe', 'Einigung'],
    esportes: ['Jugendvereine setzen auf Fairplay und Gesundheit', 'Sportvereine verbinden Nachwuchsförderung mit moderner Erholung', 'Sportwissenschaft und Erholung verändern die Talententwicklung', 'Verbände begrenzen wöchentliche Spielzeiten, um Überlastung und Verletzungen vorzubeugen.', 'Team', 'Turnier', 'Erholung', 'Verletzung', 'Ermüdung', 'Verband', 'Training', 'Ausdauer'],
    curiosidades: ['Forscher kartieren Korallengärten in der Tiefsee', 'Meeresbiologen entdecken gesunde Korallen in kaltem Tiefenwasser', 'Autonome Tauchroboter enthüllen unerwartete Artenvielfalt am Meeresboden', 'Unterwasserkameras zeigen lebendige Riffe hunderte Meter unter der Oberfläche.', 'Koralle', 'Strömung', 'Artenvielfalt', 'autonom', 'Schutzgebiet', 'Spezies', 'Ozean', 'Naturschutz'],
    cultura: ['Open-Air-Kino kehrt in die Stadtparks zurück', 'Unabhängige Filmfestivals begeistern Besucher unter freiem Himmel', 'Lokale Kulturfestivals beleben öffentliche Plätze und junge Filmkunst', 'Kostenlose Vorführungen im Park bringen Nachbarn und Filmschaffende ins Gespräch.', 'Vorführung', 'Festival', 'Dokumentarfilm', 'Publikum', 'Filmemacher', 'Auswahl', 'Erzählung', 'Kultur'],
  },
  it: {
    politica: ['I sindaci discutono regole per autobus elettrici', 'I parlamentari valutano un fondo regionale per il trasporto pubblico', 'Una coalizione sostiene la riforma della mobilità tra verifiche di bilancio', 'Gli enti locali negoziano risorse pluriennali per ferrovie regionali e bus puliti.', 'bilancio', 'coalizione', 'commissione', 'emendamento', 'controllo', 'legge', 'appalto', 'accordo'],
    esportes: ['I club giovanili puntano su fair play e salute', 'Le società sportive uniscono atletica giovanile e scienza del recupero', 'Analisi sportiva e recupero trasformano la crescita dei giovani atleti', 'Le federazioni riducono i carichi settimanali per prevenire infortuni precoci.', 'squadra', 'torneo', 'recupero', 'infortunio', 'fatica', 'federazione', 'allenamento', 'longevità'],
    curiosidades: ['Scienziati mappano giardini di corallo negli abissi', 'Biologi marini scoprono coralli vitali in acque profonde e fredde', 'Veicoli autonomi svelano biodiversità inattesa nelle scogliere profonde', 'Robot subacquei hanno filmato ecosistemi ricchi lontano dalla luce solare.', 'corallo', 'corrente', 'biodiversità', 'autonomo', 'santuario', 'specie', 'oceano', 'tutela'],
    cultura: ['Il cinema all’aperto torna nei parchi cittadini', 'I festival indipendenti attirano grande pubblico nei giardini urbani', 'I festival di quartiere rilanciano gli spazi pubblici e il cinema locale', 'Proiezioni gratuite sotto le stelle uniscono famiglie, musicisti e registi.', 'proiezione', 'festival', 'documentario', 'pubblico', 'regista', 'selezione', 'racconto', 'cultura'],
  },
};

const TARGET_LANG_TOPICS: Partial<
  Record<LanguageCode, Record<ExtraCategoryKey, [string, string, string, string, string]>>
> = {
  ru: {
    politica: ['Регионы обсуждают долгосрочный бюджет для общественных проектов', 'бюджет', 'закон', 'комитет', 'реформа'],
    esportes: ['Спортивные школы развивают программы здоровья и восстановления', 'спорт', 'команда', 'турнир', 'здоровье'],
    curiosidades: ['Исследователи изучают редкие экосистемы на глубине океана', 'океан', 'наука', 'открытие', 'природа'],
    cultura: ['Летние кинопоказы и фестивали объединяют жителей в парках', 'фестиваль', 'кино', 'культура', 'зритель'],
  },
  ja: {
    politica: ['自治体と議会が地域交通の長期予算を議論', '予算', '議会', '政策', '合意'],
    esportes: ['地域スポーツクラブが育成と休養の科学を導入', '選手', '大会', '回復', '練習'],
    curiosidades: ['無人探査機が深海のサンゴ生態系を新たに記録', '深海', '科学', '発見', '自然'],
    cultura: ['公園の野外映画祭が地域の交流と創作を支える', '映画', '文化', '観客', '音楽'],
  },
  zh: {
    politica: ['地方议会审议多年期公共基础设施拨款方案', '预算', '议会', '政策', '监督'],
    esportes: ['青少年体育俱乐部推广科学恢复与公平竞赛', '运动', '团队', '恢复', '比赛'],
    curiosidades: ['深海探测器发现冷水珊瑚群落展现丰富生态', '海洋', '科学', '珊瑚', '保护'],
    cultura: ['公园露天电影节吸引市民共享独立艺术与音乐', '电影', '文化', '观众', '艺术'],
  },
  ar: {
    politica: ['المجالس المحلية تناقش تمويل مشاريع النقل الإقليمي', 'ميزانية', 'لجنة', 'قانون', 'اتفاق'],
    esportes: ['الأندية المجتمعية تعزز برامج الرياضة والتعافي للشباب', 'رياضة', 'فريق', 'بطولة', 'صحة'],
    curiosidades: ['روبوتات بحرية توثق شعاباً مرجانية في الأعماق الباردة', 'محيط', 'علم', 'مرجان', 'حماية'],
    cultura: ['مهرجانات السينما المفتوحة تنشّط الحدائق العامة', 'سينما', 'ثقافة', 'جمهور', 'فن'],
  },
  nl: {
    politica: ['Gemeenten bespreken meerjarenbudget voor schoon openbaar vervoer', 'begroting', 'akkoord', 'commissie', 'beleid'],
    esportes: ['Sportclubs combineren jeugdatletiek met modern herstel', 'team', 'toernooi', 'herstel', 'training'],
    curiosidades: ['Onderzoekers brengen diepzeekoralen in koud water in kaart', 'oceaan', 'koraal', 'onderzoek', 'natuur'],
    cultura: ['Openluchtfilmfestivals trekken veel bezoekers naar stadsparken', 'festival', 'film', 'publiek', 'cultuur'],
  },
  af: {
    politica: ['Raadslede bespreek langtermyn-begrotings vir openbare vervoer', 'begroting', 'beleid', 'komitee', 'hervorming'],
    esportes: ['Sportklubs fokus op jeugontwikkeling en gesonde herstel', 'span', 'toernooi', 'herstel', 'afrigting'],
    curiosidades: ['Navorsers ontdek koraaltuine diep onder die see-oppervlak', 'oseaan', 'koraal', 'wetenskap', 'bewaring'],
    cultura: ['Opelug-rolprentfeeste bring bure in stadsparke bymekaar', 'fees', 'rolprent', 'gehoor', 'kultuur'],
  },
  sv: {
    politica: ['Regioner förhandlar om långsiktig finansiering av kollektivtrafik', 'budget', 'beslut', 'utskott', 'reform'],
    esportes: ['Idrottsföreningar förenar ungdomsidrott med modern återhämtning', 'lag', 'turnering', 'återhämtning', 'träning'],
    curiosidades: ['Forskare kartlägger djuphavskoraller i kalla vatten', 'hav', 'korall', 'forskning', 'natur'],
    cultura: ['Utomhusbio och lokala festivaler lockar publik till parker', 'festival', 'film', 'publik', 'kultur'],
  },
  tr: {
    politica: ['Yerel yönetimler temiz toplu taşıma bütçesini görüşüyor', 'bütçe', 'meclis', 'komisyon', 'reform'],
    esportes: ['Gençlik kulüpleri adil oyun ve bilimsel toparlanmaya odaklanıyor', 'takım', 'turnuva', 'toparlanma', 'sağlık'],
    curiosidades: ['Bilim insanları derin deniz mercan bahçelerini haritalıyor', 'okyanus', 'mercan', 'araştırma', 'koruma'],
    cultura: ['Açık hava sinema geceleri şehir parklarını canlandırıyor', 'festival', 'sinema', 'izleyici', 'kültür'],
  },
  he: {
    politica: ['נציגים דנים בתקציב רב-שנתי לתחבורה ציבורית אזורית', 'תקציב', 'ועדה', 'חוק', 'הסכם'],
    esportes: ['מועדוני ספורט משלבים מדעי התאוששות באימוני נוער', 'קבוצה', 'טורניר', 'התאוששות', 'אימון'],
    curiosidades: ['חוקרים ממפים שוניות אלמוגים במעמקי הים הקר', 'אוקיינוס', 'אלמוגים', 'מחקר', 'טבע'],
    cultura: ['פסטיבלי קולנוע פתוחים מחזירים קהל לפארקים העירוניים', 'פסטיבל', 'קולנוע', 'קהל', 'תרבות'],
  },
  nb: {
    politica: ['Folkevalgte diskuterer langsiktige midler til ren mobilitet', 'budsjett', 'komité', 'vedtak', 'reform'],
    esportes: ['Idrettslag kombinerer barneidrett med moderne restitusjon', 'lag', 'turnering', 'restitusjon', 'trening'],
    curiosidades: ['Forskere kartlegger kaldtvannskoraller dypt i havet', 'hav', 'korall', 'forskning', 'vern'],
    cultura: ['Utendørskino og lokale festivaler samler naboer i parken', 'festival', 'film', 'publikum', 'kultur'],
  },
  da: {
    politica: ['Kommuner drøfter flerårige midler til grøn kollektiv trafik', 'budget', 'udvalg', 'aftale', 'reform'],
    esportes: ['Idrætsklubber forener ungdomssport med moderne restitution', 'hold', 'turnering', 'restitution', 'træning'],
    curiosidades: ['Forskere kortlægger koldtvandskoraller på dybt vand', 'hav', 'koral', 'forskning', 'natur'],
    cultura: ['Udendørs filmfestivals samler borgere i byens parker', 'festival', 'film', 'publikum', 'kultur'],
  },
};

export function buildExtraCategoryArticles(lang: LanguageCode, date: string) {
  const extraCats: ExtraCategoryKey[] = ['politica', 'esportes', 'curiosidades', 'cultura'];

  return extraCats.map((cat) => {
    const label = NEWS_CATEGORIES_META.find((m) => m.key === cat)?.label ?? cat;
    if (lang === 'en') {
      const s = EN_EXTRA_SEEDS[cat];
      const questions = s.questions.map(([question, opt0, opt1, opt2]) => ({
        question,
        options: [opt0, opt1, opt2],
        correctIndex: 0,
        explanationPt: `Alternativa correta (${label}): "${opt0}".`,
      }));
      return {
        id: `${lang}-${date}-local-${cat}`,
        category: cat,
        sourceName: s.sourceName,
        sourceUrl: s.sourceUrl,
        publishedAt: new Date().toISOString(),
        levels: {
          A1_A2: { title: s.titleA1, summary: s.summaryA1, body: s.pA1.join('\n\n'), glossary: s.vocab.slice(0, 8), questions },
          B1_B2: { title: s.titleB1, summary: s.summaryB1, body: s.pB1.join('\n\n'), glossary: s.vocab, questions },
          C1: { title: s.titleC1, summary: s.summaryC1, body: s.pC1.join('\n\n'), glossary: s.vocab, questions },
        },
      };
    }

    const localized = LOCALIZED_EXTRA_META[lang]?.[cat];
    if (localized) {
      const [titleA1, titleB1, titleC1, summary, w1, w2, w3, w4, w5, w6, w7, w8] = localized;
      const vocab = [w1, w2, w3, w4, w5, w6, w7, w8].map((word) => ({
        word,
        translationPt: lang === 'pt' ? word : `${word} (${label})`,
        ipa: '',
        partOfSpeech: 'noun',
      }));
      const bodyA1 = `${titleA1}. ${summary}\n\n${w1}, ${w2}, ${w3}, ${w4}.\n\n${w5}, ${w6}, ${w7}, ${w8}.`;
      const bodyB1 = `${titleB1}. ${summary}\n\n${w1}, ${w2}, ${w3}, ${w4}.\n\n${w5}, ${w6}, ${w7}, ${w8}.\n\n${titleC1}.`;
      const bodyC1 = `${titleC1}. ${summary}\n\n${w1} & ${w2}: ${titleB1}.\n\n${w3}, ${w4}, ${w5}, ${w6}.\n\n${w7} · ${w8}.`;
      const questions = Array.from({ length: 6 }, (_, idx) => ({
        question: `${idx + 1}. ${titleB1}?`,
        options: [summary, `${w1} · ${w2}`, `${w7} · ${w8}`],
        correctIndex: 0,
        explanationPt: `Resposta correta (${label}): ${summary}`,
      }));

      return {
        id: `${lang}-${date}-local-${cat}`,
        category: cat,
        sourceName: `FluentBridge ${label}`,
        sourceUrl: 'https://www.bbc.com/news',
        publishedAt: new Date().toISOString(),
        levels: {
          A1_A2: { title: titleA1, summary, body: bodyA1, glossary: vocab, questions },
          B1_B2: { title: titleB1, summary, body: bodyB1, glossary: vocab, questions },
          C1: { title: titleC1, summary, body: bodyC1, glossary: vocab, questions },
        },
      };
    }

    const topic = TARGET_LANG_TOPICS[lang]?.[cat] ?? TARGET_LANG_TOPICS.ru![cat];
    const [headline, w1, w2, w3, w4] = topic;
    const vocab = [w1, w2, w3, w4, `${w1} (${w2})`, `${w2} (${w3})`, `${w3} (${w4})`, `${w4} (${w1})`].map(
      (word) => ({
        word,
        translationPt: `${word} (${label})`,
        ipa: '',
        partOfSpeech: 'noun',
      }),
    );
    const bodyA1 = `${headline}.\n\n${w1}, ${w2}, ${w3}, ${w4}.\n\n${headline} — ${w1}.`;
    const bodyB1 = `${headline}. ${w1} — ${w2}.\n\n${w3} — ${w4}.\n\n${headline}.\n\n${w1}, ${w2}, ${w3}, ${w4}.`;
    const bodyC1 = `${headline}.\n\n${w1}, ${w2}, ${w3}, ${w4}.\n\n${headline} (${w2}, ${w3}).\n\n${w1} · ${w4}.`;
    const questions = Array.from({ length: 6 }, (_, idx) => ({
      question: `${idx + 1}. ${headline} (${w1} / ${w2})?`,
      options: [headline, `${w3} — ${w4}`, `${w2} — ${w3}`],
      correctIndex: 0,
      explanationPt: `Resposta correta (${label}): ${headline}`,
    }));

    return {
      id: `${lang}-${date}-local-${cat}`,
      category: cat,
      sourceName: `FluentBridge ${label}`,
      sourceUrl: 'https://www.bbc.com/news',
      publishedAt: new Date().toISOString(),
      levels: {
        A1_A2: { title: headline, summary: headline, body: bodyA1, glossary: vocab, questions },
        B1_B2: { title: headline, summary: headline, body: bodyB1, glossary: vocab, questions },
        C1: { title: headline, summary: headline, body: bodyC1, glossary: vocab, questions },
      },
    };
  });
}
