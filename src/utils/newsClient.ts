/**
 * @file src/utils/newsClient.ts
 * @description Cliente de notícias multinível (fetchDailyNewsForLanguage, fetchNewsArchiveDates) com suporte a 5 categorias temáticas, arquivo de 14 dias e fallback editorial estilo Breaking News English nos 17 idiomas.
 * @exports NewsCategoryKey, NEWS_CATEGORIES_META, NewsCefrLevelKey, NewsGlossaryItem, NewsQuizQuestion, NewsLevelVariant, NewsArticle, DailyNewsResponse, FALLBACK_BY_LANG, buildLocalFallback, fetchNewsArchiveDates, fetchDailyNewsForLanguage
 */
import { DEFAULT_BACKEND_API_URL } from '../config/appConfig';
import {
  buildExtraCategoryArticles,
  NEWS_CATEGORIES_META,
  type NewsCategoryKey,
} from '../data/newsCategorySeeds';
import type { LanguageCode } from '../types/learning';

export { NEWS_CATEGORIES_META, type NewsCategoryKey };

export type NewsCefrLevelKey = 'A1_A2' | 'B1_B2' | 'C1';

export interface NewsGlossaryItem {
  word: string;
  translationPt: string;
  ipa?: string;
  partOfSpeech?: string;
  exampleTarget?: string;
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
  category?: NewsCategoryKey;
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

interface RawSeedSpec {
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
  vocab: NewsGlossaryItem[];
  questions: Array<[string, string, string, string, string?]>;
}

const RAW_SEEDS: Record<LanguageCode, RawSeedSpec> = {
  en: {
    sourceName: 'BBC / FluentBridge Desk',
    sourceUrl: 'https://www.bbc.com/news',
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
      { word: 'canopy', translationPt: 'copa das árvores / cobertura verde', ipa: '/ˈkæn.ə.pi/', partOfSpeech: 'noun' },
      { word: 'mitigate', translationPt: 'mitigar / atenuar', ipa: '/ˈmɪt.ɪ.ɡeɪt/', partOfSpeech: 'verb' },
      { word: 'resilience', translationPt: 'resiliência', ipa: '/rɪˈzɪl.i.əns/', partOfSpeech: 'noun' },
      { word: 'underserved', translationPt: 'desassistido / carente', ipa: '/ˌʌn.dərˈsɜːrvd/', partOfSpeech: 'adjective' },
    ],
    questions: [
      ['What is the main purpose of planting native trees along busy city avenues?', 'To lower street temperatures and create cooler, safer spaces for pedestrians', 'To block public buses from entering residential neighborhoods during rush hour', 'To replace all local schools and hospitals with large commercial shopping centers', 'O objetivo central é reduzir a temperatura das ruas e criar espaços mais frescos para pedestres.'],
      ['According to the report, how did local shop owners react after streets became greener?', 'They noticed higher foot traffic as more people felt comfortable walking outside', 'They closed their businesses early because fewer customers visited the area', 'They asked the city to remove every bench and drinking fountain from sidewalks', 'Os comerciantes observaram maior fluxo de pedestres com as ruas mais frescas.'],
      ['What can be inferred about permeable paving stones used in these projects?', 'They help manage heavy rain by letting water soak naturally into the soil', 'They reflect sunlight directly into apartment windows during the afternoon', 'They prevent tree roots from receiving water during dry summer months', 'Pisos permeáveis absorvem a água da chuva e evitam sobrecarga nos bueiros.'],
      ['True, False, or Not Given: Every city in the world has already doubled its forestry budget.', 'False — only several metropolitan councils plan to double budgets over five years', 'True — all national governments passed a law requiring double budgets last month', 'Not Given — the article never mentions budgets, money, or metropolitan councils', 'Apenas alguns conselhos metropolitanos planejam dobrar o orçamento nos próximos cinco anos.'],
      ['In this article, what does the word "canopy" most closely refer to?', 'The upper layer of tree branches and leaves that provides shade over streets', 'A temporary plastic tent built for weekend street markets and concerts', 'An underground concrete tunnel designed to carry rainwater to the river', '"Canopy" refere-se à cobertura formada pelas copas das árvores que gera sombra.'],
      ['How would you describe the editorial tone of the article?', 'Analytical and constructive, highlighting both benefits and practical challenges', 'Sarcastic and dismissive toward urban planners and environmental engineers', 'Alarmist and fictional, describing events from a distant science-fiction future', 'O tom é analítico e construtivo, mostrando benefícios e desafios práticos.'],
    ],
  },
  es: {
    sourceName: 'El País / FluentBridge',
    sourceUrl: 'https://elpais.com',
    titleA1: 'Las bibliotecas abren nuevos clubes de lectura',
    titleB1: 'Las bibliotecas públicas amplían sus clubes de lectura digital',
    titleC1: 'La transformación digital revitaliza las redes de bibliotecas comunitarias',
    summaryA1: 'Muchas bibliotecas ofrecen audiolibros gratuitos y reuniones semanales para lectores de todas las edades.',
    summaryB1: 'Nuevos programas comunitarios conectan a lectores jóvenes y mayores mediante audiolibros gratuitos y encuentros semanales en los barrios.',
    summaryC1: 'Al combinar catálogos digitales de acceso abierto con mediación presencial, las bibliotecas públicas consolidan su papel como espacios de cohesión social.',
    pA1: [
      'Muchas bibliotecas de barrio están cambiando para recibir a más personas. Ahora no solo prestan libros de papel, sino también audiolibros y revistas digitales que se pueden escuchar desde el teléfono móvil.',
      'Cada semana, grupos de vecinos se reúnen en salas tranquilas para comentar una novela o un cuento corto. Participan estudiantes jóvenes, trabajadores y personas mayores que disfrutan conversando sobre sus historias favoritas.',
      'Los bibliotecarios explican que estos clubes ayudan a combatir la soledad y mejoran el hábito de lectura. Además, todas las actividades son gratuitas y abiertas para cualquier familia de la ciudad.',
    ],
    pB1: [
      'Nuevos programas comunitarios en distintas ciudades conectan a lectores de diferentes generaciones mediante audiolibros gratuitos y encuentros semanales. La iniciativa busca acercar la literatura a personas que tienen poco tiempo para leer en papel durante la jornada laboral.',
      'Quienes prefieren escuchar capítulos mientras viajan en transporte público pueden participar luego en debates presenciales o por videollamada. De este modo, las bibliotecas amplían su horario útil sin perder el contacto humano.',
      'Según datos recientes de las redes municipales, el préstamo de títulos digitales creció de forma notable durante el último año. Muchos usuarios que empezaron con un club virtual terminaron visitando las sedes físicas para asistir a talleres de escritura.',
      'Los responsables culturales destacan que el acceso libre a la lectura fortalece la vida de barrio y ofrece un refugio educativo para jóvenes y adultos.',
    ],
    pC1: [
      'Al combinar catálogos digitales de acceso abierto con mediación lectora presencial, las bibliotecas públicas consolidan su papel como infraestructuras esenciales de cohesión social. Lejos de quedar desplazadas por las plataformas comerciales, estas instituciones han redefinido su oferta para responder a hábitos culturales híbridos.',
      'El diseño de clubes de lectura intergeneracionales permite cruzar perspectivas diversas en torno a una misma obra, fomentando el pensamiento crítico y el diálogo cívico. La disponibilidad simultánea de audiolibros y textos en lectura fácil elimina barreras para personas con discapacidad visual o jornadas laborales extensas.',
      'No obstante, los gestores señalan retos presupuestarios vinculados a las licencias editoriales digitales, cuyo costo suele superar al de los ejemplares impresos. Negociar modelos de préstamo sostenibles resulta clave para garantizar la equidad territorial.',
      'Expertos en políticas culturales coinciden en que invertir en redes bibliotecarias modernas genera retornos duraderos en alfabetización mediática, inclusión comunitaria y bienestar ciudadano.',
    ],
    vocab: [
      { word: 'biblioteca', translationPt: 'biblioteca', ipa: '/bi.βljoˈte.ka/', partOfSpeech: 'noun' },
      { word: 'lectura', translationPt: 'leitura', ipa: '/lekˈtu.ɾa/', partOfSpeech: 'noun' },
      { word: 'audiolibro', translationPt: 'audiolivro', ipa: '/au.ðjoˈli.βɾo/', partOfSpeech: 'noun' },
      { word: 'comunitario', translationPt: 'comunitário', ipa: '/ko.mu.niˈta.ɾjo/', partOfSpeech: 'adjective' },
      { word: 'fomentar', translationPt: 'incentivar / fomentar', ipa: '/fo.menˈtaɾ/', partOfSpeech: 'verb' },
      { word: 'cohesión', translationPt: 'coesão', ipa: '/ko.eˈsjon/', partOfSpeech: 'noun' },
      { word: 'préstamo', translationPt: 'empréstimo', ipa: '/ˈpɾes.ta.mo/', partOfSpeech: 'noun' },
      { word: 'equidad', translationPt: 'equidade', ipa: '/e.kiˈðað/', partOfSpeech: 'noun' },
    ],
    questions: [
      ['¿Cuál es la idea principal de los nuevos programas en las bibliotecas?', 'Conectar a lectores de todas las edades mediante audiolibros y clubes de lectura', 'Vender teléfonos móviles modernos a los estudiantes de escuelas secundarias', 'Cerrar las salas de lectura tradicionales para construir oficinas privadas'],
      ['¿Cómo aprovechan muchas personas los audiolibros durante la semana?', 'Escuchan los capítulos mientras viajan en transporte público hacia el trabajo', 'Los imprimen en papel grueso para guardarlos en cajas de madera', 'Los utilizan únicamente durante las vacaciones escolares de verano'],
      ['¿Qué efecto positivo mencionan los bibliotecarios sobre estos encuentros?', 'Ayudan a combatir la soledad y fortalecen el hábito de lectura en el barrio', 'Aumentan el precio de las entradas para los conciertos de música clásica', 'Reducen el número de libros disponibles para las familias jóvenes'],
      ['Verdadero, Falso o No mencionado: Las licencias digitales siempre cuestan menos que los libros impresos.', 'Falso — su costo suele superar al de los ejemplares impresos tradicionales', 'Verdadero — las editoriales regalan todas las licencias digitales sin cargo', 'No mencionado — el texto nunca habla de licencias ni de presupuestos'],
      ['En el texto, ¿qué significa la palabra "préstamo"?', 'La entrega temporal de un libro o recurso digital para que el usuario lo disfrute', 'La compra definitiva de un edificio antiguo en el centro histórico', 'El examen obligatorio que deben aprobar los nuevos escritores locales'],
      ['¿Qué tono predomina en el análisis editorial sobre las bibliotecas?', 'Informativo y reflexivo, valorando la innovación sin ignorar los retos financieros', 'Pesimista y burlón hacia el uso de tecnologías digitales en la cultura', 'Comercial y publicitario para promocionar una tienda privada de libros'],
    ],
  },
  fr: {
    sourceName: 'RFI / FluentBridge',
    sourceUrl: 'https://www.rfi.fr',
    titleA1: 'Le train de nuit revient en Europe',
    titleB1: 'Le train de nuit retrouve sa place dans les voyages européens',
    titleC1: 'La relance des liaisons ferroviaires nocturnes redessine la mobilité européenne',
    summaryA1: 'De plus en plus de voyageurs prennent le train de nuit pour dormir pendant le trajet et arriver le matin.',
    summaryB1: 'Plusieurs capitales relancent des liaisons ferroviaires nocturnes pour offrir une alternative durable et pratique à l’avion.',
    summaryC1: 'Portée par la demande de décarbonation, la modernisation des voitures-lits relie désormais de grands pôles économiques sans escale aérienne.',
    pA1: [
      'De plus en plus de voyageurs choisissent le train de nuit pour traverser l’Europe. On monte dans le wagon le soir, on lit un livre et on dort dans une couchette confortable pendant que le train roule.',
      'Le matin, les passagers arrivent directement au centre-ville, près des cafés et des transports locaux. Ils n’ont pas besoin d’aller à un aéroport loin de la ville ni d’attendre longtemps pour les bagages.',
      'Les familles et les étudiants apprécient cette façon calme de voyager. En plus, le train produit beaucoup moins de pollution que l’avion sur les trajets entre pays voisins.',
    ],
    pB1: [
      'Plusieurs capitales européennes relancent des liaisons ferroviaires nocturnes afin d’offrir une alternative durable aux vols de courte durée. Des lignes reliant Paris, Vienne, Berlin et Bruxelles connaissent déjà une forte demande pendant toute l’année.',
      'Les opérateurs investissent dans des voitures-lits modernisées avec des compartiments silencieux, des prises électriques et des espaces pour les vélos. Voyager de nuit permet ainsi d’économiser une nuit d’hôtel tout en arrivant reposé le lendemain matin.',
      'Malgré cet enthousiasme, le secteur fait face à des défis techniques importants, car chaque pays utilise parfois des systèmes électriques et de signalisation différents aux frontières.',
      'Les associations de passagers espèrent une meilleure coordination européenne pour simplifier la réservation des billets et rendre les tarifs plus accessibles.',
    ],
    pC1: [
      'Portée par l’impératif de décarbonation des transports, la renaissance des liaisons ferroviaires nocturnes redessine progressivement la carte de la mobilité européenne. Longtemps délaissés au profit des compagnies aériennes à bas coût, les trains de nuit redeviennent un levier stratégique pour les déplacements transfrontaliers.',
      'La modernisation du matériel roulant joue un rôle déterminant dans cette reconquête commerciale. Les nouvelles rames proposent des cabines individuelles mieux insonorisées, répondant aux attentes des voyageurs d’affaires autant qu’à celles des touristes soucieux de leur empreinte carbone.',
      'Toutefois, la rentabilité économique demeure fragile en raison des péages d’infrastructure élevés et de la complexité réglementaire entre réseaux nationaux. L’interopérabilité technique reste un chantier prioritaire pour éviter les changements de locomotive aux frontières.',
      'Selon les analystes du secteur, le succès durable de ce modèle dépendra d’une coopération politique soutenue, incluant une fiscalité plus équilibrée entre le rail et le transport aérien.',
    ],
    vocab: [
      { word: 'ferroviaire', translationPt: 'ferroviário', ipa: '/fɛ.ʁɔ.vjɛʁ/', partOfSpeech: 'adjective' },
      { word: 'durable', translationPt: 'sustentável', ipa: '/dy.ʁabl/', partOfSpeech: 'adjective' },
      { word: 'liaison', translationPt: 'ligação / rota', ipa: '/ljɛ.zɔ̃/', partOfSpeech: 'noun' },
      { word: 'nocturne', translationPt: 'noturno', ipa: '/nɔk.tyʁn/', partOfSpeech: 'adjective' },
      { word: 'trajet', translationPt: 'trajeto', ipa: '/tʁa.ʒɛ/', partOfSpeech: 'noun' },
      { word: 'voiture-lit', translationPt: 'vagão-leito', ipa: '/vwa.tyʁ.li/', partOfSpeech: 'noun' },
      { word: 'décarbonation', translationPt: 'descarbonização', ipa: '/de.kaʁ.bɔ.na.sjɔ̃/', partOfSpeech: 'noun' },
      { word: 'frontière', translationPt: 'fronteira', ipa: '/fʁɔ̃.tjɛʁ/', partOfSpeech: 'noun' },
    ],
    questions: [
      ['Pourquoi plusieurs capitales relancent-elles les trains de nuit ?', 'Pour offrir une alternative écologique et pratique aux vols courts', 'Pour interdire complètement la circulation des autobus en centre-ville', 'Pour fermer les gares centrales pendant les mois d’hiver'],
      ['Quel avantage pratique les voyageurs apprécient-ils à l’arrivée le matin ?', 'Le train arrive directement au centre-ville sans long transfert d’aéroport', 'Chaque passager reçoit gratuitement une voiture électrique neuve', 'Les hôtels ferment leurs portes pour accueillir les trains rapides'],
      ['Quel obstacle technique complique encore les trajets entre pays ?', 'Les différences de signalisation et de systèmes électriques aux frontières', 'L’absence totale de rails entre les grandes villes d’Europe centrale', 'Le manque d’intérêt des étudiants et des familles pour le voyage'],
      ['Vrai, Faux ou Non mentionné : Les nouveaux trains proposent aussi des espaces pour les vélos.', 'Vrai — les voitures modernisées incluent des espaces dédiés aux vélos', 'Faux — les vélos sont strictement interdits dans tous les trains européens', 'Non mentionné — l’article ne parle jamais des équipements à bord'],
      ['Dans ce contexte, que signifie le mot "liaison" ?', 'Une connexion régulière de transport entre deux ou plusieurs villes', 'Une panne mécanique qui retarde le départ du train le soir', 'Un repas chaud servi uniquement aux conducteurs de locomotive'],
      ['Quel est le ton général de cet article ?', 'Équilibré et informatif, soulignant les progrès et les défis économiques', 'Ironique et négatif envers toutes les formes de transport public', 'Purement publicitaire pour vendre des billets d’avion à bas prix'],
    ],
  },
  de: {
    sourceName: 'DW / FluentBridge',
    sourceUrl: 'https://www.dw.com',
    titleA1: 'Firmen testen die Viertagewoche',
    titleB1: 'Mehr Unternehmen testen die Viertagewoche mit vollem Lohnausgleich',
    titleC1: 'Pilotprojekte zur Viertagewoche liefern neue Daten zur Arbeitsproduktivität',
    summaryA1: 'Viele Mitarbeiter arbeiten vier Tage pro Woche und haben mehr Zeit für Familie und Erholung.',
    summaryB1: 'Aktuelle Studien zeigen eine höhere Zufriedenheit und stabile Produktivität in Pilotprojekten verschiedener Branchen.',
    summaryC1: 'Während Gewerkschaften die bessere Vereinbarkeit von Beruf und Privatleben betonen, analysieren Ökonomen langfristige Effekte auf Innovation.',
    pA1: [
      'In vielen Städten testen Firmen jetzt eine neue Arbeitswoche mit nur vier Tagen. Die Mitarbeiter bekommen trotzdem das gleiche Gehalt wie vorher und arbeiten nicht länger am Abend.',
      'Durch den freien Tag haben viele Menschen mehr Zeit für ihre Familie, für Sport oder für Arzttermine. Am Montag kommen sie ausgeruht ins Büro und können sich besser konzentrieren.',
      'Einige Chefs sagen, dass die Teams schneller arbeiten und weniger Fehler machen. Viele junge Bewerber fragen heute schon im Vorstellungsgespräch nach flexiblen Arbeitszeiten.',
    ],
    pB1: [
      'Mehr Unternehmen in Deutschland und Europa testen derzeit die Viertagewoche bei vollem Lohnausgleich. Aktuelle Auswertungen zeigen eine deutlich höhere Zufriedenheit der Beschäftigten sowie eine weitgehend stabile Produktivität.',
      'Um das Arbeitspensum in kürzerer Zeit zu schaffen, reduzieren viele Betriebe unnötige Besprechungen und strukturieren digitale Abläufe neu. Dadurch sinkt oft auch die Zahl der Krankheitstage im Jahresverlauf.',
      'Allerdings funktioniert das Modell nicht in jeder Branche gleich gut. In Krankenhäusern, im Einzelhandel oder in der Logistik erfordert eine verkürzte Woche mehr Personal und neue Schichtpläne.',
      'Arbeitsmarktforscher beobachten die Pilotprojekte genau, da der demografische Wandel viele Betriebe zwingt, attraktive Bedingungen für Fachkräfte anzubieten.',
    ],
    pC1: [
      'Pilotprojekte zur Viertagewoche liefern zunehmend differenzierte empirische Daten zur Entwicklung der Arbeitsproduktivität. Während Kritiker ursprünglich vor Wettbewerbsnachteilen warnten, belegen aktuelle Feldstudien in Dienstleistungs- und Technologiebetrieben häufig konstante oder leicht steigende Leistungswerte.',
      'Der entscheidende Faktor liegt selten in bloßer Arbeitszeitverkürzung, sondern in konsequenter Prozessoptimierung. Betriebe, die asynchrone Kommunikation einführen und Routineaufgaben automatisieren, gewinnen produktive Fokuszeit zurück.',
      'Gleichzeitig weisen Ökonomen darauf hin, dass sektorale Grenzen berücksichtigt werden müssen. In personalintensiven Bereichen wie Pflege oder Gastronomie lassen sich Ausfallzeiten nicht allein durch Effizienzgewinne kompensieren.',
      'Für die Tarifpolitik eröffnet das Thema neue Verhandlungsspielräume: Statt starrer Einheitslösungen gewinnen branchenspezifische Arbeitszeitmodelle an Bedeutung.',
    ],
    vocab: [
      { word: 'Unternehmen', translationPt: 'empresa', ipa: '/ʊntɐˈneːmən/', partOfSpeech: 'noun' },
      { word: 'Zufriedenheit', translationPt: 'satisfação', ipa: '/t͡suˈfʁiːdn̩haɪ̯t/', partOfSpeech: 'noun' },
      { word: 'Produktivität', translationPt: 'produtividade', ipa: '/pʁodʊktiviˈtɛːt/', partOfSpeech: 'noun' },
      { word: 'Lohnausgleich', translationPt: 'manutenção salarial', ipa: '/ˈloːnʔaʊ̯sˌɡlaɪ̯ç/', partOfSpeech: 'noun' },
      { word: 'Pilotprojekt', translationPt: 'projeto-piloto', ipa: '/piˈloːtpʁoˌjɛkt/', partOfSpeech: 'noun' },
      { word: 'Fachkräfte', translationPt: 'mão de obra qualificada', ipa: '/ˈfaxˌkʁɛftə/', partOfSpeech: 'noun' },
      { word: 'Besprechung', translationPt: 'reunião', ipa: '/bəˈʃpʁɛçʊŋ/', partOfSpeech: 'noun' },
      { word: 'Effizienz', translationPt: 'eficiência', ipa: '/ɛfiˈt͡si̯ɛnt͡s/', partOfSpeech: 'noun' },
    ],
    questions: [
      ['Was zeigen aktuelle Studien über die Viertagewoche in Pilotbetrieben?', 'Höhere Zufriedenheit der Mitarbeiter und meist stabile Produktivität', 'Die sofortige Schließung aller Büros in großen Industriestädten', 'Einen starken Rückgang der Gehälter in sämtlichen Abteilungen'],
      ['Wie schaffen viele Teams ihre Aufgaben in vier statt fünf Tagen?', 'Sie streichen unnötige Besprechungen und verbessern digitale Abläufe', 'Sie arbeiten heimlich am Sonntag ohne Pause weiter', 'Sie verzichten vollständig auf Computer und E-Mails im Büro'],
      ['In welchen Branchen ist die Einführung laut Text besonders schwierig?', 'In Krankenhäusern, im Einzelhandel und in der Logistik', 'Ausschließlich in kleinen Buchhandlungen auf dem Land', 'Nur in Softwarefirmen ohne eigene Büroräume'],
      ['Richtig, Falsch oder Nicht angegeben: Alle Mitarbeiter müssen bei der Viertagewoche auf Geld verzichten.', 'Falsch — die beschriebenen Pilotprojekte laufen bei vollem Lohnausgleich', 'Richtig — alle Firmen kürzen die Löhne automatisch um zwanzig Prozent', 'Nicht angegeben — über Gehälter und Löhne wird im Artikel nichts gesagt'],
      ['Was bedeutet "Fachkräfte" in diesem Bericht?', 'Qualifizierte Mitarbeiterinnen und Mitarbeiter mit spezieller Ausbildung', 'Neue Maschinen für die schnelle Produktion von Papier', 'Staatliche Gesetze über Feiertage und Schulferien'],
      ['Wie ist der Ton des Artikels am besten zu beschreiben?', 'Sachlich und abwägend, mit Blick auf Chancen und Grenzen', 'Übertrieben begeistert ohne jede kritische Nachfrage', 'Feindselig gegenüber modernen Arbeitsmodellen'],
    ],
  },
  it: {
    sourceName: 'ANSA / FluentBridge',
    sourceUrl: 'https://www.ansa.it',
    titleA1: 'I musei aprono di sera per le famiglie',
    titleB1: 'I musei italiani aprono le porte di sera con visite guidate accessibili',
    titleC1: 'L’apertura serale dei poli museali amplia l’accesso al patrimonio culturale',
    summaryA1: 'Molti musei restano aperti fino a tardi per accogliere studenti e famiglie dopo il lavoro.',
    summaryB1: 'L’iniziativa culturale punta ad attrarre studenti e famiglie con tariffe ridotte e laboratori interattivi nelle ore serali.',
    summaryC1: 'Integrando percorsi tematici e mediazione digitale, le istituzioni culturali trasformano la fruizione notturna in un modello sostenibile.',
    pA1: [
      'Molti musei in diverse città restano aperti fino a tarda sera durante i fine settimana. Questa idea aiuta le famiglie e gli studenti che lavorano o studiano durante il giorno e non hanno tempo di visitare le mostre al mattino.',
      'I visitatori possono camminare nelle sale con calma, ascoltare brevi spiegazioni e partecipare a laboratori creativi. I biglietti costano meno dopo le diciannove e i bambini entrano spesso gratuitamente.',
      'I direttori dei musei sono molto soddisfatti dei risultati. Sempre più giovani scoprono l’arte locale e tornano volentieri con gli amici.',
    ],
    pB1: [
      'Sempre più musei italiani sperimentano aperture serali straordinarie accompagnate da visite guidate a prezzi accessibili. L’obiettivo principale è avvicinare il pubblico locale alle collezioni permanenti al di fuori dei classici orari turistici.',
      'Durante le serate culturali, storici dell’arte e volontari organizzano brevi incontri tematici davanti alle opere più significative. Inoltre, i musei collaborano con biblioteche e scuole di musica per offrire un programma variegato.',
      'Secondo i primi dati raccolti dalle amministrazioni comunali, l’affluenza di residenti tra i venti e i quarant’anni è cresciuta sensibilmente negli ultimi mesi.',
      'Gli organizzatori sottolineano che rendere la cultura più flessibile negli orari rafforza il legame tra patrimonio storico e vita quotidiana.',
    ],
    pC1: [
      'L’estensione degli orari serali nei principali poli museali rappresenta una strategia mirata per democratizzare l’accesso al patrimonio artistico. Superando la rigidità della fascia diurna, le istituzioni culturali intercettano fasce di pubblico tradizionalmente escluse dalla programmazione ordinaria.',
      'La qualità della fruizione beneficia di un’atmosfera meno congestionata e di formati di mediazione digitale integrati con il dialogo diretto. Percorsi interdisciplinari collegano le collezioni storiche ai temi contemporanei della sostenibilità e dell’identità urbana.',
      'Restano tuttavia nodi organizzativi legati ai costi del personale di sala e alla sicurezza notturna, che richiedono accordi stabili con gli enti locali.',
      'Gli osservatori culturali ritengono che il successo di tali iniziative dipenderà dalla continuità del finanziamento pubblico e dal radicamento territoriale.',
    ],
    vocab: [
      { word: 'museo', translationPt: 'museu', ipa: '/muˈzɛ.o/', partOfSpeech: 'noun' },
      { word: 'patrimonio', translationPt: 'patrimônio', ipa: '/pa.triˈmɔ.njo/', partOfSpeech: 'noun' },
      { word: 'accessibile', translationPt: 'acessível', ipa: '/at.tʃesˈsi.bi.le/', partOfSpeech: 'adjective' },
      { word: 'visita guidata', translationPt: 'visita guiada', ipa: '/ˈvi.zi.ta ɡwiˈda.ta/', partOfSpeech: 'noun' },
      { word: 'mostra', translationPt: 'exposição', ipa: '/ˈmo.stra/', partOfSpeech: 'noun' },
      { word: 'tariffa', translationPt: 'tarifa / ingresso', ipa: '/taˈrif.fa/', partOfSpeech: 'noun' },
      { word: 'laboratorio', translationPt: 'oficina / workshop', ipa: '/la.bo.raˈtɔ.rjo/', partOfSpeech: 'noun' },
      { word: 'affluenza', translationPt: 'público / afluência', ipa: '/af.fluˈɛn.tsa/', partOfSpeech: 'noun' },
    ],
    questions: [
      ['Qual è l’obiettivo principale dell’apertura serale dei musei?', 'Permettere a studenti e famiglie di visitare le mostre dopo il lavoro', 'Chiudere definitivamente tutte le sale durante i mesi estivi', 'Trasformare i musei storici in centri commerciali privati'],
      ['Cosa offrono spesso i musei durante queste serate culturali?', 'Visite guidate, tariffe ridotte e laboratori interattivi', 'Solo biglietti molto costosi riservati ai turisti stranieri', 'Corsi di guida automobilistica nel giardino del museo'],
      ['Chi ha mostrato un aumento di partecipazione secondo i dati comunali?', 'I residenti tra i venti e i quarant’anni', 'Esclusivamente i piloti di aerei internazionali', 'Solo i direttori delle banche centrali'],
      ['Vero, Falso o Non indicato: I musei collaborano anche con biblioteche e scuole di musica.', 'Vero — il testo cita collaborazioni con biblioteche e scuole di musica', 'Falso — la legge vieta qualsiasi collaborazione tra enti culturali', 'Non indicato — l’articolo non parla mai di altre istituzioni'],
      ['Nel testo, che cosa significa la parola "affluenza"?', 'Il numero di visitatori che partecipano a un evento o luogo', 'Un guasto tecnico alle luci delle sale espositive', 'Il prezzo minimo per stampare un catalogo d’arte'],
      ['Come si può definire il tono dell’articolo?', 'Informativo ed equilibrato, attento ai benefici e ai costi organizzativi', 'Sarcastico e contrario alla diffusione dell’arte tra i giovani', 'Allarmistico e privo di qualsiasi dato concreto'],
    ],
  },
  ru: {
    sourceName: 'BBC Russian / FluentBridge',
    sourceUrl: 'https://www.bbc.com/russian',
    titleA1: 'Учёные улучшают солнечные батареи',
    titleB1: 'Учёные разрабатывают новые методы хранения солнечной энергии',
    titleC1: 'Перспективные накопители энергии повышают надёжность северных электросетей',
    summaryA1: 'Инженеры создают новые батареи, которые лучше сохраняют солнечный свет даже в холодные дни.',
    summaryB1: 'Исследователи тестируют аккумуляторы повышенной ёмкости для северных регионов с коротким зимним днём.',
    summaryC1: 'Внедрение твердотельных модулей хранения снижает потери при передаче и ускоряет переход к устойчивой генерации.',
    pA1: [
      'Учёные и инженеры создают новые солнечные батареи для жилых домов и школ. Эти устройства собирают свет днём и сохраняют энергию в специальных аккумуляторах, чтобы свет работал и вечером.',
      'Раньше в холодных городах батареи быстро теряли заряд зимой. Теперь новые материалы помогают сохранять тепло и энергию намного дольше, даже когда на улице снег и мороз.',
      'Жители небольших посёлков рады такому развитию технологий. Электричество становится чище, тише и надёжнее для каждой семьи.',
    ],
    pB1: [
      'Исследователи тестируют аккумуляторы повышенной ёмкости, специально адаптированные для северных регионов с коротким зимним днём. Главная задача проектов — обеспечить стабильное электроснабжение без перебоев в пиковые часы.',
      'Новые накопители позволяют сохранять избыток энергии, полученной в солнечные или ветреные дни, и распределять её в течение нескольких суток. Благодаря этому снижается нагрузка на традиционные линии электропередачи.',
      'Местные власти уже установили пилотные станции рядом с больницами и школами, чтобы проверить работу оборудования при низких температурах.',
      'Эксперты отмечают, что удешевление систем хранения сделает чистую энергию доступной для отдалённых населённых пунктов.',
    ],
    pC1: [
      'Внедрение твердотельных накопителей энергии становится ключевым фактором повышения устойчивости региональных электросетей в высоких широтах. В условиях резких сезонных колебаний инсоляции способность аккумулировать энергию определяет экономическую целесообразность возобновляемой генерации.',
      'Полевые испытания демонстрируют снижение потерь при передаче и более быструю балансировку частоты в локальных микросетях. Интеграция интеллектуальных систем управления позволяет прогнозировать потребление с высокой точностью.',
      'Тем не менее масштабирование технологии требует переработки редкоземельных компонентов и создания единых стандартов безопасности.',
      'Аналитики энергетики подчёркивают, что долгосрочный успех зависит от согласованных инвестиций в научные исследования и модернизацию сетей.',
    ],
    vocab: [
      { word: 'энергия', translationPt: 'energia', ipa: '/ɪˈnɛrɡʲɪjə/', partOfSpeech: 'noun' },
      { word: 'учёные', translationPt: 'cientistas', ipa: '/ʊˈtɕɵnɨɪ/', partOfSpeech: 'noun' },
      { word: 'аккумулятор', translationPt: 'bateria / acumulador', ipa: '/ɐkʊmʊˈlʲatər/', partOfSpeech: 'noun' },
      { word: 'исследование', translationPt: 'pesquisa', ipa: '/ɪsˈslʲedəvənʲɪjə/', partOfSpeech: 'noun' },
      { word: 'надёжность', translationPt: 'confiabilidade', ipa: '/nɐˈdʲoʐnəsʲtʲ/', partOfSpeech: 'noun' },
      { word: 'сеть', translationPt: 'rede', ipa: '/sʲetʲ/', partOfSpeech: 'noun' },
      { word: 'устойчивый', translationPt: 'sustentável / estável', ipa: '/ʊˈstojtɕɪvɨj/', partOfSpeech: 'adjective' },
      { word: 'инвестиция', translationPt: 'investimento', ipa: '/ɪnvʲɪˈsʲtʲitsɨjə/', partOfSpeech: 'noun' },
    ],
    questions: [
      ['Что тестируют исследователи в данном сообщении?', 'Аккумуляторы повышенной ёмкости для хранения солнечной энергии', 'Новые скоростные поезда без рельсов для пустынь', 'Большие футбольные стадионы в южных столицах'],
      ['Для каких регионов особенно важны новые накопители?', 'Для северных регионов с коротким зимним днём и холодами', 'Только для тропических островов без зимнего сезона', 'Исключительно для подземных музеев искусства'],
      ['Где местные власти уже установили пилотные станции?', 'Рядом с больницами и школами для проверки работы зимой', 'На вершинах высоких гор вдали от людей', 'Внутри закрытых торговых центров'],
      ['Верно, Неверно или Не указано: Новые системы помогают снизить нагрузку на обычные линии электропередачи.', 'Верно — накопители распределяют энергию и снижают нагрузку на сети', 'Неверно — батареи полностью отключают все линии электропередачи', 'Не указано — в тексте нет слов о линиях электропередачи'],
      ['Что означает слово «надёжность» в контексте статьи?', 'Способность системы работать стабильно и без перебоев', 'Высокая цена электричества для маленьких семей', 'Быстрая поломка оборудования на морозе'],
      ['Каков общий тон этой редакционной статьи?', 'Аналитический и взвешенный, описывающий успехи и технические задачи', 'Шутливый и несерьёзный по отношению к науке', 'Панический, предсказывающий немедленный кризис'],
    ],
  },
  ja: {
    sourceName: 'NHK / FluentBridge',
    sourceUrl: 'https://www3.nhk.or.jp/news/',
    titleA1: '商店街でキャッシュレスが広がる',
    titleB1: '地域の商店街でキャッシュレス決済の導入が広がる',
    titleC1: '地域商業のデジタル化が観光消費と業務効率を押し上げる',
    summaryA1: 'たくさんのお店でカードやスマートフォンで支払えるようになり、買い物が便利になっています。',
    summaryB1: '外国人観光客や若い世代の利便性を高めるため、各地の商店街でデジタル決済の支援が進んでいます。',
    summaryC1: '決済データの活用により在庫管理の最適化が進み、中小店舗の収益力強化につながっています。',
    pA1: [
      '日本のいろいろな商店街で、現金を使わない支払いが広がっています。パン屋さんや八百屋さんでも、スマートフォンやカードでかんたんに払えるようになりました。',
      '買い物をする人は小銭をさがす時間がへり、レジの前で長く待たなくてすみます。外国から来た旅行者も、両替の心配が少なくなって喜んでいます。',
      'お店の人にとっても、お金の数えまちがいが減るという良い点があります。昔ながらの商店街が、みんなにとって使いやすい場所に変わっています。',
    ],
    pB1: [
      '外国人観光客や若い世代の利便性を高めるため、各地の商店街でキャッシュレス決済の導入支援が進んでいます。自治体や商工会が端末の設置費用を補助し、初めてデジタル決済を使う店主向けの相談会も開かれています。',
      '現金のみの営業から切り替えた店舗では、週末の客単価や来客数が増える傾向が見られます。特にスマートフォン決済は、ポイント還元と組み合わせて地域のイベントでも活用されています。',
      '一方で、決済手数料の負担や通信障害への備えを心配する声も残っています。そのため、複数の支払い方法に対応できる柔軟な仕組みづくりが求められています。',
      '関係者は、伝統的な対面販売の温かさを残しながら、便利な技術を取り入れることが商店街の活性化につながると話しています。',
    ],
    pC1: [
      '地域商業におけるキャッシュレス決済の普及は、単なる支払い手段の多様化にとどまらず、中小店舗の業務効率化と観光消費の拡大を同時に押し上げています。決済履歴のデジタル化により、時間帯別の売れ筋や顧客層を正確に把握できるようになりました。',
      'データに基づく在庫管理と仕入れの最適化は、食品ロスの削減や少人数での店舗運営にも寄与しています。さらに、多言語対応の決済画面は訪日客の購買意欲を高める効果を生んでいます。',
      'ただし、手数料体系の透明化や高齢の経営者に対する継続的な技術支援など、制度面での課題も指摘されています。',
      '専門家は、地域金融機関と自治体が連携して持続可能なデジタル基盤を整えることが、今後の地域経済の競争力を左右すると分析しています。',
    ],
    vocab: [
      { word: '商店街', translationPt: 'rua comercial / galeria', ipa: '/ɕoːteŋɡaɪ/', partOfSpeech: 'noun' },
      { word: '決済', translationPt: 'pagamento / liquidação', ipa: '/kessaɪ/', partOfSpeech: 'noun' },
      { word: '観光客', translationPt: 'turista', ipa: '/kaŋkoːkʲakɯ/', partOfSpeech: 'noun' },
      { word: '利便性', translationPt: 'conveniência', ipa: '/ɾibenseː/', partOfSpeech: 'noun' },
      { word: '補助', translationPt: 'subsídio / apoio', ipa: '/hodʑo/', partOfSpeech: 'noun' },
      { word: '手数料', translationPt: 'taxa de transação', ipa: '/tesɯːɾʲoː/', partOfSpeech: 'noun' },
      { word: '在庫管理', translationPt: 'controle de estoque', ipa: '/zaɪkokaɴɾi/', partOfSpeech: 'noun' },
      { word: '活性化', translationPt: 'revitalização', ipa: '/kasseːka/', partOfSpeech: 'noun' },
    ],
    questions: [
      ['この記事の主なテーマは何ですか。', '各地の商店街でキャッシュレス決済が広がっていること', 'すべての商店街が来月から完全に閉店すること', '手紙だけで商品を注文する新しいルール'],
      ['買い物客にとってどのようなメリットがありますか。', '小銭を探す時間が減り、旅行者も支払いやすくなる', 'お店の商品をすべて無料で持ち帰ることができる', '夜間に道路が通行止めになって歩きやすくなる'],
      ['自治体や商工会はどのように店舗を支援していますか。', '端末の設置費用の補助や店主向けの相談会を行っている', 'すべてのお店からスマートフォンを回収している', '現金だけを使うように法律で厳しく決めている'],
      ['正しい・誤り・本文にない：店主の間では手数料の負担を心配する声もあります。', '正しい — 手数料の負担や通信障害への備えを心配する声がある', '誤り — 手数料はどの国でも完全にゼロだと書かれている', '本文にない — お金や費用に関する記述は一切ない'],
      ['「活性化」とはこの記事でどのような意味ですか。', '地域や商店街がにぎわい、元気を取り戻すこと', '古い建物をすべて取り壊して駐車場にすること', 'お店の営業時間を一時間だけに短くすること'],
      ['記事全体のトーンはどのように感じられますか。', '利点と課題の両方を冷静に伝える客観的なトーン', '新しい技術すべてを強く批判する感情的なトーン', '冗談ばかりを集めた娯楽向けの軽いトーン'],
    ],
  },
  zh: {
    sourceName: 'BBC Chinese / FluentBridge',
    sourceUrl: 'https://www.bbc.com/zhongwen/simp',
    titleA1: '城市建设更多社区绿色公园',
    titleB1: '多座城市推动社区公园升级与步行友好改造',
    titleC1: '微更新战略重塑高密度社区公共空间与慢行网络',
    summaryA1: '许多城市正在修建新的社区小公园，让居民有更多散步和休息的安全空间。',
    summaryB1: '新的城市规划项目旨在通过改造街角绿地和慢行步道，为居民提供更安全舒适的户外环境。',
    summaryC1: '通过海绵设施与无障碍步道的协同设计，城市微更新正在提升高密度街区的生态韧性与邻里活力。',
    pA1: [
      '现在，很多城市都在家门口修建小公园。过去空闲的街角，如今种上了绿树和鲜花，还放上了干净的长椅。',
      '每天早上和傍晚，老人和孩子都会来这里散步、聊天或者做运动。宽阔的人行道让推婴儿车的家长走起来更加安全。',
      '居民们说，附近有了绿色空间以后，生活变得更安静也更健康了。大家周末也更愿意出门和邻居见面。',
    ],
    pB1: [
      '近年来，多座城市积极推动社区公园升级与步行友好改造，将闲置边角地转化为开放共享的绿色空间。规划团队优先考虑老年人与儿童的出行需求，增设防滑步道与遮阳凉亭。',
      '在交通繁忙的路段，市政部门通过拓宽人行道和设置减速带，让行人拥有更连贯的慢行体验。骑自行车通勤的市民也因此减少了安全隐患。',
      '不少社区还邀请居民参与植物选择与座椅布置，使公园真正贴合日常使用习惯。',
      '城市学者指出，这类规模不大但贴近生活的改造，往往比大型工程更快提升居民的幸福感。',
    ],
    pC1: [
      '在高密度建成区土地资源趋紧的背景下，“城市微更新”正成为提升人居环境的重要路径。多地规划部门通过整合零散绿地与慢行网络，着力缓解热岛效应并增强雨洪调蓄能力。',
      '与传统大拆大建不同，微更新强调低干预与精细化运营。透水铺装、雨水花园以及无障碍坡道被有机嵌入街区肌理，显著改善了微气候与出行可达性。',
      '然而，长期维护经费的落实与多部门协同管理仍是项目落地后的常见难点，需要建立社区共治机制。',
      '分析人士认为，兼顾生态效益与社会包容性的公共空间治理，将成为衡量现代城市宜居度的核心标尺。',
    ],
    vocab: [
      { word: '城市', translationPt: 'cidade', ipa: '/ʈʂʰə̌ŋʂɻ̩̂/', partOfSpeech: 'noun' },
      { word: '社区', translationPt: 'comunidade / bairro', ipa: '/ʂɤ̂tɕʰý/', partOfSpeech: 'noun' },
      { word: '规划', translationPt: 'planejamento', ipa: '/kwéi̯xwɑ̂/', partOfSpeech: 'noun' },
      { word: '空间', translationPt: 'espaço', ipa: '/kʰʊ́ŋtɕjɛ́n/', partOfSpeech: 'noun' },
      { word: '步道', translationPt: 'calçadão / trilha', ipa: '/pûtɑ̂o/', partOfSpeech: 'noun' },
      { word: '居民', translationPt: 'moradores', ipa: '/tɕýmǐn/', partOfSpeech: 'noun' },
      { word: '宜居', translationPt: 'habitável / agradável de viver', ipa: '/ǐtɕý/', partOfSpeech: 'adjective' },
      { word: '无障碍', translationPt: 'acessível / sem barreiras', ipa: '/ǔʈʂɑ̂ŋʔâi/', partOfSpeech: 'adjective' },
    ],
    questions: [
      ['这些城市改造项目的主要目的是什么？', '为居民提供更多绿色公园和安全的慢行步道', '把所有社区公园改造成大型地下停车场', '禁止行人在周末使用城市人行道'],
      ['市政部门采取了哪些措施保护行人安全？', '拓宽人行道、设置防滑步道和减速带', '取消所有的交通信号灯和斑马线', '要求居民只能乘坐汽车出门购物'],
      ['社区居民如何参与这些公园项目？', '受邀参与植物选择与座椅布置等设计讨论', '必须自己出钱购买整块土地的产权', '只能在夜间公园关闭后才能进入'],
      ['正确、错误或未提及：所有微更新项目都完全不需要后续维护经费。', '错误 — 文章指出长期维护经费的落实仍是常见难点', '正确 — 公园建成后可以永久自动维护', '未提及 — 文章从未讨论过经费或维护问题'],
      ['文中的“宜居”最接近哪种意思？', '环境舒适安全、适合人们长期居住和生活', '房屋价格非常昂贵且只适合短期旅游', '工厂数量很多且夜间噪音很大的工业区'],
      ['这篇文章的整体语气是什么？', '客观务实，既肯定改善效果也指出管理挑战', '充满讽刺，认为公园建设毫无实际意义', '纯属虚构，描写遥远未来的太空生活'],
    ],
  },
  ar: {
    sourceName: 'Al Jazeera / FluentBridge',
    sourceUrl: 'https://www.aljazeera.net',
    titleA1: 'مبادرات جديدة للتعليم المفتوح عبر الإنترنت',
    titleB1: 'مبادرات رقمية جديدة لدعم التعليم المفتوح في الجامعات',
    titleC1: 'توسيع منصات التعليم المفتوح يعزز إتاحة المعرفة العلمية باللغة العربية',
    summaryA1: 'تساعد المنصات الجديدة الطلاب على دراسة العلوم واللغات مجاناً من المنزل.',
    summaryB1: 'تهدف المنصات التعليمية الحديثة إلى توسيع الوصول إلى الدورات العلمية باللغة العربية للطلاب في مختلف المدن.',
    summaryC1: 'تجمع الجامعات بين المحاضرات المسجلة والمختبرات الافتراضية لبناء منظومة تعليمية مرنة ومستدامة.',
    pA1: [
      'أطلقت عدة جامعات منصات جديدة للتعليم المفتوح عبر الإنترنت. يمكن للطلاب الآن مشاهدة دروس واضحة في العلوم واللغات والبرمجة مجاناً ومن أي مكان.',
      'يستفيد الشباب في المدن الصغيرة والقرى البعيدة من هذه الدروس لأنها لا تتطلب السفر إلى العاصمة. كما تحتوي المنصة على تمارين قصيرة وملخصات سهلة للقراءة.',
      'يعبّر الأساتذة والطلبة عن سعادتهم بهذا المشروع لأنه يمنح الجميع فرصة عادلة للتعلم وتطوير المهارات.',
    ],
    pB1: [
      'تشهد الجامعات العربية توسعاً ملحوظاً في مبادرات التعليم المفتوح عبر منصات رقمية حديثة. وتسعى هذه البرامج إلى توفير مساقات جامعية عالية الجودة باللغة العربية في مجالات التقنية والطب والعلوم الإنسانية.',
      'لا تقتصر المنصات على مقاطع الفيديو المسجلة، بل توفر منتديات للنقاش المباشر بين الطلبة والأساتذة، إضافة إلى اختبارات تفاعلية تساعد المتعلم على متابعة تقدمه.',
      'ويرى خبراء التربية أن إتاحة المحتوى العلمي الموثوق مجاناً تقلل الفجوة المعرفية بين المناطق الحضرية والريفية.',
      'ومع تزايد الإقبال، تعمل الإدارات الجامعية على تحديث المناهج وتطوير تطبيقات تعمل حتى مع سرعات الإنترنت المحدودة.',
    ],
    pC1: [
      'يمثل التوسع في منصات التعليم المفتوح تحولاً استراتيجياً في سياسات التعليم العالي الرامية إلى تعميم المعرفة باللغة العربية. فمن خلال توظيف البنية التحتية السحابية والمصادر التعليمية المفتوحة، باتت المؤسسات الأكاديمية قادرة على استيعاب أعداد متنامية من المتعلمين مدى الحياة.',
      'وتبرز أهمية هذا التوجه في ربط المخرجات الأكاديمية بمتطلبات سوق العمل الرقمي، عبر مسارات تخصصية مرنة ومختبرات محاكاة افتراضية.',
      'في المقابل، يشير الباحثون إلى تحديات تتعلق بالاعتراف الرسمي بالشهادات المصغرة وضمان جودة التقييم عن بُعد.',
      'ويؤكد المختصون أن استدامة هذه المبادرات تتطلب شراكات فاعلة بين الجامعات والقطاع التقني لترسيخ ثقافة التعلم المستمر.',
    ],
    vocab: [
      { word: 'التعليم', translationPt: 'educação', ipa: '/at.taʕ.liːm/', partOfSpeech: 'noun' },
      { word: 'مبادرة', translationPt: 'iniciativa', ipa: '/mu.baː.da.ra/', partOfSpeech: 'noun' },
      { word: 'الجامعة', translationPt: 'universidade', ipa: '/al.dʒaː.mi.ʕa/', partOfSpeech: 'noun' },
      { word: 'منصة', translationPt: 'plataforma', ipa: '/mi.nasˤ.sˤa/', partOfSpeech: 'noun' },
      { word: 'معرفة', translationPt: 'conhecimento', ipa: '/maʕ.ri.fa/', partOfSpeech: 'noun' },
      { word: 'تفاعلي', translationPt: 'interativo', ipa: '/ta.faː.ʕu.liː/', partOfSpeech: 'adjective' },
      { word: 'فجوة', translationPt: 'lacuna / disparidade', ipa: '/fadʒ.wa/', partOfSpeech: 'noun' },
      { word: 'استدامة', translationPt: 'sustentabilidade', ipa: '/is.ti.daː.ma/', partOfSpeech: 'noun' },
    ],
    questions: [
      ['ما الهدف الرئيسي من إطلاق منصات التعليم المفتوح؟', 'توسيع الوصول إلى الدورات العلمية باللغة العربية مجاناً', 'إغلاق المكتبات الجامعية ومنع الطلاب من القراءة', 'بيع الأجهزة الإلكترونية بأسعار مرتفعة في الأسواق'],
      ['كيف تساعد هذه المنصات الطلاب في المناطق البعيدة؟', 'تمكّنهم من الدراسة عبر الإنترنت دون الحاجة إلى السفر', 'تجبرهم على الانتقال إلى عاصمة أخرى كل أسبوع', 'تقدم دروساً بالصوت فقط دون أي تمارين أو ملخصات'],
      ['ما الذي تضيفه المنصات الحديثة بجانب الفيديو المسجل؟', 'منتديات للنقاش المباشر واختبارات تفاعلية لمتابعة التقدم', 'رحلات بحرية طويلة خلال فصل الشتاء', 'مسابقات رياضية في الملاعب الكبيرة'],
      ['صحيح أم خطأ أم غير مذكور: تعمل المنصات فقط مع أسرع شبكات الإنترنت في العالم.', 'خطأ — يجري تطوير تطبيقات تعمل حتى مع سرعات الإنترنت المحدودة', 'صحيح — لا يمكن فتح أي درس دون أسرع شبكة ألياف ضوئية', 'غير مذكور — لا يتحدث النص عن الإنترنت أو التطبيقات'],
      ['ما المقصود بكلمة «منصة» في هذا التقرير؟', 'موقع أو نظام رقمي يقدم الدروس والخدمات التعليمية عبر الإنترنت', 'مبنى قديم مخصص لتخزين السفن الخشبية', 'جائزة مالية تُمنح للاعبي كرة القدم فقط'],
      ['كيف تصف نبرة المقال التحليلية؟', 'موضوعية وإيجابية، تبرز الفوائد التربوية مع ذكر التحديات', 'ساخرة ومتشائمة تجاه مستقبل التعليم الرقمي', 'خيالية تتحدث عن كواكب بعيدة في الفضاء'],
    ],
  },
  nl: {
    sourceName: 'NOS / FluentBridge',
    sourceUrl: 'https://nos.nl',
    titleA1: 'Fietspaden tussen steden worden veiliger',
    titleB1: 'Fietsostrades tussen steden krijgen extra verlichting en laadpunten',
    titleC1: 'Investeringen in regionale fietssnelwegen versnellen duurzame woon-werkmobiliteit',
    summaryA1: 'Steeds meer mensen pakken de elektrische fiets naar hun werk op brede, goed verlichte fietspaden.',
    summaryB1: 'Steeds meer forenzen kiezen voor de elektrische fiets voor dagelijkse ritten tussen naburige steden.',
    summaryC1: 'Gemeenten combineren bredere rijstroken, slimme verlichting en oplaadpunten om het autoverkeer structureel te verminderen.',
    pA1: [
      'In veel provincies bouwen gemeenten brede fietspaden tussen grote en kleine steden. Op deze routes rijden geen auto’s, zodat fietsers veilig en snel kunnen doorfietsen naar school of naar kantoor.',
      'Langs de paden komen nieuwe lantaarnpalen die automatisch feller branden als er iemand aankomt. Ook staan er speciale palen waar mensen hun elektrische fiets kunnen opladen tijdens een korte pauze.',
      'Veel inwoners vinden het prettig om ’s ochtends frisse lucht te krijgen. Zo blijven de wegen in het centrum rustiger en schoner.',
    ],
    pB1: [
      'Regionale fietsostrades krijgen de komende maanden extra verlichting, bredere bochten en overdekte rustplaatsen met laadpunten. Steeds meer forenzen kiezen namelijk voor de elektrische fiets voor afstanden tot twintig kilometer.',
      'Door minder verkeerslichten te plaatsen en fietsers voorrang te geven bij kruisingen wordt de reistijd voorspelbaarder dan in de ochtendspits met de auto. Veel werkgevers bieden bovendien een vergoeding per gereden kilometer.',
      'Verkeerskundigen wijzen er wel op dat het snelheidsverschil tussen gewone fietsen en snelle e-bikes om duidelijke belijning vraagt.',
      'Provinciale bestuurders verwachten dat de nieuwe routes niet alleen de files verkorten, maar ook de volksgezondheid merkbaar verbeteren.',
    ],
    pC1: [
      'De uitbreiding van hoogwaardige fietssnelwegen vormt een strategische pijler in het regionale mobiliteitsbeleid. Waar fietsverkeer lange tijd vooral als lokaal vervoer werd beschouwd, maken krachtige accu’s nu dagelijkse interstedelijke ritten aantrekkelijk.',
      'Verkeersmodellen tonen aan dat directe routes zonder frequente stops een aanzienlijk deel van de korte autoritten kunnen vervangen. Slimme sensoren passen de verlichting dynamisch aan, wat zowel de veiligheid vergroot als het energieverbruik beperkt.',
      'Tegelijkertijd vergt de opkomst van snellere tweewielers aangepaste infrastructuurstandaarden en betere voorlichting over rijgedrag.',
      'Beleidsmakers benadrukken dat duurzame gedragsverandering pas beklijft wanneer comfortabele fietspaden naadloos aansluiten op treinstations.',
    ],
    vocab: [
      { word: 'fiets', translationPt: 'bicicleta', ipa: '/fits/', partOfSpeech: 'noun' },
      { word: 'forens', translationPt: 'passageiro diário', ipa: '/foːˈrɛns/', partOfSpeech: 'noun' },
      { word: 'duurzaam', translationPt: 'sustentável', ipa: '/ˈdyːr.zaːm/', partOfSpeech: 'adjective' },
      { word: 'verlichting', translationPt: 'iluminação', ipa: '/vərˈlɪxtɪŋ/', partOfSpeech: 'noun' },
      { word: 'laadpunt', translationPt: 'ponto de recarga', ipa: '/ˈlaːt.pʏnt/', partOfSpeech: 'noun' },
      { word: 'kruising', translationPt: 'cruzamento', ipa: '/ˈkrœy̯.sɪŋ/', partOfSpeech: 'noun' },
      { word: 'ochtendspits', translationPt: 'horário de pico matinal', ipa: '/ˈɔx.tənt.spɪts/', partOfSpeech: 'noun' },
      { word: 'gezondheid', translationPt: 'saúde', ipa: '/ɣəˈzɔnt.ɦɛi̯t/', partOfSpeech: 'noun' },
    ],
    questions: [
      ['Waarom worden de fietsostrades tussen steden uitgebreid?', 'Om elektrisch fietsen naar het werk veiliger en sneller te maken', 'Om alle auto’s volledig uit het hele land te verbannen', 'Om nieuwe parkeerplaatsen voor grote vrachtwagens te bouwen'],
      ['Wat vinden forenzen langs de vernieuwde fietsroutes?', 'Slimme verlichting en laadpunten voor elektrische fietsen', 'Alleen maar hoge tolhuisjes voor voetgangers', 'Dure winkels waar men geen fietsen mag meenemen'],
      ['Welk voordeel bieden minder verkeerslichten op deze paden?', 'De reistijd wordt sneller en beter voorspelbaar dan in de file', 'Fietsers hoeven nooit meer op het stuur te letten', 'Auto’s mogen harder rijden op het fietspad'],
      ['Waar, Niet waar of Niet vermeld: Er zijn geen verschillen in snelheid tussen gewone fietsen en e-bikes.', 'Niet waar — verkeerskundigen wijzen juist op het snelheidsverschil', 'Waar — alle fietsen rijden precies even snel op de weg', 'Niet vermeld — de tekst noemt het woord snelheid helemaal niet'],
      ['Wat betekent het woord "forens" in dit artikel?', 'Iemand die regelmatig tussen woonplaats en werk heen en weer reist', 'Een speciaal soort lamp die langs snelwegen hangt', 'Een jaarlijkse wedstrijd voor professionele wielrenners'],
      ['Welke toon heeft dit nieuwsbericht?', 'Informatief en realistisch, met aandacht voor voordelen en veiligheid', 'Boos en afwijzend tegenover nieuwe fietspaden', 'Fictief en grappig over oude verhalen'],
    ],
  },
  af: {
    sourceName: 'SABC / FluentBridge',
    sourceUrl: 'https://www.sabcnews.com',
    titleA1: 'Skole brei digitale leesprogramme uit',
    titleB1: 'Plaaslike skole brei digitale geletterdheid en leesprogramme uit',
    titleC1: 'Tweetalige digitale hulpbronne versterk leesbegrip in gemeenskapskole',
    summaryA1: 'Onderwysers en ouers werk saam om meer boeke en digitale lesse aan leerders te gee.',
    summaryB1: 'Onderwysers en ouers werk saam om meer tweetalige hulpbronne en leesklubs aan leerders te bied.',
    summaryC1: 'Die kombinasie van klankboeke, interaktiewe woordeskat en ouerbetrokkenheid lewer meetbare vordering in leesvaardigheid.',
    pA1: [
      'Baie plaaslike skole begin nuwe leesprogramme vir jong leerders. Kinders lees kort stories op tablette en luister ook na duidelike klankopnames in die klaskamer.',
      'Onderwysers sê dat kinders vinniger nuwe woorde leer wanneer hulle die storie kan sien en hoor. Ouers kom soms na skool om saam met hul kinders te lees.',
      'Die gemeenskap is bly oor hierdie projekte omdat boeke in meer as een taal beskikbaar is.',
    ],
    pB1: [
      'Plaaslike skole brei hierdie kwartaal hul digitale geletterdheid en tweetalige leesprogramme uit. Onderwysers en ouers werk nou saam om leerders toegang te gee tot interaktiewe stories en aanlyn woordeboeke.',
      'Volgens skoolhoofde help oudiomateriaal veral leerders wat tuis ’n ander taal as die onderrigtaal praat. Deur teks met klank te verbind, bou kinders selfvertroue op voordat hulle hardop in die klas lees.',
      'Plaaslike biblioteke ondersteun die inisiatief deur gratis internettoegang en stil studietafels ná skoolure aan te bied.',
      'Opvoedkundiges beklemtoon dat vroeë leesgenot die grondslag lê vir sukses in alle ander skoolvakke.',
    ],
    pC1: [
      'Die uitbreiding van tweetalige digitale hulpbronne in gemeenskapskole toon hoe doelgerigte tegnologie leesbegrip kan versnel. Eerder as om gedrukte boeke te vervang, vul digitale platforms tradisionele onderrig aan met onmiddellike uitspraakhulp.',
      'Navorsers merk op dat ouerbetrokkenheid ’n deurslaggewende faktor bly: wanneer gesinne toegang kry tot eenvoudige leesgidse, neem daaglikse leestyd tuis beduidend toe.',
      'Nogtans bly ongelyke toegang tot toestelle en stabiele data ’n praktiese struikelblok in landelike gebiede.',
      'Beleidsontleders pleit vir volgehoue vennootskappe tussen provinsiale onderwysdepartemente en gemeenskapsorganisasies.',
    ],
    vocab: [
      { word: 'skool', translationPt: 'escola', ipa: '/skʊəl/', partOfSpeech: 'noun' },
      { word: 'onderwyser', translationPt: 'professor', ipa: '/ɔndərˈvəisər/', partOfSpeech: 'noun' },
      { word: 'geletterdheid', translationPt: 'alfabetização', ipa: '/χəˈlɛtərtɦəit/', partOfSpeech: 'noun' },
      { word: 'hulpbron', translationPt: 'recurso', ipa: '/ˈɦœlpbrɔn/', partOfSpeech: 'noun' },
      { word: 'leerder', translationPt: 'aluno / estudante', ipa: '/ˈleːrdər/', partOfSpeech: 'noun' },
      { word: 'tweetalig', translationPt: 'bilíngue', ipa: '/ˈtveːˌtɑːləχ/', partOfSpeech: 'adjective' },
      { word: 'selfvertroue', translationPt: 'autoconfiança', ipa: '/ˈsɛlf.fərˌtrʌu̯ə/', partOfSpeech: 'noun' },
      { word: 'gemeenskap', translationPt: 'comunidade', ipa: '/χəˈmeːnskap/', partOfSpeech: 'noun' },
    ],
    questions: [
      ['Wat brei plaaslike skole volgens die berig uit?', 'Digitale geletterdheid en tweetalige leesprogramme vir leerders', 'Nuwe sportstadions vir professionele rugbyspelers', 'Groot winkelsentrums langs hoofweë'],
      ['Hoe help oudiomateriaal kinders in die klaskamer?', 'Dit verbind geskrewe teks met klank en bou selfvertroue op', 'Dit vervang alle onderwysers met robotte', 'Dit voorkom dat kinders met hul ouers praat'],
      ['Wie help die skole ná skoolure?', 'Plaaslike biblioteke wat gratis internet en studietafels bied', 'Slegs buitelandse toeriste wat die stad besoek', 'Motorhandelaars wat ou motors verkoop'],
      ['Waar, Onwaar of Nie genoem nie: Die digitale programme vervang alle gedrukte boeke heeltemal.', 'Onwaar — digitale platforms vul tradisionele onderrig aan', 'Waar — gedrukte boeke word in alle skole verbied', 'Nie genoem nie — daar is geen woord oor boeke nie'],
      ['Wat beteken "hulpbron" in hierdie artikel?', 'Nuttige materiaal of hulpmiddel vir leer en onderrig', '’n Nuwe soort rekenaarspeletjie sonder teks', '’n Lang vakansie in die wintermaande'],
      ['Watter toon het hierdie nuusberig?', 'Opbouend en insiggewend oor opvoedkundige vooruitgang', 'Kwaad en negatief oor alle skole', 'Snaaks en onrealisties soos ’n sprokie'],
    ],
  },
  sv: {
    sourceName: 'SVT / FluentBridge',
    sourceUrl: 'https://www.svt.se',
    titleA1: 'Bibliotek ordnar språkcaféer varje vecka',
    titleB1: 'Bibliotek i hela landet satsar på språkcaféer för nyanlända',
    titleC1: 'Folkrörelser och bibliotek stärker språklig integration genom lokala mötesplatser',
    summaryA1: 'Frivilliga och deltagare träffas på biblioteket för att öva vardagssvenska över en fika.',
    summaryB1: 'Frivilliga och deltagare träffas varje vecka på bibliotek för att öva vardagssvenska i en avslappnad miljö.',
    summaryC1: 'Genom att kombinera informella samtal med lokal samhällsinformation blir språkcaféerna en bro till studier och arbetsliv.',
    pA1: [
      'På många bibliotek i Sverige träffas människor varje vecka för att prata svenska tillsammans. Man sitter vid runda bord med en kopp kaffe eller te och övar vanliga ord från vardagen.',
      'Frivilliga ledare hjälper deltagarna att ställa frågor och berätta om sina familjer eller arbeten. Ingen behöver vara rädd för att säga fel ord, eftersom stämningen är varm och vänlig.',
      'Många deltagare säger att de snabbt får nya vänner i staden. Efter några månader vågar de prata svenska i affären och på bussen.',
    ],
    pB1: [
      'Bibliotek i hela landet satsar nu ännu mer på öppna språkcaféer för nyanlända och internationella studenter. Varje vecka samlas hundratals deltagare för att öva vardagssvenska tillsammans med frivilliga samtalsledare.',
      'Till skillnad från traditionella lektioner följer träffarna ingen lärobok. I stället diskuterar grupperna aktuella nyheter, lokala traditioner och praktiska frågor om skola eller bostad.',
      'Bibliotekarier märker att besökarna också upptäcker lättlästa böcker och digitala ljudböcker som stöd mellan träffarna.',
      'Kommunala samordnare framhåller att dessa lågtröskelaktiviteter minskar isolering och skapar värdefulla nätverk i lokalsamhället.',
    ],
    pC1: [
      'Samarbetet mellan folkbibliotek och ideella föreningar har etablerat språkcaféer som en central arena för språklig och social integration. Medan formell undervisning lägger den grammatiska grunden, erbjuder de informella samtalen nödvändig muntlig träning i autentiska sammanhang.',
      'Erfarenheter från flera län visar att kontinuitet och lokalt engagemang är avgörande för att nå personer som annars sällan deltar i föreningslivet.',
      'Samtidigt betonar forskare att frivilliga insatser inte kan ersätta professionell svenskundervisning, utan fungerar bäst som ett kompletterande stöd.',
      'Långsiktigt bidrar dessa öppna mötesplatser till starkare tillit och snabbare etablering på den lokala arbetsmarknaden.',
    ],
    vocab: [
      { word: 'språkcafé', translationPt: 'café de idiomas', ipa: '/ˈsprɔːk.kaˌfeː/', partOfSpeech: 'noun' },
      { word: 'deltagare', translationPt: 'participante', ipa: '/ˈdeːlˌtɑːɡarɛ/', partOfSpeech: 'noun' },
      { word: 'vardag', translationPt: 'dia a dia / cotidiano', ipa: '/ˈvɑːrˌdɑːɡ/', partOfSpeech: 'noun' },
      { word: 'frivillig', translationPt: 'voluntário', ipa: '/ˈfriːˌvɪlɪɡ/', partOfSpeech: 'adjective' },
      { word: 'bibliotek', translationPt: 'biblioteca', ipa: '/bɪblɪʊˈteːk/', partOfSpeech: 'noun' },
      { word: 'samtal', translationPt: 'conversa', ipa: '/ˈsamˌtɑːl/', partOfSpeech: 'noun' },
      { word: 'nätverk', translationPt: 'rede de contatos', ipa: '/ˈnɛːtˌværk/', partOfSpeech: 'noun' },
      { word: 'tillit', translationPt: 'confiança', ipa: '/ˈtɪlˌliːt/', partOfSpeech: 'noun' },
    ],
    questions: [
      ['Vad gör deltagarna på bibliotekens språkcaféer?', 'De övar vardagssvenska genom avslappnade samtal över en fika', 'De skriver svåra juridiska prov utan att prata med någon', 'De säljer begagnade möbler på stadens torg'],
      ['Hur skiljer sig språkcaféerna från vanliga lektioner?', 'De följer ingen lärobok utan fokuserar på samtal om vardagen', 'Endast universitetsprofessorer får tala under träffarna', 'Man får bara använda skriftliga lappar och inga ord'],
      ['Vilka hjälper till att leda samtalen vid borden?', 'Frivilliga samtalsledare tillsammans med bibliotekets personal', 'Busschaufförer som arbetar på natten', 'Utländska turister som stannar en dag'],
      ['Sant, Falskt eller Framgår ej: Språkcaféer ersätter helt all professionell svenskundervisning.', 'Falskt — forskare betonar att de fungerar som ett kompletterande stöd', 'Sant — alla språkskolor i landet har stängt för gott', 'Framgår ej — artikeln nämner aldrig undervisning'],
      ['Vad betyder ordet "frivillig" i den här texten?', 'En person som hjälper till av egen vilja utan lön', 'En dyr biljett till en konsert', 'En obligatorisk läxa varje söndag'],
      ['Hur kan man beskriva artikelns ton?', 'Varm, informativ och nyanserad kring integrationens möjligheter', 'Kritisk och avvisande mot alla nya mötesplatser', 'Överdriven och oseriös'],
    ],
  },
  tr: {
    sourceName: 'BBC Türkçe / FluentBridge',
    sourceUrl: 'https://www.bbc.com/turkce',
    titleA1: 'Şehirlerde toplu taşıma yenileniyor',
    titleB1: 'Büyük şehirlerde toplu taşıma hatları elektrikli araçlarla yenileniyor',
    titleC1: 'Sürdürülebilir kentsel ulaşım yatırımları elektrikli filoları yaygınlaştırıyor',
    summaryA1: 'Yeni elektrikli otobüsler ve bisiklet yolları şehirde ulaşımı daha sessiz ve hızlı yapıyor.',
    summaryB1: 'Yeni elektrikli otobüsler ve güvenli bisiklet yolları şehir içi ulaşımı hızlandırmayı ve havayı temizlemeyi hedefliyor.',
    summaryC1: 'Belediyeler akıllı trafik yönetimi ile sıfır emisyonlu filoları birleştirerek kent içi hareketliliği dönüştürüyor.',
    pA1: [
      'Büyük şehirlerde belediyeler yeni elektrikli otobüsler almaya başladı. Bu otobüsler çok sessiz çalışıyor ve havayı kirletmiyor. Yolcular duraklarda daha kısa süre bekliyor.',
      'Ayrıca ana caddelerin kenarına güvenli bisiklet yolları yapılıyor. Öğrenciler ve çalışanlar artık okula ya da işe bisikletle rahatça gidebiliyor.',
      'İnsanlar daha temiz bir şehirde yaşamaktan mutlu. Trafik yoğunluğu azaldıkça sabah yolculukları daha kolay hale geliyor.',
    ],
    pB1: [
      'Büyük şehirlerde toplu taşıma hatları yeni nesil elektrikli otobüslerle yenileniyor. Yerel yönetimler, özellikle yoğun saatlerde yaşanan gecikmeleri azaltmak için otobüslere özel şeritler ayırıyor.',
      'Yolcu bilgilendirme ekranları ve mobil uygulamalar sayesinde vatandaşlar araçların geliş saatini anlık olarak takip edebiliyor. Bisiklet yollarının metro istasyonlarına bağlanması ise aktarma kolaylığı sağlıyor.',
      'Ulaşım uzmanları, toplu taşımanın cazip hale gelmesi için bilet fiyatlarının erişilebilir kalması gerektiğini vurguluyor.',
      'Yeni yatırımların önümüzdeki yıllarda karbon salımını düşürmesi ve şehir merkezlerindeki gürültüyü azaltması bekleniyor.',
    ],
    pC1: [
      'Sürdürülebilir kentsel ulaşım politikaları, büyük metropollerde elektrikli toplu taşıma filolarının hızla yaygınlaşmasını beraberinde getiriyor. Fosil yakıtlı araçların aşamalı olarak devre dışı bırakılması, hem hava kalitesini iyileştiriyor hem de uzun vadeli bakım giderlerini düşürüyor.',
      'Akıllı sinyalizasyon sistemleri, toplu taşıma araçlarına kavşaklarda öncelik tanıyarak yolculuk sürelerini öngörülebilir kılıyor. Entegre biletleme modelleri ise farklı ulaşım türleri arasındaki geçişi hızlandırıyor.',
      'Bununla birlikte şarj altyapısının güçlendirilmesi ve elektrik şebekesindeki ek yükün dengelenmesi önemli mühendislik planlaması gerektiriyor.',
      'Kent plancıları, çevreci ulaşım dönüşümünün ancak kapsayıcı erişim ve düzenli finansmanla kalıcı başarıya ulaşacağını belirtiyor.',
    ],
    vocab: [
      { word: 'toplu taşıma', translationPt: 'transporte público', ipa: '/topˈlu taʃɯˈma/', partOfSpeech: 'noun' },
      { word: 'ulaşım', translationPt: 'transporte / mobilidade', ipa: '/uɫaˈʃɯm/', partOfSpeech: 'noun' },
      { word: 'şehir', translationPt: 'cidade', ipa: '/ʃeˈhiɾ/', partOfSpeech: 'noun' },
      { word: 'hedeflemek', translationPt: 'ter como objetivo', ipa: '/hedefleˈmec/', partOfSpeech: 'verb' },
      { word: 'sessiz', translationPt: 'silencioso', ipa: '/sesˈsiz/', partOfSpeech: 'adjective' },
      { word: 'şerit', translationPt: 'faixa (de trânsito)', ipa: '/ʃeˈɾit/', partOfSpeech: 'noun' },
      { word: 'aktarma', translationPt: 'baldeação / conexão', ipa: '/aktaɾˈma/', partOfSpeech: 'noun' },
      { word: 'sürdürülebilir', translationPt: 'sustentável', ipa: '/syɾdyɾylebiˈliɾ/', partOfSpeech: 'adjective' },
    ],
    questions: [
      ['Haberin ana konusu nedir?', 'Büyük şehirlerde toplu taşıma hatlarının elektrikli araçlarla yenilenmesi', 'Tüm şehir merkezlerinde bisiklet kullanımının yasaklanması', 'Yolcuların otobüs duraklarında uzun saatler beklemesi'],
      ['Elektrikli otobüslerin günlük yaşama katkısı nedir?', 'Daha sessiz çalışırlar ve şehir havasını kirletmezler', 'Sadece gece yarısından sonra tek bir caddede giderler', 'Eski dizel araçlardan daha fazla gürültü çıkarırlar'],
      ['Bisiklet yollarının metro istasyonlarına bağlanması ne sağlar?', 'Yolcular için ulaşım türleri arasında aktarma kolaylığı sağlar', 'Metro seferlerinin tamamen durmasına yol açar', 'Araçların hız sınırını iki katına çıkarır'],
      ['Doğru, Yanlış veya Belirtilmemiş: Uzmanlara göre bilet fiyatları çok yüksek tutulmalıdır.', 'Yanlış — uzmanlar bilet fiyatlarının erişilebilir kalması gerektiğini vurguluyor', 'Doğru — bilet fiyatları her ay iki katına çıkarılmalıdır', 'Belirtilmemiş — yazıda bilet veya fiyatlardan söz edilmiyor'],
      ['Metindeki "aktarma" sözcüğü ne anlama gelmektedir?', 'Bir ulaşım aracından inip diğerine geçme işlemi', 'Yol kenarına yeni ağaçlar dikme çalışması', 'Eski binaların dış cephesini boyama işi'],
      ['Makalenin genel üslubu nasıldır?', 'Bilgilendirici ve dengeli; hem faydaları hem planlama ihtiyaçlarını ele alıyor', 'Alaycı ve toplu taşımaya tamamen karşı', 'Bilim kurgu tarzında hayali bir hikaye'],
    ],
  },
  he: {
    sourceName: 'Ynet / FluentBridge',
    sourceUrl: 'https://www.ynet.co.il',
    titleA1: 'מרכזי חדשנות חדשים לצעירים בערים',
    titleB1: 'יוזמה חדשה מקדמת מרכזי חדשנות ולמידה לצעירים בערים שונות',
    titleC1: 'מרכזי חדשנות עירוניים מחזקים כישורים טכנולוגיים ושוויון הזדמנויות',
    summaryA1: 'המרכזים החדשים מציעים סדנאות טכנולוגיה, תכנות ולמידת שפות בחינם.',
    summaryB1: 'המרכזים מציעים סדנאות טכנולוגיה, יזמות ולמידת שפות ללא עלות עבור צעירים ותלמידים.',
    summaryC1: 'שיתוף פעולה בין רשויות מקומיות לאקדמיה יוצר מרחבי למידה מעשיים המצמצמים פערים אזוריים.',
    pA1: [
      'בערים רבות נפתחים השנה מרכזי חדשנות חדשים לצעירים ולסטודנטים. במקום יש מחשבים מהירים, שולחנות עבודה משותפים וחדרים שקטים ללמידה.',
      'בכל שבוע מתקיימות סדנאות קצרות על תכנות, עיצוב דיגיטלי ולימוד שפות זרות. כל הפעילויות פתוחות ללא תשלום כדי שכולם יוכלו להצטרף.',
      'צעירים מספרים שהם שמחים להכיר חברים חדשים וללמוד מקצועות מעניינים קרוב לבית.',
    ],
    pB1: [
      'יוזמה חדשה מקדמת הקמת מרכזי חדשנות לצעירים בערים שונות ברחבי הארץ. המרכזים מציעים סדנאות טכנולוגיה, ליווי ליזמות חברתית וקורסים ללימוד שפות ללא עלות.',
      'מדריכים מנוסים מעולם ההייטק מתנדבים ללוות קבוצות קטנות בפרויקטים מעשיים, כמו בניית אתרים ואפליקציות קהילתיות. כך המשתתפים צוברים ניסיון אמיתי כבר בגיל צעיר.',
      'ראשי ערים מדגישים כי המרכזים חשובים במיוחד באזורים מרוחקים ממרכז הארץ, שבהם יש פחות גישה לקורסים פרטיים.',
      'בעקבות הביקוש הגבוה, מתוכננות שעות פתיחה מורחבות גם בשעות הערב ובסופי השבוע.',
    ],
    pC1: [
      'הקמת מרכזי חדשנות עירוניים משקפת תפיסה עדכנית של פיתוח הון אנושי ברמה המקומית. במקום לרכז הכשרות טכנולוגיות בערים הגדולות בלבד, רשויות מקומיות משקיעות בתשתיות למידה נגישות בתוך השכונות.',
      'השילוב בין הדרכה מעשית, מנטורינג מקצועי ותרגול שפות בינלאומיות מעניק לצעירים יתרון ממשי בכניסה לשוק העבודה המודרני.',
      'עם זאת, מנהלי התוכניות מציינים כי שמירה על ציוד עדכני וגיוס מנטורים קבועים מחייבים תקצוב רב-שנתי יציב.',
      'חוקרי מדיניות ציבורית סבורים כי מודל זה עשוי לצמצם פערים כלכליים ולחזק את החוסן הקהילתי לאורך זמן.',
    ],
    vocab: [
      { word: 'חדשנות', translationPt: 'inovação', ipa: '/χadʃaˈnut/', partOfSpeech: 'noun' },
      { word: 'יוזמה', translationPt: 'iniciativa', ipa: '/jozˈma/', partOfSpeech: 'noun' },
      { word: 'סדנה', translationPt: 'oficina / workshop', ipa: '/sadˈna/', partOfSpeech: 'noun' },
      { word: 'טכנולוגיה', translationPt: 'tecnologia', ipa: '/teχnoˈloɡja/', partOfSpeech: 'noun' },
      { word: 'יזמות', translationPt: 'empreendedorismo', ipa: '/jazaˈmut/', partOfSpeech: 'noun' },
      { word: 'ניסיון', translationPt: 'experiência', ipa: '/nisaˈjon/', partOfSpeech: 'noun' },
      { word: 'נגיש', translationPt: 'acessível', ipa: '/naˈɡiʃ/', partOfSpeech: 'adjective' },
      { word: 'קהילה', translationPt: 'comunidade', ipa: '/kehiˈla/', partOfSpeech: 'noun' },
    ],
    questions: [
      ['מה מציעים מרכזי החדשנות החדשים לצעירים?', 'סדנאות טכנולוגיה, יזמות ולמידת שפות ללא עלות', 'מכירת מכוניות ישנות בשעות הלילה בלבד', 'איסור על שימוש במחשבים ובאינטרנט'],
      ['כיצד מסייעים מתנדבים מעולם ההייטק למשתתפים?', 'הם מלווים קבוצות קטנות בפרויקטים מעשיים כמו בניית אתרים', 'הם סוגרים את המרכזים בכל חודשי הקיץ', 'הם דורשים תשלום גבוה מכל תלמיד חדש'],
      ['מדוע ראשי ערים רואים חשיבות מיוחדת במרכזים באזורים מרוחקים?', 'כי יש בהם פחות גישה לקורסים פרטיים ולהכשרות', 'כי אין בהם כלל בתי ספר יסודיים', 'כי תושבים שם אינם מעוניינים בטכנולוגיה'],
      ['נכון, לא נכון או לא נאמר: כל הסדנאות עולות כסף רב למשתתפים.', 'לא נכון — הפעילויות מוצעות ללא עלות כדי שכולם יצטרפו', 'נכון — רק משפחות עשירות יכולות להירשם', 'לא נאמר — הכתבה לא מזכירה מחירים או עלויות'],
      ['מה פירוש המילה "סדנה" בהקשר של הכתבה?', 'מפגש לימודי מעשי בקבוצה קטנה', 'חנות גדולה למכירת רהיטי עץ', 'מסלול ריצה בפארק העירוני'],
      ['מהו הטון המרכזי של הכתבה?', 'אינפורמטיבי ומאוזן, המציג הזדמנויות ואתגרי תקצוב', 'לגלגני ושלילי כלפי צעירים וסטודנטים', 'בדיוני לחלוטין ללא קשר למציאות'],
    ],
  },
  nb: {
    sourceName: 'NRK / FluentBridge',
    sourceUrl: 'https://www.nrk.no',
    titleA1: 'Elektriske ferger kjører langs kysten',
    titleB1: 'Flere kystkommuner tester utslippsfrie ferger i daglig drift',
    titleC1: 'Elektrifisering av fjordtransporten reduserer utslipp og driftskostnader',
    summaryA1: 'Nye elektriske ferger er stille og rene når de frakter folk og biler over fjorden.',
    summaryB1: 'Elektriske ferger reduserer støy og utslipp langs fjordene hele året, til glede for både pendlere og miljø.',
    summaryC1: 'Hurtiglading ved kai og batteripakker med høy kapasitet gjør nullutslippsfartøy konkurransedyktige i krevende kystfarvann.',
    pA1: [
      'Langs den norske kysten bruker mange mennesker ferge hver dag for å komme til jobb eller skole. Nå bytter flere kommuner ut gamle dieselferger med nye elektriske ferger.',
      'De nye båtene går på batteri og lager nesten ingen lyd. Passasjerene kan stå på dekk og høre vinden og bølgene uten røyk eller motorstøy.',
      'Ladingen skjer raskt mens bilene kjører av og på ved kaien. Folk som bor nær havnen setter stor pris på den friske luften.',
    ],
    pB1: [
      'Flere kystkommuner tester nå utslippsfrie ferger i ordinær helårsdrift. Erfaringene så langt viser at elektriske fartøy tåler både sterk vind og lave vintertemperaturer langs fjordene.',
      'Ved hjelp av automatiske ladearmer på kaien fylles batteriene på få minutter mellom hver avgang. Dermed holder fergene den samme rutetabellen som før uten forsinkelser.',
      'Rederier rapporterer også om lavere vedlikeholdskostnader fordi elektriske motorer har færre bevegelige deler enn tradisjonelle dieselmotorer.',
      'Miljøorganisasjoner ser på kystruten som et viktig eksempel på hvordan kollektivtransport til sjøs kan bli grønnere.',
    ],
    pC1: [
      'Elektrifiseringen av lokal sjøtransport markerer et teknologisk skifte langs kysten. Kombinasjonen av batteripakker med høy energitetthet og landbaserte hurtigladere har gjort nullutslippsfartøy fullt ut konkurransedyktige på kortere og mellomlange samband.',
      'Driftsdata fra flere fylker dokumenterer betydelige kutt i klimagassutslipp samt merkbart redusert undervannsstøy, noe som gagner det marine dyrelivet.',
      'Utfordringen fremover ligger i å styrke strømnettet i små lokalsamfunn der kapasiteten ved kaien fortsatt er begrenset.',
      'Fagfolk understreker at langsiktige anbudskrav fra det offentlige har vært avgjørende for å drive frem denne maritime innovasjonen.',
    ],
    vocab: [
      { word: 'ferge', translationPt: 'balsa', ipa: '/ˈfæɾɡə/', partOfSpeech: 'noun' },
      { word: 'utslipp', translationPt: 'emissões', ipa: '/ˈʉːtʂlɪp/', partOfSpeech: 'noun' },
      { word: 'kommune', translationPt: 'município', ipa: '/kʊˈmʉːnə/', partOfSpeech: 'noun' },
      { word: 'fjord', translationPt: 'fiorde', ipa: '/fjuːr/', partOfSpeech: 'noun' },
      { word: 'støy', translationPt: 'ruído / barulho', ipa: '/stœʏ/', partOfSpeech: 'noun' },
      { word: 'lading', translationPt: 'carregamento', ipa: '/ˈlɑːdɪŋ/', partOfSpeech: 'noun' },
      { word: 'rutetabell', translationPt: 'tabela de horários', ipa: '/ˈɾʉːtətɑˌbɛl/', partOfSpeech: 'noun' },
      { word: 'vedlikehold', translationPt: 'manutenção', ipa: '/ˈveːdlɪkəˌhɔl/', partOfSpeech: 'noun' },
    ],
    questions: [
      ['Hva tester flere kystkommuner i daglig drift?', 'Utslippsfrie elektriske ferger langs fjordene', 'Store passasjerfly som lander på vannet i bysentrum', 'Tunneler uten lys for syklister'],
      ['Hvordan lades batteriene på de nye fergene?', 'Raskt med automatiske ladearmer mens biler kjører av og på', 'Bare én gang i måneden på et stort verksted', 'Ved at passasjerene tråkker på sykler om bord'],
      ['Hvorfor er elektriske motorer ofte billigere å vedlikeholde?', 'Fordi de har færre bevegelige deler enn dieselmotorer', 'Fordi de aldri trenger strøm eller kabler', 'Fordi fergene bare kjører om sommeren'],
      ['Sant, Usant eller Ikke nevnt: De nye fergene fungerer bare i varmt sommervær.', 'Usant — erfaringene viser at de tåler både sterk vind og vinterkulde', 'Sant — fergene står stille fra oktober til april', 'Ikke nevnt — artikkelen sier ingenting om vær eller årstider'],
      ['Hva betyr ordet "støy" i denne teksten?', 'Uønsket lyd eller bråk fra motorer', 'Frisk vind fra havet om morgenen', 'Rask service i kafeen om bord'],
      ['Hvordan kan man beskrive tonen i artikkelen?', 'Nøktern og informativ, med fokus på både fordeler og infrastrukturbehov', 'Skeptisk og fiendtlig mot all ny teknologi', 'Overdrevent dramatisk som en spenningsroman'],
    ],
  },
  da: {
    sourceName: 'DR / FluentBridge',
    sourceUrl: 'https://www.dr.dk',
    titleA1: 'Naboer mødes til fællesspisning i byen',
    titleB1: 'Unge vælger i stigende grad lokale kulturtorve og fællesspisning',
    titleC1: 'Nye urbane mødesteder styrker naboskab og civilsamfund i danske byer',
    summaryA1: 'Nye kulturtorve samler naboer og unge omkring god mad, musik og åbne værksteder.',
    summaryB1: 'Nye byrum samler naboer på tværs af generationer omkring fællesspisning, musik og kreative værksteder.',
    summaryC1: 'Frivillige kulturhuse skaber inkluderende rammer, der modvirker ensomhed og styrker lokal samhørighed.',
    pA1: [
      'I mange byer mødes unge og ældre naboer nu i lokale kulturhuse til fællesspisning. Alle sidder ved lange borde og deler et varmt måltid til en lav pris.',
      'Efter maden er der ofte stille livemusik, brætspil eller åbne værksteder, hvor man kan reparere sin cykel eller sy tøj. Man behøver ikke at kende nogen på forhånd for at komme.',
      'Mange unge siger, at det føles trygt og hyggeligt at spise sammen med naboerne efter en lang dag på studiet eller arbejdet.',
    ],
    pB1: [
      'Unge i danske byer vælger i stigende grad lokale kulturtorve og fællesspisning frem for dyre cafébesøg. De nye byrum kombinerer bæredygtig hverdagsmad med koncerter, foredrag og kreative værksteder.',
      'Frivillige kokke og lokale foreninger står for driften, hvilket holder priserne nede og gør det nemt for studerende at deltage flere gange om ugen.',
      'Samtidig oplever kommuner, at kulturhusene fungerer som vigtige mødesteder mellem nye tilflyttere og fastboende borgere.',
      'Sociologer peger på, at uformelle fællesskaber omkring mad og praktiske aktiviteter er en effektiv måde at mindske ensomhed i storbyerne på.',
    ],
    pC1: [
      'Fremvæksten af lokale kulturtorve illustrerer et skifte i unges forbrugsvaner, hvor sociale oplevelser og nærvær vægtes højere end individuel luksus. Ved at forene kulinarisk bæredygtighed med åbne værksteder skaber disse initiativer lavtærskelrum for hverdagsdemokrati.',
      'Forskning i byliv viser, at faste ugentlige ritualer som fællesspisning opbygger tillid mellem mennesker med forskellig baggrund og alder.',
      'På den økonomiske side kræver modellerne dog stabil støtte til husleje og koordinering, så ansvaret ikke hviler udelukkende på få frivillige kræfter.',
      'Byplanlæggere ser derfor kulturhusene som en langsigtet investering i social sammenhængskraft og livskvalitet.',
    ],
    vocab: [
      { word: 'fællesspisning', translationPt: 'jantar comunitário', ipa: '/ˈfɛləsˌsbiːsneŋ/', partOfSpeech: 'noun' },
      { word: 'nabo', translationPt: 'vizinho', ipa: '/ˈnɛːbo/', partOfSpeech: 'noun' },
      { word: 'byrum', translationPt: 'espaço urbano', ipa: '/ˈbyˌʁɔm/', partOfSpeech: 'noun' },
      { word: 'værksted', translationPt: 'oficina', ipa: '/ˈvɛɐ̯ɡsdɛð/', partOfSpeech: 'noun' },
      { word: 'kulturhus', translationPt: 'centro cultural', ipa: '/kʰulˈtuɐ̯ˌhuːˀs/', partOfSpeech: 'noun' },
      { word: 'ensomhed', translationPt: 'solidão', ipa: '/ˈeːnsʌmˌheðˀ/', partOfSpeech: 'noun' },
      { word: 'frivillig', translationPt: 'voluntário', ipa: '/ˈfʁiˌvili/', partOfSpeech: 'adjective' },
      { word: 'tillid', translationPt: 'confiança', ipa: '/ˈtsʰiˌliðˀ/', partOfSpeech: 'noun' },
    ],
    questions: [
      ['Hvad vælger mange unge i byerne i stigende grad?', 'Lokale kulturtorve og fællesspisning med naboerne', 'Dyre luksushoteller langt uden for byen', 'At spise helt alene foran fjernsynet hver aften'],
      ['Hvilke aktiviteter kan man finde efter maden i kulturhusene?', 'Livemusik, brætspil og åbne værksteder til reparationer', 'Lange eksamener i matematik og fysik', 'Salg af nye biler og motorcykler'],
      ['Hvorfor kan studerende deltage til en lav pris?', 'Fordi frivillige kokke og lokale foreninger hjælper med driften', 'Fordi maden altid bliver fløjet ind fra udlandet', 'Fordi gæsterne slet ikke får noget at spise'],
      ['Sandt, Falsk eller Ikke nævnt: Man skal kende mindst ti personer på forhånd for at komme.', 'Falsk — man behøver ikke at kende nogen på forhånd', 'Sandt — dørene er lukkede for nye gæster', 'Ikke nævnt — teksten taler slet ikke om gæster'],
      ['Hvad betyder ordet "ensomhed" i denne artikel?', 'Følelsen af at være alene og mangle socialt fællesskab', 'En ny type madlavning med mange krydderier', 'Et stort hus med plads til hundrede cykler'],
      ['Hvordan er tonen i artiklen?', 'Positiv og reflekterende, med blik for både social værdi og drift', 'Kold og afvisende over for lokale initiativer', 'Dramatisk og fuld af opdigtede konflikter'],
    ],
  },
  pt: {
    sourceName: 'Agência Brasil / FluentBridge',
    sourceUrl: 'https://agenciabrasil.ebc.com.br',
    titleA1: 'Universidades usam mais energia solar',
    titleB1: 'Universidades ampliam projetos de energia limpa em campi regionais',
    titleC1: 'Consórcios acadêmicos aceleram a transição energética e a pesquisa aplicada',
    summaryA1: 'Muitas universidades instalaram painéis solares para gerar energia limpa e economizar recursos.',
    summaryB1: 'Painéis solares e laboratórios abertos reduzem custos operacionais e formam estudantes em tecnologia sustentável.',
    summaryC1: 'A integração entre microrredes inteligentes e pesquisa interdisciplinar consolida os campi como laboratórios vivos de sustentabilidade.',
    pA1: [
      'Muitas universidades brasileiras estão instalando painéis solares nos telhados de seus prédios e bibliotecas. Com a luz do sol, os campi produzem energia limpa durante todo o dia e gastam menos dinheiro com a conta de luz.',
      'Os estudantes de engenharia e meio ambiente visitam os sistemas para aprender na prática como a tecnologia funciona. Além disso, o dinheiro economizado ajuda a comprar novos livros e equipamentos para as salas de aula.',
      'Professores e alunos ficam satisfeitos porque a universidade dá um bom exemplo para toda a cidade e cuida melhor do planeta.',
    ],
    pB1: [
      'Universidades públicas e privadas estão ampliando projetos de energia limpa em campi regionais por meio de usinas solares e laboratórios abertos. A iniciativa reduz custos operacionais de longo prazo e fortalece a formação prática dos estudantes.',
      'Nos novos centros de pesquisa, alunos de diferentes cursos testam baterias, medidores inteligentes e sistemas de eficiência energética. Os dados coletados alimentam projetos de extensão que atendem escolas e postos de saúde vizinhos.',
      'Reitores destacam que o investimento inicial nos painéis costuma se pagar em poucos anos, liberando recursos para bolsas de estudo.',
      'Especialistas do setor elétrico apontam que a parceria entre academia e municípios acelera a adoção de soluções sustentáveis em todo o país.',
    ],
    pC1: [
      'Consórcios acadêmicos em diversas regiões do país vêm acelerando a transição energética ao transformar campi universitários em laboratórios vivos de sustentabilidade. A combinação de geração fotovoltaica distribuída com microrredes inteligentes permite monitorar o consumo em tempo real e otimizar picos de demanda.',
      'Mais do que reduzir emissões e despesas fixas, esses ambientes promovem pesquisa interdisciplinar conectando engenharia, economia ambiental e políticas públicas. Estudantes participam do ciclo completo de planejamento, manutenção e análise regulatória.',
      'Entretanto, gestores apontam desafios relacionados à atualização da infraestrutura elétrica antiga e à continuidade dos editais de fomento científico.',
      'Analistas concluem que a consolidação desse modelo depende de governança estável e da transferência efetiva de tecnologia para o setor produtivo local.',
    ],
    vocab: [
      { word: 'energia limpa', translationPt: 'clean energy', ipa: '/e.neʁˈʒi.ɐ ˈlĩ.pɐ/', partOfSpeech: 'noun' },
      { word: 'sustentável', translationPt: 'sustainable', ipa: '/sus.tẽˈta.vew/', partOfSpeech: 'adjective' },
      { word: 'pesquisa', translationPt: 'research', ipa: '/pesˈki.zɐ/', partOfSpeech: 'noun' },
      { word: 'laboratório', translationPt: 'laboratory', ipa: '/la.bo.ɾaˈtɔ.ɾju/', partOfSpeech: 'noun' },
      { word: 'painel solar', translationPt: 'solar panel', ipa: '/pajˈnɛw soˈlaʁ/', partOfSpeech: 'noun' },
      { word: 'eficiência', translationPt: 'efficiency', ipa: '/e.fi.siˈẽ.sjɐ/', partOfSpeech: 'noun' },
      { word: 'transição', translationPt: 'transition', ipa: '/tɾɐ̃.ziˈsɐ̃w/', partOfSpeech: 'noun' },
      { word: 'fomento', translationPt: 'funding / promotion', ipa: '/foˈmẽ.tu/', partOfSpeech: 'noun' },
    ],
    questions: [
      ['O que as universidades estão ampliando nos campi regionais?', 'Projetos de energia limpa com painéis solares e laboratórios abertos', 'Estacionamentos subterrâneos exclusivos para caminhões pesados', 'Fábricas de plástico descartável dentro das bibliotecas'],
      ['Como os estudantes aproveitam esses novos sistemas?', 'Aprendem na prática testando medidores inteligentes e eficiência energética', 'Pagam taxas extras para poder entrar nas salas de aula', 'Trabalham apenas na limpeza dos jardins aos domingos'],
      ['Qual é o impacto financeiro destacado pelos reitores?', 'O investimento se paga em poucos anos e libera recursos para bolsas', 'Os gastos com energia dobram logo após a instalação dos painéis', 'A universidade precisa fechar cursos por falta de eletricidade'],
      ['Verdadeiro, Falso ou Não mencionado: Os projetos atendem apenas estudantes de medicina.', 'Falso — alunos de diferentes cursos participam de pesquisa interdisciplinar', 'Verdadeiro — a entrada nos laboratórios é proibida para engenheiros', 'Não mencionado — o texto não cita nenhum curso universitário'],
      ['No texto, o que significa "fomento"?', 'Apoio financeiro e incentivo institucional para pesquisa científica', 'Um problema técnico nos fios antigos do prédio', 'Uma reunião informal apenas para comemorar o fim do semestre'],
      ['Qual é o tom editorial predominante na reportagem?', 'Analítico e informativo, valorizando avanços e apontando desafios de infraestrutura', 'Irônico e contrário ao uso de fontes renováveis de energia', 'Ficcional e exagerado sobre viagens espaciais'],
    ],
  },
};

