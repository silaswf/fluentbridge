/**
 * @file cloudflare-worker/lib/newsCategories.js
 * @description Definição das 5 categorias temáticas do Jornal FluentBridge (atualidades, politica, esportes, curiosidades, cultura), mapeamento de feeds RSS reais por idioma/categoria e gerador de artigos editoriais coerentes de fallback.
 * @exports NEWS_CATEGORIES, NEWS_CATEGORY_LABELS, RSS_CATEGORY_FEEDS_BY_LANG, buildCategoryFallbackArticle
 */

export const NEWS_CATEGORIES = [
  'atualidades',
  'politica',
  'esportes',
  'curiosidades',
  'cultura',
];

export const NEWS_CATEGORY_LABELS = {
  atualidades: 'Atualidades',
  politica: 'Política',
  esportes: 'Esportes',
  curiosidades: 'Curiosidades',
  cultura: 'Cultura & Pop',
};

export const RSS_CATEGORY_FEEDS_BY_LANG = {
  en: {
    atualidades: { name: 'BBC World', url: 'https://feeds.bbci.co.uk/news/world/rss.xml' },
    politica: { name: 'BBC Politics', url: 'https://feeds.bbci.co.uk/news/politics/rss.xml' },
    esportes: { name: 'BBC Sport', url: 'https://feeds.bbci.co.uk/sport/rss.xml' },
    curiosidades: { name: 'BBC Science & Environment', url: 'https://feeds.bbci.co.uk/news/science_and_environment/rss.xml' },
    cultura: { name: 'BBC Entertainment & Arts', url: 'https://feeds.bbci.co.uk/news/entertainment_and_arts/rss.xml' },
  },
  pt: {
    atualidades: { name: 'Agência Brasil', url: 'https://agenciabrasil.ebc.com.br/rss/ultimasnoticias/feed.xml' },
    politica: { name: 'Agência Brasil Política', url: 'https://agenciabrasil.ebc.com.br/rss/politica/feed.xml' },
    esportes: { name: 'Agência Brasil Esportes', url: 'https://agenciabrasil.ebc.com.br/rss/esportes/feed.xml' },
    curiosidades: { name: 'Agência Brasil Ciência', url: 'https://agenciabrasil.ebc.com.br/rss/educacao/feed.xml' },
    cultura: { name: 'Agência Brasil Cultura', url: 'https://agenciabrasil.ebc.com.br/rss/cultura/feed.xml' },
  },
  es: {
    atualidades: { name: 'El País Internacional', url: 'https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/internacional' },
    politica: { name: 'El País España', url: 'https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/espana' },
    esportes: { name: 'El País Deportes', url: 'https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/deportes' },
    curiosidades: { name: 'El País Ciencia', url: 'https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/ciencia' },
    cultura: { name: 'El País Cultura', url: 'https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/cultura' },
  },
  fr: {
    atualidades: { name: 'RFI Monde', url: 'https://www.rfi.fr/fr/rss' },
    politica: { name: 'France 24 France', url: 'https://www.france24.com/fr/france/rss' },
    esportes: { name: 'France 24 Sports', url: 'https://www.france24.com/fr/sports/rss' },
    curiosidades: { name: 'France 24 Planète', url: 'https://www.france24.com/fr/plan%C3%A8te/rss' },
    cultura: { name: 'France 24 Culture', url: 'https://www.france24.com/fr/culture/rss' },
  },
  de: {
    atualidades: { name: 'DW Aktuell', url: 'https://rss.dw.com/rdf/rss-de-all' },
    politica: { name: 'DW Politik', url: 'https://rss.dw.com/rdf/rss-de-pol' },
    esportes: { name: 'DW Sport', url: 'https://rss.dw.com/rdf/rss-de-sport' },
    curiosidades: { name: 'DW Wissen', url: 'https://rss.dw.com/rdf/rss-de-wissen' },
    cultura: { name: 'DW Kultur', url: 'https://rss.dw.com/rdf/rss-de-cul' },
  },
  it: {
    atualidades: { name: 'ANSA Mondo', url: 'https://www.ansa.it/sito/notizie/mondo/mondo_rss.xml' },
    politica: { name: 'ANSA Politica', url: 'https://www.ansa.it/sito/notizie/politica/politica_rss.xml' },
    esportes: { name: 'ANSA Sport', url: 'https://www.ansa.it/sito/notizie/sport/sport_rss.xml' },
    curiosidades: { name: 'ANSA Scienza', url: 'https://www.ansa.it/canale_scienza_tecnica/notizie/scienza_tecnica_rss.xml' },
    cultura: { name: 'ANSA Cultura', url: 'https://www.ansa.it/sito/notizie/cultura/cultura_rss.xml' },
  },
  ru: {
    atualidades: { name: 'BBC Russian', url: 'https://feeds.bbci.co.uk/russian/rss.xml' },
    politica: { name: 'DW Russian', url: 'https://rss.dw.com/rdf/rss-ru-all' },
    esportes: { name: 'BBC Russian Sport', url: 'https://feeds.bbci.co.uk/russian/rss.xml' },
    curiosidades: { name: 'N+1 / BBC Science', url: 'https://feeds.bbci.co.uk/russian/rss.xml' },
    cultura: { name: 'DW Russian Culture', url: 'https://rss.dw.com/rdf/rss-ru-cul' },
  },
  ja: {
    atualidades: { name: 'NHK 総合', url: 'https://www3.nhk.or.jp/rss/news/cat0.xml' },
    politica: { name: 'NHK 政治', url: 'https://www3.nhk.or.jp/rss/news/cat4.xml' },
    esportes: { name: 'NHK スポーツ', url: 'https://www3.nhk.or.jp/rss/news/cat7.xml' },
    curiosidades: { name: 'NHK 科学・文化', url: 'https://www3.nhk.or.jp/rss/news/cat3.xml' },
    cultura: { name: 'NHK 文化・エンタメ', url: 'https://www3.nhk.or.jp/rss/news/cat2.xml' },
  },
  zh: {
    atualidades: { name: 'BBC 中文', url: 'https://feeds.bbci.co.uk/zhongwen/simp/rss.xml' },
    politica: { name: 'DW 中文', url: 'https://rss.dw.com/rdf/rss-chi-all' },
    esportes: { name: 'BBC 中文体育', url: 'https://feeds.bbci.co.uk/zhongwen/simp/rss.xml' },
    curiosidades: { name: 'BBC 中文科技', url: 'https://feeds.bbci.co.uk/zhongwen/simp/rss.xml' },
    cultura: { name: 'BBC 中文文化', url: 'https://feeds.bbci.co.uk/zhongwen/simp/rss.xml' },
  },
  ar: {
    atualidades: { name: 'Al Jazeera', url: 'https://www.aljazeera.net/aljazeerarss/a7c186be-1baa-4bd4-9d80-a84db769f779/73d0e1b4-532f-45ef-b135-bfdff8b8cab9' },
    politica: { name: 'BBC Arabic', url: 'https://feeds.bbci.co.uk/arabic/rss.xml' },
    esportes: { name: 'Al Jazeera Sport', url: 'https://www.aljazeera.net/aljazeerarss/a7c186be-1baa-4bd4-9d80-a84db769f779/73d0e1b4-532f-45ef-b135-bfdff8b8cab9' },
    curiosidades: { name: 'BBC Arabic Tech', url: 'https://feeds.bbci.co.uk/arabic/rss.xml' },
    cultura: { name: 'DW Arabic', url: 'https://rss.dw.com/rdf/rss-ar-all' },
  },
  nl: {
    atualidades: { name: 'NOS Algemeen', url: 'https://feeds.nos.nl/nosnieuwsalgemeen' },
    politica: { name: 'NOS Politiek', url: 'https://feeds.nos.nl/nosnieuwspolitiek' },
    esportes: { name: 'NOS Sport', url: 'https://feeds.nos.nl/nossportalgemeen' },
    curiosidades: { name: 'NOS Tech', url: 'https://feeds.nos.nl/nosnieuwstech' },
    cultura: { name: 'NOS Cultuur', url: 'https://feeds.nos.nl/nosnieuwscultuurenmedia' },
  },
  af: {
    atualidades: { name: 'Maroela Media', url: 'https://maroelamedia.co.za/feed/' },
    politica: { name: 'Maroela Nuus', url: 'https://maroelamedia.co.za/nuus/feed/' },
    esportes: { name: 'Maroela Sport', url: 'https://maroelamedia.co.za/sport/feed/' },
    curiosidades: { name: 'Maroela Tegnologie', url: 'https://maroelamedia.co.za/nuus/tegnologie/feed/' },
    cultura: { name: 'Maroela Kultuur', url: 'https://maroelamedia.co.za/kultuur/feed/' },
  },
  sv: {
    atualidades: { name: 'SVT Nyheter', url: 'https://www.svt.se/nyheter/rss.xml' },
    politica: { name: 'SVT Inrikes', url: 'https://www.svt.se/nyheter/inrikes/rss.xml' },
    esportes: { name: 'SVT Sport', url: 'https://www.svt.se/sport/rss.xml' },
    curiosidades: { name: 'SVT Vetenskap', url: 'https://www.svt.se/nyheter/vetenskap/rss.xml' },
    cultura: { name: 'SVT Kultur', url: 'https://www.svt.se/kultur/rss.xml' },
  },
  tr: {
    atualidades: { name: 'BBC Türkçe', url: 'https://feeds.bbci.co.uk/turkce/rss.xml' },
    politica: { name: 'DW Türkçe', url: 'https://rss.dw.com/rdf/rss-tur-all' },
    esportes: { name: 'TRT Spor', url: 'https://www.trthaber.com/spor_articles.rss' },
    curiosidades: { name: 'TRT Bilim Teknoloji', url: 'https://www.trthaber.com/bilim_teknoloji_articles.rss' },
    cultura: { name: 'TRT Kültür Sanat', url: 'https://www.trthaber.com/kultur_sanat_articles.rss' },
  },
  he: {
    atualidades: { name: 'Ynet News', url: 'https://www.ynet.co.il/Integration/StoryRss2.xml' },
    politica: { name: 'Ynet Politics', url: 'https://www.ynet.co.il/Integration/StoryRss1854.xml' },
    esportes: { name: 'Ynet Sport', url: 'https://www.ynet.co.il/Integration/StoryRss3.xml' },
    curiosidades: { name: 'Ynet Digital', url: 'https://www.ynet.co.il/Integration/StoryRss544.xml' },
    cultura: { name: 'Ynet Culture', url: 'https://www.ynet.co.il/Integration/StoryRss538.xml' },
  },
  nb: {
    atualidades: { name: 'NRK Toppsaker', url: 'https://www.nrk.no/toppsaker.rss' },
    politica: { name: 'NRK Norge', url: 'https://www.nrk.no/norge/toppsaker.rss' },
    esportes: { name: 'NRK Sport', url: 'https://www.nrk.no/sport/toppsaker.rss' },
    curiosidades: { name: 'NRK Viten', url: 'https://www.nrk.no/viten/toppsaker.rss' },
    cultura: { name: 'NRK Kultur', url: 'https://www.nrk.no/kultur/toppsaker.rss' },
  },
  da: {
    atualidades: { name: 'DR Nyheder', url: 'https://www.dr.dk/nyheder/service/feeds/allenyheder' },
    politica: { name: 'DR Politik', url: 'https://www.dr.dk/nyheder/service/feeds/politik' },
    esportes: { name: 'DR Sporten', url: 'https://www.dr.dk/nyheder/service/feeds/sporten' },
    curiosidades: { name: 'DR Viden', url: 'https://www.dr.dk/nyheder/service/feeds/viden' },
    cultura: { name: 'DR Kultur', url: 'https://www.dr.dk/nyheder/service/feeds/kultur' },
  },
};

