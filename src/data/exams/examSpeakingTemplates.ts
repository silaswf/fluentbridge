/**
 * @file src/data/exams/examSpeakingTemplates.ts
 * @description Modelos de fala (Speaking) por idioma para os simulados, com rótulos, instruções, prompts, bullets e critérios.
 * @exports SPEAKING_TEMPLATES, SpeakingTemplate
 */
import type { MockExam } from '../../types/exams';
import type { LanguageCode } from '../../types/learning';

export interface SpeakingTemplate {
  title: (exam: MockExam) => string;
  instructionsPt: string;
  partLabels: [string, string, string];
  prompts: [string[], string[], string[]];
  bullets: [string[], string[], string[]];
  criteria: [string[], string[], string[]];
}

export const SPEAKING_TEMPLATES: Partial<Record<LanguageCode, SpeakingTemplate>> = {
  en: {
    title: (exam) => `${exam.examTypeId.toUpperCase()} Official Speaking Interview (Parts 1–3)`,
    instructionsPt:
      'Entrevista oral cronometrada no formato oficial: Part 1 (aquecimento), Part 2 (long turn / resposta estendida) e Part 3 (discussão abstrata). Grave suas respostas para avaliação automática por IA + envio opcional ao Professor.',
    partLabels: [
      'Part 1: Warm-up & Familiar Topics (60s)',
      'Part 2: Extended Long Turn (90s)',
      'Part 3: Abstract Discussion (90s)',
    ],
    prompts: [
      [
        'How has technology changed the way people commute or study in your city? Give a concrete example.',
        'Describe a neighborhood space you visit regularly and explain what makes it welcoming.',
        'What daily habit helps you stay focused when learning a complex skill?',
        'Tell me about a cultural event or exhibition you attended recently and what stood out.',
      ],
      [
        'Describe a community or workplace initiative that solved a practical problem. Explain the steps taken and the outcome.',
        'Talk about a book, podcast, or documentary that reshaped your view on an environmental or social issue.',
        'Describe a time when you had to adapt quickly to an unexpected change in plans.',
        'Explain how a public service in your region could be redesigned to serve both younger and older residents.',
      ],
      [
        'Looking ten years ahead, what trade-offs should cities weigh when balancing rapid innovation with community well-being?',
        'To what extent should governments regulate automated decision-making in healthcare and education?',
        'How can societies preserve local cultural identity while participating in globalized economies?',
        'Should public funding prioritize long-term preventive research over immediate visible infrastructure?',
      ],
    ],
    bullets: [
      ['Direct answer + personal example', 'Natural linking words', 'A brief personal detail'],
      ['Context & timeline', 'Cause and effect', 'Personal reflection'],
      ['Present two viewpoints', 'Justify your conclusion', 'Acknowledge a counterargument'],
    ],
    criteria: [
      ['Fluency & Coherence', 'Natural Intonation'],
      ['Lexical Resource', 'Grammatical Range', 'Narrative Flow'],
      ['Analytical Depth', 'Pronunciation & Prosody'],
    ],
  },
  es: {
    title: (exam) => `${exam.examTypeId.toUpperCase()} Prueba Oral Oficial (3 Tareas)`,
    instructionsPt:
      'Entrevista oral cronometrada em espanhol com transcrição automática, rubrica de fluência e envio opcional ao professor.',
    partLabels: [
      'Tarea 1: Presentación y Experiencia (60s)',
      'Tarea 2: Monólogo Estructurado (90s)',
      'Tarea 3: Debate y Propuesta (90s)',
    ],
    prompts: [
      [
        'Explica qué costumbre cotidiana o cultural del mundo hispanohablante te llama más la atención y por qué.',
        'Describe un lugar de tu ciudad donde te guste leer, estudiar o conversar y explica sus ventajas.',
        'Cuenta brevemente cómo organizas tu semana para equilibrar estudio, trabajo y descanso.',
        'Comenta una noticia reciente sobre transporte o medioambiente en tu región.',
      ],
      [
        'Expón ventajas e inconvenientes de los servicios digitales frente a la atención presencial en oficinas públicas.',
        'Analiza un cambio importante en la forma de trabajar o estudiar durante los últimos cinco años.',
        'Describe una iniciativa vecinal o educativa que podría mejorar la vida en tu barrio.',
        'Compara la vida en una gran capital con la de una ciudad mediana en cuanto a calidad de vida.',
      ],
      [
        '¿Qué medidas concretas propondrías a un ayuntamiento para fomentar la movilidad sostenible sin perjudicar al comercio local?',
        '¿Deberían las universidades exigir prácticas en empresas antes de graduar a los estudiantes? Argumenta.',
        '¿Cómo pueden convivir el turismo internacional y la conservación de los barrios históricos?',
        '¿Qué papel deben desempeñar los medios públicos frente a la desinformación digital?',
      ],
    ],
    bullets: [
      ['Opinión clara', 'Ejemplo personal', 'Un detalle personal breve'],
      ['Dos argumentos a favor y uno en contra', 'Conectores formales', 'Una conclusión breve'],
      ['Propuestas viables', 'Conclusión convincente', 'Un contraargumento justo'],
    ],
    criteria: [
      ['Fluidez', 'Coherencia'],
      ['Léxico', 'Subjuntivo / Gramática'],
      ['Pronunciación', 'Riqueza Argumentativa'],
    ],
  },
  fr: {
    title: (exam) => `${exam.examTypeId.toUpperCase()} Production Orale (3 Parties)`,
    instructionsPt:
      'Entrevista oral no estilo DELF/TCF: apresentação, monólogo argumentativo e defesa de ponto de vista.',
    partLabels: [
      'Partie 1 : Entretien dirigé (60s)',
      'Partie 2 : Monologue suivi (90s)',
      'Partie 3 : Débat & Conviction (90s)',
    ],
    prompts: [
      [
        'Parlez de vos objectifs professionnels ou d’études en français et de ce qui vous motive au quotidien.',
        'Décrivez un lieu culturel de votre ville que vous recommanderiez à un visiteur francophone.',
        'Expliquez comment vous utilisez les médias numériques pour pratiquer une langue étrangère.',
        'Racontez une expérience de voyage ou d’apprentissage qui vous a particulièrement marqué.',
      ],
      [
        'Présentez un enjeu actuel lié à l’écologie urbaine : exposez le constat, deux causes et une piste d’action.',
        'Analysez les avantages et les limites du télétravail pour les jeunes actifs.',
        'Expliquez comment les bibliothèques ou tiers-lieux peuvent renforcer le lien social dans un quartier.',
        'Comparez les habitudes de consommation alimentaire d’aujourd’hui avec celles d’il y a vingt ans.',
      ],
      [
        'Pensez-vous que les centres historiques devraient être entièrement réservés aux piétons et aux transports publics ?',
        'Faut-il privilégier l’allongement de la durée de vie des appareils électroniques plutôt que le recyclage seul ?',
        'Dans quelle mesure l’école doit-elle intégrer l’éducation aux médias dès le plus jeune âge ?',
        'Comment concilier attractivité touristique et préservation du logement pour les habitants ?',
      ],
    ],
    bullets: [
      ['Parcours et objectifs', 'Nuances temporelles', 'Un exemple personnel bref'],
      ['Problématique claire', 'Connecteurs logiques', 'Une conclusion claire'],
      ['Arguments nuancés', 'Conclusion structurée', 'Une réponse à l’objection'],
    ],
    criteria: [
      ['Fluidité', 'Prononciation'],
      ['Cohérence', 'Richesse Lexicale'],
      ['Grammaire (Subjonctif/Conditionnel)', 'Prosodie'],
    ],
  },
  it: {
    title: (exam) => `${exam.examTypeId.toUpperCase()} — Produzione Orale (IT)`,
    instructionsPt:
      'Entrevista oral cronometrada em 3 etapas com transcrição automática, análise de fluência/prosódia e envio opcional ao professor.',
    partLabels: ['Parte 1 (60s)', 'Parte 2 (90s)', 'Parte 3 (90s)'],
    prompts: [
      [
        'Parla brevemente della tua città ideale e di un servizio pubblico che miglioreresti.',
        'Racconta perché hai scelto di studiare l’italiano e come lo usi nella vita quotidiana.',
        'Descrivi un’abitudine culturale o gastronomica del tuo Paese che apprezzi molto.',
        'Spiega qual è il tuo modo preferito per tenerti informato ogni giorno.',
      ],
      [
        'Confronta la vita in una grande metropoli con quella in un piccolo borgo.',
        'Esponi i vantaggi e le sfide del lavoro ibrido per le aziende moderne.',
        'Descrivi un’iniziativa locale che aiuta a ridurre gli sprechi alimentari.',
        'Spiega come i trasporti ferroviari possano rendere più sostenibile il turismo.',
      ],
      [
        'Secondo te, come dovrebbe evolversi il turismo sostenibile nei prossimi dieci anni?',
        'È giusto limitare il traffico privato nei centri storici? Motiva la tua posizione.',
        'Quale ruolo dovrebbero avere le biblioteche pubbliche nell’era digitale?',
        'Come si può incentivare la lettura tra i giovani senza vietare gli schermi?',
      ],
    ],
    bullets: [
      ['Risposta diretta ed esempio concreto', 'Un breve dettaglio personale', 'Connettori naturali'],
      ['Struttura logica e lessico appropriato', 'Esempi concreti', 'Una breve conclusione'],
      ['Argomentazione equilibrata e conclusione', 'Un controargomento equilibrato', 'Esprimere sfumature e condizioni'],
    ],
    criteria: [
      ['Scorrevolezza', 'Chiarezza'],
      ['Lessico', 'Grammatica'],
      ['Coerenza', 'Intonazione'],
    ],
  },
  de: {
    title: (exam) => `${exam.examTypeId.toUpperCase()} — Mündliche Prüfung (DE)`,
    instructionsPt:
      'Entrevista oral cronometrada em 3 etapas com transcrição automática, análise de fluência/prosódia e envio opcional ao professor.',
    partLabels: ['Teil 1 (60s)', 'Teil 2 (90s)', 'Teil 3 (90s)'],
    prompts: [
      [
        'Stellen Sie sich kurz vor und erklären Sie, wofür Sie Deutsch im Alltag oder Beruf nutzen.',
        'Beschreiben Sie Ihren typischen Tagesablauf und wie Sie sich nach der Arbeit erholen.',
        'Welche Rolle spielen öffentliche Verkehrsmittel in Ihrem Wohnort?',
        'Berichten Sie kurz über eine Weiterbildung oder ein Projekt, das Ihnen Spaß gemacht hat.',
      ],
      [
        'Beschreiben Sie Vor- und Nachteile von Homeoffice im Arbeitsalltag.',
        'Vergleichen Sie digitales Lernen in Online-Kursen mit Präsenzunterricht.',
        'Erläutern Sie, wie Leihläden oder Tauschbörsen Ressourcen im Stadtteil sparen können.',
        'Stellen Sie dar, warum Praxissemester für Studierende nützlich sind.',
      ],
      [
        'Sollten Innenstädte weitgehend autofrei werden? Begründen Sie Ihre Meinung ausführlich.',
        'Wie lassen sich Klimaschutz und bezahlbares Wohnen in Großstädten vereinbaren?',
        'Welche Verantwortung tragen Medien und Schulen bei der Förderung von Medienkompetenz?',
        'Braucht lebenslanges Lernen mehr staatliche Unterstützung durch Betriebe?',
      ],
    ],
    bullets: [
      ['Klare Antwort und konkretes Beispiel', 'Ein kurzes persönliches Detail', 'Natürliche Verknüpfung'],
      ['Logischer Aufbau und Redemittel', 'Konkrete Beispiele', 'Ein kurzes Fazit'],
      ['Differenzierte Argumentation und Fazit', 'Ein Gegenargument fair darstellen', 'Einschränkungen benennen'],
    ],
    criteria: [
      ['Flüssigkeit', 'Verständlichkeit'],
      ['Wortschatz', 'Grammatik'],
      ['Kohärenz', 'Aussprache'],
    ],
  },
  pt: {
    title: (exam) => `${exam.examTypeId.toUpperCase()} — Entrevista Oral (PT)`,
    instructionsPt:
      'Entrevista oral cronometrada em 3 etapas com transcrição automática, análise de fluência/prosódia e envio opcional ao professor.',
    partLabels: ['Parte 1 (60s)', 'Parte 2 (90s)', 'Parte 3 (90s)'],
    prompts: [
      [
        'Conte brevemente sobre sua rotina diária e por que você está aprimorando o português.',
        'Descreva um espaço cultural ou praça da sua cidade que você costuma frequentar.',
        'Fale sobre um livro, filme ou exposição em língua portuguesa que chamou sua atenção.',
        'Explique como você organiza seu tempo entre estudos, trabalho e lazer.',
      ],
      [
        'Discuta as vantagens e desvantagens do trabalho híbrido nas empresas atuais.',
        'Analise a importância de hortas comunitárias e feiras locais para a alimentação urbana.',
        'Explique como a integração entre ônibus e metrô impacta a qualidade de vida nas metrópoles.',
        'Compare a leitura em papel com a leitura em dispositivos digitais no cotidiano acadêmico.',
      ],
      [
        'Na sua opinião, como o transporte público gratuito ou integrado impactaria as grandes cidades? Justifique.',
        'De que maneira museus comunitários podem fortalecer a memória local sem perder alcance?',
        'Que políticas públicas garantem maior transparência e continuidade em programas sociais?',
        'Como equilibrar preservação ambiental e desenvolvimento econômico em regiões metropolitanas?',
      ],
    ],
    bullets: [
      ['Resposta direta e exemplo concreto', 'Um detalhe pessoal breve', 'Conectores naturais'],
      ['Estrutura lógica e vocabulário adequado', 'Exemplos concretos', 'Uma breve conclusão'],
      ['Argumentação consistente e conclusão', 'Um contra-argumento justo', 'Ressalvas e limitações'],
    ],
    criteria: [
      ['Fluência', 'Clareza'],
      ['Vocabulário', 'Gramática'],
      ['Coerência', 'Entonação'],
    ],
  },
  nl: {
    title: (exam) => `${exam.examTypeId.toUpperCase()} — Spreekvaardigheid (NL)`,
    instructionsPt:
      'Entrevista oral cronometrada em 3 etapas com transcrição automática, análise de fluência/prosódia e envio opcional ao professor.',
    partLabels: ['Deel 1 (60s)', 'Deel 2 (90s)', 'Deel 3 (90s)'],
    prompts: [
      [
        'Vertel iets over je dagelijkse routine en waarom je Nederlands leert.',
        'Beschrijf je favoriete plek in de buurt om te studeren of te ontspannen.',
        'Hoe verplaats je je meestal naar werk of school en waarom?',
        'Vertel kort over een boek, film of cursus die je onlangs interessant vond.',
      ],
      [
        'Bespreek de voor- en nadelen van thuiswerken in een modern bedrijf.',
        'Leg uit hoe buurtbibliotheken mensen helpen bij digitale vaardigheden.',
        'Vergelijk bouwen met circulaire materialen met traditionele bouwmethoden.',
        'Beschrijf hoe zelfsturende teams de zorg in de wijk kunnen verbeteren.',
      ],
      [
        'Vind je dat stadscentra autovrij moeten worden? Licht je mening toe met voorbeelden.',
        'Moet de overheid energiezuinige apparaten extra subsidiëren voor huishoudens?',
        'Hoe kunnen steden zich het beste voorbereiden op extreem zomerweer en hevige regen?',
        'Wat is belangrijker voor werkplezier: kortere werkweken of flexibelere werktijden?',
      ],
    ],
    bullets: [
      ['Direct antwoord en concreet voorbeeld', 'Een kort persoonlijk detail', 'Natuurlijke verbindingswoorden'],
      ['Logische opbouw en passend vocabulaire', 'Concrete voorbeelden', 'Een beknopte conclusie'],
      ['Onderbouwde mening en conclusie', 'Een tegenargument eerlijk behandelen', 'Nuances en voorwaarden'],
    ],
    criteria: [
      ['Vloeiendheid', 'Duidelijkheid'],
      ['Woordenschat', 'Grammatica'],
      ['Samenhang', 'Uitspraak'],
    ],
  },
  af: {
    title: (exam) => `${exam.examTypeId.toUpperCase()} — Mondelinge Vaardigheid (AF)`,
    instructionsPt:
      'Entrevista oral cronometrada em 3 etapas com transcrição automática, análise de fluência/prosódia e envio opcional ao professor.',
    partLabels: ['Deel 1 (60s)', 'Deel 2 (90s)', 'Deel 3 (90s)'],
    prompts: [
      [
        'Stel jouself kortliks voor en vertel waarom jy Afrikaans leer.',
        'Beskryf ’n gemeenskapsprojek of park in jou omgewing wat jy waardeer.',
        'Hoe spandeer jy gewoonlik jou naweke om te ontspan?',
        'Vertel van ’n interessante program of boek wat jy onlangs gevolg het.',
      ],
      [
        'Bespreek die voordele en uitdagings van afstandwerk vir jong mense.',
        'Verduidelik waarom sonkragpompe vir kleinboere ’n verskil maak.',
        'Vergelyk studie in jou moedertaal met studie in ’n tweede taal.',
        'Beskryf hoe plaaslike biblioteke studente met toegang tot tegnologie kan help.',
      ],
      [
        'Hoe kan dorpe en stede meer volhoubaar word oor die volgende tien jaar?',
        'Watter rol speel inheemse plantegroei en waterbewaring in stedelike beplanning?',
        'Behoort universiteite meer kursusmateriaal in meerdere landstale aan te bied?',
        'Hoe kan jong joernaliste plaaslike geskiedenis beter bewaar?',
      ],
    ],
    bullets: [
      ['Direkte antwoord en konkrete voorbeeld', '’n Kort persoonlike besonderheid', 'Natuurlike skakelwoorde'],
      ['Logiese struktuur en gepaste woordeskat', 'Konkrete voorbeelde', '’n Bondige gevolgtrekking'],
      ['Goed beredeneerde slotsom', '’n Teenargument billik hanteer', 'Voorwaardes en kanttekeninge'],
    ],
    criteria: [
      ['Vlotheid', 'Duidelikheid'],
      ['Woordeskat', 'Grammatika'],
      ['Samehang', 'Uitspraak'],
    ],
  },
  sv: {
    title: (exam) => `${exam.examTypeId.toUpperCase()} — Muntlig Färdighet (SV)`,
    instructionsPt:
      'Entrevista oral cronometrada em 3 etapas com transcrição automática, análise de fluência/prosódia e envio opcional ao professor.',
    partLabels: ['Del 1 (60s)', 'Del 2 (90s)', 'Del 3 (90s)'],
    prompts: [
      [
        'Berätta kort om din vardag och varför du studerar svenska.',
        'Beskriv hur du brukar resa till arbete eller studier under olika årstider.',
        'Vilken fritidsaktivitet eller sport skulle du vilja prova och varför?',
        'Berätta om en plats i din stad där människor gärna möts.',
      ],
      [
        'Jämför fördelar och nackdelar med att arbeta hemifrån jämfört med på kontor.',
        'Förklara hur fritidsbanker och återbruk av möbler kan minska konsumtionen.',
        'Beskriv hur språkombud kan hjälpa nyanställda på en arbetsplats.',
        'Diskutera hur vinterväder påverkar kollektivtrafik och cykling.',
      ],
      [
        'Bör städer satsa mer på kollektivtrafik än på nya motorvägar? Motivera ditt svar.',
        'Kan kortare arbetstid i omsorgen leda till både lägre sjukfrånvaro och högre kvalitet?',
        'Vilket ansvar har kommuner för att göra idrott tillgänglig för alla barn?',
        'Hur skapar man en inkluderande arbetskultur för personer med olika modersmål?',
      ],
    ],
    bullets: [
      ['Tydligt svar och konkret exempel', 'En kort personlig detalj', 'Naturliga bindord'],
      ['Logisk struktur och passande ordförråd', 'Konkreta exempel', 'En kort slutsats'],
      ['Underbyggda argument och slutsats', 'Ett rättvist motargument', 'Förbehåll och nyanser'],
    ],
    criteria: [
      ['Flyt', 'Tydlighet'],
      ['Ordförråd', 'Grammatik'],
      ['Sammanhang', 'Uttal'],
    ],
  },
  nb: {
    title: (exam) => `${exam.examTypeId.toUpperCase()} — Muntlig Prøve (NB)`,
    instructionsPt:
      'Entrevista oral cronometrada em 3 etapas com transcrição automática, análise de fluência/prosódia e envio opcional ao professor.',
    partLabels: ['Del 1 (60s)', 'Del 2 (90s)', 'Del 3 (90s)'],
    prompts: [
      [
        'Fortell kort om hverdagen din og hvorfor du lærer norsk.',
        'Beskriv en tradisjon eller felles aktivitet i nabolaget ditt, som dugnad.',
        'Hvilke fordeler har det å bo nær naturen eller sjøen?',
        'Fortell om en jobb eller et studieprosjekt du har trivdes godt med.',
      ],
      [
        'Drøft fordeler og ulemper ved hjemmekontor i moderne bedrifter.',
        'Forklar hvordan elektriske ferger og sykkelveier endrer hverdagsreiser.',
        'Beskriv hvordan språkkafeer kan gjøre yrkesfag lettere for nye arbeidstakere.',
        'Sammenlign skriftlig og muntlig kommunikasjon på en arbeidsplass.',
      ],
      [
        'Bør byer satse mer på kollektivtrafikk enn på nye motorveier? Begrunn svaret ditt.',
        'Hvorfor er klarspråk viktig for tilliten mellom borgere og offentlige etater?',
        'Hva trenger industrien for å lykkes med grønn omstilling på lang sikt?',
        'Hvordan kan kommuner best kombinere arbeidsinkludering og språkopplæring?',
      ],
    ],
    bullets: [
      ['Direkte svar og konkret eksempel', 'En kort personlig detalj', 'Naturlige bindeord'],
      ['Logisk oppbygging og fagord', 'Konkrete eksempler', 'En kort konklusjon'],
      ['Nyansert argumentasjon og konklusjon', 'Et rettferdig motargument', 'Forbehold og nyanser'],
    ],
    criteria: [
      ['Flyt', 'Tydelighet'],
      ['Ordforråd', 'Grammatikk'],
      ['Sammenheng', 'Uttale'],
    ],
  },
  da: {
    title: (exam) => `${exam.examTypeId.toUpperCase()} — Mundtlig Prøve (DA)`,
    instructionsPt:
      'Entrevista oral cronometrada em 3 etapas com transcrição automática, análise de fluência/prosódia e envio opcional ao professor.',
    partLabels: ['Del 1 (60s)', 'Del 2 (90s)', 'Del 3 (90s)'],
    prompts: [
      [
        'Fortæl kort om din hverdag, og hvorfor du lærer dansk.',
        'Beskriv et grønt område eller en gårdhave i dit nabolag.',
        'Hvordan foretrækker du at transportere dig i hverdagen?',
        'Fortæl om en kulturoplevelse eller et kursus, der har inspireret dig.',
      ],
      [
        'Diskuter fordele og ulemper ved hjemmearbejde i moderne virksomheder.',
        'Forklar, hvordan fleksible vagtplaner kan øge arbejdsglæden på hospitaler.',
        'Beskriv, hvorfor efteruddannelse i grøn teknologi er vigtig for faglærte.',
        'Sammenlign livet i en storby med livet i en mindre provinsby.',
      ],
      [
        'Bør storbyer prioritere offentlig transport frem for nye motorveje? Begrund din holdning.',
        'Hvordan påvirker tillidsbaseret ledelse kvaliteten i ældreplejen?',
        'Kan samarbejde mellem mindre kulturinstitutioner styrke kulturlivet uden for hovedstaden?',
        'Hvilke tiltag får flere familier til at vælge cykel frem for bil nummer to?',
      ],
    ],
    bullets: [
      ['Direkte svar og konkret eksempel', 'En kort personlig detalje', 'Naturlige bindeord'],
      ['Logisk struktur og præcist ordforråd', 'Konkrete eksempler', 'En kort konklusjon'],
      ['Nuanceret argumentation og konklusion', 'Et retfærdigt modargument', 'Forbehold og nuancer'],
    ],
    criteria: [
      ['Flydende tale', 'Tydelighed'],
      ['Ordforråd', 'Grammatik'],
      ['Sammenhæng', 'Udtale'],
    ],
  },
  ru: {
    title: (exam) => `${exam.examTypeId.toUpperCase()} — Устная часть (RU)`,
    instructionsPt:
      'Entrevista oral cronometrada em 3 etapas com transcrição automática, análise de fluência/prosódia e envio opcional ao professor.',
    partLabels: ['Часть 1 (60с)', 'Часть 2 (90с)', 'Часть 3 (90с)'],
    prompts: [
      [
        'Расскажите о своём обычном дне и планах на ближайший месяц.',
        'Опишите культурное место или парк в вашем городе, где вы любите бывать.',
        'Какие книги или фильмы помогают вам изучать русский язык?',
        'Расскажите о традиции общения или чтения, которая вам близка.',
      ],
      [
        'Сравните обучение онлайн и в аудитории: какие у каждого формата плюсы и минусы?',
        'Объясните, как цифровизация архивов и библиотек помогает современным исследователям.',
        'Расскажите о важности акустического комфорта и спокойной среды для учёбы.',
        'Как волонтёрские экскурсии помогают жителям лучше узнать свой город?',
      ],
      [
        'Какую роль, по вашему мнению, играют технологии в сохранении культурного наследия?',
        'Почему восстановление природных экосистем важно не только для животных, но и для климата?',
        'Как города могут сбалансировать историческую застройку и современные потребности жителей?',
        'Нужно ли поощрять бесплатные культурные клубы и лектории на уровне районов?',
      ],
    ],
    bullets: [
      ['Прямой ответ и личный пример', 'Короткая личная деталь', 'Естественные связки'],
      ['Логичная структура и точная лексика', 'Конкретные примеры', 'Краткий вывод'],
      ['Аргументация и взвешенный вывод', 'Честный контраргумент', 'Оговорки и нюансы'],
    ],
    criteria: [
      ['Беглость речи', 'Ясность'],
      ['Словарный запас', 'Грамматика'],
      ['Связность', 'Интонация'],
    ],
  },
  ja: {
    title: (exam) => `${exam.examTypeId.toUpperCase()} — 口頭表現 (JA)`,
    instructionsPt:
      'Entrevista oral cronometrada em 3 etapas com transcrição automática, análise de fluência/prosódia e envio opcional ao professor.',
    partLabels: ['パート1 (60秒)', 'パート2 (90秒)', 'パート3 (90秒)'],
    prompts: [
      [
        '最近興味を持っていることや趣味について1分ほど話してください。',
        'あなたが住んでいる地域の便利な施設や好きな場所を紹介してください。',
        '日本語の勉強を続けるために工夫している習慣があれば教えてください。',
        '最近利用して便利だと思ったサービスについて体験を話してください。',
      ],
      [
        '日本や海外での働き方・学び方の違いについて自分の経験を話してください。',
        '子ども食堂や地域の交流イベントが地域社会に果たす役割について説明してください。',
        '古民家の再生や空き家の活用にはどのようなメリットと課題がありますか。',
        'テレワークが普及したことで、生活リズムや時間の使い方はどう変わりましたか。',
      ],
      [
        'これからの社会でAIと人間はどのように協力すべきだと思いますか。',
        '食品ロスを減らすために、消費者と企業はそれぞれ何ができるでしょうか。',
        '地方移住を増やすためには、どのような生活環境を整える必要があると思いますか。',
        '効率を重視する社会の中で、人との直接のつながりをどう守るべきでしょうか。',
      ],
    ],
    bullets: [
      ['結論と具体的な例', '身近な具体例を一つ', '自然な接続表現'],
      ['論理的な構成と適切な語彙', '具体例を二つ', '短いまとめ'],
      ['多角的な視点とまとめ', '反対の立場への配慮', '条件付きの結論'],
    ],
    criteria: [
      ['流暢さ', '明瞭さ'],
      ['語彙力', '文法・敬語'],
      ['一貫性', '発音・イントネーション'],
    ],
  },
  zh: {
    title: (exam) => `${exam.examTypeId.toUpperCase()} — 口语表达 (ZH)`,
    instructionsPt:
      'Entrevista oral cronometrada em 3 etapas com transcrição automática, análise de fluência/prosódia e envio opcional ao professor.',
    partLabels: ['第一部分 (60秒)', '第二部分 (90秒)', '第三部分 (90秒)'],
    prompts: [
      [
        '请用中文介绍一下你的学习目标和日常生活习惯。',
        '说说你家附近的一个公园、书店或社区公共空间。',
        '你平时怎么安排时间来完成学习或工作任务？',
        '分享一次你参加体育活动或文化体验的经历。',
      ],
      [
        '谈谈你对线上工作或学习的看法，举出它的优点和挑战。',
        '结合“社区共享书屋”的例子，说说共享经济给生活带来的变化。',
        '分析城市中心建设“口袋公园”对居民生活和环境的作用。',
        '谈谈非物质文化遗产走进中小学课堂有什么重要意义。',
      ],
      [
        '你认为科技发展如何改变人们未来的沟通方式？请说明理由。',
        '在用地紧张的大城市里，应该如何平衡商业开发与公共绿地？',
        '评价一家现代企业时，为什么不能只看短期的经济利润？',
        '在数字阅读时代，如何鼓励年轻人保持深度阅读的习惯？',
      ],
    ],
    bullets: [
      ['直接回答并举例说明', '一个简短的个人细节', '自然的衔接词'],
      ['结构清晰、用词准确', '两个具体例子', '简短的总结'],
      ['分析深入、结论明确', '公平地回应反对意见', '带有保留的结论'],
    ],
    criteria: [
      ['流利度', '清晰度'],
      ['词汇量', '语法'],
      ['连贯性', '声调与语调'],
    ],
  },
  ar: {
    title: (exam) => `${exam.examTypeId.toUpperCase()} — المحادثة الشفوية (AR)`,
    instructionsPt:
      'Entrevista oral cronometrada em 3 etapas com transcrição automática, análise de fluência/prosódia e envio opcional ao professor.',
    partLabels: ['الجزء ١ (٦٠ ثانية)', 'الجزء ٢ (٩٠ ثانية)', 'الجزء ٣ (٩٠ ثانية)'],
    prompts: [
      [
        'تحدّث بإيجاز عن اهتماماتك اليومية وسبب تعلّمك للغة العربية.',
        'صف سوقاً تقليدياً أو مركزاً ثقافياً في مدينتك وما يميزه.',
        'كيف تنظّم وقتك بين العمل أو الدراسة والأنشطة الثقافية؟',
        'تحدّث عن تجربة قراءة أو زيارة معرض أثّرت فيك مؤخراً.',
      ],
      [
        'قارن بين الدراسة التقليدية والتعلّم عبر المنصات الرقمية.',
        'اشرح فوائد الزراعة المائية فوق أسطح المباني في المدن الكبيرة.',
        'كيف تسهم المعاجم الرقمية المفتوحة في توحيد المصطلح العلمي العربي؟',
        'ناقش دور مسارات المشاة والدراجات في تقليل الاعتماد على السيارات الخاصة.',
      ],
      [
        'ما أهم الخطوات التي تقترحها لتطوير المدن المستدامة مستقبلاً؟',
        'لماذا يُعد تطوير بطاريات التخزين حاسماً لنجاح مشاريع الطاقة الشمسية؟',
        'كيف يمكن دعم الحرفيين التقليديين في عصر التجارة الإلكترونية؟',
        'ما الدور الذي ينبغي أن تؤديه المكتبات العامة في تعزيز مهارات البحث لدى الشباب؟',
      ],
    ],
    bullets: [
      ['إجابة مباشرة مع مثال واقعي', 'تفصيل شخصي قصير', 'أدوات ربط طبيعية'],
      ['تنظيم منطقي ومفردات دقيقة', 'أمثلة واقعية', 'خاتمة موجزة'],
      ['حجج متوازنة وخاتمة واضحة', 'معالجة عادلة للرأي المخالف', 'التحفظات والشروط'],
    ],
    criteria: [
      ['الطلاقة', 'الوضوح'],
      ['الثروة اللغوية', 'النحو والصرف'],
      ['الترابط', 'النطق السليم'],
    ],
  },
  tr: {
    title: (exam) => `${exam.examTypeId.toUpperCase()} — Sözlü Anlatım (TR)`,
    instructionsPt:
      'Entrevista oral cronometrada em 3 etapas com transcrição automática, análise de fluência/prosódia e envio opcional ao professor.',
    partLabels: ['Bölüm 1 (60 sn)', 'Bölüm 2 (90 sn)', 'Bölüm 3 (90 sn)'],
    prompts: [
      [
        'Günlük rutininizden ve neden Türkçe öğrendiğinizden kısaca bahsedin.',
        'Yaşadığınız mahalledeki bir kütüphaneyi veya parkı ve orada yapılan etkinlikleri anlatın.',
        'Toplu taşıma kullanırken yaşadığınız olumlu veya ilginç bir deneyimi paylaşın.',
        'Türkçe öğrenirken size en çok yardımcı olan çalışma alışkanlığını açıklayın.',
      ],
      [
        'Modern şirketlerde uzaktan çalışmanın avantajlarını ve dezavantajlarını tartışın.',
        'Tarım kooperatiflerinde güneş enerjisi kullanımının çiftçilere sağladığı faydaları açıklayın.',
        'Sözlü tarih arşivlerinin geleneksel el sanatlarını korumadaki rolünü değerlendirin.',
        'Büyük şehirlerde gürültü kirliliğini azaltmak için uygulanabilecek pratik çözümleri karşılaştırın.',
      ],
      [
        'Sizce büyük şehirlerde toplu taşıma daha erişilebilir hâle getirilirse şehir yaşamı nasıl değişir?',
        'Yapay zekâ destekli çeviri araçları yaygınlaştıkça insan çevirmenlerin sorumluluğu nasıl evrilir?',
        'Akademik metinlerde nesnel ve ölçülü bir dil kullanmak bilimsel tartışmayı nasıl etkiler?',
        'Yerel yönetimler ile üniversiteler arasındaki iş birliği toplumsal sorunları nasıl çözebilir?',
      ],
    ],
    bullets: [
      ['Doğrudan yanıt ve somut örnek', 'Kısa kişisel bir ayrıntı', 'Doğal bağlaçlar'],
      ['Mantıklı akış ve uygun söz varlığı', 'Somut örnekler', 'Kısa bir sonuç'],
      ['Gerekçeli görüş ve sonuç', 'Karşı görüşe adil bir yanıt', 'Sınırlılıklar ve nüanslar'],
    ],
    criteria: [
      ['Akıcılık', 'Anlaşılırlık'],
      ['Söz Varlığı', 'Dil Bilgisi'],
      ['Tutarlılık', 'Tonlama'],
    ],
  },
  he: {
    title: (exam) => `${exam.examTypeId.toUpperCase()} — הבעה בעל פה (HE)`,
    instructionsPt:
      'Entrevista oral cronometrada em 3 etapas com transcrição automática, análise de fluência/prosódia e envio opcional ao professor.',
    partLabels: ['חלק 1 (60 שניות)', 'חלק 2 (90 שניות)', 'חלק 3 (90 שניות)'],
    prompts: [
      [
        'ספרו בקצרה על השגרה שלכם ומדוע אתם לומדים עברית.',
        'תארו מיזם שכונתי כמו ספריית רחוב או גינה קהילתית שראיתם בעירכם.',
        'איך אתם מעדיפים לנסוע ללימודים או לעבודה ובאילו יתרונות מדובר?',
        'שתפו בחוויית למידה או הרצאה מעניינת שהשתתפתם בה לאחרונה.',
      ],
      [
        'דונו ביתרונות ובחסרונות של עבודה מהבית בחברות מודרניות.',
        'הסבירו כיצד חקלאות עירונית על גגות תורמת גם לסביבה וגם לבניין עצמו.',
        'הציגו פתרונות תחבורה משותפת לאזורי תעשייה ועבודה צפופים.',
        'כיצד ניתן לשמר מבנים היסטוריים כמרכזים חיים עבור הקהילה?',
      ],
      [
        'האם לדעתכם תחבורה ציבורית צריכה להיות חינמית בערים גדולות? נמקו.',
        'אילו כללי שקיפות ואתיקה נדרשים בעת שימוש בנתונים רפואיים למחקר?',
        'מדוע חשוב להבחין בין מתאם סטטיסטי לסיבתיות ישירה במחקר אקדמי?',
        'איזה תפקיד יש לתכנון עירוני ירוק בהתמודדות עם עומסי חום בקיץ?',
      ],
    ],
    bullets: [
      ['תשובה ישירה ודוגמה מוחשית', 'פרט אישי קצר', 'מילות קישור טבעיות'],
      ['מבנה לוגי ואוצר מילים הולם', 'דוגמאות מוחשיות', 'סיכום קצר'],
      ['נימוק מאוזן ומסקנה ברורה', 'מענה הוגן לטענת נגד', 'הסתייגויות וניואנסים'],
    ],
    criteria: [
      ['שטף דיבור', 'בהירות'],
      ['אוצר מילים', 'דקדוק'],
      ['לכידות', 'הגייה ואינטונציה'],
    ],
  },
};