function buildArticleFromSpec(lang: LanguageCode, spec: RawSeedSpec, date: string): NewsArticle {
  const questions: NewsQuizQuestion[] = spec.questions.map(
    ([question, opt0, opt1, opt2, customExpl]) => ({
      question,
      options: [opt0, opt1, opt2],
      correctIndex: 0,
      explanationPt:
        customExpl ??
        (lang === 'pt'
          ? `Resposta correta: ${opt0}`
          : `Alternativa correta baseada no texto da reportagem: "${opt0}".`),
    }),
  );

  return {
    id: `${lang}-${date}-local-atualidades`,
    category: 'atualidades',
    sourceName: spec.sourceName,
    sourceUrl: spec.sourceUrl,
    publishedAt: new Date().toISOString(),
    levels: {
      A1_A2: {
        title: spec.titleA1,
        summary: spec.summaryA1,
        body: spec.pA1.join('\n\n'),
        glossary: spec.vocab.slice(0, 8),
        questions,
      },
      B1_B2: {
        title: spec.titleB1,
        summary: spec.summaryB1,
        body: spec.pB1.join('\n\n'),
        glossary: spec.vocab.slice(0, 9),
        questions,
      },
      C1: {
        title: spec.titleC1,
        summary: spec.summaryC1,
        body: spec.pC1.join('\n\n'),
        glossary: spec.vocab,
        questions,
      },
    },
  };
}