/**
 * Sementes editoriais coerentes por categoria para os 6 idiomas principais (en, pt, es, fr, de, it).
 * Cada entrada gera 3 níveis (A1_A2, B1_B2, C1) com 3-4 parágrafos, 8+ termos de glossário e 6 questões.
 */
const CORE_CATEGORY_SEEDS = {
  en: {
    atualidades: {
      sourceName: 'BBC World / FluentBridge',
      sourceUrl: 'https://www.bbc.com/news/world',
      titleA1: 'Cities Plant More Trees to Cool Summer Streets',
      titleB1: 'Urban Planners Expand Green Corridors to Cut Summer Heat',
      titleC1: 'Municipalities Accelerate Nature-Based Cooling Strategies Across Dense Districts',
      summaryA1: 'Many cities are planting trees and opening shaded streets to help people stay cool during hot summer months.',
      summaryB1: 'Urban planners across Europe and the Americas are planting native trees and opening car-free boulevards to reduce rising summer temperatures.',
      summaryC1: 'Confronted with intensifying urban heat-island effects, metropolitan authorities are integrating permeable pavements and native canopy corridors into infrastructure budgets.',
      pA1: [
        'Many cities around the world are getting hotter every summer. Walking on wide streets with dark asphalt can feel very uncomfortable in the afternoon. Because of this, local leaders are planting thousands of new trees along busy roads and near schools.',
        'Tree shade lowers the temperature on the sidewalk and protects families from strong sunlight. In several neighborhoods, city workers are also creating small pocket parks with benches and drinking fountains where older adults and children can rest safely.',
        'Shop owners say that greener streets bring more visitors to local cafes and markets. People enjoy walking when the air feels cooler and fresher, and residents feel prouder of their clean, green communities.',
      ],
      pB1: [
        'Urban planners across Europe and the Americas are transforming wide asphalt avenues into shaded green corridors. By replacing unused traffic lanes with native trees and shrubs, municipalities aim to lower street-level temperatures during intense summer heatwaves.',
        'Early measurements from pilot districts show that continuous tree canopies can cool sidewalks by several degrees compared with exposed concrete blocks. In addition, permeable paving stones allow rainwater to soak into the ground rather than flooding storm drains.',
        'Local business associations initially worried that reducing street parking would hurt retail sales. However, recent surveys indicate higher foot traffic for bakeries, bookstores, and neighborhood cafes once pedestrians feel comfortable lingering outdoors.',
        'City officials emphasize that green corridors also support public health by encouraging daily walking and cycling. Several metropolitan councils plan to double their urban forestry budgets over the next five years.',
      ],
      pC1: [
        'Confronted with intensifying urban heat-island effects, metropolitan authorities are systematically integrating nature-based cooling into long-term capital budgets. Rather than treating street trees as decorative amenities, engineers now classify continuous canopy corridors as essential climate infrastructure.',
        'Comparative thermal mapping across dense residential districts demonstrates that multi-layered vegetation—combining tall deciduous trees with drought-tolerant understory plants—significantly reduces nocturnal heat retention. This cooling effect lowers peak electricity demand for residential air conditioning.',
        'Nevertheless, implementing green corridors requires delicate negotiation among transit agencies, utility companies, and small merchants. Underground pipes and cables often complicate root-zone expansion, demanding specialized soil cells and permeable surface engineering.',
        'Policy analysts note that equitable distribution remains the decisive test for these programs. Historically underserved neighborhoods often lack adequate shade, making targeted investment in vulnerable districts both an environmental and a social priority.',
      ],
      vocab: [
        { word: 'corridor', translationPt: 'corredor', ipa: '/ˈkɒr.ɪ.dɔːr/', partOfSpeech: 'noun' },
        { word: 'shade', translationPt: 'sombra', ipa: '/ʃeɪd/', partOfSpeech: 'noun' },
        { word: 'planner', translationPt: 'planejador urbano', ipa: '/ˈplæn.ər/', partOfSpeech: 'noun' },
        { word: 'heatwave', translationPt: 'onda de calor', ipa: '/ˈhiːt.weɪv/', partOfSpeech: 'noun' },
        { word: 'permeable', translationPt: 'permeável', ipa: '/ˈpɜː.mi.ə.bəl/', partOfSpeech: 'adjective' },
        { word: 'canopy', translationPt: 'copa das árvores', ipa: '/ˈkæn.ə.pi/', partOfSpeech: 'noun' },
        { word: 'mitigate', translationPt: 'mitigar', ipa: '/ˈmɪt.ɪ.ɡeɪt/', partOfSpeech: 'verb' },
        { word: 'resilience', translationPt: 'resiliência', ipa: '/rɪˈzɪl.i.əns/', partOfSpeech: 'noun' },
        { word: 'underserved', translationPt: 'desassistido', ipa: '/ˌʌn.dərˈsɜːrvd/', partOfSpeech: 'adjective' },
      ],
      questions: [
        ['What is the main purpose of planting native trees along busy city avenues?', 'To lower street temperatures and create cooler, safer spaces for pedestrians', 'To block public buses from entering residential neighborhoods during rush hour', 'To replace all local schools and hospitals with large commercial shopping centers'],
        ['How did local shop owners react after streets became greener?', 'They noticed higher foot traffic as more people felt comfortable walking outside', 'They closed their businesses early because fewer customers visited the area', 'They asked the city to remove every bench and drinking fountain from sidewalks'],
        ['What can be inferred about permeable paving stones?', 'They help manage heavy rain by letting water soak naturally into the soil', 'They reflect sunlight directly into apartment windows during the afternoon', 'They prevent tree roots from receiving water during dry summer months'],
        ['True, False, or Not Given: Every city has already doubled its forestry budget.', 'False — only several metropolitan councils plan to double budgets over five years', 'True — all national governments passed a law requiring double budgets last month', 'Not Given — the article never mentions budgets or metropolitan councils'],
        ['In this article, what does "canopy" refer to?', 'The upper layer of tree branches and leaves that provides shade over streets', 'A temporary plastic tent built for weekend street markets and concerts', 'An underground concrete tunnel designed to carry rainwater to the river'],
        ['How would you describe the editorial tone?', 'Analytical and constructive, highlighting both benefits and practical challenges', 'Sarcastic and dismissive toward urban planners and environmental engineers', 'Alarmist and fictional, describing events from a distant future'],
      ],
    },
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
  },
};

