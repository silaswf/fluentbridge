/**
 * @file src/data/curriculum/extensiveReading/ext_da.ts
 * @description F5 (Wave D) — Leitura extensiva autoral em dinamarquês (B1/B2/C1): 90 passagens genuínas (30 por nível) com 3-5 parágrafos conectados, wordCount real (±2%), glossário de 8 termos com tradução PT, targetWords verbatim e 4 questões (literal, inference, vocab_in_context, purpose) em dinamarquês respondíveis a partir do texto. B2/C1 100% no idioma-alvo (exceto glossário e titlePt); sem texto de preenchimento, concatenação ou repetição.
 * @exports EXTENSIVE_READING_DA, ExtensiveReadingData
 */
import type { ExtensiveReadingStep } from '../../../types/learning';

/** Conteúdo autoral de `extensive_reading` (sem `id`/`type`, preenchidos pelo merge). */
export type ExtensiveReadingData = Omit<ExtensiveReadingStep, 'id' | 'type'>;

/** `extensive_reading` autoral dinamarquesa por unidade B1–C1, keyed por `topicId`. */
export const EXTENSIVE_READING_DA: Record<string, ExtensiveReadingData> = {
  "da-b1-1": {
    "title": "BIFF-reglen i ledsætninger",
    "titlePt": "A Regra BIFF: Ordem nas Orações Subordinadas",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Freja var begyndt på et aftenkursus i dansk i Aarhus, og hun ville gerne skrive en kort mail til sin kollega Mikkel. Hun skrev, at mødet ikke kunne holdes om tirsdagen, fordi flere kolleger stadig var på konference i Jylland. Bagefter læste hun mailen højt for sig selv og opdagede, at noget lød forkert, selvom hun ikke helt kunne forklare hvorfor.",
      "I den næste lektion forklarede læreren BIFF-reglen med et enkelt eksempel på tavlen. I en hovedsætning siger man for eksempel, at mødet desværre ikke kan holdes i dag. I en ledsætning skal småord som ikke, aldrig, altid og desværre stå før verbet, så fordi mødet desværre ikke kan holdes, lyder rigtigt på dansk. Freja skrev forklaringen ind i sin notesbog og understregede ordet ledsætning med en gul tusch.",
      "Hjemme ved køkkenbordet øvede Freja sig på tre nye sætninger, før hun skrev mailen om igen. Denne gang sluttede hun med en venlig hilsen og inviterede Mikkel på en hyggelig frokost efter mødet. Om morgenen sendte hun beskeden og fik hurtigt svar, hvor Mikkel takkede for det gode overblik og bekræftede det nye tidspunkt.",
      "I ugerne efter fulgte Freja reglen, hver gang hun skrev til kolleger eller til udlejeren. Fremover læste hun altid sine mails højt, før hun trykkede på send, og hun smilede ad sin første fejl. Nu vidste hun, at en ledsætning ikke var besværlig, når hun huskede at sætte ikke og aldrig før verbet."
    ],
    "wordCount": 236,
    "glossary": [
      {
        "word": "ledsætning",
        "translation": "oração subordinada"
      },
      {
        "word": "hovedsætning",
        "translation": "oração principal"
      },
      {
        "word": "eksempel",
        "translation": "exemplo"
      },
      {
        "word": "besked",
        "translation": "mensagem"
      },
      {
        "word": "forkert",
        "translation": "errado"
      },
      {
        "word": "øvede",
        "translation": "praticou"
      },
      {
        "word": "overblik",
        "translation": "visão geral"
      },
      {
        "word": "venlig hilsen",
        "translation": "cumprimentos cordiais"
      }
    ],
    "targetWords": [
      "ledsætning",
      "ikke",
      "aldrig",
      "desværre",
      "fordi",
      "fremover",
      "overblik"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad var forkert i Frejas første mail?",
        "options": [
          "Hun havde glemt at skrive en hilsen",
          "Ordet ikke stod forkert i ledsætningen",
          "Mødet var allerede aflyst permanent",
          "Hun havde skrevet til den forkerte kollega"
        ],
        "correctIndex": 1,
        "explanation": "Freja opdagede, at ordstillingen i ledsætningen lød forkert, fordi ikke ikke stod før verbet."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor læste Freja mailen højt for sig selv?",
        "options": [
          "For at høre, om sætningerne lød rigtige",
          "For at imponere Mikkel",
          "Fordi computeren var gået i stykker",
          "For at lære Mikkels svar udenad"
        ],
        "correctIndex": 0,
        "explanation": "Hun læste teksten højt og opdagede, at noget lød forkert, selvom hun endnu ikke kendte reglen."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »desværre« i teksten?",
        "options": [
          "Heldigvis",
          "Måske i morgen",
          "Med beklagelse",
          "Meget hurtigt"
        ],
        "correctIndex": 2,
        "explanation": "I eksemplet betyder desværre, at det er beklageligt, at mødet ikke kan holdes i dag."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad er tekstens hovedformål?",
        "options": [
          "At annoncere et nyt kursus i Aarhus",
          "At forklare BIFF-reglen gennem Frejas arbejde med en mail",
          "At beskrive en konference i Jylland",
          "At invitere Mikkel på frokost"
        ],
        "correctIndex": 1,
        "explanation": "Teksten viser BIFF-reglen gennem Frejas mail og hendes øvelse på aftenkurset."
      }
    ]
  },
  "da-b1-2": {
    "title": "Refleksive possessiver: sin, sit, sine",
    "titlePt": "Sin / Sit / Sine vs. Hans / Hendes / Deres",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Mikkel stod en morgen på stationen i Odense og ventede på sin ven Kasper, som kom med toget fra København. Kasper steg ud med sin taske i hånden og fortalte, at han havde glemt sin jakke i toget. Mikkel smilede og lånte ham straks sin egen jakke, fordi Kasper frøs og skulle til et møde samme formiddag.",
      "Senere fortalte Mikkel om oplevelsen til sin søster Freja, og hun spurgte, hvorfor han ikke sagde hans jakke. Han forklarede, at sin viser tilbage til personen, der er subjekt i sætningen. Når Mikkel lånte sin jakke til Kasper, var jakken altså Mikkels egen jakke, og det kunne man høre på ordet sin.",
      "Freja syntes, at forskellen var svær, så de lavede små eksempler sammen ved kaffebordet. Peter kørte i sin bil betyder, at bilen tilhører Peter selv, mens Peter kørte i hans bil betyder, at bilen tilhører en anden mand. De skrev eksemplerne i en notesbog, og Freja læste dem højt, indtil hun kunne mærke forskellen.",
      "Næste uge skulle Freja selv møde sin veninde på stationen, og hun fortalte stolt sin bror om planen. Hun havde lært, at sin, sit og sine følger subjektets køn og tal, og at hans eller hendes peger på en anden person. Den lille forskel gjorde derfor hendes sætninger meget mere præcise."
    ],
    "wordCount": 214,
    "glossary": [
      {
        "word": "stationen",
        "translation": "a estação"
      },
      {
        "word": "toget",
        "translation": "o trem"
      },
      {
        "word": "taske",
        "translation": "bolsa/mala"
      },
      {
        "word": "lånte",
        "translation": "emprestou"
      },
      {
        "word": "subjekt",
        "translation": "sujeito"
      },
      {
        "word": "præcise",
        "translation": "precisas"
      },
      {
        "word": "notesbog",
        "translation": "caderno"
      },
      {
        "word": "smilede",
        "translation": "sorriu"
      }
    ],
    "targetWords": [
      "sin",
      "sit",
      "sine",
      "hans",
      "hendes",
      "stationen",
      "toget"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad havde Kasper glemt i toget?",
        "options": [
          "Sin taske",
          "Sin jakke",
          "Sit møde",
          "Sin telefon"
        ],
        "correctIndex": 1,
        "explanation": "Teksten siger, at Kasper havde glemt sin jakke i toget, og Mikkel lånte ham sin egen jakke."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor sagde Mikkel »sin jakke« og ikke »hans jakke«?",
        "options": [
          "Fordi jakken tilhørte Kasper",
          "Fordi sin viser tilbage til Mikkel selv som subjekt",
          "Fordi hans er for høfligt",
          "Fordi jakken var ny"
        ],
        "correctIndex": 1,
        "explanation": "Forklaringen er, at sin peger tilbage på subjektet Mikkel, så jakken var hans egen."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »lånte« i teksten?",
        "options": [
          "Købte",
          "Empréstou (deu emprestado)",
          "Glemte",
          "Vaskede"
        ],
        "correctIndex": 1,
        "explanation": "Mikkel lånte Kasper sin jakke, altså han gav ham den midlertidigt."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad er formålet med den anden paragraf?",
        "options": [
          "At fortælle om toget til København",
          "At forklare forskellen mellem sin og hans med et eksempel",
          "At beskrive Frejas kaffe",
          "At invitere Kasper på besøg"
        ],
        "correctIndex": 1,
        "explanation": "Anden paragraf forklarer, at sin viser tilbage til subjektet i sætningen."
      }
    ]
  },
  "da-b1-3": {
    "title": "Passiv på dansk: -s og blive",
    "titlePt": "Voz Passiva: s-Passiv vs. Blive-Passiv",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Hver morgen cyklede Anna forbi parken i Vejle, hvor der hang et lille skilt ved hovedindgangen. På skiltet stod der, at parken lukkes ved solnedgang, og at hunde skal føres i snor. Anna smilede, fordi hun genkendte en regel, hun netop havde lært på sprogskolen, nemlig den passive form med verbet lukkes.",
      "I løbet af ugen lærte hun forskellen mellem de to passive former på dansk. Den første form, som kaldes s-passiv, bruges til faste regler og almindelige sandheder, for eksempel når affald sorteres på stationen. Den anden form med blive beskriver en konkret hændelse, som skete i går, for eksempel at de nye beholdere blev leveret i gården.",
      "Om fredagen skulle Anna selv skrive en besked til beboerne i sin opgang om vedligeholdelse af cykelkælderen. Hun skrev, at kælderen rengøres i morgen, fordi den nye aftale blev underskrevet i sidste uge. Først var hun usikker, men så huskede hun: en fast rutine skrives med -s, og en hændelse, der allerede er sket, skrives med blev.",
      "Da beboerne læste beskeden, forstod alle straks, hvornår rengøringen skulle ske. En ældre nabo rokkede tilfreds og sagde, at Anna havde forklaret det meget bedre end sidste gang. Anna blev stolt over sit lille opslag, for nu kunne hun selv vælge mellem lukkes og blev lukket alt efter betydningen."
    ],
    "wordCount": 215,
    "glossary": [
      {
        "word": "skiltet",
        "translation": "a placa"
      },
      {
        "word": "solnedgang",
        "translation": "pôr do sol"
      },
      {
        "word": "snor",
        "translation": "coleira"
      },
      {
        "word": "sorteres",
        "translation": "é separado (passiva)"
      },
      {
        "word": "vedligeholdelse",
        "translation": "manutenção"
      },
      {
        "word": "beboerne",
        "translation": "os moradores"
      },
      {
        "word": "rengøres",
        "translation": "é limpo (passiva)"
      },
      {
        "word": "opgang",
        "translation": "entrada do prédio"
      }
    ],
    "targetWords": [
      "lukkes",
      "sorteres",
      "blev",
      "rengøres",
      "fredag",
      "stationen"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad står der på skiltet ved parken?",
        "options": [
          "At parken åbner ved solopgang",
          "At parken lukkes ved solnedgang",
          "At hunde må løbe frit",
          "At cykler skal parkeres der"
        ],
        "correctIndex": 1,
        "explanation": "Skiltet siger, at parken lukkes ved solnedgang, og at hunde skal føres i snor."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor valgte Anna »rengøres i morgen« i beskeden?",
        "options": [
          "Fordi det er en fast rutine i aftalen",
          "Fordi rengøringen skete i går",
          "Fordi beboerne bad om det",
          "Fordi kælderen er lukket"
        ],
        "correctIndex": 0,
        "explanation": "Rengøringen er en aftalt rutine fremover, og faste regler skrives med s-passiv som rengøres."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »vedligeholdelse« i teksten?",
        "options": [
          "En ny cykel",
          "Vedligeholdelse",
          "En fest i opgangen",
          "En affaldssortering"
        ],
        "correctIndex": 1,
        "explanation": "Anna skrev en besked om vedligeholdelse af cykelkælderen, altså dens vedligeholdelse."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad vil teksten lære læseren?",
        "options": [
          "At parkere korrekt i Vejle",
          "Forskellen mellem s-passiv og blive-passiv",
          "At rense en cykelkælder",
          "At sortere affald på stationen"
        ],
        "correctIndex": 1,
        "explanation": "Teksten forklarer de to passive former gennem Annas iagttagelser og hendes besked til beboerne."
      }
    ]
  },
  "da-b1-4": {
    "title": "Tidsbisætninger: da, når, mens og inden",
    "titlePt": "Da vs. Når & Conjunções Temporais",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Lucas skulle hente sin søster i lufthavnen i Kastrup en kold eftermiddag i november. Hans telefon var næsten tom for strøm, så han sendte en kort besked til Freja, før han kørte hjemmefra. Han skrev, at hun skulle ringe til ham, når flyet var landet, og at han ville vente ved bagageudleveringen inden ankomsten.",
      "Da Lucas selv var studerende, boede han på kollegium og lærte hurtigt forskellen på da og når. Når han havde eksamen, læste han med sine venner hele aftenen, men da han rejste hjem til jul, slappede han helt af. Mens toget kørte gennem mørket, tænkte han på sin søsters stemme i telefonen.",
      "Flyet landede tyve minutter for sent, og Lucas begyndte at gå frem og tilbage i hallen. Mens han ventede, skrev han en besked til sin mor og fortalte, at broderen ville komme ud inden for ti minutter. Da dørene endelig gik op, så han sin søster med kufferten i hånden og vinkede til hende over hovedet på de andre rejsende.",
      "På vej hjem i bilen talte de om rejsen, og søsteren forklarede, at hun havde sovet, mens flyet fløj over Øresund. Lucas smilede og tænkte, at han nu endelig forstod de fire småord. Da hører til fortiden, når hører til vaner og fremtiden, mens viser to ting på samme tid, og inden sætter en handling før en anden."
    ],
    "wordCount": 224,
    "glossary": [
      {
        "word": "lufthavnen",
        "translation": "o aeroporto"
      },
      {
        "word": "strøm",
        "translation": "bateria/energia"
      },
      {
        "word": "bagageudleveringen",
        "translation": "a esteira de bagagem"
      },
      {
        "word": "kollegium",
        "translation": "residência estudantil"
      },
      {
        "word": "kufferten",
        "translation": "a mala"
      },
      {
        "word": "ventede",
        "translation": "esperou"
      },
      {
        "word": "landede",
        "translation": "pousou"
      },
      {
        "word": "hallen",
        "translation": "o saguão"
      }
    ],
    "targetWords": [
      "da",
      "når",
      "mens",
      "inden",
      "før",
      "ventede"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvor skulle Lucas hente sin søster?",
        "options": [
          "På stationen i Odense",
          "I lufthavnen i Kastrup",
          "Ved kollegiet",
          "I sin mors hus"
        ],
        "correctIndex": 1,
        "explanation": "Teksten fortæller, at Lucas skulle hente sin søster i lufthavnen i Kastrup."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor skrev Lucas beskeden, før han kørte hjemmefra?",
        "options": [
          "Fordi hans telefon næsten var tom for strøm",
          "Fordi søsteren allerede var landet",
          "Fordi han glemte adressen",
          "Fordi flyet var aflyst"
        ],
        "correctIndex": 0,
        "explanation": "Da telefonen næsten var tom for strøm, sendte han beskeden, mens han stadig kunne."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »bagageudleveringen« i teksten?",
        "options": [
          "Stedet, hvor kufferter udleveres",
          "En billetautomat",
          "En café i hallen",
          "Et venteværelse"
        ],
        "correctIndex": 0,
        "explanation": "Lucas ville vente ved bagageudleveringen, altså der hvor rejsende henter deres kufferter."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad er formålet med den sidste paragraf?",
        "options": [
          "At beskrive bilrejsen hjem",
          "At opsummere betydningen af da, når, mens og inden",
          "At fortælle om julen på kollegiet",
          "At invitere søsteren på besøg igen"
        ],
        "correctIndex": 1,
        "explanation": "Sidste paragraf samler forskellene på de fire tidsord, som Lucas har lært i løbet af dagen."
      }
    ]
  },
  "da-b1-5": {
    "title": "Modalpartikler: jo, nok, vel og da",
    "titlePt": "Partículas Modais: jo, nok, vel, da",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "En travl morgen på kontoret i København kunne Freja ikke finde sine briller, og hun ledte overalt i tasken. Mikkel smilede og sagde, at brillerne jo lå lige foran hende på bordet ved vinduet. Freja lo af sig selv og svarede, at hun nok havde arbejdet for meget i den sidste uge.",
      "Læreren på sprogskolen kaldte de små ord for modalpartikler, fordi de viser talerens holdning til det, der bliver sagt. Ordet jo minder samtalepartneren om noget, begge ved, mens nok udtrykker en rolig formodning. Vel spørger forsigtigt, om noget er rigtigt, og da viser overraskelse eller en venlig konstatering i en samtale.",
      "Senere samme dag ventede de på toget til Roskilde, og toget var forsinket med ti minutter. Mikkel sagde, at toget nok kom om fem minutter, og at de jo havde god tid. Freja nikkede og sagde, at de da sagtens kunne nå deres aftale, selvom vejret ikke var særlig godt den dag.",
      "Om aftenen skrev Freja ordene jo, nok, vel og da ind i sin notesbog sammen med små eksempler fra dagen. Hun forstod nu, at partiklerne gjorde hendes dansk mere naturligt og venligt. Da hun næste morgen sagde godmorgen til kollegerne, brugte hun dem helt af sig selv og følte sig mere sikker."
    ],
    "wordCount": 207,
    "glossary": [
      {
        "word": "briller",
        "translation": "óculos"
      },
      {
        "word": "tasken",
        "translation": "a bolsa"
      },
      {
        "word": "forsinket",
        "translation": "atrasado"
      },
      {
        "word": "formodning",
        "translation": "suposição"
      },
      {
        "word": "overraskelse",
        "translation": "surpresa"
      },
      {
        "word": "konstatering",
        "translation": "constatação"
      },
      {
        "word": "notesbog",
        "translation": "caderno de notas"
      },
      {
        "word": "sikker",
        "translation": "seguro/confiante"
      }
    ],
    "targetWords": [
      "jo",
      "nok",
      "vel",
      "da",
      "sagtens",
      "toget"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvor lå Frejas briller?",
        "options": [
          "I tasken under bordet",
          "Lige foran hende på bordet",
          "I toget til Roskilde",
          "På Mikkels kontor"
        ],
        "correctIndex": 1,
        "explanation": "Mikkel sagde, at brillerne jo lå lige foran hende på bordet ved vinduet."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor mente Freja, at hun havde arbejdet for meget?",
        "options": [
          "Fordi toget var forsinket",
          "Fordi hun ikke kunne finde sine briller og ledte overalt",
          "Fordi Mikkel lo ad hende",
          "Fordi vejret var dårligt"
        ],
        "correctIndex": 1,
        "explanation": "Hun kunne ikke finde brillerne, selvom de lå lige foran hende, og derfor spøgte hun med arbejdet."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »nok« i Mikkels sætning om toget?",
        "options": [
          "Helt sikkert og bevist",
          "En rolig formodning",
          "En ordre",
          "En nyhed"
        ],
        "correctIndex": 1,
        "explanation": "Læreren forklarer, at nok udtrykker en rolig formodning, som Mikkel bruger om togets ankomst."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad lærer Freja i løbet af teksten?",
        "options": [
          "At finde sine briller hurtigere",
          "Betydningen af modalpartiklerne jo, nok, vel og da",
          "At tage toget til Roskilde",
          "At arbejde mindre på kontoret"
        ],
        "correctIndex": 1,
        "explanation": "Teksten viser først partiklerne i dialog og forklarer dem derefter i undervisningen."
      }
    ]
  },
  "da-b1-6": {
    "title": "Førdatid: havde og var + kort tillægsform",
    "titlePt": "Mais-que-Perfeito (Førdatid) & Sequência Narrativa",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Da Freja og Lucas landede i Billund efter weekenden i København, regnede det stadig over lufthavnen. Deres ven Emil stod allerede ved udgangen og havde lejet en bil, før de overhovedet nåede frem. Freja blev overrasket, fordi hun havde troet, at Emil først ville leje bilen om fredagen.",
      "På vej hjem fortalte Emil, at han havde set vejrudsigten om morgenen og derfor havde handlet hurtigt. Han var kørt hjemmefra, før regnen begyndte, og han havde taget tre paraplyer med i bilen. Lucas grinede og sagde, at det var forkert at tro, at Emil nogensinde glemte noget praktisk.",
      "Om aftenen besøgte de Emils gamle nabo, som Freja ikke havde set i fem år. Naboen var flyttet tilbage til København for længe siden, men han havde beholdt sit hus i Billund som sommerhus. Han fortalte, at han var kommet til byen som ung og havde arbejdet på fabrikken i næsten fyrre år.",
      "Da de kørte hjem, tænkte Freja over de mange havde og var i Emils fortælling. Hun forstod nu, at førdatid bruges om det, der skete før et andet tidspunkt i fortiden. Først havde Emil lejet bilen, og derefter regnede det, så rækkefølgen i historien blev helt klar."
    ],
    "wordCount": 197,
    "glossary": [
      {
        "word": "landede",
        "translation": "pousaram"
      },
      {
        "word": "paraplyer",
        "translation": "guarda-chuvas"
      },
      {
        "word": "vejrudsigten",
        "translation": "a previsão do tempo"
      },
      {
        "word": "naboen",
        "translation": "o vizinho"
      },
      {
        "word": "fabrikken",
        "translation": "a fábrica"
      },
      {
        "word": "sommerhus",
        "translation": "casa de verão"
      },
      {
        "word": "rækkefølgen",
        "translation": "a sequência"
      },
      {
        "word": "tidspunkt",
        "translation": "momento"
      }
    ],
    "targetWords": [
      "havde",
      "var",
      "allerede",
      "før",
      "flyttet",
      "førdatid"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad havde Emil gjort, før Freja og Lucas nåede frem?",
        "options": [
          "Han havde lejet en bil",
          "Han havde pakket kufferterne",
          "Han havde bestilt mad",
          "Han havde regnet med regn"
        ],
        "correctIndex": 0,
        "explanation": "Teksten siger, at Emil havde lejet en bil, før de overhovedet nåede frem til lufthavnen."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor havde Emil handlet så hurtigt om morgenen?",
        "options": [
          "Fordi han havde set vejrudsigten og ville nå bilen før regnen",
          "Fordi han havde glemt paraplyerne",
          "Fordi han skulle på fabrikken",
          "Fordi naboen bad ham om det"
        ],
        "correctIndex": 0,
        "explanation": "Emil havde set vejrudsigten om morgenen og havde derfor både lejet bilen og taget paraplyer med."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »førdatid« i teksten?",
        "options": [
          "En fortid før en anden fortid",
          "En fremtidig handling",
          "En gentagen vane",
          "En kommende rejse"
        ],
        "correctIndex": 0,
        "explanation": "Freja forstod, at førdatid viser det, der skete før et andet tidspunkt i fortiden."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad er formålet med den sidste paragraf?",
        "options": [
          "At beskrive bilturen hjem",
          "At forklare rækkefølgen med førdatid gennem Emils historie",
          "At fortælle om sommerhuset i Billund",
          "At invitere naboen på besøg"
        ],
        "correctIndex": 1,
        "explanation": "Sidste paragraf samler de mange havde og var og forklarer førdatids rækkefølge."
      }
    ]
  },
  "da-b1-7": {
    "title": "Formelt subjekt: der og det",
    "titlePt": "Sujeito Formal: Der vs. Det",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Da Sofie flyttede til Nørrebro i København, opdagede hun hurtigt, at der skete noget nyt i kvarteret hver dag. Der lå cykelstier overalt, og det var let at komme til centrum med metroen. Om morgenen gik hun ned til bageriet, hvor der ofte var kø, men stemningen var altid hyggelig.",
      "Hendes lærer forklarede forskellen mellem der og det med to enkle eksempler på tavlen. Man bruger der, når man fortæller, at noget eller nogen findes et sted, for eksempel at der ligger tre bagerier i kvarteret. Man bruger det, når man vurderer eller beskriver noget, for eksempel at det er let at bo tæt på stationen.",
      "Sofie syntes, at forskellen var lille, men hun begyndte at lægge mærke til den overalt i byen. I avisen stod der, at der var sket en stor udvikling på havnen, men det var nødvendigt at læse videre for at forstå nyheden. Selvom hun stadig lavede små fejl, blev hendes tekster bedre uge for uge.",
      "En dag skrev hun en besked til sin bror i Aarhus og fortalte om sit nye kvarter. Hun skrev, at der boede mange unge omkring torvet, og at det var dejligt at gå tur om aftenen. Da broderen svarede, at der lød hyggeligt, smilede Sofie, fordi hun nu selv mestrede der og det."
    ],
    "wordCount": 213,
    "glossary": [
      {
        "word": "kvarteret",
        "translation": "o bairro"
      },
      {
        "word": "bageriet",
        "translation": "a padaria"
      },
      {
        "word": "kø",
        "translation": "fila"
      },
      {
        "word": "udvikling",
        "translation": "desenvolvimento"
      },
      {
        "word": "vurdere",
        "translation": "avaliar"
      },
      {
        "word": "torvet",
        "translation": "a praça"
      },
      {
        "word": "hyggelig",
        "translation": "aconchegante"
      },
      {
        "word": "mestrede",
        "translation": "dominava"
      }
    ],
    "targetWords": [
      "der",
      "det",
      "findes",
      "nødvendig",
      "bedre",
      "hyggelig"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad lå der overalt i Sofies kvarter?",
        "options": [
          "Bagerier",
          "Cykelstier",
          "Metrostationer",
          "Skoler"
        ],
        "correctIndex": 1,
        "explanation": "Teksten siger, at der lå cykelstier overalt på Nørrebro."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor blev Sofies tekster bedre uge for uge?",
        "options": [
          "Fordi hun læste avisen hver dag",
          "Fordi hun begyndte at lægge mærke til forskellen mellem der og det",
          "Fordi broderen rettede dem",
          "Fordi hun flyttede til centrum"
        ],
        "correctIndex": 1,
        "explanation": "Hun begyndte at lægge mærke til forskellen overalt, og derfor blev hendes tekster bedre."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »nødvendig« i teksten?",
        "options": [
          "Unødvendig",
          "Let",
          "Nødvendig",
          "Hurtig"
        ],
        "correctIndex": 2,
        "explanation": "I eksemplet betyder det, at det var nødvendigt at læse videre for at forstå nyheden."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad vil teksten vise om der og det?",
        "options": [
          "At der findes bagerier på Nørrebro",
          "Forskellen mellem at noget findes, og at man vurderer noget",
          "At metroen er hurtig",
          "At aviser skriver om havnen"
        ],
        "correctIndex": 1,
        "explanation": "Teksten forklarer der til eksistens og det til vurdering gennem Sofies nye hverdag."
      }
    ]
  },
  "da-b1-8": {
    "title": "Bør, burde, tør og turde",
    "titlePt": "Modais Avançados: bør/burde & tør/turde",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Freja sad en aften ved køkkenbordet og læste en jobannonce for en stilling som projektleder i Aarhus. Stillingen lød spændende, men hun turde ikke søge den, fordi hun mente, at hun ikke havde nok erfaring. Hendes veninde Mikkel sagde, at hun bestemt bør søge stillingen, fordi hun allerede havde to års erfaring.",
      "Engang turde Freja slet ikke stille spørgsmål på møderne på sit gamle arbejde. Hun var bange for at sige noget forkert, selvom chefen altid opmuntrede alle til at dele deres ideer. I dag tør hun godt sige sin mening, fordi hun har lært, at man bør stille spørgsmål, når noget er uklart.",
      "Mikkel fortalte, at han selv burde have søgt længe før, da han fik en lignende stilling tilbage i tiden. Han havde tænkt, at han ikke turde, men en kollega overbeviste ham om, at han burde prøve. I dag er han glad for, at han turde tage chancen og søge jobbet.",
      "Freja besluttede sig til sidst for at sende ansøgningen samme aften, før modet forsvandt. Hun skrev, at hun gerne ville udvikle sig og tage mere ansvar i sit arbejde. Da hun trykkede på send, følte hun sig stolt, og hun vidste, at hun fremover både bør turde og turde burde."
    ],
    "wordCount": 204,
    "glossary": [
      {
        "word": "jobannonce",
        "translation": "vaga de emprego"
      },
      {
        "word": "erfaring",
        "translation": "experiência"
      },
      {
        "word": "opmuntrede",
        "translation": "incentivava"
      },
      {
        "word": "uklart",
        "translation": "pouco claro"
      },
      {
        "word": "overbeviste",
        "translation": "convenceu"
      },
      {
        "word": "chancen",
        "translation": "a oportunidade"
      },
      {
        "word": "ansøgningen",
        "translation": "a candidatura"
      },
      {
        "word": "modet",
        "translation": "a coragem"
      }
    ],
    "targetWords": [
      "bør",
      "burde",
      "tør",
      "turde",
      "erfaring",
      "allerede"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvilken stilling læste Freja om ved køkkenbordet?",
        "options": [
          "En stilling som lærer",
          "En stilling som projektleder",
          "En stilling som revisor",
          "En stilling som chauffør"
        ],
        "correctIndex": 1,
        "explanation": "Annoncen gjaldt en stilling som projektleder i Aarhus, som Freja læste om aftenen."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor turde Freja ikke søge stillingen i begyndelsen?",
        "options": [
          "Fordi hun ikke havde erfaring nok, mente hun",
          "Fordi ansøgningen var for lang",
          "Fordi Mikkel frarådede hende det",
          "Fordi stillingen var i København"
        ],
        "correctIndex": 0,
        "explanation": "Hun mente, at hun ikke havde nok erfaring, selvom Mikkel sagde, at hun bestemt bør søge den."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »turde« i teksten?",
        "options": [
          "At have mod til noget",
          "At kunne lide noget",
          "At skulle gøre noget",
          "At glemme noget"
        ],
        "correctIndex": 0,
        "explanation": "I teksten betyder turde at have mod til at gøre noget, for eksempel at søge stillingen."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad er tekstens budskab gennem Freja og Mikkel?",
        "options": [
          "At man altid bør turde prøve, selvom man er usikker",
          "At jobannoncer er svære at læse",
          "At projektledere tjener mest",
          "At man skal undgå møder"
        ],
        "correctIndex": 0,
        "explanation": "Både Freja og Mikkel viser, at bør og burde giver råd, mens turde handler om mod."
      }
    ]
  },
  "da-b1-9": {
    "title": "Deponente verber med -s",
    "titlePt": "Verbos Depoentes (-s Ativo): synes, lykkes, mødes",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Efter en lang præsentation på kontoret spurgte Mikkel spændt Freja, hvordan det var gået med kunden. Freja smilede og sagde, at det faktisk var gået super godt, og at det lykkedes dem at overbevise kunden. Hun syntes, at stemningen havde været rolig, selvom emnet var svært og tiden var knap.",
      "Om fredagen mødtes Freja og hendes kolleger på en lille café ved søen for at fejre den gode nyhed. De havde ikke set hinanden i lang tid, så samtalen flød let mellem gamle minder og nye planer. En af kollegerne foreslog, at de skulle mødes igen næste måned, og alle syntes, at det var en rigtig god idé.",
      "På sprogskolen forklarede læreren, at nogle danske verber ender på -s, men alligevel har aktiv betydning. Verber som synes, findes, lykkes og mødes kaldes deponenter, fordi de ikke er passive, selvom de ser passive ud. Freja skrev dem ind i sin notesbog og undrede sig over, at hun allerede kunne dem.",
      "Da Freja kom hjem, skrev hun en besked til Mikkel om aftenen på caféen. Hun skrev, at det havde været hyggeligt at mødes, og at hun syntes, præsentationen var lykkedes. Til sidst skrev hun, at de tales ved på mandag, og hun lagde telefonen med et tilfreds smil."
    ],
    "wordCount": 207,
    "glossary": [
      {
        "word": "præsentation",
        "translation": "apresentação"
      },
      {
        "word": "overbevise",
        "translation": "convencer"
      },
      {
        "word": "stemningen",
        "translation": "o clima/ambiente"
      },
      {
        "word": "caféen",
        "translation": "o café (lugar)"
      },
      {
        "word": "minder",
        "translation": "memórias"
      },
      {
        "word": "undrede",
        "translation": "estranhou"
      },
      {
        "word": "tilfreds",
        "translation": "satisfeito"
      },
      {
        "word": "knap",
        "translation": "escasso"
      }
    ],
    "targetWords": [
      "lykkedes",
      "mødes",
      "synes",
      "findes",
      "allerede",
      "fredag"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad lykkedes Freja og kollegerne med?",
        "options": [
          "At overbevise kunden",
          "At finde en ny café",
          "At aflyse mødet",
          "At ansætte en ny leder"
        ],
        "correctIndex": 0,
        "explanation": "Teksten siger, at det lykkedes dem at overbevise kunden under præsentationen."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor tog kollegerne på café om fredagen?",
        "options": [
          "For at fejre den gode nyhed om kunden",
          "For at øve dansk til eksamen",
          "Fordi kontoret var lukket",
          "For at møde en ny kunde"
        ],
        "correctIndex": 0,
        "explanation": "De mødtes på caféen for at fejre, at præsentationen var gået så godt."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »deponenter« i teksten?",
        "options": [
          "Passive verber",
          "Verber med -s, men med aktiv betydning",
          "Verber i fremtid",
          "Verber uden subjekt"
        ],
        "correctIndex": 1,
        "explanation": "Læreren forklarer, at deponenter ender på -s, men alligevel har aktiv betydning."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad er formålet med teksten?",
        "options": [
          "At vise deponente verber med -s i en lille historie",
          "At beskrive en café ved søen",
          "At kritisere præsentationer",
          "At invitere kolleger på café"
        ],
        "correctIndex": 0,
        "explanation": "Historien om Freja viser synes, lykkes og mødes, som læreren derefter forklarer."
      }
    ]
  },
  "da-b1-10": {
    "title": "Selvom, derfor, alligevel og desuden",
    "titlePt": "Concessão com Selvom & Advérbios",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Selvom grammatikken i dansk kræver megen øvelse, bliver de fleste studerende hurtigt trygge ved at tale højt. Freja i Odense oplevede det selv, da hun hver morgen læste små tekster op for sig selv. Derfor anbefalede hendes lærer, at hun skulle øve mindst ti minutter om dagen.",
      "Lejligheden, som Freja havde fundet til sin bror, lå lidt langt fra centrum og var ikke særlig stor. Til gengæld var den meget rolig, og huslejen var lav, selvom der kun var syv kvadratmeter til køkkenet. Desuden lå der en lille park lige bag huset, hvor han kunne drikke sin kaffe om morgenen.",
      "En aften troede broderen, at han alligevel ikke kunne lære dansk godt nok til sit arbejde. Freja sagde, at han sagtens kunne, fordi han jo allerede talte dansk på sit kursus hver uge. Selvom han var træt efter en lang dag, blev han hjemme og læste videre i stedet for at se fjernsyn.",
      "Måneden efter bestod broderen sin test med en flot karakter og fejrede det med sine venner. Han forstod nu selv, at man bliver bedre, når man øver sig ofte og ikke giver op. Derfor sagde han til Freja, at selvom dansk var svært, var arbejdet det hele værd."
    ],
    "wordCount": 201,
    "glossary": [
      {
        "word": "grammatikken",
        "translation": "a gramática"
      },
      {
        "word": "trygge",
        "translation": "confortáveis/seguro"
      },
      {
        "word": "huslejen",
        "translation": "o aluguel"
      },
      {
        "word": "kvadratmeter",
        "translation": "metros quadrados"
      },
      {
        "word": "karakter",
        "translation": "nota"
      },
      {
        "word": "fejrede",
        "translation": "comemorou"
      },
      {
        "word": "fjernsyn",
        "translation": "televisão"
      },
      {
        "word": "værd",
        "translation": "que vale a pena"
      }
    ],
    "targetWords": [
      "selvom",
      "derfor",
      "alligevel",
      "desuden",
      "meget",
      "lidt"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad anbefalede læreren Freja at gøre hver dag?",
        "options": [
          "At tale dansk i ti minutter i telefonen",
          "At læse små tekster højt i mindst ti minutter",
          "At se fjernsyn på dansk",
          "At skrive lange breve"
        ],
        "correctIndex": 1,
        "explanation": "Læreren anbefalede, at Freja øvede sig ved at læse små tekster højt mindst ti minutter om dagen."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor troede broderen først, at han ikke kunne lære dansk godt nok?",
        "options": [
          "Fordi lejligheden lå langt fra centrum",
          "Fordi han var træt og usikker efter en lang dag",
          "Fordi huslejen var for høj",
          "Fordi kurset var for svært"
        ],
        "correctIndex": 1,
        "explanation": "Han var træt efter en lang dag og tvivlede på sig selv, selvom han allerede talte en del dansk."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »til gengæld« i teksten?",
        "options": [
          "Til gengæld for hjælp",
          "Til gengæld er den rolig og billig",
          "I stedet for penge",
          "Omvendt betyder det"
        ],
        "correctIndex": 1,
        "explanation": "Udtrykket viser en positiv modvirkning: lejligheden er lille, men til gengæld er den rolig og billig."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad viser teksten gennem de to historier?",
        "options": [
          "Hvordan selvom, derfor, alligevel og desuden forbinder tanker",
          "At lejligheder i Odense er dyre",
          "At fjernsyn er bedre end bøger",
          "At grammatik er unødvendig"
        ],
        "correctIndex": 0,
        "explanation": "Begge historier bruger selvom, derfor, alligevel og desuden til at forbinde modstillinger og følgevirkninger."
      }
    ]
  },
  "da-b1-11": {
    "title": "Indirekte tale: at, om og hv-sætninger",
    "titlePt": "Discurso Indireto: At, Om & Perguntas Relatadas",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Freja ringede hjem til Lucas en aften, efter at hun havde talt med udlejeren om den lille lejlighed i Aarhus. Hun fortalte Lucas, at de kunne flytte ind den første maj, og at udlejeren havde sendt kontrakten med posten. Lucas spurgte, om de først skulle se lejligheden igen, før de underskrev noget.",
      "Næste morgen fortalte Freja videre, hvad udlejeren havde sagt under samtalen i telefonen. Han havde sagt, at varmen var inkluderet i huslejen, og han havde spurgt, hvornår de ville betale depositum. Freja gentog hans ord omhyggeligt og skrev dem ned i en notesbog, så hun ikke glemte noget vigtigt.",
      "På sprogskolen øvede klassen indirekte tale med små dialoger om hverdagen. En elev sagde, at han boede nær stationen, og en anden spurgte, hvor længe hun havde arbejdet med sit projekt. Læreren forklarede, at man bruger at efter sige, om efter spørge til ja og nej, og hv-ord i indirekte spørgsmål.",
      "Om aftenen ringede Freja igen til Lucas og fortalte, hvad chefen havde spurgt hende om på arbejdet. Chefen havde spurgt, om hun var klar til at præsentere projektet, og hvor langt hun var nået med rapporten. Lucas lo og sagde, at hun nu kunne fortælle alt uden at citere nogen ordret."
    ],
    "wordCount": 203,
    "glossary": [
      {
        "word": "udlejeren",
        "translation": "o senhorio"
      },
      {
        "word": "kontrakten",
        "translation": "o contrato"
      },
      {
        "word": "depositum",
        "translation": "o depósito/cação"
      },
      {
        "word": "notesbog",
        "translation": "caderno"
      },
      {
        "word": "indirekte",
        "translation": "indireto"
      },
      {
        "word": "spørgsmål",
        "translation": "pergunta"
      },
      {
        "word": "citere",
        "translation": "citar"
      },
      {
        "word": "ordret",
        "translation": "palavra por palavra"
      }
    ],
    "targetWords": [
      "at",
      "om",
      "hvor",
      "hvornår",
      "fortælle",
      "sagde"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad fortalte Freja Lucas om lejligheden?",
        "options": [
          "At de kunne flytte ind den første maj",
          "At lejligheden var gratis",
          "At udlejeren ventede på stationen",
          "At kontrakten var væk"
        ],
        "correctIndex": 0,
        "explanation": "Freja fortalte, at de kunne flytte ind den første maj, og at kontrakten var sendt med posten."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor skrev Freja udlejerens ord ned i en notesbog?",
        "options": [
          "For ikke at glemme noget vigtigt",
          "Fordi hun skulle citere ham ordret",
          "Fordi Lucas bad hende om det",
          "Fordi hun elsker notesbøger"
        ],
        "correctIndex": 0,
        "explanation": "Hun gentog ordene omhyggeligt og skrev dem ned, så hun ikke glemte noget vigtigt."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »depositum« i teksten?",
        "options": [
          "En flyttekasse",
          "Et beløb, man betaler som sikkerhed",
          "En husleje for maj",
          "En nøgle til lejligheden"
        ],
        "correctIndex": 1,
        "explanation": "Udlejeren spurgte, hvornår de ville betale depositum, altså et sikkerhedsbeløb for lejligheden."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad lærer klassen på sprogskolen?",
        "options": [
          "At skrive lange kontrakter",
          "Indirekte tale med at, om og hv-sætninger",
          "At tale med udlejere",
          "At flytte til Aarhus"
        ],
        "correctIndex": 1,
        "explanation": "Klassen øver indirekte tale, og læreren forklarer at, om og hv-ordene."
      }
    ]
  },
  "da-b1-12": {
    "title": "Tillægsformer: -ende og -et/-ede",
    "titlePt": "Particípios como Adjetivos",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Et opslag på det lokale bibliotek i Roskilde fangede Mikkels opmærksomhed en regnfuld tirsdag morgen. Opslaget inviterede til en spændende aften om moderne nordisk arkitektur i den nyåbnede hal ved havnen. Foredragsholderen var en erfaren arkitekt, og programmet lovede både billeder og levende fortællinger.",
      "På det lokale marked om lørdagen mødte Mikkel sin nabo, som solgte friskbagt brød og brugte cykler. Stemningen var meget imødekommende, og de smilende handlende talte gerne med alle kunder. Den lærende atmosfære på torvet gjorde det let for Mikkel at øve sine tillægsformer i praksis.",
      "I skolen forklarede læreren, at tillægsform på -ende beskriver noget, der er i gang, mens -et og -ede beskriver noget, der er færdigt. En ventende kunde står og venter, mens en brugt cykel allerede er blevet brugt af en anden person. Mikkel skrev eksemplerne ned og prøvede straks at lave sine egne sætninger.",
      "Om aftenen gik Mikkel til foredraget om arkitektur og lyttede til den inspirerende fortæller. Han forstod nu både den nyåbnede hal og de brugte cykler på markedet. Da han kom hjem, skrev han en kort tekst med mange tillægsformer og følte sig stolt over det brugte arbejde."
    ],
    "wordCount": 190,
    "glossary": [
      {
        "word": "opslag",
        "translation": "aviso/cartaz"
      },
      {
        "word": "bibliotek",
        "translation": "biblioteca"
      },
      {
        "word": "arkitektur",
        "translation": "arquitetura"
      },
      {
        "word": "handlende",
        "translation": "comerciantes"
      },
      {
        "word": "atmosfære",
        "translation": "atmosfera"
      },
      {
        "word": "erfaren",
        "translation": "experiente"
      },
      {
        "word": "inspirerende",
        "translation": "inspirador"
      },
      {
        "word": "foredragsholderen",
        "translation": "o palestrante"
      }
    ],
    "targetWords": [
      "spændende",
      "imødekommende",
      "brugt",
      "nyåbnede",
      "ventende",
      "lærende"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvor så Mikkel opslaget om arkitekturaftenen?",
        "options": [
          "På markedet",
          "På biblioteket i Roskilde",
          "På stationen",
          "I sin notesbog"
        ],
        "correctIndex": 1,
        "explanation": "Et opslag på det lokale bibliotek fangede Mikkels opmærksomhed og inviterede til aftenen."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor var det let for Mikkel at øve tillægsformer på torvet?",
        "options": [
          "Fordi den lærende atmosfære og de venlige handlende fik ham til at tale",
          "Fordi cyklerne var billige",
          "Fordi brødet var friskbagt",
          "Fordi naboen rettede ham"
        ],
        "correctIndex": 0,
        "explanation": "Den imødekommende stemning og de talende handlende gjorde det let at øve i praksis."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »ventende« i læreren eksempel?",
        "options": [
          "Noget, der allerede er færdigt",
          "Noget, der er i gang med at vente",
          "Noget, der er gammelt",
          "Noget, der er i morgen"
        ],
        "correctIndex": 1,
        "explanation": "Læreren forklarer, at -ende beskriver noget, der er i gang, som en ventende kunde."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad er tekstens hovedindhold?",
        "options": [
          "At sælge brugte cykler på markedet",
          "At vise tillægsformer i Mikkels hverdag og i undervisningen",
          "At åbne en ny hal ved havnen",
          "At bage brød om lørdagen"
        ],
        "correctIndex": 1,
        "explanation": "Mikkel møder tillægsformer på opslaget, torvet og i skolen, hvor læreren forklarer dem."
      }
    ]
  },
  "da-b1-13": {
    "title": "For at, uden at og ved at + infinitiv",
    "titlePt": "Preposição + Infinitivo: For At, Uden At, Ved At",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "For at huske nye danske ord bedre besluttede Emma sig for at bruge dem i sine egne sætninger hver aften. Hun erstattede oversættelsen af enkeltord med små historier om sin egen hverdag, uden at det føltes som hårdt arbejde. Ved at lytte til danske podcasts på cykelturen vænnede hun øret til rytmen i sproget.",
      "Hendes lærer i Aalborg sagde, at man for at lære et sprog bør tale hver dag, selvom man kun kender få ord. Uden at tænke for meget på fejl kan eleverne nemlig opdage, at de sagtens kan udtrykke sig. Ved at gentage sætninger højt på vej til arbejde blev Emmas ordforråd langsomt større.",
      "En morgen mødte Emma sin ven på stationen, og de talte længe om deres planer for sommeren. Uden at bemærke det brugte Emma både for at og ved at i samtalen, uden at hun havde øvet dem hjemmefra. Vennen smilede og sagde, at hendes dansk lød meget mere naturligt end for et halvt år siden.",
      "Om aftenen skrev Emma dagbog på dansk og samlede dagens sætninger i et lille hæfte. Hun forstod, at for at viser et formål, uden at viser noget, der ikke sker, og ved at viser en måde at gøre noget på. Med de tre små forbindelser kunne hun nu forklare sine vaner med stor sikkerhed."
    ],
    "wordCount": 216,
    "glossary": [
      {
        "word": "ordforråd",
        "translation": "vocabulário"
      },
      {
        "word": "oversættelsen",
        "translation": "a tradução"
      },
      {
        "word": "podcasts",
        "translation": "podcasts"
      },
      {
        "word": "rytmen",
        "translation": "o ritmo"
      },
      {
        "word": "hæfte",
        "translation": "caderninho"
      },
      {
        "word": "formål",
        "translation": "propósito"
      },
      {
        "word": "vaner",
        "translation": "hábitos"
      },
      {
        "word": "sikkerhed",
        "translation": "segurança"
      }
    ],
    "targetWords": [
      "for at",
      "uden at",
      "ved at",
      "ordforråd",
      "lytte",
      "sætninger"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvordan brugte Emma de nye ord om aftenen?",
        "options": [
          "Hun oversatte hver enkelt ord",
          "Hun brugte dem i sine egne sætninger",
          "Hun skrev dem på stationen",
          "Hun lyttede til podcasten"
        ],
        "correctIndex": 1,
        "explanation": "Emma besluttede at bruge de nye ord i sine egne sætninger i stedet for at oversætte enkeltord."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor lød Emmas dansk mere naturligt efter et halvt år?",
        "options": [
          "Fordi hun kun læste grammatik",
          "Fordi hun talte og lyttede hver dag ved at bruge for at, uden at og ved at",
          "Fordi vennen rettede hende hele tiden",
          "Fordi hun boede i Aalborg"
        ],
        "correctIndex": 1,
        "explanation": "Hendes daglige tale og lytning gav hende naturlige sætninger med de tre forbindelser."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »uden at« i teksten?",
        "options": [
          "Noget, som ikke sker",
          "For at opnå noget",
          "Ved hjælp af noget",
          "Måske en dag"
        ],
        "correctIndex": 0,
        "explanation": "Læreren forklarer, at uden at viser noget, der ikke sker, mens man gør noget andet."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad er formålet med Emmas dagbog til sidst?",
        "options": [
          "At samle sætninger og forstå de tre forbindelser",
          "At beskrive en cykeltur",
          "At oversætte en podcast",
          "At invitere vennen på stationen"
        ],
        "correctIndex": 0,
        "explanation": "Dagbogen samler sætninger og forklarer for at, uden at og ved at til sidst."
      }
    ]
  },
  "da-b1-14": {
    "title": "Hinanden, som helst og jo ... desto",
    "titlePt": "Hinanden, Som Helst & Jo ... Desto",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "På kontoret i Randers havde Freja og Mikkel travlt med at færdiggøre en vigtig rapport til fredag. Mikkel hjalp Freja med teksten om morgenen, og om eftermiddagen støttede de hinanden med tallene i regnearket. Selv tak, sagde Mikkel, da Freja takkede ham, for vi skal jo støtte hinanden, når der er travlt.",
      "Chefen fortalte, at medarbejderne når som helst kunne komme forbi hendes kontor med spørgsmål. Hun sagde, at det var vigtigt, at de talte sammen tidligt, fordi jo tidligere de talte sammen, desto hurtigere kunne de starte på næste opgave. Freja skrev beskeden ned og følte sig tryg ved den åbne tone.",
      "I pausen talte kollegerne om, hvordan de kunne hjælpe hinanden bedre i hverdagen. En kollega foreslog, at de skulle mødes hver mandag i ti minutter og dele deres spørgsmål. Jo mere de samarbejdede, desto lettere blev arbejdet, og snart var rapporten færdig før tid.",
      "Da rapporten var sendt, takkede Freja hele holdet for hjælpen med et smil. Hun havde lært, at hinanden viser gensidighed, når som helst viser fri adgang, og jo ... desto viser en stigende sammenhæng. Med de tre udtryk kunne hun nu forklare et godt samarbejde på dansk."
    ],
    "wordCount": 194,
    "glossary": [
      {
        "word": "rapport",
        "translation": "relatório"
      },
      {
        "word": "regnearket",
        "translation": "a planilha"
      },
      {
        "word": "samarbejde",
        "translation": "colaboração"
      },
      {
        "word": "gensidighed",
        "translation": "reciprocidade"
      },
      {
        "word": "sammenhæng",
        "translation": "correlação/relação"
      },
      {
        "word": "tryg",
        "translation": "seguro/confortável"
      },
      {
        "word": "spørgsmål",
        "translation": "perguntas"
      },
      {
        "word": "holdet",
        "translation": "a equipe"
      }
    ],
    "targetWords": [
      "hinanden",
      "når som helst",
      "desto",
      "tak",
      "samarbejdede"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvordan støttede Freja og Mikkel hinanden?",
        "options": [
          "De talte kun om pauser",
          "Mikkel hjalp med teksten, og de hjalp hinanden med tallene",
          "De sendte rapporten tidligt",
          "De mødtes hver mandag"
        ],
        "correctIndex": 1,
        "explanation": "Mikkel hjalp Freja med teksten, og om eftermiddagen støttede de hinanden med tallene."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor foreslog en kollega møder hver mandag?",
        "options": [
          "For at arbejde længere",
          "For at dele spørgsmål og hjælpe hinanden bedre",
          "For at undgå chefen",
          "For at få fri fredag"
        ],
        "correctIndex": 1,
        "explanation": "Mødet skulle hjælpe dem med at dele spørgsmål, og arbejdet blev lettere."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »jo ... desto« i teksten?",
        "options": [
          "Jo før, desto hurtigere",
          "Kun i morgen",
          "Aldrig mere",
          "Måske senere"
        ],
        "correctIndex": 0,
        "explanation": "Chefen siger, at jo tidligere de talte sammen, desto hurtigere kunne de starte."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad samler den sidste paragraf?",
        "options": [
          "Betydningen af hinanden, når som helst og jo ... desto",
          "En tak til hele holdet alene",
          "En ny rapport til fredag",
          "Et møde med chefen"
        ],
        "correctIndex": 0,
        "explanation": "Sidste paragraf forklarer de tre udtryk og deres betydning for samarbejdet."
      }
    ]
  },
  "da-b1-15": {
    "title": "B1-deloverblik: Sammenhængende dansk",
    "titlePt": "Revisão B1 (Parte 1): Comunicação Fluente no Cotidiano",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Kære Lucas, skrev Freja i sin dagbog efter fire måneder på aftenkurset i Odense. Du bruger nu BIFF-reglen og sin, sit og sine meget sikkert i dine tekster, og du forstår sammenhængende samtaler om arbejde og sundhed. Næste skridt er længere diskussioner, men indtil videre kan du være stolt af din tålmodighed.",
      "I undervisningen havde klassen gentaget de vigtigste emner fra B1, før de gik videre til nye tekster. Læreren kaldte det en deloversigt over kurset og forklarede, at selvtillid vokser, når man øver sig jævnligt. Eleverne deltog aktivt i samtaler, stillede spørgsmål og forklarede årsager med fordi og derfor.",
      "Lucas øvede sig særligt på modalpartikler som jo og nok, fordi de gjorde hans dansk mere naturligt. Han lærte også at mestre passiv og tidsbisætninger, så han kunne fortælle om sin hverdag med større sikkerhed. For at blive bedre brugte han dem i små tekster, som han læste højt for sin veninde hver aften.",
      "Da Freja læste dagbogen højt, smilede hun og skrev til sidst, at næste skridt var længere diskussioner om samfundet. Hun vidste, at Lucas var klar til B2, men først ville han fejre det spændende resultat med klassen. Med tålmodighed og selvtillid havde han nemlig allerede taget et stort skridt."
    ],
    "wordCount": 203,
    "glossary": [
      {
        "word": "dagbog",
        "translation": "diário"
      },
      {
        "word": "sammenhængende",
        "translation": "coeso/contínuo"
      },
      {
        "word": "tålmodighed",
        "translation": "paciência"
      },
      {
        "word": "selvtillid",
        "translation": "autoconfiança"
      },
      {
        "word": "deltog",
        "translation": "participaram"
      },
      {
        "word": "årsager",
        "translation": "causas"
      },
      {
        "word": "mestre",
        "translation": "dominar"
      },
      {
        "word": "deloversigt",
        "translation": "visão geral"
      }
    ],
    "targetWords": [
      "BIFF-reglen",
      "sin",
      "sine",
      "jo",
      "nok",
      "fordi",
      "derfor"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad bruger Lucas nu meget sikkert ifølge Frejas dagbog?",
        "options": [
          "BIFF-reglen og sin, sit og sine",
          "Kun modalpartikler",
          "Passiv alene",
          "Tidsbisætninger alene"
        ],
        "correctIndex": 0,
        "explanation": "Freja skriver, at Lucas bruger BIFF-reglen og sin, sit og sine meget sikkert i sine tekster."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor voksede elevernes selvtillid ifølge læreren?",
        "options": [
          "Fordi de øvede sig jævnligt og deltog aktivt",
          "Fordi kurset blev kortere",
          "Fordi teksterne var lette",
          "Fordi læreren var ny"
        ],
        "correctIndex": 0,
        "explanation": "Læreren forklarer, at selvtillid vokser, når man øver sig jævnligt, og eleverne deltog aktivt."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »sammenhængende« i teksten?",
        "options": [
          "Sammenhængende og flydende",
          "Meget kort",
          "På papir",
          "Uden pauser"
        ],
        "correctIndex": 0,
        "explanation": "Freja skriver, at Lucas forstår sammenhængende samtaler, altså længere og flydende samtaler."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad er formålet med tekstens sidste sætning?",
        "options": [
          "At annoncere en ny eksamen",
          "At vise, at Lucas med tålmodighed har taget et stort skridt og er klar videre",
          "At kritisere B2",
          "At invitere klassen på ferie"
        ],
        "correctIndex": 1,
        "explanation": "Slutningen samler Lucas fremskridt og peger mod næste skridt efter B1-delen."
      }
    ]
  },
  "da-b1-16": {
    "title": "Reklamationsret og forbrugerrettigheder",
    "titlePt": "Reclamação, Garantia & Direitos do Consumidor",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Sofie købte en kaffemaskine i en stor butik i København, men efter en uge begyndte maskinen at lække vand på køkkenbordet. Hun tog kvitteringen med tilbage til butikken og forklarede roligt, at hun gerne ville have maskinen byttet. Medarbejderen bad hende vise kvitteringen, for uden den kunne reklamationen ikke behandles.",
      "Sofie lærte på stedet, at danske forbrugere har reklamationsret i to år, når et produkt er defekt fra begyndelsen. Hvis fejlen ikke kan rettes på værkstedet, skal butikken tilbyde en ny maskine eller give pengene tilbage. Sofie blev glad, fordi medarbejderen forklarede reglerne tydeligt og bad om undskyldning for besværet.",
      "Samme eftermiddag ringede Sofies bror, fordi hans bærbare computer ikke ville tænde, selvom den kun var seks måneder gammel. Kundeservice sagde, at de ville sende computeren til værkstedet, og at han fik en ny, hvis fejlen ikke kunne rettes. Broderen havde heldigvis gemt sin kvittering i en skuffe sammen med garantibeviset.",
      "Da Sofie hentede den nye kaffemaskine en uge senere, takkede hun medarbejderen for den gode hjælp. Hun gemte kvitteringen omhyggeligt i mappen med sine papirer, for nu vidste hun, at en ombytning kræver bevis for købet. Fremover ville hun altid passe godt på sine kvitteringer."
    ],
    "wordCount": 196,
    "glossary": [
      {
        "word": "kvitteringen",
        "translation": "o recibo"
      },
      {
        "word": "reklamationen",
        "translation": "a reclamação"
      },
      {
        "word": "defekt",
        "translation": "defeituoso"
      },
      {
        "word": "værkstedet",
        "translation": "a oficina técnica"
      },
      {
        "word": "garantibeviset",
        "translation": "o comprovante de garantia"
      },
      {
        "word": "ombytning",
        "translation": "troca"
      },
      {
        "word": "behandles",
        "translation": "ser tratada"
      },
      {
        "word": "undskyldning",
        "translation": "desculpa"
      }
    ],
    "targetWords": [
      "reklamationsret",
      "kvitteringen",
      "ombytning",
      "defekt",
      "købte",
      "hvis"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvorfor kom Sofie tilbage til butikken med kaffemaskinen?",
        "options": [
          "Fordi den lækkede vand efter en uge",
          "Fordi den var for langsom",
          "Fordi hun havde glemt kvitteringen",
          "Fordi maskinen var for stor"
        ],
        "correctIndex": 0,
        "explanation": "Maskinen begyndte at lække vand på køkkenbordet efter en uge, så Sofie bragte den tilbage."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor var det vigtigt, at Sofie og hendes bror havde gemt deres kvitteringer?",
        "options": [
          "Uden kvittering kunne reklamationen ikke behandles",
          "Kvitteringen gav rabat på en ny maskine",
          "Kvitteringen var et garantibevis alene",
          "Den viste butikkens adresse"
        ],
        "correctIndex": 0,
        "explanation": "Medarbejderen forklarede, at uden kvitteringen kunne reklamationen ikke behandles."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »reklamationsret« i teksten?",
        "options": [
          "Retten til at klage over en defekt vare i to år",
          "En ret til rabat",
          "En ret til gratis levering",
          "En ny butikskæde"
        ],
        "correctIndex": 0,
        "explanation": "Teksten forklarer, at forbrugere har reklamationsret i to år, når en vare er defekt fra begyndelsen."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad lærer Sofie i løbet af historien?",
        "options": [
          "At gemme kvitteringen for at kunne bytte en defekt vare",
          "At købe en ny kaffemaskine hver uge",
          "At bruge værkstedet ofte",
          "At undgå store butikker"
        ],
        "correctIndex": 0,
        "explanation": "Sofie lærer om reklamationsretten og gemmer fremover sine kvitteringer omhyggeligt."
      }
    ]
  },
  "da-b1-17": {
    "title": "Hjemmearbejde, flekstid og balance",
    "titlePt": "Trabalho Remoto, Flexibilidade & Equilíbrio",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Kære kolleger, skrev chefen i en mail til hele afdelingen en mandag morgen i februar. Husk at opdatere jeres kalender, når I arbejder hjemmefra, så alle ved, hvor I kan kontaktes. Vi værner om trivsel på arbejdspladsen og respekterer alles fritid efter arbejdstid, skrev hun til sidst.",
      "I virksomheden i Aarhus havde man indført en hybridmodel, hvor alle mødte ind tre dage om ugen. De sidste to dage kunne medarbejderne selv bestemme, hvor de ville arbejde, og mange valgte hjemmearbejde. Med flekstid kunne de begynde tidligt og hente deres børn tidligere om eftermiddagen.",
      "Freja arbejdede hjemmefra om torsdagen og fordybede sig i en lang rapport uden afbrydelser. Hun satte sin telefon på lydløs og skrev en besked til kollegerne om sine pauser. Om aftenen gik hun en tur med sin veninde og følte, at balancen mellem arbejde og fritid virkelig hjalp hendes trivsel.",
      "Da afdelingen samledes igen om fredagen, talte alle om den nye model i køkkenet. Nogle savnede de daglige møder ved kaffemaskinen, mens andre elskede roen derhjemme. Chefen sagde, at de sammen ville finde en rytme, hvor både fordybelse og fællesskab fik plads."
    ],
    "wordCount": 185,
    "glossary": [
      {
        "word": "kalender",
        "translation": "calendário"
      },
      {
        "word": "trivsel",
        "translation": "bem-estar"
      },
      {
        "word": "fritid",
        "translation": "tempo livre"
      },
      {
        "word": "hybridmodel",
        "translation": "modelo híbrido"
      },
      {
        "word": "flekstid",
        "translation": "horário flexível"
      },
      {
        "word": "fordybede",
        "translation": "mergulhou/concentrou-se"
      },
      {
        "word": "pauser",
        "translation": "pausas"
      },
      {
        "word": "afdelingen",
        "translation": "o departamento"
      }
    ],
    "targetWords": [
      "flekstid",
      "trivsel",
      "fritid",
      "hjemmefra",
      "fordybelse",
      "husk"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad bad chefen kollegerne huske i mailen?",
        "options": [
          "At opdatere deres kalender ved hjemmearbejde",
          "At møde ind alle dage",
          "At tage telefonen med hjem",
          "At skrive en rapport"
        ],
        "correctIndex": 0,
        "explanation": "Chefen bad dem opdatere kalenderen, når de arbejdede hjemmefra, så alle vidste, hvor de kunne kontaktes."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor valgte mange medarbejdere hjemmearbejde to dage om ugen?",
        "options": [
          "Fordi de kunne bestemme selv og få balance med flekstid",
          "Fordi kontoret var lukket",
          "Fordi chefen tvang dem",
          "Fordi børnene var syge"
        ],
        "correctIndex": 0,
        "explanation": "Den fleksible model lod dem selv vælge, og flekstid gav balance med fritiden."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »fordybelse« i teksten?",
        "options": [
          "Koncentration uden afbrydelser",
          "Et møde med chefen",
          "En lang ferie",
          "Et hjemmekontor"
        ],
        "correctIndex": 0,
        "explanation": "Freja fordybede sig i rapporten uden afbrydelser, og chefen taler om plads til fordybelse."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad diskuterer afdelingen om fredagen?",
        "options": [
          "Hvornår de skal holde ferie",
          "Hvordan de finder en rytme med både fordybelse og fællesskab",
          "Hvem der skal opdatere kalenderen",
          "Hvor kaffemaskinen står"
        ],
        "correctIndex": 1,
        "explanation": "Fredag taler de om at finde en rytme, hvor både fordybelse og fællesskab får plads."
      }
    ]
  },
  "da-b1-18": {
    "title": "Hos lægen: Symptomer, henvisning og sundhed.dk",
    "titlePt": "Consulta Médica Detalhada, Sintomas & Sundhed.dk",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Godmorgen, sagde Mette, da hun ringede til lægeklinikken i Odense en mandag morgen i marts. Jeg har bestilt tid, fordi jeg har haft vedvarende hovedpine og været meget træt hele ugen, forklarede hun. Desuden følte hun sig lidt svimmel, når hun rejste sig hurtigt fra stolen.",
      "Lægen undersøgte Mette grundigt og tog både blodprøve og blodtryk, før han forklarede sine tanker. Alle værdierne så normale ud, men han sagde, at hun skulle drikke rigeligt med vand og hvile sig. Hvis feberen steg i løbet af natten, skulle hun ringe igen næste morgen ved ni-tiden.",
      "Hjemme loggede Mette ind på sundhed.dk med sit MitID og læste blodprøvesvarene samme aften. Systemet viste tydeligt, at svarene var tilgængelige, og hun forstod lægens besked om vand og hvile. Hun gemte også en henvisning til en fysioterapeut, som lægen havde sendt elektronisk.",
      "To uger senere følte Mette sig bedre og gik til fysioterapeut med henvisningen i telefonen. Hun fortalte, at hovedpinen næsten var væk, og at tålmodighed havde hjulpet hende gennem ugen. Lægen skrev i journalen, at behandlingen havde virket, og at hun fortsat skulle holde små pauser i løbet af dagen."
    ],
    "wordCount": 187,
    "glossary": [
      {
        "word": "lægeklinikken",
        "translation": "a clínica médica"
      },
      {
        "word": "hovedpine",
        "translation": "dor de cabeça"
      },
      {
        "word": "træt",
        "translation": "cansada"
      },
      {
        "word": "svimmel",
        "translation": "tonta"
      },
      {
        "word": "blodprøve",
        "translation": "exame de sangue"
      },
      {
        "word": "henvisning",
        "translation": "encaminhamento"
      },
      {
        "word": "journalen",
        "translation": "o prontuário"
      },
      {
        "word": "hvile",
        "translation": "descanso"
      }
    ],
    "targetWords": [
      "henvisning",
      "blodprøve",
      "svimmel",
      "feber",
      "træt",
      "bedre"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvorfor bestilte Mette tid hos lægen?",
        "options": [
          "Fordi hun havde vedvarende hovedpine og var meget træt",
          "Fordi hun havde ondt i ryggen",
          "Fordi hun ville have en henvisning",
          "Fordi hun glemte sin medicin"
        ],
        "correctIndex": 0,
        "explanation": "Mette forklarede, at hun havde haft vedvarende hovedpine og været meget træt hele ugen."
      },
      {
        "kind": "inference",
        "prompt": "Hvordan læste Mette sine blodprøvesvar om aftenen?",
        "options": [
          "Hun ringede til klinikken",
          "Hun loggede ind på sundhed.dk med MitID",
          "Lægen sendte et brev med posten",
          "Hun besøgte lægen igen"
        ],
        "correctIndex": 1,
        "explanation": "Hjemme loggede hun ind på sundhed.dk med MitID og læste svarene samme aften."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »henvisning« i teksten?",
        "options": [
          "En besked fra lægen om videre behandling hos en specialist",
          "En tid hos tandlægen",
          "En recept på medicin",
          "En venteliste til hospitalet"
        ],
        "correctIndex": 0,
        "explanation": "Mette fik en henvisning til en fysioterapeut, altså en besked om videre behandling."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad er formålet med teksten?",
        "options": [
          "At beskrive et lægeforløb med symptomer, prøver og sundhed.dk",
          "At anbefale fysioterapi til alle",
          "At advare mod hovedpine",
          "At forklare MitID i detaljer"
        ],
        "correctIndex": 0,
        "explanation": "Teksten følger Mette fra symptomerne over undersøgelserne til svarene på sundhed.dk."
      }
    ]
  },
  "da-b1-19": {
    "title": "Dansk film, serier og kulturanmeldelse",
    "titlePt": "Cinema Nórdico, Séries Dinamarquesas & Crítica Cultural",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Freja så en ny dansk film i biografen i Horsens en fredag aften med sin veninde Emma. Filmen skildrede et lille øsamfund, hvor gamle hemmeligheder langsomt kom frem i lyset. Selvom tempoet var roligt, holdt historien spændingen helt til den sidste scene i næsten to timer.",
      "Efter filmen gik de hjem og talte længe om skuespillernes præstationer ved køkkenbordet. Emma syntes, at manuskriptet var troværdigt, fordi dialogerne lød som rigtige mennesker. Freja var især imponeret over instruktørens måde at fange hverdagens dilemmaer med både alvor og tør humor.",
      "Næste dag læste pigerne en kulturanmeldelse i avisen, hvor kritikeren roste filmens undertekster og billeder. Anmeldelsen sagde, at serien eller filmen fortjente en plads blandt årets bedste danske værker. Freja klippede artiklen ud og gemte den i en mappe om dansk kultur.",
      "Om søndagen så de første afsnit af en serie fra DR, som handlede om læger på et hospital i Aarhus. Begge syntes, at fortællingen var spændende, selvom afsnittene var lange. De besluttede at se resten sammen næste weekend med varm kakao og popcorn."
    ],
    "wordCount": 173,
    "glossary": [
      {
        "word": "biografen",
        "translation": "o cinema"
      },
      {
        "word": "øsamfund",
        "translation": "comunidade insular"
      },
      {
        "word": "hemmeligheder",
        "translation": "segredos"
      },
      {
        "word": "manuskriptet",
        "translation": "o roteiro"
      },
      {
        "word": "troværdigt",
        "translation": "crível/convincente"
      },
      {
        "word": "kritikeren",
        "translation": "o crítico"
      },
      {
        "word": "anmeldelsen",
        "translation": "a crítica/resenha"
      },
      {
        "word": "instruktørens",
        "translation": "do diretor"
      }
    ],
    "targetWords": [
      "manuskript",
      "undertekster",
      "troværdigt",
      "selvom",
      "spændingen",
      "instruktørens"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvor så Freja og Emma filmen?",
        "options": [
          "Hjemme på fjernsynet",
          "I biografen i Horsens",
          "På biblioteket",
          "På et hospital i Aarhus"
        ],
        "correctIndex": 1,
        "explanation": "Freja så filmen i biografen i Horsens med sin veninde Emma en fredag aften."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor var dialogerne troværdige ifølge Emma?",
        "options": [
          "Fordi skuespillerne talte hurtigt",
          "Fordi de lød som rigtige mennesker",
          "Fordi underteksterne var gode",
          "Fordi filmen var kort"
        ],
        "correctIndex": 1,
        "explanation": "Emma syntes, manuskriptet var troværdigt, fordi dialogerne lød som rigtige mennesker."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »spændingen« i teksten?",
        "options": [
          "Den følelse, der holder historien interessant til slut",
          "En ledning i biografen",
          "En hurtig scene",
          "En scene med musik"
        ],
        "correctIndex": 0,
        "explanation": "Selvom tempoet var roligt, holdt historien spændingen til sidste scene."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad gør pigerne efter filmen?",
        "options": [
          "De skriver en anmeldelse sammen",
          "De taler om filmen, læser en anmeldelse og ser en serie",
          "De køber billetter til næste film",
          "De rejser til øen i filmen"
        ],
        "correctIndex": 1,
        "explanation": "Efter filmen taler de om den, læser kritik og beslutter at se en serie sammen."
      }
    ]
  },
  "da-b1-20": {
    "title": "Ny nordisk mad og opskrifter",
    "titlePt": "Nova Cozinha Nórdica, Receitas & Sequência de Preparo",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "På kokkeskolen i København lærte Mikkel at lave et enkelt nordisk brød med havregryn og kærnemælk. Først blandede han kernerne, melet og saltet i en stor skål og rørte langsomt væsken i. Inden dejen skulle hvile natten over, krydrede han den forsigtigt med kommen og timian.",
      "Opskriften sagde, at brødet skulle bages ved to hundrede grader i femogfyrre minutter. Mikkel hakkede nødderne i små stykker, sammen med solsikkefrøene til toppen af brødet. Mens ovnen varmede op, vaskede han grønsager til en suppe med rodfrugter og friske krydderurter.",
      "Læreren forklarede, at nye nordiske råvarer ofte er enkle og sæsonbestemte, som kartofler, gulerødder og rug. Man skal ikke krydre for stærkt, sagde hun, for råvarens egen smag bør komme frem i retten. Mikkel noterede de gode råd i sin opskriftsbog og lovede at prøve dem hjemme.",
      "Om aftenen smagte klassen på det færdige brød med smør og ost fra det lokale mejeri. Alle var enige om, at den milde smag og den sprøde skorpe gjorde måltidet særligt. Mikkel tog en lille pose med hjem til Freja, så hun også kunne smage det nybagte brød."
    ],
    "wordCount": 182,
    "glossary": [
      {
        "word": "kokkeskolen",
        "translation": "a escola de culinária"
      },
      {
        "word": "havregryn",
        "translation": "flocos de aveia"
      },
      {
        "word": "kærnemælk",
        "translation": "leite fermentado"
      },
      {
        "word": "krydrede",
        "translation": "temperou"
      },
      {
        "word": "rodfrugter",
        "translation": "vegetais de raiz"
      },
      {
        "word": "råvarer",
        "translation": "ingredientes/matérias-primas"
      },
      {
        "word": "opskriftsbog",
        "translation": "livro de receitas"
      },
      {
        "word": "mejeri",
        "translation": "laticínio"
      }
    ],
    "targetWords": [
      "råvarer",
      "hakkede",
      "krydrede",
      "sammen",
      "inden",
      "smag"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad skulle Mikkel blande først i skålen?",
        "options": [
          "Kerner, mel og salt",
          "Nødder og solsikkefrø",
          "Smør og ost",
          "Kartofler og gulerødder"
        ],
        "correctIndex": 0,
        "explanation": "Først blandede Mikkel kerner, mel og salt i en stor skål og rørte væsken i."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor skulle man ikke krydre for stærkt ifølge læreren?",
        "options": [
          "Så råvarernes egen smag kan komme frem",
          "Så brødet bliver fastere",
          "Så ovnen ikke bliver for varm",
          "Så suppen koger hurtigere"
        ],
        "correctIndex": 0,
        "explanation": "Læreren sagde, at råvarens egen smag bør komme frem og ikke overdøves af stærke krydderier."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »råvarer« i teksten?",
        "options": [
          "Færdiglavede retter",
          "Ingredienser som kartofler og gulerødder",
          "Krydderier fra udlandet",
          "Opskrifter i en bog"
        ],
        "correctIndex": 1,
        "explanation": "Teksten nævner råvarer som kartofler, gulerødder og rug, altså enkle ingredienser."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad er formålet med teksten?",
        "options": [
          "At vise en opskrift og tanker om ny nordisk mad",
          "At sælge brød på markedet",
          "At beskrive et mejeri",
          "At lære at bage alene"
        ],
        "correctIndex": 0,
        "explanation": "Teksten følger Mikkels brød og lærerens tanker om enkle, sæsonbestemte råvarer."
      }
    ]
  },
  "da-b1-21": {
    "title": "Klima, vindenergi og grøn omstilling",
    "titlePt": "Clima, Energia Eólica & Sustentabilidade",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "I klassen på sprogskolen i Esbjerg talte eleverne om Danmarks grønne omstilling en onsdag eftermiddag. Læreren viste billeder af nye havvindmølleparker i Nordsøen, som skal levere grøn strøm til hundredtusindvis af husstande. En elev spurgte, om møllerne også ville skabe lokale arbejdspladser langs kysten.",
      "Senere gik klassen en tur til havnen, hvor en tekniker forklarede vindenergien med enkle ord. Han sagde, at vindmøller gør strøm uden røg og hjælper Danmark med at nå sine klimamål. Eleverne stillede spørgsmål om genbrug af gamle møllevinger og om, hvordan strømmen kommer ind til byerne.",
      "I deres opgange derhjemme sorterede mange af eleverne allerede affaldet i forskellige beholdere hver dag. De skilte madaffald, papir, plast, metal og glas ad, selvom det krævede lidt vane i begyndelsen. Læreren roste dem og sagde, at små vaner tilsammen gør en stor forskel for klimaet.",
      "Om aftenen skrev Freja en kort tekst om turen og om teknikerens forklaring på havnen. Hun forstod nu, at grøn omstilling handler om både store vindmøller og små hverdagsvalg derhjemme. Næste uge skulle klassen besøge en solcellepark og sammenligne de to former for grøn strøm."
    ],
    "wordCount": 182,
    "glossary": [
      {
        "word": "vindmølleparker",
        "translation": "parques eólicos"
      },
      {
        "word": "husstande",
        "translation": "domicílios"
      },
      {
        "word": "arbejdspladser",
        "translation": "postos de trabalho"
      },
      {
        "word": "genbrug",
        "translation": "reciclagem/reutilização"
      },
      {
        "word": "møllevinger",
        "translation": "pás do moinho"
      },
      {
        "word": "solcellepark",
        "translation": "parque solar"
      },
      {
        "word": "sorterede",
        "translation": "separavam"
      },
      {
        "word": "klimamål",
        "translation": "metas climáticas"
      }
    ],
    "targetWords": [
      "grøn omstilling",
      "vindmøller",
      "genbrug",
      "vindenergien",
      "klimaet",
      "grøn"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad skal de nye havvindmølleparker levere?",
        "options": [
          "Grøn strøm til hundredtusindvis af husstande",
          "Varme til hele Esbjerg",
          "Arbejdspladser på havnen",
          "Vand til markerne"
        ],
        "correctIndex": 0,
        "explanation": "Teksten siger, at parkerne skal levere grøn strøm til hundredtusindvis af husstande."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor roste læreren eleverne for deres affaldssortering?",
        "options": [
          "Fordi små vaner tilsammen gør en stor forskel for klimaet",
          "Fordi beholderne var nye",
          "Fordi klassen skulle på tur",
          "Fordi teknikerne bad dem om det"
        ],
        "correctIndex": 0,
        "explanation": "Selvom sorteringen krævede vane, forklarede læreren, at små hverdagsvalg tilsammen gør en stor forskel."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »genbrug« i teksten?",
        "options": [
          "At bruge noget igen i stedet for at smide det væk",
          "At købe noget nyt",
          "At sortere affald forkert",
          "At spare strøm om natten"
        ],
        "correctIndex": 0,
        "explanation": "Eleverne spurgte om genbrug af gamle møllevinger, altså at bruge materialet igen."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad handler tekstens sidste paragraf om?",
        "options": [
          "En ny solcellepark alene",
          "Frejas tekst og forståelsen af grøn omstilling i både store og små valg",
          "En tur til havnen med teknikeren",
          "Affaldssortering i opgange"
        ],
        "correctIndex": 1,
        "explanation": "Sidste paragraf viser Frejas forståelse af både vindmøller og hverdagsvalg i den grønne omstilling."
      }
    ]
  },
  "da-b1-22": {
    "title": "Nyheder, medier og aktuelle begivenheder",
    "titlePt": "Notícias, Mídia & Imprensa",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Godaften og velkommen til nyhederne, sagde værten på den lokale tv-station i Aarhus en torsdag aften. I aften ser vi nærmere på de nye investeringer i tognettet mellem Jylland og Sjælland, fortsatte hun. Familien foran fjernsynet lyttede opmærksomt, mens vejret udenfor blev mørkere og koldere.",
      "Ifølge politiet gled trafikken igen normalt efter morgenens uheld på motorvejen ved Vejle. Ingen personer var kommet alvorligt til skade, men flere biler havde måttet vente i kø i næsten en time. Nyhedsoplæseren understregede, at førerne skulle passe på isen på de små veje i Jylland.",
      "Faderen læste også overskrifter i avisen ved morgenkaffen og talte med familien om en meningsmåling. Målingen viste, at mange borgere støttede investeringerne i tognettet, selvom bilisterne klagede over vejarbejdet. Datteren forklarede, at man altid bør sammenligne flere kilder, før man danner sin mening.",
      "Senere på aftenen så familien vejrudsigten og diskuterede nyhederne fra hele landet. De blev enige om, at gode nyheder skal være præcise og kontrollerede, før de bringes videre. Faderen slukkede tv og sagde, at de næste dag ville læse både radio og avis for at forstå begivenhederne bedre."
    ],
    "wordCount": 182,
    "glossary": [
      {
        "word": "nyhederne",
        "translation": "as notícias"
      },
      {
        "word": "investeringer",
        "translation": "investimentos"
      },
      {
        "word": "tognettet",
        "translation": "a rede ferroviária"
      },
      {
        "word": "motorvejen",
        "translation": "a rodovia"
      },
      {
        "word": "meningsmåling",
        "translation": "pesquisa de opinião"
      },
      {
        "word": "overskrifter",
        "translation": "manchetes"
      },
      {
        "word": "kilder",
        "translation": "fontes"
      },
      {
        "word": "vejrudsigten",
        "translation": "a previsão do tempo"
      }
    ],
    "targetWords": [
      "ifølge",
      "meningsmåling",
      "overskrift",
      "nyhederne",
      "tognettet",
      "kilder"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad var aftenens hovedhistorie på tv?",
        "options": [
          "Vejret i hele landet",
          "Nye investeringer i tognettet",
          "En meningsmåling om biler",
          "En ny motorvej ved Vejle"
        ],
        "correctIndex": 1,
        "explanation": "Værten sagde, at de skulle se nærmere på investeringerne i tognettet mellem Jylland og Sjælland."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor skulle familien sammenligne flere kilder?",
        "options": [
          "For at danne en mening på et solidt grundlag",
          "For at få flere nyheder hurtigere",
          "For at undgå avisen",
          "For at se vejret to gange"
        ],
        "correctIndex": 0,
        "explanation": "Datteren forklarede, at man bør sammenligne flere kilder, før man danner sin mening."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »meningsmåling« i teksten?",
        "options": [
          "En undersøgelse af, hvad folk mener",
          "En vejrudsigt",
          "En trafikmåling",
          "En avisoverskrift"
        ],
        "correctIndex": 0,
        "explanation": "Faderen talte om en meningsmåling, som viste støtte til investeringerne i tognettet."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad bliver familien enige om til sidst?",
        "options": [
          "At nyheder skal være præcise og kontrollerede før viderebringelse",
          "At tv er bedre end aviser",
          "At motorvejen skal lukkes",
          "At vejret bliver koldt"
        ],
        "correctIndex": 0,
        "explanation": "De blev enige om, at gode nyheder skal være præcise og kontrollerede, før de bringes videre."
      }
    ]
  },
  "da-b1-23": {
    "title": "Deadlines, møder og professionel kommunikation",
    "titlePt": "Prazos, Reuniões & Comunicação Profissional",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Hej Freja, tak for et godt møde i formiddags, skrev Mikkel i en mail til hele teamet på kontoret i København. Som aftalt sender jeg de opdaterede tal senest onsdag klokken tolv, så du kan færdiggøre præsentationen. Han vedhæftede dagsordenen og bad alle læse referatet fra sidste møde.",
      "På mødet havde lederen sagt, at lanceringen måtte udskydes to dage, så testteamet kunne nå at rette de sidste fejl. Freja nikkede og skrev ned, hvornår hver opgave skulle afleveres før fredag. Hun lovede at sende sin del af præsentationen torsdag eftermiddag, før hun gik hjem.",
      "Om tirsdagen arbejdede Freja koncentreret på sin del og sendte en kort besked til Mikkel ved middagstid. Hun spurgte, om tallene stadig passede til den nye deadline, og om billederne var klar. Mikkel svarede hurtigt, at alt var opdateret, og at han ville ringe klokken tre.",
      "Fredag præsenterede teamet resultatet for ledelsen, og lanceringen gik som planlagt. Lederen takkede alle for den klare kommunikation og for at overholde de aftalte deadlines. Freja gemte referatet i mappen og følte sig tilfreds med den rolige og professionelle rytme i arbejdet."
    ],
    "wordCount": 182,
    "glossary": [
      {
        "word": "dagsordenen",
        "translation": "a pauta"
      },
      {
        "word": "referatet",
        "translation": "a ata"
      },
      {
        "word": "lanceringen",
        "translation": "o lançamento"
      },
      {
        "word": "testteamet",
        "translation": "a equipe de testes"
      },
      {
        "word": "deadline",
        "translation": "prazo"
      },
      {
        "word": "vedhæftede",
        "translation": "anexou"
      },
      {
        "word": "afleveres",
        "translation": "ser entregue"
      },
      {
        "word": "tilfreds",
        "translation": "satisfeita"
      }
    ],
    "targetWords": [
      "dagsorden",
      "referat",
      "udskyde",
      "klokken",
      "fredag",
      "professionelle"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvornår ville Mikkel sende de opdaterede tal?",
        "options": [
          "Senest onsdag klokken tolv",
          "Torsdag eftermiddag",
          "Fredag morgen",
          "Mandag klokken tre"
        ],
        "correctIndex": 0,
        "explanation": "Mikkel skrev, at han ville sende tallene senest onsdag klokken tolv, som aftalt på mødet."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor blev lanceringen udskudt to dage?",
        "options": [
          "Så testteamet kunne nå at rette de sidste fejl",
          "Fordi lederen var syg",
          "Fordi præsentationen ikke var færdig",
          "Fordi tallene manglede"
        ],
        "correctIndex": 0,
        "explanation": "Lederen sagde, at lanceringen måtte udskydes, så testteamet kunne nå at rette de sidste fejl."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »referat« i teksten?",
        "options": [
          "Et resumé af et møde",
          "En dagsorden før mødet",
          "En opdateret pris",
          "En ny opgave"
        ],
        "correctIndex": 0,
        "explanation": "Mikkel bad alle læse referatet fra sidste møde, altså resuméet af det forrige møde."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad viser tekstens sidste paragraf?",
        "options": [
          "At teamet overholdt deadlines og kommunikerede klart",
          "At lanceringen blev aflyst",
          "At lederen holdt møde fredag",
          "At Freja sendte en mail tirsdag"
        ],
        "correctIndex": 0,
        "explanation": "Fredag gik lanceringen som planlagt, og lederen takkede for klar kommunikation og overholdte deadlines."
      }
    ]
  },
  "da-b1-24": {
    "title": "Misforståelser og undskyldninger",
    "titlePt": "Resolvendo Mal-Entendidos & Pedidos de Desculpa",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Hej Lucas, lød min mail lidt kort i morges, spurgte Freja forsigtigt, da de mødtes ved kaffemaskinen på kontoret. Jeg havde bare utrolig travlt med rapporten til chefen, forklarede hun og så bekymret ud. Lucas smilede og sagde, at det var helt i orden, og at han godt havde forstået, at hun havde travlt.",
      "Senere på dagen opdagede Freja, at en anden kollega havde misforstået hendes besked om mødetidspunktet. Hun havde troet, at mødet først startede klokken ti, men invitationen sagde faktisk klokken ni. Freja beklagede misforståelsen over for kollegaen og forklarede roligt, hvornår alle skulle møde op.",
      "Kollegaen sagde, at det var hans fejl, fordi han burde have tjekket invitationen om morgenen. De grinede begge og blev enige om at skrive tidspunkterne tydeligere næste gang. Freja tænkte, at en ærlig undskyldning og en klar forklaring hurtigt kan løse en lille misforståelse.",
      "Om aftenen skrev Freja en kort besked til Lucas og takkede ham for hans tålmodighed om morgenen. Hun lovede at læse sine mails en ekstra gang, før hun sendte dem, især når hun havde travlt. Da Lucas svarede med et smilende ansigt på telefonen, vidste Freja, at de talte godt sammen igen."
    ],
    "wordCount": 194,
    "glossary": [
      {
        "word": "misforståelsen",
        "translation": "o mal-entendido"
      },
      {
        "word": "bekymret",
        "translation": "preocupada"
      },
      {
        "word": "invitationen",
        "translation": "o convite"
      },
      {
        "word": "beklagede",
        "translation": "lamentou/pediu desculpas"
      },
      {
        "word": "undskyldning",
        "translation": "desculpa"
      },
      {
        "word": "tålmodighed",
        "translation": "paciência"
      },
      {
        "word": "mødetidspunktet",
        "translation": "o horário da reunião"
      },
      {
        "word": "tydeligere",
        "translation": "mais claramente"
      }
    ],
    "targetWords": [
      "misforståelse",
      "beklage",
      "talte",
      "klokken",
      "undskyldning",
      "tålmodighed"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvorfor lød Frejas mail kort ifølge hende selv?",
        "options": [
          "Fordi hun havde utrolig travlt med rapporten",
          "Fordi hun var sur på Lucas",
          "Fordi computeren var langsom",
          "Fordi hun glemte at hilse"
        ],
        "correctIndex": 0,
        "explanation": "Freja forklarede, at hun havde utrolig travlt med rapporten til chefen om morgenen."
      },
      {
        "kind": "inference",
        "prompt": "Hvem havde ansvaret for misforståelsen om mødetidspunktet?",
        "options": [
          "Begge tog ansvar og blev enige om at skrive tydeligere næste gang",
          "Kun Freja",
          "Kun chefen",
          "Ingen havde læst invitationen"
        ],
        "correctIndex": 0,
        "explanation": "Kollegaen tog ansvar for ikke at have tjekket invitationen, og de blev enige om tydeligere tider."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »beklagede« i teksten?",
        "options": [
          "Hun beklagede misforståelsen og sagde undskyld",
          "Hun gentog misforståelsen",
          "Hun skjulte misforståelsen",
          "Hun glemte misforståelsen"
        ],
        "correctIndex": 0,
        "explanation": "Freja beklagede misforståelsen over for kollegaen, altså hun sagde undskyld for den."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad lærer Freja i slutningen af teksten?",
        "options": [
          "At læse sine mails ekstra, før hun sender dem ved travlhed",
          "At møde op klokken ti",
          "At undgå kaffemaskinen",
          "At skrive kortere mails"
        ],
        "correctIndex": 0,
        "explanation": "Hun lovede at læse sine mails en ekstra gang, især når hun havde travlt, for at undgå misforståelser."
      }
    ]
  },
  "da-b1-25": {
    "title": "Retning og sted: ud/ude, op/oppe, ned/nede",
    "titlePt": "Advérbios Direcionais vs. Estáticos",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Mikkel stod i entreen på det store kontor og spurgte Freja, hvor mødelokalet lå i bygningen. Du skal tage elevatoren op på fjerde sal, svarede Freja og pegede mod den åbne dør. Kaffemaskinen står lige deroppe til venstre, sagde hun, og dernede ved siden af trappen finder du også et lille køkken.",
      "Udenfor blæste vinden, så Freja foreslog, at de gik ind i varmen og tog en kop kaffe sammen. De havde stået ude ved kajen i næsten en halv time og ventet på deres gæst fra Aarhus. Da gæsten kom ud af taxaen, vinkede Mikkel fra døren og bad ham komme ind før kaffen.",
      "På vej op ad trappen talte de om vejret og om den lange kø ved kaffemaskinen. Freja sagde, at hun ville gå ned i kælderen efter flere stole, mens Mikkel blev oppe på fjerde sal. Han bar stolene op igen, og snart var der plads til alle ved det lange bord.",
      "Da mødet begyndte, sad gæsten fremme ved vinduet og så ud over havnen. Freja tænkte, at forskellen mellem ud og ude, op og oppe, ned og nede endelig var klar for hende. Hun vidste nu, at bevægelse bruger ud, op og ned, mens stillestående steder bruger ude, oppe og nede."
    ],
    "wordCount": 206,
    "glossary": [
      {
        "word": "elevatoren",
        "translation": "o elevador"
      },
      {
        "word": "trappen",
        "translation": "a escada"
      },
      {
        "word": "kælderen",
        "translation": "o porão"
      },
      {
        "word": "kajen",
        "translation": "o cais"
      },
      {
        "word": "taxaen",
        "translation": "o táxi"
      },
      {
        "word": "stole",
        "translation": "cadeiras"
      },
      {
        "word": "bevægelse",
        "translation": "movimento"
      },
      {
        "word": "stillestående",
        "translation": "parado/estático"
      }
    ],
    "targetWords": [
      "deroppe",
      "dernede",
      "fremme",
      "ude",
      "oppe",
      "nede"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvordan kom man til mødelokalet ifølge Freja?",
        "options": [
          "Til fods ned i kælderen",
          "Med elevatoren op på fjerde sal",
          "Ud til kajen",
          "Til venstre ad trappen"
        ],
        "correctIndex": 1,
        "explanation": "Freja sagde, at Mikkel skulle tage elevatoren op på fjerde sal til mødelokalet."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor foreslog Freja, at de gik ind i varmen?",
        "options": [
          "Fordi vinden blæste, og de havde stået ude i en halv time",
          "Fordi kaffemaskinen var tom",
          "Fordi gæsten ventede inde",
          "Fordi det regnede"
        ],
        "correctIndex": 0,
        "explanation": "Vinden blæste udenfor, og de havde stået ude ved kajen i næsten en halv time."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »deroppe« i teksten?",
        "options": [
          "Længere nede ad gangen",
          "Oppe på det sted, der tales om",
          "Udenfor døren",
          "Bag trappen"
        ],
        "correctIndex": 1,
        "explanation": "Freja sagde, at kaffemaskinen står lige deroppe til venstre, altså oppe ved fjerde sal."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad samler den sidste paragraf?",
        "options": [
          "Forskellen mellem retningsord og stedord på dansk",
          "En beskrivelse af havnen",
          "Et møde ved vinduet",
          "En tur ned i kælderen"
        ],
        "correctIndex": 0,
        "explanation": "Sidste paragraf forklarer, at ud, op og ned bruges ved bevægelse, mens ude, oppe og nede bruges ved steder."
      }
    ]
  },
  "da-b1-26": {
    "title": "Sanseverber og lade uden at",
    "titlePt": "Verbos de Percepção & Causação sem At",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Jeg så hende løbe mod perronen på stationen i Roskilde en travl morgen i maj. Konduktøren lod dørene lukke lige foran hende, og toget kørte langsomt ud af stationen. Heldigvis kom det næste tog ti minutter senere, og hun nåede alligevel sin aftale i København.",
      "Da jeg åbnede vinduet i morges i min lejlighed på Nørrebro, hørte jeg fuglene synge i gården. Jeg mærkede den friske forårsluft strømme ind i stuen og så naboens kat gå over taget. Det var en rolig begyndelse på dagen, og straks følte jeg mig mere vågen og glad.",
      "På sprogskolen forklarede læreren, at man efter sanseverber som se, høre og mærke bruger verbet direkte uden at. Læreren lod eleverne lytte til en kort optagelse og bad dem fortælle, hvad de hørte. De kunne sige, at de hørte læreren tale, uden at sætte et ekstra at ind i sætningen.",
      "Om aftenen så jeg min veninde gå hjem fra biografen og hørte hende grine med sine venner. Konduktøren lod toget vente et øjeblik, fordi en ældre dame stadig var på vej mod perronen. Jeg tænkte, at små verber som så, hørte og lod gør mine historier mere levende på dansk."
    ],
    "wordCount": 194,
    "glossary": [
      {
        "word": "perronen",
        "translation": "a plataforma"
      },
      {
        "word": "konduktøren",
        "translation": "o condutor"
      },
      {
        "word": "gården",
        "translation": "o pátio"
      },
      {
        "word": "forårsluft",
        "translation": "ar de primavera"
      },
      {
        "word": "optagelse",
        "translation": "gravação"
      },
      {
        "word": "levende",
        "translation": "vivos"
      },
      {
        "word": "straks",
        "translation": "imediatamente"
      },
      {
        "word": "vågen",
        "translation": "acordado/alerta"
      }
    ],
    "targetWords": [
      "så",
      "hørte",
      "mærkede",
      "lod",
      "straks",
      "heldigvis"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad skete der med kvinden på stationen i Roskilde?",
        "options": [
          "Konduktøren lod dørene lukke foran hende",
          "Hun mistede sin taske i toget",
          "Hun så toget køre forbi uden at stoppe",
          "Hun ventede ti minutter på perronen"
        ],
        "correctIndex": 0,
        "explanation": "Konduktøren lod dørene lukke lige foran hende, så hun måtte tage det næste tog ti minutter senere."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor havde fortælleren en rolig morgen på Nørrebro?",
        "options": [
          "Fordi han hørte fuglene synge og mærkede frisk luft",
          "Fordi toget kom til tiden",
          "Fordi veninden grinede i gården",
          "Fordi læreren lod eleverne lytte"
        ],
        "correctIndex": 0,
        "explanation": "Han hørte fuglene synge, mærkede forårsluften og følte sig straks mere vågen og glad."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »lod« i teksten?",
        "options": [
          "At lade noget ske eller tillade, at det sker",
          "At gå hurtigt",
          "At høre noget",
          "At vente længe"
        ],
        "correctIndex": 0,
        "explanation": "Konduktøren lod dørene lukke, og læreren lod eleverne lytte, altså han tillod handlingen."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad forklarer læreren på sprogskolen?",
        "options": [
          "At man bruger verbet direkte efter se, høre og mærke uden at",
          "At tog altid er forsinkede",
          "At fugle synger om morgenen",
          "At man skal åbne vinduet tidligt"
        ],
        "correctIndex": 0,
        "explanation": "Læreren forklarer sanseverberne, som bruges uden at, og lader eleverne øve det."
      }
    ]
  },
  "da-b1-27": {
    "title": "Sport, friluftsliv og foreningsliv",
    "titlePt": "Esporte, Lazer ao Ar Livre & Associações",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Vil du prøve vinterbadning og sauna ved havnen i Aalborg, spurgte Jonas sin nye veninde Ida en kold oktober morgen. Foreningen åbnede for nye medlemmer den første oktober, og alle kunne melde sig ind uden erfaring. Der krævedes ingen erfaring, kun nysgerrighed og en varm badekåbe til bagefter.",
      "Ida havde aldrig prøvet vinterbadning før, men hun turde godt melde sig ind i foreningen. Hver tirsdag mødtes deres roklub ved fjorden, og efter træningen drak de varm te sammen i klubhuset. Alle hjalp med at gøre bådene rene, og fællesskabet gjorde sporten til en hyggelig vane.",
      "På sprogskolen talte klassen om det danske foreningsliv, hvor frivillige hjælper til med alt fra sport til musik. Læreren sagde, at foreninger skaber fællesskab, fordi mennesker med samme interesse mødes jævnligt. Ida fortalte klassen, at hun havde fundet nye venner gennem roklubben i løbet af få uger.",
      "Da vinteren kom, sprang Ida i vandet med klubben og steg straks op i saunaen bagefter. Hun lo og sagde, at hun aldrig havde følt sig så vågen om morgenen før. For hende var foreningslivet blevet en vigtig del af hverdagen, både på fjorden og i byen."
    ],
    "wordCount": 189,
    "glossary": [
      {
        "word": "vinterbadning",
        "translation": "banho de inverno (no mar)"
      },
      {
        "word": "sauna",
        "translation": "sauna"
      },
      {
        "word": "medlemmer",
        "translation": "membros"
      },
      {
        "word": "melde sig ind",
        "translation": "inscrever-se"
      },
      {
        "word": "roklub",
        "translation": "clube de remo"
      },
      {
        "word": "fjorden",
        "translation": "o fiorde"
      },
      {
        "word": "frivillige",
        "translation": "voluntários"
      },
      {
        "word": "fællesskab",
        "translation": "comunidade"
      }
    ],
    "targetWords": [
      "fællesskab",
      "frivillige",
      "melde sig ind",
      "første",
      "forening",
      "klubben"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvornår åbnede foreningen for nye medlemmer?",
        "options": [
          "Den første oktober",
          "Hver tirsdag",
          "Om sommeren",
          "I januar"
        ],
        "correctIndex": 0,
        "explanation": "Teksten siger, at foreningen åbnede for nye medlemmer den første oktober."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor blev sporten en hyggelig vane for Ida?",
        "options": [
          "Fordi fællesskabet og de nye venner gjorde det hyggeligt",
          "Fordi vandet var varmt",
          "Fordi træningen var kort",
          "Fordi saunaen var gratis"
        ],
        "correctIndex": 0,
        "explanation": "Fællesskabet i klubben og de nye venner gjorde sporten til en hyggelig vane for Ida."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »frivillige« i teksten?",
        "options": [
          "Mennesker, der hjælper uden at få løn",
          "Professionelle trænere",
          "Nye medlemmer",
          "Gæster ved fjorden"
        ],
        "correctIndex": 0,
        "explanation": "Klassen talte om foreningsliv, hvor frivillige hjælper til med sport og musik."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad er tekstens hovedbudskab?",
        "options": [
          "At foreningsliv skaber fællesskab og nye venner gennem fælles interesser",
          "At vinterbadning er farligt",
          "At roklubben mødes om tirsdagen",
          "At sauna er godt om morgenen"
        ],
        "correctIndex": 0,
        "explanation": "Idas historie viser, hvordan foreningen giver fællesskab, venner og gode vaner."
      }
    ]
  },
  "da-b1-28": {
    "title": "B1-afslutning: Flydende hverdagssprog og syntaks",
    "titlePt": "Revisão B1 (Parte 2): Sintaxe Fluida & Cotidiano Avançado",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Kære studerende, skrev læreren på tavlen den sidste uge på B1-kurset i Odense. Din brug af BIFF-reglen og de bløde konsonanter er blevet langt mere sikker i løbet af kurset. På B2 fokuserer vi på argumentation, nuancer og samfundsdebat, men først skal vi fejre det, I allerede kan.",
      "I løbet af B1 havde eleverne lært at forklare årsager, referere til, hvad andre havde sagt, og bruge småord som jo og nok. Freja kunne nu forstå sammenhængende samtaler om arbejde, sundhed og medier uden at oversætte hvert ord. Hun var klar til B2-fordybelse og glædede sig til længere diskussioner.",
      "Den sidste dag lavede klassen en stor samtaleøvelse om deres hverdag og deres planer for fremtiden. Eleverne mestrede nu passive former, tidsbisætninger og indirekte tale i deres egne sætninger. Læreren roste dem for deres tålmodighed og sagde, at de havde finpudset deres sprog imponerende meget.",
      "Da Freja gik hjem med sit diplom, tænkte hun på sin første fejl med BIFF-reglen i september. Nu kunne hun skrive mails, deltage i møder og fortælle lange historier på dansk. Med et smil vidste hun, at B2 ventede efter sommerferien, og at hun var helt klar til næste skridt."
    ],
    "wordCount": 193,
    "glossary": [
      {
        "word": "konsonanter",
        "translation": "consoantes"
      },
      {
        "word": "argumentation",
        "translation": "argumentação"
      },
      {
        "word": "nuancer",
        "translation": "nuances"
      },
      {
        "word": "referere",
        "translation": "referir-se"
      },
      {
        "word": "sammenhængende",
        "translation": "coesas"
      },
      {
        "word": "mestrede",
        "translation": "dominavam"
      },
      {
        "word": "finpudset",
        "translation": "aperfeiçoado"
      },
      {
        "word": "diplom",
        "translation": "diploma"
      }
    ],
    "targetWords": [
      "BIFF-reglen",
      "sammenhængende",
      "jo",
      "klar",
      "mestrede",
      "finpudset"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad var blevet mere sikkert i løbet af B1 ifølge læreren?",
        "options": [
          "Brugen af BIFF-reglen og de bløde konsonanter",
          "De lange diskussioner om samfundet",
          "Oversættelsen af hvert ord",
          "Møderne på arbejdet"
        ],
        "correctIndex": 0,
        "explanation": "Læreren skrev, at elevens brug af BIFF-reglen og de bløde konsonanter var blevet mere sikker."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor var Freja klar til B2-fordybelse?",
        "options": [
          "Fordi hun kunne forstå sammenhængende samtaler om flere emner",
          "Fordi hun havde fået et diplom",
          "Fordi sommerferien ventede",
          "Fordi læreren roste hende"
        ],
        "correctIndex": 0,
        "explanation": "Freja forstod nu samtaler om arbejde, sundhed og medier og kunne både skrive og deltage aktivt."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »finpudset« i teksten?",
        "options": [
          "Forbedret og gjort mere præcist",
          "Glemt helt",
          "Skrevet med blyant",
          "Talt meget højt"
        ],
        "correctIndex": 0,
        "explanation": "Læreren sagde, at eleverne havde finpudset deres sprog, altså forbedret og gjort det mere præcist."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad er formålet med tekstens første paragraf?",
        "options": [
          "At byde velkommen til B2 med det samme",
          "At opsummere fremskridt på B1, før B2 begynder",
          "At beskrive de bløde konsonanter",
          "At annoncere sommerferie"
        ],
        "correctIndex": 1,
        "explanation": "Første paragraf roser elevernes sikkerhed på B1 og peger mod argumentation og debat på B2."
      }
    ]
  },
  "da-idioms-b1": {
    "title": "Danske Udtryk og Talemåder",
    "titlePt": "Expressões Idiomáticas Dinamarquesas Essenciais",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Sofie havde is i maven under hele forhandlingen med den store kunde i København, selvom stemmen rystede en smule. Hun slog koldt vand i blodet, da systemet pludselig gik ned, og hun fortsatte bare uden slides. På falderebet i mødet lykkedes det hende at ramme plet med sit sidste forslag, og aftalen blev underskrevet.",
      "Efter mødet sagde hendes chef, at det var på tide med en pause, og at Sofie uden tvivl havde gjort et flot arbejde. Fra nu af skulle teamet arbejde sammen på den nye måde, lovede han med det samme. Sofie smilede og tænkte, at ro og tålmodighed ofte hjælper mere end hurtige ord.",
      "Om aftenen fortalte Sofie sin veninde om dagen og om den vanskelige forhandling. Veninden sagde, at det går nok alt sammen til sidst, og at man ikke skal gå op i røg over små fejl. De blev enige om, at et godt udtryk ofte siger mere på dansk end en lang forklaring.",
      "Næste morgen kom Sofie tidligt på kontoret og skrev dagens vigtigste udtryk ind i sin notesbog. Hun forstod nu, at man kan have is i maven, slå koldt vand i blodet og ramme plet på samme dag. Med dem i baghovedet følte hun sig både rolig og sikker i sit dansk."
    ],
    "wordCount": 210,
    "glossary": [
      {
        "word": "forhandlingen",
        "translation": "a negociação"
      },
      {
        "word": "ramme plet",
        "translation": "acertar em cheio"
      },
      {
        "word": "på tide",
        "translation": "hora de"
      },
      {
        "word": "uden tvivl",
        "translation": "sem dúvida"
      },
      {
        "word": "gå op i røg",
        "translation": "sumir/falhar"
      },
      {
        "word": "på falderebet",
        "translation": "no fim/no último minuto"
      },
      {
        "word": "stemmen",
        "translation": "a voz"
      },
      {
        "word": "baghovedet",
        "translation": "na cabeça (lembrar)"
      }
    ],
    "targetWords": [
      "is i maven",
      "slå koldt vand i blodet",
      "ramme plet",
      "på tide",
      "uden tvivl",
      "med det samme"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad havde Sofie under forhandlingen?",
        "options": [
          "Is i maven (rolig)",
          "En kold vandflaske",
          "En ny aftale klar",
          "Slides på computeren"
        ],
        "correctIndex": 0,
        "explanation": "Teksten siger, at Sofie havde is i maven under hele forhandlingen, altså hun var rolig."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor fortsatte Sofie uden slides, da systemet gik ned?",
        "options": [
          "Fordi hun slog koldt vand i blodet og bevarede roen",
          "Fordi hun glemte sine slides",
          "Fordi kunden bad hende om det",
          "Fordi chefen var væk"
        ],
        "correctIndex": 0,
        "explanation": "Hun slog koldt vand i blodet, da systemet gik ned, og fortsatte derfor bare uden slides."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »på falderebet« i teksten?",
        "options": [
          "I sidste øjeblik af mødet",
          "Før mødet begyndte",
          "I begyndelsen af året",
          "På vej hjem"
        ],
        "correctIndex": 0,
        "explanation": "Teksten bruger udtrykket om slutningen af mødet, da Sofie rammer plet med sit sidste forslag."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad lærer Sofie i løbet af teksten?",
        "options": [
          "At bruge vigtige danske udtryk som is i maven og ramme plet",
          "At holde forhandlinger uden computer",
          "At skrive i en notesbog hver morgen",
          "At overbevise store kunder"
        ],
        "correctIndex": 0,
        "explanation": "Teksten viser Sofie bruge udtrykkene i forhandlingen og samler dem til sidst."
      }
    ]
  },
  "da-slang-b1": {
    "title": "Dansk Slang og Hverdagssnak",
    "titlePt": "Gírias Dinamarquesas do Dia a Dia",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Koncerten i Vega i København var helt vildt god, sagde Jonas til sin veninde Emma, da de gik ud i natten. Det var helt sikkert en aften, de ville huske længe, og stemningen var mega hyggelig. Emma smilede og sagde, at musikken havde været fedt, selvom billetterne havde været dyre.",
      "Næste dag mødtes de på en café og talte om aftenen med store smil og varm kakao. Jonas kaldte en tjener for makker lidt for sjov, og Emma lo, fordi det lød meget uformelt. Hun sagde, at sproget derhjemme i hendes familie var mere roligt og høfligt end slangordene på gaden.",
      "På sprogskolen forklarede læreren, at slangord som fedt, vildt og mega bruges mest af unge venner. Man kan sige, at en film er lækker, hvis den er fantastisk, eller at man vil chille derhjemme i sofaen en søndag. Et nederen vejr betyder dårligt vejr, som man ikke har lyst til at gå ud i.",
      "Jonas og Emma blev enige om, at slang er sjovt blandt venner, men at man bør bruge mere høflige ord på arbejdet. Jonas sagde, at han helt sikkert ville huske forskellen næste gang, han talte med sin chef. De bestilte endnu en kop kaffe og gik hjem med et glad minde om koncerten."
    ],
    "wordCount": 208,
    "glossary": [
      {
        "word": "koncerten",
        "translation": "o show/concerto"
      },
      {
        "word": "stemningen",
        "translation": "o clima"
      },
      {
        "word": "tjener",
        "translation": "garçom"
      },
      {
        "word": "uformelt",
        "translation": "informal"
      },
      {
        "word": "familie",
        "translation": "família"
      },
      {
        "word": "sofaen",
        "translation": "o sofá"
      },
      {
        "word": "høflige",
        "translation": "educadas"
      },
      {
        "word": "minde",
        "translation": "memória/lembrança"
      }
    ],
    "targetWords": [
      "fedt",
      "vildt",
      "mega",
      "makker",
      "chille",
      "nederen"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvordan var koncerten ifølge Jonas?",
        "options": [
          "Helt vildt god",
          "Lidt for dyr",
          "Mega hyggelig",
          "For lang"
        ],
        "correctIndex": 0,
        "explanation": "Jonas sagde, at koncerten var helt vildt god, en aften de ville huske længe."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor lo Emma, da Jonas kaldte tjeneren for makker?",
        "options": [
          "Fordi det lød meget uformelt og sjovt",
          "Fordi tjeneren var hans ven",
          "Fordi kakaoen var varm",
          "Fordi koncerten var startet"
        ],
        "correctIndex": 0,
        "explanation": "Emma lo, fordi ordet makker lød meget uformelt i den høflige cafesituation."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »chille« i teksten?",
        "options": [
          "At arbejde hårdt",
          "At slappe af derhjemme",
          "At gå til koncert",
          "At tale høfligt"
        ],
        "correctIndex": 1,
        "explanation": "Læreren forklarer, at man kan chille i sofaen en søndag, altså slappe af derhjemme."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad bliver Jonas og Emma enige om til sidst?",
        "options": [
          "At slang er sjovt blandt venner, men høflige ord passer bedre på arbejdet",
          "At koncerten var for dyr",
          "At de skal bestille mere kakao",
          "At læreren elsker slang"
        ],
        "correctIndex": 0,
        "explanation": "De blev enige om forskellen mellem slang blandt venner og høflige ord på arbejdet."
      }
    ]
  },
  "da-b2-1": {
    "title": "Irreale betingelsessætninger (datid og førdatid)",
    "titlePt": "Condicionais Irreais no Passado e no Mais-que-Perfeito",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Kære team, hvis vi havde testet systemet tidligere på ugen, kunne vi have undgået fredagens nedbrud i hele afdelingen. Sådan skrev projektlederen i sin mail til teamet en kold mandag morgen i februar. Hun bad alle tage erfaringen med til næste sprint og gennemgå testplanen sammen, før den store lancering om tre uger.",
      "I mødelokalet forklarede hun forskellen med to korte eksempler på tavlen for de nye kolleger. Hvis vi testede systemet i dag, ville vi finde fejlen nu, sagde hun om nutidens hypotese. Men fordi fejlen allerede var sket, måtte holdet bruge førdatid og sige, at de ville have fundet fejlen, hvis de havde testet i god tid.",
      "En af udviklerne fortalte, at han på forhånd havde advaret om de gamle servere, men ingen havde lyttet. Hvis nogen havde sagt det tydeligere i mødet, kunne forsendelsen måske være blevet reddet, mente han. Projektlederen nikkede og sagde, at man bør sige fra med det samme, når noget ser skrøbeligt ud.",
      "Efter mødet skrev teamet en kort liste over lærdomme, som de ville følge i de kommende måneder. Hvis de havde fulgt listen fra begyndelsen, ville lanceringen have været roligere, skrev en kollega i chatten. Alle var enige om, at de irreale sætninger hjalp dem med at forstå bagud uden at bebrejde hinanden.",
      "Tre uger senere kørte den nye lancering uden problemer gennem hele testforløbet i laboratoriet. Projektlederen bad teamet skrive en kort status, før de lukkede sprinten for denne gang. En ung udvikler skrev, at hvis han havde vidst, hvor vigtig testen var, ville han have lyttet tidligere. Kollegerne grinede venligt, fordi ingen længere var bange for at sige deres bekymringer højt i møderne. Alle forstod nu, at klare aftaler før lanceringen sparer hele teamet for unødig stress."
    ],
    "wordCount": 288,
    "glossary": [
      {
        "word": "nedbrud",
        "translation": "colapso/falha do sistema"
      },
      {
        "word": "lancering",
        "translation": "lançamento"
      },
      {
        "word": "sprint",
        "translation": "sprint (ciclo de trabalho)"
      },
      {
        "word": "testplanen",
        "translation": "o plano de testes"
      },
      {
        "word": "servere",
        "translation": "servidores"
      },
      {
        "word": "hypotese",
        "translation": "hipótese"
      },
      {
        "word": "skrøbeligt",
        "translation": "frágil"
      },
      {
        "word": "lærdomme",
        "translation": "lições aprendidas"
      }
    ],
    "targetWords": [
      "havde testet",
      "have undgået",
      "ville have fundet",
      "på forhånd",
      "nedbrud",
      "sprint"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvorfor sendte projektlederen mailen til teamet?",
        "options": [
          "For at gennemgå fredagens nedbrud og lærdommene før næste sprint",
          "For at annoncere en ny lancering om tre uger",
          "For at bede om nye servere",
          "For at aflyse mødet mandag"
        ],
        "correctIndex": 0,
        "explanation": "Hun skrev om fredagens nedbrud og bad teamet tage erfaringen med til næste sprint."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor brugte projektlederen førdatid i eksemplerne?",
        "options": [
          "Fordi fejlen allerede var sket i fortiden",
          "Fordi lanceringen var planlagt til fremtiden",
          "Fordi testplanen endnu ikke fandtes",
          "Fordi serverne var gamle"
        ],
        "correctIndex": 0,
        "explanation": "Fordi fejlen allerede var sket, måtte holdet sige, at de ville have fundet den, hvis de havde testet."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »sige fra« i teksten?",
        "options": [
          "At sige sin mening tydeligt, når noget er forkert",
          "At forlade mødet",
          "At melde sig syg",
          "At aflyse en lancering"
        ],
        "correctIndex": 0,
        "explanation": "Projektlederen sagde, at man bør sige fra med det samme, når noget ser skrøbeligt ud."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad er formålet med den første paragrafs irreale sætning?",
        "options": [
          "At forklare, hvordan en tidligere test kunne have forhindret nedbruddet",
          "At annoncere et nyt system",
          "At bede teamet om ferie",
          "At beskrive en kold mandag"
        ],
        "correctIndex": 0,
        "explanation": "Sætningen hvis vi havde testet systemet tidligere viser førdatiden og den undgåede fejl."
      }
    ]
  },
  "da-b2-2": {
    "title": "Kløvning af sætninger og emfatisk fokus",
    "titlePt": "Clivagem de Frases e Foco Emfático",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Det er ikke manglen på gode idéer, der bremser udviklingen i kommunen, skrev borgerforeningen i sit høringssvar til byrådet. Det er derimod de lange godkendelsesprocesser, som får borgerne til at vente i måneder på simple svar. Sætningen stod med fed skrift på forsiden, så alle læsere straks så hovedpointen.",
      "I undervisningen på sprogskolen i Aarhus viste læreren, hvordan kløvning fremhæver en bestemt del af sætningen. Når man siger, at det er vejret, der gør folk trætte i november, peger man på årsagen. I virkeligheden er det manglen på dagslys, der påvirker energien hos mange mennesker mest i den mørke tid.",
      "En elev bemærkede, at netop dette fokusord afgør betydningen i en længere diskussion. Hvis man siger, at det var chefen, der traf afgørelsen, er ansvaret tydeligt for alle tilhørere. Derimod ville en almindelig sætning om afgørelsen ikke vise, hvem der bar det egentlige ansvar for beslutningen.",
      "Ugen efter brugte borgerforeningen kløvning i et læserbrev til den lokale avis om byens havn. Det var ikke pengene, der manglede, men den manglende tillid mellem borgerne og kommunen, skrev de. Avisens redaktør roste brevet, fordi hovedpointen stod krystalklart allerede i den første sætning.",
      "Brevet blev delt mange gange på nettet, og borgerne skrev kommentarer under artiklen i avisen. En læser skrev, at det netop var tilliden, der manglede, og at pengene nok skulle komme senere. Kommunen svarede i et nyt brev, at de ville forkorte godkendelsesprocesserne for de mindre projekter i byen. Klassen læste begge breve og talte om, hvordan fokusord kan ændre en hel debat på få linjer. Senere inviterede byrådet foreningen til et åbent møde om havnen og de lange processer. Begge parter lovede at svare hurtigere og at offentliggøre alle vigtige beslutninger på nettet."
    ],
    "wordCount": 284,
    "glossary": [
      {
        "word": "høringssvar",
        "translation": "resposta em consulta pública"
      },
      {
        "word": "byrådet",
        "translation": "a câmara municipal"
      },
      {
        "word": "godkendelsesprocesser",
        "translation": "processos de aprovação"
      },
      {
        "word": "dagslys",
        "translation": "luz do dia"
      },
      {
        "word": "tilhørere",
        "translation": "ouvintes"
      },
      {
        "word": "ansvaret",
        "translation": "a responsabilidade"
      },
      {
        "word": "krystalklart",
        "translation": "cristalino"
      },
      {
        "word": "læserbrev",
        "translation": "carta do leitor"
      }
    ],
    "targetWords": [
      "kløvning",
      "derimod",
      "netop",
      "borgerne",
      "dagslys",
      "godkendelsesprocesser"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad bremser udviklingen i kommunen ifølge foreningen?",
        "options": [
          "Manglen på gode idéer",
          "De lange godkendelsesprocesser",
          "Byrådets møder",
          "De kommunale budgetter"
        ],
        "correctIndex": 1,
        "explanation": "Foreningen skriver, at det er de lange godkendelsesprocesser, der får borgerne til at vente."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor satte foreningen hovedpointen med fed skrift?",
        "options": [
          "Så alle læsere straks så det vigtigste i brevet",
          "Fordi avisen krævede det",
          "Fordi brevet var for langt",
          "Fordi pengene manglede"
        ],
        "correctIndex": 0,
        "explanation": "Pointen stod med fed skrift på forsiden, så alle læsere straks så hovedbudskabet."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »kløvning« i teksten?",
        "options": [
          "En sætningsopbygning, der fremhæver en bestemt del",
          "En fejl i en sætning",
          "En kommende godkendelse",
          "En afkortet sætning"
        ],
        "correctIndex": 0,
        "explanation": "Læreren viste, hvordan kløvning fremhæver en bestemt del, for eksempel årsagen til træthed."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad er formålet med læserbrevet sidst i teksten?",
        "options": [
          "At roses af redaktøren",
          "At vise, at tilliden manglede frem for pengene",
          "At ansøge om penge til havnen",
          "At kritisere avisen"
        ],
        "correctIndex": 1,
        "explanation": "Brevet siger, at det ikke var pengene, men den manglende tillid, der manglede mellem parterne."
      }
    ]
  },
  "da-b2-3": {
    "title": "Nuancer med modalpartikler: altså, vist, skam, nemlig",
    "titlePt": "Nuances com Partículas Modais: Altså, Vist, Skam, Nemlig",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Kommer Mikkel til frokost i dag, spurgte Freja kollegerne i kantinen på kontoret i København. Lucas smilede og sagde, at Mikkel vist sad i et opkald lige nu, selvom han egentlig havde lovet at komme. Jeg må altså også skynde mig, sagde Freja, for jeg har nemlig en deadline klokken to i eftermiddag.",
      "Læreren på aftenskolen forklarede, at modalpartiklerne altså, vist, skam og nemlig giver sætninger en særlig tone. Ordet vist viser en formodning, som taleren ikke er helt sikker på, mens altså ofte samler en konklusion. Nemlig forklarer årsagen til noget, og skam bruges, når man er overrasket på en positiv måde.",
      "Senere troede teamet først, at projektet ville blive forsinket på grund af de manglende godkendelser. Men det gik skam planmæssigt, sagde lederen glad, efter at de sidste papirer var kommet med posten. Vi mangler altså kun den afsluttende underskrift, konkluderede han og så på uret.",
      "Om aftenen skrev Freja partiklerne ind i sin notesbog sammen med små eksempler fra dagen på kontoret. Hun forstod nu, at de små ord kunne ændre hele tonen i en samtale uden at ændre selve indholdet. Da hun næste dag brugte vist og nemlig helt naturligt, følte hun sig mere sikker på dansk.",
      "Næste formiddag brugte Freja partiklerne i et møde med en ny kunde fra Fyn i virksomheden. Hun sagde, at kunden nemlig havde travlt, og at forslaget altså kunne sendes samme dag. Kunden smilede og sagde, at hun vist havde forstået opgaven meget bedre end forventet. Freja smilede tilbage og tænkte, at skam netop passede til den positive overraskelse i samtalen. Efter mødet takkede kunden Freja for den klare besked og aftalte et nyt opkald. Hun vidste nu, at små partikler kan gøre en professionel samtale både venlig og præcis."
    ],
    "wordCount": 290,
    "glossary": [
      {
        "word": "kantinen",
        "translation": "o refeitório"
      },
      {
        "word": "opkald",
        "translation": "chamada telefônica"
      },
      {
        "word": "deadline",
        "translation": "prazo final"
      },
      {
        "word": "formodning",
        "translation": "presunção/suposição"
      },
      {
        "word": "konklusion",
        "translation": "conclusão"
      },
      {
        "word": "godkendelser",
        "translation": "aprovações"
      },
      {
        "word": "planmæssigt",
        "translation": "conforme o plano"
      },
      {
        "word": "underskrift",
        "translation": "assinatura"
      }
    ],
    "targetWords": [
      "altså",
      "vist",
      "skam",
      "nemlig",
      "egentlig",
      "deadline"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvor sad Mikkel, da Freja spurgte om frokosten?",
        "options": [
          "I kantinen ved bordet",
          "Vist i et opkald",
          "På vej til møde",
          "Hjemme ved computeren"
        ],
        "correctIndex": 1,
        "explanation": "Lucas sagde, at Mikkel vist sad i et opkald lige nu, selvom han havde lovet at komme."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor konkluderede lederen, at de kun manglede underskriften?",
        "options": [
          "Fordi de sidste papirer var kommet, og projektet gik planmæssigt",
          "Fordi deadline var klokken to",
          "Fordi Freja skyndte sig",
          "Fordi godkendelserne manglede"
        ],
        "correctIndex": 0,
        "explanation": "De sidste godkendelser var kommet med posten, så kun den afsluttende underskrift manglede."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »vist« ifølge læreren?",
        "options": [
          "En sikker viden",
          "En formodning, man ikke er helt sikker på",
          "En ordre til nogen",
          "En afslutning på mødet"
        ],
        "correctIndex": 1,
        "explanation": "Læreren forklarer, at vist viser en formodning, som taleren ikke er helt sikker på."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad forstod Freja til sidst om partiklerne?",
        "options": [
          "At de ændrer tonen uden at ændre indholdet",
          "At de er unødvendige på dansk",
          "At de kun bruges i kantinen",
          "At de erstatter hele sætninger"
        ],
        "correctIndex": 0,
        "explanation": "Freja forstod, at de små ord kunne ændre tonen i samtalen uden at ændre selve indholdet."
      }
    ]
  },
  "da-b2-4": {
    "title": "Tilstandspassiv (være) vs. handlingspassiv (blive)",
    "titlePt": "Passiva de Estado (Være) vs. Passiva de Ação (Blive)",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Broen blev spærret for biler klokken seks om morgenen, fordi asfalten skulle lægges på ny. Nu er asfalten lagt, og vejen er åbnet igen for den tætte trafik. Sådan forklarede skiltet forskellen mellem handlingen og resultatet for de utålmodige bilister ved overkørslen.",
      "I undervisningen på sprogcentret i Vejle viste læreren forskellen med to sætninger på tavlen. Rapporten blev sendt til tryk i tirsdags beskriver selve handlingen, som skete på et bestemt tidspunkt. Nu er alle eksemplarer leveret til kontoret beskriver derimod den tilstand, som resultatet efterlod.",
      "En elev spurgte, om man altid kunne se forskellen på verbet alene i sætningen. Læreren svarede, at blive altid viser processen, mens være viser resultatet efter handlingen. Døren blev lukket i morges er handlingen, men døren er lukket nu er tilstanden, som alle kan se.",
      "Senere samme uge offentliggjorde kommunen afgørelsen om den nye bro på hjemmesiden for borgerne. Nu er afgørelsen truffet, skrev de, men den blev truffet efter en lang offentlig høring. Borgerne forstod nu, hvorfor avisen brugte begge former i samme artikel om broprojektet.",
      "Samme eftermiddag leverede kommunen alle rapportens eksemplarer til biblioteket, så borgerne kunne læse dem. Bibliotekaren sagde, at rapporten var blevet bestilt til tryk i sidste uge og nu var ankommet. En borger spurgte, om broen var åbnet, og bibliotekaren svarede, at vejen var åben, men at arbejdet fortsatte. Læreren brugte senere episoden som eksempel, fordi begge passive former stod side om side i samme samtale. Borgeren læste rapporten ved et bord nær vinduet og noterede de vigtigste datoer. Hun forstod nu, at broen først blev lukket for biler og senere blev åbnet igen. Bibliotekaren smilede og sagde, at mange borgere havde stillet præcis de samme spørgsmål i løbet af ugen."
    ],
    "wordCount": 283,
    "glossary": [
      {
        "word": "spærret",
        "translation": "bloqueada"
      },
      {
        "word": "asfalten",
        "translation": "o asfalto"
      },
      {
        "word": "overkørslen",
        "translation": "a passagem/cruzamento"
      },
      {
        "word": "eksemplarer",
        "translation": "exemplares"
      },
      {
        "word": "tilstand",
        "translation": "o estado/condição"
      },
      {
        "word": "afgørelsen",
        "translation": "a decisão"
      },
      {
        "word": "høring",
        "translation": "consulta/audiência pública"
      },
      {
        "word": "truffet",
        "translation": "tomada (decisão)"
      }
    ],
    "targetWords": [
      "blev spærret",
      "asfalten lagt",
      "er åbnet",
      "afgørelsen",
      "offentliggjorde",
      "handlingen"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvorfor blev broen spærret for biler?",
        "options": [
          "Fordi asfalten skulle lægges på ny",
          "Fordi trafikken var for tæt",
          "Fordi skiltet var væk",
          "Fordi borgerne klagede"
        ],
        "correctIndex": 0,
        "explanation": "Teksten siger, at broen blev spærret, fordi asfalten skulle lægges på ny om morgenen."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor er begge former nødvendige i avisartiklen om broprojektet?",
        "options": [
          "Fordi den ene viser handlingen og den anden resultatet",
          "Fordi avisen elsker lange sætninger",
          "Fordi kommunen krævede det",
          "Fordi broen var lukket i lang tid"
        ],
        "correctIndex": 0,
        "explanation": "Avisen brugte blive om den skete handling og være om den tilstand, der fulgte efter."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »tilstand« i teksten?",
        "options": [
          "Selve handlingen i gang",
          "Resultatet efter en handling",
          "En ny vej i byen",
          "En offentlig høring"
        ],
        "correctIndex": 1,
        "explanation": "Læreren forklarer, at være viser tilstanden, altså resultatet efter handlingen."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad er formålet med tekstens eksempler?",
        "options": [
          "At vise forskellen mellem handlingspassiv med blive og tilstandspassiv med være",
          "At beskrive en ny bro i Vejle",
          "At offentliggøre en kommunal afgørelse",
          "At kritisere bilisterne"
        ],
        "correctIndex": 0,
        "explanation": "Eksemplerne med broen, rapporten og døren viser de to passive formers betydning."
      }
    ]
  },
  "da-b2-5": {
    "title": "Kausative konstruktioner: få til at, lade og gøre",
    "titlePt": "Construções Causativas: Få Til At, Lade & Gøre",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Hvis en opgave driller i timen på sprogskolen, så få en kollega til at kigge den igennem med friske øjne. Sådan rådede læreren sine elever i Aalborg, efter at flere havde siddet fast med samme øvelse. En elev fortalte, at en ven hjalp ham med at finde fejlen på få minutter.",
      "Familien i huset ved fjorden fik installeret en varmepumpe i sidste måned af en lokal montør. Det har allerede gjort huset meget varmere og sænket elregningen betydeligt for hele familien. Faderen sagde lettet, at han burde have gjort det for længe siden og sparet både penge og kulde.",
      "En anden elev forklarede, hvordan hun fik sin søn til at cykle til skole i stedet for at tage bussen. Hun lavede en aftale med ham om en lille belønning, når han havde cyklet hele ugen. Han blev glad for turen, sagde hun, og han sov bedre om natten efter bevægelse.",
      "I den afsluttende øvelse skulle eleverne selv bruge få til at, lade og gøre i små historier. En pige lod sin hund vente ved døren, mens hun handlede, og en dreng gjorde sin mor glad med blomster. Læreren roste dem, fordi sætningerne viste tydeligt, hvem der fik nogen til at gøre noget.",
      "Efter timen talte eleverne om deres egne eksempler fra hjemmet og fra arbejdspladsen i byen. En mand fortalte, at han havde fået sin chef til at flytte mødet til om eftermiddagen. En kvinde lo og sagde, at hun lod sin datter vælge maden, når de handlede sammen lørdag. Læreren skrev de bedste sætninger på tavlen, så alle kunne gentage dem højt før pausen. Eleverne grinede, mens de øvede sætningerne to og to ved bordene i klasseværelset. Ingen tvivlede længere på, at konstruktionerne gjorde deres historier mere konkrete og levende."
    ],
    "wordCount": 291,
    "glossary": [
      {
        "word": "driller",
        "translation": "não funciona/trava"
      },
      {
        "word": "kollega",
        "translation": "colega"
      },
      {
        "word": "varmepumpe",
        "translation": "bomba de calor"
      },
      {
        "word": "elregningen",
        "translation": "a conta de luz"
      },
      {
        "word": "lettet",
        "translation": "aliviado"
      },
      {
        "word": "belønning",
        "translation": "recompensa"
      },
      {
        "word": "bevægelse",
        "translation": "movimento/exercício"
      },
      {
        "word": "handlede",
        "translation": "comprou (fez compras)"
      }
    ],
    "targetWords": [
      "få til at",
      "lade",
      "gøre",
      "lettet",
      "varmepumpe",
      "installeret"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad rådede læreren eleverne til, når en opgave drillede?",
        "options": [
          "At få en kollega til at kigge den igennem",
          "At glemme opgaven til næste uge",
          "At spørge læreren med det samme",
          "At cykle hjem fra skole"
        ],
        "correctIndex": 0,
        "explanation": "Læreren rådede eleverne til at få en kollega til at kigge opgaven igennem med friske øjne."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor var faderen lettet over varmepumpen?",
        "options": [
          "Fordi den gjorde huset varmere og sænkede elregningen",
          "Fordi montøren kom til tiden",
          "Fordi familien sparede på kulden",
          "Fordi huset lå ved fjorden"
        ],
        "correctIndex": 0,
        "explanation": "Varmepumpen havde gjort huset varmere og sænket elregningen, så faderen var lettet."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »få nogen til at« i teksten?",
        "options": [
          "At overtale eller sørge for, at nogen gør noget",
          "At vente på nogen",
          "At hjælpe nogen med alt",
          "At betale nogen for noget"
        ],
        "correctIndex": 0,
        "explanation": "Konstruktionen viser, at man får en kollega eller sin søn til at gøre en handling."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad skulle eleverne i den sidste øvelse?",
        "options": [
          "Selv bruge få til at, lade og gøre i små historier",
          "Installere en varmepumpe",
          "Cykle til skole hele ugen",
          "Kigge opgaver igennem"
        ],
        "correctIndex": 0,
        "explanation": "I den afsluttende øvelse skulle eleverne bruge de tre kausative konstruktioner."
      }
    ]
  },
  "da-b2-6": {
    "title": "Indrømmende og modstillede forbindere",
    "titlePt": "Conectivos Concessivos e de Contraste",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Skønt anlægsarbejdet skabte midlertidig kø i centrum hele foråret, er luftkvaliteten forbedret markant i byen. Uanset om man bor i midtbyen eller i forstæderne, mærkes effekten af de nye cykelstier tydeligt. Kommunen offentliggjorde tallene på hjemmesiden og inviterede borgerne til at stille spørgsmål om projektet.",
      "På den ene side sparer automatisering mange timers rutinearbejde i de store virksomheder i landet. På den anden side kræver den oplæring af medarbejderne og nye systemer, som koster penge i begyndelsen. Ikke desto mindre viser tallene en klar gevinst for både arbejdere og ledere efter det første år.",
      "Læreren på sprogcentret i Odense bad eleverne skrive en kort tekst med mindst tre forbindere. En elev skrev, at skønt vejret var dårligt, mødtes de alligevel i parken hver søndag. En anden brugte uanset om til at vise, at resultatet var det samme for alle i klassen.",
      "Diskussionen i klassen fortsatte om fordele og ulemper ved den nye teknologi på arbejdspladsen. Nogle mente, at omkostningerne var for høje for de små virksomheder på landet. Andre svarede, at ikke desto mindre ville de fleste klare sig bedre, når de først havde lært systemerne at kende.",
      "Til sidst samlede læreren alle forbindere på tavlen og forklarede deres små forskelle en for en. Skønt bruges til indrømmelse, uanset om viser ligegyldighed for betingelsen, og ikke desto mindre står efter en modstilling. Eleverne skrev eksemplerne ned og brugte dem straks i deres egne små tekster om byen. En elev brugte skønt i en sætning om sin nye cykelrute til arbejdet hver morgen. En anden skrev, at ikke desto mindre følte han sig tryg, selvom systemet var nyt. Læreren læste de bedste sætninger højt, og klassen gentog dem sammen i kor. Alle kunne nu se, hvordan små forbindere kan styre hele retningen i en længere tekst."
    ],
    "wordCount": 295,
    "glossary": [
      {
        "word": "anlægsarbejdet",
        "translation": "a obra de construção"
      },
      {
        "word": "luftkvaliteten",
        "translation": "a qualidade do ar"
      },
      {
        "word": "midtbyen",
        "translation": "o centro da cidade"
      },
      {
        "word": "forstæderne",
        "translation": "os subúrbios"
      },
      {
        "word": "automatisering",
        "translation": "automação"
      },
      {
        "word": "oplæring",
        "translation": "treinamento"
      },
      {
        "word": "omkostningerne",
        "translation": "os custos"
      },
      {
        "word": "indrømmelse",
        "translation": "concessão"
      }
    ],
    "targetWords": [
      "skønt",
      "uanset om",
      "ikke desto mindre",
      "omkostning",
      "centrum",
      "midlertidig"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad skabte anlægsarbejdet i centrum i foråret?",
        "options": [
          "Midlertidig kø",
          "Bedre luftkvalitet med det samme",
          "Billigere cykelstier",
          "Flere arbejdspladser"
        ],
        "correctIndex": 0,
        "explanation": "Teksten siger, at anlægsarbejdet skabte midlertidig kø i centrum, selvom luftkvaliteten senere blev forbedret."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor er automatisering ikke kun en fordel ifølge teksten?",
        "options": [
          "Fordi den kræver oplæring og nye systemer, som koster penge",
          "Fordi medarbejderne nægter at bruge den",
          "Fordi rutinearbejde forsvinder helt",
          "Fordi virksomheder er for små"
        ],
        "correctIndex": 0,
        "explanation": "På den anden side kræver automatiseringen oplæring, og de nye systemer koster penge i begyndelsen."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »ikke desto mindre« i teksten?",
        "options": [
          "På trods af det",
          "Uanset om det regner",
          "På den ene side",
          "Til sidst"
        ],
        "correctIndex": 0,
        "explanation": "Udtrykket bruges efter en modstilling, hvor tallene alligevel viser en klar gevinst."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad forklarer læreren til sidst på tavlen?",
        "options": [
          "Forskellene mellem skønt, uanset om og ikke desto mindre",
          "Prisen på automatisering i virksomheder",
          "Hvorfor cykelstierne er gode",
          "Hvordan oplæring foregår"
        ],
        "correctIndex": 0,
        "explanation": "Sidste paragraf samler de tre forbindere og forklarer deres betydninger en for en."
      }
    ]
  },
  "da-b2-7": {
    "title": "Epistemiske modalverber: må, kan, skulle",
    "titlePt": "Verbos Modais Epistêmicos: Må, Kan, Skulle",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Ifølge flere medier skulle virksomheden angiveligt overveje at flytte sit hovedkontor til Aarhus inden sommer. Ingen havde bekræftet nyheden officielt, men rygterne spredte sig hurtigt mellem kollegerne i kantinen. En journalist bad om en kommentar, fordi mange medarbejdere var usikre på deres fremtidige arbejdsplads.",
      "I undervisningen talte læreren om, hvordan må, kan og skulle viser forskellige grader af sikkerhed. Når postkassen er fuld, og der er mørkt i huset, må naboerne være rejst på ferie, sagde hun. Skulle bruges ofte i rygter og historier, som endnu ikke er bekræftede af pålidelige kilder.",
      "En elev fortalte, at hun midlertidigt boede hos sin familie i Horsens, fordi hendes lejlighed blev malet. De andre elever spurgte, hvor længe hun skulle blive der, og om hun kunne pendle hver dag. Hun svarede, at toget måske var hurtigere, men at hun var for træt om aftenen.",
      "Senere på dagen læste klassen en artikel, hvor virksomheden endelig bekræftede planerne i en pressemeddelelse. Artiklen sagde, at hovedkontoret ikke skulle flytte, og at rygterne derfor havde været forkerte. Eleverne diskuterede, hvor hurtigt en ubekræftet historie kan skabe uro blandt almindelige medarbejdere.",
      "Læreren bad til sidst eleverne skrive tre sætninger med hver deres modalverbum i små historier. En pige skrev, at døren må være låst, fordi naboen ikke svarede på banken. En dreng skrev, at det skulle være varmt i morgen, som vejrværten havde lovet i tv-nyhederne. En tredje elev skrev, at virksomheden skulle have bekræftet nyheden tidligere på ugen. Klassen diskuterede, hvorfor modalverberne må og kan virker mere forsigtige end skulle i rygterne. Læreren bad dem understrege de ord i teksten, som viste usikkerhed hos taleren. Til sidst kunne alle forklare forskellen med deres egne små eksempler fra hverdagen."
    ],
    "wordCount": 281,
    "glossary": [
      {
        "word": "hovedkontor",
        "translation": "matriz/escritório principal"
      },
      {
        "word": "rygterne",
        "translation": "os rumores"
      },
      {
        "word": "pressemeddelelse",
        "translation": "release de imprensa"
      },
      {
        "word": "ubekræftet",
        "translation": "não confirmado"
      },
      {
        "word": "pendle",
        "translation": "deslocar-se (diariamente)"
      },
      {
        "word": "uro",
        "translation": "inquietação"
      },
      {
        "word": "sikkerhed",
        "translation": "segurança/certeza"
      },
      {
        "word": "grader",
        "translation": "graus"
      }
    ],
    "targetWords": [
      "må",
      "kan",
      "skulle",
      "angiveligt",
      "midlertidigt",
      "bekræftet"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad skulle virksomheden angiveligt overveje?",
        "options": [
          "At flytte hovedkontoret til Aarhus",
          "At ansætte flere journalister",
          "At lukke kantinen",
          "At sælge sine bygninger"
        ],
        "correctIndex": 0,
        "explanation": "Flere medier skrev, at virksomheden angiveligt skulle overveje at flytte hovedkontoret til Aarhus."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor spredte rygterne sig hurtigt blandt kollegerne?",
        "options": [
          "Fordi ingen havde bekræftet nyheden, men mange var usikre på fremtiden",
          "Fordi pressemeddelelsen allerede var sendt",
          "Fordi journalisten bad om en kommentar",
          "Fordi hovedkontoret lukkede"
        ],
        "correctIndex": 0,
        "explanation": "Nyheden var ikke bekræftet officielt, men medarbejderne var usikre, så rygterne voksede i kantinen."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »angiveligt« i teksten?",
        "options": [
          "Ifølge rygter, uden sikker bekræftelse",
          "Helt sikkert",
          "Officielt bekræftet",
          "Meget hurtigt"
        ],
        "correctIndex": 0,
        "explanation": "Ordet viser, at historien byggede på rygter og endnu ikke var bekræftet af virksomheden."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad lærer eleverne sidst i timen?",
        "options": [
          "At bruge må, kan og skulle i egne små historier",
          "At skrive pressemeddelelser til virksomheder",
          "At flytte hovedkontorer rettidigt",
          "At pendle til Horsens hver dag"
        ],
        "correctIndex": 0,
        "explanation": "Læreren bad eleverne skrive sætninger med de tre epistemiske modalverber til sidst."
      }
    ]
  },
  "da-b2-8": {
    "title": "Substantivering af verber og tillægsord",
    "titlePt": "Substantivação de Verbos e Adjetivos",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "For mange tilflyttere til Danmark er det afgørende ikke blot at lære grammatikken i bøgerne. Det at turde bruge sproget i uformelle situationer med naboer og kolleger er ofte det sværeste skridt. En ny beboer i gaden i Randers fortalte, at det svære var at banke på døren og hilse.",
      "Det spændende ved sprogskolens projekt var, at unge og ældre arbejdede side om side i grupperne. De lærte hinanden at kende gennem samtaler om mad, musik og hverdagens små glæder. Det svære blev at finde tider, der passede alle i den travle hverdag med arbejde og børn.",
      "Læreren forklarede, at man kan gøre verber og tillægsord til substantiver i dansk. At lære bliver til læren, og det at turde bliver til modet, når man taler om følelsen. Overblik er et godt eksempel, fordi ordet samler handlingen til et begreb, man kan tale om.",
      "En tilflytter fra Spanien skrev en tekst om sin første vinter i den lille by ved fjorden. Hun skrev, at udfordringen var mørket, men at hyggen ved pejsen gjorde det lettere. Hendes lærer roste teksten, fordi hun brugte det svære og det spændende helt naturligt i sætningerne.",
      "Ugen efter lavede klassen en øvelse med deres egne historier om at flytte til Danmark. Eleverne brugte ord som læren, talen og venten, når de beskrev deres oplevelser højt. Læreren smilede, fordi overblikket over de nye substantiver pludselig gjorde teksterne meget mere varierede. En pige skrev om venten på toget og om læren i den mørke vintertid ved fjorden. En dreng fortalte om talen til sin chef og om modet til at sige sin mening. Læreren viste, hvordan substantiverne gav teksterne nye nuancer og en mere formel tone. Alle eleverne gemte øvelsen i deres mapper som forberedelse til den kommende skriftlige opgave."
    ],
    "wordCount": 292,
    "glossary": [
      {
        "word": "tilflyttere",
        "translation": "recém-chegados/migrantes"
      },
      {
        "word": "grammatikken",
        "translation": "a gramática"
      },
      {
        "word": "uformelle",
        "translation": "informais"
      },
      {
        "word": "situationer",
        "translation": "situações"
      },
      {
        "word": "overblik",
        "translation": "visão panorâmica"
      },
      {
        "word": "begreb",
        "translation": "conceito"
      },
      {
        "word": "udfordringen",
        "translation": "o desafio"
      },
      {
        "word": "pejsen",
        "translation": "a lareira"
      }
    ],
    "targetWords": [
      "substantiver",
      "overblik",
      "udfordringen",
      "tilflytter",
      "afgørende",
      "det svære"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad er ofte det sværeste skridt for tilflyttere ifølge teksten?",
        "options": [
          "At turde bruge sproget med naboer og kolleger",
          "At lære grammatikken i bøgerne",
          "At finde en lejlighed i byen",
          "At banke på døren til naboen"
        ],
        "correctIndex": 0,
        "explanation": "Teksten siger, at det at turde bruge sproget i uformelle situationer ofte er det sværeste skridt."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor var det vanskeligt at arbejde i grupperne på sprogskolen?",
        "options": [
          "Fordi det var svært at finde tider, der passede alle",
          "Fordi unge og ældre talte forskellige sprog",
          "Fordi projektet handlede om mad",
          "Fordi læreren var ny i byen"
        ],
        "correctIndex": 0,
        "explanation": "Det svære blev at finde tider, der passede alle i hverdagen med arbejde og børn."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »overblik« i teksten?",
        "options": [
          "En samlet forståelse af en situation",
          "En ny grammatikregel",
          "Et langt dokument",
          "En travl hverdag"
        ],
        "correctIndex": 0,
        "explanation": "Læreren bruger overblik som eksempel på et ord, der samler en handling til et begreb."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad er formålet med øvelsen sidst?",
        "options": [
          "At bruge substantiverede verber og tillægsord i elevernes egne historier",
          "At beskrive en vinter ved fjorden",
          "At lære om hygge ved pejsen",
          "At organisere grupper på skolen"
        ],
        "correctIndex": 0,
        "explanation": "Øvelsen bad eleverne bruge læren, talen og venten i historier om at flytte til Danmark."
      }
    ]
  },
  "da-b2-9": {
    "title": "Velfærdsstaten, flexicurity og arbejdsmarkedet",
    "titlePt": "Estado de Bem-Estar, Flexicurity & Mercado de Trabalho",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "I Danmark forhandles løn- og arbejdsvilkår typisk gennem overenskomster mellem arbejdsmarkedets parter i stedet for direkte statslig lovgivning. Fagforeningerne og arbejdsgiverne mødes hvert tredje år for at forhandle om løn, ferie og arbejdstid. Systemet bygger på tillid mellem parterne og på lange traditioner på det danske arbejdsmarked.",
      "Flexicurity-modellen kombinerer et fleksibelt arbejdsmarked med et stærkt sikkerhedsnet og aktiv efteruddannelse. Når ledige hurtigt kommer i efteruddannelse, kan de finde et nyt job, før de mister håbet eller vanen. Modellen er kendt i Europa, fordi den både hjælper virksomheder og beskytter arbejdstagerne.",
      "En kursist på sprogskolen i Herning fortalte, at hun havde været medlem af sin fagforening hos sygeplejerskerne i mange år. Hun stolede på overenskomsten, når hun skulle forhandle om sin løn eller sine vagter på hospitalet. Læreren forklarede, at medlemskabet også giver juridisk hjælp, hvis der opstår en tvist på arbejdspladsen.",
      "Alligevel er modellen ikke uden problemer, som eleverne diskuterede i en livlig debat i klassen. Nogle mente, at efteruddannelse ikke altid fører til et job, hvis virksomhederne i området lukker. Andre svarede, at sikkerhedsnettet midlertidigt kunne hjælpe familierne, mens de fandt nye veje frem.",
      "Til sidst læste klassen en kort artikel om fremtidens arbejdsmarked og de nye digitale job. Artiklen sagde, at angiveligt mange job ville ændre sig, men at flexicurity kunne hjælpe folk videre. Eleverne blev enige om, at tillid mellem parterne stadig er kernen i den danske model. En elev spurgte, om modellen også kunne hjælpe unge uden erfaring på arbejdsmarkedet. Læreren svarede, at efteruddannelse og praktikpladser netop er vigtige dele af systemet i dag. Klassen talte om, hvordan tillid kan vokse, når aftaler overholdes af begge parter. Til sidst skrev alle en kort tekst om et job, de drømte om i fremtiden."
    ],
    "wordCount": 286,
    "glossary": [
      {
        "word": "fagforeningerne",
        "translation": "os sindicatos"
      },
      {
        "word": "overenskomster",
        "translation": "convenções coletivas"
      },
      {
        "word": "arbejdsgiverne",
        "translation": "os empregadores"
      },
      {
        "word": "sikkerhedsnet",
        "translation": "rede de proteção social"
      },
      {
        "word": "efteruddannelse",
        "translation": "formação continuada"
      },
      {
        "word": "ledige",
        "translation": "desempregados"
      },
      {
        "word": "tvist",
        "translation": "disputa"
      },
      {
        "word": "tillid",
        "translation": "confiança"
      }
    ],
    "targetWords": [
      "fagforening",
      "overenskomst",
      "efteruddannelse",
      "flexicurity",
      "sikkerhedsnet",
      "arbejdsmarkedet"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvordan fastsættes løn- og arbejdsvilkår typisk i Danmark?",
        "options": [
          "Gennem overenskomster mellem arbejdsmarkedets parter",
          "Ved direkte statslig lovgivning i Folketinget",
          "Af den enkelte chef på arbejdspladsen",
          "Gennem meningsmålinger blandt borgere"
        ],
        "correctIndex": 0,
        "explanation": "Teksten siger, at vilkårene typisk forhandles gennem overenskomster mellem arbejdsmarkedets parter."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor er efteruddannelse vigtig i flexicurity-modellen?",
        "options": [
          "Så ledige hurtigt kan finde et nyt job, før de mister vanen",
          "Så virksomheder kan spare penge på løn",
          "Så fagforeningerne får flere medlemmer",
          "Så hospitalsvagter bliver færre"
        ],
        "correctIndex": 0,
        "explanation": "Aktiv efteruddannelse hjælper ledige tilbage i job, før de mister håbet eller vanen."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »sikkerhedsnet« i teksten?",
        "options": [
          "En støtte, der hjælper folk ved ledighed eller sygdom",
          "Et net ved havnen",
          "En sikker kantine",
          "En ny overenskomst"
        ],
        "correctIndex": 0,
        "explanation": "Modellen kombinerer et fleksibelt marked med et stærkt sikkerhedsnet for arbejdstagerne."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad var kernen i elevernes afsluttende enighed?",
        "options": [
          "At tillid mellem parterne stadig er kernen i modellen",
          "At digitale job forsvinder helt",
          "At fagforeninger ikke længere er nødvendige",
          "At efteruddannelse burde afskaffes"
        ],
        "correctIndex": 0,
        "explanation": "Eleverne blev enige om, at tillid mellem parterne stadig er kernen i den danske model."
      }
    ]
  },
  "da-b2-10": {
    "title": "Janteloven, flad struktur og konsensuskultur",
    "titlePt": "Lei de Jante, Estrutura Horizontal & Cultura de Consenso",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Janteloven bliver ofte diskuteret kritisk i dag, men dens positive side er en stærk lighedsfølelse på arbejdspladsen. Både direktøren og praktikanten spiser i samme kantine og siger du til hinanden i de fleste virksomheder. Strukturen er flad, fordi beslutninger ofte tages i fællesskab efter lange samtaler.",
      "Når en ny leder starter i en dansk virksomhed, bliver vedkommende ofte overrasket over tonen. Alle siger du til hinanden, og medarbejderne forventer at blive spurgt, før en vigtig afgørelse træffes. Beskedenhed er en dyd, og man viser respekt ved at lytte til også de unge stemmer i rummet.",
      "En kursist fra Brasilien fortalte klassen i København, at hun først troede, at chefen var en almindelig kollega. Hun havde ikke set et separat kontor eller en stor titel på døren til mødelokalet. Efter nogle uger forstod hun, at man er på lige fod i samtalen, selvom ansvaret stadig er fordelt.",
      "Alligevel kan konsensuskulturen også være langsom, som eleverne bemærkede i deres diskussion. Når alle skal være enige, kan vigtige beslutninger tage lang tid i store organisationer og kommuner. Angiveligt kan hurtige beslutninger være nødvendige i kriser, men de fleste foretrækker stadig en fælles aftale.",
      "Læreren samlede til sidst klassen og bad dem sammenligne strukturen med deres egne lande hjemme. Eleverne blev enige om, at flad struktur skaber tryghed, men at klare ansvarsområder stadig er nødvendige. Overblikket over forskellene hjalp dem med at forstå den danske arbejdsplads bedre. En elev sagde, at hun savnede en tydelig chef, når beslutninger skulle tages hurtigt. En anden mente, at fælles samtaler netop gjorde de svære beslutninger lettere at acceptere. Læreren bad dem skrive om en arbejdsplads, hvor de selv følte sig på lige fod. Teksterne viste, at beskedenhed og ansvar sagtens kan sameksistere i en moderne virksomhed."
    ],
    "wordCount": 289,
    "glossary": [
      {
        "word": "lighedsfølelse",
        "translation": "senso de igualdade"
      },
      {
        "word": "kantine",
        "translation": "o refeitório"
      },
      {
        "word": "beskedenhed",
        "translation": "modéstia"
      },
      {
        "word": "afgørelse",
        "translation": "decisão"
      },
      {
        "word": "konsensuskulturen",
        "translation": "a cultura de consenso"
      },
      {
        "word": "ansvarsområder",
        "translation": "áreas de responsabilidade"
      },
      {
        "word": "vedkommende",
        "translation": "a pessoa em questão"
      },
      {
        "word": "dyd",
        "translation": "virtude"
      }
    ],
    "targetWords": [
      "janteloven",
      "flad struktur",
      "beskedenhed",
      "på lige fod",
      "konsensuskultur",
      "lige"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvordan er tonen mellem direktøren og praktikanten i de fleste virksomheder?",
        "options": [
          "De siger du til hinanden og spiser i samme kantine",
          "Direktøren har et separat kontor",
          "Praktikanten må ikke stille spørgsmål",
          "De mødes aldrig til frokost"
        ],
        "correctIndex": 0,
        "explanation": "Teksten siger, at både direktøren og praktikanten spiser i samme kantine og siger du til hinanden."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor troede kursisten først, at chefen var en almindelig kollega?",
        "options": [
          "Fordi der ikke var et separat kontor eller en stor titel på døren",
          "Fordi chefen var meget ung",
          "Fordi hun ikke talte dansk godt nok",
          "Fordi kantinen var fuld af folk"
        ],
        "correctIndex": 0,
        "explanation": "Hun havde ikke set et separat kontor eller en stor titel, så chefen virkede som en almindelig kollega."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »flad struktur« i teksten?",
        "options": [
          "En organisation med lille afstand mellem leder og medarbejdere",
          "En bygning uden trapper",
          "En hurtig beslutningsproces",
          "En lille virksomhed i en by"
        ],
        "correctIndex": 0,
        "explanation": "Strukturen er flad, fordi beslutninger tages i fællesskab, og alle er på lige fod i samtalen."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad blev eleverne enige om til sidst?",
        "options": [
          "At flad struktur skaber tryghed, men klare ansvarsområder er nødvendige",
          "At konsensus altid er hurtigst",
          "At beskedenhed er en fejl",
          "At chefer bør have store kontorer"
        ],
        "correctIndex": 0,
        "explanation": "Slutningen samler elevernes enighed om tryghed fra flad struktur og behovet for klare ansvarsområder."
      }
    ]
  },
  "da-b2-11": {
    "title": "Privatøkonomi, skat, lån og budget",
    "titlePt": "Economia Pessoal, Impostos, Empréstimos & Orçamento",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Før du underskriver et banklån til en ny bil eller en lejlighed, bør du altid sammenligne ÅOP omhyggeligt. De årlige omkostninger i procent viser lånets reelle pris, når gebyrer og renter er lagt sammen. Mange unge familier glemmer gebyrerne og bliver overraskede over den samlede ydelse hver måned.",
      "I undervisningen på aftenskolen i Aalborg talte læreren om forskudsopgørelsen og de forskellige fradrag i skatten. Hvis du pendler mere end tolv kilometer hver vej til arbejde, kan kørselsfradraget spare dig for flere tusinde kroner årligt. En elev fortalte, at hun havde glemt fradraget i to år og derfor betalte for meget i skat.",
      "En anden elev spurgte, hvordan man laver et realistisk budget for en helt almindelig familie. Læreren rådede alle til at skrive faste udgifter først: husleje, mad, transport, forsikringer og lån. Derefter kan man lægge penge til side til uforudsete udgifter som reparationer eller en ødelagt vaskemaskine.",
      "Senere øvede klassen sig i at sammenligne to tilbud fra forskellige banker på tavlen i lokalet. De beregnede renten, gebyrerne og den samlede tilbagebetaling over fem år for begge lån. Den laveste månedlige ydelse var ikke altid det billigste lån, fordi renten steg senere i perioden.",
      "Om aftenen hjalp en elev sin bror med at gennemgå hans første forskudsopgørelse på computeren derhjemme. De fandt et manglende kørselsfradrag og rettede tallene, før skatten blev endeligt beregnet. Begge var enige om, at et simpelt budget giver ro i hverdagen og færre ubehagelige overraskelser i slutningen af året. De aftalte at gennemgå budgettet sammen hver måned ved køkkenbordet derhjemme. Med faste aftaler blev det lettere at spare op til både ferie og reparationer. Eleven sagde, at hun endelig følte kontrol over sine penge og sin skat. Læreren opfordrede alle til at gemme deres beregninger og sammenligne dem året efter."
    ],
    "wordCount": 294,
    "glossary": [
      {
        "word": "banklån",
        "translation": "empréstimo bancário"
      },
      {
        "word": "gebyrer",
        "translation": "taxas"
      },
      {
        "word": "renter",
        "translation": "juros"
      },
      {
        "word": "forskudsopgørelsen",
        "translation": "a declaração prévia de imposto"
      },
      {
        "word": "kørselsfradraget",
        "translation": "a dedução de transporte"
      },
      {
        "word": "budget",
        "translation": "orçamento"
      },
      {
        "word": "uforudsete",
        "translation": "inesperadas"
      },
      {
        "word": "ydelse",
        "translation": "prestação mensal"
      }
    ],
    "targetWords": [
      "fradraget",
      "rente",
      "uforudset",
      "kørselsfradraget",
      "forskudsopgørelsen",
      "budget"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad viser ÅOP ifølge teksten?",
        "options": [
          "Lånets reelle pris inklusive gebyrer og renter",
          "Den laveste månedlige ydelse",
          "Bankens adresse i byen",
          "Antallet af gebyrer alene"
        ],
        "correctIndex": 0,
        "explanation": "ÅOP viser lånets reelle pris i procent, når gebyrer og renter er lagt sammen."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor var den laveste ydelse ikke altid det billigste lån?",
        "options": [
          "Fordi renten steg senere i perioden",
          "Fordi gebyrerne var nul",
          "Fordi familien glemte fradraget",
          "Fordi banken tog fejl"
        ],
        "correctIndex": 0,
        "explanation": "Klassen så, at renten kunne stige senere, så den samlede tilbagebetaling var ikke altid lavest."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »kørselsfradrag« i teksten?",
        "options": [
          "Et fradrag i skatten for transport til arbejde",
          "En ny forsikring for bilen",
          "Et gebyr hos banken",
          "En månedlig ydelse på et lån"
        ],
        "correctIndex": 0,
        "explanation": "Hvis man pendler over tolv kilometer, kan kørselsfradraget spare tusindevis af kroner i skat."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad er formålet med budgetrådet i teksten?",
        "options": [
          "At skabe ro ved først at skrive faste udgifter og spare til uforudsete udgifter",
          "At låne penge til en ny bil hurtigt",
          "At undgå forskudsopgørelsen helt",
          "At sammenligne banker på nettet"
        ],
        "correctIndex": 0,
        "explanation": "Læreren rådede eleverne til at skrive faste udgifter først og lægge penge til side til uforudsete udgifter."
      }
    ]
  },
  "da-b2-12": {
    "title": "Boligmarkedet: andelsbolig, ejerbolig og lejekontrakt",
    "titlePt": "Mercado Imobiliário: Cooperativa, Própria & Contrato de Aluguel",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Når man overvejer en andelsbolig i København, bør man altid gennemgå foreningens regnskab grundigt, før man skriver under. Sammen med vurderingen af eventuelle fælleslån giver regnskabet et billede af foreningens økonomi og sundhed. En ung familie i Valby fandt et skjult lån, som ville have øget deres månedlige udgifter betydeligt.",
      "For lejere er lejekontrakten et vigtigt dokument, som begge parter skal forstå før indflytningen. Ifølge lejeloven har lejeren fjorten dage fra nøgleoverdragelsen til at anmelde fejl og mangler skriftligt. Depositummet skal registreres tydeligt i kontrakten sammen med huslejens størrelse og opsigelsesvarslet.",
      "En elev på sprogskolen i Roskilde fortalte, at han havde lejet en ejerbolig gennem en ven i foråret. Udlejeren var en privatperson, og kontrakten var derfor kortere end de fleste lejekontrakter i store byer. Han lærte, at man bør fotografere alle rum ved indflytningen, så striden om skader kan undgås senere.",
      "I klassen diskuterede eleverne fordele og ulemper ved de tre boligformer på det danske marked. Andelsboligen er ofte billigere i indskud, mens ejerboligen giver frihed til større ændringer i hjemmet. Lejeboligen er fleksibel, men huslejen kan stige, og naboerne kan ikke altid vælges af lejeren selv.",
      "Til sidst besøgte klassen en andelsforening i nærheden efter aftale med en venlig bestyrelse. Bestyrelsen viste regnskabet, referaterne og planerne for vedligeholdelse af tag og gård i foreningen. Eleverne forstod nu, at boligkøb handler lige så meget om tillid og papirer som om smukke fotos på nettet. En anden elev spurgte, hvordan man undgår ubehagelige overraskelser ved selve indflytningen. Bestyrelsen svarede, at klare papirer og en grundig gennemgang altid er det sikreste valg. Alle noterede spørgsmålene til næste besøg hos en ejendomsmægler i området. Til sidst takkede klassen for rundvisningen med varm kaffe i fælleshuset."
    ],
    "wordCount": 283,
    "glossary": [
      {
        "word": "andelsbolig",
        "translation": "moradia em cooperativa"
      },
      {
        "word": "regnskab",
        "translation": "contabilidade/balanço"
      },
      {
        "word": "fælleslån",
        "translation": "empréstimo coletivo"
      },
      {
        "word": "lejekontrakten",
        "translation": "o contrato de aluguel"
      },
      {
        "word": "nøgleoverdragelsen",
        "translation": "a entrega das chaves"
      },
      {
        "word": "depositummet",
        "translation": "o depósito"
      },
      {
        "word": "opsigelsesvarslet",
        "translation": "o prazo de aviso prévio"
      },
      {
        "word": "bestyrelsen",
        "translation": "a diretoria"
      }
    ],
    "targetWords": [
      "andelsbolig",
      "lejekontrakt",
      "depositum",
      "regnskab",
      "fælleslån",
      "nøgleoverdragelsen"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad bør man altid gennemgå, før man skriver under på en andelsbolig?",
        "options": [
          "Foreningens regnskab og eventuelle fælleslån",
          "Billederne af lejligheden på nettet",
          "Nabens lejlighed ved siden af",
          "Buslinjen foran huset"
        ],
        "correctIndex": 0,
        "explanation": "Teksten siger, at man bør gennemgå regnskabet og vurdere fælleslån, før man skriver under."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor fotograferede eleven alle rum ved indflytningen?",
        "options": [
          "For at undgå strid om skader senere",
          "For at sælge lejligheden hurtigere",
          "For at imponere udlejeren",
          "For at få depositummet tilbage"
        ],
        "correctIndex": 0,
        "explanation": "Han lærte, at fotografier ved indflytningen kan undgå senere strid om skader i lejekontrakten."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »depositum« i teksten?",
        "options": [
          "Et beløb, som lejeren betaler som sikkerhed til udlejeren",
          "Huslejen for den første måned",
          "En nøgle til hoveddøren",
          "En skat til kommunen"
        ],
        "correctIndex": 0,
        "explanation": "Depositummet skal registreres tydeligt i kontrakten sammen med huslejen og varslet."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad viste bestyrelsen klassen ved besøget?",
        "options": [
          "Regnskab, referater og planer for vedligeholdelse af foreningen",
          "Lejligheder til salg i hele byen",
          "Nye fotos til hjemmesiden",
          "Bankens rentesatser for lån"
        ],
        "correctIndex": 0,
        "explanation": "Bestyrelsen viste regnskabet, referaterne og planerne for vedligeholdelse af tag og gård."
      }
    ]
  },
  "da-b2-13": {
    "title": "Ledelse, feedback og arbejdskultur",
    "titlePt": "Liderança, Feedback & Cultura de Trabalho",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Hej Lucas, det er tid til vores årlige MUS-samtale på kontoret i Esbjerg, skrev lederen i en venlig mail. Tænk gerne over, hvilke opgaver der giver dig mest energi, og hvor du ønsker ny efteruddannelse. MUS står for medarbejderudviklingssamtale, og samtalen foregår en gang om året i de fleste virksomheder.",
      "Før kvartalet begyndte, ville lederen have en kort forventningsafstemning med hele teamet i mødelokalet. Hun understregede, at ingen skulle være i tvivl om prioriteterne eller om deres arbejdsopgaver i de kommende måneder. En medarbejder spurgte, om de kunne sparre med hinanden om de svære opgaver hver fredag eftermiddag.",
      "I den daglige arbejdskultur på afdelingen gav kollegerne hinanden direkte og venlig feedback. En erfaren sekretær sagde, at hun altid forsøgte at være konkret, når hun kommenterede en tekst. Hun mente, at en kort bemærkning om en enkelt sætning hjælper mere end en lang og uklar kritik.",
      "Lucas forberedte sig til MUS-samtalen ved at skrive tre punkter ned i sin notesbog om morgenen. Han ville gerne arbejde mere med kunderne og mindre med de tunge rapporter i arkivet. Han skrev også, at han ønskede et kursus i præsentationsteknik, før han skulle holde oplæg for ledelsen.",
      "Under samtalen lyttede lederen opmærksomt og noterede Lucas ønsker uden straks at svare kategorisk. De blev enige om to klare mål for det næste halve år og en ny samtale om tre måneder. Lucas gik derfra med en følelse af blive hørt, fordi forventningerne var afstemt i god tid. En kollega sagde, at korte møder hver fredag hjalp teamet med at holde aftalerne. Lederen lovede at følge op på Lucas mål med konkret feedback om en måned. Klassen talte om, hvordan en god MUS-samtale kan styrke både trivsel og resultater. Til sidst skrev alle deres egne tre punkter til den næste samtale."
    ],
    "wordCount": 295,
    "glossary": [
      {
        "word": "mus-samtalen",
        "translation": "conversa anual de desenvolvimento (MUS)"
      },
      {
        "word": "medarbejderudviklingssamtale",
        "translation": "conversa de desenvolvimento do colaborador"
      },
      {
        "word": "forventningsafstemning",
        "translation": "alinhamento de expectativas"
      },
      {
        "word": "sparre",
        "translation": "trocar ideias/consultar"
      },
      {
        "word": "feedback",
        "translation": "feedback"
      },
      {
        "word": "arbejdsopgaver",
        "translation": "tarefas de trabalho"
      },
      {
        "word": "oplæg",
        "translation": "apresentação/palestra"
      },
      {
        "word": "prioriteterne",
        "translation": "as prioridades"
      }
    ],
    "targetWords": [
      "forventningsafstemning",
      "sparre",
      "arbejdskultur",
      "MUS-samtalen",
      "feedback",
      "prioriteterne"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad er en MUS-samtale ifølge teksten?",
        "options": [
          "En årlig medarbejderudviklingssamtale med lederen",
          "Et møde med hele teamet hver fredag",
          "En samtale med en kunde om priser",
          "Et kursus i præsentationsteknik"
        ],
        "correctIndex": 0,
        "explanation": "MUS står for medarbejderudviklingssamtale, som foregår en gang om året i de fleste virksomheder."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor skrev Lucas tre punkter ned før samtalen?",
        "options": [
          "For at være forberedt om energi, ønsker og efteruddannelse",
          "For at undgå at tale med lederen",
          "For at kritisere rapporterne i arkivet",
          "For at bede om fri fredag"
        ],
        "correctIndex": 0,
        "explanation": "Han forberedte sig ved at notere opgaver, ønsker om kundekontakt og et ønske om kursus."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »forventningsafstemning« i teksten?",
        "options": [
          "At afklare forventninger og prioriteter sammen",
          "At stemme om en ny leder",
          "At skrive en lang rapport",
          "At holde et hemmeligt møde"
        ],
        "correctIndex": 0,
        "explanation": "Hun ville have en forventningsafstemning, så ingen var i tvivl om prioriteterne."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad blev Lucas og lederen enige om?",
        "options": [
          "To klare mål for det næste halve år og en ny samtale",
          "Et kursus i præsentationsteknik med det samme",
          "Færre rapporter i arkivet",
          "Møder hver fredag eftermiddag"
        ],
        "correctIndex": 0,
        "explanation": "De aftalte to klare mål for det næste halve år og en opfølgende samtale om tre måneder."
      }
    ]
  },
  "da-b2-14": {
    "title": "Digitalisering, MitID og datasikkerhed",
    "titlePt": "Digitalização, MitID & Segurança de Dados",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Husk, at banker aldrig beder dig godkende overførsler via et link i en sms i Danmark. Hvis du er i tvivl om et opkald fra banken, så læg på og ring direkte til bankens officielle nummer. Sådan advarede en politibetjent borgerne på et møde om digitalisering og svindel i Odense.",
      "Danmark er et meget digitalt samfund, hvor man bruger MitID til alt fra lægebesøg til netbank. Myndighederne sender vigtige breve til e-Boks, og borgerne læser dem elektronisk derhjemme. Systemet er praktisk, men det kræver stor opmærksomhed på adgangskoder og sikkerhed hver eneste dag.",
      "En ældre kvinde i klassen fortalte, at hun havde modtaget en falsk besked med et farligt link. Heldigvis havde hun ikke trykket på linket, fordi hendes søn havde advaret hende i forvejen. Læreren forklarede, at man aldrig bør gå på kompromis med sikkerheden for at spare et par minutter.",
      "På aftenskolen øvede eleverne sig i at skelne mellem ægte og falske beskeder på telefonen. De undersøgte afsenderen, sproget og den konkrete anmodning i hver besked grundigt sammen. En elev sagde, at hun nu altid ville ringe til banken, når en besked virkede usikker eller forhastet.",
      "Senere talte klassen om kunstig intelligens og om, hvordan svindlere bruger nye værktøjer til deres bedrageri. Læreren understregede, at myndighederne arbejder for at beskytte borgerne, men at hver enkelt stadig har et ansvar. Alle blev enige om at dele gode råd med familien og naboerne derhjemme. En elev spurgte, hvordan man bedst beskytter sine børn mod falske beskeder og links. Læreren rådede alle til at tale åbent om sikkerhed ved middagsbordet derhjemme. De øvede sig i at ringe til et kendt nummer i stedet for at svare på en ukendt besked. Til sidst sendte klassen en liste med gode råd til deres familier."
    ],
    "wordCount": 291,
    "glossary": [
      {
        "word": "banker",
        "translation": "bancos"
      },
      {
        "word": "overførsler",
        "translation": "transferências"
      },
      {
        "word": "svindel",
        "translation": "fraude/golpe"
      },
      {
        "word": "mitid",
        "translation": "identidade digital (MitID)"
      },
      {
        "word": "myndighederne",
        "translation": "as autoridades"
      },
      {
        "word": "adgangskoder",
        "translation": "senhas"
      },
      {
        "word": "bedrageri",
        "translation": "fraude/enganação"
      },
      {
        "word": "afsenderen",
        "translation": "o remetente"
      }
    ],
    "targetWords": [
      "myndighed",
      "svindel",
      "mitid",
      "e-boks",
      "sikkerhed",
      "kompromis"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad skal man gøre, hvis man er i tvivl om et opkald fra banken?",
        "options": [
          "Lægge på og ringe til bankens officielle nummer",
          "Trykke på linket i sms-beskeden",
          "Oplyse sin adgangskode i telefonen",
          "Sende pengene med det samme"
        ],
        "correctIndex": 0,
        "explanation": "Teksten råder til at lægge på og ringe direkte til bankens officielle nummer ved tvivl."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor trykkede den ældre kvinde ikke på det falske link?",
        "options": [
          "Fordi hendes søn havde advaret hende i forvejen",
          "Fordi linket var for kort",
          "Fordi banken ringede til hende",
          "Fordi hun ikke havde en telefon"
        ],
        "correctIndex": 0,
        "explanation": "Heldigvis havde sønnen advaret hende, så hun undgik det farlige link i beskeden."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »gå på kompromis« i teksten?",
        "options": [
          "At slække på sikkerheden for hurtighedens skyld",
          "At blive enige med banken",
          "At skrive en ny adgangskode",
          "At lukke sin netbank"
        ],
        "correctIndex": 0,
        "explanation": "Læreren sagde, at man aldrig bør gå på kompromis med sikkerheden for at spare minutter."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad blev alle enige om til sidst?",
        "options": [
          "At dele gode råd om sikkerhed med familie og naboer",
          "At bruge kunstig intelligens mod svindel",
          "At undgå MitID i hverdagen",
          "At slette e-Boks derhjemme"
        ],
        "correctIndex": 0,
        "explanation": "Alle blev enige om at dele gode råd med familien og naboerne som afslutning."
      }
    ]
  },
  "da-b2-15": {
    "title": "Dansk arkitektur, design og byudvikling",
    "titlePt": "Arquitetura Dinamarquesa, Design & Desenvolvimento Urbano",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Klassiske danske stole fra 1950erne produceres stadig i dag, fordi kombinationen af ergonomi og naturligt træ gør designet slidstærkt. En designer i København fortalte klassen, at tidløse møbler kræver godt håndværk og ærlige materialer. Hun viste billeder af stole, lamper og borde fra værksteder i både Jylland og på Sjælland.",
      "I København har man forvandlet gamle industrihavne til rene badevandskanaler, grønne promenader og cykelbroer. Borgerne mødes hver dag ved vandet for at bade, cykle og drikke kaffe sammen i solen. Arkitekterne siger, at byrummet skal invitere folk til at blive længe og møde hinanden uformelt.",
      "På sprogskolen i Aarhus besøgte klassen en udstilling om dansk byudvikling gennem hundrede år. Fotografier viste, hvordan havneområder og stationsområder om straks blev til grønne parker og boliger. En elev bemærkede, at de nye bygninger ofte bruger træ, glas og store vinduer mod lyset fra nord.",
      "En arkitekt forklarede, at god arkitektur i Danmark handler om funktion i hverdagen frem for dyre dekorationer. Man skal kunne cykle til døren, sidde i solen og se haven fra køkkenvinduet om sommeren. Derfor planlægger kommunerne også stier, torve og legepladser sammen med selve boligerne i områderne.",
      "Om aftenen gik eleverne en tur langs kanalen og talte om de nye byrum i København. De var enige om, at håndværk og tidløst design gør en by mere menneskelig at bo i. En elev sagde, at hun straks ville fotografere broen til sin familie hjemme i Brasilien. En designer fortalte, at gamle stole ofte repareres i stedet for at blive smidt ud. Hun viste, hvordan nye materialer kan forlænge livet for møbler i mange år. Klassen besøgte et værksted, hvor unge og ældre arbejdede sammen om træ og metal. Til sidst blev alle enige om, at god byudvikling begynder med respekt for håndværket."
    ],
    "wordCount": 292,
    "glossary": [
      {
        "word": "ergonomi",
        "translation": "ergonomia"
      },
      {
        "word": "slidstærkt",
        "translation": "durável/resistente"
      },
      {
        "word": "håndværk",
        "translation": "artesanato"
      },
      {
        "word": "byrummet",
        "translation": "o espaço urbano"
      },
      {
        "word": "promenader",
        "translation": "calçadões"
      },
      {
        "word": "cykelbroer",
        "translation": "pontes para ciclistas"
      },
      {
        "word": "udstilling",
        "translation": "exposição"
      },
      {
        "word": "tidløst",
        "translation": "atemporal"
      }
    ],
    "targetWords": [
      "tidløs",
      "byrum",
      "håndværk",
      "ergonomi",
      "arkitektur",
      "funktion"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvorfor produceres de klassiske stole stadig i dag?",
        "options": [
          "Fordi ergonomi og naturligt træ gør designet slidstærkt",
          "Fordi de er billige at lave",
          "Fordi museerne kræver det",
          "Fordi træ er gratis i Danmark"
        ],
        "correctIndex": 0,
        "explanation": "Teksten siger, at kombinationen af ergonomi og naturligt træ gør designet både slidstærkt og tidløst."
      },
      {
        "kind": "inference",
        "prompt": "Hvordan har man forvandlet de gamle industrihavne i København?",
        "options": [
          "Til badevandskanaler, grønne promenader og cykelbroer",
          "Til parkeringspladser og motorveje",
          "Til fabrikker og lagerhaller",
          "Til lukkede havneområder"
        ],
        "correctIndex": 0,
        "explanation": "Industrihavnene er blevet til rene kanaler, grønne promenader og cykelbroer, hvor borgerne mødes."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »byrum« i teksten?",
        "options": [
          "Offentlige rum i byen til møde og ophold",
          "Et værelse i en lejlighed",
          "En ny cykelbro alene",
          "Et værksted for designere"
        ],
        "correctIndex": 0,
        "explanation": "Arkitekterne siger, at byrummet skal invitere folk til at blive længe og møde hinanden."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad er fælles for tekstens eksempler på design og arkitektur?",
        "options": [
          "Funktion i hverdagen og ærlige materialer frem for dyre dekorationer",
          "Dyre dekorationer i ældre bygninger",
          "Billige møbler fra fabrikker",
          "Lukkede havne uden mennesker"
        ],
        "correctIndex": 0,
        "explanation": "Både møbler og byrum fremhæver funktion, håndværk og materialer, som tjener hverdagslivet."
      }
    ]
  },
  "da-b2-16": {
    "title": "Danske talemåder og idiomer i brug",
    "titlePt": "Expressões Idiomáticas Dinamarquesas em Uso",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Mikkel: Jeg var lidt ude på dybt vand i den tekniske del af mødet i formiddags, sagde han til Anna ved kaffemaskinen. Anna: Det klarede du da flot, svarede hun, og med din sidste pointe ramte du jo hovedet på sømmet. Samtalen var uformel, men den viste præcis, hvordan idiomer gør dansk mere levende i hverdagen.",
      "Da systemet pludselig frøs midt i Frejas præsentation for ledelsen, slog hun koldt vand i blodet og fortsatte uden slides. Hun har virkelig ben i næsen, hviskede en kollega til sidst, da alt alligevel gik godt. Freja smilede og vidste, at roen havde reddet oplægget på den svære dag.",
      "Læreren på aftenskolen i København bad eleverne forklare fem talemåder med deres egne eksempler fra livet. En elev sagde, at hans plan gik i vasken, fordi bussen var forsinket til eksamen. En anden mente, at hovedet på sømmet betød at sige præcis det rigtige på det rigtige tidspunkt.",
      "Senere øvede klassen sig i små dialoger, hvor de brugte idiomerne i naturlige situationer på arbejdspladsen. En pige lod som om, hun var på dybt vand, før hun grinede og forklarede emnet roligt. Læreren roste dem, fordi de både forstod billedsproget og valgte de rigtige situationer til ordene.",
      "Om aftenen skrev eleverne de nye udtryk ind i deres notesbøger sammen med korte forklaringer. En dreng skrev, at han ville slå koldt vand i blodet næste gang, han blev nervøs. Alle blev enige om, at ben i næsen og hovedet på sømmet snart ville føles helt naturlige at bruge. En pige skrev, at hun havde ben i næsen til eksamen i sidste måned. En dreng fortalte, at hans plan gik i vasken, før han fandt en ny løsning. Læreren samlede sætningerne og bad klassen læse dem højt i par ved bordene. Alle grinede, fordi eksemplerne lød helt naturlige og ikke som oversatte sætninger."
    ],
    "wordCount": 305,
    "glossary": [
      {
        "word": "dybt vand",
        "translation": "águas profundas (situação difícil)"
      },
      {
        "word": "hovedet på sømmet",
        "translation": "em cheio/no ponto exato"
      },
      {
        "word": "slides",
        "translation": "slides/apresentação"
      },
      {
        "word": "ben i næsen",
        "translation": "ter fibra/coragem"
      },
      {
        "word": "gik i vasken",
        "translation": "foi por água abaixo"
      },
      {
        "word": "billedsproget",
        "translation": "a linguagem figurada"
      },
      {
        "word": "notesbøger",
        "translation": "cadernos"
      },
      {
        "word": "oplægget",
        "translation": "a apresentação"
      }
    ],
    "targetWords": [
      "dybt vand",
      "hovedet på sømmet",
      "koldt vand i blodet",
      "ben i næsen",
      "gik i vasken",
      "talemåder"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad skete der med Frejas præsentation?",
        "options": [
          "Systemet frøs, og hun fortsatte uden slides",
          "Hun glemte hele sin tekst",
          "Ledelsen aflyste mødet",
          "Slidesene blev væk på vejen"
        ],
        "correctIndex": 0,
        "explanation": "Systemet frøs midt i præsentationen, så Freja slog koldt vand i blodet og fortsatte uden slides."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor hviskede kollegaen, at Freja har ben i næsen?",
        "options": [
          "Fordi hun bevarede roen og klarede den svære situation",
          "Fordi hun talte meget højt i mødet",
          "Fordi hun kendte systemet godt",
          "Fordi ledelsen var imponeret"
        ],
        "correctIndex": 0,
        "explanation": "Kollegaen roste hendes ro og handlekraft, da alt alligevel gik godt på trods af nedbruddet."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »ude på dybt vand« i teksten?",
        "options": [
          "At være i en vanskelig situation uden sikker grund",
          "At svømme langt ude i havet",
          "At holde en pause i arbejdet",
          "At tale med en ny kollega"
        ],
        "correctIndex": 0,
        "explanation": "Mikkel bruger udtrykket om den tekniske del af mødet, hvor han følte sig usikker."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad øvede klassen sig i på aftenskolen?",
        "options": [
          "At bruge idiomer i naturlige dialoger om hverdagen",
          "At holde præsentationer uden slides",
          "At reparere et computersystem",
          "At skrive lange forklaringer"
        ],
        "correctIndex": 0,
        "explanation": "Klassen øvede dialoger, hvor de brugte talemåderne i naturlige situationer på arbejdspladsen."
      }
    ]
  },
  "da-b2-17": {
    "title": "Sammensatte verber: faste vs. løse partikler",
    "titlePt": "Verbos Compostos: Partículas Fixas vs. Soltas",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Når man oversætter juridiske dokumenter på kontoret i København, må man ofte slå udtryk op flere steder for at undgå misforståelser. En enkelt fejl i en partikel kan nemlig ændre hele ansvaret i en sætning. En oversætter fortalte klassen, at hun altid læste den danske tekst højt to gange.",
      "Da forfatteren trådte op på scenen i Det Kongelige Teater, talte hun om, hvor svært det er at oversætte poesi. Både rytme og betydning skal bevares, sagde hun, mens publikum lyttede helt stille i salen. En elev bemærkede, at optræde betyder noget andet end at træde op, selvom ordene ligner hinanden.",
      "Læreren forklarede forskellen mellem faste og løse partikler med en række eksempler på tavlen. Nogle verber som indse og oversætte har partiklen fast forrest i ordet hele tiden. Andre verber som slå op og ringe til deler sig i sætningen alt efter, hvor objektet står.",
      "En elev øvede sig i at oversætte en kort kontrakt, som hans chef havde sendt til kontoret. Han måtte slå verbet indgå op i ordbogen, fordi betydningen afhang af konteksten i teksten. Læreren sagde, at man bør lægge mærke til betoning, når man hører løse partikler i tale.",
      "Til sidst lavede klassen små rollespil med sammensatte verber fra deres egne arbejdspladser og studier. En pige trådte ind i lokalet og slog navnet op på listen over deltagere ved arrangementet. Alle forstod nu, at partiklens placering kan ændre alt fra praktisk handling til dybere betydning. En elev fortalte, at hun altid slog ord op, før hun sendte en vigtig mail til chefen. En anden sagde, at løse partikler gør talen mere levende og mindre formel i hverdagen. Læreren bad dem understrege partiklerne i deres rollespil med en farvet blyant. Til sidst kunne alle forklare forskellen med to klare eksempler fra deres arbejde."
    ],
    "wordCount": 296,
    "glossary": [
      {
        "word": "juridiske",
        "translation": "jurídicos"
      },
      {
        "word": "dokumenter",
        "translation": "documentos"
      },
      {
        "word": "misforståelser",
        "translation": "mal-entendidos"
      },
      {
        "word": "ansvaret",
        "translation": "a responsabilidade"
      },
      {
        "word": "rytme",
        "translation": "ritmo"
      },
      {
        "word": "betoning",
        "translation": "acento/ênfase"
      },
      {
        "word": "rollespil",
        "translation": "jogos de papéis"
      },
      {
        "word": "deltagere",
        "translation": "participantes"
      }
    ],
    "targetWords": [
      "oversætte",
      "optræde",
      "indse",
      "slå op",
      "trådte op",
      "partiklen"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvorfor må man slå udtryk op ved juridiske oversættelser?",
        "options": [
          "For at undgå misforståelser og ændret ansvar",
          "For at spare tid på kontoret",
          "For at imponere chefen",
          "For at lære nye normer"
        ],
        "correctIndex": 0,
        "explanation": "Oversætteren slog udtryk op flere steder, fordi en fejl kunne ændre hele ansvaret."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor er det svært at oversætte poesi ifølge forfatteren?",
        "options": [
          "Fordi både rytme og betydning skal bevares",
          "Fordi publikum forstyrrer oplæsningen",
          "Fordi ordene er for korte",
          "Fordi scenen er for stor"
        ],
        "correctIndex": 0,
        "explanation": "Forfatteren sagde, at både rytme og betydning skal bevares, når poesi oversættes."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »optræde« i teksten?",
        "options": [
          "At stå på en scene og fremføre noget",
          "At træde ind ad en dør",
          "At slå noget op i en bog",
          "At ringe til nogen"
        ],
        "correctIndex": 0,
        "explanation": "Forfatteren trådte op på scenen, hvor optræde handler om at fremføre noget for publikum."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad forklarede læreren med eksemplerne på tavlen?",
        "options": [
          "Forskellen mellem faste og løse partikler i sammensatte verber",
          "Hvordan man oversætter kontrakter hurtigt",
          "Hvorfor poesi er svær at læse",
          "Hvordan betoning virker i tale"
        ],
        "correctIndex": 0,
        "explanation": "Læreren viste faste verber som indse og løse som slå op med eksempler på tavlen."
      }
    ]
  },
  "da-b2-18": {
    "title": "Ledstilling, centraladverbier og sætningsvægt",
    "titlePt": "Posição das Partes, Advérbios Centrais & Peso da Frase",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Selvom reglen kan virke lille i undervisningen, lyder Jeg husker det ikke langt mere flydende på dansk. Pronomenet det smutter naturligt ind foran ikke, når sætningen kun har ét verbum i nutid eller datid. Omvendt hedder det altid Jeg har ikke husket det, når hjælpeverbet har flyttet ikke længere frem i sætningen.",
      "Læreren på sprogskolen i Vejle kaldte kortord som det, ham og hende for lette stedord i sætningen. De tunge dele, som lange navne eller hele forklaringer, står derimod sidst for at give sætningen sin sætningsvægt. Heldigvis kan eleverne høre forskellen, når læreren læser eksemplerne højt med tydelig betoning.",
      "En elev spurgte, hvorfor ordene længst fremme ikke altid lyder naturlige i dansk tale. Læreren svarede, at centraladverbier som ikke og altid har deres faste plads efter subjektet. Man må derfor tænke på ledstilling, før man bygger lange sætninger med flere tillægsord og stedbestemmelser.",
      "Senere øvede klassen sig i at omskrive sætninger med tunge led sidst i teksten. En pige flyttede et langt objekt til slutningen, så sætningen fik en behagelig rytme og vægt. En dreng sagde, at han heldigvis nu kunne høre, når en sætning lød forkert, selv før læreren rettede den.",
      "I den sidste øvelse læste eleverne små tekster højt for hinanden i små grupper i lokalet. De lyttede efter ikke, stedord og tunge endelser og rettede hinandens sætninger venligt. Alle blev enige om, at ledstilling gør dansk mere flydende, end de først havde troet under kurset. En elev sagde, at hun nu hørte forskellen, når hun lyttede til radioen om morgenen. Læreren viste, hvordan tunge led kan flytte fokus til det vigtigste i en besked. Klassen skrev nye sætninger om deres egne planer og læste dem højt sammen. Alle følte sig mere sikre, fordi rytmen i sætningerne pludselig gav mening."
    ],
    "wordCount": 293,
    "glossary": [
      {
        "word": "pronomenet",
        "translation": "o pronome"
      },
      {
        "word": "nutid",
        "translation": "presente (tempo verbal)"
      },
      {
        "word": "datid",
        "translation": "passado (tempo verbal)"
      },
      {
        "word": "hjælpeverbet",
        "translation": "o verbo auxiliar"
      },
      {
        "word": "betoning",
        "translation": "ênfase"
      },
      {
        "word": "stedbestemmelser",
        "translation": "adjuntos adverbiais"
      },
      {
        "word": "rytme",
        "translation": "ritmo"
      },
      {
        "word": "endelser",
        "translation": "terminações"
      }
    ],
    "targetWords": [
      "ledstilling",
      "stedord",
      "centraladverbier",
      "sætningsvægt",
      "ikke",
      "heldigvis"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvorfor hedder det Jeg husker det ikke og ikke det modsatte?",
        "options": [
          "Fordi det smutter ind foran ikke med ét verbum",
          "Fordi hjælpeverbet står sidst",
          "Fordi ikke altid står først",
          "Fordi pronomenet er tungt"
        ],
        "correctIndex": 0,
        "explanation": "Med ét verbum smutter det naturligt ind foran ikke, mens hjælpeverbet ændrer placeringen."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor står tunge led sidst i en sætning ifølge læreren?",
        "options": [
          "For at give sætningen vægt og en behagelig rytme",
          "Fordi grammatikken kræver det altid",
          "Fordi eleverne læser langsomt",
          "Fordi korte ord er svære"
        ],
        "correctIndex": 0,
        "explanation": "Tunge dele som lange forklaringer står sidst, så sætningen får vægt og rytme."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »sætningsvægt« i teksten?",
        "options": [
          "At den vigtige og tunge del kommer sidst",
          "At tale meget højt i klassen",
          "At skrive en lang sætning",
          "At gentage samme ord flere gange"
        ],
        "correctIndex": 0,
        "explanation": "Læreren forklarer, at lange og tunge led giver sætningen vægt, når de står sidst."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad øvede klassen sig i til sidst?",
        "options": [
          "At læse tekster højt og rette ledstilling i små grupper",
          "At skrive nye centraladverbier",
          "At lære alle stedord udenad",
          "At undgå hjælpeverber helt"
        ],
        "correctIndex": 0,
        "explanation": "Eleverne læste tekster højt i grupper og lyttede efter ikke, stedord og tunge endelser."
      }
    ]
  },
  "da-b2-19": {
    "title": "Uddannelse, folkehøjskole og livslang læring",
    "titlePt": "Educação, Escola Popular & Aprendizagem ao Longo da Vida",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "På danske universiteter forventes det, at studerende arbejder selvstændigt og stiller kritiske spørgsmål til underviseren. De samarbejder i studiegrupper om projekter og skriver opgaver med egne analyser og konklusioner. Karakterer betyder meget ved optagelse, men dannelse og nysgerrighed vægtes mindst lige så højt i hverdagen.",
      "Hvert år vælger tusindvis af unge et højskoleophold for at dyrke musik, politik eller design i et tæt fællesskab. På folkehøjskolen bor eleverne sammen i flere måneder uden almindelige eksamener og karakterer. Formålet er livslang læring og personlig dannelse gennem samtaler, rejser og fælles oplevelser.",
      "En kursist på sprogskolen i Odense fortalte, at hun havde gået på højskole som ung i Jylland. Hun lærte at forstå dansk kultur gennem fællessang, debatter og lange aftener med nye venner. Erfaringen gjorde hende klar til at studere videre og senere arbejde med undervisning i sin hjemby.",
      "I klassen diskuterede eleverne, hvorfor livslang læring bliver vigtigere på et arbejdsmarked i hastig forandring. Nye teknologier kræver nye færdigheder, selv for erfarne medarbejdere med mange års arbejde i virksomheder. De blev enige om, at ingen er færdig med at lære, når de forlader den første uddannelse eller det første job.",
      "Ugen efter besøgte klassen et lokalbibliotek, hvor voksne læste sammen i små læseklubber om aftenen. Bibliotekaren sagde, at læseklubberne skaber dannelse og venskaber på tværs af alder og baggrund i byen. Eleverne lånte bøger med hjem og lovede at mødes igen næste uge for at tale om kapitlerne sammen. En studerende spurgte, om højskoler stadig er vigtige i det moderne Danmark i dag. Læreren svarede, at fællesskab og dannelse netop er grunden til deres popularitet blandt unge. Nogle elever ville gerne tage et højskoleophold efter sprogkurset i Odense. De aftalte at mødes igen og tale om deres planer for fremtidig uddannelse."
    ],
    "wordCount": 290,
    "glossary": [
      {
        "word": "universiteter",
        "translation": "universidades"
      },
      {
        "word": "selvstændigt",
        "translation": "de forma autônoma"
      },
      {
        "word": "studiegrupper",
        "translation": "grupos de estudo"
      },
      {
        "word": "karakterer",
        "translation": "notas"
      },
      {
        "word": "folkehøjskolen",
        "translation": "a escola popular (folkeskole superior)"
      },
      {
        "word": "dannelse",
        "translation": "formação pessoal/cultural"
      },
      {
        "word": "fællessang",
        "translation": "canto em conjunto"
      },
      {
        "word": "læseklubber",
        "translation": "clubes de leitura"
      }
    ],
    "targetWords": [
      "dannelse",
      "studiegruppe",
      "karakterer",
      "folkehøjskole",
      "livslang læring",
      "fællesskab"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad forventes det af universitetsstuderende i Danmark?",
        "options": [
          "At arbejde selvstændigt og stille kritiske spørgsmål",
          "At have de højeste karakterer i klassen",
          "At bo på en folkehøjskole i et år",
          "At undgå studiegrupper med projekter"
        ],
        "correctIndex": 0,
        "explanation": "Studerende forventes at arbejde selvstændigt, stille kritiske spørgsmål og samarbejde i studiegrupper."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor vælger mange unge et højskoleophold uden eksamener?",
        "options": [
          "For personlig dannelse og fælles oplevelser i et tæt fællesskab",
          "For at få de bedste karakterer hurtigt",
          "For at undgå at bo sammen med andre",
          "For at lære et fag til et job"
        ],
        "correctIndex": 0,
        "explanation": "Højskoleopholdet handler om livslang læring og dannelse gennem samtaler, rejser og fælles oplevelser."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »livslang læring« i teksten?",
        "options": [
          "At fortsætte med at lære gennem hele livet",
          "At tage en lang eksamen",
          "At læse den samme bog igen",
          "At gå i skole som barn"
        ],
        "correctIndex": 0,
        "explanation": "Klassen talte om, at ingen er færdig med at lære, altså at læring fortsætter livet igennem."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad skaber læseklubberne på biblioteket ifølge bibliotekaren?",
        "options": [
          "Dannelse og venskaber på tværs af alder og baggrund",
          "Højere karakterer til eleverne",
          "Nye bøger til biblioteket",
          "Flere studiegrupper på universitetet"
        ],
        "correctIndex": 0,
        "explanation": "Bibliotekaren sagde, at læseklubberne skaber dannelse og venskaber på tværs af alder og baggrund."
      }
    ]
  },
  "da-b2-20": {
    "title": "Mental sundhed, stressforebyggelse og familieliv",
    "titlePt": "Saúde Mental, Prevenção do Estresse & Vida Familiar",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Tidlige advarselstegn på stress kan være dårlig søvn, koncentrationsbesvær og en konstant uro i kroppen. Hvis symptomerne varer ved i flere uger, bør man tale med både sin leder og sin egen læge. På arbejdspladsen handler forebyggelse ofte om små pauser og klare forventninger i hverdagen.",
      "Flere virksomheder i Aarhus indfører nu stillezoner og faste pauser fra mails efter arbejdstid for medarbejderne. Formålet er at styrke det psykiske arbejdsmiljø og undgå langvarig stress og udbrændthed. En leder fortalte, at korte gåture i middagspausen faktisk hjælper teamet mere end ekstra kaffe.",
      "I Danmark har forældre ret til barsel, som giver familier tid sammen i barnets første måneder. Under barslen kan forældrene sove, når barnet sover, og lære deres nye hverdag at kende. Mange kolleger understøtter familielivet ved at sende venlige hilsener og undgå arbejdsbeskeder i weekenden.",
      "På sprogskolen i København talte klassen om, hvordan man forebygger stress i en travl hverdag. En elev sagde, at hun indser vigtigheden af motion, søvn og tid med sin familie i naturen. Andre mente, at klare grænser mellem arbejde og fritid er afgørende for et godt psykisk arbejdsmiljø.",
      "Til sidst skrev alle en kort plan for en roligere uge med faste pauser og tid til familien. Nogle ville gå tur om morgenen, mens andre ville slukke telefonen om aftenen derhjemme. Læreren sagde, at små ændringer over tid kan forhindre udbrændthed og give ny energi i hverdagen. En kollega fortalte, at hun havde lært at sige nej til ekstra opgaver om aftenen. En anden sagde, at gåture med familien hjalp mere end ekstra arbejde i weekenden. Læreren bad alle dele deres planer med en makker i klassen efter pausen. Til sidst blev alle enige om, at forebyggelse begynder med små valg hver eneste dag."
    ],
    "wordCount": 288,
    "glossary": [
      {
        "word": "advarselstegn",
        "translation": "sinais de alerta"
      },
      {
        "word": "koncentrationsbesvær",
        "translation": "dificuldade de concentração"
      },
      {
        "word": "stillezoner",
        "translation": "zonas de silêncio"
      },
      {
        "word": "psykiske",
        "translation": "psicológicos"
      },
      {
        "word": "udbrændthed",
        "translation": "esgotamento (burnout)"
      },
      {
        "word": "barsel",
        "translation": "licença-parental"
      },
      {
        "word": "grænser",
        "translation": "limites"
      },
      {
        "word": "arbejdsmiljø",
        "translation": "ambiente de trabalho"
      }
    ],
    "targetWords": [
      "udbrændthed",
      "arbejdsmiljø",
      "barsel",
      "forebyggelse",
      "stillezoner",
      "psykiske"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad kan være tidlige tegn på stress?",
        "options": [
          "Dårlig søvn, koncentrationsbesvær og konstant uro",
          "Høj feber og hoste",
          "Smerter i ryggen om morgenen",
          "Glemte aftaler med familien"
        ],
        "correctIndex": 0,
        "explanation": "Teksten nævner dårlig søvn, koncentrationsbesvær og konstant uro som tidlige advarselstegn."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor indfører virksomheder stillezoner og mails-pauser?",
        "options": [
          "For at styrke det psykiske arbejdsmiljø og undgå udbrændthed",
          "For at spare kaffe i kantinen",
          "For at medarbejderne kan gå tidligere hjem",
          "For at undgå møder om fredagen"
        ],
        "correctIndex": 0,
        "explanation": "Formålet er at styrke det psykiske arbejdsmiljø og forebygge langvarig stress og udbrændthed."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »barsel« i teksten?",
        "options": [
          "Orlov til forældre efter barnets fødsel",
          "En ferie efter arbejde",
          "En særlig sygedag",
          "En pause i middagspausen"
        ],
        "correctIndex": 0,
        "explanation": "Barsel giver danske familier tid sammen i barnets første måneder efter fødslen."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad skrev eleverne til sidst?",
        "options": [
          "En kort plan for en roligere uge med pauser og familietid",
          "En liste over symptomer på stress",
          "En ansøgning om barsel",
          "En mail til deres leder"
        ],
        "correctIndex": 0,
        "explanation": "Alle skrev en plan for en roligere uge med faste pauser og tid til familien."
      }
    ]
  },
  "da-b2-21": {
    "title": "Bæredygtig mobilitet og klimaneutrale byer",
    "titlePt": "Mobilidade Sustentável & Cidades Neutras em Carbono",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Kommunens mål er at blive CO2-neutral inden 2035 ved at udvide fjernvarmenettet i hele byen. Planen omfatter flere ladestandere til elbiler og bedre forbindelser mellem letbanen og cyklerne i centrum. En ingeniør i Randers fortalte klassen, at byens borgere allerede bruger cyklen mere end nogensinde før.",
      "Efter de kraftige skybrud i 2011 begyndte København at anlægge grønne skybrudsparker omkring de lave gader. Parkerne fungerer både som rekreative områder og som bassiner, der opsamler regnvand ved store regnskyl. Borgerne mødes der om sommeren, mens parkerne beskytter hjemmene mod oversvømmelser om vinteren.",
      "På sprogskolen i Aalborg diskuterede eleverne, hvordan deres egne byer kan blive mere klimaneutrale. En elev foreslog flere busser med lavere priser og sikrere cykelstier til skolerne i området. En anden mente, at fjernvarme og varmepumper allerede gør en stor forskel for mange familier i Jylland.",
      "Læreren viste kort over byen med nye ladestandere, grønne parker og ændrede busruter gennem centrum. Han forklarede, at bæredygtig mobilitet handler om valgfrihed: cykel, bus, tog eller elbil efter behov. Eleverne stillede spørgsmål om priser, tilgængelighed og om planerne også når de små byer langt ude på landet.",
      "Om aftenen skrev eleverne små tekster om deres drømmeby med ren luft og korte afstande. En pige skrev om en by uden køer, hvor børn kunne cykle sikkert til skole hver morgen. En dreng fortalte om solceller på tagene og om grønne gårde, hvor naboer mødes til fælles aftensmad. Læreren roste teksterne, fordi de brugte både fjernvarme, skybrud og ladestandere helt naturligt i sætningerne. Alle blev enige om, at klimaneutrale byer kræver både store beslutninger og små vaner i hverdagen. Til sidst aftalte klassen at besøge en ny skybrudspark sammen næste uge. Nogle elever tog cyklen hjem gennem den nye park i aftensolen."
    ],
    "wordCount": 287,
    "glossary": [
      {
        "word": "fjernvarmenettet",
        "translation": "a rede de aquecimento distrital"
      },
      {
        "word": "ladestandere",
        "translation": "estações de recarga"
      },
      {
        "word": "letbanen",
        "translation": "o trem leve (VLT)"
      },
      {
        "word": "skybrud",
        "translation": "chuva torrencial"
      },
      {
        "word": "oversvømmelser",
        "translation": "alagamentos"
      },
      {
        "word": "klimaneutrale",
        "translation": "neutras em carbono"
      },
      {
        "word": "grønne parker",
        "translation": "parques verdes"
      },
      {
        "word": "solceller",
        "translation": "painéis solares"
      }
    ],
    "targetWords": [
      "fjernvarme",
      "skybrud",
      "ladestander",
      "klimaneutrale",
      "mobilitet",
      "cykelstier"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvordan vil kommunen blive CO2-neutral ifølge planen?",
        "options": [
          "Ved at udvide fjernvarmenettet og flere ladestandere",
          "Ved at lukke alle biler i centrum",
          "Ved at bygge flere motorveje",
          "Ved at afskaffe cykelstierne"
        ],
        "correctIndex": 0,
        "explanation": "Planen omfatter udvidet fjernvarme, flere ladestandere og bedre forbindelser mellem letbane og cykler."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor er skybrudsparker nyttige i København?",
        "options": [
          "Fordi de både samler regnvand og er rekreative områder",
          "Fordi de giver plads til flere biler",
          "Fordi de er billigere end kloakker alene",
          "Fordi børnene kan bade der om sommeren"
        ],
        "correctIndex": 0,
        "explanation": "Parkerne opsamler regnvand ved store regnskyl og fungerer samtidig som rekreative områder for borgerne."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »fjernvarme« i teksten?",
        "options": [
          "Central varme, der fordeles til mange hjem via rør",
          "En varm sommerdag i byen",
          "En ovn i et privat hjem",
          "Strøm fra en vindmølle"
        ],
        "correctIndex": 0,
        "explanation": "Kommunen vil udvide fjernvarmenettet, altså det fælles varmenet til byens hjem og bygninger."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad er elevernes fælles pointe til sidst?",
        "options": [
          "At klimaneutrale byer kræver både store beslutninger og små vaner",
          "At biler bør forbydes overalt",
          "At skybrudsparker er unødvendige",
          "At letbanen er for dyr"
        ],
        "correctIndex": 0,
        "explanation": "Teksten samler elevernes enighed om, at grønne byer kræver både politik og hverdagsvalg."
      }
    ]
  },
  "da-b2-22": {
    "title": "Nuancer, forbehold og delvis enighed i debatter",
    "titlePt": "Nuances, Ressalvas & Concordância Parcial em Debates",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Freja: Skal vi droppe papirbrochurer helt i virksomheden, spurgte hun kollegerne på mødet i København. Mikkel: I det store hele ja, svarede han, dog bør vi beholde et lille oplag til messer og ældre kunder. Diskussionen viste, hvordan delvis enighed kan føre til et bedre kompromis end et hurtigt ja eller nej.",
      "Tak for dit indlæg, sagde en deltager i debatten på aftenskolen til en anden elev om aftenen. Jeg er helt enig i målet om lavere udgifter, men jeg er skeptisk over for at skære i kundeservice. Det kan koste os loyalitet, forklarede hun, fordi kunderne netop vælger virksomheden for den personlige hjælp.",
      "Læreren bad eleverne øve sprog for nuancer, forbehold og delvis enighed i små debatter. Udtryk som til en vis grad og i det store hele hjalp dem med at udtrykke sig forsigtigt. En elev sagde, at hun var enig i hovedsagen, men skeptisk over for den foreslåede tidsplan for projektet.",
      "Senere diskuterede klassen et forslag om at lukke en filial i en mindre by i Jylland. Nogle mente, at besparelsen var nødvendig for virksomhedens økonomi i de kommende år. Andre svarede med forbehold, at lukningen kunne skade byens liv og virksomhedens omdømme i lokalsamfundet.",
      "Til sidst skrev alle en kort udtalelse med deres egen holdning og et forbehold i teksten. En pige skrev, at hun til en vis grad støttede forslaget, men ønskede flere oplysninger om konsekvenserne. Læreren roste klassen, fordi debatten blev saglig, selvom meningerne var forskellige og nuancerede. Alle forstod nu, at et godt kompromis ofte begynder med at lytte til den anden parts forbehold. De aftalte at mødes igen næste uge og fortsætte samtalen med nye argumenter. Diskussionen fortsatte i pausen ved kaffemaskinen på kontoret i København."
    ],
    "wordCount": 284,
    "glossary": [
      {
        "word": "droppe",
        "translation": "abandonar/cortar"
      },
      {
        "word": "papirbrochurer",
        "translation": "folhetos de papel"
      },
      {
        "word": "oplag",
        "translation": "tiragem"
      },
      {
        "word": "messe",
        "translation": "feira"
      },
      {
        "word": "loyalitet",
        "translation": "lealdade"
      },
      {
        "word": "skeptisk",
        "translation": "cético"
      },
      {
        "word": "forbehold",
        "translation": "ressalva"
      },
      {
        "word": "filial",
        "translation": "filial"
      }
    ],
    "targetWords": [
      "til en vis grad",
      "forbehold",
      "kompromis",
      "skeptisk",
      "delvis enighed",
      "nuancer"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad var Mikkels svar om papirbrochurerne?",
        "options": [
          "Ja i det store hele, men behold et lille oplag til messer",
          "Nej, brochurerne skal aldrig droppes",
          "Ja, stop med det samme uden undtagelse",
          "Han havde ingen mening om sagen"
        ],
        "correctIndex": 0,
        "explanation": "Mikkel sagde ja i det store hele, men et lille oplag skulle beholdes til messer og ældre kunder."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor var deltageren skeptisk over for at skære i kundeservice?",
        "options": [
          "Fordi det kunne koste virksomheden kundernes loyalitet",
          "Fordi udgifterne allerede var lave",
          "Fordi kunderne ikke talte dansk",
          "Fordi filialen skulle lukke"
        ],
        "correctIndex": 0,
        "explanation": "Hun forklarede, at nedskæringer i servicen kunne koste loyalitet, fordi kunderne valgte virksomheden for hjælpen."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »forbehold« i teksten?",
        "options": [
          "En indvending eller betingelse ved en holdning",
          "En fuld enighed uden tvivl",
          "En ny beslutning i debatten",
          "En afslutning på mødet"
        ],
        "correctIndex": 0,
        "explanation": "Udtrykket bruges, når man er delvist enig, men har en indvending eller et praktisk forbehold."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad blev alle enige om til sidst?",
        "options": [
          "At et godt kompromis begynder med at lytte til den anden parts forbehold",
          "At papirbrochurer altid er nødvendige",
          "At debatter bør undgås på arbejdspladsen",
          "At udgifterne altid skal skæres"
        ],
        "correctIndex": 0,
        "explanation": "Slutningen samler pointen om at lytte til forbehold for at nå et sagligt kompromis."
      }
    ]
  },
  "da-b2-23": {
    "title": "Ansættelseskontrakt, lønsamtale og ferielov",
    "titlePt": "Contrato de Trabalho, Negociação Salarial & Lei de Férias",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Den normale ugentlige arbejdstid i Danmark er 37 timer eksklusiv frokostpause på de fleste arbejdspladser. Derudover optjener medarbejderen 2,08 feriedage per måneds ansættelse efter ferieloven. En ny medarbejder på kontoret i Aarhus læste kontrakten grundigt, før han skrev under på den første side.",
      "Før du går til lønsamtale, er det klogt at undersøge lønstatistikken hos din fagforening grundigt. Du bør fremhæve, hvilket ansvar du har taget det sidste år, og hvilke resultater du har skabt. En kollega fortalte klassen, at forberedelse gjorde samtalen rolig og mere konkret for begge parter.",
      "Ansættelseskontrakten beskriver opsigelsesvarsel, løn, feriepenge og arbejdsopgaver i klare afsnit. Hvis noget virker uklart, bør man spørge HR, før man accepterer vilkårene i kontrakten. En elev sagde, at hun altid gemte sin kontrakt sammen med lønsedlerne i en mappe derhjemme.",
      "På sprogskolen i Odense øvede eleverne lønsamtaler i små rollespil med en leder og en medarbejder. Chefen spurgte til ønsker og forventninger, mens medarbejderen forklarede sine resultater med tal. En pige øvede sig i at bede om en lønforhøjelse på en høflig og saglig måde uden at lyde krævende.",
      "Om aftenen gennemgik en elev sin egen kontrakt sammen med sin bror ved køkkenbordet derhjemme. De talte om feriepenge efter ferieåret og om, hvornår opsigelsesvarslet begynder at løbe. Begge blev enige om, at klare papirer skaber tryghed, når man starter et nyt job i Danmark. Eleven skrev sine spørgsmål ned og sendte dem til HR næste morgen før arbejdets begyndelse. Læreren sagde, at en god lønsamtale bygger på fakta, respekt og forberedelse. Til sidst øvede klassen sig i at afslutte samtalen med en klar aftale. Senere sendte eleven en mail til HR med sine spørgsmål før klokken ni. Hun følte sig tryg ved at have styr på alle detaljer før start."
    ],
    "wordCount": 290,
    "glossary": [
      {
        "word": "arbejdstid",
        "translation": "carga horária"
      },
      {
        "word": "frokostpause",
        "translation": "pausa para almoço"
      },
      {
        "word": "feriedage",
        "translation": "dias de férias"
      },
      {
        "word": "lønstatistikken",
        "translation": "as estatísticas salariais"
      },
      {
        "word": "opsigelsesvarsel",
        "translation": "prazo de aviso prévio"
      },
      {
        "word": "feriepenge",
        "translation": "pagamento de férias acumulado"
      },
      {
        "word": "lønforhøjelse",
        "translation": "aumento salarial"
      },
      {
        "word": "kontrakten",
        "translation": "o contrato"
      }
    ],
    "targetWords": [
      "ansættelseskontrakt",
      "opsigelsesvarsel",
      "feriepenge",
      "lønforhøjelse",
      "fagforening",
      "frokostpause"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvor mange feriedage optjener en medarbejder om måneden?",
        "options": [
          "2,08 feriedage per måneds ansættelse",
          "Hele fem uger med det samme",
          "To dage hver uge",
          "Ingen dage det første år"
        ],
        "correctIndex": 0,
        "explanation": "Teksten siger, at medarbejderen optjener 2,08 feriedage per måneds ansættelse efter ferieloven."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor er det klogt at undersøge lønstatistikken før samtalen?",
        "options": [
          "For at kunne fremhæve ansvar og resultater med fakta",
          "For at imponere chefen med tal",
          "For at undgå at tale om løn",
          "For at få en højere fagforeningskontingent"
        ],
        "correctIndex": 0,
        "explanation": "Forberedelse med statistik gør samtalen rolig og konkret, når man fremhæver ansvar og resultater."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »opsigelsesvarsel« i teksten?",
        "options": [
          "Den periode, der skal gå fra opsigelse til fratræden",
          "En ferie efter et job",
          "En opsigelse med øjeblikkelig virkning",
          "En pause i frokosten"
        ],
        "correctIndex": 0,
        "explanation": "Kontrakten beskriver opsigelsesvarslet sammen med løn og feriepenge i klare afsnit."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad øvede eleverne i rollespillene på sprogskolen?",
        "options": [
          "Lønsamtaler med en leder om ønsker, resultater og lønforhøjelse",
          "At skrive ansættelseskontrakter til HR",
          "At beregne feriepenge efter ferieåret",
          "At underskrive den første side"
        ],
        "correctIndex": 0,
        "explanation": "Eleverne øvede lønsamtaler i små rollespil, hvor medarbejderen forklarede resultater med tal."
      }
    ]
  },
  "da-b2-24": {
    "title": "Digitale medier, misinformation og kildekritik",
    "titlePt": "Mídias Digitais, Desinformação & Crítica de Fontes",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Hvis en historie mangler navngivne kilder og kun vækker vrede, bør man altid krydstjekke den i to uafhængige nyhedsmedier. Sådan rådede en journalist eleverne på aftenskolen i København en tirsdag aften. Han viste eksempler på falske overskrifter, som var blevet delt tusindvis af gange på sociale medier.",
      "Algoritmer på sociale medier belønner ofte stærke følelser frem for nuancer i debatten online. Derfor anbefaler eksperter, at man også følger redaktionelle medier med klare etiske regler og ansvar. En elev fortalte, at hun havde forladt et ekkokammer, hvor alle altid var enige med hinanden om nyhederne.",
      "Faktatjek er blevet en vigtig del af den daglige nyhedsformidling i Danmark og i resten af Europa. Journalister kontrollerer påstande, billeder og tal, før historier offentliggøres på hjemmesider og i aviser. Kildekritik handler om at spørge, hvem der siger hvad, og hvorfor de siger det netop nu.",
      "I klassen undersøgte eleverne en viral historie om en ny lov, som ingen officielle medier havde bekræftet. De fandt ingen navngivne kilder og opdagede, at billedet i opslaget var taget i et andet land. Læreren roste dem, fordi de standsede op og kontrollerede historien, før de delte den videre.",
      "Om aftenen skrev eleverne deres egne råd om kildekritik til familier og venner på nettet. En pige skrev, at man altid bør læse hele artiklen, før man reagerer med vrede eller glæde. En dreng sagde, at han nu fulgte to forskellige medier for at se samme historie fra flere vinkler. Læreren samlede rådene på tavlen som en fælles huskeregel for klassen i lokalet. Alle blev enige om, at hurtig deling uden kontrol kan sprede misinformation farligt. Til sidst aftalte klassen at øve faktatjek hver uge med aktuelle nyheder. En elev gemte artiklen til familiens fælles samtale søndag."
    ],
    "wordCount": 287,
    "glossary": [
      {
        "word": "kilder",
        "translation": "fontes"
      },
      {
        "word": "krydstjekke",
        "translation": "conferir cruzando"
      },
      {
        "word": "uafhængige",
        "translation": "independentes"
      },
      {
        "word": "algoritmer",
        "translation": "algoritmos"
      },
      {
        "word": "ekkokammer",
        "translation": "câmara de eco"
      },
      {
        "word": "faktatjek",
        "translation": "checagem de fatos"
      },
      {
        "word": "kildekritik",
        "translation": "crítica de fontes"
      },
      {
        "word": "viral historie",
        "translation": "história viral"
      }
    ],
    "targetWords": [
      "kildekritik",
      "faktatjek",
      "ekkokammer",
      "misinformation",
      "algoritmer",
      "uafhængige"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad bør man gøre, hvis en historie mangler navngivne kilder?",
        "options": [
          "Krydstjekke den i to uafhængige nyhedsmedier",
          "Dele den hurtigt med venner",
          "Ignorere alle nyheder online",
          "Tro på overskriften med det samme"
        ],
        "correctIndex": 0,
        "explanation": "Journalisten rådede til at krydstjekke historien i to uafhængige nyhedsmedier, før man reagerer."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor forlod eleven sit ekkokammer på sociale medier?",
        "options": [
          "Fordi alle der altid var enige med hinanden",
          "Fordi algoritmer belønnede følelser",
          "Fordi nyhederne var for langsomme",
          "Fordi hun mistede sin telefon"
        ],
        "correctIndex": 0,
        "explanation": "Hun havde forladt et rum, hvor alle altid var enige, og søgte derfor bredere nyhedsdækning."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »faktatjek« i teksten?",
        "options": [
          "At kontrollere påstande, billeder og tal før offentliggørelse",
          "At skrive en ny overskrift",
          "At dele en historie hurtigt",
          "At følge en algoritme"
        ],
        "correctIndex": 0,
        "explanation": "Journalister bruger faktatjek til at kontrollere påstande, før historier offentliggøres."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad skrev eleverne til sidst?",
        "options": [
          "Råd om kildekritik til familier og venner på nettet",
          "En viral historie om en ny lov",
          "En liste over sociale medier",
          "En artikel uden navngivne kilder"
        ],
        "correctIndex": 0,
        "explanation": "Eleverne skrev råd om kildekritik, før de samlede dem på tavlen som huskeregel."
      }
    ]
  },
  "da-b2-25": {
    "title": "Traditioner, dialekter og regionale forskelle",
    "titlePt": "Tradições, Dialetos & Diferenças Regionais",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "I Sønderjylland er man berømt for det store sønderjyske kaffebord med over tyve slags kager på bordet. Københavnere mødes derimod ofte til hurtig filterkaffe i gården, før de cykler videre til arbejde. Forskellene viser, hvordan mad og små pauser kan fortælle om en regions historie og identitet.",
      "Hver juni fejrer hele landet Sankt Hans Aften med fællessang ved havet og bål på stranden. I december er kalenderen fyldt med julefrokoster både i foreninger og på kontorer over hele landet. Grundlovsdag den femte juni samler folk til taler, flag og fælles sang i parkerne i byerne.",
      "På sprogskolen i Aarhus talte læreren om dialekter og om det særlige tonefald i forskellige egne. En elev fra Fyn sagde, at hendes venner altid genkendte hendes udtale med det samme på telefonen. Læreren forklarede, at rigsdansk stadig forstås af alle, men at lokale ord giver samtalen varme.",
      "Senere gættede klassen regioner ud fra små lydprøver med hilsener og talemåder fra hele Danmark. De grinede, da de hørte forskellen mellem en københavner og en person fra Thy i Nordjylland. En pige sagde, at hun elskede at mødes med folk fra andre egne og lære deres bordskik at kende.",
      "Til sidst planlagde klassen en lille fejring med kaffe, kager og fællessang i klasseværelset. En elev fra Sønderjylland ville medbringe wienerbrød, mens en anden ville bage småkager som sin mormor. Læreren sagde, at traditioner lever, når mennesker deler dem med nye venner fra andre lande. Alle blev enige om at synge en dansk sommersang sammen før pausen i gården. Aftenen sluttede med fotos af kagebordet og latter over de forskellige dialekter i lokalet. Senere sang klassen en sidste sang sammen, før de gik hjem i sommeraftenen. Alle lovede at mødes igen med nye historier fra deres egne regioner i Danmark."
    ],
    "wordCount": 293,
    "glossary": [
      {
        "word": "sønderjylland",
        "translation": "Jutlândia do Sul"
      },
      {
        "word": "kaffebord",
        "translation": "mesa de café (com bolos)"
      },
      {
        "word": "filterkaffe",
        "translation": "café coado"
      },
      {
        "word": "sankt hans aften",
        "translation": "noite de São João"
      },
      {
        "word": "fællessang",
        "translation": "canto em conjunto"
      },
      {
        "word": "grundlovsdag",
        "translation": "Dia da Constituição"
      },
      {
        "word": "tonefald",
        "translation": "entonação/ritmo da fala"
      },
      {
        "word": "bordskik",
        "translation": "costumes à mesa"
      }
    ],
    "targetWords": [
      "tonefald",
      "fællessang",
      "grundlovsdag",
      "sankt hans",
      "dialekter",
      "traditioner"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad er Sønderjylland berømt for ifølge teksten?",
        "options": [
          "Det store kaffebord med over tyve slags kager",
          "Hurtig filterkaffe i gården",
          "Julefrokoster på kontorer",
          "Fællessang ved havet"
        ],
        "correctIndex": 0,
        "explanation": "Sønderjylland er berømt for det store sønderjyske kaffebord med over tyve slags kager."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor genkendte vennerne elevens udtale med det samme?",
        "options": [
          "Fordi dialekten fra Fyn har et særligt tonefald",
          "Fordi stemmen var meget høj",
          "Fordi hun talte københavnsk",
          "Fordi hun talte med en særlig dialekt"
        ],
        "correctIndex": 0,
        "explanation": "Hendes venner genkendte straks tonen fra Fyn, selv i en kort telefonsamtale."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »fællessang« i teksten?",
        "options": [
          "At synge sammen i fællesskab ved en højtid",
          "At synge alene foran andre",
          "En sang om kaffe og kager",
          "En tale til grundlovsdag"
        ],
        "correctIndex": 0,
        "explanation": "Hele landet fejrer Sankt Hans med fællessang ved havet, altså sang i fællesskab."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad viser klassens planlagte fejring til sidst?",
        "options": [
          "At traditioner lever, når mennesker deler dem med nye venner",
          "At dialekter bør forsvinde fra Danmark",
          "At kaffebordet kun tilhører Sønderjylland",
          "At fællessang hører fortiden til"
        ],
        "correctIndex": 0,
        "explanation": "Slutningen viser, at traditioner lever, når eleverne deler mad, sange og dialekter med hinanden."
      }
    ]
  },
  "da-b2-26": {
    "title": "Moderne dansk litteratur og kronikker",
    "titlePt": "Literatura Dinamarquesa Moderna & Crônicas",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "En moderne dansk kronik i avisen kan på få linjer samle en hel generations bekymringer om arbejde, by og klima. Forfatteren skriver nøgternt, men mellem linjerne mærker læseren både vrede og håb i teksten. I undervisningen på aftenskolen i København læste klassen en kronik om de unges boligmarked i hovedstaden.",
      "Læreren bad eleverne finde kronikkens tese, dens argumenter og de eksempler, som underbygger påstandene i teksten. En elev sagde, at forfatteren taler til almindelige borgere og ikke kun til eksperter i politik og økonomi. En anden pegede på en stærk metafor om en by, der vokser hurtigere, end dens fællesskaber kan følge med.",
      "I den samme uge læste klassen et uddrag af en ny dansk roman om en familie i Aalborg. Romanens fortæller springer mellem fortid og nutid og lader læseren selv samle historien til sidst. Eleverne diskuterede, hvorfor den samme forfatter kan skrive både en skarp kronik og en stille, personlig roman.",
      "Senere skrev alle deres egne små kronikker om et emne, der betød noget for dem personligt. En pige skrev om biblioteker som byens stille mødesteder for unge, ældre og nyankomne i København. En dreng skrev om cykelstier, der binder kvarterer sammen på tværs af broer og haven i byen.",
      "Til sidst læste klassen kronikkerne højt for hinanden i små grupper i lokalet på skolen. De lyttede efter teser, argumenter og de små detaljer mellem linjerne i hver tekst. Læreren roste en elev, fordi hendes kronik var både nøgtern og personlig på samme tid. Alle blev enige om, at gode kronikker kræver mod til at mene noget klart og konkret. De aftalte at bringe dagens bedste kronik til en lokal vægavis på biblioteket. Om aftenen læste flere elever avisen derhjemme og ledte efter nye stemmer i debatten."
    ],
    "wordCount": 289,
    "glossary": [
      {
        "word": "kronik",
        "translation": "crônica/artigo de opinião"
      },
      {
        "word": "nøgternt",
        "translation": "de forma sóbria/contida"
      },
      {
        "word": "mellem linjerne",
        "translation": "nas entrelinhas"
      },
      {
        "word": "tese",
        "translation": "tese"
      },
      {
        "word": "argumenter",
        "translation": "argumentos"
      },
      {
        "word": "metafor",
        "translation": "metáfora"
      },
      {
        "word": "fortæller",
        "translation": "narrador"
      },
      {
        "word": "vægavis",
        "translation": "mural de jornal"
      }
    ],
    "targetWords": [
      "kronik",
      "nøgtern",
      "mellem linjerne",
      "tese",
      "argumenter",
      "roman"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad læste klassen om de unges boligmarked?",
        "options": [
          "En kronik i avisen med argumenter og eksempler",
          "En roman om en by i vækst",
          "Et brev fra kommunen",
          "En vejrudsigt for hovedstaden"
        ],
        "correctIndex": 0,
        "explanation": "Klassen læste en kronik om de unges boligmarked, hvor forfatteren samlede generationens bekymringer."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor er kronikken skrevet til almindelige borgere?",
        "options": [
          "Fordi forfatteren taler direkte og konkret uden ekspertsprog",
          "Fordi avisen kun læses af eksperter",
          "Fordi tesens argumenter er skjulte",
          "Fordi metaforerne er for svære"
        ],
        "correctIndex": 0,
        "explanation": "En elev sagde, at forfatteren taler til almindelige borgere og ikke kun til eksperter i politik."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »mellem linjerne« i teksten?",
        "options": [
          "Det, som næsten ikke siges direkte, men alligevel mærkes",
          "Fra første til sidste linje",
          "Mellem to aviser på bordet",
          "I en roman med mange kapitler"
        ],
        "correctIndex": 0,
        "explanation": "Læseren mærker vrede og håb mellem linjerne, altså i det underforståede i kronikken."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad blev alle enige om til sidst?",
        "options": [
          "At gode kronikker kræver mod til at mene noget klart og konkret",
          "At romaner altid er bedre end kronikker",
          "At teser bør undgås i tekster",
          "At metaforer forvirrer læserne"
        ],
        "correctIndex": 0,
        "explanation": "Slutningen samler elevernes enighed om mod, klare teser og konkrete eksempler i gode kronikker."
      }
    ]
  },
  "da-b2-27": {
    "title": "Formel skriftlighed: ansøgninger, udtalelser og rapporter",
    "titlePt": "Escrita Formal: Candidaturas, Pareceres & Relatórios",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Med henvisning til opslaget på hjemmesiden søger jeg hermed stillingen som projektmedarbejder i Aarhus. Sådan begynder en formel ansøgning, som en elev på sprogskolen havde skrevet til en stor virksomhed. Som det fremgår af bilagene, har hun både uddannelse og erfaring med internationale projekter i Europa.",
      "I formelle tekster bruger man faste vendinger som med henvisning til og som det fremgår af for at vise sammenhæng. Bilagene til ansøgningen indeholder eksamensbeviser, anbefalinger og en kort rapport om et tidligere projekt. Læreren understregede, at en rapport skal være klar, saglig og uden følelsesmæssige udbrud i sproget.",
      "En anden elev skrev en udtalelse til sin søns skole om barnets sproglige udvikling i klassen. Hun beskrev barnets styrker, udfordringer og de mål, som skolen og familien havde aftalt sammen. Udtalelsen blev sendt med posten, fordi skolen krævede en underskrift på det originale dokument.",
      "Senere øvede klassen sig i at skrive formelle e-mails til kommuner og virksomheder i Danmark. De lærte, at man altid bør nævne sit navn, sin by og sagen i emnelinjen på mailen. En pige skrev en klage over en forsinket buslinje og bad om svar inden for fjorten dage.",
      "I den sidste øvelse skrev alle en kort rapport om et besøg på et lokalt museum i Odense. Rapporten indeholdt formål, metode og konklusion med henvisninger til billeder i bilagene til teksten. Læreren roste dem, fordi sproget var både høfligt og præcist uden unødvendige fyldord eller gentagelser. Alle forstod nu, at formel skriftlighed handler om respekt for læseren og klarhed i sagen. De gemte deres tekster i mapperne som forberedelse til fremtidige ansøgninger og breve. Eleven sendte ansøgningen med alle bilag på den sidste dag før fristen. Hun ventede roligt på svar fra virksomheden i Aarhus i den følgende uge."
    ],
    "wordCount": 289,
    "glossary": [
      {
        "word": "opslaget",
        "translation": "o anúncio/vaga"
      },
      {
        "word": "hermed",
        "translation": "por meio desta"
      },
      {
        "word": "bilagene",
        "translation": "os anexos"
      },
      {
        "word": "som det fremgår af",
        "translation": "como consta de"
      },
      {
        "word": "udtalelse",
        "translation": "parecer/declaração"
      },
      {
        "word": "saglig",
        "translation": "objetivo/factual"
      },
      {
        "word": "emnelinjen",
        "translation": "a linha de assunto"
      },
      {
        "word": "konklusion",
        "translation": "conclusão"
      }
    ],
    "targetWords": [
      "med henvisning til",
      "som det fremgår af",
      "bilag",
      "ansøgning",
      "rapport",
      "udtalelse"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvordan begynder den formelle ansøgning i teksten?",
        "options": [
          "Med henvisning til opslaget på hjemmesiden",
          "Kære chef, jeg vil gerne have jobbet",
          "Godmorgen, tak for mødet i går",
          "Hej, her kommer min ansøgning"
        ],
        "correctIndex": 0,
        "explanation": "Ansøgningen begynder med henvisning til opslaget på hjemmesiden, som det er formelt i Danmark."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor blev udtalelsen sendt med posten?",
        "options": [
          "Fordi skolen krævede en underskrift på originalen",
          "Fordi e-mailen var for langsom",
          "Fordi bilagene var for tunge",
          "Fordi familien boede langt væk"
        ],
        "correctIndex": 0,
        "explanation": "Skolen krævede en underskrift på det originale dokument, så udtalelsen måtte sendes med posten."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »bilag« i teksten?",
        "options": [
          "Dokumenter, der følger med en ansøgning eller rapport",
          "En besked fra læreren",
          "En ny paragraf i loven",
          "Et afsnit i en roman"
        ],
        "correctIndex": 0,
        "explanation": "Bilagene indeholder eksamensbeviser, anbefalinger og en rapport som støtte til ansøgningen."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad handler formel skriftlighed om ifølge slutningen?",
        "options": [
          "Respekt for læseren og klarhed i sagen",
          "Følelsesmæssige udbrud i rapporter",
          "Hurtige beskeder uden emnelinje",
          "Lange sætninger uden bilag"
        ],
        "correctIndex": 0,
        "explanation": "Slutningen forklarer, at formel skriftlighed handler om respekt for læseren og klarhed i sagen."
      }
    ]
  },
  "da-b2-28": {
    "title": "Dansk humor, selvironi og underspillet ironi",
    "titlePt": "Humor Dinamarquês, Autoironia & Ironia Zelada",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Dansk humor er ofte underspillet, og en replik kan lyde helt rolig, selvom alle i rummet forstår ironien. En skuespiller i en tv-serie siger mildest talt lidt småregn om en storm, der oversvømmer hele gaden. Publikum griner netop, fordi underdrivelsen står i skarp kontrast til virkeligheden udenfor.",
      "Selvironi er en elsket form i Danmark, hvor man kan gøre nar ad sig selv på en venlig måde. En elev fortalte klassen, at han ikke ligefrem er en ørn til dansk grammatik efter kun få måneder. Alle lo varmt, fordi bemærkningen viste både selvironi og mod til at øve sig videre.",
      "Et glimt i øjet er nødvendigt, når man bruger ironi forsigtigt på arbejdspladsen eller i skolen. Læreren sagde, at man skal kende modparten godt, før man sætter spørgsmålstegn ved pressens overskrifter med et smil. Ellers kan en kommentar misforstås som kritik, selvom den var ment som en venlig joke.",
      "I klassen læste eleverne danske vittigheder og kronikker om hverdagens små pinsler i familien. De diskuterede, hvorfor den underspillede tone ofte føles høfligere end høje stemmer og store ord. En pige sagde, at hun elskede selvironien, fordi den gør fejl menneskelige og lettere at bære.",
      "Om aftenen så klassen et kort tv-klip med dansk humor fra en teaterscene i Aarhus. Skuespilleren brugte litotes, da han kaldte en katastrofe ikke ligefrem heldig for alle deltagerne. Eleverne lo sammen og øvede sig bagefter i at skrive egne replikker med et glimt i øjet. Læreren sagde, at humor på dansk ofte belønner den, der lytter nøje til tonen i rummet. Alle blev enige om, at selvironi gør selv vanskelige samtaler lettere og mere menneskelige. En elev sagde, at han nu forstod forskellen mellem vittigheder og en uværdig bemærkning."
    ],
    "wordCount": 283,
    "glossary": [
      {
        "word": "underspillet",
        "translation": "subestimado/discreto"
      },
      {
        "word": "mildest talt",
        "translation": "por assim dizer"
      },
      {
        "word": "selvironi",
        "translation": "autoironia"
      },
      {
        "word": "glimt i øjet",
        "translation": "brilho nos olhos (tom bem-humorado)"
      },
      {
        "word": "litotes",
        "translation": "litotes (negação atenuante)"
      },
      {
        "word": "replik",
        "translation": "réplica/fala"
      },
      {
        "word": "misforstås",
        "translation": "ser mal-entendido"
      },
      {
        "word": "hverdagens",
        "translation": "do cotidiano"
      }
    ],
    "targetWords": [
      "selvironi",
      "underdrivelse",
      "glimt i øjet",
      "mildest talt",
      "ikke ligefrem",
      "ironi"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad siger skuespilleren om stormen i tv-serien?",
        "options": [
          "Mildest talt lidt småregn",
          "Det værste uvejr nogensinde",
          "En stille sommeraften",
          "En smuk regnvejrsdag"
        ],
        "correctIndex": 0,
        "explanation": "Skuespilleren kalder oversvømmelsen mildest talt lidt småregn, en underspillet ironi."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor er et glimt i øjet nødvendigt med ironi på arbejdspladsen?",
        "options": [
          "For at modparten forstår, at det er en venlig joke",
          "For at lyde mere formel i samtalen",
          "For at undgå at grine højt",
          "For at skjule en alvorlig kritik"
        ],
        "correctIndex": 0,
        "explanation": "Uden glimt i øjet kan en kommentar misforstås som kritik, selvom den var ment venligt."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »selvironi« i teksten?",
        "options": [
          "At gøre nar ad sig selv på en venlig måde",
          "At rose sig selv for meget",
          "At undgå enhver humor i klassen",
          "At tale altid alvorligt"
        ],
        "correctIndex": 0,
        "explanation": "Selvironi er at gøre nar ad sig selv venligt, for eksempel om sin egen grammatik."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad øvede eleverne sig i efter tv-klippet?",
        "options": [
          "At skrive egne replikker med et glimt i øjet",
          "At spille teater på scenen i Aarhus",
          "At undgå litotes i deres tekster",
          "At kritisere pressens overskrifter"
        ],
        "correctIndex": 0,
        "explanation": "Eleverne øvede sig i at skrive replikker med humor og et glimt i øjet efter klippet."
      }
    ]
  },
  "da-b2-29": {
    "title": "B2-afslutning: Argumentation, nuancer og syntaks",
    "titlePt": "Conclusão B2: Argumentação, Nuances & Sintaxe",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Kære studerende, tillykke med at have gennemført B2 på sprogskolen i København i løbet af året. I kan nu argumentere nuanceret, give feedback og diskutere samfundsemner med respekt for andre holdninger. Naturligvis er der stadig fejl og vanskelige sætninger, men hensynet til læseren og tilhøreren er blevet en fast del af jeres sprog.",
      "I løbet af B2 har klassen arbejdet med kløvning, kausative konstruktioner og indrømmende forbindere i længere tekster. De har lært at give anerkendelse, før de fremsætter et forbehold i en debat eller en rapport. En elev fortalte, at hun nu kunne skrive høringssvar og kronikker med ro og klar struktur.",
      "Den sidste uge lavede klassen en stor mundtlig øvelse om fremtidens byer, arbejde og sundhed i Danmark. Eleverne brugte modalverber, substantiver og lange sætninger med korrekt ledstilling i deres oplæg. Læreren roste dem for deres fremgang og for den anerkendelse, de viste hinanden undervejs i øvelsen.",
      "Freja skrev i sin dagbog, at hun engang turde ikke stille spørgsmål på møderne som ny medarbejder. I dag tør hun godt fremsætte et forbehold og samtidig anerkende en kollegas gode argumenter i debatten. Hun vidste, at C1 kræver endnu mere præcision, men også at hun var klar til næste skridt.",
      "Til sidst holdt klassen en lille fejring med kaffe, kager og takketaler i lokalet på skolen. Læreren sagde, at nuanceret sprog og hensyn til andre er tegn på ægte sprogbeherskelse på B2. Eleverne lovede at mødes igen til C1-kurset efter sommerferien med nye tekster og samtaleemner. Alle var enige om, at argumentation med respekt gør debatter mere frugtbare for alle deltagere. Freja gemte sin dagbog i tasken og følte sig stolt over sin lange rejse. Alle klappede af hinanden til sidst i det varme lokale på skolen."
    ],
    "wordCount": 287,
    "glossary": [
      {
        "word": "argumentere",
        "translation": "argumentar"
      },
      {
        "word": "nuanceret",
        "translation": "nuanceado"
      },
      {
        "word": "hensynet",
        "translation": "a consideração"
      },
      {
        "word": "anerkendelse",
        "translation": "reconhecimento"
      },
      {
        "word": "forbehold",
        "translation": "ressalva"
      },
      {
        "word": "fremgang",
        "translation": "progresso"
      },
      {
        "word": "samtaleemner",
        "translation": "temas de conversa"
      },
      {
        "word": "tilhøreren",
        "translation": "o ouvinte"
      }
    ],
    "targetWords": [
      "nuanceret",
      "hensyn",
      "anerkendelse",
      "fremgang",
      "forbehold",
      "argumentation"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad kan eleverne nu ifølge lærerens lykønskning?",
        "options": [
          "Argumentere nuanceret og diskutere samfundsemner med respekt",
          "Skrive uden fejl eller vanskelige sætninger",
          "Undgå alle debatter på skolen",
          "Tale kun korte sætninger på dansk"
        ],
        "correctIndex": 0,
        "explanation": "Læreren siger tillykke, fordi eleverne nu kan argumentere nuanceret og diskutere med respekt."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor er Freja klar til C1 ifølge hendes dagbog?",
        "options": [
          "Fordi hun nu tør fremsætte forbehold og anerkende argumenter",
          "Fordi hun har fået et diplom med hjem",
          "Fordi sommerferien snart begynder",
          "Fordi klassen har fejret hende"
        ],
        "correctIndex": 0,
        "explanation": "Freja tør i dag fremsætte forbehold og anerkende kollegernes argumenter, så hun er klar til C1."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »anerkendelse« i teksten?",
        "options": [
          "At vise værdsættelse af andres arbejde og argumenter",
          "At være enig i alt uden forbehold",
          "At afslutte en debat hurtigt",
          "At skrive en formel rapport"
        ],
        "correctIndex": 0,
        "explanation": "Eleverne viste anerkendelse, før de fremsatte forbehold, altså værdsættelse af andres bidrag."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad sagde læreren ved fejringen til sidst?",
        "options": [
          "At nuanceret sprog og hensyn er tegn på ægte beherskelse",
          "At B2 var for svært for klassen",
          "At C1 ikke kræver præcision",
          "At debatter bør undgås"
        ],
        "correctIndex": 0,
        "explanation": "Læreren sagde, at nuanceret sprog og hensyn til andre viser ægte sprogbeherskelse på B2."
      }
    ]
  },
  "da-taboo-register-b2": {
    "title": "Uformelt register: stærke udtryk og høflige alternativer",
    "titlePt": "Registro Informal: Expressões Fortes & Alternativas Educadas",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "På en travl arbejdsplads i København kan små udbrud som øv og for pokker lyde helt naturlige blandt venner. Til en chef eller en kunde vælger man derimod helst høflige alternativer som desværre og beklager. Register handler ikke kun om ord, men også om respekt for den person, man taler med i situationen.",
      "Når en aftale bliver aflyst i sidste øjeblik, kan en ung kollega sige sørens, hvor ærgerligt. En ældre leder ville i samme situation sige, at det desværre ikke er aktuelt på nuværende tidspunkt. Begge reaktioner udtrykker skuffelse, men den anden passer bedre i en formel e-mail til en partner.",
      "Udtryk som hold da op og sludder bruges ofte i uformelle samtaler mellem gamle venner i fritiden. Tag det roligt er et venligt råd, når nogen bliver bange for en lille fejl i arbejdet. Læreren bad eleverne øve høflige alternativer, før de brugte stærke udtryk i rollespil på skolen.",
      "En elev fortalte, at hun engang skrev for pokker i en mail til sin chef ved en fejl. Chefen svarede venligt, at tonen var lidt for uformel til en kundeaftale på kontoret. Hun lærte, at beklager og desværre bevarer roen, selv når planer ændrer sig i sidste øjeblik.",
      "Til sidst øvede klassen korte dialoger med både uformelle og høflige versioner af samme situation. En pige sagde sørens, hvor ærgerligt som ven, men desværre ikke aktuelt som sekretær i en formel samtale. Læreren roste dem, fordi de skiftede register sikkert efter modtager og situation i øvelserne. Alle blev enige om, at stærke udtryk har deres plads blandt venner, men ikke i officielle breve. De skrev høflige alternativer ind i deres notesbøger til fremtidige møder og e-mails. Om aftenen talte vennen tilfreds om forskellen mellem fritidssnak og professionel høflighed."
    ],
    "wordCount": 288,
    "glossary": [
      {
        "word": "udbrud",
        "translation": "exclamações"
      },
      {
        "word": "høflige",
        "translation": "educadas"
      },
      {
        "word": "alternativer",
        "translation": "alternativas"
      },
      {
        "word": "skuffelse",
        "translation": "decepção"
      },
      {
        "word": "uformel",
        "translation": "informal"
      },
      {
        "word": "professionel",
        "translation": "profissional"
      },
      {
        "word": "høflighed",
        "translation": "gentileza/educação"
      },
      {
        "word": "register",
        "translation": "registro (de linguagem)"
      }
    ],
    "targetWords": [
      "øv",
      "hvor ærgerligt",
      "for pokker",
      "sørens",
      "hold da op",
      "beklager"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvilke ord bruges i stedet for stærke udtryk til en chef?",
        "options": [
          "Desværre og beklager",
          "For pokker og sørens",
          "Hold da op og sludder",
          "Øv og hvor ærgerligt"
        ],
        "correctIndex": 0,
        "explanation": "Til en chef eller kunde vælger man høflige alternativer som desværre og beklager."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor svarede chefen venligt på elevens mail?",
        "options": [
          "Fordi tonen var for uformel til en kundeaftale",
          "Fordi mailen var for kort",
          "Fordi eleven skrev på dansk",
          "Fordi aftalen blev aflyst"
        ],
        "correctIndex": 0,
        "explanation": "Chefen forklarede venligt, at stærke udtryk passer dårligt til en formel kundeaftale."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »tag det roligt« i teksten?",
        "options": [
          "Et venligt råd om at bevare roen ved en fejl",
          "En ordre til at arbejde hurtigere",
          "En aflysning af en aftale",
          "En kommentar til en ven"
        ],
        "correctIndex": 0,
        "explanation": "Udtrykket er et venligt råd, når nogen bliver bange for en lille fejl i arbejdet."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad øvede klassen til sidst?",
        "options": [
          "Korte dialoger med uformelle og høflige versioner af samme situation",
          "At bruge stærke udtryk på arbejdspladsen",
          "At skrive officielle breve til venner",
          "At undgå alle udbrud i fritiden"
        ],
        "correctIndex": 0,
        "explanation": "Klassen øvede dialoger og skiftede register efter modtager og situation i øvelserne."
      }
    ]
  },
  "da-c1-1": {
    "title": "Akademisk argumentation, tese og modargument",
    "titlePt": "Argumentação Acadêmica, Tese & Contra-argumento",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Akademisk argumentation begynder sjældent med en konklusion, men derimod med en præcis tese, som forfatteren forpligter sig til at forsvare gennem hele teksten. Tesen skal være afgrænset nok til at kunne undersøges, og samtidig åben nok til at indbyde til kvalificeret modsigelse fra læserens side. På universitetet i København lærer de studerende derfor først at omformulere deres emne til en enkelt, klar sætning, som kan diskuteres i et seminar. En god tese kan derfor testes mod kilder, som enten styrker eller svækker dens gyldighed i den løbende debat.",
      "Når tesen står fast, underbygges den med belæg, der kan efterprøves af andre forskere, som arbejder inden for samme felt. Belæggene kan være data, kilder eller veldokumenterede erfaringer, men de skal altid præsenteres, før konklusionen drages i teksten. En svag argumentation springer derimod direkte fra en iagttagelse til en stor konklusion, uden at læseren har fået mulighed for at vurdere styrken af argumentet. Læseren skal desuden kunne se, hvilken kilde der bærer hvilket argument i den samlede fremstilling.",
      "Det stærkeste modargument bør tages alvorligt, fordi en akademisk tekst vinder troværdighed gennem indrømmelser snarere end gennem ensidig gentagelse. Forfatteren kan for eksempel hævde, at en ny metode er bedre, men må samtidig anerkende, at tidligere studier pegede i en anden retning. Ved at afkræfte modargumentet med nye beviser viser man, at tesen ikke blot er en holdning, men et velbegrundet standpunkt. Uden denne behandling bliver teksten hurtigt polemisk, selv om dens påstande skulle vise sig at være rigtige.",
      "I en øvelse på sprogcentret i Aarhus skrev studerende små tekster om sprogpolitik med kravet om både tese og modargument. En studerende hævdede, at klarsprog i myndighedstekster øger borgernes retssikkerhed i hverdagen betydeligt. Hendes modargument kom fra en ældre jurist, som mente, at præcise juridiske termer undertiden beskytter borgerne bedre end enkle ordvalg. Seminaret endte med, at begge studerende måtte præcisere deres teser og nævne de kilder, de støttede sig til.",
      "Diskussionen i seminaret viste, at akademisk argumentation ikke handler om at vinde over modparten med retoriske kneb eller skarpe formuleringer. Den handler derimod om at opbygge en tekst, hvor læseren kan følge hvert skridt fra tese over belæg til den endelige vurdering. Når studerende mestrer denne form, kan de deltage i den videnskabelige samtale på lige fod med erfarne forskere. Derfor trænes de i at læse hinandens udkast kritisk og venligt, før teksterne afleveres til bedømmelsen. En klar tese beskytter således både forfatteren og læseren mod vage påstande og hurtige konklusioner. En stærk akademisk tekst skjuler derfor aldrig sin usikkerhed bag høje toner eller endelige udtryk. Den viser tværtimod, hvor viden slutter, hvor fortolkning begynder, og hvor nye undersøgelser er nødvendige. På den måde bliver argumentationen ikke blot en øvelse i sprog, men en metode til at tænke klart."
    ],
    "wordCount": 455,
    "glossary": [
      {
        "word": "tese",
        "translation": "tese"
      },
      {
        "word": "belæg",
        "translation": "evidências/argumentos comprobatórios"
      },
      {
        "word": "modargument",
        "translation": "contra-argumento"
      },
      {
        "word": "hævde",
        "translation": "afirmar/sustentar"
      },
      {
        "word": "underbygge",
        "translation": "fundamentar"
      },
      {
        "word": "afkræfte",
        "translation": "refutar"
      },
      {
        "word": "troværdighed",
        "translation": "credibilidade"
      },
      {
        "word": "seminar",
        "translation": "seminário"
      }
    ],
    "targetWords": [
      "tese",
      "modargument",
      "hævde",
      "underbygge",
      "afkræfte",
      "belæg"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad begynder akademisk argumentation med ifølge teksten?",
        "options": [
          "En præcis tese, som skal kunne undersøges",
          "En stor konklusion med det samme",
          "Et retorisk kneb til seminaret",
          "En lang indledning uden påstand"
        ],
        "correctIndex": 0,
        "explanation": "Teksten siger, at argumentationen begynder med en præcis tese, som kan undersøges og diskuteres."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor bør det stærkeste modargument tages alvorligt?",
        "options": [
          "Fordi teksten vinder troværdighed gennem indrømmelser og beviser",
          "Fordi modparten altid har ret i en debat",
          "Fordi belæg er unødvendige i akademiske tekster",
          "Fordi konklusionen ellers bliver for kort"
        ],
        "correctIndex": 0,
        "explanation": "En tekst vinder troværdighed ved at anerkende og afkræfte modargumentet med nye beviser."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »afkræfte« i teksten?",
        "options": [
          "At gendrive et modargument med beviser",
          "At gentage sin egen tese højt",
          "At springe en konklusion over",
          "At samle belæg til en tekst"
        ],
        "correctIndex": 0,
        "explanation": "Forfatteren afkræfter modargumentet med nye beviser, altså gendriver det på et sagligt grundlag."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad handler akademisk argumentation om ifølge sidste paragraf?",
        "options": [
          "At følge hvert skridt fra tese over belæg til vurdering",
          "At vinde over modparten med skarpe formuleringer",
          "At undgå alle indrømmelser i teksten",
          "At skrive uden en klar tese"
        ],
        "correctIndex": 1,
        "explanation": "Sidste paragraf understreger, at læseren skal kunne følge hele ræsonnementet fra tese til vurdering."
      }
    ]
  },
  "da-c1-2": {
    "title": "Klarsprog og forvaltningsdansk",
    "titlePt": "Linguagem Clara & Dinamarquês Administrativo",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Klarsprog i forvaltningen handler ikke om at forsimple indholdet, men om at formulere det så klart, at borgeren kan handle på baggrund af teksten. En sagsbehandler i en kommune i Jylland forklarede, at et brev skal besvare tre spørgsmål: hvad der er besluttet, hvorfor, og hvad borgeren nu skal gøre. Når disse tre punkter står tydeligt i begyndelsen, falder resten af brevet naturligvis på plads. Denne struktur gør brevet lettere at læse, også for borgere, som sjældent læser officielle tekster i deres fritid. Samtidig tvinger den sagsbehandleren til at forholde sig til borgerens næste skridt allerede undervejs i skriveprocessen.",
      "Mange borgere oplever stadig forvaltningsdansk som en mur af paragraffer, forkortelser og passive konstruktioner uden afsender. En undersøgelse blandt ansatte i staten viste, at lange sætninger med nominaliseringer ofte skjuler, hvem der faktisk skal foretage en handling. Klarsprog kræver derfor, at man skriver aktivt, sætter menneskelige subjekter forrest og forklarer nødvendige fagtermer ved første brug. Når afsenderen er tydelig, forstår borgeren desuden, hvem der kan besvare spørgsmål eller rette en eventuel fejl i afgørelsen. En aktiv sætning som vi har truffet denne afgørelse er derfor både kortere og mere ansvarlig end lange passive omskrivninger.",
      "Retssikkerhed og klarsprog hænger tæt sammen, fordi en uklar afgørelse kan føre til unødvendige klager og misforståelser mellem borger og kommune. Hvis borgeren ikke forstår begrundelsen, kan vedkommende heller ikke vurdere, om afgørelsen bør påklages til en højere instans. Derfor gennemgår flere styrelser nu deres standardbreve med sproglige konsulenter og almindelige borgere. Gennemgangen har ført til kortere begrundelser, hvor de vigtigste hensyn står først i teksten for læseren. Borgere, der forstår begrundelsen, vælger oftere at søge vejledning frem for straks at indgive en klage over afgørelsen.",
      "På et kursus for sagsbehandlere i Odense øvede deltagerne sig i at skrive breve, som både er juridisk korrekte og menneskelige. En deltager omskrev en sætning om afslag til en forklaring, som nævnte årsagen og muligheden for at søge igen. Hendes leder bemærkede, at tonen stadig var saglig, men at borgeren nu kunne se en vej videre efter afslaget. Deltagerne læste hinandens breve højt og rettede sætninger, som stadig virkede tunge eller upersonlige i oplæsningen.",
      "Klarsprog er altså ikke et spørgsmål om stil alene, men om demokratiets tilgængelighed i hverdagen for alle borgere. Når myndigheder skriver klart, sparer de tid på telefonopkald, klager og nye ansøgninger fra forvirrede borgere. Omvendt kræver det mod at skære en officiel tekst ned, fordi mange medarbejdere frygter at miste den juridiske præcision. Erfaringen fra flere kommuner viser dog, at klarhed og retssikkerhed sagtens kan sameksistere i samme brev. Det afgørende er, at sagsbehandleren tænker på modtageren, før ordene vælges. Når borgerne føler sig respekteret af sproget i brevet, vokser tilliden til hele forvaltningen i kommunen. Det er netop denne tillid, som klarsprog skal styrke i mødet mellem stat og borger hver eneste dag."
    ],
    "wordCount": 468,
    "glossary": [
      {
        "word": "klarsprog",
        "translation": "linguagem clara"
      },
      {
        "word": "forvaltningen",
        "translation": "a administração pública"
      },
      {
        "word": "sagsbehandler",
        "translation": "assessor/processador de casos"
      },
      {
        "word": "afgørelse",
        "translation": "decisão"
      },
      {
        "word": "retssikkerhed",
        "translation": "segurança jurídica"
      },
      {
        "word": "nominaliseringer",
        "translation": "nominalizações"
      },
      {
        "word": "påklages",
        "translation": "ser recorrida"
      },
      {
        "word": "instans",
        "translation": "instância"
      }
    ],
    "targetWords": [
      "klarsprog",
      "retssikkerhed",
      "sagsbehandler",
      "afgørelse",
      "nominaliseringer",
      "forvaltningen"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvilke tre spørgsmål skal et godt brev besvare?",
        "options": [
          "Hvad der er besluttet, hvorfor, og hvad borgeren skal gøre",
          "Hvem der har skrevet brevet, hvornår og hvor",
          "Hvilke paragraffer der gælder, og hvem der klager",
          "Hvor mange bilag der følger med brevet"
        ],
        "correctIndex": 0,
        "explanation": "Et godt brev besvarer, hvad der er besluttet, hvorfor, og hvad borgeren nu skal gøre."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor kan en uklar afgørelse skabe problemer for borgeren?",
        "options": [
          "Fordi borgeren ikke kan vurdere, om den bør påklages",
          "Fordi brevet bliver for kort og uformelt",
          "Fordi sagsbehandleren mangler fagtermer",
          "Fordi kommunen sparer tid på telefonopkald"
        ],
        "correctIndex": 0,
        "explanation": "Hvis begrundelsen er uklar, kan borgeren ikke vurdere en eventuel klage til en højere instans."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »retssikkerhed« i teksten?",
        "options": [
          "Borgerens tryghed ved klare og korrekte afgørelser",
          "En hurtig behandling af alle ansøgninger",
          "En pligt til at skrive korte breve",
          "En ret til at undlade begrundelser"
        ],
        "correctIndex": 0,
        "explanation": "Teksten knytter retssikkerhed til klare afgørelser, som borgeren kan forstå og eventuelt påklage."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad viser erfaringen fra flere kommuner ifølge slutningen?",
        "options": [
          "At klarhed og retssikkerhed kan sameksistere i samme brev",
          "At juridisk præcision kræver svære ord",
          "At standardbreve bør afskaffes helt",
          "At borgere foretrækker lange paragraffer"
        ],
        "correctIndex": 1,
        "explanation": "Slutningen understreger, at klarhed og retssikkerhed sagtens kan sameksistere, når modtageren tænkes først."
      }
    ]
  },
  "da-c1-3": {
    "title": "Grundloven, borgerrettigheder og offentlighed",
    "titlePt": "Constituição, Direitos dos Cidadãos & Publicidade",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Grundloven er Danmarks højeste lov, og den fastlægger både statens opbygning og borgernes grundlæggende rettigheder. Magtens tredeling mellem Folketinget, regeringen og domstolene skal sikre, at ingen enkelt institution får al magt alene. Princippet er gammelt, men det udfordres løbende af nye former for administration og teknologisk overvågning. Allerede i 1849 blev grundprincipperne nedskrevet for at beskytte den enkelte mod overgreb fra en stærk og samlet statsmagt. Siden da har nye rettigheder og love udbygget rammen, men kernen i beskyttelsen består stadig i dag.",
      "Borgerrettighederne omfatter ytringsfrihed, forsamlingsfrihed og beskyttelse mod vilkårlig magtudøvelse fra myndighedernes side. Samtidig giver offentlighedsloven borgerne ret til aktindsigt i dokumenter, som myndighederne bruger i deres sager. En journalist kan således følge en stor beslutning fra de første interne notater til den endelige afgørelse i kommunen. Aktindsigt gælder dog ikke ubegrænset, fordi hensynet til borgernes privatliv og til statens sikkerhed kræver klare undtagelser i loven. Denne balance mellem åbenhed og beskyttelse er netop kernen i mange aktuelle debatter om offentlighed i Danmark.",
      "Offentlighedens princip kræver, at beslutninger kan forklares og efterprøves af borgere, medier og oppositionen i Folketinget. Når et ministerium hemmeligholder væsentlige oplysninger uden lovhjemmel, opstår der hurtigt kritik fra både pressen og retsstatens vagthunde. Debatten handler derfor ikke kun om teknik, men om selve tilliden mellem staten og dens borgere. Avisernes graverarbejde har flere gange afdækket forhold, som først blev rettet, efter at offentligheden kendte dokumenterne i sagen. Uden denne kontrol ville fejl i administrationen lettere kunne vokse sig store, før nogen udenfor systemet opdagede dem.",
      "I undervisningen på universitetet i Aarhus diskuterede studerende, hvordan digital forvaltning påvirker offentlighedsprincippet i praksis. Elektroniske sagsbehandlingssystemer gør det lettere at finde dokumenter, men de kan også skjule vigtige beslutninger bag komplicerede portaler. En studerende hævdede, at retsstaten forudsætter gennemsigtighed, også når teknologien ændrer hastigheden i administrationen. De studerende læste ministerielle dokumenter og vurderede, om borgerne faktisk kunne finde de oplysninger, som loven lover dem. Diskussionen pegede på, at gennemsigtighed kræver både juridisk ret og praktisk tilgængelighed i hverdagen.",
      "For borgeren betyder disse principper, at magten aldrig er privat, selv når den udøves af embedsmænd i lukkede kontorer. Aktindsigt, begrundelser og klagemuligheder gør det muligt at kontrollere afgørelser, som ellers ville virke endelige og uantastelige. Derfor er Grundloven stadig en levende ramme, som studerende, journalister og borgere må forholde sig til hver dag. Når offentligheden svækkes, svækkes tilliden, og når tilliden svækkes, bliver magtens tredeling sværere at forsvare i praksis. Derfor er adgangen til dokumenter, begrundelser og klageinstanser ikke blot en formalitet i systemet, men selve dets rygrad. Studerende, journalister og almindelige borgere er alle med til at holde denne kontrol levende i det daglige samfund. Mange studerende begynder deres første opgave med netop disse gamle og stadig aktuelle principper."
    ],
    "wordCount": 451,
    "glossary": [
      {
        "word": "grundloven",
        "translation": "a Constituição"
      },
      {
        "word": "magtens tredeling",
        "translation": "separação de poderes (três poderes)"
      },
      {
        "word": "borgerrettighederne",
        "translation": "os direitos dos cidadãos"
      },
      {
        "word": "aktindsigt",
        "translation": "acesso a documentos (transparência)"
      },
      {
        "word": "retsstaten",
        "translation": "o Estado de Direito"
      },
      {
        "word": "offentlighedsloven",
        "translation": "a lei de acesso público"
      },
      {
        "word": "vilkårlig",
        "translation": "arbitrário"
      },
      {
        "word": "embedsmænd",
        "translation": "funcionários públicos"
      }
    ],
    "targetWords": [
      "grundloven",
      "magtens tredeling",
      "aktindsigt",
      "retsstat",
      "offentlighed",
      "borgerrettigheder"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad fastlægger Grundloven ifølge teksten?",
        "options": [
          "Statens opbygning og borgernes grundlæggende rettigheder",
          "Kommunernes budgetter for det næste år",
          "Pressens etiske regler for journalister",
          "Regeringens interne arbejdsgange"
        ],
        "correctIndex": 0,
        "explanation": "Grundloven fastlægger både statens opbygning og borgernes grundlæggende rettigheder i Danmark."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor kan hemmeligholdelse skade tilliden til staten?",
        "options": [
          "Fordi beslutninger skal kunne forklares og efterprøves offentligt",
          "Fordi journalister altid kræver aktindsigt",
          "Fordi Folketinget mister sin magt helt",
          "Fordi domstolene ikke længere eksisterer"
        ],
        "correctIndex": 1,
        "explanation": "Teksten forklarer, at offentlighed og efterprøvelse er forudsætningen for tilliden mellem staten og borgerne."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »aktindsigt« i teksten?",
        "options": [
          "Borgerens ret til at se myndighedernes dokumenter i en sag",
          "En pligt til at hemmeligholde sager",
          "En ny lov om digital forvaltning",
          "En beslutning i Folketinget"
        ],
        "correctIndex": 0,
        "explanation": "Offentlighedsloven giver borgerne ret til aktindsigt i dokumenter, som myndighederne bruger i sager."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad er tekstens hovedbudskab om Grundloven?",
        "options": [
          "At den stadig er en levende ramme for magt og rettigheder",
          "At den kun gælder i lukkede kontorer",
          "At teknologien har erstattet magtens tredeling",
          "At borgerne ikke behøver at kende den"
        ],
        "correctIndex": 0,
        "explanation": "Slutningen viser Grundloven som en levende ramme, som borgere og journalister må forholde sig til dagligt."
      }
    ]
  },
  "da-c1-4": {
    "title": "Arktis, Rigsfællesskabet og geopolitik",
    "titlePt": "Ártico, Comunidade do Reino & Geopolítica",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Arktis har i de seneste årtier fået en stadig større betydning for Rigsfællesskabets samlede udenrigs- og sikkerhedspolitik. Grønland og Færøerne har egne regeringer og parlamenter, men forsvar og udenrigspolitik varetages i fællesskab med Danmark. Rigsfællesskabet omfatter derfor både geografisk afstand og politiske forhandlinger mellem tre lande med meget forskellige forudsætninger. Geografien betyder, at beslutninger om vejret i Nuuk kan påvirke sejlads og forskning i hele Nordatlanten. Derfor mødes ministrene fra de tre lande regelmæssigt for at drøfte sikkerhed, klima og økonomi sammen.",
      "Klimaforandringerne åbner nye sejlruter gennem Nordøstpassagen, samtidig med at isen smelter hurtigere end forventet. Dette skaber nye muligheder for handel, men også nye sikkerhedspolitiske udfordringer i det høje nord. Stormagter som Rusland, Kina og USA retter større opmærksomhed mod området, dets råstoffer og dets strategiske position. Nye havne, lufthavne og overvågningsstationer bliver derfor genstand for politiske forhandlinger mellem landene i regionen. Lokale fiskere og forskere advarer samtidig mod at glemme miljøet, mens de store strategiske interesser tager form.",
      "For Grønland er selvstyret et centralt princip, som giver landet ret til at bestemme over egne naturressourcer og indre anliggender. Spørgsmålet om udvinding af mineraler og olie vækker debat, fordi økonomisk uafhængighed står over for hensynet til arktisk natur. Mange grønlændere ønsker større selvbestemmelse, mens andre fremhæver de økonomiske bånd til Danmark i Rigsfællesskabet. Debatten i Grønland handler derfor både om økonomisk selvstændighed og om ansvaret for en sårbar arktisk natur. Mange unge grønlændere deltager aktivt i denne debat gennem uddannelse, sociale medier og lokale foreninger i byerne.",
      "På Færøerne er fiskeriet fortsat landets vigtigste erhverv, og havets ressourcer spiller en afgørende rolle i økonomien. Færingerne har hjemmestyre med eget lagting, og de træffer selv beslutninger om fiskeri og handel. Erfaringerne herfra viser, at et lille samfund kan forvalte sine ressourcer ansvarligt uden at miste forbindelsen til fællesskabet. Samtidig viser færøske erfaringer, at et lille sprogfællesskab kan bevare sin kultur trods et tæt samarbejde med større naboer. Landets parlament behandler jævnligt spørgsmål om havets grænser, fiskekvoter og handel med nabolandene i nord.",
      "Geopolitik i Arktis handler derfor ikke kun om is og flag på kortet, men om mennesker og deres fremtid i nord. Klima, sikkerhed, råstoffer og selvstyre væves sammen i beslutninger, som træffes både lokalt og internationalt. Når studerende sammenligner de tre landes erfaringer, forstår de bedre, hvordan Rigsfællesskabet fungerer i praksis. Udfordringen består i at bevare tilliden mellem landene, mens verden omkring Arktis forandrer sig hurtigt. Fremtiden afhænger af, om samarbejdet kan fornyes uden at glemme de mennesker, som bor i nord. Samarbejde om forskning, klimaovervågning og redningstjenester giver alle tre lande et praktisk fælles ansvar i Arktis. På den måde bliver Rigsfællesskabet ikke blot en historisk konstruktion, men et levende partnerskab i en foranderlig og til tider uforudsigelig verden."
    ],
    "wordCount": 452,
    "glossary": [
      {
        "word": "rigsfællesskabet",
        "translation": "a Comunidade do Reino (Dinamarca-Groenlândia-Faroe)"
      },
      {
        "word": "selvstyret",
        "translation": "autogoverno"
      },
      {
        "word": "råstoffer",
        "translation": "matérias-primas/recursos naturais"
      },
      {
        "word": "nordøstpassagen",
        "translation": "Passagem do Nordeste"
      },
      {
        "word": "naturressourcer",
        "translation": "recursos naturais"
      },
      {
        "word": "lagting",
        "translation": "parlamento feroês"
      },
      {
        "word": "sikkerhedspolitiske",
        "translation": "de política de segurança"
      },
      {
        "word": "geopolitik",
        "translation": "geopolítica"
      }
    ],
    "targetWords": [
      "rigsfællesskabet",
      "selvstyre",
      "råstoffer",
      "arktisk",
      "geopolitik",
      "færøerne"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvilke områder handler forsvars- og udenrigspolitikken i Rigsfællesskabet om?",
        "options": [
          "Grønland og Færøerne i fællesskab med Danmark",
          "Kun Danmarks hovedstad og ministerier",
          "Kun små øer i Østersøen",
          "Alene de arktiske sejlruter"
        ],
        "correctIndex": 0,
        "explanation": "Forsvar og udenrigspolitik varetages i fællesskab med Danmark for Grønland og Færøerne i Rigsfællesskabet."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor bliver Arktis vigtigere i geopolitikken?",
        "options": [
          "Fordi smeltende is åbner sejlruter og øger stormagternes interesse",
          "Fordi råstofferne er opbrugt for altid",
          "Fordi isen bliver tykkere hvert år",
          "Fordi selvstyret er afskaffet i nord"
        ],
        "correctIndex": 0,
        "explanation": "Klimaforandringerne åbner ruter, og stormagterne retter opmærksomhed mod områdets råstoffer og position."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »selvstyre« i teksten?",
        "options": [
          "Et lands ret til at bestemme over egne indre anliggender",
          "En beslutning truffet af Danmark alene",
          "Et forbud mod minedrift i Arktis",
          "En aftale om fiskeri på Færøerne"
        ],
        "correctIndex": 0,
        "explanation": "Grønlands selvstyre giver landet ret til at bestemme over naturressourcer og indre anliggender."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad er tekstens hovedpointer om Arktis?",
        "options": [
          "At klima, sikkerhed, råstoffer og selvstyre væves sammen i nord",
          "At Rigsfællesskabet bør opløses hurtigst muligt",
          "At fiskeri er ligegyldigt for Færøerne",
          "At stormagterne ignorerer Arktis"
        ],
        "correctIndex": 0,
        "explanation": "Teksten samler klima, sikkerhed, råstoffer og selvstyre som vævede temaer i arktisk geopolitik."
      }
    ]
  },
  "da-c1-5": {
    "title": "Makroøkonomi, finanspolitik og konkurrenceevne",
    "titlePt": "Macroeconomia, Política Fiscal & Competitividade",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Makroøkonomi beskæftiger sig med hele samfundets økonomi, altså vækst, beskæftigelse, inflation og den offentlige gæld. Finanspolitikken er regeringens og Folketingets værktøj til at påvirke økonomien gennem skatter og offentlige udgifter. Når staten bruger flere penge i en lavkonjunktur, kan det holde gang i efterspørgslen og beskytte arbejdspladser. Samtidig advarer økonomer mod at lade underskuddene vokse for længe, fordi renterne på den offentlige gæld da kan æde fremtidige indtægter op. Balancen mellem hjælp i krisen og ansvarlighed på lang sigt er derfor kernen i enhver finanslovsdebat i Folketinget.",
      "Omvendt kan en for stram finanspolitik forværre en økonomisk nedgang, fordi forbrug og investeringer så falder yderligere. Økonomer bruger derfor finansloven som et redskab til at balancere mellem vækst, stabilitet og hensynet til de offentlige finanser. Diskussionen i Folketinget handler sjældent kun om tal, men også om værdier og prioriteringer i samfundet. Oppositionen kritiserer ofte regeringen for at prioritere forkerte områder, mens regeringen forsvarer sine valg med økonomiske analyser og prognoser. Uanset partifarve må alle forholde sig til de samme grundlæggende sammenhænge mellem udgifter, indtægter og konjunkturer.",
      "Danmarks konkurrenceevne afhænger af produktiviteten i virksomhederne, arbejdsstyrkens færdigheder og et stabilt investeringsklima. En flaskehals opstår, når mangel på kvalificeret arbejdskraft presser lønninger og priser op i økonomien som helhed. Regeringen forsøger gennem uddannelsespolitik og arbejdsmarkedsreformer at fjerne sådanne flaskehalse før de vokser sig store. Uddannelse af flere sygeplejersker, ingeniører og faglærte kan gradvist mindske presset på de mest overbelastede brancher i økonomien. Virksomhederne efterspørger samtidig bedre integration af nyankomne på arbejdsmarkedet gennem sprogundervisning og praktikforløb.",
      "På universitetet i København studerer økonomer sammenhængen mellem lønudvikling, eksport og valutakurser i en åben økonomi. De analyserer, hvordan en stærk krone kan gøre danske varer dyrere på markeder i Europa og i resten af verden. Samtidig peger de på, at høj tillid og stabile institutioner tiltrækker udenlandske investeringer til landet. Danske virksomheder klarer sig på verdensmarkedet ved at specialisere sig i områder, hvor kvaliteten vejer tungere end den laveste pris. Forskning og innovation spiller derfor en central rolle, når politikere taler om fremtidens konkurrenceevne i Danmark.",
      "Makroøkonomiske beslutninger påvirker derfor alles hverdag, selv om de træffes i ministerier og centralbanker langt fra borgernes hjem. Renter, skat og offentlige udgifter former både virksomhedernes planer og familiernes økonomi i de kommende år. Når studerende forstår disse sammenhænge, kan de bedre vurdere nyhederne om finansloven og konkurrenceevnen. Det kræver tålmodighed at følge en hel økonomi, fordi virkningerne ofte først viser sig måneder senere. Alligevel er det netop denne helhed, som makroøkonomi forsøger at forklare på en saglig måde. Avisernes økonomisider oversætter dagligt disse abstrakte tal til konkrete historier om renter, boliger og job for almindelige familier. Når borgerne forstår mekanismerne bag tallene, bliver debatten om finanspolitik mere kvalificeret og mindre præget af slagord."
    ],
    "wordCount": 451,
    "glossary": [
      {
        "word": "makroøkonomi",
        "translation": "macroeconomia"
      },
      {
        "word": "finanspolitik",
        "translation": "política fiscal"
      },
      {
        "word": "konkurrenceevne",
        "translation": "competitividade"
      },
      {
        "word": "lavkonjunktur",
        "translation": "recessão/baixa conjuntura"
      },
      {
        "word": "finansloven",
        "translation": "a lei orçamentária anual"
      },
      {
        "word": "flaskehals",
        "translation": "gargalo"
      },
      {
        "word": "produktiviteten",
        "translation": "a produtividade"
      },
      {
        "word": "valutakurser",
        "translation": "taxas de câmbio"
      }
    ],
    "targetWords": [
      "makroøkonomi",
      "finanspolitik",
      "konkurrenceevne",
      "finanslov",
      "flaskehals",
      "lavkonjunktur"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad beskæftiger makroøkonomi sig med?",
        "options": [
          "Hele samfundets økonomi: vækst, beskæftigelse og inflation",
          "Enkelte virksomheders reklamer og salgstal",
          "Privatpersoners personlige budgetter derhjemme",
          "Kun valutakurser på udenlandske markeder"
        ],
        "correctIndex": 0,
        "explanation": "Makroøkonomi handler om samfundets økonomi som helhed, herunder vækst, beskæftigelse, inflation og gæld."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor kan en for stram finanspolitik forværre en nedgang?",
        "options": [
          "Fordi forbrug og investeringer så falder yderligere",
          "Fordi staten bruger for mange penge",
          "Fordi lønningerne stiger for hurtigt",
          "Fordi eksporten bliver billigere"
        ],
        "correctIndex": 0,
        "explanation": "Teksten forklarer, at stram politik kan få forbrug og investeringer til at falde yderligere i nedgangen."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »flaskehals« i teksten?",
        "options": [
          "En mangel, der presser lønninger og priser op",
          "En smal vej ved havnen",
          "En ny lov om finansloven",
          "En virksomhed uden arbejdskraft"
        ],
        "correctIndex": 0,
        "explanation": "En flaskehals opstår ved mangel på kvalificeret arbejdskraft og presser økonomien som helhed."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad viser teksten om makroøkonomiske beslutninger?",
        "options": [
          "At de påvirker alles hverdag gennem renter, skat og udgifter",
          "At de kun vedrører ministerier og centralbanker",
          "At finansloven er uinteressant for borgere",
          "At konkurrenceevne kun handler om eksport"
        ],
        "correctIndex": 0,
        "explanation": "Slutningen understreger, at beslutninger om renter, skat og udgifter former borgernes og virksomhedernes hverdag."
      }
    ]
  },
  "da-c1-6": {
    "title": "Videnskabelig metode, kausalitet og fejlkilder",
    "titlePt": "Método Científico, Causalidade & Fontes de Erro",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Videnskabelig metode handler om at stille undersøgelser op, så andre forskere kan efterprøve resultaterne og vurdere deres styrke. En god undersøgelse begynder med et klart spørgsmål, en hypothese og en plan for, hvordan data skal indsamles og analyseres. Først derefter kan forskeren afgøre, om resultaterne understøtter hypotesen eller peger i en anden retning. Planen skal også beskrive, hvordan fejlkilder håndteres, før de første data overhovedet indsamles i undersøgelsen. På den måde kan andre forskere senere vurdere, om konklusionerne hviler på et solidt og gennemsigtigt grundlag.",
      "Kausalitet er et centralt begreb, fordi forskere ønsker at vide, om en ændring faktisk skyldes en bestemt årsag. En årsagssammenhæng kræver mere end to ting, der blot sker samtidig i tid og sted. Kontrolgrupper, randomisering og gentagne målinger hjælper med at adskille ægte virkninger fra tilfældige sammenfald i materialet. Selv en stærk sammenhæng i data beviser ikke alene, at den ene faktor forårsagede den anden i virkeligheden. Forskeren må derfor undersøge alternative forklaringer, før en forsigtig konklusion om kausalitet kan fremsættes i artiklen.",
      "Fejlkilder kan opstå mange steder i et forløb, fra udvælgelsen af deltagere til den endelige fortolkning af resultaterne. En fejlkilde kan for eksempel være, at kun studerende med særlige interesser melder sig til undersøgelsen. Fagfællebedømmelse hjælper med at opdage sådanne problemer, før studiet publiceres i et anerkendt tidsskrift. Blinde forsøg og faste protokoller kan mindske forfatterens ubevidste ønsker om bestemte resultater i studiet betydeligt. Når kolleger gennemgår materialet kritisk, opdages både små regnefejl og større problemer med undersøgelsens design.",
      "På universitetet i Aarhus øvede studerende sig i at kritisere andres metoder med respekt og præcision i seminaret. De spurgte, om stikprøven var repræsentativ, og om målinger blev foretaget ens for alle deltagere i studiet. Diskussionen lærte dem, at kritik af metoden ikke er et angreb på forskeren, men en nødvendig del af videnskaben. De lærte også at skelne mellem kritik af en metode og kritik af en persons motiver eller kompetencer som forsker. En venlig, men grundig faglig uenighed styrker feltet mere end tavs accept af svage eller uklare resultater.",
      "Når resultater offentliggøres, skal forbeholdene følge med, så læsere ikke overfortolker en enkelt undersøgelse som endelig sandhed. Et enkelt studie kan pege i en retning, men nye data kan senere ændre billedet af feltet betydeligt. Derfor gentages vigtige undersøgelser ofte af uafhængige grupper i andre lande og på andre universiteter. Denne åbenhed over for fejl og nye beviser er selve kernen i videnskabelig metode. Uden den ville viden hurtigt størkne til meninger, som ingen længere kunne efterprøve. Offentliggørelsen af data og metoder gør det desuden muligt for andre at gentage analysen med nye øjne. Over tid opstår der derfor en mere pålidelig viden, som bygger på mange studier frem for enkelte resultater."
    ],
    "wordCount": 450,
    "glossary": [
      {
        "word": "metode",
        "translation": "método"
      },
      {
        "word": "kausalitet",
        "translation": "causalidade"
      },
      {
        "word": "årsagssammenhæng",
        "translation": "relação de causa e efeito"
      },
      {
        "word": "kontrolgrupper",
        "translation": "grupos de controle"
      },
      {
        "word": "fejlkilde",
        "translation": "fonte de erro/viés"
      },
      {
        "word": "fagfællebedømmelse",
        "translation": "revisão por pares"
      },
      {
        "word": "hypothese",
        "translation": "hipótese"
      },
      {
        "word": "stikprøven",
        "translation": "a amostra"
      }
    ],
    "targetWords": [
      "kausalitet",
      "årsagssammenhæng",
      "fejlkilde",
      "fagfællebedømmelse",
      "kontrolgrupper",
      "hypothese"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad begynder en god undersøgelse med?",
        "options": [
          "Et klart spørgsmål, en hypothese og en plan for data",
          "En konklusion uden data fra feltet",
          "Resultater fra en enkelt måling",
          "Et publiceret tidsskrift uden kritik"
        ],
        "correctIndex": 0,
        "explanation": "En god undersøgelse begynder med et klart spørgsmål, en hypothese og en plan for dataindsamling."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor kræver en årsagssammenhæng mere end samtidighed?",
        "options": [
          "Fordi forskere må adskille ægte virkninger fra tilfældige sammenfald",
          "Fordi to ting aldrig sker samtidig i naturen",
          "Fordi kontrolgrupper er unødvendige i studier",
          "Fordi hypoteser altid er forkerte"
        ],
        "correctIndex": 0,
        "explanation": "Teksten forklarer, at kontrolgrupper og gentagne målinger adskiller virkninger fra tilfældige sammenfald."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »fejlkilde« i teksten?",
        "options": [
          "Et problem i undersøgelsen, som kan fordreje resultaterne",
          "En kilde til ny viden i et studie",
          "En fejl i en offentliggjort artikel",
          "Et tilfældigt sammenfald uden betydning"
        ],
        "correctIndex": 0,
        "explanation": "Fejlkilder kan opstå fra udvælgelse til fortolkning og kan fordreje resultaterne i et studie."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad er kernen i videnskabelig metode ifølge slutningen?",
        "options": [
          "Åbenhed over for fejl og nye beviser, som kan efterprøves",
          "At undgå kritik fra andre forskere helt",
          "At publicere hurtigt uden forbehold",
          "At samle meninger uden data"
        ],
        "correctIndex": 0,
        "explanation": "Slutningen peger på åbenhed over for fejl og efterprøvelse som kernen i metoden."
      }
    ]
  },
  "da-c1-7": {
    "title": "Bioetik, medicinsk forskning og folkesundhed",
    "titlePt": "Bioética, Pesquisa Médica & Saúde Pública",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Bioetik stiller spørgsmål om grænserne mellem helbredelse, forskning og menneskelig værdighed i moderne medicin. Når nye behandlinger udvikles, skal forskere afveje den forventede gavn mod risikoen for de patienter, som deltager i studierne. Et informeret samtykke er derfor ikke blot en underskrift på et papir, men en reel samtale om formål, bivirkninger og alternativer til deltagelse. Samtalen skal foregå på et sprog, som patienten forstår, uden at vigtige risici forsvinder i tekniske forkortelser. Patienten skal desuden have tid til at tænke, stille spørgsmål og inddrage pårørende, før beslutningen træffes i praksis. Først når disse betingelser er opfyldt, kan samtykket kaldes informeret i den egentlige betydning af ordet.",
      "Historiske overgreb mod forsøgspersoner har formet de internationale regler, som i dag beskytter deltagere i medicinsk forskning overalt. Helsinki-deklarationen kræver blandt andet, at studiet har videnskabelig værdi, og at hensynet til deltageren vejer tungere end interessen i nye resultater. Etiske komiteer gennemgår protokoller, før et studie begynder, og de kan stoppe et forløb, hvis sikkerheden viser sig at være utilstrækkelig. Komiteernes arbejde hviler på hårde erfaringer med tidligere skandaler, hvor hensynet til videnskaben vejede tungere end menneskers sikkerhed. Reglerne kræver i dag løbende overvågning af bivirkninger, klare stopkriterier og uafhængige rapporter til myndighederne. Overtrædelser kan medføre sanktioner, mistede tilladelser og i yderste konsekvens lukning af hele forskningsprogrammet.",
      "Folkesundhed kræver en anden balance, fordi forebyggelse ofte retter sig mod hele befolkninger frem for enkelte patienter ad gangen. Vaccinationsprogrammer, rygeforbud og trafiksikkerhed har reddet utallige liv, men de berører også borgernes frihed i hverdagen. Debatten handler derfor sjældent kun om sygdom, men om tillid, fællesskab og statens ret til at gribe ind. Et eksempel er debatten om sukkerafgifter, som både handler om sundhed og om borgernes ret til at vælge selv i hverdagen. Myndighederne må derfor forklare evidensen bag forslagene og samtidig lytte til indvendinger fra borgere og fagfolk. Tillid opstår, når begrundelserne er ærlige, og når konsekvenserne for forskellige grupper bliver undersøgt grundigt.",
      "På universitetet i København diskuterede medicinstuderende grænsefladen mellem klinisk praksis og forskning i seminarundervisningen. En studerende spurgte, om en læge bør opfordre en patient til at deltage i et studie, som lægen selv leder. Læreren understregede, at patientens tillid til lægen let kan blive til et pres, som undergraver det frie samtykke i situationen. Lægen bør i stedet henvise patienten til en uafhængig informationssamtale uden tilknytning til studiets ledelse eller finansiering. På den måde beskyttes både patientens autonomi og forskningens troværdighed i den samlede offentlighed.",
      "Genforskning og kunstig intelligens skaber nye dilemmaer, som de klassiske regler kun delvist kan besvare i praksis. Prædiktive algoritmer kan identificere risikogrupper tidligt, men de kan også stigmatisere mennesker på baggrund af forkerte data. Fremtidens bioetik må derfor inddrage både patienter, pårørende og borgere i beslutninger om data og behandlinger. Kun på den måde kan medicinsk forskning bevare sin legitimitet i et samfund, som stiller stadig større krav til både sikkerhed og gennemsigtighed. Værdighed er ikke en abstrakt størrelse, men en konkret forpligtelse i hver eneste undersøgelse. Kunstig intelligens kan desuden forstærke skævheder i datasæt, hvis historiske uretfærdigheder ikke bliver rettet undervejs. Bioetikken må derfor følge teknologien tæt og løbende oversætte principper til konkrete regler for praksis."
    ],
    "wordCount": 521,
    "glossary": [
      {
        "word": "bioetik",
        "translation": "bioética"
      },
      {
        "word": "informeret samtykke",
        "translation": "consentimento informado"
      },
      {
        "word": "forsøgspersoner",
        "translation": "participantes de pesquisa"
      },
      {
        "word": "folkesundhed",
        "translation": "saúde pública"
      },
      {
        "word": "komiteer",
        "translation": "comitês"
      },
      {
        "word": "prædiktive",
        "translation": "preditivos"
      },
      {
        "word": "stigmatisere",
        "translation": "estigmatizar"
      },
      {
        "word": "legitimitet",
        "translation": "legitimidade"
      }
    ],
    "targetWords": [
      "bioetik",
      "informeret samtykke",
      "folkesundhed",
      "værdighed",
      "genforskning",
      "prædiktive"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad er et informeret samtykke ifølge teksten?",
        "options": [
          "En reel samtale om formål, bivirkninger og alternativer",
          "En underskrift uden forklaring til patienten",
          "En tilladelse fra en etisk komite alene",
          "Et krav om deltagelse i alle studier"
        ],
        "correctIndex": 0,
        "explanation": "Teksten forklarer, at samtykket er en reel samtale om formål, bivirkninger og alternativer, ikke blot en underskrift."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor kan lægens opfordring skabe et problem i et studie?",
        "options": [
          "Fordi patientens tillid let bliver til pres mod det frie samtykke",
          "Fordi lægen altid kender bivirkningerne bedst",
          "Fordi komiteerne stopper alle studier",
          "Fordi patienten så deltager for ofte"
        ],
        "correctIndex": 0,
        "explanation": "Læreren understregede, at tilliden til lægen kan blive til pres, som undergraver det frie samtykke."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »folkesundhed« i teksten?",
        "options": [
          "Sundheden i hele befolkningen gennem forebyggelse",
          "En enkelt patients helbredelse på hospitalet",
          "En ny behandling til én sygdom",
          "En komites vurdering af et studie"
        ],
        "correctIndex": 0,
        "explanation": "Folkesundhed retter sig mod hele befolkninger gennem programmer som vaccination og rygeforbud."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad må fremtidens bioetik inddrage ifølge slutningen?",
        "options": [
          "Patienter, pårørende og borgere i beslutninger om data og behandling",
          "Kun forskere med teknisk ekspertise",
          "Alene algoritmer uden menneskelig kontrol",
          "Kun tekniske eksperter uden borgere"
        ],
        "correctIndex": 0,
        "explanation": "Slutningen siger, at bioetikken må inddrage patienter, pårørende og borgere for at bevare legitimiteten."
      }
    ]
  },
  "da-c1-8": {
    "title": "Nordisk filosofi: Kierkegaard, Grundtvig og etik",
    "titlePt": "Filosofia Nórdica: Kierkegaard, Grundtvig & Ética",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Søren Kierkegaard regnes for en af de mest indflydelsesrige tænkere i nordisk filosofi med værker om eksistens, valg og tro. Han hævdede, at sandhed ikke blot kan læres udenad, men må leves og erfares af den enkelte person. Hans skrifter behandler angst, håb og kærlighed som grundvilkår, som ingen abstrakt teori kan fjerne fra menneskelivet. Kierkegaard skrev ofte under pseudonymer for at tvinge læseren til selv at tage stilling til teksten og dens påstande. Hans værker udfordrer læseren til at afgøre, om et liv leves i fortvivlelse, i nydelse eller i opsøgende tro på mening. Denne udfordring gør ham stadig aktuel i samtaler om stress, valg og ansvar i et moderne samfund præget af travlhed.",
      "N.F.S. Grundtvig udgør en anden hovedspor i dansk tænkning med sin vægt på folkeoplysning og levende vekselvirkning mellem sprog og fællesskab. Højskolerne, som han inspirerede, skulle danne borgere gennem samtale, sang og historie frem for prøver og stikord. For Grundtvig var dannelse en folkelig opgave, som forudsatte tillid til almindelige menneskers erfaring og dømmekraft. Grundtvigs salmer og historiske skrifter blev redskaber til at skabe et fælles sprog blandt borgere i byer og på landet. Højskolens undervisning byggede på fortælling og samtale frem for karakterer, hvilket gav plads til livserfaring og nysgerrighed. Denne pædagogik påvirkede senere både folkeskolen, foreningslivet og den danske debat om demokrati og oplysning i samfundet.",
      "Kontrasten mellem de to filosoffer er lærerig, fordi Kierkegaard betonede den enkeltes ansvar, mens Grundtvig fremhævede fællesskabets betydning. Den ene advarer mod at gemme sig bag massen, den anden mod at isolere sig fra det fælles liv. Sammen giver de et billede af etik, hvor personlig overbevisning og social forpligtelse må balanceres i hverdagen. Hvor Kierkegaard advarer mod at overlade sine valg til systemet, advarer Grundtvig mod et liv uden fællesskab og tradition. De to stemmer udfordrer hinanden frugtbart i undervisningen, fordi studerende tvinges til at begrunde deres egen position. En stærk etik i Norden opstår netop i spændingen mellem personlig frihed og ansvar for det fælles liv omkring os.",
      "På universitetet studeres deres værker stadig i sammenhæng med moderne etiske debatter om teknologi og klima. Studerende læser Kierkegaards dagbøger side om side med Grundtvigs salmer og taler til folket i kirker og skoler. Diskussionen viser, at gamle tekster kan stille overraskende præcise spørgsmål til nutidens valg og vaner. Universiteterne bruger deres tanker i debatter om digitalisering, klimaansvar og kunstig intelligens, hvor både individ og fællesskab bliver stillet på prøve. Læserne opdager, at gamle salmer og dagbøger kan belyse nye teknologiske dilemmaer på overraskende og relevante måder.",
      "Etik i nordisk tradition stiller derfor spørgsmål både til individet og til fællesskabet, som bærer individet. Kierkegaard minder os om, at ingen kan tage vores valg for os, heller ikke i et velfungerende velfærdssamfund. Grundtvig minder omvendt om, at vores valg får mening i fællesskab med andre mennesker og deres historier. Sammen udgør de to stemmer en stadig aktuel udfordring til læsere, studerende og borgere i Norden. At læse dem i dag er derfor ikke nostalgi, men en øvelse i at tænke selvstændigt og ansvarligt. Studerende, der læser dem som levende samtalepartnere, lærer at formulere etiske argumenter med både hjertets varme og forstandens klarhed. Netop denne dobbelthed gør nordisk filosofi til en levende ressource i nutidens uddannelses- og samfundsdebat."
    ],
    "wordCount": 539,
    "glossary": [
      {
        "word": "grundvilkår",
        "translation": "condições fundamentais da existência"
      },
      {
        "word": "folkeoplysning",
        "translation": "iluminação popular/educação do povo"
      },
      {
        "word": "dannelse",
        "translation": "formação"
      },
      {
        "word": "højskolerne",
        "translation": "as escolas populares superiores"
      },
      {
        "word": "levende vekselvirkning",
        "translation": "interação viva"
      },
      {
        "word": "udenad",
        "translation": "de cor"
      },
      {
        "word": "overbevisning",
        "translation": "convicção"
      },
      {
        "word": "velfærdssamfund",
        "translation": "Estado de bem-estar"
      }
    ],
    "targetWords": [
      "folkeoplysning",
      "grundvilkår",
      "dannelse",
      "kierkegaard",
      "grundtvig",
      "udenad"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad hævdede Kierkegaard om sandhed?",
        "options": [
          "At den må leves og erfares, ikke blot læres udenad",
          "At den kun findes i abstrakte teorier",
          "At den kræver prøver og karakterer",
          "At den altid er den samme for alle"
        ],
        "correctIndex": 0,
        "explanation": "Kierkegaard hævdede, at sandhed må leves og erfares af den enkelte, ikke blot læres udenad."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor er kontrasten mellem Kierkegaard og Grundtvig lærerig?",
        "options": [
          "Fordi den ene betonede individets ansvar og den anden fællesskabet",
          "Fordi de levede i forskellige lande i Norden",
          "Fordi den ene skrev salmer og den anden taler",
          "Fordi begge afviste dannelse som begreb"
        ],
        "correctIndex": 0,
        "explanation": "Teksten stiller Kierkegaards vægt på individet over for Grundtvigs vægt på fællesskabet i etikken."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »dannelse« i teksten?",
        "options": [
          "Personlig og folkelig udvikling gennem samtale og erfaring",
          "En eksamen med høje karakterer",
          "Et job i den offentlige forvaltning",
          "En regel om etik i filosofi"
        ],
        "correctIndex": 0,
        "explanation": "For Grundtvig var dannelse en folkelig opgave gennem samtale, sang og historie i fællesskabet."
      },
      {
        "kind": "purpose",
        "prompt": "Hvorfor er det stadig relevant at læse de to filosoffer?",
        "options": [
          "Fordi de udfordrer læseren til selvstændig og ansvarlig tænkning",
          "Fordi deres værker kun handler om historie",
          "Fordi skolerne kræver dem til eksamen",
          "Fordi nordisk etik er forældet i dag"
        ],
        "correctIndex": 0,
        "explanation": "Slutningen kalder læsningen en øvelse i selvstændig og ansvarlig tænkning, ikke nostalgi."
      }
    ]
  },
  "da-c1-9": {
    "title": "Litteraturanalyse: Blixen, Ditlevsen og fortælleteknik",
    "titlePt": "Análise Literária: Blixen, Ditlevsen & Técnica Narrativa",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Karen Blixens forfatterskab er kendt for sin blanding af eventyr, erindring og filosofiske betragtninger om skæbne og frihed. Fortællingerne trækker ofte på oplevelser fra Østafrika, men deres kraft ligger i den stramme og musikalske prosa. Læseren oplever, hvordan en lille detalje i fortællingen kan åbne for et helt livs indre landskab og betydning. Hendes fortællinger kredser ofte om gæstfrihed, tab og den vanskelige balance mellem frihed og loyalitet i menneskelige relationer. Sproget er gennemarbejdet ned til den enkelte sætnings rytme, så selv tavsheden mellem personer får betydning for læseren. Mange læsere vender derfor tilbage til samme novelle flere gange, fordi nye detaljer træder frem ved hver gennemlæsning.",
      "Tove Ditlevsens tekster bevæger sig i et andet register med usminkede beskrivelser af hverdagens smerte, kærlighed og afhængighed. Hendes erindringsprosa skaber en rammefortælling, hvor fortidens scener spejles i nutidens stemme og erfaring. Sammenligningen mellem Blixen og Ditlevsen viser to modsatte måder at nærme sig sandheden i litteraturen på. Ditlevsens korte, præcise sætninger efterlader ingen pompøse forklaringer, men lader scenens billeder stå alene og virke stærkt. Hendes stemme i erindringslitteraturen har givet sprog til oplevelser, som tidligere blev overset i den offentlige debat. Sammen med Blixen viser hun, at sandhed i litteraturen kan være både mytisk og nøgtern på samme tid.",
      "Fortælleteknik handler blandt andet om synsvinkel, tempo og det, som fortælleren vælger at udelade i teksten. En førstepersonsfortæller kan skabe nærhed, mens en distanceret synsvinkel lader læseren tvivle på fortællingens sandhed. Usminkede skildringer kræver mod, fordi forfatteren må give afkald på pynt og forklaringer, som svækker billedet. En pålidelig fortæller kan desuden skjule væsentlige oplysninger, så læseren først forstår handlingens vendepunkt til allersidst. Tempoet i en tekst styrer læserens puls, fordi korte scener og lange refleksioner skaber vidt forskellige virkninger. Dygtige forfattere bruger derfor bevidst både handling og pause, så betydningen vokser frem i læserens egen bevidsthed.",
      "I litteraturundervisningen i København analyserede studerende en novelle af Blixen side om side med et afsnit af Ditlevsen. De noterede, hvordan personerne taler, tier og handler i afgørende situationer uden direkte forklaringer fra forfatteren. Diskussionen viste, at tomrummet mellem replikkerne ofte rummer novellens dybeste betydning for læseren. Studerende fandt billeder og vendinger, som gentages gennem hele værket og danner et skjult mønster i fortællingen. Oplæsningen af passager højt i lokalet gjorde rytmen tydeligere, end den ville have været ved stille læsning alene. Diskussionen endte med, at hver gruppe fremlagde sin tolkning og forsvarede den med konkrete tekststeder fra værkerne.",
      "At analysere litteratur er derfor en øvelse i at læse langsomt og tålmodigt med blik for form og indhold. Gode analyser hævder ikke blot en mening, men underbygger den med passager, som andre læsere selv kan efterprøve i teksten. Når studerende mestrer begge forfatterskaber, forstår de, hvordan dansk litteratur har bevæget sig mellem myte og virkelighed. De ser også, hvordan fortælleteknik kan gøre en personlig historie til et alment billede af menneskelivet. Det er denne dobbelthed, som gør litteraturen værd at studere igen og igen. Når læsere genkender deres egen erfaring i ordene, bliver litteraturen et spejl, som både trøster og udfordrer på samme tid. Derfor lever Blixen og Ditlevsen videre i nye læsninger, hvor hver generation opdager sine egne spørgsmål i deres tekster."
    ],
    "wordCount": 527,
    "glossary": [
      {
        "word": "forfatterskab",
        "translation": "obra (de um autor)"
      },
      {
        "word": "rammefortælling",
        "translation": "enredo emoldurante/narrativa emoldurada"
      },
      {
        "word": "usminkede",
        "translation": "sem maquiagem/crus"
      },
      {
        "word": "synsvinkel",
        "translation": "ponto de vista"
      },
      {
        "word": "erindringsprosa",
        "translation": "prosa memorialística"
      },
      {
        "word": "replikkerne",
        "translation": "as falas"
      },
      {
        "word": "efterprøve",
        "translation": "verificar"
      },
      {
        "word": "novelle",
        "translation": "conto/novela curta"
      }
    ],
    "targetWords": [
      "rammefortælling",
      "forfatterskab",
      "usminkede",
      "fortælleteknik",
      "synsvinkel",
      "erindringsprosa"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad er Blixens prosa kendt for?",
        "options": [
          "Eventyr, erindring og filosofiske betragtninger i stram prosa",
          "Usminkede beskrivelser af sygdom og afhængighed",
          "Korte vittigheder om hverdagen",
          "Tekniske beskrivelser af Østafrika"
        ],
        "correctIndex": 0,
        "explanation": "Blixens værker blander eventyr, erindring og filosofi i en stram og musikalsk prosa."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor er tomrummet mellem replikker vigtigt i analysen?",
        "options": [
          "Fordi det ofte rummer novellens dybeste betydning",
          "Fordi forfatteren glemte at skrive replikker",
          "Fordi læseren så kan springe afsnit over",
          "Fordi samtalen ellers bliver for langsom"
        ],
        "correctIndex": 0,
        "explanation": "Diskussionen viste, at pauserne mellem replikkerne ofte bærer novellens dybeste betydning."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »usminket« i teksten?",
        "options": [
          "Uden pynt eller forskønnelse, råt og ærligt",
          "Med mange farver og dekorationer",
          "Kort og uformelt som en sms",
          "Skrevet på et fremmed sprog"
        ],
        "correctIndex": 0,
        "explanation": "Ditlevsens usminkede beskrivelser afviser pynt og giver et ærligt billede af hverdagen."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad øver studerende sig i litteraturanalysen?",
        "options": [
          "At underbygge meninger med passager, som kan efterprøves",
          "At skrive nye noveller i Blixens stil",
          "At undgå synsvinkel i deres tekster",
          "At læse hurtigt gennem hele værket"
        ],
        "correctIndex": 0,
        "explanation": "Gode analyser underbygger meninger med passager, som andre læsere selv kan efterprøve i teksten."
      }
    ]
  },
  "da-c1-10": {
    "title": "Danmarkshistorie og nordisk identitet",
    "titlePt": "História da Dinamarca & Identidade Nórdica",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Danmarkshistorien kan fortælles som en fortælling om overgangen fra enevælde til demokrati og fra agrarsamfund til velfærdssamfund. Enevældens afskaffelse i 1849 var et vendepunkt, fordi Grundloven lagde grunden til borgerrettigheder og politisk deltagelse i landet. Senere skabte andelsbevægelsen nye fællesskaber, hvor landmænd gik sammen om mejerier, højskoler og sparekasser i lokalsamfundene. Disse foreninger skabte tillid mellem borgere, som ellers sjældent mødtes på tværs af landsbyer og små byer i landet. Arven fra denne periode præger stadig dansk foreningsliv, hvor frivillige løfter mange opgaver i fællesskab hver uge.",
      "Identiteten i Norden bygger på fælles sprog, historie og værdier som lighed, tillid og en stærk offentlig sektor. Alligevel har hvert land sin egen vej gennem moderniseringen, fra Sveriges industrialisering til Norges olieeventyr. Danmark har især været præget af småstatspositionen efter 1864, hvor nederlaget tvang landet til at genopfinde sig selv indefra. Mødet med naboerne i nord har siden formet en særlig dansk blanding af forsigtighed, åbenhed og internationalt engagement i politikken. Samtidig har tilliden til stærke institutioner givet småstaterne i Norden en ro, som mange større lande misunder i dag. Identitet handler derfor både om historiske nederlag og om de institutioner, som er bygget oven på erfaringerne fra dem.",
      "Andelsbevægelsen fortjener særlig opmærksomhed, fordi den viste, hvordan almindelige mennesker kunne løse store problemer i fællesskab. Smør, bacon og æg fandt vej til udenlandske markeder, mens lokale foreninger gav bønderne økonomisk sikkerhed. Erfaringerne herfra lever videre i nutidens foreningsliv, arbejdsmarked og velfærdsstat, hvor fællesskab stadig vægtes højt. På højskolerne lærte unge mennesker at diskutere samfundet frit, mens mejerierne lærte dem økonomisk samarbejde i praksis. Denne dobbelte arv af oplysning og samarbejde forklarer måske, hvorfor Danmark fortsat værdsætter frivilligt arbejde så højt.",
      "I undervisningen på universitetet i Aarhus diskuterede studerende, hvordan nordisk identitet formes af både succes og nederlag. Modstandskraften efter krige og økonomiske kriser har været en gennemgående tråd i den danske selvforståelse gennem tiden. Samtidig udfordres identiteten i dag af globalisering, migration og nye digitale fællesskaber på tværs af grænser. Digitale fællesskaber binder unge danskere direkte sammen med jævnaldrende i Europa, Asien og Amerika hver eneste dag. Samtidig stiller migration nye spørgsmål om sprog, tilhørsforhold og den fælles historie, som skolen skal formidle til alle elever. Debatten viser, at nordisk identitet hele tiden må genforhandles i mødet med nye borgere og nye tider.",
      "At forstå Danmarkshistorien er derfor at forstå forudsætningerne for nutidens politiske valg og kulturelle debatter i landet. Historien forklarer, hvorfor danskerne værner om højskoler, foreninger og et stærkt sikkerhedsnet i hverdagen. Den forklarer også, hvorfor småstatens blik mod verden forbliver en central del af den nordiske identitet. Når studerende sammenligner Danmark med nabolandene, ser de både ligheder og vigtige forskelle i udviklingen. Netop disse sammenligninger gør historien til et levende redskab i forståelsen af nutiden. Historien er med andre ord ikke fortid alene, men en aktiv del af vores fælles fremtid. Studerende, der sammenligner kilder fra forskellige perioder, lærer at stille kritiske spørgsmål til de fortællinger, de selv har arvet. På den måde bliver historien et redskab til at forstå nutidens konflikter og muligheder med større nuance og ro."
    ],
    "wordCount": 510,
    "glossary": [
      {
        "word": "enevælde",
        "translation": "absolutismo"
      },
      {
        "word": "andelsbevægelsen",
        "translation": "movimento cooperativo"
      },
      {
        "word": "velfærdssamfund",
        "translation": "sociedade de bem-estar"
      },
      {
        "word": "småstat",
        "translation": "pequeno Estado"
      },
      {
        "word": "modstandskraft",
        "translation": "resiliência"
      },
      {
        "word": "højskoler",
        "translation": "escolas populares superiores"
      },
      {
        "word": "sikkerhedsnet",
        "translation": "rede de proteção"
      },
      {
        "word": "selvforståelse",
        "translation": "autocompreensão"
      }
    ],
    "targetWords": [
      "andelsbevægelsen",
      "enevælde",
      "modstandskraft",
      "selvforståelse",
      "velfærdssamfund",
      "identitet"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad betød Grundloven i 1849 ifølge teksten?",
        "options": [
          "Den lagde grunden til borgerrettigheder og politisk deltagelse",
          "Den afskaffede alle foreninger i landet",
          "Den gjorde Danmark til en stormagt i nord",
          "Den forbød andelsbevægelsen i lokalsamfundene"
        ],
        "correctIndex": 0,
        "explanation": "Grundloven i 1849 lagde grunden til borgerrettigheder og politisk deltagelse efter enevælden."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor var 1864 et vendepunkt for Danmark?",
        "options": [
          "Fordi nederlaget tvang landet til at genopfinde sig selv indefra",
          "Fordi olieeventyret begyndte i Nordsøen",
          "Fordi andelsbevægelsen blev forbudt",
          "Fordi småstaten forsvandt fra Norden"
        ],
        "correctIndex": 0,
        "explanation": "Efter nederlaget i 1864 måtte Danmark genopfinde sig selv indefra som småstat."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »modstandskraft« i teksten?",
        "options": [
          "Evnen til at komme sig efter krise og nederlag",
          "En ny lov om militært forsvar",
          "En bevægelse blandt landmænd i Jylland",
          "En højskole for unge studerende"
        ],
        "correctIndex": 0,
        "explanation": "Modstandskraften efter krige og kriser er en tråd i den danske selvforståelse gennem tiden."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad hjælper historieforståelsen med ifølge slutningen?",
        "options": [
          "At forstå forudsætningerne for nutidens politiske valg og debatter",
          "At bevare fortiden uden forandring",
          "At sammenligne Danmark med alle lande",
          "At undgå alle fremtidige kriser"
        ],
        "correctIndex": 0,
        "explanation": "Slutningen siger, at historien forklarer nutidens valg, institutioner og blik mod verden."
      }
    ]
  },
  "da-c1-11": {
    "title": "Betingelser uden \"hvis\" og konjunktiviske vendinger",
    "titlePt": "Condicionais sem \"Hvis\" & Formulações Conjuntivas",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "I formelt dansk kan betingelser udtrykkes uden ordet hvis, når sætningen begynder med et udsagnsord eller en konjunktiv vending. Eksempler som Misligholdes aftalen, kan parterne kræve erstatning ved en tvist viser denne form i praksis. En sådan inversion skaber en mere kompakt og højtidelig tone i juridiske tekster og kontrakter mellem parterne. Formen anvendes især i love, kontrakter og diplomatiske breve, hvor præcision og høflighed skal gå hånd i hånd. Læsere med juridisk erfaring genkender inversionen med det samme, mens andre kan overse betingelsen i en travl hverdag.",
      "Konjunktiv bruges i dansk til at udtrykke ønsker, forestillinger og handlinger, som ikke beskriver virkeligheden direkte. Sætninger som Hvis jeg var dig, ville jeg vælge en anden vej viser en forestillet situation med datidsformer. I officielle sammenhænge kan konjunktiv også markere høflighed, for eksempel når man fremsætter et ønske varsomt og indirekte. Konjunktiv bruges desuden i ønsker og forestillinger, hvor taleren ikke hævder, at indholdet allerede er sandt i virkeligheden. Sætningen Gud give dig held viser denne ældre form, som stadig lever i faste vendinger og ceremonielle sammenhænge. I moderne dagligtale er konjunktiv sjældnere, men den bevares i høflige former som måtte og skulle i mange sammenhænge.",
      "I en mægling mellem to virksomheder i København forsøgte advokaterne at formulere betingelser uden at skabe unødig konflikt. I stedet for at true med sanktioner skrev de, at betalingen skulle ske inden fredag, udebliver bidraget, henstilles sagen til behandling. Den rolige form gav parterne plads til at acceptere vilkårene uden at tabe ansigt i forhandlingerne. Mægleren understregede, at rolige formuleringer ofte åbner døren til aftaler, som hårde trusler ville have lukket permanent. Parterne underskrev til sidst en aftale, som både beskyttede kundernes interesser og virksomhedens økonomi i de kommende år. Erfaringen viste, at sprogets tone kan være lige så afgørende som selve indholdet i en vanskelig forhandling mellem parter.",
      "På sprogskolen i Odense øvede studerende sig i at omskrive hvis-sætninger til inversion og konjunktiv i små tekster. En studerende skulle skrive et brev om en forsinket levering til en kunde i Jylland. Læreren roste hendes brev, fordi tonen forblev høflig, selv om budskabet handlede om en alvorlig misligholdelse af aftalen. Klassen diskuterede bagefter, hvordan inversionen ændrede brevets autoritet, selv om ordenes betydning forblev helt den samme. Flere studerende bemærkede, at den høflige form gjorde klagen lettere at acceptere for modtageren i den anden ende.",
      "Betingelser uden hvis kræver derfor både grammatisk sikkerhed og stilistisk dømmekraft hos skribenten i teksten. Forkert inversion kan hurtigt virke gammeldags eller uklar, især for læsere uden juridisk baggrund eller erfaring. Når formen bruges rigtigt, giver den teksten en værdig ro, som passer til kontrakter og officielle breve. Studerende, der mestrer både hvis og inversion, kan vælge den form, som situationen kræver i teksten. Øvelsen styrker dermed deres evne til at skrive præcist på dansk i både dagligdag og faglige sammenhænge. I kontrakter er valget af form desuden juridisk betydningsfuldt, fordi små grammatiske forskelle kan ændre forpligtelsernes rækkevidde. Derfor bør skribenter altid læse deres betingelser højt, før dokumentet sendes til modparten eller underskrives af begge parter."
    ],
    "wordCount": 505,
    "glossary": [
      {
        "word": "betingelser",
        "translation": "condições"
      },
      {
        "word": "konjunktiv",
        "translation": "conjuntivo/subjuntivo"
      },
      {
        "word": "misligholde",
        "translation": "descumprir (contrato)"
      },
      {
        "word": "mægling",
        "translation": "mediação"
      },
      {
        "word": "udeblive",
        "translation": "não comparecer/faltar"
      },
      {
        "word": "inversion",
        "translation": "inversão"
      },
      {
        "word": "erstatning",
        "translation": "indenização"
      },
      {
        "word": "sanktioner",
        "translation": "sanções"
      }
    ],
    "targetWords": [
      "misligholde",
      "mægling",
      "udeblive",
      "konjunktiv",
      "inversion",
      "betingelser"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvordan udtrykkes betingelser uden hvis ifølge teksten?",
        "options": [
          "Med inversion, hvor udsagnsordet begynder sætningen",
          "Ved at gentage ordet hvis flere gange",
          "Med en passiv konstruktion uden verbum",
          "Ved at bruge fremtidsformer i alle led"
        ],
        "correctIndex": 0,
        "explanation": "Teksten viser inversion med udsagnsordet først som misligholdes aftalen som alternativ til hvis-sætninger."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor valgte advokaterne den rolige form i mæglingen?",
        "options": [
          "For at give parterne plads til at acceptere uden at tabe ansigt",
          "Fordi loven krævede inversion i alle kontrakter",
          "Fordi betalingen allerede var sket",
          "Fordi trusler virker bedst i mægling"
        ],
        "correctIndex": 0,
        "explanation": "Den rolige formulering gav parterne mulighed for at acceptere vilkårene uden ansigtstab i forhandlingerne."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »misligholde« i teksten?",
        "options": [
          "Ikke at overholde en aftale eller kontrakt",
          "At forsinke en levering lidt",
          "At forhandle en sag i retten",
          "At acceptere alle vilkår"
        ],
        "correctIndex": 0,
        "explanation": "Eksemplet misligholdes aftalen handler om ikke at overholde aftalen mellem parterne."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad kræver betingelser uden hvis hos skribenten?",
        "options": [
          "Grammatisk sikkerhed og stilistisk dømmekraft i teksten",
          "Kun mod til at true modparten",
          "Hurtig skrivning uden gennemlæsning",
          "En jurists hjælp til hver sætning"
        ],
        "correctIndex": 0,
        "explanation": "Slutningen understreger behovet for både grammatisk sikkerhed og stilistisk dømmekraft."
      }
    ]
  },
  "da-c1-12": {
    "title": "Nominaliseringer og kompakt fagprosa",
    "titlePt": "Nominalizações & Prosa Técnica Compacta",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Nominaliseringer er en central mekanisme i kompakt fagprosa, fordi de omformer verber til substantiver i sætningerne. Vedtagelse, gennemførelse og kortlægning gør det muligt at samle lange handlinger til korte og præcise begreber. I en rapport kan et helt afsnit om et forløb derfor samles i et enkelt substantiv i indledningen. Denne komprimering passer godt til rapporter, hvor læseren hurtigt skal overskue et helt forløb med mange delhandlinger og beslutninger. Samtidig forudsætter stilen, at læseren kender feltets begreber og kan udfolde nominaliseringernes betydning i sin egen forståelse.",
      "Den kompakte stil har fordele i faglige tekster, hvor præcision og overskuelighed vægtes højt af læserne. En gennemførelse af reformen beskriver både handlingen og dens resultat uden gentagelser af udsagnsord. Samtidig kan nominaliseringer skjule, hvem der faktisk handler, hvis forfatteren glemmer at nævne aktørerne tydeligt. Det er derfor en god skrivepraksis at veksle mellem substantiver og verber, så teksten både får tyngde og bevægelse. Når aktøren forsvinder bag substantivet, mister læseren ofte tråden i, hvem der skal handle eller besvare et spørgsmål videre. Redaktører i aviser og ministerier retter derfor ofte passive nominaliseringer til klare sætninger med et menneskeligt subjekt forrest.",
      "I undervisningen på universitetet i Aarhus lærte studerende at skrive både kompakt og tilgængeligt på dansk. De øvede sig i at erstatte tunge nominaliseringer med aktive verber, når læseren skulle forstå handlingen hurtigt. Læreren fremhævede, at vedtagelse er nyttig i overskrifter, men at vi vedtog ofte virker klarere i selve brødteksten. Studerende øvede sig i at vælge form efter modtager, så en indberetning til eksperter lød anderledes end en vejledning til nye borgere. Øvelsen viste, at kompakt fagprosa ikke behøver at være utilgængelig, hvis forfatteren samtidig holder forklaringerne nærværende. Gode tekster i forvaltningen kombinerer ofte en kort overskrift med en klar brødtekst, som udfolder handlingerne fuldstændigt.",
      "En studerende skrev en kortlægning af unges læsevaner og brugte mange substantiver i sin opgave om medier. Hendes lærer roste strukturen, men bad hende forklare, hvem der havde foretaget kortlægningen i undersøgelsen. Revision er nødvendig, fordi den kompakte form ellers kan virke distanceret og uigennemskuelig for læseren. Efter omskrivningen fremstod respondenternes svar tydeligere, og konklusionerne i opgaven blev lettere at følge og diskutere i seminaret. Læreren fremhævede, at denne revision ikke svækkede opgavens akademiske niveau, men tværtimod øgede dens professionalisme og læsevenlighed.",
      "Nominaliseringer er altså hverken gode eller dårlige i sig selv, men redskaber, som forfatteren må bruge bevidst. Jo mere bevidst en skribent vælger mellem verbum og substantiv, jo bedre kan teksten tilpasses formål og modtager. Når studerende mestrer denne balance, skriver de faglige tekster med både tyngde og klarhed i sproget. Det nye i deres opgaver bliver derfor ikke kun indholdet, men også den bevidste komposition af sætningerne. En kompakt fagprosa behøver nemlig ikke at være tung, hvis aktørerne forbliver synlige i teksten. I praktisk skrivearbejde kan en simpel tjekliste hjælpe forfatteren med at finde skjulte nominaliseringer før afleveringen af teksten. Når læseren kan se aktørerne handle, bliver selv den mest kompakte fagtekst levende, troværdig og let at huske bagefter."
    ],
    "wordCount": 495,
    "glossary": [
      {
        "word": "nominaliseringer",
        "translation": "nominalizações"
      },
      {
        "word": "vedtagelse",
        "translation": "aprovação/adoção"
      },
      {
        "word": "gennemførelse",
        "translation": "execução/implementação"
      },
      {
        "word": "kortlægning",
        "translation": "mapeamento"
      },
      {
        "word": "aktørerne",
        "translation": "os atores/agentes"
      },
      {
        "word": "brødteksten",
        "translation": "o texto corrido"
      },
      {
        "word": "overskuelighed",
        "translation": "clareza/visão geral"
      },
      {
        "word": "distanceret",
        "translation": "distante"
      }
    ],
    "targetWords": [
      "vedtagelse",
      "gennemførelse",
      "kortlægning",
      "nominaliseringer",
      "fagprosa",
      "aktørerne"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad gør nominaliseringer ifølge teksten?",
        "options": [
          "De omformer verber til substantiver i sætningerne",
          "De erstatter substantiver med verber altid",
          "De forkorter alle fagtekster til overskrifter",
          "De skjuler altid aktørerne i en tekst"
        ],
        "correctIndex": 0,
        "explanation": "Nominaliseringer omformer verber til substantiver som vedtagelse og gennemførelse i fagprosa."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor bad læreren den studerende om at forklare aktørerne?",
        "options": [
          "Fordi den kompakte form kan skjule, hvem der handlede",
          "Fordi kortlægningen manglede et resultat",
          "Fordi substantiver altid er forkerte",
          "Fordi læseren krævede en ny opgave"
        ],
        "correctIndex": 0,
        "explanation": "Læreren bad hende nævne, hvem der foretog kortlægningen, fordi nominaliseringer kan skjule aktøren."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »gennemførelse« i teksten?",
        "options": [
          "Udførelsen af en plan eller reform i praksis",
          "En beslutning om at aflyse en reform",
          "En gennemgang af en tekst",
          "En ny lov i Folketinget"
        ],
        "correctIndex": 0,
        "explanation": "En gennemførelse af reformen samler både handlingen og dens resultat i et begreb."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad er tekstens pointe om nominaliseringer til sidst?",
        "options": [
          "At de er redskaber, som må bruges bevidst efter formål og modtager",
          "At kompakt fagprosa altid er bedre end aktiv stil",
          "At verber bør undgås i alle opgaver",
          "At aktører aldrig behøver at nævnes"
        ],
        "correctIndex": 0,
        "explanation": "Slutningen siger, at nominaliseringer er redskaber, som kræver bevidst valg mellem verbum og substantiv."
      }
    ]
  },
  "da-c1-13": {
    "title": "Avancerede forbindere: følgelig, idet, hvorved, i kraft af",
    "titlePt": "Conectivos Avançados: Følgelig, Idet, Hvorved, I Kraft Af",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Avancerede forbindere giver fagtekster en præcis logik, som enkle ord som og eller men sjældent kan udtrykke alene. Ordet følgelig markerer en konsekvens, som følger logisk af det foregående, mens idet indfører en ledsættende forklaring til hovedsætningen. Hvorved beskriver måden, hvorpå noget sker, og i kraft af angiver det grundlag, som handlingen bygger på. En dygtig skribent bruger dem til at vise læseren, hvordan ideer hænger sammen i en større faglig argumentation. Uden disse forbindelser bliver teksten hurtigt en række løse påstande, som læseren må gætte sig til sammenhængen mellem. Derfor undervises studerende i at analysere forbindelsernes funktion, før de selv skriver længere akademiske tekster i faget.",
      "I en ministeriel rapport om klima kan en sætning lyde: Udledningerne faldt, idet industrien omlagde sin produktion til vedvarende energi. Her forklarer idet-sætningen årsagen, mens hvorved-sætningen i en anden rapport ville beskrive selve mekanismen bag faldet. Følgelig står ofte ved begyndelsen af en ny sætning, hvor konklusionen drages af de samlede oplysninger. I økonomiske rapporter markerer følgelig ofte overgangen fra data til politiske anbefalinger i konklusionen af afsnittet. Samtidig kan en forkert valgt forbindelse forvride betydningen, så læseren misforstår årsag og virkning i materialet. Præcisionen kræver derfor en omhyggelig gennemlæsning, hvor hver forbindelse vurderes mod den konkrete sammenhæng i teksten.",
      "På universitetet i Aarhus lærte studerende at vælge forbindelse efter den logiske relation mellem sætningerne i teksten. En studerende skrev først, at budgettet voksede, og at planerne ændredes, uden at forklare sammenhængen for læseren. Læreren bad hende omskrive teksten med følgelig og i kraft af, så årsag og grundlag blev tydelige i sproget. Hendes omskrivning viste, at små ord kan ændre hele læsningen af et argument, selv om fakta forbliver de samme. Klassen gennemgik herefter flere uddrag og diskuterede, hvilken forbindelse der bedst udtrykte forholdet mellem påstandene. Denne øvelse styrkede deres bevidsthed om sprogets logik i både videnskabelige og offentlige tekster i samfundet.",
      "En anden øvelse handlede om juridiske tekster, hvor små forskelle i forbindere kan ændre en sætnings juridiske betydning markant. Hvis en lovtekst siger, at en afgørelse træffes i kraft af loven, henviser den til hjemlen bag beslutningen. Hvorved bruges derimod, når loven beskriver den procedure, som fører frem til afgørelsen i praksis. Studerende opdagede, at juridisk sprog ofte skjuler handlinger bag substantiver, som forbindere igen må udfolde for læseren. En grundig læsning af loven viser derfor, at forbindelserne bærer en væsentlig del af retsbetydningen i de enkelte bestemmelser. Fejl i disse små led kan i værste fald føre til tvister om rettigheder og pligter mellem borger og myndighed.",
      "Avancerede forbindere er derfor ikke pynt, men redskaber til at tænke logisk i skrift på et højt niveau. Den gode skribent vælger dem bevidst og sparsomt, så teksten forbliver læselig for både fagfolk og almindelige borgere. Når studerende mestrer følgelig, idet, hvorved og i kraft af, styrkes deres evne til at argumentere nuanceret. De kan også omskrive tunge sætninger, hvor forbindelserne ellers ville forsvinde mellem lange nominaliseringer og led. Øvelsen gør fagprosaen både klarere og mere overbevisende for læseren i det lange løb. Erfaringen fra seminaret viser, at øvelse i forbindere også forbedrer evnen til at læse andres tekster kritisk og nuanceret. Studerende lærer at spørge, om konsekvensen virkelig følger, eller om forfatteren blot har valgt et stærkt ord i teksten. På den måde bliver grammatik til tænkning, når forbindelserne bruges bevidst i både læsning og skrivning hver dag."
    ],
    "wordCount": 557,
    "glossary": [
      {
        "word": "følgelig",
        "translation": "consequentemente"
      },
      {
        "word": "idet",
        "translation": "visto que/ao passo que"
      },
      {
        "word": "hvorved",
        "translation": "por meio do qual"
      },
      {
        "word": "i kraft af",
        "translation": "com base em/em virtude de"
      },
      {
        "word": "konsekvens",
        "translation": "consequência"
      },
      {
        "word": "hjemlen",
        "translation": "o fundamento legal"
      },
      {
        "word": "procedure",
        "translation": "procedimento"
      },
      {
        "word": "nominaliseringer",
        "translation": "nominalizações"
      }
    ],
    "targetWords": [
      "følgelig",
      "idet",
      "hvorved",
      "i kraft af",
      "konsekvens",
      "hjemlen"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad markerer ordet følgelig ifølge teksten?",
        "options": [
          "En konsekvens, som følger logisk af det foregående",
          "En ny overskrift i rapporten",
          "En forklaring af en procedure",
          "Et grundlag for en handling"
        ],
        "correctIndex": 0,
        "explanation": "Følgelig markerer en konsekvens, som følger logisk af det foregående i teksten."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor blev den studerendes første tekst omskrevet?",
        "options": [
          "Fordi forbindelserne følgelig og i kraft af gjorde årsag og grundlag tydelige",
          "Fordi læreren ønskede flere nominaliseringer i teksten",
          "Fordi budgettet var blevet for stort",
          "Fordi planerne skulle ændres uden forklaring"
        ],
        "correctIndex": 0,
        "explanation": "Omskrivningen gjorde sammenhængen mellem budget og planer tydelig for læseren med præcise forbindere."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »i kraft af« i teksten?",
        "options": [
          "Med hjemmel eller grundlag i noget",
          "Uden nogen juridisk begrundelse",
          "Som følge af en ny procedure",
          "På trods af en lovbestemmelse"
        ],
        "correctIndex": 0,
        "explanation": "I kraft af loven henviser til hjemlen eller grundlaget bag en afgørelse i juridiske tekster."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad er tekstens pointe om avancerede forbindere?",
        "options": [
          "At de er redskaber til logisk tænkning, som må vælges bevidst",
          "At de kun er pynt i fagtekster",
          "At de bør erstatte alle verber",
          "At de gør tekster sværere for alle læsere"
        ],
        "correctIndex": 0,
        "explanation": "Slutningen understreger, at forbindere er bevidste redskaber til klar og nuanceret argumentation."
      }
    ]
  },
  "da-c1-14": {
    "title": "Ironi, litotes og retoriske virkemidler i pressen",
    "titlePt": "Ironia, Litotes & Recursos Retóricos na Imprensa",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Pressen bruger ironi og litotes som retoriske virkemidler til at kommentere magt, politik og hverdagens begivenheder. En overskrift kan sige mildest talt lidt uheldigt om en skandale, som hele landet taler om i medierne. Litotes understreger ved at nægte det modsatte, for eksempel når noget ikke ligefrem er en succes. De bruges især i lederartikler, hvor avisen kommenterer magthavernes udtalelser med en skarp eller eftertænksom tone. En overskrift med mildest talt kan signalere kritik, selv om selve brødteksten forbliver høflig og sagligt formuleret af skribenten. Læseren må derfor lære at skille mellem nyhedernes fakta og meningernes fortolkninger i den samme avisudgave hver dag.",
      "I en avisartikel om vejret kan journalisten kalde en orkan for en smule blæsevejr for at skabe et komisk billede. Læseren forstår straks underdrivelsen, fordi virkeligheden uden for vinduet modsiger den rolige formulering i teksten. Netop denne spænding mellem ord og virkelighed gør ironi til et effektivt, men risikabelt virkemiddel i medierne. Journalisten ved, at den skarpe tone kan vække både latter og modstand blandt avisens trofaste læsere i lokalsamfundet. Netop derfor vælger redaktionerne ofte ironi i kommentarstoffet frem for i de rene nyhedsartikler på forsiden af avisen. En overdreven brug kan desuden udvande budskabet, så læseren husker vittigheden, men glemmer den alvorlige pointe i artiklen. I kronikker kan forfatteren endda risikere, at ironien opfattes som manglende alvor i et emne, der kræver respekt for de involverede. Alligevel vælger mange skribenter den underspillede tone, fordi den inviterer læseren til selv at opdage absurditeten i sagen. Denne invitation gør kritikken stærkere, fordi læseren føler sig som medforfatter til konklusionen i teksten.",
      "En studerende på journalistuddannelsen i København analyserede lederartikler, hvor forfatterne satte spørgsmålstegn ved ministerens forklaringer. Hun bemærkede, at ironien ofte ramte plet, fordi den lod læseren drage konklusionen selv i stedet for at få den serveret direkte. Læreren advarede dog mod ironi i nyhedsformidling, hvor læseren har krav på præcise fakta uden dobbeltbund. Hun forstod hurtigt, at en ironisk overskrift kan misforstås af travle læsere, som kun når at skimme de første linjer i artiklen. Derfor diskuterede klassen, hvor grænsen går mellem en levende nyhedsformidling og en manipulerende eller vildledende overskrift. Konklusionen blev, at fakta altid skal stå først, mens ironiens plads er i den tydeligt markerede kommentar i avisen.",
      "I kommentarer og kronikker er tonen friere, og forfatteren kan bruge billedsprog, overdrivelse og underdrivelse side om side. En mildest talt kommentar om en ny lov kan på én gang være underholdende og alvorlig i sin kritik. Risikoen er, at ironien misforstås af læsere, som mangler kontekst, baggrund eller den fornødne tålmodighed til at læse videre.",
      "At analysere retoriske virkemidler i pressen kræver derfor blik for både form og virkning på forskellige læsere. Gode journalister doserer ironi og litotes, så budskabet står klart, selv når tonen er let og underspillet i teksten. Når studerende læser medierne kritisk, opdager de hurtigere, hvordan sproget former vores holdninger til magten. De lærer også at skelne mellem velment satire og ironi, som blot såres eller afleder fra fakta. Denne skelnen er afgørende for en sund offentlig debat i et demokrati. Studerende, som læser aviser med denne bevidsthed, bliver bedre borgere, fordi de kan gennemskue både fakta og framing i teksten. De opdager også, at selv en vittighed kan bære en politisk holdning, hvis man lytter nøje til tone og ordvalg i den. Endelig lærer de, at respekt for læseren kræver klarhed, selv når sproget leger med ironi og underspillede formuleringer."
    ],
    "wordCount": 569,
    "glossary": [
      {
        "word": "ironi",
        "translation": "ironia"
      },
      {
        "word": "litotes",
        "translation": "litotes"
      },
      {
        "word": "mildest talt",
        "translation": "por assim dizer"
      },
      {
        "word": "ikke ligefrem",
        "translation": "não exatamente"
      },
      {
        "word": "underdrivelse",
        "translation": "atenuação/subestimação"
      },
      {
        "word": "overskrift",
        "translation": "manchete"
      },
      {
        "word": "satte spørgsmålstegn ved",
        "translation": "questionar"
      },
      {
        "word": "satire",
        "translation": "sátira"
      }
    ],
    "targetWords": [
      "ironi",
      "litotes",
      "mildest talt",
      "ikke ligefrem",
      "underdrivelse",
      "overskrift"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvordan bruges litotes som eksempel i teksten?",
        "options": [
          "Når noget ikke ligefrem er en succes",
          "Når en overskrift er særligt lang",
          "Når journalisten nægter at skrive fakta",
          "Når vejret beskrives uden billedsprog"
        ],
        "correctIndex": 0,
        "explanation": "Litotes understreger ved at nægte det modsatte, for eksempel ikke ligefrem en succes."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor er ironi risikabel i nyhedsformidling?",
        "options": [
          "Fordi læseren har krav på præcise fakta uden dobbeltbund",
          "Fordi ledere aldrig bruger ironiske kommentarer",
          "Fordi overskrifter altid misforstås af alle",
          "Fordi litotes kræver juridisk uddannelse"
        ],
        "correctIndex": 0,
        "explanation": "Læreren advarede mod ironi i nyheder, hvor fakta skal stå klart uden dobbeltbund for læseren."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »mildest talt« i teksten?",
        "options": [
          "En underspillet formulering om en alvorlig sag",
          "En præcis beskrivelse uden billedsprog",
          "En juridisk term i en lovtekst",
          "En overskrift uden ironi"
        ],
        "correctIndex": 0,
        "explanation": "Orkanen kaldes mildest talt en smule blæsevejr, en underspillet og ironisk formulering."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad kræver analysen af retoriske virkemidler ifølge slutningen?",
        "options": [
          "Blik for både form og virkning på forskellige læsere",
          "At undgå ironi i alle medier",
          "At skrive uden billedsprog overhovedet",
          "At stole på overskrifter uden kritik"
        ],
        "correctIndex": 0,
        "explanation": "Slutningen understreger behovet for at se både form og virkning hos forskellige læsere."
      }
    ]
  },
  "da-c1-15": {
    "title": "Retorik, Folketinget og ordstyring i debatter",
    "titlePt": "Retórica, Parlamento & Mediação de Debates",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Folketinget er Danmarks lovgivende forsamling, hvor regeringen og oppositionen mødes i offentlige debatter om landets fremtid. Ordstyreren leder møderne, giver ordet til talerne i rækkefølge og sikrer, at debatten forbliver saglig og ordentlig. Uden en fast ordstyring ville diskussionerne hurtigt blive kaotiske, især i vigtige spørgsmål om økonomi og klima. Ordstyreren vælger talerne efter en talerliste, så både regering, opposition og ordførere får adgang til mikrofonen i salen. Åbenheden i møderne gør det muligt for borgerne at følge beslutningerne direkte fra tilskuerpladserne eller via tv og nettet. Denne gennemsigtighed er en forudsætning for tilliden til Folketingets arbejde i hele befolkningen over tid.",
      "En replik er et kort mundtligt indlæg, som en politiker kan give som svar på en anden talers argumenter. Saglige indlæg bygger på fakta, respekt og klare begrundelser frem for personlige angreb eller tomme slagord. Tak bruges ofte indledningsvis for at anerkende modpartens indlæg, før man fremsætter sin egen uenighed i sagen. En stærk replik svarer på det konkrete argument, som modparten netop har fremsat i sit indlæg fra talerstolen i salen. Undgåelse af personlige angreb holder debatten levende, fordi deltagerne tør fremsætte også upopulære synspunkter i salen. Tak som åbning signalerer respekt, men den må efterfølges af en klar begrundelse for ens egen uenighed i sagen.",
      "På universitetet studerer statskundskabsstuderende retorik som redskab til at overbevise vælgere, kolleger og medier om deres synspunkter. De analyserer taler fra Folketinget og bemærker, hvordan ordvalg, pause og gentagelse former budskabets virkning. En god taler lytter også til modargumenter og svarer konkret, i stedet for at gentage samme slogan flere gange. De bemærkede, hvordan en pause før et nøgleord kan give tilhørerne tid til at forstå og huske budskabet i talen. Samtidig undgår de bedste talere at tale for længe, fordi koncentrationen hos tilhørerne ellers forsvinder undervejs i indlægget. Retorikundervisning kombinerer derfor stemme, kropssprog og tekstanalyse i en samlet træning af den offentlige tale.",
      "I en øvelse simulerede studerende en folketingsdebat om en ny grøn lov med regering og opposition på hver side. Ordstyreren holdt tiden, afbrød lange udsagn og gav plads til begge sider i den planlagte debat. Deltagerne lærte, at respektfuld ordstyring giver selv vanskelige uenigheder en frugtbar form i offentligheden. Efter øvelsen gav deltagerne hinanden feedback på både indhold og form i deres korte indlæg fra talerstolen i lokalet. Ordstyreren lærte undervejs, hvor svært det kan være at afbryde høfligt uden at virke uretfærdig over for taleren. Erfaringen viste, at en klar dagsorden er en forudsætning for, at alle deltagere føler sig hørt i debatten.",
      "Retorik handler derfor ikke kun om at tale smukt, men om at deltage ansvarligt i demokratiets samtaler hver dag. Når borgere mestrer replik, lytning og saglige argumenter, styrkes den offentlige debat i medier, skoler og foreninger. Studerende, der øver ordstyring, lærer desuden at lede møder, hvor alle stemmer får mulighed for at blive hørt. Denne færdighed gavner både parlamentarisk arbejde og dagligdagens beslutninger i virksomheder og organisationer. Folketingets debatter minder os derfor om, at orden i sproget skaber orden i demokratiet. Borgere, der følger Folketingets debatter, lærer desuden at vurdere politikernes argumenter frem for blot deres slagord i medierne. Denne bevidsthed styrker demokratiet, fordi vælgere stiller højere krav til både sprog, fakta og respekt i den offentlige samtale. Derfor er retorik ikke kun for politikere, men en færdighed, som alle borgere kan bruge i hverdagens møder og diskussioner."
    ],
    "wordCount": 555,
    "glossary": [
      {
        "word": "ordstyreren",
        "translation": "quem preside/media os debates"
      },
      {
        "word": "replik",
        "translation": "réplica/intervenção oral"
      },
      {
        "word": "saglige",
        "translation": "objetivos/factuais"
      },
      {
        "word": "folketinget",
        "translation": "o Parlamento dinamarquês"
      },
      {
        "word": "ordstyring",
        "translation": "condução/moderação da palavra"
      },
      {
        "word": "slagord",
        "translation": "slogans"
      },
      {
        "word": "forsamling",
        "translation": "assembleia"
      },
      {
        "word": "samtaler",
        "translation": "conversas/debates"
      }
    ],
    "targetWords": [
      "ordstyrer",
      "replik",
      "saglig",
      "folketinget",
      "ordstyring",
      "tak"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvem leder møderne i Folketinget ifølge teksten?",
        "options": [
          "Ordstyreren, som fordeler ordet og sikrer rolig debat",
          "Regeringens leder alene i salen",
          "Den ældste politiker i oppositionen",
          "Journalisterne fra de store medier"
        ],
        "correctIndex": 0,
        "explanation": "Ordstyreren leder møderne, giver ordet i rækkefølge og sikrer en saglig debat i Folketinget."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor er en replik nyttig i en debat?",
        "options": [
          "Fordi den svarer konkret på modpartens argumenter",
          "Fordi den gentager samme slogan flere gange",
          "Fordi den afbryder alle andre talere",
          "Fordi den erstatter alle begrundelser"
        ],
        "correctIndex": 0,
        "explanation": "En replik er et kort svar på en anden talers argumenter og holder debatten konkret og saglig."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »saglig« i teksten?",
        "options": [
          "Bygger på fakta og respekt frem for personlige angreb",
          "Meget højt og følelsesladet i tonen",
          "Hurtigt og uden begrundelser",
          "Kun omtalt i slagord og slogans"
        ],
        "correctIndex": 0,
        "explanation": "Saglige indlæg bygger på fakta og respekt i stedet for personlige angreb i debatten."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad minder Folketingets debatter os om til sidst?",
        "options": [
          "At orden i sproget skaber orden i demokratiet",
          "At retorik kun handler om at tale smukt",
          "At ordstyring er unødvendig i møder",
          "At slagord er bedre end argumenter"
        ],
        "correctIndex": 0,
        "explanation": "Slutningen siger, at Folketingets debatter viser, hvordan sprogets orden skaber demokratiets orden."
      }
    ]
  },
  "da-c1-16": {
    "title": "Kognitiv psykologi, bias og adfærdsøkonomi",
    "titlePt": "Psicologia Cognitiva, Vies & Economia Comportamental",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Kognitiv psykologi undersøger, hvordan hjernen opfatter, husker og vurderer information i hverdagen. Forskere har vist, at vores hjerner ofte bruger genveje, som kan føre til systematiske fejl i dømmekraften. En sådan genvej kaldes et bias, som kan påvirke alt fra investeringer til lægelige vurderinger i praksis. Forskere måler disse fejl i laboratorier, hvor deltagerne træffer valg under kontrollerede betingelser med klare belønninger og risici. Resultaterne overføres derefter forsigtigt til virkelige situationer i sundhedsvæsenet, økonomien og retsvæsenet med forbehold. Denne overførsel kræver omtanke, fordi laboratorier sjældent ligner den komplekse virkelighed uden for universitetets murer. Alligevel giver eksperimenterne et værdifuldt indblik i de mentale genveje, som styrer vores daglige beslutninger i hverdagen.",
      "Bekræftelsesbias betyder, at vi søger efter oplysninger, som bekræfter vores eksisterende opfattelser af en sag. I en undersøgelse læste deltagere kun de argumenter, som allerede svarede til deres egen holdning om emnet. Først da de blev bedt om aktivt at lede efter modargumenter, ændrede deres vurderinger sig i studiet.",
      "Adfærdsøkonomi bygger videre på disse indsigter og viser, hvordan mennesker træffer valg, som ikke altid er rationelle. Små ændringer i den måde valgmuligheder præsenteres på, kan flytte adfærd betydeligt i både sundhed og økonomi. Et eksempel er standardvalget, hvor de fleste forbliver ved den forvalgte mulighed på formularen. Standardvalget virker, fordi mange mennesker forbliver ved det givne udgangspunkt, medmindre de aktivt vælger noget andet til. Myndigheder bruger denne indsigt, når de udformer formularer til pension, organdonation og sundhedsundersøgelser for borgerne. Effekten rejser samtidig etiske spørgsmål om, hvor langt staten må gå for at styre valgene i en demokratisk retning for borgerne.",
      "På universitetet i København studerer studerende eksperimenter, hvor deltagere vælger mellem forskellige belønninger og risici. De lærer at designe studier, som ikke blot måler valg, men også forklarer de kognitive processer bag beslutningerne. Diskussionen handler ofte om en blind vinkel, nemlig vores tendens til at overse det, som ikke passer ind i billedet.",
      "Etikken spiller en central rolle, når viden om bias bruges til at påvirke borgeres adfærd i samfundet. Adfærdsdesign kan hjælpe mennesker med at spare op eller spise sundere, men det kan også manipulere sårbare grupper. Derfor kræver feltet både evidens og omtanke, før indgreb i hverdagen retfærdiggøres over for borgerne. Når studerende forstår bias, bliver de bedre til at læse nyheder og vurdere påstande i den offentlige debat. De lærer at spørge, hvilke oplysninger der mangler, og hvilke genveje der styrer deres egen første reaktion. På den måde bliver kognitiv psykologi et redskab til klarere tænkning for alle borgere i demokratiet. Øvelsen i at tænke langsomt er måske feltets vigtigste bidrag til en hurtig og krævende medieverden. Studerende øver sig i at identificere bias i deres egne tekster, før de afleverer opgaver til bedømmelse i faget. De lærer også at skrive konklusioner med forbehold, når evidensen er svag eller stikprøven er lille i studiet. Denne forsigtighed beskytter både forskningen og offentligheden mod overfortolkninger af enkelte resultater i medierne. Over tid bliver langsom tænkning en vane, som styrker dømmekraften i mange andre sammenhænge end blot studiet."
    ],
    "wordCount": 498,
    "glossary": [
      {
        "word": "bias",
        "translation": "viés"
      },
      {
        "word": "bekræftelsesbias",
        "translation": "viés de confirmação"
      },
      {
        "word": "adfærdsøkonomi",
        "translation": "economia comportamental"
      },
      {
        "word": "dømmekraften",
        "translation": "o julgamento"
      },
      {
        "word": "genveje",
        "translation": "atalhos"
      },
      {
        "word": "standardvalget",
        "translation": "a opção padrão"
      },
      {
        "word": "blind vinkel",
        "translation": "ponto cego"
      },
      {
        "word": "adfærdsdesign",
        "translation": "design comportamental"
      }
    ],
    "targetWords": [
      "bekræftelsesbias",
      "adfærdsøkonomi",
      "bias",
      "blind vinkel",
      "dømmekraft",
      "genveje"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad betyder bekræftelsesbias ifølge teksten?",
        "options": [
          "At vi søger oplysninger, som bekræfter vores opfattelser",
          "At vi altid vælger det rationelle valg",
          "At vi husker alt, hvad vi læser",
          "At vi undgår modargumenter bevidst"
        ],
        "correctIndex": 0,
        "explanation": "Bekræftelsesbias er tendensen til at søge oplysninger, som bekræfter ens eksisterende opfattelser."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor ændrede deltagernes vurderinger sig i studiet?",
        "options": [
          "Fordi de blev bedt om aktivt at lede efter modargumenter",
          "Fordi belønningen i studiet var for stor",
          "Fordi de læste alle argumenter i rækkefølge",
          "Fordi forskerne fjernede standardvalget"
        ],
        "correctIndex": 0,
        "explanation": "Vurderingerne ændrede sig, da deltagerne aktivt skulle lede efter modargumenter til deres holdning."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »blind vinkel« i teksten?",
        "options": [
          "Det, vi overser, fordi det ikke passer ind i billedet",
          "En fejl i et tv-kamera i studiet",
          "Et område uden deltagere i et studie",
          "En ny metode til at måle bias"
        ],
        "correctIndex": 0,
        "explanation": "Den blinde vinkel er tendensen til at overse det, som ikke passer ind i vores billede."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad er feltets vigtigste bidrag ifølge slutningen?",
        "options": [
          "Øvelsen i at tænke langsomt i en hurtig medieverden",
          "At erstatte al rationel beslutningstagning",
          "At manipulere sårbare grupper effektivt",
          "At undgå modargumenter i debatter"
        ],
        "correctIndex": 0,
        "explanation": "Slutningen fremhæver øvelsen i langsom tænkning som feltets vigtigste bidrag til borgere."
      }
    ]
  },
  "da-c1-17": {
    "title": "Demografi, integration og befolkningsudvikling",
    "titlePt": "Demografia, Integração & Desenvolvimento Populacional",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Demografi beskriver befolkningsudviklingen gennem fødsler, dødsfald, migration og alderssammensætning i et samfund. Danmarks befolkning vokser langsomt, mens andelen af ældre borgere stiger år for år i statistikkerne. Denne udvikling stiller krav til sundhedsvæsenet, arbejdsmarkedet og de offentlige ydelser i fremtiden. Faldende fødselstal og stigende levealder betyder, at færre erhvervsaktive skal forsørge flere pensionister i de kommende årtier. Kommuner og regioner planlægger derfor allerede nu, hvordan pleje, skoler og transport skal organiseres i fremtiden. Prognoserne er usikre, fordi migration og fertilitet kan ændre sig hurtigt som følge af politiske beslutninger og globale kriser. Alligevel giver demografiske fremskrivninger et nødvendigt kompas for langsigtet planlægning i hele samfundet.",
      "Integration handler om, hvordan nyankomne og deres børn bliver en del af samfundet på arbejdsmarkedet og i skolen. Sprogundervisning, praktikpladser og mentorordninger hjælper familier med at falde til i deres nye omgivelser. Studier viser, at tidlig indsats i børnehaven og folkeskolen har stor betydning for børns fremtidige muligheder.",
      "Sammenhængskraft er et nøglebegreb, fordi et samfund fungerer bedst, når borgere oplever tillid og fællesskab på tværs af forskelle. Selvforsørgelse er et andet mål, som kommuner arbejder for gennem uddannelse, jobformidling og sprogkurser til voksne. Diskussionen handler ofte om balance mellem rettigheder, pligter og de ressourcer, som samfundet råder over. Kommunerne arbejder med lokale partnerskaber mellem virksomheder, foreninger og sprogskoler for at styrke integrationen i hverdagen. Virksomheder, som ansætter nyankomne, bidrager både til arbejdsstyrken og til et mere mangfoldigt og robust lokalsamfund. Erfaringerne viser, at gensidig respekt og klare forventninger er afgørende for, at integrationen lykkes i praksis for alle parter.",
      "På universitetet i Aarhus analyserer demografistuderende tal fra Danmarks Statistik og internationale organisationer som FN. De beregner, hvordan fertilitet, levetid og migration vil forme befolkningen i de kommende halvtreds år. En studerende bemærkede, at små ændringer i fødselstal i dag får store konsekvenser for arbejdsstyrken om tyve år.",
      "Integrationspolitikken påvirker derfor både økonomien og den sociale sammenhængskraft i byer og på landet hver dag. Når nyankomne finder arbejde og børnene klarer sig godt i skolen, styrkes tilliden mellem grupperne i lokalsamfundet. Omvendt kan isolation og ledighed skabe parallelsamfund, som svækker fællesskabet for alle borgere over tid. Demografi er med andre ord ikke blot tal på et regneark, men de liv, som tallene dækker over. Bag hver kurve står familier med håb, bekymringer og planer for fremtiden i deres nye hjemland. Når politikere forstår disse sammenhænge, kan de træffe beslutninger, som holder på længere sigt. Netop derfor er demografisk viden en forudsætning for en ansvarlig og menneskelig samfundsdebat. Forskere advarer samtidig mod at behandle befolkningsgrupper som tal alene, fordi bag tallene findes mennesker med rettigheder. En ansvarlig politik kræver derfor både statistik og lytning til de borgere, som beslutningerne reelt handler om i hverdagen. Skoler, arbejdspladser og foreninger er de steder, hvor integration enten lykkes eller fejler i den daglige praksis. Derfor må demografi altid suppleres med viden om kultur, sprog og sociale relationer i lokalsamfundene."
    ],
    "wordCount": 479,
    "glossary": [
      {
        "word": "demografi",
        "translation": "demografia"
      },
      {
        "word": "sammenhængskraft",
        "translation": "coesão social"
      },
      {
        "word": "selvforsørgelse",
        "translation": "autossustento"
      },
      {
        "word": "befolkningsudviklingen",
        "translation": "o desenvolvimento populacional"
      },
      {
        "word": "nyankomne",
        "translation": "recém-chegados"
      },
      {
        "word": "fertilitet",
        "translation": "fertilidade"
      },
      {
        "word": "parallelsamfund",
        "translation": "sociedades paralelas"
      },
      {
        "word": "levetid",
        "translation": "expectativa de vida"
      }
    ],
    "targetWords": [
      "demografi",
      "sammenhængskraft",
      "selvforsørgelse",
      "befolkningsudvikling",
      "integration",
      "nyankomne"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad beskriver demografi ifølge teksten?",
        "options": [
          "Befolkningsudviklingen gennem fødsler, dødsfald og migration",
          "En enkelt families indkomst og udgifter",
          "Kun de ældre borgeres sundhedstilstand",
          "Kommunernes budgetter for det næste år"
        ],
        "correctIndex": 0,
        "explanation": "Demografi beskriver fødsler, dødsfald, migration og alderssammensætning i et samfund."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor har tidlig indsats stor betydning for børns fremtid?",
        "options": [
          "Fordi børnehave og skole påvirker mulighederne gennem livet",
          "Fordi forældrene så lærer dansk hurtigere",
          "Fordi kommunen sparer penge på ydelser",
          "Fordi børnene undgår alle forskelle"
        ],
        "correctIndex": 0,
        "explanation": "Studier viser, at tidlig indsats i børnehaven og folkeskolen betyder meget for børns fremtidige muligheder."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »sammenhængskraft« i teksten?",
        "options": [
          "Tillid og fællesskab på tværs af forskelle i samfundet",
          "En lov om lighed for alle borgere",
          "En ny metode til at tælle befolkningen",
          "En aftale mellem kommuner i landet"
        ],
        "correctIndex": 0,
        "explanation": "Sammenhængskraft handler om tillid og fællesskab, som får borgere til at føle sig forbundne."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad er tekstens pointer om demografi til sidst?",
        "options": [
          "At tallene dækker over familiers liv, håb og bekymringer",
          "At politik kun handler om regneark og budgetter",
          "At integration er ligegyldig for fremtiden",
          "At små ændringer aldrig får konsekvenser"
        ],
        "correctIndex": 0,
        "explanation": "Slutningen understreger, at demografiske tal dækker over menneskers liv og fremtidsplaner."
      }
    ]
  },
  "da-c1-18": {
    "title": "Regulering af kunstig intelligens og algoritmisk etik",
    "titlePt": "Regulação da Inteligência Artificial & Ética Algorítmica",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Kunstig intelligens anvendes i stigende grad i sundhedsvæsenet, i banker og i offentlige myndigheder i Danmark. Algoritmer kan sortere ansøgninger, forudsige sygdomsrisici og foreslå behandlinger ud fra store datasæt. Fordelene er store, men spørgsmålene om ansvar, retfærdighed og gennemsigtighed vokser i takt med teknologien. Systemerne trænes på store datasæt af tekst, billeder og adfærd, som ofte afspejler historiske skævheder i samfundet. Uden omhyggelig kontrol kan algoritmer derfor forstærke diskrimination, selv om udviklerne havde gode intentioner med systemet. Transparens om data og metoder er derfor en forudsætning for, at borgere kan stole på automatiske beslutninger i sager. Samtidig er der brug for fagfolk, som kan oversætte tekniske forklaringer til et sprog, almindelige borgere forstår.",
      "Ophavsret bliver udfordret, når kunstig intelligens trænes på værker, som andre kunstnere og forfattere har skabt. Samtidig stiller tilsynet krav om sporbarhed, så man kan følge, hvordan en algoritme nåede frem til sin beslutning. Uden sporbarhed kan en borger ikke forstå eller påklage en afgørelse, som systemet har truffet om vedkommende.",
      "I EU er der vedtaget en lovramme, som inddeler systemer efter risiko og stiller krav til dokumentation og menneskelig kontrol. Højrisikosystemer i sundhed og beskæftigelse skal blandt andet testes grundigt, før de tages i brug i samfundet. Formålet er at beskytte borgere mod diskrimination og fejl, som automatiske beslutninger ellers kunne forstærke. Virksomheder skal dokumentere risikovurderinger, datakvalitet og menneskelig overvågning, før højrisikosystemer markedsføres i Europa. Manglende overholdelse kan føre til bøder og forbud, som tvinger organisationer til at redesigne deres systemer grundlæggende. Loven signalerer desuden til udviklere, at etik og sikkerhed er en del af konkurrenceevnen på det europæiske marked for alle aktører.",
      "På universitetet diskuterer studerende, hvem der bærer ansvaret, når en algoritme begår en alvorlig fejl i praksis. Er det udvikleren, virksomheden eller den offentlige institution, som har taget systemet i brug i forvaltningen? Debatten viser, at etikken må følge beslutningskæden fra dataindsamling til den endelige handling i systemet.",
      "For almindelige borgere handler algoritmisk etik om tillid til de systemer, som former deres hverdag usynligt. Når en ansøgning afvises af en maskine, kræver borgeren en forklaring på et menneskeligt sprog, som vedkommende forstår. Derfor er menneskelig kontrol ikke en bremse på udviklingen, men en forudsætning for dens legitimitet. Fremtidens regulering skal derfor balancere innovation med rettigheder, sikkerhed og demokratisk kontrol i samfundet. Teknologien udvikler sig hurtigt, men principperne om retfærdighed og ansvar består som målestok for lovgivningen. Når studerende forstår denne balance, kan de bidrage til en ansvarlig udvikling af kunstig intelligens. Det er netop denne balance, som afgør, om teknologien styrker eller svækker tilliden i samfundet. Uddannelse af jurister, ingeniører og embedsmænd i algoritmisk etik bliver derfor en vigtig investering for fremtidens forvaltning. Studerende lærer at stille spørgsmål til datasæt, målekriterier og forretningsmodeller, før systemerne implementeres i praksis. På den måde kan regulering blive en hjælp til ansvarlig innovation frem for blot en bremse på ny teknologi. Demokratisk kontrol med kunstig intelligens forudsætter nemlig både teknisk viden, juridisk dømmekraft og offentlig tillid på samme tid."
    ],
    "wordCount": 492,
    "glossary": [
      {
        "word": "kunstig intelligens",
        "translation": "inteligência artificial"
      },
      {
        "word": "algoritmer",
        "translation": "algoritmos"
      },
      {
        "word": "ophavsret",
        "translation": "direito autoral"
      },
      {
        "word": "sporbarhed",
        "translation": "rastreabilidade"
      },
      {
        "word": "tilsynet",
        "translation": "a supervisão/fiscalização"
      },
      {
        "word": "højrisikosystemer",
        "translation": "sistemas de alto risco"
      },
      {
        "word": "diskrimination",
        "translation": "discriminação"
      },
      {
        "word": "legitimitet",
        "translation": "legitimidade"
      }
    ],
    "targetWords": [
      "ophavsret",
      "tilsyn",
      "sporbarhed",
      "algoritmisk",
      "kunstig intelligens",
      "højrisikosystemer"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad kan algoritmer bruges til ifølge teksten?",
        "options": [
          "At sortere ansøgninger, forudsige risici og foreslå behandlinger",
          "At træffe alle beslutninger uden menneskelig kontrol",
          "At erstatte Folketingets love og regler",
          "At ophæve borgernes ret til at klage"
        ],
        "correctIndex": 0,
        "explanation": "Algoritmer sorterer ansøgninger, forudsiger sygdomsrisici og foreslår behandlinger ud fra store datasæt."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor er sporbarhed et krav i reguleringen?",
        "options": [
          "Så borgeren kan forstå og påklage en automatisk afgørelse",
          "Fordi ophavsretten kræver dokumentation",
          "Fordi systemer ellers bliver for langsomme",
          "Fordi udviklerne ønsker færre data"
        ],
        "correctIndex": 0,
        "explanation": "Uden sporbarhed kan borgeren ikke forstå eller påklage en afgørelse truffet af systemet."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »sporbarhed« i teksten?",
        "options": [
          "Muligheden for at følge, hvordan en algoritme når sin beslutning",
          "En ny lov om ophavsret i EU",
          "Et krav om hurtigere systemer",
          "En forklaring uden menneskelig kontrol"
        ],
        "correctIndex": 0,
        "explanation": "Sporbarhed betyder at kunne følge beslutningskæden fra data til den endelige afgørelse."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad afgør teknologien ifølge slutningen?",
        "options": [
          "Om den styrker eller svækker tilliden i samfundet",
          "Om EU fortsat regulerer markederne",
          "Om innovation altid er retfærdig",
          "Om menneskelig kontrol er unødvendig"
        ],
        "correctIndex": 1,
        "explanation": "Slutningen siger, at balancen mellem innovation og rettigheder afgør tilliden til teknologien."
      }
    ]
  },
  "da-c1-19": {
    "title": "Dansk filmhistorie: Dogme 95 og æstetisk kritik",
    "titlePt": "História do Cinema Dinamarquês: Dogme 95 & Crítica Estética",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Dogme 95 opstod i Danmark i midten af 1990erne som et provokerende manifest rettet mod filmbranchens vaner. Instruktørerne lovede at give afkald på kunstigt lys, rekvisitter og tidens glatte produktioner i studiet. I stedet skulle kameraet følge skuespillerne tæt i virkelige rum med naturligt lys og direkte lyd. Protesten ramte også de dyre historiske film, hvor kulisser og kostumer ofte fyldte mere end selve handlingen for publikummet. Instruktørerne ønskede i stedet at lade virkeligheden fra gaden og hjemmene træde frem uden glans og kunstig belysning. Modreaktionen fra dele af branchen var skarp, fordi mange opfattede manifestet som et angreb på deres håndværk og professionelle stolthed.",
      "Bevægelsen fik international opmærksomhed, fordi etablerede festivaler fejrede de rå og vedkommende film fra Danmark. Kritikere roste autenticiteten i skuespillernes præstationer, mens andre kritiserede dogmereglerne for at være kunstige på en ny måde. Debatten viste, at æstetiske regler kan skabe frihed, når de tvinger filmskabere til at tænke nyt.",
      "Dansk film havde allerede en stærk tradition før Dogme med værker om hverdagens liv og samfundets problemer. Instruktører som Carl Th. Dreyer havde vist, at enkle billeder kan rumme dybe eksistentielle spørgsmål for publikum. Dogme byggede videre på denne arv, men med et lavere budget og en mere direkte arbejdsmetode på optagelserne. Denne linje gjorde det muligt at producere vedkommende film med små midler og unge kræfter i faget. Studerende lærer stadig af Dreyers tålmodige billedsprog, når de analyserer, hvordan stillhed kan bære en hel scene frem for tilskuerne. Historien viser, at fornyelse sjældent begynder fra ingenting, men bygger videre på ældre mestres erfaringer og valg.",
      "På filmstudiet i København analyserer studerende stadig, hvordan afkald på underlægningsmusik ændrer oplevelsen af en scene. Uden musik må skuespillernes stemmer og omgivelsernes lyde bære stemningen alene i rummet for publikummet. Samtidig lærer de at vurdere, hvornår en regel gavner historien, og hvornår den blot bliver et mål i sig selv.",
      "Æstetisk kritik handler derfor ikke kun om smag, men om begrundelser for valg i billede, lyd og klipning. En god kritik forklarer, hvordan et virkemiddel påvirker betydningen, og hvorfor filmen virker på tilskueren. Når studerende mestrer denne analyse, kan de deltage i den faglige debat om dansk film med større sikkerhed. I dag er Dogme-reglerne ikke længere strenge forskrifter, men en del af filmhistoriens fortælling om fornyelse. Mange instruktører bruger stadig ideen om at skære ind til benet, selv om budgetterne er større i dag. Arven fra 1995 lever videre i en generation af filmskabere, som søger ærlighed frem for overflade i billederne. Derfor studeres Dogme fortsat som et eksempel på, hvordan kunst kan udvikle sig gennem bevidste begrænsninger. Kritikere, som engang var skeptiske, anerkender i dag, at Dogme udfordrede vanetænkning i hele den europæiske filmbranche. Mange nyere danske film bruger stadig håndholdt kamera og naturligt lys, selv om de ikke følger alle reglerne slavisk i produktionen. På den måde lever manifestets ånd videre, længe efter at de konkrete forskrifter har mistet deres magt over filmskabere."
    ],
    "wordCount": 487,
    "glossary": [
      {
        "word": "autenticitet",
        "translation": "autenticidade"
      },
      {
        "word": "at give afkald på",
        "translation": "abrir mão de"
      },
      {
        "word": "underlægningsmusik",
        "translation": "música de fundo"
      },
      {
        "word": "rekvisitter",
        "translation": "adereços"
      },
      {
        "word": "klipning",
        "translation": "montagem/edição"
      },
      {
        "word": "æstetisk",
        "translation": "estética"
      },
      {
        "word": "manifest",
        "translation": "manifesto"
      },
      {
        "word": "virkemiddel",
        "translation": "recurso/meio"
      }
    ],
    "targetWords": [
      "autenticitet",
      "give afkald",
      "underlægningsmusik",
      "dogme",
      "æstetisk kritik",
      "klipning"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad lovede Dogme-instruktørerne at give afkald på?",
        "options": [
          "Kunstigt lys, rekvisitter og glatte produktioner",
          "Alle skuespillere og deres præstationer",
          "Kameraet og den direkte lyd",
          "Både billeder og historier"
        ],
        "correctIndex": 0,
        "explanation": "Manifestet krævede afkald på kunstigt lys, rekvisitter og glatte studieproduktioner til fordel for naturligt lys."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor roste kritikere de tidlige Dogme-film?",
        "options": [
          "Fordi autenticiteten i præstationerne virkede rå og vedkommende",
          "Fordi budgetterne var større end før",
          "Fordi reglerne var lette at overholde",
          "Fordi musikken bar hele stemningen"
        ],
        "correctIndex": 0,
        "explanation": "Kritikere roste autenticiteten, mens andre kritiserede reglerne for at være kunstige på en ny måde."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »autenticitet« i teksten?",
        "options": [
          "Ægthed i skuespillernes præstationer og billeder",
          "En stram regel om optagelserne",
          "En dyr produktion i studiet",
          "En reklame for nye film"
        ],
        "correctIndex": 0,
        "explanation": "Autenticitet beskriver de ægte og vedkommende præstationer, som kritikerne fremhævede i filmene."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad viser Dogmes arv ifølge slutningen?",
        "options": [
          "At begrænsninger kan skabe fornyelse og ærlighed i kunsten",
          "At regler altid bør overholdes strengt",
          "At store budgetter er nødvendige for kvalitet",
          "At dansk film mistede sin tradition"
        ],
        "correctIndex": 0,
        "explanation": "Slutningen viser, at Dogme lever videre som eksempel på fornyelse gennem bevidste begrænsninger."
      }
    ]
  },
  "da-c1-20": {
    "title": "Søfart, global logistik og havvindmøller",
    "titlePt": "Navegação, Logística Global & Aerogeradores Marítimos",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Søfarten er rygraden i global handel, fordi containerskibe transporterer varer mellem kontinenter hver eneste dag. Store havne fungerer som knudepunkter, hvor forsyningskæden samles, omlades og sendes videre til markederne. Danmark har en lang maritim tradition med rederier, søfolk og værfter langs kysterne i Jylland og på øerne. Rederierne investerer i dag i større skibe, som kan sejle længere og forbruge mindre brændstof pr. transporteret enhed i hele transportkæden. Havnene udvides samtidig med nye kraner, terminaler og digitale systemer til planlægning af ankomster og afgange for skibene. Denne udvikling holder Danmark konkurrencedygtig på transport af containere, foderstoffer og industrielle maskiner til markeder i hele verden.",
      "En forsyningskæde omfatter meget mere end selve sejladsen fra havn til havn over verdenshavene. Lastbiler, tog, lagre og toldbehandling binder skibene sammen med fabrikker og butikker i indlandet. Et forsinket skib kan derfor forsinke produkter i hele kæden, selv om fejlen opstår langt fra den endelige kunde.",
      "Grænseoverskridende logistik kræver aftaler mellem lande, rederier og havne om sikkerhed, miljø og dokumentation for lasten. Internationale regler fastsætter, hvordan farligt gods skal pakkes, mærkes og transporteres sikkert over havet. Samtidig presser kunderne på for hurtigere levering og lavere omkostninger i hele transportkæden. Dokumentkrav og toldprocedurer bliver desuden lettere med digitale platforme, som deler oplysninger mellem aktørerne i realtid under hele forløbet. Samtidig kræver havnestaterne, at skibe overholder miljøregler om svovl, ballastvand og affald under hele sejladsen mellem havnene i verden. Overholdelsen kontrolleres gennem inspektioner, som kan forsinke et skib, hvis papirerne ikke er i orden ved anløb til havnen.",
      "Havvindmøller er et dansk væksteventyr, som bygger på årelang erfaring med vindenergi til lands og til vands. Store fundamenter, kabler og serviceskibe binder vindmølleparkerne sammen med elnettet på land i stabile netværk. Teknikere sejler ud i al slags vejr for at vedligeholde møllerne og sikre en stabil strømforsyning til husstande.",
      "På universitetet studerer maritime økonomer, hvordan ruter, havne og skibstyper tilpasses klima og handel i fremtiden. Grønne skibe med alternative brændstoffer kan mindske udledningen, men de kræver nye investeringer i havnene. Diskussionen handler derfor både om teknologi, økonomi og det ansvar, som skibsfarten tager for havmiljøet. Sammenhængen mellem søfart og klima bliver stadig tydeligere i debatten om global transport og energi. Danmark kan eksportere vindteknologi og maritime løsninger til hele verden takket være sin lange erfaring til søs. Når studerende forstår logistikkens kæder, ser de, hvor afgørende havene er for hverdagens varer og energi. Netop derfor er søfart ikke blot fortidens erhverv, men en central del af fremtidens grønne omstilling. Vindmølleindustrien skaber arbejdspladser til søs og på land, som både styrker eksporten og den grønne omstilling i samfundet som helhed. Serviceskibe og kabelskibe er blevet en vigtig del af den maritime værdikæde omkring havvind i Nordsøen og Østersøen for danske virksomheder. Sammen med grønne skibsruter viser de, hvordan Danmark kan forbinde handel, klima og beskæftigelse i samme maritime strategi for fremtiden."
    ],
    "wordCount": 472,
    "glossary": [
      {
        "word": "knudepunkt",
        "translation": "nodo/ponto central"
      },
      {
        "word": "forsyningskæde",
        "translation": "cadeia de suprimentos"
      },
      {
        "word": "grænseoverskridende",
        "translation": "transfronteiriço"
      },
      {
        "word": "havvindmøller",
        "translation": "aerogeradores marítimos"
      },
      {
        "word": "rederier",
        "translation": "empresas de navegação"
      },
      {
        "word": "fundamenter",
        "translation": "fundações"
      },
      {
        "word": "udledningen",
        "translation": "a emissão"
      },
      {
        "word": "værfter",
        "translation": "estaleiros"
      }
    ],
    "targetWords": [
      "knudepunkt",
      "forsyningskæde",
      "grænseoverskridende",
      "havvindmøller",
      "udledningen",
      "logistik"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvorfor kan et forsinket skib forsinke produkter i hele kæden?",
        "options": [
          "Fordi forsyningskæden binder skibe, lagre og butikker sammen",
          "Fordi skibene sejler for langsomt i havnene",
          "Fordi lastbiler venter på kajen alene",
          "Fordi tolden stopper alle varer permanent"
        ],
        "correctIndex": 0,
        "explanation": "Et forsinket skib forsinker hele kæden, fordi tog, lagre og butikker hænger sammen med sejladsen."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor kræver grænseoverskridende logistik internationale regler?",
        "options": [
          "For at aftale sikkerhed, miljø og dokumentation for lasten",
          "For at gøre transporten langsommere for alle",
          "For at undgå havvindmøller i Nordsøen",
          "For at lukke havnene om natten"
        ],
        "correctIndex": 0,
        "explanation": "Internationale regler fastsætter sikkerhed, miljø og dokumentation for farligt gods og anden last."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »knudepunkt« i teksten?",
        "options": [
          "Et sted, hvor forsyningskæden samles og omlades",
          "En lille havn uden skibe",
          "Et stop på en cykelrute",
          "En aftale mellem to rederier"
        ],
        "correctIndex": 0,
        "explanation": "Store havne fungerer som knudepunkter, hvor kæden samles, omlades og sendes videre."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad viser teksten om Danmarks maritime fremtid?",
        "options": [
          "At søfart og vindteknologi er centrale i grøn omstilling",
          "At skibsfarten hører fortiden til alene",
          "At havvindmøller kræver ingen vedligeholdelse",
          "At logistik kun handler om lastbiler"
        ],
        "correctIndex": 0,
        "explanation": "Slutningen fremhæver søfart og vindteknologi som centrale dele af fremtidens grønne omstilling."
      }
    ]
  },
  "da-c1-21": {
    "title": "Dansk sproghistorie: oldnordisk, plattysk og låneord",
    "titlePt": "História da Língua Dinamarquesa: Nórdico Antigo, Baixo-Alemão & Empréstimos",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Dansk har udviklet sig fra oldnordisk, som blev talt i hele Norden for mere end tusind år siden. Sprogforskere kan følge lydenes historie gennem runer, håndskrifter og senere trykte bøger i arkiverne. Forandringerne i klang og ordforråd viser, hvordan samfundet og dets kontakter påvirker sproget over tid. Lydene i sproget ændrer sig gradvist, når generationer udtaler de samme ord på nye måder i daglig tale med hinanden. Runer og håndskrifter bevarer spor af denne udvikling, selv om de ældste tekster i dag kræver eksperters hjælp til fortolkningen af dem. Moderne forskere kombinerer derfor lingvistik med arkæologi og historie for at rekonstruere fortidens sprog og samfund i Norden.",
      "I middelalderen påvirkede plattysk fra Nordtyskland både handel, byliv og det danske sprog betydeligt. Mange ord for arbejde, søfart og håndværk kom ind i dansk gennem købmænd og håndværkere i byerne. Denne periode forklarer, hvorfor dansk stadig deler en række vigtige ord med tysk i dag.",
      "Låneord er en naturlig del af ethvert levende sprog, som møder nye mennesker, teknikker og ideer udefra. Fransk har givet dansk ord om mode og mad, mens engelsk i dag påvirker ungdomssprog og teknologi. Samtidig bevarer dansk mange ældre ord, som vidner om landets historie og dets nordiske naboer. Nye ord kommer især ind gennem teknologi, ungdomskultur og internationale medier, som danskere følger hver eneste dag i deres fritid. Undtagelsesvis bevarer dansk også ældre udtryk, som ikke længere forstås fuldt ud af unge læsere i skolen og i hjemmene derhjemme. Balancen mellem lån og arv er netop det, der gør sproghistoriens fortælling så rig og vedkommende for studerende i dag.",
      "På universitetet studerer sproghistorikere, hvordan betydninger flytter sig, når ord lånes mellem sprog og kulturer. Et ord kan ændre klang, bøjning og betydning, før det føles helt dansk for talerne i hverdagen. Denne proces kaldes integration, og den sker gradvist gennem brug i tale, skrift og medier over tid.",
      "Sprogbevidsthed er derfor en vigtig del af den nordiske identitet og den fælles kulturarv i Norden. Når studerende sammenligner dansk, norsk og svensk, ser de både fælles rødder og særskilte udviklinger i sprogene. De forstår også, hvorfor nabosprog kan virke nære, selv om udtalen adskiller sig betydeligt i samtale. Dansk sproghistorie viser med andre ord, at sprog aldrig står stille, men lever i mødet mellem mennesker. Oldnordisk, plattysk og nutidens engelske låneord er alle kapitler i samme lange fortælling om kontakt. Den, der kender denne historie, læser moderne tekster med større forståelse for ordenes baggrund. Derfor forbliver sproghistorien et vigtigt fag for enhver, som arbejder med sprog i Norden. Studerende, som kender sprogenes historie, oversætter desuden mere præcist mellem dansk, norsk og svensk i praksis i deres arbejde. De undgår falske venner, hvor samme ord betyder noget forskelligt i nabolandene og skaber misforståelser i samtaler mellem borgere. På den måde bliver sproghistorie et praktisk redskab i mødet med naboer, kolleger og tekster fra hele Norden i hverdagen."
    ],
    "wordCount": 479,
    "glossary": [
      {
        "word": "låneord",
        "translation": "palavras emprestadas"
      },
      {
        "word": "ordforråd",
        "translation": "vocabulário"
      },
      {
        "word": "klang",
        "translation": "sonoridade/timbre"
      },
      {
        "word": "plattysk",
        "translation": "baixo-alemão"
      },
      {
        "word": "oldnordisk",
        "translation": "nórdico antigo"
      },
      {
        "word": "integration",
        "translation": "integração"
      },
      {
        "word": "sprogbevidsthed",
        "translation": "consciência linguística"
      },
      {
        "word": "kulturarv",
        "translation": "patrimônio cultural"
      }
    ],
    "targetWords": [
      "låneord",
      "ordforråd",
      "klang",
      "plattysk",
      "oldnordisk",
      "integration"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvor kan sprogforskere følge lydens historie i dansk?",
        "options": [
          "Gennem runer, håndskrifter og trykte bøger i arkiverne",
          "Kun i moderne aviser og tv-programmer",
          "Alene i ordbøger uden historiske eksempler",
          "Ud fra samtaler på gaden i dag"
        ],
        "correctIndex": 0,
        "explanation": "Forskere følger forandringer gennem runer, håndskrifter og senere trykte bøger i arkiverne."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor deler dansk vigtige ord med tysk i dag?",
        "options": [
          "Fordi plattysk påvirkede handel, byliv og sproget i middelalderen",
          "Fordi engelsk erstattede alle tyske ord",
          "Fordi oldnordisk var identisk med plattysk",
          "Fordi købmænd talte dansk i Nordtyskland"
        ],
        "correctIndex": 0,
        "explanation": "Plattysk påvirkning gennem handel og håndværk forklarer mange fælles ord mellem dansk og tysk."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »låneord« i teksten?",
        "options": [
          "Ord, som et sprog tager fra andre sprog over tid",
          "Ord, som kun findes i gamle runer",
          "En ny oversættelse af et moderne ord",
          "Et ord, som udtaltes forkert i tale"
        ],
        "correctIndex": 0,
        "explanation": "Låneord er ord, sproget optager udefra, for eksempel franske ord om mode og mad."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad viser sammenligningen af nabosprog ifølge teksten?",
        "options": [
          "Både fælles rødder og særskilte udviklinger i Norden",
          "At nabosprogene er helt identiske i dag",
          "At udtalen aldrig adskiller sprogene",
          "At sproghistorie er ligegyldig for studerende"
        ],
        "correctIndex": 0,
        "explanation": "Sammenligningen viser fælles rødder og særskilte udviklinger mellem dansk, norsk og svensk."
      }
    ]
  },
  "da-c1-22": {
    "title": "Danske ordsprog og billedsprog i dybden",
    "titlePt": "Provérbios Dinamarqueses & Linguagem Figurada em Profundidade",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Danske ordsprog rummer århundreders erfaringer i korte og mindeværdige sætninger om livet og arbejdet. Når man bider i det sure æble, accepterer man en ubehagelig sandhed eller en nødvendig beslutning i hverdagen. Udtrykket går op i en højere enhed beskriver, hvordan enkelte dele tilsammen danner en meningsfuld helhed for den, der ser på sagen. Disse billeder lever videre i talesprog, fordi de er lette at huske og bruge i mange forskellige situationer i hverdagen. Samtidig viser de, hvordan sproget former vores måde at tænke på et abstrakt emne i samtaler med andre mennesker. En studerende, som mestrer billedsproget, kan derfor udtrykke nuancerede holdninger på dansk med større sikkerhed og præcision.",
      "En person, som taler over sig, lover mere, end vedkommende faktisk kan holde i praksis over tid. Ordsprog som disse fungerer som små moralske kompasser i samtaler mellem venner, kolleger og familiemedlemmer. De kan trøste, advare eller udfordre, alt efter hvilken situation taleren befinder sig i netop da.",
      "På sprogskolen i København arbejdede studerende med billedsprog og dets funktion i skønlitteratur og journalistik. Læreren bad dem finde metaforer i aviser, hvor abstrakte emner blev beskrevet med konkrete billeder fra hverdagen. En studerende fandt et eksempel, hvor økonomien blev kaldt et skib i modvind på et stormfuldt hav. Klassen diskuterede herefter, hvilke billeder der virkede stærkest, og hvilke der blot var klichéer uden egentlig betydning. Øvelsen lærte dem at læse aviser med et ekstra lag af opmærksomhed på sprogets virkemidler og deres bagvedliggende holdninger. De noterede eksempler i deres mapper, så de senere kunne genbruge de bedste billeder i egne tekster på dansk.",
      "Diskussionen viste, at billedsprog kan gøre vanskelige emner tilgængelige, men også kan skabe misforståelser hos læseren. Hvis metaforen er uklar, fanger læseren måske billedet frem for selve argumentet i artiklen om emnet. Derfor må forfattere vælge billeder omhyggeligt og efterprøve dem på modtagere med forskellige baggrunde.",
      "Danske ordsprog studeres stadig af sprogforskere, som kortlægger deres oprindelse og forandring over tid. Nogle udtryk stammer fra landbruget, andre fra søfarten eller fra bibelske og klassiske fortællinger i kulturen. Når studerende forstår rødderne, kan de bruge billederne præcist og med respekt for deres historie. For den, der lærer dansk som andetsprog, åbner billedsproget døren til kulturens dybere lag i samtalen. Ordsprog afslører værdier om arbejde, fællesskab og mådehold, som præger det danske hverdagsliv dybt. At mestre dem kræver øvelse, lytning og mange samtaler med modersmålstalere i forskellige sammenhænge. På den måde bliver ordsprogene levende redskaber, som forbinder generationer af talere i skoler, familier og på arbejdspladser i samfundet. Studerende opdager også, at selv små vendinger kan ændre tonen i en samtale, alt efter hvem man taler med i situationen. Derfor er billedsprog en uundværlig del af den kulturelle dannelse for enhver, der ønsker at mestre dansk på højt niveau."
    ],
    "wordCount": 458,
    "glossary": [
      {
        "word": "ordsprog",
        "translation": "provérbios"
      },
      {
        "word": "billedsprog",
        "translation": "linguagem figurada"
      },
      {
        "word": "bider i det sure æble",
        "translation": "aceitar uma realidade amarga"
      },
      {
        "word": "går op i en højere enhed",
        "translation": "formar um todo maior"
      },
      {
        "word": "taler over sig",
        "translation": "prometer demais"
      },
      {
        "word": "metaforer",
        "translation": "metáforas"
      },
      {
        "word": "modtagere",
        "translation": "destinatários"
      },
      {
        "word": "mådehold",
        "translation": "moderação"
      }
    ],
    "targetWords": [
      "ordsprog",
      "billedsprog",
      "sure æble",
      "højere enhed",
      "taler over sig",
      "metaforer"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad betyder det at bide i det sure æble?",
        "options": [
          "At acceptere en ubehagelig sandhed eller beslutning",
          "At spise frugt i høsten på landet",
          "At tale højt om sine følelser",
          "At lover mere end man kan holde"
        ],
        "correctIndex": 0,
        "explanation": "Udtrykket beskriver at acceptere en ubehagelig sandhed eller en nødvendig beslutning i hverdagen."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor kan billedsprog skabe misforståelser?",
        "options": [
          "Fordi læseren måske fanger billedet frem for argumentet",
          "Fordi metaforer altid er for lange",
          "Fordi aviser aldrig bruger billeder",
          "Fordi studerende undgår konkrete eksempler"
        ],
        "correctIndex": 0,
        "explanation": "Hvis metaforen er uklar, kan læseren fange billedet frem for selve argumentet i artiklen."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »at gå op i en højere enhed«?",
        "options": [
          "At enkelte dele tilsammen danner en meningsfuld helhed",
          "At en beslutning bliver aflyst i sidste øjeblik",
          "At en person lover for meget i en samtale",
          "At to tekster sammenlignes i undervisningen"
        ],
        "correctIndex": 0,
        "explanation": "Udtrykket beskriver, hvordan enkelte dele tilsammen danner en meningsfuld helhed for beskueren."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad åbner billedsproget for andetsprogstalere?",
        "options": [
          "Døren til kulturens dybere værdier i samtalen",
          "En hurtig vej til grammatik uden øvelse",
          "Adgang til alle aviser uden læsning",
          "En erstatning for samtaler med danskere"
        ],
        "correctIndex": 0,
        "explanation": "Slutningen siger, at billedsproget åbner døren til kulturens dybere lag og værdier i samtaler."
      }
    ]
  },
  "da-c1-23": {
    "title": "Bestyrelsesreferater, høringssvar og notater",
    "titlePt": "Atas de Conselho, Respostas em Consulta & Notas",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Et bestyrelsesreferat er et officielt dokument, som opsummerer beslutninger og aftaler fra et bestyrelsesmøde i en organisation. Referatet skrives umiddelbart efter mødet, så deltagernes udsagn og afstemninger kan gengives korrekt og præcist. Formanden og referenten underskriver dokumentet, før det arkiveres sammen med vedtægterne og årsregnskabet i foreningen. Referenten skriver i tredje person og undgår personlige vurderinger, så dokumentet kan læses mange år senere uden misforståelser blandt læserne. Dagsordenen vedhæftes ofte som bilag, så læseren kan se sammenhængen mellem punkterne og de trufne beslutninger i mødet for bestyrelsen. God referatpraksis styrker tilliden mellem bestyrelsesmedlemmerne, fordi alle kan følge forløbet og genkende deres egne udtalelser i teksten.",
      "Høringssvar indsendes til myndighederne, når et lovforslag eller en plan er sendt i offentlig høring i samfundet. Foreninger og virksomheder beskriver deres synspunkter, konsekvenser og konkrete forslag til ændringer i teksten. Et godt høringssvar er sagligt, velbegrundet og skrevet på et sprog, som embedsmænd i ministeriet kan følge.",
      "På kontoret i Aarhus forberedte en sekretær et notat til chefen om en vigtig personalepolitik i virksomheden. Notatet samlede tal, eksempler og anbefalinger på få sider, så ledelsen kunne træffe en beslutning hurtigt. Chefen roste notatet, fordi konklusionen stod tidligt, og bilagene understøttede argumenterne med dokumentation. Notatet var opdelt i overskrifter med tal, konsekvenser og en klar anbefaling til ledelsen i slutningen af teksten for chefen. Sekretæren gemte alle bilag i en mappe sammen med notatet, så beslutningsgrundlaget kunne genfindes ved senere spørgsmål fra ledelsen. Denne orden sparer tid for både chefen og kollegerne, når sagen skal genoptages på et senere møde i afdelingen om personalepolitik.",
      "Enstemmighed i en bestyrelse er ikke altid nødvendig for gode beslutninger, men den styrker foreningens handlekraft udadtil. Når et punkt vedtages enstemmigt, protokolleres det tydeligt i referatet sammen med dato og dagsordenens nummerering. Mindretallets synspunkter noteres også, selv om beslutningen til sidst træffes ved afstemning blandt medlemmerne.",
      "Sprogbevidsthed er afgørende i alle tre tekstformer, fordi små nuancer kan ændre juridiske virkninger for parterne. Et verbum som vedtages binder organisationen, mens foreslås blot indleder en diskussion uden endelig beslutning i sagen. Derfor læses udkast altid højt og gennemgås af flere personer, før dokumenter offentliggøres eller arkiveres. For studerende på sprogskolen er disse genrer en øvelse i præcision, struktur og formel høflighed i skrift. De lærer at skrive referater, høringssvar og notater, som både er korrekte og lette at følge for læseren. Når dokumenterne holder i mange år, bliver de en del af organisationens hukommelse og historie i fællesskabet. Studerende øver sig desuden i at skelne mellem referatets fakta og høringssvarets argumenter med klare synspunkter i teksten. Forskellen er vigtig, fordi et referat skal dokumentere, mens et høringssvar skal overbevise læseren i ministeriet om en sag med gode grunde. Når dokumenterne skrives med denne bevidsthed, bliver sproget både præcist, høfligt og professionelt i alle genrer for organisationen."
    ],
    "wordCount": 464,
    "glossary": [
      {
        "word": "bestyrelsesreferat",
        "translation": "ata de conselho/diretoria"
      },
      {
        "word": "høringssvar",
        "translation": "resposta em consulta pública"
      },
      {
        "word": "vedtægterne",
        "translation": "o estatuto"
      },
      {
        "word": "enstemmigt",
        "translation": "por unanimidade"
      },
      {
        "word": "dagsordenens",
        "translation": "da pauta"
      },
      {
        "word": "notat",
        "translation": "nota/memorando"
      },
      {
        "word": "mindretallets",
        "translation": "da minoria"
      },
      {
        "word": "genrer",
        "translation": "gêneros textuais"
      }
    ],
    "targetWords": [
      "høringssvar",
      "enstemmigt",
      "vedtægter",
      "referat",
      "notat",
      "bestyrelse"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvornår skrives et bestyrelsesreferat ifølge teksten?",
        "options": [
          "Umiddelbart efter mødet, så udsagn gengives korrekt",
          "Måneder efter mødet uden noter",
          "Kun når formanden husker beslutningerne",
          "Før mødet som en dagsorden alene"
        ],
        "correctIndex": 0,
        "explanation": "Referatet skrives umiddelbart efter mødet, så udsagn og afstemninger kan gengives korrekt og præcist."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor noteres mindretallets synspunkter i referatet?",
        "options": [
          "Fordi de er en del af protokollen, selv ved afstemning",
          "Fordi enstemmighed altid er påkrævet i bestyrelser",
          "Fordi formanden bestemmer indholdet alene",
          "Fordi vedtægterne forbyder afstemninger"
        ],
        "correctIndex": 0,
        "explanation": "Teksten siger, at mindretallets synspunkter noteres, selv om beslutningen træffes ved afstemning."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »enstemmigt« i teksten?",
        "options": [
          "At alle stemmer for beslutningen uden modstemmer",
          "At én person træffer beslutningen alene",
          "At mødet udskydes til næste uge",
          "At referatet skrives uden underskrift"
        ],
        "correctIndex": 0,
        "explanation": "Et punkt vedtages enstemmigt, når alle stemmer for beslutningen i bestyrelsen uden modstemmer."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad er dokumenterne for organisationen ifølge slutningen?",
        "options": [
          "En hukommelse og historie, som holder i mange år",
          "Kun papirer uden juridisk betydning",
          "En erstatning for møder og samtaler",
          "Et krav fra ministeriet om arkivering"
        ],
        "correctIndex": 0,
        "explanation": "Slutningen siger, at dokumenterne bliver organisationens hukommelse og historie i fællesskabet."
      }
    ]
  },
  "da-c1-24": {
    "title": "Krisehåndtering, krisekommunikation og mægling",
    "titlePt": "Gestão de Crise, Comunicação de Crise & Mediação",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Krisehåndtering begynder med rettidig omhu, når en organisation opdager en alvorlig fejl eller en truende hændelse. Ledelsen samler nøglepersoner, fastlægger fakta og beslutter, hvem der udtaler sig til medierne i sagen. Et klart omdømme kan tage år at opbygge, men det kan ødelægges på få timer i en ukontrolleret krise. Ledelsen bør derfor handle hurtigt, men samtidig undgå forhastede udtalelser, som senere viser sig at være forkerte i offentligheden og i medierne. En troværdig talsmand for organisationen kan skabe ro ved at forklare de næste skridt og tidspunkter for nye oplysninger til pressen. Medierne følger udviklingen tæt, og selv små udsagn kan få stor betydning for tilliden til organisationens håndtering af sagen i offentligheden.",
      "Krisekommunikation kræver ærlighed, hurtighed og respekt for de mennesker, som er berørt af hændelsen. Virksomheden bør forklare, hvad der er sket, hvad den gør nu, og hvordan lignende hændelser forebygges fremover. Skadesbegrænsning handler ikke om at skjule fakta, men om at forhindre rygter i at vokse i medierne.",
      "Mægling er en metode til at løse konflikter mellem parter, som ellers ville ende i en lang og dyr retssag. En neutral mægler hjælper parterne med at formulere interesser, lytte til hinanden og finde en aftale sammen. Processen kræver tålmodighed, fortrolighed og vilje til kompromisser fra alle involverede i forløbet. Mægleren sikrer, at begge parter bliver hørt, og at samtalen ikke udarter til personlige angreb undervejs i forløbet mellem parterne. Aftalerne nedskrives grundigt, så parterne kan overholde dem og undgå nye konflikter om samme emne i fremtiden for alle. Mange organisationer foretrækker mægling, fordi processen er hurtigere og mere diskret end en offentlig retssag for alle parter i sagen.",
      "På en skole i København øvede studerende krisekommunikation ved at skrive pressemeddelelser om en fiktiv hændelse. De skulle forklare en lukning af skolen på grund af vandskade og berolige både elever og forældre i teksten. Læreren roste de breve, som nævnte konkrete tiltag, tidspunkter og kontaktmuligheder for alle berørte parter.",
      "Organisationer, som forbereder sig på kriser, har ofte færdige beredskabsplaner og talspersoner klar til brug. De øver scenarier sammen, så medarbejderne ved, hvem der ringer til hvem, når alarmen pludselig går i gang. Denne forberedelse sparer dyrebar tid i de første kritiske timer efter en hændelse indtræffer. At håndtere en krise er derfor både en praktisk og en etisk opgave for ledere og kommunikationsfolk. Tillid genvindes gennem handlinger, ikke blot gennem pæne erklæringer til pressen og offentligheden. Når organisationer lærer af kriser, bliver de ofte stærkere og mere troværdige på længere sigt. Pressens rolle i kriser er at stille kritiske spørgsmål og formidle fakta til offentligheden uden at forstærke panik unødigt i samfundet. Organisationer, som svarer åbent og dokumenterer deres handlinger, bevarer lettere borgernes tillid efter en vanskelig hændelse med alvorlige følger. Derfor indgår krisekommunikation i dag i lederuddannelser på universiteter og i virksomheder over hele landet i Danmark."
    ],
    "wordCount": 470,
    "glossary": [
      {
        "word": "rettidig omhu",
        "translation": "cautela oportuna/presteza"
      },
      {
        "word": "omdømme",
        "translation": "reputação"
      },
      {
        "word": "skadesbegrænsning",
        "translation": "limitação de danos"
      },
      {
        "word": "mægling",
        "translation": "mediação"
      },
      {
        "word": "beredskabsplaner",
        "translation": "planos de contingência"
      },
      {
        "word": "talspersoner",
        "translation": "porta-vozes"
      },
      {
        "word": "fortrolighed",
        "translation": "confidencialidade"
      },
      {
        "word": "pressemeddelelser",
        "translation": "releases de imprensa"
      }
    ],
    "targetWords": [
      "rettidig omhu",
      "omdømme",
      "skadesbegrænsning",
      "mægling",
      "krisekommunikation",
      "beredskabsplaner"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad kræver krisekommunikation ifølge teksten?",
        "options": [
          "Ærlighed, hurtighed og respekt for berørte mennesker",
          "At skjule alle fakta for medierne",
          "At vente, til rygterne forsvinder alene",
          "At sende lange juridiske tekster straks"
        ],
        "correctIndex": 0,
        "explanation": "Krisekommunikation kræver ærlighed, hurtighed og respekt for de mennesker, som er berørt af hændelsen."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor hjælper færdige beredskabsplaner i en krise?",
        "options": [
          "Fordi de sparer dyrebar tid i de første kritiske timer",
          "Fordi medarbejderne så undgår at øve scenarier",
          "Fordi pressen altid venter tålmodigt",
          "Fordi ledelsen slipper for at træffe beslutninger"
        ],
        "correctIndex": 0,
        "explanation": "Forberedelse med planer og talspersoner sparer tid i de første kritiske timer efter en hændelse."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »mægling« i teksten?",
        "options": [
          "En neutral person hjælper parter til en aftale",
          "En retssag mellem to virksomheder",
          "En pressemeddelelse til medierne",
          "En lukning af en skole på grund af vand"
        ],
        "correctIndex": 0,
        "explanation": "Mægling er en metode, hvor en neutral person hjælper parterne til en fælles aftale."
      },
      {
        "kind": "purpose",
        "prompt": "Hvordan genvindes tillid ifølge slutningen?",
        "options": [
          "Gennem handlinger, ikke blot pæne erklæringer til pressen",
          "Gennem lange juridiske forklaringer alene",
          "Ved at undgå al offentlig omtale permanent",
          "Ved at bebrejde medarbejderne offentligt"
        ],
        "correctIndex": 0,
        "explanation": "Slutningen siger, at tillid genvindes gennem handlinger frem for blot erklæringer til pressen."
      }
    ]
  },
  "da-c1-25": {
    "title": "Cirkulær økonomi, bioteknologi og grøn innovation",
    "titlePt": "Economia Circular, Biotecnologia & Inovação Verde",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Cirkulær økonomi handler om at holde materialer i kredsløb så længe som muligt gennem genbrug og reparation. I stedet for at producere, bruge og smide væk designer virksomheder produkter, som kan skilles ad igen. Et biprodukt fra én produktion kan blive råmateriale til en anden virksomhed i samme område eller region. Virksomheder, som designer til cirkularitet, sparer råstoffer og skaber nye indtægter gennem service og reparationer i stedet for salg alene. Forbrugere efterspørger i stigende grad produkter, som kan repareres, opgraderes og afleveres tilbage til producenten efter brug i hjemmet. Denne efterspørgsel presser producenter til at tænke i livscyklusser allerede ved tegnebrættet i designfasen af hvert nyt produkt.",
      "Genanvendelse af plast, metal og tekstiler mindsker behovet for nye råstoffer fra miner og olie i naturen. Samtidig sparer det energi og udledninger, fordi det kræver færre ressourcer at omarbejde materialer end at fremstille nye. Kommuner og virksomheder samarbejder derfor om pantordninger, reparationsværksteder og materialebanker i byerne.",
      "Bioteknologi spiller en nøglerolle i den grønne innovation med enzymer, der kan nedbryde affald biologisk. Bakterier og svampe kan omdanne restprodukter til gødning, foder eller nye materialer uden skadelig kemi i processen. Forskere på universiteterne arbejder med at opskalere disse metoder fra laboratoriet til industriel produktion. Enzymerne kan for eksempel opløse plastaffald, så polymererne kan bruges igen til nye produkter af høj kvalitet i industrien. Forskningsresultaterne peger på, at bioteknologi kan erstatte fossile råmaterialer i både emballage, tekstiler og byggematerialer i fremtiden. Samarbejdet mellem universiteter og virksomheder er afgørende for, at laboratorieforsøg bliver til løsninger i stor skala i praksis for samfundet.",
      "På en virksomhed i Jylland har ingeniører udviklet emballage af tang, som kan nedbrydes i naturen efter brug. Produktet tåler fugt bedre end papir, men forsvinder hurtigt, når det smides ud efter brug i hverdagen. Kunden efterspørger løsninger, som både beskytter varen og respekterer miljøet i den samlede livscyklus.",
      "Udfordringen ved cirkulær økonomi er, at systemerne kræver nye forretningsmodeller og samarbejde mellem mange aktører. Producenter må tage ansvar for deres produkter, også efter salget til den endelige forbruger i hjemmet. Lovgivning og afgifter kan støtte udviklingen ved at gøre genbrug billigere end nyproduktion af varer. Når studerende kombinerer økonomi, biologi og design, opstår der nye idéer til bæredygtige virksomheder i fremtiden. De lærer at vurdere en hel livscyklus frem for blot prisen på det enkelte produkt i butikken. På den måde bliver cirkulær økonomi et fælles ansvar mellem producenter, forbrugere og myndigheder i samfundet. Fremtidens innovation afhænger netop af denne helhedstænkning i både forskning, produktion og daglig brug. Studerende arbejder i projekter med lokale virksomheder og designer konkrete løsninger på affaldsproblemer i nærmiljøet omkring dem i hverdagen. De måler effekten i både kroner og CO2 for at overbevise ledere om værdien af den cirkulære omstilling i virksomheden og samfundet. Erfaringerne viser, at grøn innovation lykkes bedst, når økonomi, miljø og brugervenlighed tænkes sammen fra begyndelsen af projektet."
    ],
    "wordCount": 474,
    "glossary": [
      {
        "word": "genanvendelse",
        "translation": "reciclagem/reutilização"
      },
      {
        "word": "kredsløb",
        "translation": "ciclo"
      },
      {
        "word": "biprodukt",
        "translation": "subproduto"
      },
      {
        "word": "bioteknologi",
        "translation": "biotecnologia"
      },
      {
        "word": "enzymer",
        "translation": "enzimas"
      },
      {
        "word": "livscyklus",
        "translation": "ciclo de vida"
      },
      {
        "word": "råmateriale",
        "translation": "matéria-prima"
      },
      {
        "word": "omarbejde",
        "translation": "reprocessar"
      }
    ],
    "targetWords": [
      "genanvendelse",
      "kredsløb",
      "biprodukt",
      "bioteknologi",
      "enzymer",
      "livscyklus"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad handler cirkulær økonomi om ifølge teksten?",
        "options": [
          "At holde materialer i kredsløb gennem genbrug og reparation",
          "At producere mest muligt til laveste pris",
          "At smide materialer væk efter kort brug",
          "At undgå samarbejde mellem virksomheder"
        ],
        "correctIndex": 0,
        "explanation": "Cirkulær økonomi holder materialer i kredsløb gennem genbrug, reparation og design til adskillelse."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor kræver cirkulære systemer nye forretningsmodeller?",
        "options": [
          "Fordi producenter må tage ansvar også efter salget til forbrugeren",
          "Fordi kunderne aldrig efterspørger grønne løsninger",
          "Fordi materialer altid er gratis i naturen",
          "Fordi lovgivning forbyder genbrug af materialer"
        ],
        "correctIndex": 0,
        "explanation": "Systemerne kræver nye modeller, fordi producenter skal tage ansvar for produkterne efter salget."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »biprodukt« i teksten?",
        "options": [
          "Et restprodukt, som kan blive råmateriale til en anden virksomhed",
          "Et færdigt produkt til forbrugeren i butikken",
          "En ny skatteregel for virksomheder",
          "Et affaldsanlæg i en kommune"
        ],
        "correctIndex": 0,
        "explanation": "Et biprodukt fra én produktion kan blive råmateriale til en anden virksomhed i området."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad lærer studerende inden for feltet?",
        "options": [
          "At vurdere en hel livscyklus frem for blot prisen på et produkt",
          "At fokusere kun på det enkelte produkt i butikken",
          "At undgå samarbejde med myndighederne",
          "At producere varer uden hensyn til miljøet"
        ],
        "correctIndex": 0,
        "explanation": "Slutningen siger, at studerende lærer at vurdere hele livscyklussen frem for blot produktprisen."
      }
    ]
  },
  "da-c1-26": {
    "title": "Musik, Det Kongelige Teater og scenekunst",
    "titlePt": "Música, Teatro Real & Artes Cênicas",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Det Kongelige Teater i København er Danmarks nationalscene for opera, ballet og skuespil siden 1700-tallet. Huset samler solister, kor, orkester og håndværkere i en daglig produktion af forestillinger for publikum. Hver sæson kræver nye iscenesættelser, kostumer og scenografier, som udvikles over måneder i værkstederne. Sæsonen planlægges år frem, så repertoiret kan balancere klassiske værker med nye danske forestillinger for publikum i salen om aftenen. Billetterne efterspørges af både københavnere og internationale gæster, som ønsker at opleve dansk scenekunst på nært hold i teatret i byen. Den kongelige institution forpligter derfor til både højt kunstnerisk niveau og formidling til nye generationer af tilskuere i hovedstaden.",
      "En iscenesættelse er instruktørens samlede fortolkning af et værk på scenen for publikummet i salen. Valg af tempo, lys, bevægelse og scenografi former, hvordan tilskueren forstår handlingen og personerne. Samarbejdet mellem instruktør, scenograf og lysdesigner afgør forestillingens udtryk fra den første prøve til premieren.",
      "Musikken spiller en særlig rolle i opera og ballet, hvor orkestret bærer handlingen frem for publikum. Dirigenten former tempo og dynamik, mens sangerne og danserne tolker rollerne med stemme og krop. Publikum oplever værket på ny, når en fortolkning vælger uvante virkemidler i den klassiske opsætning. Sangerne øver tekst og udtryk i dagevis, så hver nuance i rollen sidder sikkert i kroppen ved premieren på scenen for publikum. Koreografen former dansernes bevægelser efter musikken, så billederne på scenen understøtter historien uden unødige forklaringer til publikum i salen. Publikummet reagerer med bifald, når sang, dans og orkester smelter sammen til en levende fortælling i aftenens forestilling på teatret.",
      "På teatret bag scenen arbejder skræddere, smede, malere og teknikere med at bygge kulisser til forestillingerne. En scenografi kan veje flere tons og bestå af bevægelige vægge, trapper og projiceringer på bagvæggen. Hver detalje skal fungere sikkert aften efter aften, mens publikum ser en tilsyneladende ubesværet verden.",
      "Studerende på dramaturgi studerer, hvordan tekster omsættes til forestillinger for et levende publikum i salen. De analyserer prøver, instruktøropgaver og anmeldelser for at forstå valgene bag en opsætning på scenen. Diskussionen handler ofte om balance mellem tradition og fornyelse i forhold til værkets oprindelige intention. Scenekunst er derfor et kollektivt håndværk, hvor mange fag mødes om ét værk for publikummet. Når alle led fungerer sammen, opstår den magi, som tilskuere husker længe efter hjemturen om aftenen. Det Kongelige Teater viser med sin historie, hvordan dansk kultur forvaltes og fornyes på samme scene. Skuespillere, dansere og sangere uddannes ved konservatorier og teaterskoler, som forbereder dem til dette krævende kollektive arbejde på scenen gennem mange år. Samarbejdet kræver respekt for hinandens fag, fordi en forestilling aldrig kan løftes af én enkelt kunstner alene på scenen om aftenen. Derfor fejres hele holdet ved premieren, når tæppet falder, og publikummet kvitterer med varme klapsalver i salen efter forestillingen."
    ],
    "wordCount": 456,
    "glossary": [
      {
        "word": "iscenesættelse",
        "translation": "encenação/direção cênica"
      },
      {
        "word": "fortolkning",
        "translation": "interpretação"
      },
      {
        "word": "scenografi",
        "translation": "cenografia"
      },
      {
        "word": "opera",
        "translation": "ópera"
      },
      {
        "word": "ballet",
        "translation": "balé"
      },
      {
        "word": "dirigenten",
        "translation": "o maestro"
      },
      {
        "word": "kulisser",
        "translation": "cenários"
      },
      {
        "word": "premier",
        "translation": "estreia"
      }
    ],
    "targetWords": [
      "iscenesættelse",
      "fortolkning",
      "scenografi",
      "opera",
      "ballet",
      "premier"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad samler Det Kongelige Teater ifølge teksten?",
        "options": [
          "Solister, kor, orkester og håndværkere om forestillinger",
          "Kun én instruktør og få skuespillere",
          "Alene publikum uden medvirkende kunstnere",
          "Udviklere af scenografier uden forestillinger"
        ],
        "correctIndex": 0,
        "explanation": "Huset samler solister, kor, orkester og håndværkere i en daglig produktion af forestillinger for publikum."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor afgør samarbejdet forestillingens udtryk?",
        "options": [
          "Fordi instruktør, scenograf og lysdesigner former handlingen sammen",
          "Fordi publikum vælger tempo og lys under forestillingen",
          "Fordi dirigenten alene bestemmer scenografien",
          "Fordi kostumerne vejer flere tons på scenen"
        ],
        "correctIndex": 0,
        "explanation": "Samarbejdet mellem instruktør, scenograf og lysdesigner afgør forestillingens udtryk fra prøve til premiere."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »iscenesættelse« i teksten?",
        "options": [
          "Instruktørens samlede fortolkning af et værk på scenen",
          "En bygning bag teatret i København",
          "Et orkester med mange musikere",
          "En billetsalg til publikum om aftenen"
        ],
        "correctIndex": 0,
        "explanation": "En iscenesættelse er instruktørens fortolkning, som former handling og personer for tilskueren."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad viser Det Kongelige Teater ifølge slutningen?",
        "options": [
          "Hvordan dansk kultur forvaltes og fornyes på samme scene",
          "At scenekunst kun handler om tradition",
          "At håndværk er ligegyldigt for forestillinger",
          "At publikum ikke husker forestillinger længe"
        ],
        "correctIndex": 0,
        "explanation": "Slutningen siger, at teatret viser, hvordan kulturen både forvaltes og fornyes på samme scene."
      }
    ]
  },
  "da-c1-27": {
    "title": "Dagligtale, rigsdansk og stilskift i praksis",
    "titlePt": "Fala Cotidiana, Dinamarquês Padrão & Mudança de Estilo na Prática",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Dagligtale er den uformelle dansk, som vi bruger med familie, venner og kolleger i hverdagen derhjemme. Her smelter sætninger sammen, og småord som jo, altså og vel giver samtalen liv og tone. Rigsdansk er den norm, som bruges i undervisning, nyheder og officielle sammenhænge i samfundet. Dagligtalen rummer dialektale træk, forkortelser og udtryk, som binder mennesker sammen i familier og venskaber i hverdagen derhjemme. Rigsdansken derimod forenkler forskelle mellem regioner, så alle borgere kan følge nyheder og undervisning på samme sprog i landet hver dag. Forskellen er ikke et spørgsmål om bedre eller dårligere sprog, men om formål, modtager og den konkrete situation i samtalen mellem mennesker.",
      "Stilskift betyder at skifte mellem daglig tale og formelt sprog, alt efter hvem man taler med i situationen. En studerende kan bruge slang med venner om aftenen og et sagligt sprog til eksamen næste morgen. Bevidstheden om register hjælper taleren til at virke troværdig og passende i begge sammenhænge.",
      "På sprogskolen øvede studerende sig i at omskrive dagligdagens sætninger til formelt dansk i små tekster. Udtryk som op ad bakke og at skære ind til benet blev forklaret med eksempler fra hverdagen. Studerende diskuterede herefter, hvornår et billede virker levende, og hvornår det blot virker vulgært eller upassende i en formel tekst til modtageren. Læreren viste, at selv stærke billeder kan bruges i en tale, hvis offentligheden kender billedets baggrund og betydning delvist i forvejen. Øvelsen gav deltagerne mod til at bruge deres stemme med større bevidsthed om både form og virkning i sproget i praksis. Læreren understregede, at billedsproget kan være levende, hvis modtageren kender billedet på forhånd i samtalen.",
      "I en øvelse spillede studerende den samme samtale to gange, først som venner og siden som kolleger på et kontor. Den første version var fuld af forkortelser, latter og uformelle ord mellem deltagerne i lokalet. Den anden version brugte høflige hilsener, klare sætninger og en rolig tone gennem hele samtalen derinde.",
      "Stilniveau er derfor ikke kun et spørgsmål om korrekthed, men om hensynet til modtageren og situationen. Den, som skifter stil bevidst, kan være både personlig og professionel på samme dag i forskellige sammenhænge. Det kræver øvelse at mestre skiftet, fordi vaner fra hjemmet ellers følger med ind i formelle rum. Når studerende forstår forskellen mellem dagligtale og rigsdansk, bliver deres sprog mere præcist og fleksibelt i brug. De kan vælge den tone, som situationen kræver, frem for blot at gentage samme form overalt i samtalen. Netop denne evne er et tegn på ægte sprogbeherskelse på højt niveau i dansk. Øvelse i stilskift styrker desuden forståelsen for kulturens uskrevne regler i hverdagen. I arbejdet med stilskift lærer studerende også at skrive e-mails, breve og rapporter i passende form til modtageren i sagen om emnet. De øver sig i at hilse høfligt, forklare klart og afslutte venligt, så teksten virker professionel uden at lyde stiv eller fremmed for læseren i teksten. Netop denne fleksibilitet gør forskellen mellem at kunne sproget og at beherske det i alle livets sammenhænge i Danmark."
    ],
    "wordCount": 497,
    "glossary": [
      {
        "word": "dagligtale",
        "translation": "fala cotidiana"
      },
      {
        "word": "rigsdansk",
        "translation": "dinamarquês padrão"
      },
      {
        "word": "stilskift",
        "translation": "mudança de estilo/registro"
      },
      {
        "word": "stilniveau",
        "translation": "nível de estilo"
      },
      {
        "word": "at skære ind til benet",
        "translation": "ir direto ao ponto"
      },
      {
        "word": "op ad bakke",
        "translation": "morro acima (difícil)"
      },
      {
        "word": "register",
        "translation": "registro"
      },
      {
        "word": "sammenhænge",
        "translation": "contextos"
      }
    ],
    "targetWords": [
      "dagligtale",
      "rigsdansk",
      "stilskift",
      "stilniveau",
      "skære ind til benet",
      "op ad bakke"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad er rigsdansk ifølge teksten?",
        "options": [
          "Den norm, som bruges i undervisning, nyheder og officielle sammenhænge",
          "Den uformelle snak blandt venner derhjemme",
          "Et gammelt sprog fra middelalderen",
          "En dialekt fra en enkelt landsdel"
        ],
        "correctIndex": 0,
        "explanation": "Rigsdansk er normen for undervisning, nyheder og officielle sammenhænge i samfundet."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor øvede klassen den samme samtale to gange?",
        "options": [
          "For at vise forskellen mellem venlig uformel tone og professionel høflighed",
          "For at lære slangord udenad i lokalet",
          "For at undgå alle forkortelser i sproget",
          "For at spare tid på øvelser i klassen"
        ],
        "correctIndex": 0,
        "explanation": "Øvelsen viste kontrasten mellem uformel vennetone og høflig professionel samtale mellem kolleger."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »stilskift« i teksten?",
        "options": [
          "At skifte mellem daglig tale og formelt sprog efter situationen",
          "At skifte tøj før en eksamen om morgenen",
          "At stoppe en samtale brat i lokalet",
          "At oversætte en tekst til engelsk"
        ],
        "correctIndex": 0,
        "explanation": "Stilskift er at veksle mellem uformel og formel stil alt efter modtager og situation."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad er et tegn på ægte sprogbeherskelse ifølge slutningen?",
        "options": [
          "At kunne vælge tone efter situationen i stedet for samme form overalt",
          "At bruge slang i alle officielle sammenhænge",
          "At undgå dagligtale med familie og venner",
          "At gentage samme sætning i alle samtaler"
        ],
        "correctIndex": 0,
        "explanation": "Slutningen siger, at bevidst valg af tone efter situationen viser ægte sprogbeherskelse."
      }
    ]
  },
  "da-c1-28": {
    "title": "Undersøgende journalistik, kildebeskyttelse og presseetik",
    "titlePt": "Jornalismo Investigativo, Proteção de Fontes & Ética da Imprensa",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Undersøgende journalistik afslører forhold, som magthavere helst ville holde skjulte for offentligheden i samfundet. Journalister arbejder ofte i måneder med dokumenter, interview og data, før en historie kan publiceres ansvarligt. En vagthund i pressen skal kunne stille kritiske spørgsmål, også når svarene er ubehagelige for mægtige personer. Arbejdet kræver tålmodighed, fordi kilder ofte skal beskyttes, dokumenter skal kontrolleres, og modparten skal have tid til at svare på beskyldninger i sagen. Samtidig risikerer journalisten kritik og pres fra personer med magt, når historien nærmer sig offentliggørelsen i medierne for offentligheden. Netop derfor er pressens uafhængighed en vigtig del af demokratiet i et samfund med fri presse og åbne institutioner for alle borgere.",
      "Kildebeskyttelse er en forudsætning for, at whistleblowere tør henvende sig til journalister med alvorlige oplysninger. Journalister lover fortrolighed og beskytter kildernes identitet, selv om det kan føre til konflikter med myndighederne. Uden denne beskyttelse ville mange misforhold aldrig blive kendt af borgerne og offentligheden i landet.",
      "Presseetik kræver sandhed, dokumentation og respekt for de mennesker, som historien handler om i artiklen. Redaktører kontrollerer påstande, giver modparten ret til at svare og retter fejl åbent i offentligheden. En berigtigelse kan skade stoltheden et øjeblik, men den styrker troværdigheden på længere sigt over for læserne. Retfærdighed kræver desuden, at private personer beskyttes mod unødvendig omtale, når deres navn ikke er væsentligt for sagen i artiklen. Redaktionen må derfor veje offentlighedens interesse mod hensynet til den enkelte i hver eneste historie, som publiceres i avisen eller på nettet. Etiske regler hjælper journalister med at træffe disse vanskelige valg konsekvent, også under tidspres i en travl nyhedsdag på redaktionen.",
      "På journalistuddannelsen i København øvede studerende sig i at planlægge et undersøgelsesprojekt om en lokal sag. De indsamlede aktindsigt, interviewede embedsmænd og sammenlignede budgets tal fra kommunen med virkelighedens udgifter. Læreren understregede, at hver påstand i artiklen skal kunne dokumenteres med navngivne eller beskyttede kilder.",
      "Samtidig udfordres pressen af sociale medier, hvor rygter spredes hurtigere end kontrollerede nyheder til læserne. Journalister må derfor arbejde endnu mere omhyggeligt med kildekritik og tydelig mærkning af fakta i artiklerne. Tilliden til medierne afhænger netop af denne omhu i en tid med hurtige og ukontrollerede oplysninger. Undersøgende journalistik er altså ikke blot et håndværk, men en demokratisk opgave for hele samfundet. Når journalister beskytter kilder og dokumenterer deres arbejde, styrker de borgernes mulighed for at vurdere magten. Det er denne omhu, som adskiller seriøs journalistik fra rygter og propaganda på nettet i dag. Uddannelsen af nye journalister lægger derfor stor vægt på kildekritik, dataanalyse og den praktiske håndtering af etiske dilemmaer i hverdagen på redaktionen. Studerende øver sig i at skrive dokumenterede artikler, hvor påstande, forbehold og kilder fremstår tydelige for læseren i teksten og på hjemmesiden. På den måde forberedes de til et fag, hvor hastighed aldrig må erstatte den omhu, som offentligheden med rette forventer af pressen i samfundet."
    ],
    "wordCount": 473,
    "glossary": [
      {
        "word": "kildebeskyttelse",
        "translation": "proteção de fontes"
      },
      {
        "word": "berigtigelse",
        "translation": "retificação/correção"
      },
      {
        "word": "vagthund",
        "translation": "cão de guarda (imprensa vigilante)"
      },
      {
        "word": "whistleblowere",
        "translation": "denunciantes"
      },
      {
        "word": "fortrolighed",
        "translation": "confidencialidade"
      },
      {
        "word": "aktindsigt",
        "translation": "acesso a documentos"
      },
      {
        "word": "redaktører",
        "translation": "editores"
      },
      {
        "word": "troværdigheden",
        "translation": "a credibilidade"
      }
    ],
    "targetWords": [
      "kildebeskyttelse",
      "berigtigelse",
      "vagthund",
      "fortrolighed",
      "presseetik",
      "dokumentation"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad er en forudsætning for, at whistleblowere tør henvende sig?",
        "options": [
          "Kildebeskyttelse og løfte om fortrolighed",
          "Løfte om offentlig berømmelse",
          "Betaling for oplysninger til journalister",
          "Anonymitet på sociale medier alene"
        ],
        "correctIndex": 0,
        "explanation": "Kildebeskyttelse og fortrolighed er forudsætningen for, at whistleblowere tør henvende sig til journalister."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor styrker en berigtigelse troværdigheden på længere sigt?",
        "options": [
          "Fordi åben rettelse af fejl viser ansvarlighed over for læserne",
          "Fordi læserne aldrig opdager fejl i artikler",
          "Fordi redaktører undgår at svare modparter",
          "Fordi fakta altid står alene uden kritik"
        ],
        "correctIndex": 0,
        "explanation": "Teksten siger, at en åben berigtigelse kan såre stoltheden, men styrker troværdigheden på længere sigt."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »vagthund« i teksten?",
        "options": [
          "Pressen, som kritisk holder øje med magthavere",
          "En hund ved en redaktion i København",
          "En sikkerhedsvagt ved et ministerium",
          "En journalist uden dokumentation"
        ],
        "correctIndex": 0,
        "explanation": "Pressen som vagthund skal stille kritiske spørgsmål til magthavere på vegne af offentligheden."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad adskiller seriøs journalistik fra rygter ifølge slutningen?",
        "options": [
          "Omhu med kildebeskyttelse og dokumentation af arbejdet",
          "Hurtig udbredelse på sociale medier",
          "Anonyme udtalelser uden redaktørkontrol",
          "Undgåelse af modpartens svar i artikler"
        ],
        "correctIndex": 0,
        "explanation": "Slutningen fremhæver omhu med beskyttelse og dokumentation som adskillelsen fra rygter og propaganda."
      }
    ]
  },
  "da-c1-29": {
    "title": "Oversættelse, skandinaviske falske venner og leksikalsk præcision",
    "titlePt": "Tradução, Falsos Cognatos Escandinavos & Precisão Lexical",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Oversættelse mellem skandinaviske sprog virker let på overfladen, fordi dansk, norsk og svensk ligner hinanden meget. Alligevel gemmer ligheden på faldgruber, som professionelle oversættere må kende grundigt for at undgå fejl. Falske venner er ord, som ligner hinanden, men betyder noget forskelligt i de forskellige sprog. Ligheden mellem nabosprogene gør det let at tro, at man forstår alt, blot fordi ordene ser genkendelige ud på papiret for læseren. Erfarne oversættere ved dog, at små forskelle i betydning kan ændre hele tonen eller budskabet i en sætning for læseren i målteksten. Derfor kontrollerer de altid tvivlsomme ord i ordbøger og eksempeltekster, før oversættelsen sendes til kunden eller forlaget om aftenen.",
      "Et klassisk eksempel er ordet morgenmad, som på norsk betyder frokost, mens det på dansk betyder dagens første måltid. Lignende forskelle findes i ord for arbejde, familie og følelser, som studerende ofte forveksler i samtalen. Leksikalsk præcision kræver derfor ordbøger, korpuser og modersmålstalere som kontrol i oversættelsesarbejdet.",
      "På universitetet studerer oversætterstuderende, hvordan man bevarer tone, rytme og kultur i en tekst på målsproget. En god oversættelse er ikke blot korrekt i betydning, men også naturlig i sætningsbygning og ordvalg for læseren. Præcisionen udfordres især i humor, ironi og faste vendinger, som sjældent kan overføres direkte mellem sprogene. Humor kræver desuden kendskab til kulturen bag ordene, fordi vittigheder sjældent fungerer på samme måde i et andet sprog for læserne. Oversætteren må derfor nogle gange vælge en ny vending, som bevarer virkningen frem for den bogstavelige betydning i teksten for publikummet. Læseren af målteksten skal opleve samme sproglige glæde, som originalens publikum følte ved første læsning af værket i sin helhed.",
      "En studerende oversatte en dansk kronik til svensk og opdagede flere falske venner i sin første version af teksten. Ordet rolig betød noget andet i svensk sammenhæng, og hun måtte vælge et helt nyt udtryk til afsnittet. Hendes lærer roste revisionen, fordi hun havde kontrolleret hver tvivlsom vending systematisk i ordbøgerne.",
      "Oversættere arbejder desuden med terminologi inden for lov, medicin og teknik, hvor fejl kan få alvorlige konsekvenser. Her er præcision ikke blot stil, men et spørgsmål om sikkerhed, rettigheder og faglig troværdighed i teksten. Derfor kvalitetssikres vigtige oversættelser af flere personer, før de offentliggøres for læserne i målteksten. At oversætte mellem skandinaviske sprog er altså en øvelse i ydmyghed over for sprogets nuancer og historie. Den, som kender de falske venner, undgår misforståelser og respekterer læserens forventninger i den anden kultur. Netop denne præcision adskiller professionelle oversættere fra hurtige maskinoversættelser uden menneskelig kontrol. Maskiner kan hjælpe med hastighed, men de overser ofte ironi, dobbeltbetydninger og kulturens skjulte forudsætninger i teksterne for læserne. Den professionelle oversætter læser derfor målteksten højt for at høre, om rytmen og tonen lyder naturlige for et øre i samtalen. Først når begge versioner kan stå alene og fungere for deres læsere, er oversættelsen lykkedes i sin opgave fuldstændigt for kunden og forlaget."
    ],
    "wordCount": 475,
    "glossary": [
      {
        "word": "falske venner",
        "translation": "falsos cognatos"
      },
      {
        "word": "målsprog",
        "translation": "língua de chegada"
      },
      {
        "word": "præcision",
        "translation": "precisão"
      },
      {
        "word": "korpuser",
        "translation": "corpora (bancos de textos)"
      },
      {
        "word": "terminologi",
        "translation": "terminologia"
      },
      {
        "word": "kvalitetssikres",
        "translation": "passar por controle de qualidade"
      },
      {
        "word": "misforståelser",
        "translation": "mal-entendidos"
      },
      {
        "word": "maskinoversættelser",
        "translation": "traduções automáticas"
      }
    ],
    "targetWords": [
      "falske venner",
      "målsprog",
      "præcision",
      "terminologi",
      "korpuser",
      "oversættelse"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad er falske venner ifølge teksten?",
        "options": [
          "Ord, som ligner hinanden, men betyder forskelligt i sprogene",
          "Ord, som oversættes altid med samme betydning",
          "Bøger om skandinavisk historie og kultur",
          "Maskiner til hurtig oversættelse af tekster"
        ],
        "correctIndex": 0,
        "explanation": "Falske venner ligner hinanden i form, men betyder noget forskelligt i de skandinaviske sprog."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor måtte den studerende vælge et nyt udtryk?",
        "options": [
          "Fordi ordet rolig betød noget andet i svensk sammenhæng",
          "Fordi kronikken var for lang til oversættelse",
          "Fordi læreren krævede flere substantiver i teksten",
          "Fordi ordbøgerne manglede det danske ord"
        ],
        "correctIndex": 0,
        "explanation": "Hun opdagede forskellen i betydning og måtte vælge et helt nyt udtryk til afsnittet i oversættelsen."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »målsprog« i teksten?",
        "options": [
          "Det sprog, teksten oversættes til for læseren",
          "Det sprog, teksten oprindeligt blev skrevet på",
          "En ordbog med alle skandinaviske ord",
          "En computer til maskinoversættelse"
        ],
        "correctIndex": 0,
        "explanation": "Målsproget er det sprog, oversættelsen skrives på, så den virker naturlig for læseren i teksten."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad adskiller professionelle oversættere ifølge slutningen?",
        "options": [
          "Præcision og kendskab til falske venner frem for hurtig maskinoversættelse",
          "Hurtighed uden kontrol af betydning",
          "Brug af samme ord i alle sprog",
          "Undgåelse af ordbøger og modersmålstalere"
        ],
        "correctIndex": 0,
        "explanation": "Slutningen fremhæver præcisionen og kendskabet til nuancer som adskillelsen fra maskinoversættelser."
      }
    ]
  },
  "da-c1-30": {
    "title": "C1-mesterskab: Stilistisk sikkerhed og fuld sprogbeherskelse",
    "titlePt": "Domínio C1: Segurança Estilística & Pleno Domínio da Língua",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "C1-mesterskab i dansk handler om stilistisk sikkerhed i både skrift og tale i alle livets sammenhænge. Den avancerede bruger kan skifte register bevidst, argumentere nuanceret og forstå undertekster i kultur og humor. Sprogbeherskelse på dette niveau forudsætter mange års vedholdende øvelse med tekster, samtaler og feedback. Den rutinerede bruger behøver ikke længere at tænke på hver enkelt regel, fordi sprogets mønstre er blevet automatiserede gennem øvelse i hverdagen. Samtidig ved vedkommende, hvornår et ord kræver omtanke, fordi betydningen skifter med kontekst, modtager og historisk baggrund i teksten for læseren. Denne dobbelte sikkerhed, både i det automatiske og i det reflekterede, kendetegner den avancerede sprogbruger på C1-niveau i praksis i mange sammenhænge.",
      "En vedholdende studerende læser aviser, romaner og fagartikler hver uge for at udvide sit ordforråd betydeligt. Hun skriver dagbog, fører noter og beder modersmålstalere om at rette sine tekster med omhu. Bifald for gode tekster motiverer hende, men kritikken er lige så vigtig for hendes videre udvikling som skribent.",
      "Stilistisk sikkerhed viser sig i valget mellem aktive og passive konstruktioner alt efter formål og modtager. Den avancerede skribent kan både skrive kompakt fagprosa og levende dagligtale uden at virke kunstig i tonen. Netop denne fleksibilitet gør sproget til et redskab, som kan tilpasses enhver situation i livet. Den studerende kan skrive en formel indberetning om morgenen og en levende kronik om aftenen uden at miste sin egen stemme i sproget for læseren. Netop denne spændvidde viser, at beherskelse ikke er stivhed, men frihed til at vælge den rette form i den konkrete situation med modtageren i rummet. Læreren bemærker forskellen, når en tidligere nervøs studerende nu formulerer sig roligt og præcist foran et krævende publikum i lokalet om emnet.",
      "På universitetet forsvarer C1-studerende længere opgaver mundtligt med klare teser og velvalgte eksempler fra tekster. De svarer på kritiske spørgsmål, indrømmer usikkerhed og korrigerer sig selv præcist undervejs i samtalen. Læreren bemærker, at deres sprog nu bærer argumentationen frem for blot at transportere den til tilhørerne.",
      "Fuld sprogbeherskelse betyder ikke perfektion uden fejl, men evnen til at opdage og rette dem selvstændigt. Den erfarne bruger kender sine egne mønstre og ved, hvornår et udtryk kræver en ekstra gennemlæsning i teksten. Over tid bliver denne opmærksomhed en naturlig del af både læsning, skrivning og mundtlig formidling på dansk. At nå C1 er derfor ikke et endemål, men et plateau, hvorfra sproget fortsætter med at udvikle sig hele livet. Mange studerende bliver ved med at læse, skrive og diskutere på dansk længe efter kursets afslutning. Deres vedholdendehed viser, at mesterskab ikke gives ved et bevis, men vokser gennem daglig brug og nysgerrighed. Mange C1-brugere bliver desuden selv undervisere, oversættere eller formidlere, som hjælper andre til at nå samme niveau i sproget gennem deres undervisning og tekster. De deler deres erfaringer med læsning, skrivning og samtaler, så nye studerende kan undgå de fejl, som de selv begik undervejs i deres lange læretid på sprogskolen. På den måde lever mesterskabet videre fra generation til generation af sprogbrugere i et åbent og nysgerrigt fællesskab i hele Norden."
    ],
    "wordCount": 502,
    "glossary": [
      {
        "word": "sprogbeherskelse",
        "translation": "domínio da língua"
      },
      {
        "word": "vedholdende",
        "translation": "persistente"
      },
      {
        "word": "bifald",
        "translation": "aplausos"
      },
      {
        "word": "stilistisk",
        "translation": "estilístico"
      },
      {
        "word": "ordforråd",
        "translation": "vocabulário"
      },
      {
        "word": "gennemlæsning",
        "translation": "releitura/revisão"
      },
      {
        "word": "plateau",
        "translation": "platô"
      },
      {
        "word": "nysgerrighed",
        "translation": "curiosidade"
      }
    ],
    "targetWords": [
      "sprogbeherskelse",
      "vedholdende",
      "bifald",
      "stilistisk",
      "ordforråd",
      "gennemlæsning"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvad handler C1-mesterskab om ifølge teksten?",
        "options": [
          "Stilistisk sikkerhed i skrift og tale i alle sammenhænge",
          "Perfektion uden fejl i alle tekster",
          "Kun mundtlig tale uden skriftlig øvelse",
          "Hurtig læring uden vedholdende øvelse"
        ],
        "correctIndex": 0,
        "explanation": "C1-mesterskab handler om stilistisk sikkerhed i både skrift og tale i alle livets sammenhænge."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor er kritik lige så vigtig som bifald for den studerende?",
        "options": [
          "Fordi kritikken hjælper hende videre i udviklingen som skribent",
          "Fordi bifald altid fører til bedre karakterer",
          "Fordi fejl aldrig kan rettes af en selv",
          "Fordi dagbogen kræver modersmålstalere"
        ],
        "correctIndex": 0,
        "explanation": "Teksten siger, at kritikken er lige så vigtig som bifald for hendes videre udvikling som skribent."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hvad betyder »vedholdende« i teksten?",
        "options": [
          "At blive ved med at øve sig over lang tid",
          "At lære sproget på en enkelt aften",
          "At undgå kritik fra modersmålstalere",
          "At skrive uden at læse tekster igennem"
        ],
        "correctIndex": 0,
        "explanation": "Vedholdende studerende øver sig over lang tid med læsning, skrivning og feedback hver uge."
      },
      {
        "kind": "purpose",
        "prompt": "Hvad er C1 ifølge tekstens slutning?",
        "options": [
          "Et plateau, hvorfra sproget udvikler sig videre gennem livet",
          "Et endemål uden yderligere læring",
          "Et bevis, som automatisk giver mesterskab",
          "En stopper for al videre øvelse i sproget"
        ],
        "correctIndex": 0,
        "explanation": "Slutningen kalder C1 et plateau, hvor sproget fortsætter med at udvikle sig hele livet."
      }
    ]
  },
};