export const FALLBACK_BY_LANG: Record<LanguageCode, NewsArticle> = (
  Object.keys(RAW_SEEDS) as LanguageCode[]
).reduce(
  (acc, lang) => {
    acc[lang] = buildArticleFromSpec(lang, RAW_SEEDS[lang], '2026-12-01');
    return acc;
  },
  {} as Record<LanguageCode, NewsArticle>,
);

export function buildLocalFallback(lang: LanguageCode): DailyNewsResponse {
  const date = new Date().toISOString().slice(0, 10);
  const spec = RAW_SEEDS[lang] ?? RAW_SEEDS.en;
  const mainArticle = buildArticleFromSpec(lang, spec, date);
  const extraArticles = buildExtraCategoryArticles(lang, date);
  return {
    language: lang,
    date,
    generatedAt: new Date().toISOString(),
    sourceMode: 'local_editorial_fallback',
    articles: [mainArticle, ...extraArticles],
  };
}

export async function fetchNewsArchiveDates(lang: LanguageCode): Promise<string[]> {
  const baseUrl = DEFAULT_BACKEND_API_URL.replace(/\/+$/, '');
  const endpoint = `${baseUrl}/api/news?lang=${encodeURIComponent(lang)}&list=1`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);

  try {
    const res = await fetch(endpoint, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    if (!res.ok) return [new Date().toISOString().slice(0, 10)];
    const data = (await res.json()) as { dates?: string[] };
    if (Array.isArray(data?.dates) && data.dates.length > 0) {
      return data.dates.slice(0, 14);
    }
    return [new Date().toISOString().slice(0, 10)];
  } catch {
    return [new Date().toISOString().slice(0, 10)];
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchDailyNewsForLanguage(
  lang: LanguageCode,
  optionsOrForce?: boolean | { forceRefresh?: boolean; date?: string },
): Promise<DailyNewsResponse> {
  const forceRefresh =
    typeof optionsOrForce === 'boolean'
      ? optionsOrForce
      : Boolean(optionsOrForce?.forceRefresh);
  const date =
    typeof optionsOrForce === 'object' ? optionsOrForce?.date : undefined;

  const baseUrl = DEFAULT_BACKEND_API_URL.replace(/\/+$/, '');
  const endpoint = forceRefresh
    ? `${baseUrl}/api/news/refresh?lang=${encodeURIComponent(lang)}`
    : date
      ? `${baseUrl}/api/news?lang=${encodeURIComponent(lang)}&date=${encodeURIComponent(date)}`
      : `${baseUrl}/api/news?lang=${encodeURIComponent(lang)}`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);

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