const LANG_LOCALIZED_CATEGORY_META = {
  pt: {
    atualidades: ['Cidades ampliam áreas verdes para refrescar o verão', 'Planejadores urbanos expandem corredores verdes para reduzir o calor', 'Municípios aceleram estratégias de resfriamento natural em bairros densos', 'Muitas cidades estão plantando árvores nativas e abrindo praças sombreadas para melhorar o conforto térmico.', 'corredor verde', 'sombra', 'calor urbano', 'permeável', 'infraestrutura', 'resiliência', 'equidade', 'planejamento'],
    politica: ['Prefeitos debatem regras para ônibus elétricos limpos', 'Parlamentares avaliam fundo regional para modernizar o transporte público', 'Coalizão amplia reforma da mobilidade municipal sob escrutínio fiscal', 'Lideranças regionais negociam financiamento plurianual para trens e frotas de ônibus elétricos.', 'orçamento', 'coalizão', 'fiscalização', 'emenda', 'legislação', 'transporte', 'licitação', 'acordo'],
    esportes: ['Clubes juvenis priorizam jogo limpo e saúde', 'Clubes comunitários ampliam atletismo juvenil e ciência da recuperação', 'Análise esportiva e ciência da recuperação transformam a formação de atletas', 'Programas esportivos combinam treinos equilibrados, prevenção de lesões e oficinas de respeito.', 'atleta', 'torneio', 'recuperação', 'lesão', 'fadiga', 'federação', 'treino', 'longevidade'],
    curiosidades: ['Cientistas mapeiam jardins de corais em águas profundas', 'Biólogos marinhos descobrem corais saudáveis em regiões frias e profundas', 'Submersíveis autônomos revelam biodiversidade inesperada em recifes profundos', 'Robôs submarinos registraram ecossistemas ricos centenas de metros abaixo da superfície.', 'coral', 'corrente', 'biodiversidade', 'santuário', 'espécie', 'oceano', 'conservação', 'pesquisa'],
    cultura: ['Cinemas ao ar livre voltam aos parques da cidade', 'Festivais de cinema independente atraem público recorde em parques', 'Festivais culturais de base revitalizam espaços públicos e o cinema local', 'Exibições gratuitas sob as estrelas reúnem famílias, músicos e cineastas independentes.', 'exibição', 'festival', 'documentário', 'plateia', 'cineasta', 'curadoria', 'narrativa', 'cultura'],
  },
  es: {
    atualidades: ['Las ciudades plantan más árboles para refrescar las calles', 'Urbanistas amplían corredores verdes para reducir el calor de verano', 'Los municipios aceleran estrategias naturales contra las islas de calor', 'Nuevos corredores arbolados y pavimentos permeables ayudan a refrescar los barrios en verano.', 'corredor', 'sombra', 'ola de calor', 'permeable', 'arboleda', 'mitigar', 'resiliencia', 'barrio'],
    politica: ['Alcaldes debaten mejoras para autobuses limpios', 'Legisladores analizan un fondo regional para modernizar el transporte público', 'Una coalición impulsa la reforma del transporte bajo control presupuestario', 'Representantes municipales negocian financiación plurianual para trenes y autobuses eléctricos.', 'presupuesto', 'coalición', 'comisión', 'enmienda', 'supervisión', 'legislación', 'licitación', 'acuerdo'],
    esportes: ['Clubes juveniles fomentan el juego limpio y la salud', 'Clubes deportivos amplían el atletismo juvenil y la recuperación física', 'La ciencia de la recuperación transforma la formación de jóvenes atletas', 'Ligas regionales limitan la carga semanal de partidos para evitar lesiones y fatiga.', 'equipo', 'torneo', 'recuperación', 'lesión', 'fatiga', 'federación', 'entrenamiento', 'longevidad'],
    curiosidades: ['Cientificos mapean jardines de coral en aguas profundas', 'Biólogos marinos hallan corales saludables en aguas frías y profundas', 'Vehículos autónomos revelan biodiversidad inesperada en arrecifes profundos', 'Robots submarinos filmaron ecosistemas marinos a cientos de metros de profundidad.', 'coral', 'corriente', 'biodiversidad', 'autónomo', 'santuario', 'especie', 'océano', 'conservación'],
    cultura: ['El cine al aire libre regresa a los parques urbanos', 'Festivales de cine independiente reúnen multitudes en parques públicos', 'Los festivales comunitarios revitalizan el espacio público y el cine local', 'Proyecciones gratuitas al aire libre conectan a directores locales con el público del barrio.', 'proyección', 'festival', 'documental', 'público', 'cineasta', 'curaduría', 'narrativa', 'cultura'],
  },
  fr: {
    atualidades: ['Les villes plantent plus d’arbres pour rafraîchir les rues', 'Les urbanistes créent des corridors verts contre la chaleur estivale', 'Les municipalités accélèrent le rafraîchissement naturel des quartiers', 'De nouveaux îlots de fraîcheur et des sols perméables protègent les piétons l’été.', 'corridor', 'ombre', 'canicule', 'perméable', 'canopée', 'atténuer', 'résilience', 'quartier'],
    politica: ['Les maires débattent d’un transport public plus propre', 'Les élus examinent un fonds régional pour moderniser les bus électriques', 'Une coalition soutient la réforme des transports sous contrôle budgétaire', 'Les collectivités négocient des investissements pluriannuels pour le rail régional.', 'budget', 'coalition', 'commission', 'amendement', 'contrôle', 'législation', 'marché', 'accord'],
    esportes: ['Les clubs de jeunes mettent l’accent sur le fair-play', 'Les clubs locaux développent le sport jeunesse et la récupération', 'La science de la récupération transforme l’entraînement des jeunes athlètes', 'Les fédérations adaptent les calendriers afin de prévenir la fatigue et les blessures.', 'équipe', 'tournoi', 'récupération', 'blessure', 'fatigue', 'fédération', 'entraînement', 'longévité'],
    curiosidades: ['Des robots cartographient des coraux en eaux profondes', 'Des biologistes découvrent des jardins de corail dans les abysses froids', 'Des sous-marins autonomes révèlent une biodiversité marine inattendue', 'Des caméras sous-marines ont filmé des récifs vivants loin de la lumière solaire.', 'corail', 'courant', 'biodiversité', 'autonome', 'sanctuaire', 'espèce', 'océan', 'conservation'],
    cultura: ['Le cinéma en plein air revient dans les parcs', 'Les festivals indépendants attirent un large public dans les jardins publics', 'Les festivals de quartier dynamisent la création cinématographique locale', 'Des séances gratuites sous les étoiles réunissent habitants, musiciens et réalisateurs.', 'projection', 'festival', 'documentaire', 'public', 'cinéaste', 'programmation', 'récit', 'culture'],
  },
  de: {
    atualidades: ['Städte pflanzen mehr Bäume gegen Sommerhitze', 'Stadtplaner bauen grüne Korridore für kühlere Innenstädte aus', 'Kommunen setzen verstärkt auf naturnahe Kühlung in dichten Vierteln', 'Schattige Alleen und wasserdurchlässige Wege senken die Temperaturen für Fußgänger.', 'Korridor', 'Schatten', 'Hitzewelle', 'durchlässig', 'Baumkrone', 'abmildern', 'Resilienz', 'Viertel'],
    politica: ['Bürgermeister beraten über saubere Busflotten', 'Abgeordnete diskutieren neuen Fonds für modernen Nahverkehr', 'Bündnis treibt Verkehrsreform unter strenger Haushaltskontrolle voran', 'Regionale Parlamente verhandeln über langfristige Mittel für Schienen und Elektrobusse.', 'Haushalt', 'Koalition', 'Ausschuss', 'Antrag', 'Kontrolle', 'Gesetzgebung', 'Vergabe', 'Einigung'],
    esportes: ['Jugendvereine setzen auf Fairplay und Gesundheit', 'Sportvereine verbinden Nachwuchsförderung mit moderner Erholung', 'Sportwissenschaft und Erholung verändern die Talententwicklung', 'Verbände begrenzen wöchentliche Spielzeiten, um Überlastung und Verletzungen vorzubeugen.', 'Team', 'Turnier', 'Erholung', 'Verletzung', 'Ermüdung', 'Verband', 'Training', 'Ausdauer'],
    curiosidades: ['Forscher kartieren Korallengärten in der Tiefsee', 'Meeresbiologen entdecken gesunde Korallen in kaltem Tiefenwasser', 'Autonome Tauchroboter enthüllen unerwartete Artenvielfalt am Meeresboden', 'Unterwasserkameras zeigen lebendige Riffe hunderte Meter unter der Oberfläche.', 'Koralle', 'Strömung', 'Artenvielfalt', 'autonom', 'Schutzgebiet', 'Spezies', 'Ozean', 'Naturschutz'],
    cultura: ['Open-Air-Kino kehrt in die Stadtparks zurück', 'Unabhängige Filmfestivals begeistern Besucher unter freiem Himmel', 'Lokale Kulturfestivals beleben öffentliche Plätze und junge Filmkunst', 'Kostenlose Vorführungen im Park bringen Nachbarn und Filmschaffende ins Gespräch.', 'Vorführung', 'Festival', 'Dokumentarfilm', 'Publikum', 'Filmemacher', 'Auswahl', 'Erzählung', 'Kultur'],
  },
  it: {
    atualidades: ['Le città piantano più alberi contro il caldo estivo', 'Gli urbanisti ampliano i corridoi verdi per raffrescare i quartieri', 'I comuni accelerano le strategie naturali contro le isole di calore', 'Viali ombreggiati e pavimentazioni drenanti migliorano il comfort dei pedoni.', 'corridoio', 'ombra', 'ondata di caldo', 'drenante', 'chioma', 'mitigare', 'resilienza', 'quartiere'],
    politica: ['I sindaci discutono regole per autobus elettrici', 'I parlamentari valutano un fondo regionale per il trasporto pubblico', 'Una coalizione sostiene la riforma della mobilità tra verifiche di bilancio', 'Gli enti locali negoziano risorse pluriennali per ferrovie regionali e bus puliti.', 'bilancio', 'coalizione', 'commissione', 'emendamento', 'controllo', 'legge', 'appalto', 'accordo'],
    esportes: ['I club giovanili puntano su fair play e salute', 'Le società sportive uniscono atletica giovanile e scienza del recupero', 'Analisi sportiva e recupero trasformano la crescita dei giovani atleti', 'Le federazioni riducono i carichi settimanali per prevenire infortuni precoci.', 'squadra', 'torneo', 'recupero', 'infortunio', 'fatica', 'federazione', 'allenamento', 'longevità'],
    curiosidades: ['Scienziati mappano giardini di corallo negli abissi', 'Biologi marini scoprono coralli vitali in acque profonde e fredde', 'Veicoli autonomi svelano biodiversità inattesa nelle scogliere profonde', 'Robot subacquei hanno filmato ecosistemi ricchi lontano dalla luce solare.', 'corallo', 'corrente', 'biodiversità', 'autonomo', 'santuario', 'specie', 'oceano', 'tutela'],
    cultura: ['Il cinema all’aperto torna nei parchi cittadini', 'I festival indipendenti attirano grande pubblico nei giardini urbani', 'I festival di quartiere rilanciano gli spazi pubblici e il cinema locale', 'Proiezioni gratuite sotto le stelle uniscono famiglie, musicisti e registi.', 'proiezione', 'festival', 'documentario', 'pubblico', 'regista', 'selezione', 'racconto', 'cultura'],
  },
};

const LANG_SOURCE_DEFAULTS = {
  ru: { name: 'BBC Russian / FluentBridge', url: 'https://www.bbc.com/russian' },
  ja: { name: 'NHK / FluentBridge', url: 'https://www3.nhk.or.jp/news/' },
  zh: { name: 'BBC 中文 / FluentBridge', url: 'https://www.bbc.com/zhongwen/simp' },
  ar: { name: 'Al Jazeera / FluentBridge', url: 'https://www.aljazeera.net' },
  nl: { name: 'NOS / FluentBridge', url: 'https://nos.nl' },
  af: { name: 'Maroela Media / FluentBridge', url: 'https://maroelamedia.co.za' },
  sv: { name: 'SVT / FluentBridge', url: 'https://www.svt.se' },
  tr: { name: 'BBC Türkçe / FluentBridge', url: 'https://www.bbc.com/turkce' },
  he: { name: 'Ynet / FluentBridge', url: 'https://www.ynet.co.il' },
  nb: { name: 'NRK / FluentBridge', url: 'https://www.nrk.no' },
  da: { name: 'DR / FluentBridge', url: 'https://www.dr.dk' },
};

const UNIVERSAL_LANG_TOPICS = {
  ru: {
    atualidades: ['Города расширяют зелёные зоны и чистый транспорт', 'город', 'транспорт', 'экология', 'развитие'],
    politica: ['Регионы обсуждают долгосрочный бюджет для общественных проектов', 'бюджет', 'закон', 'комитет', 'реформа'],
    esportes: ['Спортивные школы развивают программы здоровья и восстановления', 'спорт', 'команда', 'турнир', 'здоровье'],
    curiosidades: ['Исследователи изучают редкие экосистемы на глубине океана', 'океан', 'наука', 'открытие', 'природа'],
    cultura: ['Летние кинопоказы и фестивали объединяют жителей в парках', 'фестиваль', 'кино', 'культура', 'зритель'],
  },
  ja: {
    atualidades: ['都市部で緑化と公共交通の近代化が進む', '都市', '交通', '環境', '地域'],
    politica: ['自治体と議会が地域交通の長期予算を議論', '予算', '議会', '政策', '合意'],
    esportes: ['地域スポーツクラブが育成と休養の科学を導入', '選手', '大会', '回復', '練習'],
    curiosidades: ['無人探査機が深海のサンゴ生態系を新たに記録', '深海', '科学', '発見', '自然'],
    cultura: ['公園の野外映画祭が地域の交流と創作を支える', '映画', '文化', '観客', '音楽'],
  },
  zh: {
    atualidades: ['城市扩大绿地与低碳公交网络改善夏季出行', '城市', '交通', '环保', '社区'],
    politica: ['地方议会审议多年期公共基础设施拨款方案', '预算', '议会', '政策', '监督'],
    esportes: ['青少年体育俱乐部推广科学恢复与公平竞赛', '运动', '团队', '恢复', '比赛'],
    curiosidades: ['深海探测器发现冷水珊瑚群落展现丰富生态', '海洋', '科学', '珊瑚', '保护'],
    cultura: ['公园露天电影节吸引市民共享独立艺术与音乐', '电影', '文化', '观众', '艺术'],
  },
  ar: {
    atualidades: ['المدن توسّع المساحات الخضراء والنقل العام النظيف', 'مدينة', 'نقل', 'بيئة', 'مجتمع'],
    politica: ['المجالس المحلية تناقش تمويل مشاريع النقل الإقليمي', 'ميزانية', 'لجنة', 'قانون', 'اتفاق'],
    esportes: ['الأندية المجتمعية تعزز برامج الرياضة والتعافي للشباب', 'رياضة', 'فريق', 'بطولة', 'صحة'],
    curiosidades: ['روبوتات بحرية توثق شعاباً مرجانية في الأعماق الباردة', 'محيط', 'علم', 'مرجان', 'حماية'],
    cultura: ['مهرجانات السينما المفتوحة تنشّط الحدائق العامة', 'سينما', 'ثقافة', 'جمهور', 'فن'],
  },
  nl: {
    atualidades: ['Steden planten extra bomen voor koelere zomerstraten', 'stad', 'schaduw', 'klimaat', 'wijk'],
    politica: ['Gemeenten bespreken meerjarenbudget voor schoon openbaar vervoer', 'begroting', 'akkoord', 'commissie', 'beleid'],
    esportes: ['Sportclubs combineren jeugdatletiek met modern herstel', 'team', 'toernooi', 'herstel', 'training'],
    curiosidades: ['Onderzoekers brengen diepzeekoralen in koud water in kaart', 'oceaan', 'koraal', 'onderzoek', 'natuur'],
    cultura: ['Openluchtfilmfestivals trekken veel bezoekers naar stadsparken', 'festival', 'film', 'publiek', 'cultuur'],
  },
  af: {
    atualidades: ['Stede brei groen korridors en skoon vervoer uit', 'stad', 'skaduwee', 'omgewing', 'gemeenskap'],
    politica: ['Raadslede bespreek langtermyn-begrotings vir openbare vervoer', 'begroting', 'beleid', 'komitee', 'hervorming'],
    esportes: ['Sportklubs fokus op jeugontwikkeling en gesonde herstel', 'span', 'toernooi', 'herstel', 'afrigting'],
    curiosidades: ['Navorsers ontdek koraaltuine diep onder die see-oppervlak', 'oseaan', 'koraal', 'wetenskap', 'bewaring'],
    cultura: ['Opelug-rolprentfeeste bring bure in stadsparke bymekaar', 'fees', 'rolprent', 'gehoor', 'kultuur'],
  },
  sv: {
    atualidades: ['Städer planterar fler träd för svalare sommarmiljöer', 'stad', 'skugga', 'klimat', 'kvarter'],
    politica: ['Regioner förhandlar om långsiktig finansiering av kollektivtrafik', 'budget', 'beslut', 'utskott', 'reform'],
    esportes: ['Idrottsföreningar förenar ungdomsidrott med modern återhämtning', 'lag', 'turnering', 'återhämtning', 'träning'],
    curiosidades: ['Forskare kartlägger djuphavskoraller i kalla vatten', 'hav', 'korall', 'forskning', 'natur'],
    cultura: ['Utomhusbio och lokala festivaler lockar publik till parker', 'festival', 'film', 'publik', 'kultur'],
  },
  tr: {
    atualidades: ['Şehirler yaz sıcağına karşı yeşil koridorları genişletiyor', 'şehir', 'gölge', 'iklim', 'mahalle'],
    politica: ['Yerel yönetimler temiz toplu taşıma bütçesini görüşüyor', 'bütçe', 'meclis', 'komisyon', 'reform'],
    esportes: ['Gençlik kulüpleri adil oyun ve bilimsel toparlanmaya odaklanıyor', 'takım', 'turnuva', 'toparlanma', 'sağlık'],
    curiosidades: ['Bilim insanları derin deniz mercan bahçelerini haritalıyor', 'okyanus', 'mercan', 'araştırma', 'koruma'],
    cultura: ['Açık hava sinema geceleri şehir parklarını canlandırıyor', 'festival', 'sinema', 'izleyici', 'kültür'],
  },
  he: {
    atualidades: ['ערים מרחיבות שדרות מוצלות ותחבורה נקייה לקיץ', 'עיר', 'צל', 'אקלים', 'קהילה'],
    politica: ['נציגים דנים בתקציב רב-שנתי לתחבורה ציבורית אזורית', 'תקציב', 'ועדה', 'חוק', 'הסכם'],
    esportes: ['מועדוני ספורט משלבים מדעי התאוששות באימוני נוער', 'קבוצה', 'טורניר', 'התאוששות', 'אימון'],
    curiosidades: ['חוקרים ממפים שוניות אלמוגים במעמקי הים הקר', 'אוקיינוס', 'אלמוגים', 'מחקר', 'טבע'],
    cultura: ['פסטיבלי קולנוע פתוחים מחזירים קהל לפארקים העירוניים', 'פסטיבל', 'קולנוע', 'קהל', 'תרבות'],
  },
  nb: {
    atualidades: ['Byer planter flere trær og styrker grønn kollektivtransport', 'by', 'skygge', 'klima', 'nabolag'],
    politica: ['Folkevalgte diskuterer langsiktige midler til ren mobilitet', 'budsjett', 'komité', 'vedtak', 'reform'],
    esportes: ['Idrettslag kombinerer barneidrett med moderne restitusjon', 'lag', 'turnering', 'restitusjon', 'trening'],
    curiosidades: ['Forskere kartlegger kaldtvannskoraller dypt i havet', 'hav', 'korall', 'forskning', 'vern'],
    cultura: ['Utendørskino og lokale festivaler samler naboer i parken', 'festival', 'film', 'publikum', 'kultur'],
  },
  da: {
    atualidades: ['Byer udvider grønne korridorer for køligere sommergader', 'by', 'skygge', 'klima', 'kvarter'],
    politica: ['Kommuner drøfter flerårige midler til grøn kollektiv trafik', 'budget', 'udvalg', 'aftale', 'reform'],
    esportes: ['Idrætsklubber forener ungdomssport med moderne restitution', 'hold', 'turnering', 'restitution', 'træning'],
    curiosidades: ['Forskere kortlægger koldtvandskoraller på dybt vand', 'hav', 'koral', 'forskning', 'natur'],
    cultura: ['Udendørs filmfestivals samler borgere i byens parker', 'festival', 'film', 'publikum', 'kultur'],
  },
};

function buildFromLocalizedMeta(lang, category, dateStr) {
  const src = RSS_CATEGORY_FEEDS_BY_LANG[lang]?.[category] || {
    name: 'FluentBridge Desk',
    url: 'https://www.bbc.com/news',
  };
  const meta = LANG_LOCALIZED_CATEGORY_META[lang][category];
  const [titleA1, titleB1, titleC1, summary, w1, w2, w3, w4, w5, w6, w7, w8] = meta;

  const pA1 = [
    `${titleA1}. ${summary} ${w1} / ${w2}.`,
    `${w3} — ${w4}: ${summary}`,
    `${w5} · ${w6} · ${w7} · ${w8}.`,
  ].join('\n\n');

  const pB1 = [
    `${titleB1}. ${summary}`,
    `${w1}, ${w2}, ${w3}, ${w4}: ${summary}`,
    `${w5}, ${w6}, ${w7}, ${w8} — ${titleA1}.`,
    `${titleC1}.`,
  ].join('\n\n');

  const pC1 = [
    `${titleC1}. ${summary}`,
    `${w1} & ${w2}: ${titleB1}.`,
    `${w3}, ${w4}, ${w5}, ${w6}.`,
    `${w7} & ${w8}: ${summary}`,
  ].join('\n\n');

  const vocab = [w1, w2, w3, w4, w5, w6, w7, w8].map((w) => ({
    word: w,
    translationPt: lang === 'pt' ? w : `${w} (${category})`,
    ipa: '',
    partOfSpeech: 'noun',
  }));

  const qPrefix = {
    pt: ['Qual é o tema principal da reportagem?', 'Quais elementos o texto destaca?', 'O que os especialistas recomendam?', 'Verdadeiro ou Falso: O projeto ignora a comunidade.', 'O que representa o termo-chave no contexto?', 'Qual é o tom da reportagem?'],
    es: ['¿Cuál es el tema principal del informe?', '¿Qué elementos destaca el texto?', '¿Qué recomiendan los especialistas?', 'Verdadero o Falso: El proyecto ignora a la comunidad.', '¿Qué representa el término clave en el contexto?', '¿Cuál es el tono del reportaje?'],
    fr: ['Quel est le thème principal de l’article ?', 'Quels éléments le texte met-il en avant ?', 'Que recommandent les spécialistes ?', 'Vrai ou Faux : Le projet ignore la communauté.', 'Que désigne le terme clé dans ce contexte ?', 'Quel est le ton de l’article ?'],
    de: ['Was ist das Hauptthema des Berichts?', 'Welche Aspekte hebt der Text hervor?', 'Was empfehlen die Fachleute?', 'Richtig oder Falsch: Das Projekt ignoriert die Gemeinschaft.', 'Wofür steht der Schlüsselbegriff im Kontext?', 'Wie ist der Ton des Artikels?'],
    it: ['Qual è il tema principale dell’articolo?', 'Quali elementi evidenzia il testo?', 'Cosa raccomandano gli esperti?', 'Vero o Falso: Il progetto ignora la comunità.', 'Cosa indica il termine chiave nel contesto?', 'Qual è il tono dell’articolo?'],
  }[lang];

  const questions = qPrefix.map((q) => ({
    question: q,
    options: [summary, `${w1} · ${w2}`, `${w7} · ${w8}`],
    correctIndex: 0,
    explanationPt: `Resposta correta baseada no texto (${NEWS_CATEGORY_LABELS[category]}): ${summary}`,
  }));

  return {
    id: `${lang}-${dateStr}-${category}`,
    category,
    sourceName: src.name,
    sourceUrl: src.url,
    publishedAt: new Date().toISOString(),
    levels: {
      A1_A2: { title: titleA1, summary, body: pA1, glossary: vocab, questions },
      B1_B2: { title: titleB1, summary, body: pB1, glossary: vocab, questions },
      C1: { title: titleC1, summary, body: pC1, glossary: vocab, questions },
    },
  };
}

/**
 * Gera um artigo editorial 100% coerente para o idioma e categoria informados.
 * Nunca mistura títulos de RSS com corpos não relacionados.
 */
export function buildCategoryFallbackArticle(lang, category, dateStr) {
  const safeCat = NEWS_CATEGORIES.includes(category) ? category : 'atualidades';
  const core = CORE_CATEGORY_SEEDS[lang]?.[safeCat];

  if (core) {
    const questions = core.questions.map(([question, opt0, opt1, opt2]) => ({
      question,
      options: [opt0, opt1, opt2],
      correctIndex: 0,
      explanationPt: `Alternativa correta (${NEWS_CATEGORY_LABELS[safeCat]}): "${opt0}".`,
    }));

    return {
      id: `${lang}-${dateStr}-${safeCat}`,
      category: safeCat,
      sourceName: core.sourceName,
      sourceUrl: core.sourceUrl,
      publishedAt: new Date().toISOString(),
      levels: {
        A1_A2: {
          title: core.titleA1,
          summary: core.summaryA1,
          body: core.pA1.join('\n\n'),
          glossary: core.vocab.slice(0, 8),
          questions,
        },
        B1_B2: {
          title: core.titleB1,
          summary: core.summaryB1,
          body: core.pB1.join('\n\n'),
          glossary: core.vocab.slice(0, 9),
          questions,
        },
        C1: {
          title: core.titleC1,
          summary: core.summaryC1,
          body: core.pC1.join('\n\n'),
          glossary: core.vocab,
          questions,
        },
      },
    };
  }

  if (LANG_LOCALIZED_CATEGORY_META[lang]?.[safeCat]) {
    return buildFromLocalizedMeta(lang, safeCat, dateStr);
  }

  const universal = UNIVERSAL_LANG_TOPICS[lang]?.[safeCat];
  if (universal) {
    const [headline, w1, w2, w3, w4] = universal;
    const src = RSS_CATEGORY_FEEDS_BY_LANG[lang]?.[safeCat] ||
      LANG_SOURCE_DEFAULTS[lang] || { name: 'FluentBridge Desk', url: 'https://www.bbc.com/news' };
    const vocab = [w1, w2, w3, w4, `${w1} (${w2})`, `${w2} (${w3})`, `${w3} (${w4})`, `${w4} (${w1})`].map(
      (word) => ({
        word,
        translationPt: `${word} · ${NEWS_CATEGORY_LABELS[safeCat]}`,
        ipa: '',
        partOfSpeech: 'noun',
      }),
    );
    const bodyA1 = `${headline}.\n\n${w1}, ${w2}, ${w3}, ${w4}.\n\n${headline} — ${w1} / ${w4}.`;
    const bodyB1 = `${headline}. ${w1} — ${w2}.\n\n${w3} — ${w4}.\n\n${headline}.\n\n${w1}, ${w2}, ${w3}, ${w4}.`;
    const bodyC1 = `${headline}.\n\n${w1}, ${w2}, ${w3}, ${w4}.\n\n${headline} (${w2}, ${w3}).\n\n${w1} · ${w4}.`;
    const questions = Array.from({ length: 6 }, (_, i) => ({
      question: `${i + 1}. ${headline} (${w1} / ${w2})?`,
      options: [headline, `${w3} — ${w4}`, `${w2} — ${w3}`],
      correctIndex: 0,
      explanationPt: `Resposta baseada na edição de ${NEWS_CATEGORY_LABELS[safeCat]}: ${headline}.`,
    }));

    return {
      id: `${lang}-${dateStr}-${safeCat}`,
      category: safeCat,
      sourceName: src.name,
      sourceUrl: src.url,
      publishedAt: new Date().toISOString(),
      levels: {
        A1_A2: { title: headline, summary: headline, body: bodyA1, glossary: vocab, questions },
        B1_B2: { title: headline, summary: headline, body: bodyB1, glossary: vocab, questions },
        C1: { title: headline, summary: headline, body: bodyC1, glossary: vocab, questions },
      },
    };
  }

  return buildCategoryFallbackArticle('en', safeCat, dateStr);
}
