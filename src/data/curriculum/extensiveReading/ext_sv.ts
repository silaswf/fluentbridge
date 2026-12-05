/**
 * @file src/data/curriculum/extensiveReading/ext_sv.ts
 * @description F5 (Wave D) — Leitura extensiva autoral em sueco (B1/B2/C1): 1 passagem por unidade com 3-5 parágrafos conectados, wordCount real, glossário (8, tradução PT), targetWords verbatim e 4 questões (literal, inference, vocab_in_context, purpose) em sueco respondíveis a partir do texto.
 * @exports EXTENSIVE_READING_SV, ExtensiveReadingData
 */
import type { ExtensiveReadingStep } from '../../../types/learning';

/** Conteúdo autoral de `extensive_reading` (sem `id`/`type`, preenchidos pelo merge). */
export type ExtensiveReadingData = Omit<ExtensiveReadingStep, 'id' | 'type'>;

export const EXTENSIVE_READING_SV: Record<string, ExtensiveReadingData> = {
  "sv-b1-1": {
    "title": "BIFF-regeln i bisatser",
    "titlePt": "A Regra BIFF (Orações Subordinadas)",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "När Anna började på SFI i Uppsala trodde hon att svensk ordföljd var enkel. Hon skrev: Jag har inte kaffe hemma, men också: eftersom jag inte har kaffe. Läraren log och sa: Eftersom du redan har hittat regeln, så kan du den!",
      "Regeln kallas BIFF: bisatsfaktor kommer före verbet. I en huvudsats säger man Jag dricker aldrig kaffe på kvällen. I en bisats flyttas aldrig fram: ... eftersom jag aldrig dricker kaffe på kvällen. Faktorerna är små ord som inte, aldrig, alltid, ofta och kanske.",
      "Trots att det kändes konstigt först, började Anna lyssna efter mönstret. Fastän hon var trött, repeterade hon varje kväll innan hon somnade. Hon märkte att hon vanligtvis sa rätt utan att tänka när hon pratade, men skrev fel när hon skrev.",
      "En vecka senare blev tåget inställt. Hon skrev till sin kompis: Jag kommer sent, eftersom tåget är inställt. Kompisen svarade: Jag väntar, fastän jag inte hinner äta först. Anna skrattade: nu använder jag regeln utan att tänka på den!"
    ],
    "wordCount": 165,
    "glossary": [
      {
        "word": "bisats",
        "translation": "oração subordinada"
      },
      {
        "word": "huvudsats",
        "translation": "oração principal"
      },
      {
        "word": "ordföljd",
        "translation": "ordem das palavras"
      },
      {
        "word": "lärare",
        "translation": "professor"
      },
      {
        "word": "tåg",
        "translation": "trem"
      },
      {
        "word": "inställt",
        "translation": "cancelado"
      },
      {
        "word": "mönster",
        "translation": "padrão"
      },
      {
        "word": "repetera",
        "translation": "repetir"
      }
    ],
    "targetWords": [
      "eftersom",
      "inte",
      "aldrig",
      "alltid",
      "trots att",
      "fastän",
      "innan",
      "inställt"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad betyder BIFF enligt texten?",
        "options": [
          "Bisatsfaktor kommer före verbet",
          "Bisatsen börjar alltid med verbet",
          "Huvudsatsen har ingen faktor",
          "Faktorn står alltid sist i meningen"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att regeln kallas BIFF: bisatsfaktor kommer före verbet."
      },
      {
        "kind": "inference",
        "prompt": "Varför skrev Anna rätt när hon pratade men fel när hon skrev?",
        "options": [
          "Hon hade hört mönstret så mycket att det gick automatiskt i tal",
          "Hon kunde inte regeln alls",
          "Hon skrev aldrig fel",
          "Hon pratade inte svenska"
        ],
        "correctIndex": 0,
        "explanation": "Hon märkte att hon sa rätt utan att tänka när hon pratade, men skrev fel i skrift."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'inställt' i texten?",
        "options": [
          "Något som inte går som planerat",
          "Något som är städat",
          "Något som är billigt",
          "Något som är glatt"
        ],
        "correctIndex": 0,
        "explanation": "Tåget blev inställt, alltså det gick inte."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att förklara BIFF-regeln med exempel",
          "Att sälja tågbiljetter",
          "Att beskriva Uppsala",
          "Att kritisera SFI"
        ],
        "correctIndex": 0,
        "explanation": "Texten förklarar regeln och visar exempel i en liten berättelse."
      }
    ]
  },
  "sv-b1-2": {
    "title": "Tycker, tror eller tänker?",
    "titlePt": "Tycker vs. Tror vs. Tänker",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "På lunchen frågade Sara: Vad tycker du om den nya filmen? Jag tycker att den var bra, sa Jonas. Jag tror att min syster skulle älska den. Sara skrattade: Du säger alltid tror, men du menar tycka!",
      "Skillnaden är liten men viktig. Att tycka är att ha en åsikt: Jag tycker att kaffet är gott. Att tro är att vara osäker eller att ha en övertygelse: Jag tror att det regnar i morgon. Att tänka handlar om tanken eller planen: Jag tänker på dig, och Jag tänker resa i sommar.",
      "Jonas höll med om att det var förvirrande. Han hade dessutom svårt att bestämma sig. Sara hade en poäng, men han var tveksam: Han hann inte lära sig skillnaden förra veckan. Hon föreslog att de skulle öva tillsammans en kvart varje dag.",
      "Inför semestern gjorde de en övning. Sara packade en resväska och frågade: Vad tror du att vi glömt? Jonas svarade: Jag tycker att vi har allt. Sedan la han till: Jag tänker ta med en extra bok. Nu var skillnaden tydlig, även för honom."
    ],
    "wordCount": 176,
    "glossary": [
      {
        "word": "åsikt",
        "translation": "opinião"
      },
      {
        "word": "osäker",
        "translation": "inseguro"
      },
      {
        "word": "övertygelse",
        "translation": "convicção"
      },
      {
        "word": "förvirrande",
        "translation": "confuso"
      },
      {
        "word": "tveksam",
        "translation": "hesitante"
      },
      {
        "word": "semester",
        "translation": "férias"
      },
      {
        "word": "resväska",
        "translation": "mala"
      },
      {
        "word": "skillnad",
        "translation": "diferença"
      }
    ],
    "targetWords": [
      "tycker",
      "tror",
      "tänker",
      "höll med",
      "poäng",
      "tveksam",
      "hann inte",
      "resväska"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad betyder 'att tycka' enligt texten?",
        "options": [
          "Att ha en åsikt",
          "Att planera en resa",
          "Att vara osäker",
          "Att glömma något"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att att tycka är att ha en åsikt."
      },
      {
        "kind": "inference",
        "prompt": "Varför skrattade Sara åt Jonas?",
        "options": [
          "Han sa 'tror' när han menade 'tycker'",
          "Han hade ingen åsikt",
          "Han glömde sin resväska",
          "Han talade för snabbt"
        ],
        "correctIndex": 0,
        "explanation": "Sara sa att han alltid säger tror men menar tycka."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'tveksam' i texten?",
        "options": [
          "Osäker på om något är rätt",
          "Mycket glad",
          "Säker och snabb",
          "Trött på morgonen"
        ],
        "correctIndex": 0,
        "explanation": "Jonas var tveksam, alltså osäker."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att visa skillnaden mellan tycka, tro och tänka",
          "Att sälja en resväska",
          "Att beskriva en lunchrestaurang",
          "Att lära ut engelska ord"
        ],
        "correctIndex": 0,
        "explanation": "Texten förklarar och övar de tre verben."
      }
    ]
  },
  "sv-b1-3": {
    "title": "Passiv form och deponensverb",
    "titlePt": "Voz Passiva (-s, bli) & Verbos Depoentes",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Hej! Jag heter Lina och jag flyttade till Göteborg för ett år sedan. Första veckan kände jag mig vilsen. Dörren stängdes klockan nio, och jag hann knappt hem från jobbet. Jag hoppades att allt skulle bli lättare, och jag mindes min systers ord: Du kommer att trivas!",
      "Det tog tid, men sakta hände något. Ett beslut fattades i förrådet: vi skulle börja träffas i trapphuset varje fredag. Alla ville lyckas med att lära känna varandra. Mellan oss blev det snabbt trevligt. Nu stör ingen om någon glömmer nyckeln: vi hjälps åt.",
      "Passiv form används när det viktiga är vad som händer, inte vem som gör det. Man säger dörren stängs eller dörren blir stängd. Deponensverb har en -s-form men betyder aktivt: jag lyckas, jag trivs, jag minns, jag hoppas. De kan inte göras om till aktiv form.",
      "I går packade jag min resväska och tog tåget till flygplatsen. Biljetten hade bokats sent, eftersom jag varit sjuk. Men jag lyckades komma med, och jag trivdes redan innan planet lyfte. Klockan var bara sex på morgonen, men jag log."
    ],
    "wordCount": 177,
    "glossary": [
      {
        "word": "deponensverb",
        "translation": "verbo depoente"
      },
      {
        "word": "förråd",
        "translation": "depósito"
      },
      {
        "word": "trapphus",
        "translation": "escada do prédio"
      },
      {
        "word": "lyckas",
        "translation": "conseguir"
      },
      {
        "word": "trivas",
        "translation": "sentir-se bem"
      },
      {
        "word": "minnas",
        "translation": "lembrar-se"
      },
      {
        "word": "hoppas",
        "translation": "esperar"
      },
      {
        "word": "vilsen",
        "translation": "perdido"
      }
    ],
    "targetWords": [
      "stängdes",
      "hoppades",
      "mindes",
      "trivas",
      "fattades",
      "lyckas",
      "trivs",
      "minns"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad hände i förrådet enligt texten?",
        "options": [
          "Ett beslut fattades om att träffas i trapphuset",
          "Dörren stängdes klockan nio",
          "Lina flyttade till Uppsala",
          "Alla flyttade ut"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att ett beslut fattades i förrådet: de skulle träffas i trapphuset."
      },
      {
        "kind": "inference",
        "prompt": "Varför hann Lina knappt hem första veckan?",
        "options": [
          "Dörren stängdes klockan nio",
          "Tåget var inställt",
          "Hon hade ingen nyckel",
          "Hon bodde i förrådet"
        ],
        "correctIndex": 0,
        "explanation": "Dörren stängdes klockan nio och hon hann knappt hem från jobbet."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad kännetecknar ett deponensverb?",
        "options": [
          "Det har -s-form men betyder aktivt",
          "Det kan alltid bli passivt",
          "Det saknar betydelse",
          "Det används bara i förråd"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att deponensverb har -s-form men betyder aktivt och inte kan göras om till aktiv form."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att förklara passiv form och deponensverb med exempel",
          "Att berätta om flygplatsen",
          "Att sälja en resväska",
          "Att kritisera grannarna"
        ],
        "correctIndex": 0,
        "explanation": "Texten förklarar passiv och deponens och visar exempel i berättelsen."
      }
    ]
  },
  "sv-b1-4": {
    "title": "Personnummer, BankID och Swish",
    "titlePt": "BankID, Swish & Vida Burocrática",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "När Marco kom till Sverige var det första han gjorde att ansöka om personnummer. Först gick han till Skatteverket med passet. Sedan fick han vänta hemma på ett brev. Personalen sa: När brevet kommer kan du hämta ut ditt BankID.",
      "BankID är som en digital nyckel. Med det godkänner man tjänster på nätet. En myndighet skickar en blankett, och man signerar den digitalt. Swish används för att skicka pengar mellan vänner: man betalar en räkning och mottagaren får ett meddelande direkt.",
      "Marco tyckte att systemet var smart men krångligt i början. Han glömde ofta sitt lösenord. Eftersom han inte ville stå i kö igen, skrev han ner allt i en liten bok. Notan från banken var dessutom svår att förstå, med många små avgifter.",
      "En kväll betalade han sin första faktura själv. Han kände sig stolt. Grannen sa: Välkommen till Sverige! Nu är du en del av systemet. Marco skrattade och svarade: Nästa gång lär jag min bror att göra samma sak."
    ],
    "wordCount": 162,
    "glossary": [
      {
        "word": "personnummer",
        "translation": "número pessoal de identidade"
      },
      {
        "word": "myndighet",
        "translation": "órgão público"
      },
      {
        "word": "blankett",
        "translation": "formulário"
      },
      {
        "word": "räkning",
        "translation": "conta/fatura"
      },
      {
        "word": "godkänna",
        "translation": "aprovar"
      },
      {
        "word": "hämta ut",
        "translation": "retirar"
      },
      {
        "word": "lösenord",
        "translation": "senha"
      },
      {
        "word": "avgift",
        "translation": "taxa"
      }
    ],
    "targetWords": [
      "personnummer",
      "ansöka",
      "myndighet",
      "blankett",
      "godkänner",
      "räkning",
      "hämta ut",
      "notan"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad gjorde Marco först när han kom till Sverige?",
        "options": [
          "Han ansökte om personnummer",
          "Han köpte en bil",
          "Han öppnade ett kafé",
          "Han flyttade tillbaka"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att det första han gjorde var att ansöka om personnummer."
      },
      {
        "kind": "inference",
        "prompt": "Varför skrev Marco ner allt i en liten bok?",
        "options": [
          "Han ville slippa stå i kö igen",
          "Han gillade att skriva",
          "Boken var en gåva",
          "Banken krävde det"
        ],
        "correctIndex": 0,
        "explanation": "Eftersom han inte ville stå i kö igen skrev han ner allt."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad används Swish till enligt texten?",
        "options": [
          "Att skicka pengar mellan vänner",
          "Att ansöka om pass",
          "Att läsa nyheter",
          "Att boka tåg"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att Swish används för att skicka pengar mellan vänner."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att beskriva digitala tjänster och myndigheter i Sverige",
          "Att förklara svenska maträtter",
          "Att sälja BankID",
          "Att kritisera Skatteverket"
        ],
        "correctIndex": 0,
        "explanation": "Texten beskriver personnummer, BankID, Swish och den svenska byråkratin."
      }
    ]
  },
  "sv-b1-5": {
    "title": "Partikelverb i vardag och jobb",
    "titlePt": "Verbos com Partícula (Partikelverb)",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "På jobbet i Malmö sa chefen: Vi måste skjuta upp mötet, jag har fått ett annat ärende. En kollega svarade: Okej, jag ska ta reda på när alla kan. En annan sa: Jag hälsar på kunden i eftermiddag i stället.",
      "Partikelverb består av ett verb och en liten partikel: slå på, stänga av, ge upp, skjuta upp, ta reda på, hälsa på. Partikeln ändrar betydelsen helt. Att slå betyder inte samma sak som att slå på, och att ge är inte att ge upp.",
      "På kontoret har vi regler förstås. Vi slår på lamporna när det blir mörkt och stänger av dem när vi går hem. Ingen får ge upp bara för att en kund är arg. Vi hjälps åt i stället, och alla lär sig något nytt.",
      "Efter jobbet hälsade jag på min granne. Hon hade stängt av vattnet eftersom en kran läckte. Vi tog reda på numret till fastighetsskötaren och slog på larmet i källaren. Innan jag gick hem, sa hon: Tack för hjälpen, du är en riktig problemlösare!"
    ],
    "wordCount": 171,
    "glossary": [
      {
        "word": "partikelverb",
        "translation": "verbo com partícula"
      },
      {
        "word": "partikel",
        "translation": "partícula"
      },
      {
        "word": "ärende",
        "translation": "assunto/incumbência"
      },
      {
        "word": "kund",
        "translation": "cliente"
      },
      {
        "word": "kran",
        "translation": "torneira"
      },
      {
        "word": "läcka",
        "translation": "vazar"
      },
      {
        "word": "larm",
        "translation": "alarme"
      },
      {
        "word": "fastighetsskötare",
        "translation": "zelador"
      }
    ],
    "targetWords": [
      "skjuta upp",
      "ta reda på",
      "hälsar på",
      "slå på",
      "stänga av",
      "ge upp",
      "stängt av",
      "slog på"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad ville chefen göra med mötet?",
        "options": [
          "Skjuta upp det",
          "Ställa in det för alltid",
          "Flytta det till källaren",
          "Avsluta det tidigt"
        ],
        "correctIndex": 0,
        "explanation": "Chefen sa att de måste skjuta upp mötet."
      },
      {
        "kind": "inference",
        "prompt": "Vad händer med betydelsen när man lägger till en partikel?",
        "options": [
          "Den ändras helt",
          "Den blir alltid densamma",
          "Den försvinner",
          "Den blir engelsk"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att partikeln ändrar betydelsen helt."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'ta reda på' i texten?",
        "options": [
          "Att undersöka eller få veta",
          "Att kasta bort",
          "Att bli arg",
          "Att stänga av"
        ],
        "correctIndex": 0,
        "explanation": "De tog reda på numret, alltså de fick veta det."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att förklara partikelverb med vardagliga exempel",
          "Att beskriva en läckande kran",
          "Att lära ut engelska",
          "Att lista svenska namn"
        ],
        "correctIndex": 0,
        "explanation": "Texten förklarar partikelverb och visar dem i sammanhang."
      }
    ]
  },
  "sv-b1-6": {
    "title": "Hypotetiska situationer (om ... skulle)",
    "titlePt": "Condicional Hipotética (Om + Preteritum + skulle)",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Om jag vore rik skulle jag köpa en stuga vid sjön. Om jag hade mer tid skulle jag läsa varje kväll. Om du fick ett erbjudande om tjänstledigt i tre månader, skulle du tacka ja? Det är en möjlighet som inte alla får.",
      "När vi pratar om sådant som inte är verkligt använder vi om plus preteritum eller vore, och ofta skulle. Det heter Om jag vore du, inte Om jag var du, i den här hypotetiska betydelsen. Formen vore är en gammal konjunktiv som fortfarande används.",
      "Min vän Elin fick faktiskt ett erbjudande. Hon kunde vara tjänstledig och bo hemifrån i en stuga i Dalarna. Först tvekade hon, för hon var rädd att förlora sin plats på jobbet. Men hon tänkte: Om jag inte vågar nu, när ska jag våga då?",
      "Hon tackade ja. Efter två månader sa hon: Om jag hade stannat hemma skulle jag ha ångrat mig. Det är inte alltid lätt att lämna det trygga, men ibland lyckas man bara om man försöker. Nu planerar hon en ny resa, innan vintern kommer."
    ],
    "wordCount": 176,
    "glossary": [
      {
        "word": "hypotetisk",
        "translation": "hipotético"
      },
      {
        "word": "tjänstledig",
        "translation": "licença do trabalho"
      },
      {
        "word": "stuga",
        "translation": "cabana"
      },
      {
        "word": "erbjudande",
        "translation": "oferta"
      },
      {
        "word": "möjlighet",
        "translation": "possibilidade"
      },
      {
        "word": "tveka",
        "translation": "hesitar"
      },
      {
        "word": "ångra",
        "translation": "arrepender"
      },
      {
        "word": "trygg",
        "translation": "seguro"
      }
    ],
    "targetWords": [
      "vore",
      "skulle",
      "erbjudande",
      "tjänstledig",
      "stuga",
      "möjlighet",
      "tackade ja",
      "hemifrån"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vilken form används i hypotetiska meningar enligt texten?",
        "options": [
          "Om plus preteritum eller vore",
          "Om plus futurum",
          "Om plus imperativ",
          "Om plus passiv"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att man använder om plus preteritum eller vore, ofta med skulle."
      },
      {
        "kind": "inference",
        "prompt": "Varför tvekade Elin först?",
        "options": [
          "Hon var rädd att förlora sin plats på jobbet",
          "Hon hade inte råd med tåget",
          "Hon gillade inte Dalarna",
          "Hon hade ingen stuga"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att hon var rädd att förlora sin plats på jobbet."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'tjänstledig' i texten?",
        "options": [
          "Att vara ledig från jobbet en tid",
          "Att vara arbetslös för alltid",
          "Att byta jobb",
          "Att jobba övertid"
        ],
        "correctIndex": 0,
        "explanation": "Tjänstledig betyder att man är ledig från sin tjänst under en period."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att förklara hypotetiska meningar med om och skulle",
          "Att beskriva en resa till Malmö",
          "Att sälja en stuga",
          "Att kritisera arbetsmarknaden"
        ],
        "correctIndex": 0,
        "explanation": "Texten förklarar den hypotetiska konstruktionen och illustrerar den med Elins berättelse."
      }
    ]
  },
  "sv-b1-7": {
    "title": "Svensk arbetskultur och lagom",
    "titlePt": "Cultura de Trabalho: Lagom & Consenso",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Första dagen på det nya jobbet i Stockholm märkte Pedro något: alla sa lagom. Lagom mycket kaffe, lagom långt möte, lagom stor satsning. Han frågade: Vad menar ni egentligen? En kollega skrattade: Varken för mycket eller för lite. Precis så att det passar.",
      "Det svenska samtalet på arbetsplatsen bygger på balans. Man vill höra allas åsikt, och teamet försöker kompromissa. Stämningen är viktig. Möten börjar ofta med fika klockan nio, och alla sitter tillsammans en stund innan arbetet börjar.",
      "Ibland kan det kännas långsamt. Pedro föreslog en snabb förändring, men chefen sa: Vi måste förankra det först. Lagom betyder inte dåligt, förklarade hon. Det betyder att vi undviker att gå för fort fram och att vi skjuter upp beslut tills alla har fått säga sitt.",
      "Efter några månader förstod Pedro bättre. Han lärde sig att säga sin åsikt tydligt men lugnt. Han började uppskatta att under fika blev alla lika. Nu tycker han att lagom är ett bra ord, åtminstone på jobbet."
    ],
    "wordCount": 162,
    "glossary": [
      {
        "word": "lagom",
        "translation": "na medida certa"
      },
      {
        "word": "åsikt",
        "translation": "opinião"
      },
      {
        "word": "stämning",
        "translation": "clima/atmosfera"
      },
      {
        "word": "kompromissa",
        "translation": "fazer concessões"
      },
      {
        "word": "förankra",
        "translation": "consolidar/consultar antes"
      },
      {
        "word": "fika",
        "translation": "pausa para café"
      },
      {
        "word": "beslut",
        "translation": "decisão"
      },
      {
        "word": "uppskatta",
        "translation": "valorizar"
      }
    ],
    "targetWords": [
      "lagom",
      "åsikt",
      "stämningen",
      "teamet",
      "kompromissa",
      "balans",
      "klockan nio",
      "tillsammans"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad betyder lagom enligt kollegan?",
        "options": [
          "Varken för mycket eller för lite",
          "Så mycket som möjligt",
          "Så fort som möjligt",
          "Ingenting alls"
        ],
        "correctIndex": 0,
        "explanation": "Kollegan säger: Varken för mycket eller för lite. Precis så att det passar."
      },
      {
        "kind": "inference",
        "prompt": "Varför kändes arbetet ibland långsamt för Pedro?",
        "options": [
          "Beslut förankrades först och sköts upp tills alla sagt sitt",
          "Ingen ville fika",
          "Alla var osams hela tiden",
          "Chefen fattade beslut utan samtal"
        ],
        "correctIndex": 0,
        "explanation": "Chefen ville förankra och skjuta upp beslut tills alla fått säga sitt."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'stämningen' i texten?",
        "options": [
          "Den sociala atmosfären på jobbet",
          "Ljudet från kaffemaskinen",
          "Lönen",
          "Antalet möten"
        ],
        "correctIndex": 0,
        "explanation": "Texten talar om den sociala stämningen på arbetsplatsen."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att beskriva svensk arbetskultur och begreppet lagom",
          "Att förklara svenska skatter",
          "Att kritisera fika",
          "Att lära ut matlagning"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om lagom, konsensus och arbetskulturen."
      }
    ]
  },
  "sv-b1-8": {
    "title": "Miljö, pant och allemansrätten",
    "titlePt": "Sustentabilidade, Pant & Natureza (Allemansrätten)",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "På sommaren vandrade Maja i skogen norr om Örebro. Hon hade ett tält, lite mat och en vattenflaska. Enligt allemansrätten får man gå på andras mark, men man måste visa hänsyn. Man får inte lämna skräp efter sig, och man ska inte störa djuren.",
      "Allemansrätten är en gammal tradition som ger alla möjlighet att vara ute i naturen. Samtidigt finns skyldigheter: inte skada, inte lämna spår. Hållbar betyder att vi kan använda naturen i dag utan att förstöra den för nästa generation.",
      "I staden återvinner Maja glas, papper och plast. Hon pantar burkar och flaskor: för varje pantad burk får man en liten summa tillbaka. Det gör att burkar inte hamnar i naturen. Hon skjuter aldrig upp återvinningen längre, för hon har blivit van.",
      "På kvällen satt hon vid sjön och såg solen gå ner. Hon tänkte på hur enkelt det är att ta med sitt skräp hem. Alltid, varje gång. Det är ett litet erbjudande till naturen, sa hon för sig själv, och ett litet löfte till nästa person som kommer hit."
    ],
    "wordCount": 173,
    "glossary": [
      {
        "word": "allemansrätten",
        "translation": "direito de acesso à natureza"
      },
      {
        "word": "hänsyn",
        "translation": "consideração"
      },
      {
        "word": "hållbar",
        "translation": "sustentável"
      },
      {
        "word": "skräp",
        "translation": "lixo"
      },
      {
        "word": "panta",
        "translation": "devolver garrafas para reciclagem"
      },
      {
        "word": "återvinna",
        "translation": "reciclar"
      },
      {
        "word": "tält",
        "translation": "barraca"
      },
      {
        "word": "skyldighet",
        "translation": "obrigação"
      }
    ],
    "targetWords": [
      "allemansrätten",
      "hänsyn",
      "skräp",
      "hållbar",
      "återvinner",
      "pantar",
      "tält",
      "enligt"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad får man göra enligt allemansrätten?",
        "options": [
          "Gå på andras mark med hänsyn",
          "Bygga hus på andras mark",
          "Jaga utan tillstånd",
          "Ta med sig träd hem"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att man får gå på andras mark men måste visa hänsyn."
      },
      {
        "kind": "inference",
        "prompt": "Varför pantar Maja burkar?",
        "options": [
          "Hon får pengar tillbaka och burkarna hamnar inte i naturen",
          "Hon tycker burkar är snygga",
          "Hon måste enligt lag",
          "Hon vill samla på metall"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att man får en liten summa tillbaka och att burkarna inte hamnar i naturen."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'hållbar' i texten?",
        "options": [
          "Att vi kan använda naturen utan att förstöra den för nästa generation",
          "Att naturen är tung att bära",
          "Att tältet är starkt",
          "Att vattnet är kallt"
        ],
        "correctIndex": 0,
        "explanation": "Texten förklarar hållbar just så."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att beskriva allemansrätten, pant och hållbarhet",
          "Att sälja tält",
          "Att förklara svenska lagar om jakt",
          "Att beskriva Örebro"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om naturen, panten och hållbarhet."
      }
    ]
  },
  "sv-b1-9": {
    "title": "Indirekt tal och relativsatser",
    "titlePt": "Relatos Indiretos & Orações Relativas (som)",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Leveransen som skulle komma på tisdag blev försenad. Chefen sa att hon hade ringt till företaget. Hon berättade att de undrade var paketet var. En kollega påstod att det redan hade kommit, men ingen hade sett det.",
      "Indirekt tal betyder att man återger vad någon sagt utan citattecken. Direkt: Jag är hungrig. Indirekt: Han sa att han var hungrig. Man byter pronomen och ofta tempus. Relativsatser binder ihop information: paketet som kom i går, personen som ringde, företaget som ansvarar för leveransen.",
      "Kvällen innan hade vi fått ett mejl från en källa som vi inte kände. Hon skrev att hon hade sett en lastbil vid lagret. Vi undrade om hon kunde berätta mer, och hon svarade att hon skulle höra av sig imorgon.",
      "Det blev en läxa: man ska alltid fråga vem som sagt vad. Enligt tidsrapporten kom paketet klockan fem. Lagom till oss var det nästan stängt. Vi tackade kuriren och skrev en kort lapp: Tack för ett bra erbjudande, vi hörs framöver."
    ],
    "wordCount": 164,
    "glossary": [
      {
        "word": "leverans",
        "translation": "entrega"
      },
      {
        "word": "försenad",
        "translation": "atrasada"
      },
      {
        "word": "påstå",
        "translation": "afirmar"
      },
      {
        "word": "återge",
        "translation": "reproduzir"
      },
      {
        "word": "citattecken",
        "translation": "aspas"
      },
      {
        "word": "pronomen",
        "translation": "pronome"
      },
      {
        "word": "källa",
        "translation": "fonte"
      },
      {
        "word": "kurir",
        "translation": "entregador"
      }
    ],
    "targetWords": [
      "leveransen",
      "undrade",
      "påstod",
      "berättade",
      "källa",
      "ansvarar",
      "imorgon",
      "fråga"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad hände med leveransen?",
        "options": [
          "Den blev försenad",
          "Den försvann för alltid",
          "Den kom en dag tidigt",
          "Den skickades tillbaka"
        ],
        "correctIndex": 0,
        "explanation": "Texten börjar med att leveransen blev försenad."
      },
      {
        "kind": "inference",
        "prompt": "Varför är det viktigt att fråga vem som sagt vad?",
        "options": [
          "Källor kan vara osäkra och påståenden kan vara fel",
          "Alla ljuger alltid",
          "Det är artigt att fråga",
          "Man behöver fler pronomen"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att vi inte kände källan och att man ska fråga vem som sagt vad."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad är indirekt tal?",
        "options": [
          "Att återge vad någon sagt utan citattecken",
          "Att skriva exakt samma ord",
          "Att tala engelska",
          "Att skriva en lapp"
        ],
        "correctIndex": 0,
        "explanation": "Texten förklarar indirekt tal just så."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att förklara indirekt tal och relativsatser med exempel",
          "Att beskriva ett lager",
          "Att lära ut citattecken i engelska",
          "Att klaga på kurirer"
        ],
        "correctIndex": 0,
        "explanation": "Texten visar och förklarar indirekt tal och relativsatser."
      }
    ]
  },
  "sv-b1-10": {
    "title": "Anställningsintervju och styrkor",
    "titlePt": "Entrevista de Emprego & Pontos Fortes",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Hej! Jag heter Sofia och jag har en intervju nästa vecka. Jag skickar mitt personliga brev och mitt cv i kväll. Jag söker en tjänst inom hållbarhet, och jag vill bidra med min erfarenhet av projekt.",
      "Företaget passar mig bra, tror jag. Deras arbete är långsiktigt och de bryr sig om miljön. Min största styrka är att jag är ansvarstagande: jag tar ansvar för mina uppgifter och försöker lösa problem innan de blir stora. Jag är också van att samarbeta.",
      "Inför intervjun övar jag på frågor. Vad är din svagaste sida? Vad gör du när du får kritik? Varför vill du jobba här? Min vän säger att jag ska vara lagom ödmjuk men tydlig. Jag har en referens från mitt förra jobb, och hon känner mig väl.",
      "På intervjun vill jag också fråga något. Hur ser en vanlig vecka ut? Vilka mål har teamet? Efteråt ska jag skicka ett tackmejl. Vara förberedd är halva arbetet, tänker jag. Att återvinna gamla idéer kan vara bra, men nya frågor visar att jag lyssnat."
    ],
    "wordCount": 171,
    "glossary": [
      {
        "word": "anställningsintervju",
        "translation": "entrevista de emprego"
      },
      {
        "word": "personligt brev",
        "translation": "carta de apresentação"
      },
      {
        "word": "erfarenhet",
        "translation": "experiência"
      },
      {
        "word": "styrka",
        "translation": "ponto forte"
      },
      {
        "word": "ansvar",
        "translation": "responsabilidade"
      },
      {
        "word": "referens",
        "translation": "referência"
      },
      {
        "word": "ödmjuk",
        "translation": "humilde"
      },
      {
        "word": "förberedd",
        "translation": "preparado"
      }
    ],
    "targetWords": [
      "personliga brev",
      "hållbarhet",
      "bidra",
      "erfarenhet",
      "styrka",
      "ansvar",
      "referens",
      "passar"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad söker Sofia för tjänst?",
        "options": [
          "En tjänst inom hållbarhet",
          "En tjänst som lärare",
          "En tjänst som kurir",
          "En tjänst på ett kafé"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att hon söker en tjänst inom hållbarhet."
      },
      {
        "kind": "inference",
        "prompt": "Varför tycker hon att företaget passar henne?",
        "options": [
          "Deras arbete är långsiktigt och de bryr sig om miljön",
          "De betalar mest i stan",
          "Det ligger nära hennes hem",
          "De har ingen intervju"
        ],
        "correctIndex": 0,
        "explanation": "Hon säger att arbetet är långsiktigt och att de bryr sig om miljön."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'ödmjuk' i texten?",
        "options": [
          "Att inte överdriva sig själv",
          "Att vara högljudd",
          "Att vara lat",
          "Att vara rädd"
        ],
        "correctIndex": 0,
        "explanation": "Vännen säger att hon ska vara lagom ödmjuk men tydlig."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att beskriva förberedelser inför en intervju",
          "Att sälja ett cv",
          "Att förklara hållbarhet i detalj",
          "Att kritisera arbetsmarknaden"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om Sofia och hennes förberedelser inför intervjun."
      }
    ]
  },
  "sv-v5-b1-1": {
    "title": "Digitala möten och presentationer",
    "titlePt": "Reuniões Online & Apresentações em Sueco",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "God morgon allihop! Vi börjar med dagordningen. Först en kort uppdatering, sedan presentationen, och sist frågor. Kan du dela skärm? Ja, vänta ett ögonblick. Ibland tar det några sekunder innan bildspelet syns.",
      "Under mötet ska man tänka på mikrofonen. Stäng av den när du inte pratar, särskilt om du har barn eller trafik i bakgrunden. När någon annan talar kan man lämna ordet genom att skriva i chatten. Det är artigt att inte avbryta.",
      "Jag undrade först varför alla väntade tyst. Då sa chefen: Vi tar en runda, en i taget. Plötsligt blev det lättare att lyssna. Min kollega visade en tabell på skärmen och förklarade resultaten lugnt. Ingen behövde skynda.",
      "Sammanfattningsvis var mötet bra. Vi beslutade tre saker och bestämde nästa tid. Efteråt skrev jag ner allt i ett dokument. Jag ska återvinna strukturen nästa gång, för den fungerade. Digitala möten är inte svåra om man bara är tydlig och snäll mot varandra."
    ],
    "wordCount": 154,
    "glossary": [
      {
        "word": "dagordning",
        "translation": "pauta"
      },
      {
        "word": "dela skärm",
        "translation": "compartilhar tela"
      },
      {
        "word": "mikrofon",
        "translation": "microfone"
      },
      {
        "word": "bildspel",
        "translation": "apresentação de slides"
      },
      {
        "word": "lämna ordet",
        "translation": "passar a palavra"
      },
      {
        "word": "avbryta",
        "translation": "interromper"
      },
      {
        "word": "sammanfattningsvis",
        "translation": "em resumo"
      },
      {
        "word": "uppdatering",
        "translation": "atualização"
      }
    ],
    "targetWords": [
      "dagordningen",
      "dela skärm",
      "ibland",
      "bildspelet",
      "mikrofonen",
      "lämna ordet",
      "Sammanfattningsvis",
      "återvinna"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad står först på dagordningen?",
        "options": [
          "En kort uppdatering",
          "Frågor",
          "Presentationen",
          "Lunch"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger: Först en kort uppdatering, sedan presentationen, och sist frågor."
      },
      {
        "kind": "inference",
        "prompt": "Varför ska man stänga av mikrofonen?",
        "options": [
          "För att undvika störande ljud",
          "För att spara batteri",
          "För att bildspelet ska synas",
          "För att lämna mötet"
        ],
        "correctIndex": 0,
        "explanation": "Texten nämner barn eller trafik i bakgrunden som skäl."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'dela skärm'?",
        "options": [
          "Att visa sin skärm för andra i mötet",
          "Att stänga av datorn",
          "Att dela ut papper",
          "Att byta mikrofon"
        ],
        "correctIndex": 0,
        "explanation": "Det handlar om att visa sin skärm i mötet."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att beskriva hur digitala möten fungerar på svenska",
          "Att sälja ett bildspel",
          "Att förklara hur internet fungerar",
          "Att kritisera chefen"
        ],
        "correctIndex": 0,
        "explanation": "Texten beskriver mötesrutiner och artighet i digitala möten."
      }
    ]
  },
  "sv-v5-b1-2": {
    "title": "Skatteverket, Försäkringskassan och välfärd",
    "titlePt": "Skatteverket, Seguro Saúde & Direitos Sociais",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "I Sverige handlar mycket av vardagen om myndigheter. Skatteverket ansvarar för folkbokföring och skatt. När man flyttar gör man en flyttanmälan, och sedan får man adressen ändrad. En gång om året fyller många i deklarationen.",
      "Försäkringskassan hanterar ersättningar. Den som är sjuk kan söka sjukpenning. Föräldrar kan vara föräldralediga med ersättning. Det finns regler inom varje system, och man måste godkänna villkoren med BankID.",
      "Min granne Maria undrade hur hon skulle göra. Hon var hemma med sitt barn och förstod inte blanketterna. Vi satt tillsammans vid köksbordet och läste. Erfarenhet från mitt jobb hjälpte: jag är van att läsa svåra texter. Efter en timme hade hon skickat ansökan.",
      "Det viktigaste är att inte ge upp. Ring, fråga och be om hjälp. Myndigheterna har telefon och webb. Man behöver inte kunna allt själv. Maria sa: Nu känns det mycket lättare. Jag svarade: Nästa gång hjälper du mig! På kvällen skrev hon ett tackmeddelande, och jag kände mig glad. Så blev en svår dag en bra dag."
    ],
    "wordCount": 165,
    "glossary": [
      {
        "word": "skatt",
        "translation": "imposto"
      },
      {
        "word": "folkbokföring",
        "translation": "registro de residência"
      },
      {
        "word": "flyttanmälan",
        "translation": "comunicação de mudança"
      },
      {
        "word": "deklaration",
        "translation": "declaração de renda"
      },
      {
        "word": "sjukpenning",
        "translation": "auxílio-doença"
      },
      {
        "word": "föräldraledighet",
        "translation": "licença parental"
      },
      {
        "word": "ersättning",
        "translation": "benefício/compensação"
      },
      {
        "word": "villkor",
        "translation": "condições"
      }
    ],
    "targetWords": [
      "Skatteverket",
      "folkbokföring",
      "flyttanmälan",
      "deklarationen",
      "Försäkringskassan",
      "sjukpenning",
      "föräldralediga",
      "godkänna"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad ansvarar Skatteverket för enligt texten?",
        "options": [
          "Folkbokföring och skatt",
          "Sjukpenning",
          "Föräldraledighet",
          "Bostäder"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att Skatteverket ansvarar för folkbokföring och skatt."
      },
      {
        "kind": "inference",
        "prompt": "Varför kände Maria sig lättare till mods?",
        "options": [
          "Hon fick hjälp att förstå och skicka ansökan",
          "Hon slapp flytta",
          "Hon fick mer pengar direkt",
          "Hon slutade läsa"
        ],
        "correctIndex": 0,
        "explanation": "Hon sa att det kändes mycket lättare efter hjälpen."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'föräldraledighet'?",
        "options": [
          "Ledighet för att ta hand om barn",
          "Ledighet för att resa",
          "Semester i Sverige",
          "Ledighet för att studera"
        ],
        "correctIndex": 0,
        "explanation": "Det är ledighet i samband med barn, med ersättning."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att förklara hur några svenska myndigheter fungerar",
          "Att sälja försäkringar",
          "Att beskriva Marias lägenhet",
          "Att kritisera Skatteverket"
        ],
        "correctIndex": 0,
        "explanation": "Texten förklarar Skatteverket, Försäkringskassan och välfärden."
      }
    ]
  },
  "sv-v5-b1-3": {
    "title": "Hyra bil och trafikregler",
    "titlePt": "Alugando Carro & Regras de Trânsito Nórdicas",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "I somras hyrde vi en bil i Kiruna. Ett körkort krävdes, förstås, och vi valde en försäkring som ingår i priset. Det var dyrt men tryggt. Bilen hade vinterdäck fast det var juli: det beror på att vi körde i fjällen.",
      "På vägen norrut såg vi en hastighetsgräns på 80. Min vän körde lugnt medan jag läste kartan. Enligt svensk trafikregel får man inte köra medan man tittar på telefonen. Trängselskatt betalas automatiskt i storstäderna när man passerar tullarna.",
      "Vi stannade vid en sjö. Batteriet i telefonerna var nästan slut, så vi laddade i bilen. Senare kom vi till en stad där parkeringen kostade pengar. Vi glömde att betala, och tyvärr fick vi en parkeringsbot. Min vän skrattade: Det var dyrt att stanna här!",
      "Medan vi väntade på maten pratade vi om reglerna. I Sverige är det vanligt att alla har vinterdäck under vintern, och det är förbjudet att köra för fort. Nästa gång ska vi hyra en elbil, sa min vän. Då slipper vi tanka."
    ],
    "wordCount": 166,
    "glossary": [
      {
        "word": "körkort",
        "translation": "carteira de motorista"
      },
      {
        "word": "försäkring",
        "translation": "seguro"
      },
      {
        "word": "trängselskatt",
        "translation": "taxa de congestionamento"
      },
      {
        "word": "hastighetsgräns",
        "translation": "limite de velocidade"
      },
      {
        "word": "parkeringsbot",
        "translation": "multa de estacionamento"
      },
      {
        "word": "vinterdäck",
        "translation": "pneus de inverno"
      },
      {
        "word": "tullar",
        "translation": "pedágios"
      },
      {
        "word": "dyrt",
        "translation": "caro"
      }
    ],
    "targetWords": [
      "körkort",
      "försäkring",
      "vinterdäck",
      "hastighetsgräns",
      "trängselskatt",
      "parkeringsbot",
      "batteriet",
      "medan"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad krävdes för att hyra bilen?",
        "options": [
          "Ett körkort",
          "Ett pass",
          "En biljett",
          "Ett tält"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att ett körkort krävdes."
      },
      {
        "kind": "inference",
        "prompt": "Varför fick de en parkeringsbot?",
        "options": [
          "De glömde att betala parkeringen",
          "De körde för fort",
          "De saknade vinterdäck",
          "De lämnade bilen i Kiruna"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att de glömde att betala."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad är trängselskatt?",
        "options": [
          "En avgift när man kör in i vissa stadsområden",
          "En skatt på bilar i norra Sverige",
          "En bötesavgift för fortkörning",
          "Ett pris för vinterdäck"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att den betalas automatiskt i storstäderna när man passerar tullarna."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att berätta om biluthyrning och trafikregler i Sverige",
          "Att sälja en bil",
          "Att beskriva Kirunas restauranger",
          "Att förklara hur man byter däck"
        ],
        "correctIndex": 0,
        "explanation": "Texten beskriver biluthyrning och några svenska trafikregler."
      }
    ]
  },
  "sv-v5-b1-4": {
    "title": "Nyheter, artiklar och rubriker",
    "titlePt": "Notícias, Mídia & Compreensão de Manchetes",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Varje morgon läser jag nyheterna vid frukosten. Först tittar jag på rubrikerna, sedan väljer jag en artikel som verkar lovande. Enligt en rapport från kommunen ökar antalet invånare i vår stad. Det är en rubrik som väcker frågor.",
      "En artikel börjar ofta med det viktigaste. Sedan kommer detaljer och ibland en intervju med en person som är berörd. Jag märker att jag ofta läser fort och missar namn och siffror. Därför brukar jag läsa om en svår text två gånger.",
      "Min vän Tyra jobbar som journalist. Hon säger att en bra rubrik ska vara kort och tydlig, inte lurig. Hon intervjuar folk varje vecka och skriver sedan långt efter att samtalet slutat. Medan hon skriver lyssnar hon på inspelningen igen.",
      "Nyheter kan vara bra och dåliga. En del text är viktig, annan är bara brus. Jag försöker skatt på sanning: vad vet vi, vad tror vi, vad saknas? Det hjälper mig att förstå världen bättre, och jag känner mig lite mindre stressad när jag läser eftertänksamt."
    ],
    "wordCount": 166,
    "glossary": [
      {
        "word": "rubrik",
        "translation": "manchete"
      },
      {
        "word": "artikel",
        "translation": "artigo"
      },
      {
        "word": "rapport",
        "translation": "relatório"
      },
      {
        "word": "invånare",
        "translation": "habitantes"
      },
      {
        "word": "intervju",
        "translation": "entrevista"
      },
      {
        "word": "journalist",
        "translation": "jornalista"
      },
      {
        "word": "berörd",
        "translation": "afetado"
      },
      {
        "word": "enligt",
        "translation": "segundo/de acordo com"
      }
    ],
    "targetWords": [
      "rubrikerna",
      "artikel",
      "lovande",
      "Enligt",
      "rapport",
      "intervju",
      "frukosten",
      "Medan"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad gör textförfattaren först på morgonen?",
        "options": [
          "Tittar på rubrikerna",
          "Ringer kommunen",
          "Intervjuar Tyra",
          "Läser hela tidningen högt"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att först tittar hon på rubrikerna."
      },
      {
        "kind": "inference",
        "prompt": "Varför läser hon om svåra texter?",
        "options": [
          "Hon missar detaljer när hon läser fort",
          "Hon har dåligt minne",
          "Texterna är på engelska",
          "Hon gillar att läsa högt"
        ],
        "correctIndex": 0,
        "explanation": "Hon märker att hon läser fort och missar namn och siffror."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'lovande' i texten?",
        "options": [
          "Något som verkar intressant eller hoppfullt",
          "Något som är tråkigt",
          "Något som är dyrt",
          "Något som är färdigt"
        ],
        "correctIndex": 0,
        "explanation": "Hon väljer en artikel som verkar lovande, alltså intressant."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att beskriva hur man läser nyheter kritiskt",
          "Att sälja tidningar",
          "Att lära ut engelska rubriker",
          "Att beskriva Tyras lön"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om att läsa och förstå nyheter."
      }
    ]
  },
  "sv-v5-b1-5": {
    "title": "Nyanserade hjälpverb: slippa, orka, hinna",
    "titlePt": "Verbos Modais Avançados: Slippa, Orka, Bruka, Hinna",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "I dag behövde jag verkligen en paus. Jag hann inte äta frukost, och jag orkade knappt lyfta telefonen. Eftersom jag måste skicka en rapport, drack jag en kaffe och satte mig vid datorn. Tillsammans med en kollega löste vi det mesta.",
      "Hjälpverb ändrar nyansen. Att slippa betyder att inte behöva: Jag slipper städa i dag. Att orka betyder att ha kraft: Jag orkar inte springa längre. Att hinna betyder att ha tid: Hinner du tåget? Att bruka betyder att göra något vanligtvis: Jag brukar gå ut i skogen på söndagar.",
      "Somliga säger att de inte vågar fråga. Men det är bättre att våga än att vara tyst. Innan vi gick hem, frågade min kollega om hon kunde hjälpa mig med resten. Jag tackade ja. Det kändes skönt att inte behöva göra allt själv.",
      "På kvällen cyklade jag hem i regnet. Jag orkade inte laga mat, så jag köpte en sallad. Ibland är det bästa att bara slippa laga något. Jag skrattade för mig själv: en kaffe, en kollega och en sallad, det räckte för dagen."
    ],
    "wordCount": 175,
    "glossary": [
      {
        "word": "hjälpverb",
        "translation": "verbo auxiliar"
      },
      {
        "word": "slippa",
        "translation": "poder evitar/não precisar"
      },
      {
        "word": "orka",
        "translation": "ter energia para"
      },
      {
        "word": "hinna",
        "translation": "ter tempo para"
      },
      {
        "word": "bruka",
        "translation": "costumar"
      },
      {
        "word": "våga",
        "translation": "ousar"
      },
      {
        "word": "behöva",
        "translation": "precisar"
      },
      {
        "word": "nyans",
        "translation": "nuance"
      }
    ],
    "targetWords": [
      "hann inte",
      "orkade",
      "slipper",
      "Hinner",
      "brukar",
      "vågar",
      "behöva",
      "Eftersom"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad betyder 'att slippa' enligt texten?",
        "options": [
          "Att inte behöva",
          "Att ha bråttom",
          "Att vara trött",
          "Att springa fort"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger: Att slippa betyder att inte behöva."
      },
      {
        "kind": "inference",
        "prompt": "Varför kändes det skönt när kollegan hjälpte till?",
        "options": [
          "Hon slapp göra allt själv",
          "Hon fick mer kaffe",
          "Hon kunde gå hem tidigare",
          "Hon slapp regnet"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att det kändes skönt att inte behöva göra allt själv."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'jag brukar gå ut i skogen'?",
        "options": [
          "Jag gör det vanligtvis",
          "Jag måste göra det",
          "Jag har aldrig gjort det",
          "Jag kan inte göra det"
        ],
        "correctIndex": 0,
        "explanation": "Att bruka betyder att göra något vanligtvis."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att förklara nyanserade hjälpverb med exempel",
          "Att beskriva en sallad",
          "Att lära ut engelska",
          "Att klaga på regnet"
        ],
        "correctIndex": 0,
        "explanation": "Texten förklarar slippa, orka, hinna, bruka, behöva och våga."
      }
    ]
  },
  "sv-v5-b1-6": {
    "title": "Ju mer, desto bättre — jämförelser",
    "titlePt": "Ju ... desto ... & Comparações Proporcionais",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "När jag började lära mig svenska kändes allt svårt. Men ju mer jag övade, desto lättare blev det. Ju oftare jag läste högt, desto snabbare förstod jag orden. Min lärare upprepade alltid: Regelbunden träning slår långa kvällar.",
      "Jämförelser används hela tiden. Man säger snabbare, större, bättre. Ju ... desto ... visar att två saker ökar tillsammans: Ju fler ord du kan, desto mer kan du säga. Det är som en trappa där varje steg gör nästa lättare.",
      "En dag fastnade jag i en text om körkort och trafik. Jag hade svårt att komma vidare. I stället för att ge upp övade jag på korta stycken. Framsteg kommer inte alltid i en rak linje, men de kommer om man upprepar.",
      "Nu hjälper jag min syster. Hon säger: Det tar för lång tid. Jag svarar: Ju mer du läser, desto bättre går det. Enligt min lärare ska man fira små steg. Så vi läste en sida, skrattade och läste en till. Det var en bra dag."
    ],
    "wordCount": 164,
    "glossary": [
      {
        "word": "jämförelse",
        "translation": "comparação"
      },
      {
        "word": "öva",
        "translation": "praticar"
      },
      {
        "word": "upprepa",
        "translation": "repetir"
      },
      {
        "word": "framsteg",
        "translation": "progresso"
      },
      {
        "word": "regelbunden",
        "translation": "regular"
      },
      {
        "word": "fastna",
        "translation": "travar"
      },
      {
        "word": "trappa",
        "translation": "escada"
      },
      {
        "word": "fira",
        "translation": "celebrar"
      }
    ],
    "targetWords": [
      "ju mer",
      "desto lättare",
      "Ju oftare",
      "desto snabbare",
      "regelbunden",
      "fastnade",
      "upprepar",
      "Framsteg"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad sa läraren alltid?",
        "options": [
          "Regelbunden träning slår långa kvällar",
          "Man ska läsa bara på helgen",
          "Det är omöjligt att lära sig",
          "Man ska alltid öva ensam"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att läraren upprepade: Regelbunden träning slår långa kvällar."
      },
      {
        "kind": "inference",
        "prompt": "Vad visar 'ju ... desto ...'?",
        "options": [
          "Att två saker ökar tillsammans",
          "Att något minskar",
          "Att något är färdigt",
          "Att man byter språk"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att konstruktionen visar att två saker ökar tillsammans."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'jag fastnade i en text'?",
        "options": [
          "Jag kunde inte komma vidare",
          "Jag skrev klart texten",
          "Jag glömde texten",
          "Jag läste högt"
        ],
        "correctIndex": 0,
        "explanation": "Att fastna betyder att man inte kommer vidare."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att förklara jämförelser med ju ... desto ...",
          "Att lära ut trafikregler",
          "Att beskriva en lärare",
          "Att sälja en körkortsbok"
        ],
        "correctIndex": 0,
        "explanation": "Texten förklarar jämförelser och uppmuntrar regelbunden övning."
      }
    ]
  },
  "sv-v5-b1-7": {
    "title": "Grannar, bostadsrättsförening och trivsel",
    "titlePt": "Regras de Convivência & Vida em Condomínio",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Hej! Jag bor i en bostadsrättsförening i Lund. Vi är trettio hushåll i samma hus. I trapphuset hälsar vi på varandra, och vi tar hänsyn: ingen spelar musik sent på kvällen. Klockan tio ska det vara lugnt.",
      "Föreningen har ett förråd i källaren och en gemensam tvättstuga. Sopsortering är obligatorisk: glas, papper, plast och matavfall. Enligt reglerna ska man ta hänsyn till grannarna genom att inte lämna sopor i korridoren.",
      "I början störde sig några på att dörren smällde. Vi hade ett möte i föreningslokalen. Alla fick säga sin mening, och vi kom fram till en lösning: en ny dörr med mjuk stängning. Trivsel är värt lite arbete, sa ordföranden.",
      "Nu trivs nästan alla. På fredagar brukar vi dricka kaffe tillsammans i trädgården. Jag slipper klaga, och grannarna hjälper varandra. Tack för kaffet, säger vi när vi går hem. Det är en enkel sak, men den betyder mycket. Trivsel handlar om små saker: en hälsning, en hjälpande hand och en lugn kväll."
    ],
    "wordCount": 162,
    "glossary": [
      {
        "word": "bostadsrättsförening",
        "translation": "associação de condomínio"
      },
      {
        "word": "trapphus",
        "translation": "escada do prédio"
      },
      {
        "word": "trivsel",
        "translation": "bem-estar no ambiente"
      },
      {
        "word": "förråd",
        "translation": "depósito"
      },
      {
        "word": "sopsortering",
        "translation": "separação do lixo"
      },
      {
        "word": "hänsyn",
        "translation": "consideração"
      },
      {
        "word": "tvättstuga",
        "translation": "lavanderia coletiva"
      },
      {
        "word": "ordförande",
        "translation": "presidente (da associação)"
      }
    ],
    "targetWords": [
      "bostadsrättsförening",
      "trapphuset",
      "hänsyn",
      "förråd",
      "Sopsortering",
      "trivs",
      "Klockan tio",
      "slipper"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "När ska det vara lugnt i huset?",
        "options": [
          "Klockan tio",
          "Klockan sex",
          "På fredagar",
          "Hela dagen"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger: Klockan tio ska det vara lugnt."
      },
      {
        "kind": "inference",
        "prompt": "Varför bytte föreningen dörren?",
        "options": [
          "Dörren smällde och störde",
          "Dörren var för dyr",
          "Dörren saknades",
          "Grannarna ville byta färg"
        ],
        "correctIndex": 0,
        "explanation": "Några störde sig på att dörren smällde, och de kom fram till en lösning."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'ta hänsyn' i texten?",
        "options": [
          "Att visa respekt och inte störa",
          "Att ta mycket plats",
          "Att flytta ut",
          "Att spela musik högt"
        ],
        "correctIndex": 0,
        "explanation": "Det handlar om respekt för grannarna."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att beskriva grannsamverkan och trivsel i ett hus",
          "Att sälja tvättmaskiner",
          "Att kritisera Lund",
          "Att förklara hur man köper bostad"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om föreningen, regler och trivsel."
      }
    ]
  },
  "sv-v5-b1-8": {
    "title": "Utbildning, universitet och studieteknik",
    "titlePt": "Educação, Universidades & Aprendizado Contínuo",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "I går började min kurs på universitetet. Föreläsningen var lång, men intressant. Efteråt fick vi en uppgift: skriva en kort uppsats om studieteknik. Jag kände mig nervös, eftersom jag inte hade skrivit på svenska förut.",
      "Min lärare sa att man inte behöver vara perfekt från början. Man lär sig genom att läsa, skriva och få feedback. Kursen är godkänd när uppsatsen är klar, och det finns ett stipendium för dem som forskar vidare senare.",
      "Jag bestämde mig för att strukturera min tid. Ju tidigare jag börjar, desto mindre stress får jag. Varje morgon läste jag en artikel och skrev tre meningar. Att slippa sitta uppe sent var en lättnad. Efter två veckor märkte jag stor skillnad.",
      "Nu hjälper jag andra studenter i kaffekön. Vi byter tips: gör en plan, stäng av telefonen, ta paus. Att forska låter avlägset, men jag vet inte vart det leder. Först vill jag klara den här kursen. Sedan får vi se."
    ],
    "wordCount": 156,
    "glossary": [
      {
        "word": "föreläsning",
        "translation": "aula/palestra"
      },
      {
        "word": "uppsats",
        "translation": "redação/trabalho escrito"
      },
      {
        "word": "godkänd",
        "translation": "aprovado"
      },
      {
        "word": "stipendium",
        "translation": "bolsa de estudos"
      },
      {
        "word": "forska",
        "translation": "pesquisar"
      },
      {
        "word": "studieteknik",
        "translation": "técnica de estudo"
      },
      {
        "word": "lärare",
        "translation": "professor"
      },
      {
        "word": "stress",
        "translation": "estresse"
      }
    ],
    "targetWords": [
      "föreläsningen",
      "uppsats",
      "godkänd",
      "stipendium",
      "forskar",
      "Eftersom",
      "slippa",
      "Ju tidigare"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad fick studenterna för uppgift?",
        "options": [
          "Att skriva en kort uppsats",
          "Att läsa en roman",
          "Att forska i två år",
          "Att hålla en föreläsning"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger: Efteråt fick vi en uppgift: skriva en kort uppsats."
      },
      {
        "kind": "inference",
        "prompt": "Varför kände sig textförfattaren nervös?",
        "options": [
          "Hon hade inte skrivit på svenska förut",
          "Hon hade glömt pennan",
          "Läraren var arg",
          "Kursen var på engelska"
        ],
        "correctIndex": 0,
        "explanation": "Hon kände sig nervös eftersom hon inte hade skrivit på svenska förut."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'godkänd' i texten?",
        "options": [
          "Att man har klarat kursen",
          "Att man har betalat kursen",
          "Att man har slutat kursen",
          "Att man har bytt kurs"
        ],
        "correctIndex": 0,
        "explanation": "Kursen är godkänd när uppsatsen är klar, alltså klarad."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att beskriva studieliv och studieteknik",
          "Att sälja en kurs",
          "Att förklara hur universitetet är byggt",
          "Att kritisera lärare"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om studier, teknik och små framsteg."
      }
    ]
  },
  "sv-v5-b1-9": {
    "title": "Professionella mejl och förfrågningar",
    "titlePt": "E-mails Profissionais & Solicitações Formais",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Hej Anna! Jag skickar mitt mejl i går kväll. Bifogat finns rapporten från förra veckan. Kan du bekräfta att du har fått den? Tack på förhand! Med vänlig hälsning, Sofia.",
      "Ett professionellt mejl har en tydlig ämnesrad, en kort inledning och en konkret fråga. Man skriver tack på förhand när man ber om något snabbt. Bifogat betyder att filen ligger med i mejlet som bilaga.",
      "Jag glömde en bilaga en gång. Det var pinsamt. Mottagaren svarade artigt: Jag ser ingen fil. Kan du skicka den igen? Sedan dess kontrollerar jag alltid mejlet innan jag trycker på skicka. Eftersom jag skriver i går och skickar i dag, kan saker hinna ändras.",
      "Ju tydligare man skriver, desto snabbare får man svar. Min chef säger: Skriv som om du talar till en upptagen granne. En fråga, ett svar. Nu övar jag på att återkomma i tid och tacka när någon hjälper mig. Ett bra mejl är kort, artigt och lätt att svara på."
    ],
    "wordCount": 160,
    "glossary": [
      {
        "word": "ämnesrad",
        "translation": "assunto do e-mail"
      },
      {
        "word": "bilaga",
        "translation": "anexo"
      },
      {
        "word": "bekräfta",
        "translation": "confirmar"
      },
      {
        "word": "bifogad",
        "translation": "anexado"
      },
      {
        "word": "återkomma",
        "translation": "retornar/responder depois"
      },
      {
        "word": "mottagare",
        "translation": "destinatário"
      },
      {
        "word": "pinsamt",
        "translation": "constrangedor"
      },
      {
        "word": "inledning",
        "translation": "introdução"
      }
    ],
    "targetWords": [
      "Bifogat",
      "bekräfta",
      "Tack på förhand",
      "Med vänlig hälsning",
      "bilaga",
      "återkomma",
      "Eftersom",
      "Ju tydligare"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad ber Sofia Anna göra?",
        "options": [
          "Bekräfta att hon fått rapporten",
          "Skriva om rapporten",
          "Ringa till chefen",
          "Skicka en bilaga"
        ],
        "correctIndex": 0,
        "explanation": "Hon skriver: Kan du bekräfta att du har fått den?"
      },
      {
        "kind": "inference",
        "prompt": "Varför kontrollerar hon alltid mejlet nu?",
        "options": [
          "Hon glömde en bilaga en gång",
          "Hon fick för många svar",
          "Chefen krävde det",
          "Hon gillar att skriva"
        ],
        "correctIndex": 0,
        "explanation": "Hon glömde en bilaga en gång och det var pinsamt."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'bifogat' i ett mejl?",
        "options": [
          "Att en fil ligger med som bilaga",
          "Att texten är fet",
          "Att mejlet är skickat",
          "Att mottagaren saknas"
        ],
        "correctIndex": 0,
        "explanation": "Bifogat betyder att filen ligger med i mejlet."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att visa hur man skriver ett professionellt mejl",
          "Att förklara hur internet fungerar",
          "Att kritisera en chef",
          "Att sälja en rapport"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om struktur och vanor i professionella mejl."
      }
    ]
  },
  "sv-v5-b1-10": {
    "title": "Oväntade problem på resan",
    "titlePt": "Resolvendo Imprevistos em Viagens",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Resan började bra, men på Arlanda blev flyget inställt. Min resväska var redan incheckad, och bagaget stod någonstans i systemet. Jag gick till kundtjänst och fick ett intyg som beskrev problemet.",
      "Personalens råd var att boka om till ett senare flyg. Jag ville också ha ersättning för maten. Ett kvitto behövs för att visa vad man har betalat. Aldrig släng kvitton på en resa, tänkte jag.",
      "Medan jag väntade ringde jag mitt hotell. De sa att rummet skulle vara kvar även om jag kom sent. Jag andades ut, köpte en kaffe och boka om biljetten via appen. Det tog tid, men det gick.",
      "Nästa dag fick jag en ny resväska från flygbolaget? Nej, jag fick tillbaka min förlorade väska på kvällen, tack och lov. Ersättningen för maten kom på kontot en vecka senare. Det var inte mycket, men det kändes rättvist. Jag skrev ett mejl och tackade personalen. En dålig dag kan bli bättre med lite tålamod och bra papper på allt."
    ],
    "wordCount": 162,
    "glossary": [
      {
        "word": "inställt",
        "translation": "cancelado"
      },
      {
        "word": "resväska",
        "translation": "mala"
      },
      {
        "word": "bagage",
        "translation": "bagagem"
      },
      {
        "word": "intyg",
        "translation": "atestado"
      },
      {
        "word": "ersättning",
        "translation": "compensação"
      },
      {
        "word": "kvitto",
        "translation": "recibo"
      },
      {
        "word": "förlorad",
        "translation": "perdido"
      },
      {
        "word": "kundtjänst",
        "translation": "atendimento ao cliente"
      }
    ],
    "targetWords": [
      "inställt",
      "resväska",
      "bagaget",
      "intyg",
      "boka om",
      "ersättning",
      "kvitto",
      "förlorade"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad hände på Arlanda?",
        "options": [
          "Flyget blev inställt",
          "Resväskan kom fram tidigt",
          "Hotellet stängde",
          "Kaffet var slut"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att flyget blev inställt."
      },
      {
        "kind": "inference",
        "prompt": "Varför sparar man kvitton på resan?",
        "options": [
          "De visar vad man betalat och behövs för ersättning",
          "De är fina minnen",
          "Man måste lämna dem på hotellet",
          "Flygbolaget samlar på dem"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att ett kvitto behövs för att visa vad man betalat."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'boka om'?",
        "options": [
          "Att ändra till en ny bokning",
          "Att avboka helt",
          "Att boka ett hotell",
          "Att läsa en bok"
        ],
        "correctIndex": 0,
        "explanation": "Att boka om är att göra en ny bokning för samma resa."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att beskriva hur man löser problem på resan",
          "Att sälja resväskor",
          "Att förklara flygplatsens historia",
          "Att klaga på kaffe"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om inställda flyg, bagage och ersättning."
      }
    ]
  },
  "sv-v9-b1-1": {
    "title": "Jobbintervju: resultat, initiativ och tidigare projekt",
    "titlePt": "Entrevista de Emprego: Conquistas & Projetos Anteriores",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Tack för att du kom! Kan du berätta om ett projekt där du tog initiativ? Ja, gärna. I mitt förra jobb ansvarade jag för en enkät till kunder. Jag samordnade arbetet med tre kollegor och effektiviserade flödet, vilket ledde till fler svar på kortare tid.",
      "Kundnöjdheten ökade faktiskt. Vi gjorde samma sak men snabbare, och resultatet blev tydligt: 20 procent fler svar. Jag var lyhörd för vad kunderna tyckte och ändrade frågorna efter deras synpunkter. Det var lärorikt.",
      "Intervjuaren nickade. Hon frågade: Hur arbetar du i ett team? Jag svarade att jag är lösningsorienterad och att jag hellre frågar en gång för mycket än gissar. Jag tycker om att dokumentera arbetssätt så att alla kan följa dem.",
      "Innan jag gick sammanfattade jag: Jag vill utvecklas inom service och lära mig mer om hållbarhet. Hon log och sa: Du kommer att höra av oss inom en vecka. Jag gick ut med rak rygg. Oavsett svar var intervjun bra övning."
    ],
    "wordCount": 158,
    "glossary": [
      {
        "word": "initiativ",
        "translation": "iniciativa"
      },
      {
        "word": "effektivisera",
        "translation": "otimizar"
      },
      {
        "word": "lyhörd",
        "translation": "atento/ouvir bem"
      },
      {
        "word": "samordna",
        "translation": "coordenar"
      },
      {
        "word": "kundnöjdhet",
        "translation": "satisfação do cliente"
      },
      {
        "word": "arbetssätt",
        "translation": "modo de trabalhar"
      },
      {
        "word": "lösningsorienterad",
        "translation": "orientado a soluções"
      },
      {
        "word": "enkät",
        "translation": "questionário/pesquisa"
      }
    ],
    "targetWords": [
      "initiativ",
      "ansvarade",
      "samordnade",
      "effektiviserade",
      "vilket ledde till",
      "kundnöjdheten",
      "lyhörd",
      "lösningsorienterad"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad gjorde personen i sitt förra jobb?",
        "options": [
          "Ansvarade för en enkät till kunder",
          "Byggde hus",
          "Undervisade i svenska",
          "Körde buss"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att hon ansvarade för en enkät till kunder."
      },
      {
        "kind": "inference",
        "prompt": "Varför ökade antalet svar?",
        "options": [
          "Frågorna ändrades efter kundernas synpunkter och flödet blev snabbare",
          "Enkäten blev längre",
          "Kunderna fick pengar",
          "Ingen gjorde något"
        ],
        "correctIndex": 0,
        "explanation": "Hon effektiviserade och ändrade frågorna efter synpunkter."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'lyhörd' i texten?",
        "options": [
          "Att lyssna på och anpassa sig till andra",
          "Att tala högt",
          "Att vara snabb",
          "Att vara tyst"
        ],
        "correctIndex": 0,
        "explanation": "Hon var lyhörd för vad kunderna tyckte."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att visa hur man presenterar resultat i en intervju",
          "Att lära ut kundtjänst",
          "Att beskriva en enkät",
          "Att kritisera arbetsgivaren"
        ],
        "correctIndex": 0,
        "explanation": "Texten visar hur man berättar om projekt och resultat i en intervju."
      }
    ]
  },
  "sv-v9-b1-2": {
    "title": "Arbetsmöten: hålla med, invända artigt och sammanfatta",
    "titlePt": "Reuniões de Trabalho: Concordar, Discordar & Resumir",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "På mötet i går hade vi en viktig fråga: ska vi byta leverantör? Jag håller med om att priset är högt, men jag vill invända mot att byta direkt. Samtidigt kan vi jämföra två offerter först.",
      "Ordföranden skrev protokoll. Hon bad oss enas om en tidplan. Vi hade olika synpunkter, men vi lyckades hitta en kompromiss: en testperiod på två månader. En kollega sa att vi måste ta hänsyn till riskerna. Alla höll med om det.",
      "Att invända artigt är en konst. Man kan säga: Jag förstår din poäng, men... eller Jag ser det på ett annat sätt. Sedan kan man sammanfatta: Om jag har förstått rätt, vill du att vi... Det visar att man lyssnat.",
      "Efter mötet skrev jag en kort sammanfattning och skickade den till alla. Tack för en bra diskussion, skrev jag. Nästa vecka ska vi utvärdera. Under tiden ska jag skjuta upp mitt eget förslag, eftersom det inte är akut. Det känns okej."
    ],
    "wordCount": 157,
    "glossary": [
      {
        "word": "synpunkt",
        "translation": "ponto de vista"
      },
      {
        "word": "sammanfatta",
        "translation": "resumir"
      },
      {
        "word": "invända",
        "translation": "objetar"
      },
      {
        "word": "protokoll",
        "translation": "ata"
      },
      {
        "word": "kompromiss",
        "translation": "acordo intermediário"
      },
      {
        "word": "tidplan",
        "translation": "cronograma"
      },
      {
        "word": "leverantör",
        "translation": "fornecedor"
      },
      {
        "word": "utvärdera",
        "translation": "avaliar"
      }
    ],
    "targetWords": [
      "håller med",
      "invända",
      "Samtidigt",
      "protokoll",
      "enas om",
      "tidplan",
      "kompromiss",
      "ta hänsyn"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad var mötets viktiga fråga?",
        "options": [
          "Ska vi byta leverantör?",
          "Ska vi sluta med protokoll?",
          "Ska vi skjuta upp semestern?",
          "Ska vi byta lokal?"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att frågan var om de skulle byta leverantör."
      },
      {
        "kind": "inference",
        "prompt": "Varför sköt personen upp sitt eget förslag?",
        "options": [
          "Det var inte akut",
          "Hon hade glömt det",
          "Alla sa nej",
          "Hon hade slutat på jobbet"
        ],
        "correctIndex": 0,
        "explanation": "Hon sköt upp det eftersom det inte var akut."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'protokoll' i sammanhanget?",
        "options": [
          "Skriftliga anteckningar från ett möte",
          "Ett brev från leverantören",
          "En tidplan",
          "En offert"
        ],
        "correctIndex": 0,
        "explanation": "Ordföranden skrev protokoll, alltså anteckningar från mötet."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att visa hur man samarbetar och samtalar på arbetsmöten",
          "Att lära ut priser",
          "Att kritisera ordföranden",
          "Att beskriva en semester"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om att hålla med, invända och sammanfatta på möten."
      }
    ]
  },
  "sv-v9-b1-3": {
    "title": "Medveten konsumtion, garanti och bytesrätt",
    "titlePt": "Consumo Consciente, Garantias & Trocas no Comércio",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Hej! Förra veckan köpte jag en begagnad kaffemaskin. Enligt annonsen skulle den fungera perfekt. Men hemma läckte den vatten. Jag ringde kundtjänst och frågade vad jag kunde göra.",
      "Reglerna är ganska tydliga. Om varan har ett fabrikationsfel har du garanti. En del butiker ger öppet köp i några dagar, och bytesrätt gäller ofta om du har kvittot kvar. Begagnade varor har egna villkor, så det är viktigt att läsa innan man betalar.",
      "Butiken erbjöd att laga maskinen. Jag tänkte först slänga den, men det kändes slösigt. Hållbarhet handlar också om att inte köpa nytt direkt. Så jag lämnade in den och fick en ny packning. Nu fungerar den bra.",
      "I kväll tänker jag laga mat och fira med kaffe. Att vara medveten konsument är inte svårt, men det kräver att man sparar kvitton och vågar fråga. Nästa gång köper jag nog nytt, med både garanti och bytesrätt. Men först ska maskinen få en chans."
    ],
    "wordCount": 154,
    "glossary": [
      {
        "word": "begagnad",
        "translation": "usado"
      },
      {
        "word": "garanti",
        "translation": "garantia"
      },
      {
        "word": "bytesrätt",
        "translation": "direito de troca"
      },
      {
        "word": "öppet köp",
        "translation": "direito de devolução"
      },
      {
        "word": "fabrikationsfel",
        "translation": "defeito de fabricação"
      },
      {
        "word": "kvitto",
        "translation": "recibo"
      },
      {
        "word": "hållbarhet",
        "translation": "durabilidade/sustentabilidade"
      },
      {
        "word": "slänga",
        "translation": "jogar fora"
      }
    ],
    "targetWords": [
      "begagnad",
      "kundtjänst",
      "fabrikationsfel",
      "garanti",
      "öppet köp",
      "bytesrätt",
      "kvittot",
      "slänga"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad var problemet med kaffemaskinen?",
        "options": [
          "Den läckte vatten",
          "Den var för stor",
          "Den saknade kabel",
          "Den var för dyr"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att den läckte vatten hemma."
      },
      {
        "kind": "inference",
        "prompt": "Varför lämnade personen inte bara maskinen?",
        "options": [
          "Det kändes slösigt och ohållbart",
          "Hon hade ingen sophink",
          "Butiken förbjöd det",
          "Maskinen var ny"
        ],
        "correctIndex": 0,
        "explanation": "Hon tänkte att det kändes slösigt att slänga den."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'öppet köp'?",
        "options": [
          "Att man kan lämna tillbaka varan och få pengarna tillbaka",
          "Att butiken är öppen",
          "Att varan är gratis",
          "Att man får en ny vara direkt"
        ],
        "correctIndex": 0,
        "explanation": "Öppet köp betyder att man kan ångra köpet och få pengar tillbaka."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att förklara konsumenträtt och hållbar konsumtion",
          "Att sälja kaffemaskiner",
          "Att kritisera butiker",
          "Att lära ut matlagning"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om garanti, bytesrätt och att tänka hållbart."
      }
    ]
  },
  "sv-v9-b1-4": {
    "title": "Lokalnyheter: sammanfatta fakta och skilja på åsikt",
    "titlePt": "Notícias Locais, Resumo & Fato vs. Opinião",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "I går läste jag en artikel i lokaltidningen. Enligt kommunen ska ett nytt bibliotek öppna i höst. Rapporten visar att 60 procent av invånarna vill ha det. Det är ett faktum som bygger på statistik.",
      "I samma tidning fanns en krönika. Författaren anser att biblioteket är slöseri med pengar. Det är en åsikt, inte ett faktum. Att skilja på dem är viktigt: ett påstående kan vara sant eller falskt, men en åsikt är någons värdering.",
      "Jag diskuterade det med min granne. Hon sa: Politiker lovar alltid saker. Jag svarade: Källan till siffrorna är kommunens egen undersökning, så vi kan kontrollera den. Medan vi pratade kom hennes son in och frågade vad vi bråkade om.",
      "Vi bråkade inte, sa vi. I stället för att vara oense om allt, enades vi om en slutsats: ett bibliotek kan vara både dyrt och värdefullt. Min granne ändrade åsikt lite. Det är styrkan med att läsa och tänka efter. Kanske går vi dit tillsammans i höst."
    ],
    "wordCount": 161,
    "glossary": [
      {
        "word": "faktum",
        "translation": "fato"
      },
      {
        "word": "åsikt",
        "translation": "opinião"
      },
      {
        "word": "påstående",
        "translation": "afirmação"
      },
      {
        "word": "källa",
        "translation": "fonte"
      },
      {
        "word": "statistik",
        "translation": "estatística"
      },
      {
        "word": "slutsats",
        "translation": "conclusão"
      },
      {
        "word": "krönika",
        "translation": "crônica/coluna"
      },
      {
        "word": "invånare",
        "translation": "habitante"
      }
    ],
    "targetWords": [
      "Enligt",
      "statistik",
      "krönika",
      "anser",
      "åsikt",
      "faktum",
      "källan",
      "slutsats"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad ska hända i höst enligt artikeln?",
        "options": [
          "Ett nytt bibliotek ska öppna",
          "Skolan ska stänga",
          "Kommunen ska byggas om",
          "Tidningen ska läggas ner"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att ett nytt bibliotek ska öppna i höst."
      },
      {
        "kind": "inference",
        "prompt": "Vad är skillnaden mellan faktum och åsikt?",
        "options": [
          "Ett faktum kan kontrolleras, en åsikt är en värdering",
          "Ingen skillnad",
          "Åsikter är alltid sanna",
          "Fakta är alltid tråkiga"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att ett påstående kan vara sant eller falskt medan en åsikt är en värdering."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'anser' i texten?",
        "options": [
          "Tycker eller menar",
          "Räknar",
          "Bygger",
          "Skriver under"
        ],
        "correctIndex": 0,
        "explanation": "Författaren anser, alltså menar eller tycker."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att lära läsaren skilja på fakta och åsikt i nyheter",
          "Att sälja tidningen",
          "Att beskriva biblioteket i detalj",
          "Att kritisera grannen"
        ],
        "correctIndex": 0,
        "explanation": "Texten övar på att sammanfatta fakta och skilja dem från åsikter."
      }
    ]
  },
  "sv-v9-b1-5": {
    "title": "Förebyggande hälsa: sömnvanor, kost och välbefinnande",
    "titlePt": "Saúde Preventiva: Sono, Nutrição & Bem-Estar Diário",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Jag har börjat tänka mer förebyggande. I stället för att vänta tills jag blir sjuk försöker jag sova bättre. Mina sömnvanor var dåliga: mobilen på kvällen, sent läggdags och kaffe efter klockan fyra. Nu lägger jag undan telefonen en timme innan.",
      "Maten spelar stor roll. Näringsrik mat med fullkorn, grönsaker och fisk ger energi. Fibrer hjälper magen, och dagsljus mitt på dagen gör att jag sover bättre på natten. Immunförsvaret mår bra av regelbunden motion och tillräckligt med vatten.",
      "Trots att jag är trött på kvällen väljer jag ofta en promenad. På kvällen går jag gärna ut en stund, även om det regnar. Ofta är det just då jag känner mig lättare. Efter en vecka märkte jag att jag orkade mer på jobbet.",
      "Min vän sa en synpunkt som jag tänker på: Det ska vara hållbart, inte perfekt. Jag håller med. Ibland blir det godis och sen film, och det är okej. Öppet köp finns i butiken, men hälsan har ingen ångerrätt, skrattade hon. Välbefinnande är en vana, inte en tävling."
    ],
    "wordCount": 171,
    "glossary": [
      {
        "word": "förebyggande",
        "translation": "preventivo"
      },
      {
        "word": "sömnvanor",
        "translation": "hábitos de sono"
      },
      {
        "word": "näringsrik",
        "translation": "nutritivo"
      },
      {
        "word": "fullkorn",
        "translation": "grãos integrais"
      },
      {
        "word": "dagsljus",
        "translation": "luz do dia"
      },
      {
        "word": "immunförsvar",
        "translation": "sistema imunológico"
      },
      {
        "word": "läggdags",
        "translation": "hora de dormir"
      },
      {
        "word": "välbefinnande",
        "translation": "bem-estar"
      }
    ],
    "targetWords": [
      "förebyggande",
      "sömnvanor",
      "läggdags",
      "Näringsrik",
      "fullkorn",
      "Fibrer",
      "dagsljus",
      "Immunförsvaret"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad gör personen en timme innan hon sover nu?",
        "options": [
          "Lägger undan telefonen",
          "Dricker kaffe",
          "Springer en mil",
          "Äter godis"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger: Nu lägger jag undan telefonen en timme innan."
      },
      {
        "kind": "inference",
        "prompt": "Varför väljer hon en promenad trots att hon är trött?",
        "options": [
          "Hon känner sig lättare efteråt",
          "Hon måste träna hårt",
          "Det är ett krav",
          "Hon vill inte sova"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att det är just då hon känner sig lättare."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'förebyggande' i texten?",
        "options": [
          "Att göra något innan problemet uppstår",
          "Att bota en sjukdom efteråt",
          "Att gå före i kön",
          "Att bygga ett hus"
        ],
        "correctIndex": 0,
        "explanation": "Hon vill undvika sjukdom genom att sova och äta bättre innan."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att beskriva enkla vanor för bättre hälsa",
          "Att sälja vitamintabletter",
          "Att lära ut en diet",
          "Att kritisera sjukvården"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om sömn, mat och välbefinnande."
      }
    ]
  },
  "sv-v9-b1-6": {
    "title": "Filmrecensioner, serier och argumenterad kulturkritik",
    "titlePt": "Crítica Cultural: Cinema, Séries & Argumentação",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "I går såg jag en svensk film som heter Den långa natten. Manus är starkt, och skådespeleriet är trovärdigt. Regissören använder få ord men mycket tystnad. Handling är enkel: en familj väntar på ett besked.",
      "Däremot är slutet förutsägbart. Trots att jag gillade filmen, kände jag att den sista scenen var för lätt. Filmmusiken är däremot utmärkt och stämningen är tät som dimma. Medan jag satt i salongen glömde jag nästan tiden.",
      "En bra recension ska inte bara säga bra eller dålig. Man måste argumentera: ge exempel, jämföra och förklara varför. Jag skriver därför tre rader om varje film: vad den handlar om, vad som fungerar och vad som inte gör det.",
      "Jag rekommenderar filmen till den som gillar lugna berättelser. Men om du vill ha action, välj något annat. En serie kan vara bättre för en regnig helg. Faktum är att smaken skiljer sig, och det är okej. Öppet köp gäller inte på bio, så välj noga!"
    ],
    "wordCount": 158,
    "glossary": [
      {
        "word": "manus",
        "translation": "roteiro"
      },
      {
        "word": "skådespeleri",
        "translation": "atuação"
      },
      {
        "word": "handling",
        "translation": "enredo"
      },
      {
        "word": "trovärdig",
        "translation": "verossímil"
      },
      {
        "word": "förutsägbar",
        "translation": "previsível"
      },
      {
        "word": "stämning",
        "translation": "atmosfera"
      },
      {
        "word": "regissör",
        "translation": "diretor"
      },
      {
        "word": "recension",
        "translation": "resenha/crítica"
      }
    ],
    "targetWords": [
      "Manus",
      "skådespeleriet",
      "trovärdigt",
      "Handling",
      "Däremot",
      "förutsägbart",
      "Trots att",
      "stämningen"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad tycker recensenten om slutet?",
        "options": [
          "Det är förutsägbart",
          "Det är bäst i filmen",
          "Det saknas",
          "Det är roligt"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger: Däremot är slutet förutsägbart."
      },
      {
        "kind": "inference",
        "prompt": "Varför ger hon tre rader om varje film?",
        "options": [
          "För att en recension ska argumentera, inte bara tycka",
          "För att filmen är tre timmar",
          "För att hon får betalt per rad",
          "För att hon inte kan skriva mer"
        ],
        "correctIndex": 0,
        "explanation": "Hon säger att en recension måste argumentera och förklarar sitt sätt."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'trovärdigt' skådespeleri?",
        "options": [
          "Det känns äkta och övertygande",
          "Det är roligt",
          "Det är dyrt",
          "Det är kort"
        ],
        "correctIndex": 0,
        "explanation": "Trovärdigt betyder att det känns äkta."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att recensera en film och visa hur man argumenterar",
          "Att sälja biobiljetter",
          "Att beskriva en regissörs liv",
          "Att lista svenska filmer"
        ],
        "correctIndex": 0,
        "explanation": "Texten är en recension med argument och en metod."
      }
    ]
  },
  "sv-v9-b1-7": {
    "title": "Boende: hyresvillkor, grannar och felanmälan",
    "titlePt": "Moradia: Cláusulas de Aluguel, Vizinhança & Reparos",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Hej! Jag hyr en lägenhet i Solna. I går upptäckte jag en vattenläcka under diskbänken. Klockan var sent, så jag ringde fastighetsskötaren och gjorde en felanmälan direkt. Han sa att någon skulle komma nästa dag.",
      "Det är bra att känna till sina villkor. Hyresvärden ansvarar för underhåll av vitvaror och rör. Deposition betalas ofta innan man flyttar in, och vid flytt görs en besiktning. Uppsägningstid står i kontraktet, ofta tre månader.",
      "Tvättstugan är gemensam. Man bokar tid och tar hänsyn: man städar efter sig och spelar inte musik högt. Under tiden jag väntade på reparatören lyssnade jag på en podd i hörlurar för att inte störa grannen.",
      "Reparationen tog en timme. Faktum är att det gick snabbt när jag först skickade en bild på läckan. Förebyggande är bäst: jag ska kontrollera rören en gång i månaden. Jag ska också spara numret till fastighetsskötaren i telefonen. Nu är allt torrt, och jag kan äntligen laga mat igen."
    ],
    "wordCount": 156,
    "glossary": [
      {
        "word": "vattenläcka",
        "translation": "vazamento de água"
      },
      {
        "word": "fastighetsskötare",
        "translation": "zelador"
      },
      {
        "word": "felanmälan",
        "translation": "registro de defeito"
      },
      {
        "word": "hyresvärd",
        "translation": "locador"
      },
      {
        "word": "deposition",
        "translation": "depósito caução"
      },
      {
        "word": "uppsägningstid",
        "translation": "prazo de aviso prévio"
      },
      {
        "word": "besiktning",
        "translation": "vistoria"
      },
      {
        "word": "vitvaror",
        "translation": "eletrodomésticos"
      }
    ],
    "targetWords": [
      "vattenläcka",
      "fastighetsskötaren",
      "felanmälan",
      "Hyresvärden",
      "Deposition",
      "besiktning",
      "Uppsägningstid",
      "underhåll"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad hände i lägenheten?",
        "options": [
          "En vattenläcka under diskbänken",
          "En brand i köket",
          "Ett inbrott",
          "En trasig hiss"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att hon upptäckte en vattenläcka under diskbänken."
      },
      {
        "kind": "inference",
        "prompt": "Varför gick reparationen snabbare än väntat?",
        "options": [
          "Hon skickade en bild på läckan",
          "Hon betalade extra",
          "Grannen reparerade själv",
          "Hyresvärden var bortrest"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att det gick snabbt när hon först skickade en bild."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad är deposition?",
        "options": [
          "En summa pengar som betalas innan man flyttar in",
          "En avgift för tvättstugan",
          "Lönen för fastighetsskötaren",
          "En böter för felanmälan"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att deposition ofta betalas innan man flyttar in."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att förklara hur man hanterar problem i en hyreslägenhet",
          "Att sälja lägenheter",
          "Att klaga på grannen",
          "Att beskriva Solna"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om felanmälan, villkor och hänsyn."
      }
    ]
  },
  "sv-v9-b1-8": {
    "title": "B1-repetition: presentera ett praktiskt förslag med för- och nackdelar",
    "titlePt": "Revisão Integradora B1: Proposta Prática com Prós & Contras",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Jag vill presentera ett förslag: ett sopsorteringsrum i källaren. Å ena sidan finns redan kärl utomhus. Å andra sidan är de ofta fulla och luktar illa. En fördel med ett rum är att det blir lättare att sortera året runt.",
      "En nackdel är kostnaden. Eftersom vi måste betala för bygget, föreslår jag en testperiod på sex månader. Under tiden kan vi mäta hur mycket vi sorterar. Om det lönar sig, behåller vi rummet. Innan vi bestämmer något, bör alla få säga sitt.",
      "Min granne är skeptisk. Hon säger att hon aldrig hinner sortera, och att det är lättare att slänga allt i samma påse. Jag svarar att jag gärna hjälper till i början. Tillsammans kan vi förebygga problemet med dålig sortering.",
      "Sammanfattningsvis rekommenderar jag förslaget med en testperiod. Vi behöver en slutgiltig utvärdering efter sex månader. Först då kan vi veta om det är värt pengarna. Jag hoppas att vi kan diskutera detta på nästa möte. Vad tycker ni?"
    ],
    "wordCount": 159,
    "glossary": [
      {
        "word": "förslag",
        "translation": "proposta"
      },
      {
        "word": "å ena sidan",
        "translation": "por um lado"
      },
      {
        "word": "å andra sidan",
        "translation": "por outro lado"
      },
      {
        "word": "fördel",
        "translation": "vantagem"
      },
      {
        "word": "nackdel",
        "translation": "desvantagem"
      },
      {
        "word": "testperiod",
        "translation": "período de teste"
      },
      {
        "word": "löna sig",
        "translation": "valer a pena"
      },
      {
        "word": "utvärdering",
        "translation": "avaliação"
      }
    ],
    "targetWords": [
      "Å ena sidan",
      "Å andra sidan",
      "fördel",
      "nackdel",
      "testperiod",
      "lönar sig",
      "Sammanfattningsvis",
      "slutgiltig"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad är förslaget?",
        "options": [
          "Ett sopsorteringsrum i källaren",
          "En ny tvättstuga",
          "Ett kafé i källaren",
          "Fler kärl utomhus"
        ],
        "correctIndex": 0,
        "explanation": "Texten börjar med förslaget om ett sopsorteringsrum i källaren."
      },
      {
        "kind": "inference",
        "prompt": "Varför föreslår hon en testperiod?",
        "options": [
          "För att kostnaden är osäker och man vill utvärdera",
          "För att grannen vill det",
          "För att rummet redan finns",
          "För att sopsortering är förbjuden"
        ],
        "correctIndex": 0,
        "explanation": "Hon föreslår en testperiod eftersom bygget kostar pengar, och sedan ska man utvärdera."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'det lönar sig'?",
        "options": [
          "Det är värt besväret",
          "Det kostar inget",
          "Det är farligt",
          "Det är förbjudet"
        ],
        "correctIndex": 0,
        "explanation": "Att löna sig betyder att det är värt insatsen."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att presentera ett förslag med för- och nackdelar",
          "Att klaga på källaren",
          "Att sälja soptunnor",
          "Att lära ut matematik"
        ],
        "correctIndex": 0,
        "explanation": "Texten är en strukturerad B1-repetition av förslag, argument och utvärdering."
      }
    ]
  },
  "sv-idioms-b1": {
    "title": "Svenska Idiom och Uttryck",
    "titlePt": "Expressões Idiomáticas Suecas",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "När jag kom till jobbet i morse sa min kollega: Ingen ko på isen! Hon menade att allt var lugnt. Sedan sa hon att jag slog huvudet på spiken när jag gissade felet i rapporten. Det betydde att jag hade träffat precis rätt.",
      "Idiom är fasta uttryck som inte betyder exakt det som orden säger. Om någon har en räv bakom örat, är personen listig eller har något att dölja. Att kasta in handduken betyder att ge upp. Att ha tur i oturen betyder att något dåligt ändå gick bra.",
      "Min kollega berättade en historia. Hon hade förlorat bussen men hittat en plånbok på hållplatsen. Tur i oturen, sa hon. En annan kollega skrattade och sa: Nu får vi inte kasta in handduken. Vi måste ta reda på ägaren. Till slut hittade vi honom.",
      "På kvällen skrev jag ner uttrycken i min anteckningsbok. Lagom många åt gången, tänkte jag. Svenska idiom är roliga men kräver tid och sammanhang. Nästa vecka ska jag försöka använda ett av dem i ett samtal. Ingen ko på isen!"
    ],
    "wordCount": 174,
    "glossary": [
      {
        "word": "idiom",
        "translation": "expressão idiomática"
      },
      {
        "word": "uttryck",
        "translation": "expressão"
      },
      {
        "word": "listig",
        "translation": "astuto"
      },
      {
        "word": "dölja",
        "translation": "esconder"
      },
      {
        "word": "handduk",
        "translation": "toalha"
      },
      {
        "word": "hållplats",
        "translation": "ponto de ônibus"
      },
      {
        "word": "plånbok",
        "translation": "carteira"
      },
      {
        "word": "sammanhang",
        "translation": "contexto"
      }
    ],
    "targetWords": [
      "Ingen ko på isen",
      "slog huvudet på spiken",
      "räv bakom örat",
      "kasta in handduken",
      "tur i oturen",
      "Lagom",
      "tid",
      "sammanhang"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad betyder 'Ingen ko på isen'?",
        "options": [
          "Allt är lugnt",
          "Det är farligt",
          "Kon har rymt",
          "Det är kallt"
        ],
        "correctIndex": 0,
        "explanation": "Kollegan menade att allt var lugnt."
      },
      {
        "kind": "inference",
        "prompt": "Varför sa kollegan 'tur i oturen'?",
        "options": [
          "Hon förlorade bussen men hittade en plånbok",
          "Hon vann en bil",
          "Hon hittade bussen",
          "Hon tappade plånboken"
        ],
        "correctIndex": 0,
        "explanation": "Hon förlorade bussen men hittade en plånbok, alltså något bra i det dåliga."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'kasta in handduken'?",
        "options": [
          "Att ge upp",
          "Att tvätta",
          "Att kasta bort tid",
          "Att boxas"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att det betyder att ge upp."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att förklara några svenska idiom i sammanhang",
          "Att lära ut grammatik",
          "Att beskriva en bussresa",
          "Att sälja en handduk"
        ],
        "correctIndex": 0,
        "explanation": "Texten presenterar och förklarar svenska idiom."
      }
    ]
  },
  "sv-slang-b1": {
    "title": "Svensk Slang i Vardagen",
    "titlePt": "Gírias Suecas do Dia a Dia",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Idag tog jag en kaffe med min vän Oskar på ett kafé i Södermalm. Han sa: Grymt, vad skönt att se dig! Jag svarade: Schysst att du kom! Vi pratade länge, och han berättade att han fått nytt jobb. Kanon, sa jag. Fett kul!",
      "Slang är informella ord som används i vardagen. Grymt och fett kan betyda mycket bra, även om grundbetydelsen är något annat. Softa betyder att ta det lugnt. Orka betyder att ha kraft, men används också som en suck: Jag orkar inte!",
      "Min vän är från Göteborg och använder andra ord än jag. Han säger la och ba, som är typiska för västkusten. Jag förstår nästan allt, men ibland måste jag fråga: Vad menar du? Det är ingen fara, svarar han. Språk handlar om sammanhang.",
      "På kvällen skrev jag ett meddelande till Oskar: Tack för idag, det var grymt! Han svarade med en emoji. Jag skrattade. Slang är inte fel, men man ska vara försiktig i formella situationer. Till jobbet skriver jag hellre tack för ett bra möte. Till vänner kan jag skriva fett bra!"
    ],
    "wordCount": 178,
    "glossary": [
      {
        "word": "slang",
        "translation": "gíria"
      },
      {
        "word": "vardagen",
        "translation": "o dia a dia"
      },
      {
        "word": "grundbetydelse",
        "translation": "significado básico"
      },
      {
        "word": "informell",
        "translation": "informal"
      },
      {
        "word": "formell",
        "translation": "formal"
      },
      {
        "word": "sammanhang",
        "translation": "contexto"
      },
      {
        "word": "meddelande",
        "translation": "mensagem"
      },
      {
        "word": "emöji",
        "translation": "emoji"
      }
    ],
    "targetWords": [
      "Grymt",
      "Schysst",
      "Kanon",
      "Fett",
      "Softa",
      "Orka",
      "Tack",
      "Kaffe"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad betyder 'softa' enligt texten?",
        "options": [
          "Att ta det lugnt",
          "Att springa",
          "Att äta",
          "Att skrika"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att softa betyder att ta det lugnt."
      },
      {
        "kind": "inference",
        "prompt": "Varför ska man vara försiktig med slang på jobbet?",
        "options": [
          "Slang är informellt och passar inte alla situationer",
          "Arbetsgivaren förbjuder svenska",
          "Slang är alltid fult",
          "Man får inte skriva meddelanden"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att slang är informellt och att man i formella situationer väljer andra ord."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'Grymt' i samtalet?",
        "options": [
          "Mycket bra",
          "Äckligt",
          "Ledsamt",
          "Tråkigt"
        ],
        "correctIndex": 0,
        "explanation": "Grymt används som mycket bra i det här sammanhanget."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att visa svensk slang och när man kan använda den",
          "Att lära ut formell svenska",
          "Att beskriva Södermalm",
          "Att sälja kaffe"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om slang i vardagen och skillnader i register."
      }
    ]
  },
  "sv-b2-1": {
    "title": "Tredje konditionalis och konjunktiv \"vore\"",
    "titlePt": "Tredje konditionalis och konjunktiv \"vore\"",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Om jag hade vetat hur mycket tid projektet skulle ta, hade jag aldrig tackat ja. Det är lätt att säga efteråt. I efterhand ser allting tydligt ut, och man kan ångra beslut som kändes självklara då. Men då fanns bara den information som fanns, och ingen kunde sannolikt förutse allt.",
      "Tredje konditionalis handlar om det som inte blev. Formeln är: om plus pluskvamperfekt i villkoret, skulle plus infinitiv i följden. Om vi hade planerat bättre, skulle vi ha undvikit förseningen. Om jag vore chef, skulle jag ändra ansvarsfördelningen. Formen vore används i hypotetiska sammanhang, särskilt i skrift.",
      "Vi försökte rädda situationen, men det var förgäves. En kollega sa: Det hade varit önskvärt med en tydligare tidplan. Jag höll med. Vi hade inte bara kunnat skylla på otur; vi borde också ha frågat tidigare. Det är den jobbiga delen av att ångra något: man ser sin egen del.",
      "Nästa gång vill jag göra annorlunda. Om jag hade en ny chans, skulle jag börja med att ställa tre frågor: Vad är målet? Vad kan gå fel? Vem ansvarar för vad? Jag kan inte ändra det förflutna, men jag kan ändra hur jag tänker framåt. Det är trots allt det enda jag kan påverka.",
      "Det finns också en kollektiv sida av misstagen. Efter projektet hade vi en genomgång där alla fick säga vad de lärt sig. Ingen pekades ut, och det gjorde att ärligheten ökade. En kollega beskrev hur hon tidigare hade varit tyst i möten; nu vågade hon säga ifrån. Vi enades om två rutiner: kortare avstämningar och en tydlig ägare för varje fråga. Det låter enkelt, men redan första veckan märkte vi skillnad. Om jag hade fått göra om allt, skulle jag fortfarande inte haft all information. Det jag kan välja är hur jag reagerar. Att erkänna sin del är början på en bättre plan, och nästa gång vill jag vara den som frågar först i stället för den som gissar."
    ],
    "wordCount": 320,
    "glossary": [
      {
        "word": "konditionalis",
        "translation": "condicional"
      },
      {
        "word": "pluskvamperfekt",
        "translation": "mais-que-perfeito"
      },
      {
        "word": "villkor",
        "translation": "condição"
      },
      {
        "word": "följd",
        "translation": "consequência"
      },
      {
        "word": "förgäves",
        "translation": "em vão"
      },
      {
        "word": "ångra",
        "translation": "arrepender-se"
      },
      {
        "word": "ansvarsfördelning",
        "translation": "divisão de responsabilidades"
      },
      {
        "word": "önskvärt",
        "translation": "desejável"
      }
    ],
    "targetWords": [
      "Om jag hade vetat",
      "skulle",
      "vore",
      "förgäves",
      "önskvärt",
      "ångra",
      "ansvarsfördelningen",
      "sannolikt"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vilken formel beskriver tredje konditionalis enligt texten?",
        "options": [
          "Om + pluskvamperfekt, skulle + infinitiv",
          "Om + presens, ska + infinitiv",
          "Om + imperativ, vill + infinitiv",
          "Om + futurum, kan + infinitiv"
        ],
        "correctIndex": 0,
        "explanation": "Texten anger: om plus pluskvamperfekt i villkoret, skulle plus infinitiv i följden."
      },
      {
        "kind": "inference",
        "prompt": "Varför säger texten att det är lätt att säga efteråt?",
        "options": [
          "För att man i efterhand ser vad som gick fel",
          "För att man glömmer allt",
          "För att projektet var enkelt",
          "För att ingen lyssnade"
        ],
        "correctIndex": 0,
        "explanation": "I efterhand ser allt tydligt ut, enligt texten."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'förgäves' i texten?",
        "options": [
          "Utan att lyckas",
          "Med stor framgång",
          "I hemlighet",
          "Av misstag"
        ],
        "correctIndex": 0,
        "explanation": "De försökte rädda situationen men det gav inget resultat."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att förklara tredje konditionalis och reflektera över beslut",
          "Att sälja en tidplan",
          "Att kritisera en kollega",
          "Att beskriva ett projekt steg för steg"
        ],
        "correctIndex": 0,
        "explanation": "Texten förklarar konstruktionen och använder den i en eftertanke."
      }
    ]
  },
  "sv-b2-2": {
    "title": "Konnektorer och nyanserade kontraster",
    "titlePt": "Konnektorer och nyanserade kontraster",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Företaget redovisade stark tillväxt under året. Emellertid minskade marginalerna, och ledningen varnade för att konkurrenskraften kunde försvagas. Likväl beslutade styrelsen att höja investeringarna. Däremot sköts utdelningen fram till nästa år. Dessutom öppnades två nya marknader.",
      "Konnektorer styr hur vi läser en text. Emellertid marknader en oväntad vändning: det positiva följs av något negativt. Likväl betyder trots det. Däremot jämför två saker: ena sidan så, andra sidan annorlunda. Dessutom lägger till information. Å ena sidan och å andra sidan säger uttryckligen att två synpunkter ska vägas mot varandra.",
      "I debatten sa en politiker: Å ena sidan behöver vi mer energi, å andra sidan måste vi minska utsläppen. En annan svarade: Det är sant, men vi måste också se helheten. Emellertid är det inte alla som håller med. Likväl fortsätter samtalen, och det är bra.",
      "Min lärare säger att man ska vara sparsam med konnektorer. Om varje mening börjar med däremot eller dessutom, förlorar orden sin kraft. Bättre är att använda dem där de verkligen behövs. Jag övar nu på att skriva kort och sedan välja: behöver jag en kontrast, en tillägg eller en slutsats? Det gör texten både klarare och mer nyanserad.",
      "Jag märker samma sak när jag skriver uppsatser. Ofta är första utkastet fullt av konnektorer: dessutom, emellertid, likväl. Sedan stryker jag hälften, och texten blir bättre. En lärare sa till mig: Sätt punkt när tanken är slut i stället för att gömma den bakom ett däremot. Det var ett hårt men klokt råd. Samtidigt behöver vissa texter fler signalord: i en rapport måste läsaren lätt kunna följa vad som är orsak, kontrast och slutsats. Därför tänker jag på min läsare innan jag väljer. Det bästa testet är att låta någon annan läsa och säga var de tappar tråden. Emellertid är det alltid läsaren som avgör om texten fungerar, inte jag."
    ],
    "wordCount": 301,
    "glossary": [
      {
        "word": "konnektor",
        "translation": "conector"
      },
      {
        "word": "marginal",
        "translation": "margem"
      },
      {
        "word": "konkurrenskraft",
        "translation": "competitividade"
      },
      {
        "word": "utdelning",
        "translation": "dividendo"
      },
      {
        "word": "vändning",
        "translation": "reviravolta"
      },
      {
        "word": "kontrast",
        "translation": "contraste"
      },
      {
        "word": "synpunkt",
        "translation": "ponto de vista"
      },
      {
        "word": "sparsam",
        "translation": "parcimonioso"
      }
    ],
    "targetWords": [
      "Emellertid",
      "Likväl",
      "Däremot",
      "Dessutom",
      "Å ena sidan",
      "Å andra sidan",
      "tillägg",
      "kontrast"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad beslutade styrelsen enligt texten?",
        "options": [
          "Att höja investeringarna",
          "Att stänga två marknader",
          "Att sälja företaget",
          "Att betala ut mer utdelning"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att styrelsen beslutade att höja investeringarna."
      },
      {
        "kind": "inference",
        "prompt": "Varför ska man vara sparsam med konnektorer?",
        "options": [
          "De förlorar kraft om de används hela tiden",
          "De är förbjudna i skrift",
          "De gör texten längre",
          "Läraren ogillar svenska"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att orden förlorar sin kraft om varje mening börjar med dem."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'Likväl' i texten?",
        "options": [
          "Trots det",
          "Därför",
          "Förmodligen",
          "Samtidigt"
        ],
        "correctIndex": 0,
        "explanation": "Texten förklarar att likväl betyder trots det."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att visa hur konnektorer skapar nyans i en text",
          "Att rapportera företagets ekonomi exakt",
          "Att lära ut engelska",
          "Att kritisera politiker"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om kontrast- och tilläggskonnektorers funktion."
      }
    ]
  },
  "sv-b2-3": {
    "title": "Emfatisk omskrivning och partiklarna ju, väl, nog",
    "titlePt": "Emfatisk omskrivning och partiklarna ju, väl, nog",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Det var i Stockholm som vi först möttes, inte i Göteborg. Det är just den meningen jag vill lära mig bygga: Det var X som Y. Genom att flytta fokus kan man betona något särskilt. Det var i går som problemet uppstod. Det var hon som fattade beslutet. Egentligen visste vi det redan, men nu blev det tydligt.",
      "Små partiklar gör mycket. Ju markerar något som lyssnaren borde känna till: Det är ju klart att det regnar. Väl söker bekräftelse: Du kommer väl? Nog uttrycker sannolikhet eller eftertanke: Han är nog hemma. Faktiskt kan betyda överraskande nog: Det gick faktiskt bra. Knappast betyder nästan inte: Det är knappast sant.",
      "Skillnaden kan vara avgörande. Om jag säger Du är väl trött, kan det låta omtänksamt. Om jag säger Du är nog trött, låter det mer som en slutsats. I längden lär man sig nyanserna genom att lyssna. Det är svårt att avgöra exakt vad en partikel betyder, men man känner igen tonen.",
      "Att förebygga missförstånd är viktigt. Jag frågar hellre: Menar du att det är klart? än gissar. Det är ju bättre att fråga en gång för mycket. Knappast någon blir arg för det. Och om jag har fel? Då rättar någon mig nog.",
      "Det händer också i vardagen att jag hör fel nyans. En vän sa: Du är väl inte arg? Jag svarade: Nej, varför det? Hon menade det vänligt, men jag hörde en anklagelse. Partikeln väl kan nämligen låta både mjuk och spetsig beroende på tonen. Efteråt skrattade vi åt missförståndet. Egentligen är det intressant: samma ord kan bära helt olika känsla. Nu när jag blir osäker försöker jag fråga i stället för att gissa. Jag säger: Menar du att...? Då brukar samtalet klarna. Det är nog det bästa knep jag lärt mig: små ord behöver ofta en stor fråga."
    ],
    "wordCount": 301,
    "glossary": [
      {
        "word": "emfatisk",
        "translation": "enfático"
      },
      {
        "word": "omskrivning",
        "translation": "reformulação/perífrase"
      },
      {
        "word": "partikel",
        "translation": "partícula"
      },
      {
        "word": "betona",
        "translation": "enfatizar"
      },
      {
        "word": "bekräftelse",
        "translation": "confirmação"
      },
      {
        "word": "sannolikhet",
        "translation": "probabilidade"
      },
      {
        "word": "avgörande",
        "translation": "decisivo"
      },
      {
        "word": "missförstånd",
        "translation": "mal-entendido"
      }
    ],
    "targetWords": [
      "Det var i Stockholm som",
      "ju",
      "väl",
      "nog",
      "Faktiskt",
      "Knappast",
      "Egentligen",
      "avgörande"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad betyder partikeln 'nog' enligt texten?",
        "options": [
          "Sannolikhet eller eftertanke",
          "Säkerhet utan tvekan",
          "En fråga",
          "En artig begäran"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att nog uttrycker sannolikhet eller eftertanke."
      },
      {
        "kind": "inference",
        "prompt": "Varför kan 'Du är väl trött' låta omtänksamt?",
        "options": [
          "Partikeln väl söker bekräftelse och låter mjuk",
          "Det är en order",
          "Det är sarkasm alltid",
          "Man byter språk"
        ],
        "correctIndex": 0,
        "explanation": "Väl söker bekräftelse, och texten säger att det kan låta omtänksamt."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'avgörande' i texten?",
        "options": [
          "Av stor betydelse",
          "Lätt att glömma",
          "Otydligt",
          "Färdigt"
        ],
        "correctIndex": 0,
        "explanation": "Skillnaden kan vara avgörande, alltså mycket viktig."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att förklara emfatisk omskrivning och småpartiklars nyanser",
          "Att lära ut svensk historia",
          "Att beskriva Stockholm",
          "Att kritisera grammatik"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om betoning och partiklar."
      }
    ]
  },
  "sv-b2-4": {
    "title": "Förhandling, avtal och kompromisser",
    "titlePt": "Förhandling, avtal och kompromisser",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Vi träffades för att förhandla om ett nytt avtal. Leverantören ville ha kortare uppsägningstid, men vi behövde trygghet. Samtalet började lugnt. En av parterna sa: Förutsatt att priset inte höjs, kan vi gå med på det. Det är ett villkor, svarade vi, och villkor måste vara tydliga.",
      "Att förhandla handlar om att förstå den andras behov, inte bara sin egen position. Vi frågade: Vad behöver ni för att känna er trygga? Svaret var en ömsesidig överenskommelse om testperiod. Vi sträckte oss till att acceptera sex månader, och de sträckte sig till att sänka priset.",
      "En bra kompromiss är inte att alla får exakt vad de vill. Den är en lösning som ingen behöver ångra. Vår jurist läste igenom texten och markerade tre oklarheter. Vi skrev om dem tillsammans. Det tog tre timmar, men det var värt det.",
      "Till slut skrev vi under. Båda sidor verkade nöjda, och stämningen var lätt. Jag lärde mig att tystnad också är ett verktyg: den som vågar vänta får ofta bättre svar. Förhandling är ett samtal, inte en kamp. Om man lyssnar mer än man talar, blir avtalet starkare.",
      "Efter underskriften följde det viktigaste: uppföljningen. Vi bestämde en gemensam kontakt och en tid för avstämning varje månad. Det visade sig att avtalet höll, men att vardagen krävde mer än papperet. En mindre oklarhet om leveranstider dök upp redan i vecka två, och vi löste den genom ett kort samtal i stället för ännu en juridisk runda. Det byggde förtroende. Min chef säger att ett avtal är början på en relation, inte slutet på en förhandling. Jag tror att hon har rätt. Om parterna lyssnar även efter att pennan har lagts ner, blir samarbetet mycket starkare."
    ],
    "wordCount": 280,
    "glossary": [
      {
        "word": "förhandla",
        "translation": "negociar"
      },
      {
        "word": "uppsägningstid",
        "translation": "prazo de aviso prévio"
      },
      {
        "word": "villkor",
        "translation": "condição/cláusula"
      },
      {
        "word": "ömsesidig",
        "translation": "mútuo"
      },
      {
        "word": "överenskommelse",
        "translation": "acordo"
      },
      {
        "word": "sträcka sig till",
        "translation": "estender-se até/ceder até"
      },
      {
        "word": "oklarhet",
        "translation": "ambiguidade"
      },
      {
        "word": "stämning",
        "translation": "clima"
      }
    ],
    "targetWords": [
      "Förutsatt att",
      "uppsägningstid",
      "villkor",
      "förhandla",
      "ömsesidig",
      "sträckte oss till",
      "kompromiss",
      "avtalet"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad ville leverantören enligt texten?",
        "options": [
          "Kortare uppsägningstid",
          "Längre testperiod",
          "Högre pris",
          "Inget avtal"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att leverantören ville ha kortare uppsägningstid."
      },
      {
        "kind": "inference",
        "prompt": "Varför sägs tystnad vara ett verktyg?",
        "options": [
          "Den som vågar vänta får ofta bättre svar",
          "Det är artigt att inte prata",
          "Man glömmer villkoren",
          "Motparten somnar"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger uttryckligen att den som vågar vänta ofta får bättre svar."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'ömsesidig överenskommelse'?",
        "options": [
          "En överenskommelse som båda parter accepterar",
          "Ett ensidigt beslut",
          "Ett muntligt löfte utan värde",
          "En juridisk dom"
        ],
        "correctIndex": 0,
        "explanation": "Ömsesidig betyder att det gäller båda parter."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att beskriva en förhandling och hur man når en kompromiss",
          "Att sälja juridiska tjänster",
          "Att kritisera leverantören",
          "Att förklara hur man skriver under sitt namn"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om förhandling, villkor och kompromiss."
      }
    ]
  },
  "sv-b2-5": {
    "title": "Bostadsmarknad, ränta och privatekonomi",
    "titlePt": "Bostadsmarknad, ränta och privatekonomi",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "När Sara och Daniel skulle köpa sin första lägenhet fick de läsa på ordentligt. Banken pratade om styrränta, kontantinsats och amortering. Priset hade stigit snabbt, och deras köpkraft var begränsad. Eftersom de behövde ett bolån, jämförde de flera banker innan de bestämde sig.",
      "Inflationen hade legat hög i två år, och räntorna hade stigit. Jämfört med tidigare var ett lån mycket dyrare nu. Enligt bankens rådgivare är amortering ett sätt att minska skulden långsiktigt, men det kan också minska det man har kvar till vardagen. Emellertid betonade hon att ingen rådgivning är personlig sanning; man måste själv avgöra.",
      "Sara gjorde ett kalkylark. Hon räknade på tre scenarier: räntan går upp, räntan stannar, räntan går ner. Det gjorde henne lugnare. Däremot kom en oväntad kostnad: kontantinsatsen måste vara färdig i tid, och det tog längre tid än de trott att spara.",
      "Till slut hittade de en mindre lägenhet i en förort. Den var inte drömmen, men den var deras. Daniel sa: Vi börjar här, sedan får vi se. Sara höll med. En bostad är inte bara en investering, det är ett hem, och det är skillnad på de två. Nu betalar de ränta varje månad, och de lär sig hela tiden.",
      "De första månaderna i lägenheten var en lärorik tid. Avgiften till föreningen kom utöver räntan, och elräkningen var högre än väntat på vintern. Sara började föra bok över alla kostnader, och det gav henne en realistisk bild. Jämfört med hyresrätten var friheten större men ansvaret också tyngre: man måste själv byta filter och hålla koll på sina avtal. Daniel lagade en kran med hjälp av en video på nätet. De skrattade åt sin okunnighet och blev stoltare för varje litet problem de löste. Efter ett år sa Sara: Nu känns det inte som ett lån, utan som ett hem vi bygger tillsammans."
    ],
    "wordCount": 302,
    "glossary": [
      {
        "word": "styrränta",
        "translation": "taxa de juros básica"
      },
      {
        "word": "kontantinsats",
        "translation": "entrada"
      },
      {
        "word": "köpkraft",
        "translation": "poder de compra"
      },
      {
        "word": "amortering",
        "translation": "amortização"
      },
      {
        "word": "inflation",
        "translation": "inflação"
      },
      {
        "word": "bolån",
        "translation": "financiamento imobiliário"
      },
      {
        "word": "kalkylark",
        "translation": "planilha"
      },
      {
        "word": "förort",
        "translation": "subúrbio"
      }
    ],
    "targetWords": [
      "styrränta",
      "kontantinsats",
      "köpkraft",
      "amortering",
      "Inflationen",
      "bolån",
      "Jämfört med",
      "Emellertid"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad gjorde Sara för att känna sig lugnare?",
        "options": [
          "Hon räknade på tre räntescenarier i ett kalkylark",
          "Hon slutade spara",
          "Hon köpte en bil",
          "Hon lånade mer pengar"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att hon räknade på tre scenarier, vilket gjorde henne lugnare."
      },
      {
        "kind": "inference",
        "prompt": "Varför var lägenheten inte 'drömmen' men ändå viktig?",
        "options": [
          "Den var mindre och i en förort, men den blev deras hem",
          "Den var för dyr",
          "De ångrade köpet",
          "Den hade inget kök"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att den inte var drömmen men att den var deras, och att en bostad är ett hem."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad är kontantinsats?",
        "options": [
          "Den del av priset man betalar själv utan lån",
          "Räntan på lånet",
          "Månadskostnaden för el",
          "En skatt på bostäder"
        ],
        "correctIndex": 0,
        "explanation": "Det är den egna kontantdelen vid köp av bostad."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att förklara bostadsköp och privatekonomiska begrepp",
          "Att ge en garanterad investeringstips",
          "Att sälja en lägenhet",
          "Att kritisera banker"
        ],
        "correctIndex": 0,
        "explanation": "Texten förklarar begrepp och visar hur ett par resonerar kring köp."
      }
    ]
  },
  "sv-b2-6": {
    "title": "Particip och skillnaden mellan vara och bli",
    "titlePt": "Particip och skillnaden mellan vara och bli",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Kursen var uppskjuten två veckor, och tentan blev avslutad först i juni. Studerande från hela landet deltog. Det var en inspirerande föreläsning, men jag blev förvånad över hur svårt det var att hinna läsa allt. Efter första dagen var jag trött men nyfiken.",
      "Particip används som adjektiv: en uppskjuten kurs, en avslutad uppgift, ett inspirerande samtal, en förvånad student. Skillnaden mellan vara och bli är viktig. Vara beskriver ett tillstånd: Jag är förvånad. Bli beskriver en förändring: Jag blev förvånad. Den ena säger hur det är, den andra vad som hände.",
      "Min lärare sa: Var noga med valet. Om du skriver att arbetet är avslutat, betyder det att det redan är klart. Om du skriver att arbetet blir avslutat, betyder det att det ska slutföras. Det är en liten nyans, men den kan ändra hela betydelsen i en rapport.",
      "Jag övade genom att skriva om meningar. Den inställda bussen blev ersatt. Den ersatta bussen var sen. De studerande var trötta. De blev trötta efter lunch. Till slut kändes det naturligt. Det svåraste var inte regeln, utan att våga skriva om och läsa högt. Nu känns grammatiken lite mer levande.",
      "Efter kursen fortsatte jag att läsa romaner med pennan i handen. Varje gång jag hittar ett particip stryker jag under det och frågar: beskriver det ett tillstånd eller en förändring? Det låter pedantiskt, men det har gjort mig till en bättre läsare. En författare kan skriva hon var förvånad och mena ett tillstånd, eller hon blev förvånad och mena en händelse i handlingen. Skillnaden styr rytmen i texten. Min vän, som läser engelska, säger att hon känner igen problemet: particip är lätta att känna igen men svåra att välja rätt. Min lärare gav ett tips som fungerar: läs meningen högt. Ofta hör man själv vad som låter fel."
    ],
    "wordCount": 297,
    "glossary": [
      {
        "word": "particip",
        "translation": "particípio"
      },
      {
        "word": "uppskjuten",
        "translation": "adiado"
      },
      {
        "word": "avslutad",
        "translation": "concluído"
      },
      {
        "word": "studerande",
        "translation": "estudante"
      },
      {
        "word": "inspirerande",
        "translation": "inspirador"
      },
      {
        "word": "förvånad",
        "translation": "surpreso"
      },
      {
        "word": "tillstånd",
        "translation": "estado"
      },
      {
        "word": "nyans",
        "translation": "nuance"
      }
    ],
    "targetWords": [
      "uppskjuten",
      "avslutad",
      "Studerande",
      "inspirerande",
      "förvånad",
      "blir",
      "tillstånd",
      "förändring"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad är skillnaden mellan vara och bli enligt texten?",
        "options": [
          "Vara beskriver tillstånd, bli beskriver förändring",
          "Vara är formellt, bli informellt",
          "Bli används bara i framtid",
          "Ingen skillnad"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att vara beskriver ett tillstånd och bli en förändring."
      },
      {
        "kind": "inference",
        "prompt": "Varför kan valet av vara eller bli ändra betydelsen i en rapport?",
        "options": [
          "Det visar om något redan är klart eller ska slutföras",
          "Det ändrar inte meningen alls",
          "Det bestämmer rapportens pris",
          "Det är bara stilistik"
        ],
        "correctIndex": 0,
        "explanation": "Texten förklarar att avslutat betyder redan klart, medan blir avslutat betyder ska slutföras."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'uppskjuten' i texten?",
        "options": [
          "Adiar till senare",
          "Kortare än väntat",
          "Avbruten för alltid",
          "Avslutad"
        ],
        "correctIndex": 0,
        "explanation": "Kursen sköts fram två veckor, alltså uppskjuten."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att förklara particip och skillnaden mellan vara och bli",
          "Att klaga på tentan",
          "Att beskriva en resa",
          "Att sälja en kurs"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om grammatiska nyanser och övning."
      }
    ]
  },
  "sv-b2-7": {
    "title": "Energiomställning och klimatpolitik",
    "titlePt": "Energiomställning och klimatpolitik",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Sverige står inför en stor omställning av energisystemet. Utsläppen från fossila bränslen måste minska, samtidigt som elförsörjningen ska vara stabil. Förnybar energi från vind, vatten och sol byggs ut, och koldioxid från industrin ska fångas in. Effektivisering i byggnader och transporter spelar också en roll.",
      "Debatten är inte enkel. Förespråkarna säger att omställningen skapar jobb och stärker försörjningsberedskapen. Kritikerna menar att den är dyr och att elnätet inte hinner med. Förutsatt att investeringarna planeras väl, kan båda sidor få rätt: det kan bli dyrt på kort sikt men lönsamt på lång sikt.",
      "Jag bor i en kommun där ett vindkraftverk byggdes efter långa diskussioner. Många var positiva, men vissa klagade på buller. Beslutet fattades efter en utredning. Samtidigt började skolan spara el med nya lampor. Det visar att klimatpolitik inte bara är nationell; den sker också nära oss.",
      "Enligt forskare räcker det inte att bygga mer ren energi. Vi måste också använda mindre. Det är obekvämt, för det kräver förändrade vanor. Men hänsyn till nästa generation är ett starkt argument. Utsläppen fortsätter i många länder, och ingen kan lösa allt ensam. Ändå är varje minskning viktig.",
      "Det finns också en personlig sida av omställningen. Jag bytte till en elcykel i somras, och det blev lättare att välja bort bilen. Min granne installerade solceller, men det tog två år innan han tyckte att det lönade sig. Samtidigt är inte alla förändringar bekväma. En del av debatten handlar om vem som ska bära kostnaden. Barnfamiljer i glesbygd har svårare att byta transportmedel än jag som bor centralt. Därför tror jag att bra klimatpolitik måste vara både effektiv och rättvis. Annars tappar den stödet, och då blir ingenting gjort. Det är lätt att vara för snabb i sin retorik och för långsam i sin handling."
    ],
    "wordCount": 292,
    "glossary": [
      {
        "word": "omställning",
        "translation": "transição"
      },
      {
        "word": "utsläpp",
        "translation": "emissões"
      },
      {
        "word": "försörjning",
        "translation": "abastecimento"
      },
      {
        "word": "förnybar",
        "translation": "renovável"
      },
      {
        "word": "koldioxid",
        "translation": "dióxido de carbono"
      },
      {
        "word": "effektivisering",
        "translation": "eficiência/otimização"
      },
      {
        "word": "vindkraftverk",
        "translation": "aerogerador"
      },
      {
        "word": "beredskap",
        "translation": "prontidão"
      }
    ],
    "targetWords": [
      "omställning",
      "Utsläppen",
      "försörjningsberedskapen",
      "Förnybar",
      "koldioxid",
      "Effektivisering",
      "Förutsatt att",
      "Samtidigt"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vilka energikällor nämns som förnybara?",
        "options": [
          "Vind, vatten och sol",
          "Kol, olja och gas",
          "Kärnkraft och olja",
          "Torv och kol"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger: Förnybar energi från vind, vatten och sol byggs ut."
      },
      {
        "kind": "inference",
        "prompt": "Varför kan båda sidor i debatten få rätt enligt texten?",
        "options": [
          "Omställningen kan vara dyr på kort sikt men lönsam på lång sikt",
          "Ingen vet något",
          "Alla vill bygga vindkraft",
          "Politikerna är oense om allt"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger just att det kan bli dyrt på kort sikt men lönsamt på lång sikt."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'effektivisering' i texten?",
        "options": [
          "Att använda mindre resurser för samma nytta",
          "Att bygga fler fabriker",
          "Att öka utsläppen",
          "Att sluta använda el"
        ],
        "correctIndex": 0,
        "explanation": "Effektivisering innebär att spara och använda resurser bättre, t.ex. i byggnader."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att diskutera energiomställning och klimatpolitik nyanserat",
          "Att sälja vindkraftverk",
          "Att förklara hur elnätet byggs",
          "Att kritisera forskare"
        ],
        "correctIndex": 0,
        "explanation": "Texten väger argument och beskriver omställningen."
      }
    ]
  },
  "sv-b2-8": {
    "title": "Reklamation och konsumenträtt",
    "titlePt": "Reklamation och konsumenträtt",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Hej! Jag vill göra en reklamation på en laptop som jag köpte för två månader sedan. Den har en defekt på skärmen, och jag har kvitto och garanti kvar. Jag begär återbetalning eller en likvärdig vara. Kan ni hjälpa mig?",
      "Kundtjänst svarade snabbt men bad mig styrka felet med bilder. Det tog två dagar. Trots att jag skickade allt de bad om, dröjde beslutet en vecka. Eftersom garantin fortfarande gällde, hade jag rätt att få felet åtgärdat utan kostnad. Det stod tydligt i villkoren.",
      "Konsumenträtten skiljer på att laga, byta eller häva köpet. En reklamation är inte samma sak som att ångra ett köp. Man måste visa att varan var felaktig när man fick den, eller att den blivit felaktig inom garantitiden. Butiken kan dock kräva att felet först undersöks.",
      "Till slut fick jag en ny dator. Det tog tre veckor, men jag är nöjd. Jag sparade alla mejl, och det var klokt. Mitt råd: var tydlig, håll dig till fakta och spara bevis. Om butiken inte hjälper, kan man kontakta konsumentvägledningen. Det är bra att veta att man inte står ensam.",
      "Jag läste också en novell av en äldre svensk författare för att se hur hon använder tempus. Hon skriver: Han skulle senare minnas den dagen. Det är futurum preteriti, men det känns som en viskning från framtiden. Läsaren vet mer än hjälten, och det skapar både medlidande och spänning. Jag försökte härma det men det blev krystat, som om jag försökte vara författaren i stället för mig själv. Min lärare skrattade vänligt och sa: Läs mycket, men skriv som du. Nu övar jag på en enklare version: en mening som antyder utan att avslöja. Det räcker ofta. Ett litet bakslag i texten kan öppna mycket mer än en lång förklaring."
    ],
    "wordCount": 292,
    "glossary": [
      {
        "word": "reklamation",
        "translation": "reclamação"
      },
      {
        "word": "återbetalning",
        "translation": "reembolso"
      },
      {
        "word": "styrka",
        "translation": "comprovar"
      },
      {
        "word": "garanti",
        "translation": "garantia"
      },
      {
        "word": "defekt",
        "translation": "defeito"
      },
      {
        "word": "kundtjänst",
        "translation": "atendimento ao cliente"
      },
      {
        "word": "kvitto",
        "translation": "recibo"
      },
      {
        "word": "hävda köpet",
        "translation": "rescindir a compra"
      }
    ],
    "targetWords": [
      "reklamation",
      "defekt",
      "kvitto",
      "garanti",
      "återbetalning",
      "styrka",
      "Kundtjänst",
      "Trots att"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad var felet på produkten?",
        "options": [
          "En defekt på skärmen",
          "Ett trasigt batteri",
          "Det saknades tangentbord",
          "Ingen laddare"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att det var en defekt på skärmen."
      },
      {
        "kind": "inference",
        "prompt": "Varför var det klokt att spara mejlen?",
        "options": [
          "De fungerade som bevis i ärendet",
          "De var roliga att läsa",
          "Man måste spara dem i tio år",
          "Butiken krävde dem för reklam"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att man ska spara bevis, och hon sparade alla mejl."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'styrka' i texten?",
        "options": [
          "Att visa eller bevisa",
          "Att bli starkare",
          "Att förstärka ljudet",
          "Att skriva under"
        ],
        "correctIndex": 0,
        "explanation": "Kundtjänst bad henne styrka felet, alltså bevisa det."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att beskriva en reklamation och konsumentens rättigheter",
          "Att sälja en laptop",
          "Att kritisera alla butiker",
          "Att förklara hur man ångrar ett köp"
        ],
        "correctIndex": 0,
        "explanation": "Texten är ett ärende som illustrerar konsumenträtt."
      }
    ]
  },
  "sv-b2-9": {
    "title": "Konstruktiv feedback och medarbetarsamtal",
    "titlePt": "Konstruktiv feedback och medarbetarsamtal",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Hej Mia, tack för att du tog dig tid till medarbetarsamtalet. Hur upplever du arbetsbelastningen just nu? Ärligt talat är den hög, och jag har svårt att hinna med allt. Jag vill gärna att vi enas om vad som är viktigast de närmaste månaderna.",
      "Chefen lyssnade och skrev några ord. Hon sa: Jag ser din utveckling, särskilt hur du har blivit mer lyhörd i kundärenden. Inom vissa områden finns det däremot förbättringspotential, till exempel i dokumentationen. Hur känns det? Jag svarade att jag gärna vill lära mig mer, men att jag också behöver tid.",
      "Konstruktiv feedback beskriver beteende, inte person. I stället för 'du är slarvig' kan man säga 'rapporterna saknar datum ibland'. Det är lättare att åtgärda. Vi pratade också om resultat: vad som fungerade bra och vad som inte gjorde det. Till slut kom vi överens om tre konkreta mål för hösten.",
      "Efter mötet kände jag mig lättare. Feedback som är ärlig och vänlig är en gåva. Den hjälper mig att växa utan att jag känner mig angripen. Jag skrev ner målen på en lapp och satte den vid datorn. Nästa samtal blir om tre månader, och då vill jag visa vad jag lärt mig.",
      "Vi träffades igen två veckor senare. Den här gången började jag med att sammanfatta vad jag hade hört förra gången. Det visade sig att motparten hade uppfattat mig annorlunda än jag menat. Vi rättade missförståndet tillsammans, och stämningen blev lättare. En gemensam nämnare var att vi båda ville undvika ett nytt dyrt projekt. Med det som grund kunde vi föreslå en mindre lösning som båda accepterade. Jag lärde mig att konsensus inte är att alla tycker likadant, utan att alla kan leva med beslutet. Att formulera det högt gjorde enorm skillnad. Nu skriver jag alltid ner tre punkter efter varje möte: vad vi enades om, vad som är oklart och vad som händer härnäst."
    ],
    "wordCount": 311,
    "glossary": [
      {
        "word": "medarbetarsamtal",
        "translation": "conversa de avaliação com o funcionário"
      },
      {
        "word": "arbetsbelastning",
        "translation": "carga de trabalho"
      },
      {
        "word": "enas om",
        "translation": "chegar a acordo sobre"
      },
      {
        "word": "utveckling",
        "translation": "desenvolvimento"
      },
      {
        "word": "lyhörd",
        "translation": "atento"
      },
      {
        "word": "förbättringspotential",
        "translation": "potencial de melhoria"
      },
      {
        "word": "åtgärda",
        "translation": "corrigir/solucionar"
      },
      {
        "word": "angripen",
        "translation": "atacado"
      }
    ],
    "targetWords": [
      "medarbetarsamtalet",
      "arbetsbelastningen",
      "enas om",
      "utveckling",
      "lyhörd",
      "förbättringspotential",
      "åtgärda",
      "resultat"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad kom de överens om i slutet?",
        "options": [
          "Tre konkreta mål för hösten",
          "Att Mia ska sluta",
          "Att chefen ska sluta",
          "Ingenting"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger: Till slut kom vi överens om tre konkreta mål för hösten."
      },
      {
        "kind": "inference",
        "prompt": "Varför är det bättre att beskriva beteende än person?",
        "options": [
          "Det är lättare att åtgärda något konkret",
          "Man slipper prata alls",
          "Personangrepp är förbjudna i lag",
          "Chefen föredrar det"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att det är lättare att åtgärda när man beskriver beteende."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'förbättringspotential' i texten?",
        "options": [
          "Möjlighet att bli bättre",
          "Ett färdigt resultat",
          "En löneökning",
          "Ett problem utan lösning"
        ],
        "correctIndex": 0,
        "explanation": "Det betyder att det finns utrymme för förbättring."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att visa hur konstruktiv feedback fungerar",
          "Att klaga på chefen",
          "Att sälja en utbildning",
          "Att beskriva en löneförhandling"
        ],
        "correctIndex": 0,
        "explanation": "Texten illustrerar ett medarbetarsamtal och god feedback."
      }
    ]
  },
  "sv-b2-10": {
    "title": "Talspråk, skriftspråk och vanliga idiom",
    "titlePt": "Talspråk, skriftspråk och vanliga idiom",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "När jag pratade med min kollega sa hon: Ta det med en nypa salt, men jag tror att chefen byter jobb. Jag svarade: Jag har is i magen, jag frågar honom inte i dag. Sedan skrattade vi. Nästa dag lade hon korten på bordet och berättade att hon sökt ett annat jobb själv.",
      "Talspråk och skriftspråk skiljer sig. I tal använder vi korta meningar, slang och idiom. I skrift är vi mer formella, med tydlig struktur och färre uttryck. Det betyder inte att idiom är fel i skrift, men de passar bäst i personliga texter eller krönikor. I en rapport är det bättre att skriva klart.",
      "Idiom bär på bilder. Att ha is i magen betyder att vänta lugnt utan att bli rädd. Att lägga korten på bordet betyder att vara ärlig och berätta allt. Att ta det med en nypa salt betyder att inte tro på allt direkt. En röd tråd är ett genomgående tema i en text.",
      "Jag gillar idiom eftersom de visar hur språk lever. Min vän säger att vardaglig svenska är full av dem, och att man därför inte ska vara rädd för dem. Framför allt ska man inte översätta dem ordagrant. Ärlighet är viktig, säger hon, men man kan vara ärlig med ett leende. Det passar mig perfekt.",
      "Andra försöket gick bättre. Jag kortade texten med en tredjedel och lade till en tabell med siffror. Redaktören svarade att ett motargument saknades: att bygget skulle störa trafiken under ett år. Jag tog upp det ärligt och föreslog att arbetet skulle ske på sommaren, när skolan är stängd. Då blev texten mer trovärdig. Till slut publicerades den, och en läsare mejlade mig: Jag håller inte med, men nu förstår jag vad du menar. Det var det finaste berömmet jag kunde få. En argumenterande text vinner inte genom att alla håller med, utan genom att den blir svår att avfärda. Nästa gång vill jag börja med motargumentet tidigare."
    ],
    "wordCount": 320,
    "glossary": [
      {
        "word": "talspråk",
        "translation": "língua falada"
      },
      {
        "word": "skriftspråk",
        "translation": "língua escrita"
      },
      {
        "word": "idiom",
        "translation": "expressão idiomática"
      },
      {
        "word": "vardaglig",
        "translation": "cotidiano"
      },
      {
        "word": "formell",
        "translation": "formal"
      },
      {
        "word": "ordagrant",
        "translation": "literalmente, palavra por palavra"
      },
      {
        "word": "genomgående",
        "translation": "recorrente"
      },
      {
        "word": "ärlighet",
        "translation": "honestidade"
      }
    ],
    "targetWords": [
      "ha is i magen",
      "lägga korten på bordet",
      "med en nypa salt",
      "röd tråd",
      "Vardaglig",
      "ordagrant",
      "Ärlighet",
      "Talspråk"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad betyder 'att ha is i magen'?",
        "options": [
          "Att vänta lugnt utan att bli rädd",
          "Att frysa om magen",
          "Att vara hungrig",
          "Att bli arg direkt"
        ],
        "correctIndex": 0,
        "explanation": "Texten förklarar att det betyder att vänta lugnt."
      },
      {
        "kind": "inference",
        "prompt": "Varför passar idiom bättre i personliga texter än i rapporter?",
        "options": [
          "De är bildliga och mindre precisa i formella sammanhang",
          "De är alltid fel",
          "Rapporter får inte innehålla svenska",
          "Man får inte vara ärlig i rapporter"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att idiom passar bäst i personliga texter och krönikor, och att man skriver klart i rapporter."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'en röd tråd' i texten?",
        "options": [
          "Ett genomgående tema",
          "En riktig tråd som är röd",
          "Ett fel i texten",
          "En lång mening"
        ],
        "correctIndex": 0,
        "explanation": "Texten förklarar det som ett genomgående tema i en text."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att jämföra talspråk och skriftspråk samt förklara idiom",
          "Att lära ut engelska idiom",
          "Att kritisera kollegan",
          "Att beskriva en arbetsplats"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om register och idiom."
      }
    ]
  },
  "sv-v5-b2-1": {
    "title": "Arbetsrätt, fackförbund och kollektivavtal",
    "titlePt": "Arbetsrätt, fackförbund och kollektivavtal",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "När Tomas fick sitt första jobb i Sverige fick han en drös papper att läsa. Anställningen började med provanställning i sex månader. I kontraktet stod att kollektivavtal gällde, och att semesterersättning betalades ut. Han visste inte riktigt vad det betydde, så han frågade sin fackliga representant.",
      "Representanten förklarade att ett fackförbund förhandlar med arbetsgivaren om lön och villkor. Kollektivavtalet är resultatet av den förhandlingen. Det kan till exempel gälla övertid, semester och trygghet. Dessutom finns friskvårdsbidrag på många arbetsplatser, inom ramen för avtalet.",
      "Tomas frågade också om löneförhandling. Han fick rådet att läsa på om sin roll, samla sina resultat och boka ett möte. Eftersom han var ny, tyckte han att det kändes tidigt. Representanten skrattade: Man behöver inte vänta i tio år. Under tiden kan du lära dig hur systemet fungerar.",
      "Några månader senare hjälpte Tomas en kollega som hade blivit sjuk. De läste avtalet tillsammans och hittade reglerna om sjuklön. Kollegan blev lättad. Det var första gången Tomas kände att kunskapen verkligen gjorde skillnad. Han bestämde sig för att gå på nästa fackliga möte, innan sommaren.",
      "På det fackliga mötet lärde sig Tomas mer på en timme än på flera veckor själv. En representant förklarade skillnaden mellan centralt avtal och lokal överenskommelse, och varför det spelar roll för lönen. Han fick också höra om ett ärende där en medlem fått felaktig semesterersättning och fick hjälp att rätta det. Det imponerade på honom: systemet fungerar bara när någon faktiskt använder det. Eftersom han var ny hade han väntat sig att bli förbisedd, men alla lyssnade. En äldre kollega sa: Det är nu du lär dig, inte när du behöver hjälpen som mest. Tomas gick hem med en pärm av papper och en känsla av att arbetslivet var mindre godtyckligt än han trott."
    ],
    "wordCount": 293,
    "glossary": [
      {
        "word": "ansiällning",
        "translation": "emprego/contratação"
      },
      {
        "word": "provanställning",
        "translation": "contrato de experiência"
      },
      {
        "word": "kollektivavtal",
        "translation": "convenção coletiva"
      },
      {
        "word": "fackförbund",
        "translation": "sindicato"
      },
      {
        "word": "semesterersättning",
        "translation": "compensação de férias"
      },
      {
        "word": "friskvårdsbidrag",
        "translation": "auxílio bem-estar/saúde"
      },
      {
        "word": "löneförhandling",
        "translation": "negociação salarial"
      },
      {
        "word": "sjuklön",
        "translation": "salário por doença"
      }
    ],
    "targetWords": [
      "provanställning",
      "kollektivavtal",
      "semesterersättning",
      "fackförbund",
      "friskvårdsbidrag",
      "löneförhandling",
      "Eftersom",
      "Under tiden"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad innebär kollektivavtal enligt texten?",
        "options": [
          "Ett avtal mellan fackförbund och arbetsgivare om lön och villkor",
          "Ett avtal mellan två anställda",
          "En lag som gäller bara chefer",
          "En typ av provanställning"
        ],
        "correctIndex": 0,
        "explanation": "Representanten förklarar att fackförbund förhandlar med arbetsgivaren och att kollektivavtalet är resultatet."
      },
      {
        "kind": "inference",
        "prompt": "Varför kände Tomas att kunskapen gjorde skillnad?",
        "options": [
          "Han kunde hjälpa en sjuk kollega med avtalet",
          "Han fick högre lön direkt",
          "Han blev chef",
          "Han slapp läsa papper"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att han hjälpte kollegan och att det var första gången kunskapen kändes viktig."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad är 'provanställning'?",
        "options": [
          "En anställning på prov under en begränsad tid",
          "En fast anställning för alltid",
          "En praktik utan lön",
          "En typ av sommarjobb"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att anställningen började med provanställning i sex månader."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att förklara arbetsrätt och fackliga begrepp",
          "Att sälja en utbildning",
          "Att kritisera arbetsgivaren",
          "Att beskriva en lön"
        ],
        "correctIndex": 0,
        "explanation": "Texten förklarar kollektivavtal, fack och villkor genom Tomas erfarenhet."
      }
    ]
  },
  "sv-v5-b2-2": {
    "title": "Psykisk hälsa, stress och återhämtning",
    "titlePt": "Psykisk hälsa, stress och återhämtning",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Under hösten märkte jag att jag var trött hela tiden. Jag sov dåligt, och på jobbet glömde jag enkla saker. En kollega sa: Du verkar inte återhämtat dig sedan semestern. Jag tänkte på saken och insåg att jag aldrig riktigt vilade. Varje kväll låg telefonen bredvid mig.",
      "Stress är inte alltid farligt, men långvarig stress utan återhämtning kan leda till utmattning. Tecknen kan vara sömnbrist, irritation och känsla av tomhet. Det är viktigt att inte bortförklara dem. Att underlätta för sig själv är inte svaghet; det är klokt. Små förändringar kan hjälpa: att gå ut en stund, att lägga bort skärmen och att säga nej.",
      "Gränssättning är svårt, särskilt om man vill vara duktig. Jag började med en enkel regel: ingen jobbmejl efter klockan sex. Första veckan kändes det fel. Andra veckan kändes det skönt. Min fritid blev min igen, och till slut blev jag också mer effektiv under arbetstiden.",
      "Nu tänker jag på välmående som något jag tränar, precis som kondition. Att undvika perfektionism har varit den svåraste delen. Jag har lärt mig att fråga: Vad behöver jag just nu? Ibland är svaret en promenad. Ibland är det att be om hjälp. Det är ingen skam att behöva både och.",
      "Jag pratade också med en vän som hade gått in i väggen för två år sedan. Hon beskrev hur hon länge ignorerade signalerna, och hur skammen gjorde att hon inte bad om hjälp. Att höra det förändrade min syn på saken. Det är inte latmask att vara trött; det är information. Hon sa att det som hjälpte mest var att någon lyssnade utan att komma med lösningar. Sedan kom lösningarna, men i hennes takt. Jag försöker komma ihåg det när någon berättar om stress. Ofta behöver man inte en plan direkt, utan en plats där man får vara trött en stund. Efter samtalet gick jag hem långsammare än vanligt, och det kändes nästan lyxigt."
    ],
    "wordCount": 315,
    "glossary": [
      {
        "word": "återhämtning",
        "translation": "recuperação/descanso"
      },
      {
        "word": "utmattning",
        "translation": "esgotamento"
      },
      {
        "word": "underlätta",
        "translation": "facilitar"
      },
      {
        "word": "gränssättning",
        "translation": "estabelecer limites"
      },
      {
        "word": "sömnbrist",
        "translation": "falta de sono"
      },
      {
        "word": "välmående",
        "translation": "bem-estar"
      },
      {
        "word": "bortförklara",
        "translation": "justificar/negar"
      },
      {
        "word": "kondition",
        "translation": "condicionamento físico"
      }
    ],
    "targetWords": [
      "återhämtat",
      "utmattning",
      "underlätta",
      "Gränssättning",
      "sömnbrist",
      "välmående",
      "Att undvika",
      "fritid"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vilken regel började personen med?",
        "options": [
          "Ingen jobbmejl efter klockan sex",
          "Ingen träning på vardagar",
          "Ingen kaffe på morgonen",
          "Ingen semester"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger: Jag började med en enkel regel: ingen jobbmejl efter klockan sex."
      },
      {
        "kind": "inference",
        "prompt": "Varför sägs gränssättning vara klokt även om det är svårt?",
        "options": [
          "Det skyddar återhämtningen och gör arbetet mer effektivt",
          "Man slipper arbeta",
          "Chefen kräver det",
          "Man får mer lön"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att fritiden blev hans igen och att han blev mer effektiv under arbetstiden."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'utmattning' i texten?",
        "options": [
          "En djup utmattning efter långvarig stress",
          "En kort trötthet efter lunch",
          "En fysisk skada",
          "En typ av träning"
        ],
        "correctIndex": 0,
        "explanation": "Texten kopplar utmattning till långvarig stress utan återhämtning."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att dela erfarenheter och råd om stress och återhämtning",
          "Att ställa en diagnos",
          "Att sälja medicin",
          "Att kritisera arbetsplatsen"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om psykisk hälsa och konkreta vanor."
      }
    ]
  },
  "sv-v5-b2-3": {
    "title": "Innovation, startups och nordisk tech",
    "titlePt": "Innovation, startups och nordisk tech",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Klimatet för startups i Norden är starkt. Många bolag börjar med en enkel affärsmodell och en tydlig målgrupp. Investerare letar efter skalbarhet: att produkten kan växa snabbt utan att kostnaderna växer lika mycket. Riskkapital finns, men konkurrensen om pengarna är hård.",
      "Ett exempel är ett företag som bygger användarvänliga betalningslösningar. Grundarna började i ett garage, men efter två år hade de hundra anställda. Tillväxt är inte alltid lätt: många bolag misslyckas med att hitta rätt kunder. Eftersom marknaden förändras snabbt, måste teamet hela tiden lära och anpassa sig.",
      "Utvecklingen i Norden drivs av utbildning, samarbete och en kultur där man får misslyckas. En entreprenör sa: Det viktigaste är inte idén utan genomförandet. En annan sa: Jag hade tur att ha is i magen när investerarna svarade nej. Båda har rätt på sitt sätt.",
      "Jag funderar själv på att starta något en dag. Först vill jag förstå ett riktigt problem, inte bara en idé. Jag läser om kollektivavtal och företagande, och jag pratar med människor. Att bygga något hållbart tar tid. Men att börja litet är bättre än att aldrig börja.",
      "Jag pratade med en mentor på ett lokalt inkubatorforum. Hon sa att de flesta idéer inte dör av konkurrens utan av att grundarna slutar lyssna på kunderna. Ett team kan bli förälskat i sin produkt och glömma problemet den ska lösa. Hon rekommenderade att prata med tio potentiella användare innan man skriver en rad kod. Det lät tråkigt men klokt. Jag noterade också att misslyckanden ofta berättas för sent; alla vill visa framgångar. En öppen kultur där man delar bakslag gör att nästa team inte upprepar samma misstag. Det är nog den viktigaste lärdomen från kvällen: fråga mer, anta mindre, och var snabb att släppa det som inte fungerar."
    ],
    "wordCount": 289,
    "glossary": [
      {
        "word": "affärsmodell",
        "translation": "modelo de negócio"
      },
      {
        "word": "målgrupp",
        "translation": "público-alvo"
      },
      {
        "word": "tillväxt",
        "translation": "crescimento"
      },
      {
        "word": "skalbarhet",
        "translation": "escalabilidade"
      },
      {
        "word": "riskkapital",
        "translation": "capital de risco"
      },
      {
        "word": "användarvänlig",
        "translation": "fácil de usar"
      },
      {
        "word": "grundare",
        "translation": "fundador"
      },
      {
        "word": "genomförande",
        "translation": "execução"
      }
    ],
    "targetWords": [
      "affärsmodell",
      "målgrupp",
      "skalbarhet",
      "Riskkapital",
      "användarvänliga",
      "Tillväxt",
      "Eftersom",
      "Utvecklingen"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad letar investerare efter enligt texten?",
        "options": [
          "Skalbarhet",
          "Stora kontor",
          "Gamla produkter",
          "Färre kunder"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger: Investerare letar efter skalbarhet."
      },
      {
        "kind": "inference",
        "prompt": "Varför säger texten att misslyckande kan vara nyttigt?",
        "options": [
          "Kulturen där man får misslyckas driver innovation",
          "Man tjänar pengar på att misslyckas",
          "Alla startups lyckas",
          "Investerare kräver det"
        ],
        "correctIndex": 0,
        "explanation": "Texten nämner en kultur där man får misslyckas som en drivkraft."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'att ha is i magen' här?",
        "options": [
          "Att hålla sig lugn och vänta",
          "Att frysa",
          "Att bli arg på investeraren",
          "Att ge upp"
        ],
        "correctIndex": 0,
        "explanation": "Entreprenören menar att hon höll sig lugn när investerarna sa nej."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att beskriva startups och innovation i Norden",
          "Att ge en garanterad affärsidé",
          "Att kritisera riskkapital",
          "Att förklara skattesystemet"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om startupklimatet och vad som krävs för att bygga något."
      }
    ]
  },
  "sv-v5-b2-4": {
    "title": "Nordisk design, arkitektur och stadsplanering",
    "titlePt": "Nordisk design, arkitektur och stadsplanering",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Nordisk design är känd för att vara tidlös och enkel. Formgivning handlar inte bara om utseende utan om funktionalitet: en stol ska vara skön att sitta på, en lampa ska ge rätt ljus. Hantverk och materialval har alltid varit viktiga. Hellre få saker av god kvalitet än många billiga.",
      "I städerna syns samma tänkande. Grönområden varvas med bostäder, och kollektivtrafiken byggs ut så att man inte behöver bil. Livslängd är ett nyckelord: hus ska byggas för att stå i hundra år, inte tjugo. Samtidigt måste hyrorna vara rimliga, annars blir staden bara för några få.",
      "Min vän Amira är arkitekt i Malmö. Hon säger att den svåraste frågan är hur man skapar platser där människor faktiskt vill mötas. Under ett projekt ritade teamet ett torg med bänkar, träd och ett litet bibliotek. Det var enkelt, men det fungerade. Folk kom dit, och barnen lekte mellan husen.",
      "Jag tänker på det när jag går i stan. Design är inte lyx; det är vardag. En bra busshållplats, en trappa som fungerar, en park som är tillgänglig för alla. Det är där skönheten möter ansvar. Och kanske är det det nordiska idealet egentligen handlar om: att göra livet lite lättare för alla.",
      "Förra månaden besökte jag ett nytt bibliotek i Köpenhamn. Det var ritat med få material: ljus ek, betong och mycket glas. Det som imponerade mest var inte fasaden utan detaljerna: låga hyllor så att alla kunde se ut, breda trappor där man kunde sitta, och tysta rum med bra ljus. Inget var lyxigt, men allt fungerade. Amira sa att det är det svåraste med arkitektur: att få det enkla att kännas självklart. En trappa som lutar lite fel märks direkt, även om ingen kan säga exakt varför. Bra design är osynlig tills den gör livet lättare. Jag tänker på det varje gång jag öppnar en dörr som faktiskt går att dra upp med en hand."
    ],
    "wordCount": 314,
    "glossary": [
      {
        "word": "formgivning",
        "translation": "design"
      },
      {
        "word": "tidlös",
        "translation": "atemporal"
      },
      {
        "word": "grönområde",
        "translation": "área verde"
      },
      {
        "word": "funktionalitet",
        "translation": "funcionalidade"
      },
      {
        "word": "hantverk",
        "translation": "artesanato"
      },
      {
        "word": "kollektivtrafik",
        "translation": "transporte público"
      },
      {
        "word": "livslängd",
        "translation": "vida útil"
      },
      {
        "word": "tillgänglig",
        "translation": "acessível"
      }
    ],
    "targetWords": [
      "Formgivning",
      "tidlös",
      "funktionalitet",
      "Hantverk",
      "Grönområden",
      "kollektivtrafiken",
      "Livslängd",
      "Samtidigt"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad handlar nordisk design om enligt texten?",
        "options": [
          "Både utseende och funktionalitet",
          "Bara utseende",
          "Bara pris",
          "Att göra saker dyra"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att formgivning inte bara handlar om utseende utan om funktionalitet."
      },
      {
        "kind": "inference",
        "prompt": "Varför är 'livslängd' ett nyckelord i stadsplanering?",
        "options": [
          "Hus ska hålla länge och resurser ska inte slösas",
          "Man vill riva ofta",
          "Det är billigare att bygga nytt",
          "Arkitekter gillar nya hus"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att hus ska byggas för att stå i hundra år, inte tjugo."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'tillgänglig' i texten?",
        "options": [
          "Lätt att nå för alla",
          "Dyr och exklusiv",
          "Stängd för allmänheten",
          "Gammal och sliten"
        ],
        "correctIndex": 0,
        "explanation": "En park som är tillgänglig för alla är lätt att nå."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att beskriva nordisk design och stadsplanering",
          "Att sälja möbler",
          "Att kritisera Malmö",
          "Att förklara hur man ritar ett hus"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om designideal och stadsplanering."
      }
    ]
  },
  "sv-v5-b2-5": {
    "title": "Prepositioner vid abstrakta uttryck och verb",
    "titlePt": "Prepositioner vid abstrakta uttryck och verb",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Många missförstånd beror på prepositioner. Det är skillnad på att bero på något och att bestå av något. Resultatet beror på insatsen; teamet består av fem personer. Att sträva efter något är att vilja nå det; att bidra till något är att hjälpa det att hända. Och att skilja sig från något är inte samma sak som att skilja på två saker.",
      "Min vän från Brasilien sa: Jag skiljer inte på dem. Jag svarade: Menar du att du inte kan se skillnaden? Ja, sa hon. Vi skrattade. Det är lätt att blanda ihop uttrycken. Mellan oss var det ingen prestige, bara nyfikenhet. Först när man vågar fråga lär man sig.",
      "Jag brukar samla exempel i en anteckning. Att leda till betyder att orsaka ett resultat: regnet ledde till inställda matcher. Att bidra till kan vara positivt: hon bidrog till att projektet lyckades. Att bero på kan vara både neutralt och frustrerande: det beror på vädret. Kontexten avgör.",
      "Ett tips är att lära sig hela fraser, inte bara ord. En kollega sa: Jag strävar efter att skriva tydligare. Det lät mycket bättre än jag försöker skriva tydligare. Språk handlar om mönster. Ju fler hela uttryck man kan, desto mindre behöver man gissa. Återhämtning efter misstag är också en del av lärandet.",
      "Jag har också märkt att myndighetstexter är fulla av dessa uttryck. Det kan bero på att språket blir mer opersonligt när man skriver abstrakt. Men enligt klarspråksrådet ska man hellre skriva vem som gör vad. Att bidra till att ärendet försenas är sämre än att den saknade bilagan försenade ärendet. Mellan raderna betyder det att en bra text inte gömmer ansvaret. Min kollega säger att prepositioner avslöjar om en mening är tänkt eller bara skriven. Jag försöker därför läsa mina texter som om jag vore en trött mottagare. Om jag inte förstår vad som beror på vad, behöver meningen skrivas om. Det är ett enkelt mått, men det fungerar förvånansvärt ofta."
    ],
    "wordCount": 321,
    "glossary": [
      {
        "word": "missförstånd",
        "translation": "mal-entendido"
      },
      {
        "word": "bero på",
        "translation": "depender de"
      },
      {
        "word": "bestå av",
        "translation": "ser composto de"
      },
      {
        "word": "sträva efter",
        "translation": "buscar, esforçar-se por"
      },
      {
        "word": "bidra till",
        "translation": "contribuir para"
      },
      {
        "word": "leda till",
        "translation": "levar a"
      },
      {
        "word": "skilja sig från",
        "translation": "diferenciar-se de"
      },
      {
        "word": "prestige",
        "translation": "prestígio/orgulho"
      }
    ],
    "targetWords": [
      "beror på",
      "består av",
      "sträva efter",
      "bidra till",
      "leda till",
      "skilja sig från",
      "missförstånd",
      "Mellan"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad betyder 'att bestå av' enligt texten?",
        "options": [
          "Att vara sammansatt av",
          "Att bero på något",
          "Att skilja sig från",
          "Att sträva efter"
        ],
        "correctIndex": 0,
        "explanation": "Teamet består av fem personer, alltså är sammansatt av dem."
      },
      {
        "kind": "inference",
        "prompt": "Varför tipsar texten om att lära hela fraser?",
        "options": [
          "Prepositioner följer mönster som är lättare att minnas i hela uttryck",
          "Ord är onödiga",
          "Fraser är kortare",
          "Man slipper grammatik"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att språk handlar om mönster och att man med hela uttryck inte behöver gissa."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad är skillnaden mellan 'skilja sig från' och 'skilja på'?",
        "options": [
          "Det första betyder att vara annorlunda än, det andra att se skillnad mellan",
          "Ingen skillnad",
          "Båda betyder att gifta sig",
          "Det första är formellt, det andra fel"
        ],
        "correctIndex": 0,
        "explanation": "Texten nämner uttryckligen att de inte är samma sak."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att förklara prepositioner vid abstrakta verb",
          "Att lära ut brasiliansk portugisiska",
          "Att beskriva en arbetsplats",
          "Att samla idiom"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om prepositioner i fasta uttryck."
      }
    ]
  },
  "sv-v5-b2-6": {
    "title": "Cirkulär ekonomi, skogsbruk och konsumtion",
    "titlePt": "Cirkulär ekonomi, skogsbruk och konsumtion",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Cirkulär ekonomi bygger på att material används igen. I stället för att köpa nytt kan man reparera, återbruka och sälja vidare. En begagnad möbel har ofta lång livslängd kvar. Råmaterial som trä och metall blir mer värdefullt när det stannar i systemet länge.",
      "Sverige är ett skogsland, och skogsbruket väcker debatt. Skogen ger virke, papper och energi, men den är också hem för biologisk mångfald. Om man avverkar för hårt, försvinner arter. Därför diskuteras hur man kan bruka skogen utan att utarma den. En avgift på utsläpp kan styra mot mer hållbara val.",
      "Jag försöker göra små förändringar. Min jacka har jag lagat två gånger. Min telefon är begagnad. Det sparar pengar och resurser. Samtidigt är det lätt att lura sig: att köpa mycket begagnat är fortfarande att köpa mycket. Cirkulärt betyder inte konsumtion utan gräns.",
      "Min granne är snickare. Han säger att gamla möbler ofta är bättre gjorda än nya. Vi pratade om formgivning och om att välja saker som håller. Först tänkte jag att det bara handlade om miljö, men det handlar också om respekt för arbete. Det som redan finns är inte värdelöst bara för att det är använt.",
      "Jag hittade också ett reparationskafé i staden. Där satt pensionärer och lagade lampor, sydekor och små apparater tillsammans med unga. En man visade mig hur man byter en kontakt, och jag förstod plötsligt hur mycket jag slänger i onödan. Att lära sig laga är också att lära sig förstå hur saker fungerar. Först trodde jag att det var svårt, men det mesta handlade om tålamod och rätt skruvmejsel. Min granne sa att skogsbruk och reparation hänger ihop: båda handlar om att ta vara på det man har. Jag gick därifrån med en lagad lampa och en ny vana. Nu frågar jag alltid först: kan detta räddas? Ofta är svaret ja."
    ],
    "wordCount": 302,
    "glossary": [
      {
        "word": "återbruk",
        "translation": "reutilização"
      },
      {
        "word": "livslängd",
        "translation": "vida útil"
      },
      {
        "word": "begagnad",
        "translation": "usado"
      },
      {
        "word": "reparera",
        "translation": "consertar"
      },
      {
        "word": "råmaterial",
        "translation": "matéria-prima"
      },
      {
        "word": "biologisk mångfald",
        "translation": "biodiversidade"
      },
      {
        "word": "avverka",
        "translation": "explorar madeira/cortar"
      },
      {
        "word": "utarma",
        "translation": "esgotar"
      }
    ],
    "targetWords": [
      "återbruka",
      "livslängd",
      "begagnad",
      "reparera",
      "Råmaterial",
      "biologisk mångfald",
      "avgift",
      "formgivning"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad betyder cirkulär ekonomi enligt texten?",
        "options": [
          "Att material används igen",
          "Att man köper allt nytt",
          "Att man slutar konsumera",
          "Att skogen avverkas snabbare"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att det bygger på att material används igen."
      },
      {
        "kind": "inference",
        "prompt": "Varför är 'cirkulärt' inte detsamma som obegränsad konsumtion?",
        "options": [
          "Även begagnat köp är ett köp",
          "Man måste köpa nytt",
          "Reparation är omöjlig",
          "Avgifter förbjuder det"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att det är lätt att lura sig: att köpa mycket begagnat är fortfarande att köpa mycket."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'utarma' skogen?",
        "options": [
          "Att tömma den på resurser",
          "Att plantera den",
          "Att skydda den",
          "Att mäta den"
        ],
        "correctIndex": 0,
        "explanation": "Man vill bruka skogen utan att utarma den, alltså utan att tömma den."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att diskutera cirkulär ekonomi och hållbar konsumtion",
          "Att sälja begagnade möbler",
          "Att kritisera snickare",
          "Att beskriva skogslagstiftning i detalj"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om återbruk, skogsbruk och konsumtionsvanor."
      }
    ]
  },
  "sv-v5-b2-7": {
    "title": "Nordiskt samarbete och utrikesfrågor",
    "titlePt": "Nordiskt samarbete och utrikesfrågor",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Det nordiska samarbetet är gammalt och praktiskt. Länderna samverkar i frågor som utbildning, hälsa och infrastruktur. En ömsesidig förståelse gör det lättare att lyssna på varandra. Fri rörlighet för medborgare är en av grunderna: man kan bo och arbeta i ett annat nordiskt land.",
      "Säkerhetspolitiken har förändrats de senaste åren. Beredskapen har stärkts, och gränsöverskridande övningar har blivit vanligare. Samtidigt är länderna inte alltid eniga, särskilt om Nato och försvar. Att underlätta samarbete är lättare sagt än gjort när intressena skiljer sig.",
      "Jag deltog i ett seminarium i Oslo om konkurrenskraft. En talare sa: Vi måste vara smidigare än stora länder. Ett annat perspektiv var att Norden borde satsa mer på forskning. Ibland låter debatten som en tävling, men ofta handlar den om samma sak: hur vi bygger ett tryggt samhälle.",
      "För mig är det nordiska samarbetet konkret. Min kusin studerar i Köpenhamn utan krångel med tillstånd. Min vän jobbar i Tromsø. Vi är olika länder men delar mycket: språkförståelse, tillit och en vilja att lösa problem tillsammans. Ömsesidigt ansvar är ett bra ord för det.",
      "Språkförståelsen är en annan grund. Sverige, Norge och Danmark kan till viss del läsa varandras texter, även om uttalet skiljer sig. Det underlättar studier och arbete. Min norska vän säger att hon förstår svenska bättre i skrift än i tal, och jag har samma erfarenhet åt andra hållet. Därför satsar en del lärosäten på kurser i grannspråk. Samtidigt finns en risk att man slappnar av och bara använder engelska när det är internationellt. Det vore synd. Det nordiska samarbetet är starkast när det inte bara är politiska dokument, utan vanliga människor som förstår varandra. Under seminariet kom vi fram till att tillit är det gemensamma kapitalet: svårt att bygga, snabbt att förlora."
    ],
    "wordCount": 288,
    "glossary": [
      {
        "word": "samverkan",
        "translation": "colaboração"
      },
      {
        "word": "ömsesidig",
        "translation": "mútuo"
      },
      {
        "word": "beredskap",
        "translation": "prontidão"
      },
      {
        "word": "gränsöverskridande",
        "translation": "transfronteiriço"
      },
      {
        "word": "fri rörlighet",
        "translation": "livre circulação"
      },
      {
        "word": "säkerhetspolitik",
        "translation": "política de segurança"
      },
      {
        "word": "konkurrenskraft",
        "translation": "competitividade"
      },
      {
        "word": "tillit",
        "translation": "confiança"
      }
    ],
    "targetWords": [
      "samverkar",
      "ömsesidig",
      "Fri rörlighet",
      "Beredskapen",
      "gränsöverskridande",
      "Säkerhetspolitiken",
      "konkurrenskraft",
      "underlätta"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad är en av grunderna i det nordiska samarbetet enligt texten?",
        "options": [
          "Fri rörlighet för medborgare",
          "Gemensam valuta",
          "Ett enda språk",
          "En gemensam armé"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att fri rörlighet för medborgare är en av grunderna."
      },
      {
        "kind": "inference",
        "prompt": "Varför är nordiskt samarbete inte alltid enkelt?",
        "options": [
          "Länderna är inte alltid eniga, särskilt om försvar",
          "De talar helt olika språk",
          "Ingen vill samarbeta",
          "Det finns inga möten"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att länderna inte alltid är eniga, särskilt om Nato och försvar."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'beredskap' i texten?",
        "options": [
          "Förmåga att snabbt svara på hot eller kris",
          "Ett köksredskap",
          "En politisk fest",
          "Ett handelsavtal"
        ],
        "correctIndex": 0,
        "explanation": "Beredskapen har stärkts i säkerhetspolitiska sammanhang, alltså förmågan att hantera hot."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att beskriva nordiskt samarbete och utmaningar",
          "Att sälja resor till Oslo",
          "Att förklara Nato i detalj",
          "Att kritisera Danmark"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om samarbetet och dess nyanser."
      }
    ]
  },
  "sv-v5-b2-8": {
    "title": "Berättarteknik och futurum preteriti",
    "titlePt": "Berättarteknik och futurum preteriti",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Hon skulle komma att ångra sitt beslut, men det visste hon inte då. I berättelser används futurum preteriti för att visa vad som senare hände sett från en punkt i det förflutna. Det skapar en känsla av öde: läsaren anar att något väntar bakom hörnet.",
      "Författaren bygger spänning genom att föreställa sig vad som kan gå fel. En vändpunkt kommer ofta efter ett bakslag. Hjälten försöker, misslyckas och försöker igen. Utfallet är inte givet. Lönsamheten i berättelsen är känslan, inte pengarna: vi vill veta hur det går.",
      "Jag skrev en kort novell i går. I början var huvudpersonen säker på sin sak. Sedan hände något oväntat: ett brev försvann. Jag ville inte att läsaren skulle ana slutet för tidigt, så jag lade in en detalj som först såg obetydlig ut. Först i sista stycket fick den betydelse.",
      "Min lärare läste och sa: Bra, men du berättar för mycket. Låt läsaren tänka. Det är svårt att lita på tystnaden. Nu övar jag på att skära bort meningar. Om allt förklaras, försvinner spänningen. En berättelse ska inte bara hända, den ska också kännas.",
      "När jag hade skrivit klart bad jag en vän läsa. Hon sa: Jag förstod inte varför brevet var viktigt. Hon hade rätt; jag hade fokuserat på stämning men glömt att ge läsaren information. Så jag lade in en enda mening tidigt: Brevet innehöll svaret på frågan som hennes far aldrig vågade ställa. Det förändrade hela texten. Det är intressant hur mycket en detalj kan bära. Futurum preteriti blev också starkare när den användes sparsamt: en gång i början och en gång i slutet. Allt däremellan fick hända i nuet. Min lärare säger att berättande är att välja bort. Jag börjar förstå vad hon menar. Det är svårare att stryka än att skriva, men resultatet blir bättre."
    ],
    "wordCount": 297,
    "glossary": [
      {
        "word": "berättarteknik",
        "translation": "técnica narrativa"
      },
      {
        "word": "futurum preteriti",
        "translation": "futuro do pretérito"
      },
      {
        "word": "vändpunkt",
        "translation": "ponto de virada"
      },
      {
        "word": "bakslag",
        "translation": "revés"
      },
      {
        "word": "utfall",
        "translation": "desfecho"
      },
      {
        "word": "lönsamhet",
        "translation": "lucratividade/retorno"
      },
      {
        "word": "spänning",
        "translation": "suspense/tensão"
      },
      {
        "word": "obetydlig",
        "translation": "insignificante"
      }
    ],
    "targetWords": [
      "skulle komma att",
      "föreställa sig",
      "vändpunkt",
      "bakslag",
      "Utfallet",
      "Lönsamheten",
      "ana",
      "Först"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad används futurum preteriti till i berättelser?",
        "options": [
          "Att visa vad som senare hände sett från det förflutna",
          "Att beskriva nutid",
          "Att ge order",
          "Att räkna pengar"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att det visar vad som senare hände sett från en punkt i det förflutna."
      },
      {
        "kind": "inference",
        "prompt": "Varför lade författaren in en till synes obetydlig detalj?",
        "options": [
          "För att den skulle få betydelse i slutet och förvåna läsaren",
          "För att fylla ut texten",
          "För att läraren krävde det",
          "För att spara tid"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att detaljen först såg obetydlig ut men fick betydelse i sista stycket."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'bakslag' i texten?",
        "options": [
          "Ett motgång i berättelsen",
          "En snabb framgång",
          "En typ av brev",
          "Ett slut"
        ],
        "correctIndex": 0,
        "explanation": "En vändpunkt kommer ofta efter ett bakslag, alltså en motgång."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att förklara berättarteknik och futurum preteriti",
          "Att sälja en novell",
          "Att kritisera lärare",
          "Att beskriva en brevhantering"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om att bygga spänning och om futurum preteriti."
      }
    ]
  },
  "sv-v5-b2-9": {
    "title": "Diplomatisk kommunikation och konsensus",
    "titlePt": "Diplomatisk kommunikation och konsensus",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Förhandlingen började med artiga hälsningar. En av deltagarna ville flika in en synpunkt om tidsramen. Ordföranden bad honom väga in både ekonomi och miljö i sitt förslag. Det är lättare att nå konsensus om man nyanserar sina ord: inte 'ni har fel', utan 'jag ser det annorlunda'.",
      "Diplomatisk kommunikation handlar om att vara tydlig utan att vara hård. Man kan säga: Jag är övertygad om att vi alla vill samma sak, men vi tolkar uppgifterna olika. Då blir fokus på problemet, inte på personen. En gemensam nämnare är ofta ett mål som alla kan acceptera.",
      "Jag deltog i ett rollspel på kursen. Jag fick rollen som förhandlare, och min motpart fick rollen som skeptiker. Först gick det dåligt: vi pratade förbi varandra. Sedan började jag ställa frågor i stället för att argumentera. Det förändrade allt. Han sa till slut: Nu förstår jag vad du menar.",
      "Efteråt fick vi feedback. En punkt var: Du lyssnar bra, men du fyller tystnaden för snabbt. Att låta någon tänka klart är också en del av samtalet. Jag har tagit med mig det. Diplomat är inte den som aldrig säger sin mening, utan den som säger den så att den kan höras.",
      "Vid andra tillfället försökte jag sammanfatta motpartens ståndpunkt innan jag lade fram min. Det kändes konstigt först, nästan som att ge bort initiativet. Men det visade sig vara effektivt: han kände sig hörd och slappnade av. Jag kunde också väga in hans tidsram i mitt förslag, vilket gjorde det lättare att acceptera. Vi enades inte om allt, men vi hittade en gemensam nämnare kring vad ett bra beslut måste innehålla. Efter mötet skrev jag ett kort protokoll. Ordföranden tackade och sa att tonen hade varit konstruktiv. Diplomatisk kommunikation är inte att undvika konflikt, utan att göra den möjlig att hantera. Det tar längre tid, men resultatet håller längre."
    ],
    "wordCount": 305,
    "glossary": [
      {
        "word": "diplomatisk",
        "translation": "diplomático"
      },
      {
        "word": "konsensus",
        "translation": "consenso"
      },
      {
        "word": "flika in",
        "translation": "inserir (comentário)"
      },
      {
        "word": "väga in",
        "translation": "levar em conta no balanço"
      },
      {
        "word": "övertygad",
        "translation": "convencido"
      },
      {
        "word": "nyansera",
        "translation": "nuancear"
      },
      {
        "word": "gemensam nämnare",
        "translation": "denominador comum"
      },
      {
        "word": "tidsram",
        "translation": "prazo/escopo temporal"
      }
    ],
    "targetWords": [
      "flika in",
      "väga in",
      "konsensus",
      "övertygad",
      "nyanserar",
      "gemensam nämnare",
      "synpunkt",
      "Först"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad bad ordföranden deltagaren att väga in?",
        "options": [
          "Både ekonomi och miljö",
          "Bara tid",
          "Bara lön",
          "Ingenting"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger: Ordföranden bad honom väga in både ekonomi och miljö."
      },
      {
        "kind": "inference",
        "prompt": "Varför förändrades rollspelet när hon började ställa frågor?",
        "options": [
          "Motparten kände sig förstådd och samtalet blev konstruktivt",
          "Hon slutade prata",
          "Motparten gick sin väg",
          "Tiden tog slut"
        ],
        "correctIndex": 0,
        "explanation": "Motparten sa till slut att han förstod vad hon menade."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'flika in'?",
        "options": [
          "Att lägga till en kommentar",
          "Att avbryta för alltid",
          "Att skriva under",
          "Att lämna mötet"
        ],
        "correctIndex": 0,
        "explanation": "Deltagaren ville lägga till en synpunkt om tidsramen."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att visa hur diplomatisk kommunikation och konsensus fungerar",
          "Att sälja en kurs",
          "Att kritisera ordföranden",
          "Att beskriva en tidtabell"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om att nyansera, lyssna och hitta gemensam mark."
      }
    ]
  },
  "sv-v5-b2-10": {
    "title": "Argumenterande text och tydlig disposition",
    "titlePt": "Argumenterande text och tydlig disposition",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Att skriva en insändare kräver en tydlig disposition. Man börjar med en tes: till exempel att kommunen borde bygga fler cykelvägar. Sedan kommer belägg: statistik, egna erfarenheter eller exempel. Därefter tar man upp motargument och bemöter dem. Slutligen drar man en slutsats.",
      "En bra tes är konkret och går att diskutera. 'Cykling är bra' är för vagt. 'Kommunen bör bygga en säker cykelväg mellan skolan och stationen senast nästa år' är tydligt. Beläggen ska vara relevanta: hur många olyckor har skett? Vad säger invånarna?",
      "Motargumentet är inte ett nederlag. Om man skriver att kritikerna säger att det är dyrt, och sedan svarar med en beräkning, blir texten starkare. En läsare som inte håller med kan ändå respektera argumenten. Snarare än att undvika motstånd, ska man bjuda in det.",
      "Jag skrev min första insändare i höstas. Den blev refuserad, men jag fick feedback: för många åsikter, för få fakta. Nästa gång ska jag stryka det som inte stödjer tesen. Sammanfattningsvis: en tydlig text hjälper läsaren att följa, tro och komma ihåg. Det är värt arbetet.",
      "Efter publiceringen fick jag tre svar: en som höll med, en som inte höll med och en som frågade om siffrorna. Det sista var det roligaste, för det betydde att texten hade väckt nyfikenhet. Jag svarade med en källa och en kort förklaring. Nästa gång vill jag också ha en tydligare rubrik, sa redaktören. En bra insändare ska kunna förstås av någon som bara läser rubriken och första stycket. Det låter hårt, men det är sant. Jag har börjat läsa andras insändare med den tanken. De flesta är för långa och börjar med en allmän mening som kunde stå i vilken text som helst. Snarare än att förklara allt från början, ska man slå fast sin poäng direkt. Det är en vana jag tränar på."
    ],
    "wordCount": 299,
    "glossary": [
      {
        "word": "disposition",
        "translation": "estrutura/plano do texto"
      },
      {
        "word": "tes",
        "translation": "tese"
      },
      {
        "word": "belägg",
        "translation": "evidência/prova"
      },
      {
        "word": "motargument",
        "translation": "contra-argumento"
      },
      {
        "word": "insändare",
        "translation": "carta do leitor"
      },
      {
        "word": "bemöta",
        "translation": "rebater"
      },
      {
        "word": "slutsats",
        "translation": "conclusão"
      },
      {
        "word": "vag",
        "translation": "vago"
      }
    ],
    "targetWords": [
      "insändare",
      "disposition",
      "tes",
      "belägg",
      "motargument",
      "slutsats",
      "Snarare än",
      "Sammanfattningsvis"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vilken ordning beskrivs för en insändare?",
        "options": [
          "Tes, belägg, motargument, slutsats",
          "Slutsats, tes, belägg",
          "Motargument, tes, titel",
          "Belägg, slutsats, tes"
        ],
        "correctIndex": 0,
        "explanation": "Texten beskriver just den ordningen."
      },
      {
        "kind": "inference",
        "prompt": "Varför fick författaren kritik för sin första insändare?",
        "options": [
          "För många åsikter och för få fakta",
          "Den var för kort",
          "Den saknade titel",
          "Den var på fel språk"
        ],
        "correctIndex": 0,
        "explanation": "Feedbacken var: för många åsikter, för få fakta."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'belägg' i texten?",
        "options": [
          "Bevis eller stöd för ett påstående",
          "En avgift",
          "Ett lock på ett brev",
          "Ett motargument"
        ],
        "correctIndex": 0,
        "explanation": "Belägg är statistik, erfarenheter eller exempel som stödjer tesen."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att visa hur man skriver en argumenterande text",
          "Att sälja cyklar",
          "Att kritisera kommunen",
          "Att samla in insändare"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om disposition och argumentation."
      }
    ]
  },
  "sv-v9-b2-1": {
    "title": "Löneförhandling, förmåner och prestationsmål",
    "titlePt": "Löneförhandling, förmåner och prestationsmål",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Hej! Inför lönesamtalet vill jag förbereda mig. Jag har läst lönestatistik för min roll och jämfört med branschen. Mot bakgrund av mina resultat och mitt ansvarsområde tycker jag att min lön är under marknadsmässig nivå. Kan vi boka ett möte?",
      "En bra löneförhandling bygger på fakta. Jag har samlat prestationsmål som uppnåtts, kundernas feedback och två projekt som gick bra. Förmånspaketet spelar också roll: friskvård, pension och flextid. Det är inte bara lönen som bestämmer hur jobbet känns.",
      "Min chef svarade: Jag hör dig. Men budgeten för året speglar inte riktigt dina önskemål. Jag svarade: Jag förstår, men jag vill gärna veta vad som krävs för nästa nivå. Vi enas om en kompetensbudget: en kurs och ett tydligare ansvarsområde. Det känns ärligt.",
      "Efter mötet var jag nöjd. Jag fick ingen stor höjning, men jag fick en plan. Dessutom skrev vi ner allt, så inget glömmes. Nästa gång ska jag ta upp saken tidigare. Anser du att jag är på rätt väg? frågade jag chefen. Ja, svarade hon. Fortsätt visa resultat.",
      "Uppföljningen blev viktigare än själva mötet. Tre veckor senare började jag kursen, och min chef bokade in ett nytt samtal efter att jag hade avslutat ett kundprojekt. Jag hade skrivit ner vad jag åstadkommit: kortare svarstider, en nöjd kund och en rutin som teamet nu använder. Det gjorde samtalet mycket enklare. Mot bakgrund av mina resultat kunde vi diskutera en lönejustering på riktigt, inte bara känslor. Jag fick en mindre höjning och ett tydligare ansvar. Det kändes rättvist. En kollega frågade hur jag hade gjort, och jag sa: Skriv ner allt du gör. Det låter tråkigt, men det är svårt att värdera det ingen ser. Hon började samma dag, och jag märkte att hon blev mer säker i nästa lönesamtal. Det är en liten förändring, men den sprider sig."
    ],
    "wordCount": 299,
    "glossary": [
      {
        "word": "löneförhandling",
        "translation": "negociação salarial"
      },
      {
        "word": "marknadsmässig",
        "translation": "de mercado"
      },
      {
        "word": "prestationsmål",
        "translation": "metas de desempenho"
      },
      {
        "word": "förmånspaket",
        "translation": "pacote de benefícios"
      },
      {
        "word": "lönestatistik",
        "translation": "estatísticas salariais"
      },
      {
        "word": "ansvarsområde",
        "translation": "área de responsabilidade"
      },
      {
        "word": "kompetensbudget",
        "translation": "orçamento de capacitação"
      },
      {
        "word": "mot bakgrund av",
        "translation": "diante de/considerando"
      }
    ],
    "targetWords": [
      "lönestatistik",
      "ansvarsområde",
      "Mot bakgrund av",
      "marknadsmässig",
      "prestationsmål",
      "förmånspaketet",
      "kompetensbudget",
      "Anser"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad kom de överens om?",
        "options": [
          "En kompetensbudget med kurs och tydligare ansvar",
          "En stor lönehöjning direkt",
          "Att byta chef",
          "Att sluta jobba"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger: Vi enas om en kompetensbudget: en kurs och ett tydligare ansvarsområde."
      },
      {
        "kind": "inference",
        "prompt": "Varför var personen nöjd trots att höjningen var liten?",
        "options": [
          "Hon fick en tydlig plan och allt skrevs ner",
          "Hon fick mer semester",
          "Chefen bad om ursäkt",
          "Hon fick en bil"
        ],
        "correctIndex": 0,
        "explanation": "Hon fick en plan, och de skrev ner allt."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'mot bakgrund av' i texten?",
        "options": [
          "Med hänsyn till",
          "Tvärtemot",
          "Utan kunskap om",
          "Efter mötet"
        ],
        "correctIndex": 0,
        "explanation": "Mot bakgrund av mina resultat betyder med hänsyn till dem."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att visa hur en löneförhandling kan förberedas",
          "Att sälja friskvård",
          "Att kritisera chefen",
          "Att förklara skattesystemet"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om förberedelse, samtal och överenskommelse."
      }
    ]
  },
  "sv-v9-b2-2": {
    "title": "Cybersäkerhet, dataskydd och ansvarsfull datahantering",
    "titlePt": "Cybersäkerhet, dataskydd och ansvarsfull datahantering",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Ett meddelande damp ner i inkorgen: Ditt konto har låsts upp – klicka här. Det var nätfiske. Som tur var klickade jag inte. Cybersäkerhet handlar just om sådana ögonblick: att känna igen något som ser rätt ut men inte är det. Ett dataintrång kan börja med ett enda klick.",
      "Vi pratade om det på jobbet. It-avdelningen sa att alla har behörighet till sitt eget område, men inte mer. Tvåfaktorsautentisering är obligatorisk, och data krypteras när det skickas. En obehörig person ska inte kunna läsa kundernas uppgifter, även om något går fel. Sårbarheten är oftast människan, inte tekniken.",
      "Jag fick också lära mig att viss information läcker ut av misstag. Att skicka ett dokument till fel mottagare är ett enkelt misstag med stora konsekvenser. Enligt riktlinjerna ska man kontrollera mottagaren innan man skickar, och aldrig dela lösenord. Det låter självklart, men många gör det ändå.",
      "Nu hjälper jag till med en checklista för teamet. Vi ska gå igenom behörigheter var tredje månad och städa gamla konton. Att hjälpa varandra är bättre än att skamma varandra. Om någon har råkat klicka fel, vill vi höra det snabbt. Hjälp finns, och det ska vara lätt att be om den.",
      "It-avdelningen skickade senare ett testmeddelande till alla anställda. Ungefär var femte klickade, vilket var bättre än förra året men fortfarande för många. Vi pratade om resultatet utan att peka ut någon. En kollega sa att hon hade varit stressad och bara sett ett datum som såg viktigt ut. Det påminde mig om att nätfiske ofta utnyttjar brådska, inte okunnighet. Nu ska vi lägga en enkel påminnelse i veckobrevet: kontrollera avsändaren, undvik länkar i brådska och använd två steg. Checklistan ska också finnas vid kaffemaskinen, inte bara i ett dokument ingen öppnar. Små påminnelser kan göra stor skillnad. Sårbarheten minskar när hjälpen är nära."
    ],
    "wordCount": 299,
    "glossary": [
      {
        "word": "cybersäkerhet",
        "translation": "cibersegurança"
      },
      {
        "word": "nätfiske",
        "translation": "phishing"
      },
      {
        "word": "krypteras",
        "translation": "ser criptografado"
      },
      {
        "word": "dataintrång",
        "translation": "invasão de dados"
      },
      {
        "word": "behörighet",
        "translation": "permissão de acesso"
      },
      {
        "word": "tvåfaktorsautentisering",
        "translation": "autenticação em dois fatores"
      },
      {
        "word": "obehörig",
        "translation": "não autorizado"
      },
      {
        "word": "sårbarhet",
        "translation": "vulnerabilidade"
      }
    ],
    "targetWords": [
      "nätfiske",
      "Cybersäkerhet",
      "dataintrång",
      "behörighet",
      "Tvåfaktorsautentisering",
      "krypteras",
      "obehörig",
      "Sårbarheten"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad var meddelandet i inkorgen?",
        "options": [
          "Nätfiske",
          "En inbjudan till möte",
          "En faktura",
          "En lönebesked"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger: Det var nätfiske."
      },
      {
        "kind": "inference",
        "prompt": "Varför sägs sårbarheten oftast vara människan?",
        "options": [
          "Misstag, som att klicka eller skicka fel, orsakar många incidenter",
          "Tekniken är alltid säker",
          "Människor är alltid onda",
          "Ingen använder lösenord"
        ],
        "correctIndex": 0,
        "explanation": "Texten nämner klick och fel mottagare som exempel på mänskliga misstag."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'obehörig' i texten?",
        "options": [
          "Någon som inte har tillstånd",
          "Någon som är chef",
          "Någon som är ny",
          "Någon som betalar"
        ],
        "correctIndex": 0,
        "explanation": "En obehörig person ska inte kunna läsa kundernas uppgifter, alltså någon utan behörighet."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att öka medvetenheten om cybersäkerhet och dataskydd",
          "Att sälja antivirusprogram",
          "Att lära ut programmering",
          "Att kritisera it-avdelningen"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om risker, rutiner och ansvar."
      }
    ]
  },
  "sv-v9-b2-3": {
    "title": "Stadsplanering, klimatsmart mobilitet och energipolitik",
    "titlePt": "Stadsplanering, klimatsmart mobilitet och energipolitik",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Vår stad har beslutat att bli klimatneutral. Det låter fint, men det kräver hårda beslut. Utsläppen från trafiken måste ner, och fjärrvärmen ska bytas till förnybar energi. En bilfri zon i centrum diskuteras, liksom fler laddinfrastrukturer för eldrift. På lång sikt är det nödvändigt, men på kort sikt blir några arga.",
      "Styrmedel kan vara avgifter, subventioner eller parkeringsregler. Forskning visar att priset påverkar beteendet mer än information gör. Samtidigt måste man skydda dem som inte kan välja: äldre, funktionsnedsatta och de som bor långt bort. En stad är inte bara ett system; den är människor.",
      "Folkhälsa och buller är också viktiga argument. Färre bilar betyder renare luft och lägre ljud. Men en stad där bara rika bor nära centrum är inte hållbar. Därför vill jag att politiker ställer om med öppna ögon, inte bara med slogans. Att lönar sig ibland att lyssna på kritikerna.",
      "Jag cyklar till jobbet varje dag. Jag känner skillnaden: det går snabbare och jag mår bättre. Men jag vet att min situation är enkel. Min grannes dotter har svårt att gå, och hon behöver hiss och nära service. En bra stad planeras för alla, inte bara för dem som redan har det lätt. Det är den svåraste läxan.",
      "Kommunen höll också ett medborgarmöte om planen. En del boende var positiva, andra var oroliga för att butiker skulle tappa kunder. En äldre man sa: Jag har bott här i fyrtio år, jag vet hur det fungerar. En ung kvinna svarade: Vi vill också bo här i fyrtio år. Det blev tyst en stund. Jag tänkte att båda hade rätt på sitt sätt. Politikerna lyssnade och ändrade en detalj: parkeringen vid vårdcentralen behölls. Det var ett litet beslut men ett viktigt tecken. Att ställa om en stad är inte att rita en karta, utan att förhandla om vardagen. På lång sikt måste både klimatet och människorna vinna, annars håller ingen förändring."
    ],
    "wordCount": 313,
    "glossary": [
      {
        "word": "stadsplanering",
        "translation": "planejamento urbano"
      },
      {
        "word": "utsläpp",
        "translation": "emissões"
      },
      {
        "word": "fjärrvärme",
        "translation": "aquecimento urbano/distrital"
      },
      {
        "word": "bilfri zon",
        "translation": "zona sem carros"
      },
      {
        "word": "styrmedel",
        "translation": "instrumento de política"
      },
      {
        "word": "folkhalssa",
        "translation": "saúde pública"
      },
      {
        "word": "buller",
        "translation": "ruído"
      },
      {
        "word": "laddinfrastruktur",
        "translation": "infraestrutura de recarga"
      }
    ],
    "targetWords": [
      "Utsläppen",
      "fjärrvärmen",
      "bilfri zon",
      "laddinfrastrukturer",
      "eldrift",
      "Styrmedel",
      "På lång sikt",
      "Folkhälsa"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vilka mål nämns för staden?",
        "options": [
          "Klimatneutralitet med lägre utsläpp och förnybar fjärrvärme",
          "Fler bilar i centrum",
          "Billigare bensin",
          "Stängda skolor"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att staden beslutat att bli klimatneutral och att utsläppen ska ner."
      },
      {
        "kind": "inference",
        "prompt": "Varför måste man skydda äldre och funktionsnedsatta i omställningen?",
        "options": [
          "De har mindre möjlighet att byta färdmedel",
          "De betalar mer skatt",
          "De äger alla bilar",
          "De vill inte ha ren luft"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att man måste skydda dem som inte kan välja."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'styrmedel'?",
        "options": [
          "Verktyg som politiker använder för att styra beteende",
          "En ratt i en bil",
          "En typ av buss",
          "Ett företag"
        ],
        "correctIndex": 0,
        "explanation": "Texten nämner avgifter, subventioner och parkeringsregler som exempel."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att diskutera klimatpolitik och social rättvisa i stadsplanering",
          "Att sälja cyklar",
          "Att kritisera bilister",
          "Att beskriva en grannes familj"
        ],
        "correctIndex": 0,
        "explanation": "Texten väger miljö, hälsa och delaktighet i stadsomställningen."
      }
    ]
  },
  "sv-v9-b2-4": {
    "title": "Övertygande retorik: medgivanden, betoning och inversion",
    "titlePt": "Övertygande retorik: medgivanden, betoning och inversion",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Visserligen har vi gjort framsteg, men vi halkar efter i utvecklingen. Så började talaren sin debattartikel. Hon använde ett medgivande först, sedan en skarp kontrast. Knappast någon i publiken kunde undgå hennes poäng. Tvärtom verkade alla lyssna ännu mer efter den första invändningen.",
      "Retorik handlar om att få andra att tänka med dig. Ett medgivande visar att du förstår motståndaren: Visserligen är kostnaden hög. Sedan kommer vändningen: men passivitet är dyrare i längden. Inversion betyder att man ändrar ordföljden för effekt: Aldrig förr har vi haft så goda möjligheter. Det låter högtidligt och starkt.",
      "Snarare än att angripa meningsmotståndaren kan man angripa argumentet. I slutändan minns publiken känslan, inte alla siffror. Därför är det smart att kombinera fakta med en bild: en stad utan barn på gatan, en tidtabell som inte fungerar. Det gör siffrorna levande.",
      "Jag övade på en kort debatt i skolan. Min första version var arg och otydlig. Min lärare sa: Börja med det du delar, då lyssnar fler. Jag skrev om: Visserligen tycker vi olika, men vi vill båda att skolan ska vara trygg. Det blev mycket bättre. Nu tränar jag på att vara stark utan att vara hård.",
      "Efter debatten fick jag frågan: Kändes det inte konstigt att medge motståndarens poäng? Jag svarade att det kändes tvärtom starkare. När man erkänner något sant, blir resten svårare att avfärda. En annan student sa att hon aldrig vågade använda inversion eftersom det lät gammaldags. Min lärare svarade att det beror på sammanhanget: i ett tal kan det lyfta, i ett sms kan det verka konstigt. Retorik är alltså inte en mall utan ett hantverk. I slutändan handlar det om respekt: att tala så att andra kan lyssna. Jag tränar fortfarande på att sänka tempot. Ofta är en paus starkare än en extra mening. Det är en av de svåraste läxorna, men den gör mig bättre."
    ],
    "wordCount": 308,
    "glossary": [
      {
        "word": "retorik",
        "translation": "retórica"
      },
      {
        "word": "medgivande",
        "translation": "concessão"
      },
      {
        "word": "betoning",
        "translation": "ênfase"
      },
      {
        "word": "inversion",
        "translation": "inversão"
      },
      {
        "word": "passivitet",
        "translation": "passividade"
      },
      {
        "word": "halka efter",
        "translation": "ficar para trás"
      },
      {
        "word": "meningsmotståndare",
        "translation": "adversário de opinião"
      },
      {
        "word": "högtidlig",
        "translation": "solene"
      }
    ],
    "targetWords": [
      "Visserligen",
      "Snarare än",
      "Knappast",
      "Tvärtom",
      "I slutändan",
      "Passivitet",
      "halkar efter",
      "Aldrig förr"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad innebär ett medgivande i retoriken enligt texten?",
        "options": [
          "Att visa att man förstår motståndaren innan man vänder",
          "Att ge upp sitt argument",
          "Att byta ämne",
          "Att upprepa siffror"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att ett medgivande visar att man förstår motståndaren, och sedan kommer vändningen."
      },
      {
        "kind": "inference",
        "prompt": "Varför är inversion effektivt?",
        "options": [
          "Det ändrar ordföljden och skapar stark betoning",
          "Det gör meningen kortare",
          "Det är enklare att säga",
          "Det undviker känslor"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att inversion ändrar ordföljden för effekt och låter starkt."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'halkar efter' i texten?",
        "options": [
          "Att inte utvecklas lika snabbt som andra",
          "Att falla på is",
          "Att gå före",
          "Att stanna hemma"
        ],
        "correctIndex": 0,
        "explanation": "Att halka efter betyder att bli efter i utvecklingen."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att förklara retoriska grepp i övertygande text",
          "Att lära ut skridskoåkning",
          "Att kritisera skolan",
          "Att sammanfatta en debatt"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om medgivande, inversion och betoning."
      }
    ]
  },
  "sv-v9-b2-5": {
    "title": "Krishantering, formell ursäkt och förtroendereparation",
    "titlePt": "Krishantering, formell ursäkt och förtroendereparation",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Vi beklagar djupt det driftstopp som drabbade våra kunder i går. Så började vd sitt meddelande. Han fortsatte: Vi tar ansvar, och vi kommer att kompensera alla drabbade. Det var uppriktigt sagt bra, men många hade väntat i fyra timmar utan information.",
      "Krishantering handlar om mer än att säga förlåt. Man måste hitta grundorsaken, vidta åtgärder och sedan berätta vad man har gjort. Undanflykter förstör förtroende snabbt. En formell ursäkt erkänner skadan, beskriver ansvar och lovar förändring. Gottgörelse kan vara ersättning, men den kan aldrig köpa tillbaka förtroende.",
      "Under en månad följde jag ärendet. Företaget publicerade en teknisk rapport, och kundtjänsten svarade på frågor. Det var tydligt att de arbetade. Men en del kunder sa att ursäkten kom för sent. Det är en ärlig synpunkt: timing är en del av ansvaret.",
      "Jag lärde mig att förtroende repareras långsamt. Först måste man reparera det som faktiskt gick sönder. Sedan måste man visa samma sak flera gånger. En kris kan bli en möjlighet, men bara om man inte försöker slingra sig. Förtroende är som en bro: den kan lagas, men man märker sprickorna länge.",
      "Ett år senare läste jag om företagets kris. De hade byggt om sin tekniska miljö och infört en rutin för snabb information. Det stoppade inte allt, men nästa driftstopp blev kortare och kunderna fick besked tidigare. Förtroendet var inte helt återställt, men det var på väg. En kund skrev: Jag gav er en chans till, och nu ser jag att ni menade det. Det är så det fungerar: förtroende byggs av upprepade handlingar, inte av ord. Jag tänker på det när jag själv har gjort fel. Att be om ursäkt är början; att förändra sitt beteende är beviset. Utan det andra blir det första bara tomma ord."
    ],
    "wordCount": 289,
    "glossary": [
      {
        "word": "krishantering",
        "translation": "gestão de crise"
      },
      {
        "word": "driftstopp",
        "translation": "queda/parada de serviço"
      },
      {
        "word": "gottgörelse",
        "translation": "compensação/reparação"
      },
      {
        "word": "drabbade",
        "translation": "afetados"
      },
      {
        "word": "undanflykt",
        "translation": "evasiva"
      },
      {
        "word": "åtgärd",
        "translation": "medida"
      },
      {
        "word": "grundorsak",
        "translation": "causa raiz"
      },
      {
        "word": "förtroende",
        "translation": "confiança"
      }
    ],
    "targetWords": [
      "driftstopp",
      "drabbade",
      "Krishantering",
      "grundorsaken",
      "Undanflykter",
      "Gottgörelse",
      "Ersättning",
      "förtroende"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad lovade vd:n i meddelandet?",
        "options": [
          "Att kompensera alla drabbade",
          "Att sluta med kundtjänst",
          "Att höja priset",
          "Att avgå direkt"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger: vi kommer att kompensera alla drabbade."
      },
      {
        "kind": "inference",
        "prompt": "Varför räcker inte en ursäkt enligt texten?",
        "options": [
          "Man måste också hitta orsaken, åtgärda och berätta",
          "Ursäkter är förbjudna",
          "Kunder bryr sig inte",
          "Företaget har inga pengar"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att kris är mer än förlåt: grundorsak, åtgärder och information krävs."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'undanflykter'?",
        "options": [
          "Bortförklaringar för att undvika ansvar",
          "Snabb hjälp",
          "En typ av ersättning",
          "Ett tekniskt fel"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att undanflykter förstör förtroende, alltså bortförklaringar."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att analysera krishantering och förtroendereparation",
          "Att sälja försäkringar",
          "Att kritisera alla företag",
          "Att förklara internetteknik"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om ursäkt, ansvar och återuppbyggt förtroende."
      }
    ]
  },
  "sv-v9-b2-6": {
    "title": "Vardagspsykologi, kognitiva snedvridningar och beslutsfattande",
    "titlePt": "Vardagspsykologi, kognitiva snedvridningar och beslutsfattande",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "I går köpte jag en dyr jacka efter att ha jämfört tre butiker. Sedan läste jag recensioner som sa precis det jag redan trodde. Det är bekräftelsebias: vi söker information som stödjer vår uppfattning. Vi tenderar att ignorera det som motsäger oss, ofta omedvetet.",
      "En annan tankefälla är förlustaversion. Vi ogillar att förlora mer än vi gillar att vinna. Därför behåller vi ett projekt som är dåligt: vi har redan lagt ner tid. En förutfattad mening kan också styra: Vi har alltid gjort så här. Beslutströtthet gör att vi väljer det enkla när vi är trötta.",
      "Hur motverkar man det? Först genom att inse att magkänsla inte är sanning. Sedan genom att aktivt leta efter motargument och be någon annan se ensidé från en annan vinkel. En ensidig analys är farligare än ingen analys, för den känns säker. I stället för att välja snabbt kan man skriva upp fördelar och nackdelar.",
      "Jag försöker nu vänta en natt innan större köp. Det hjälper faktiskt. Inte för att jag blir perfekt, utan för att jag ser fler sidor. Projektet på jobbet gick bättre när vi bad en kritiker delta tidigt. Det var obekvämt men nyttigt. Min slutsats: tänk långsamt när det är viktigt, och snabbt när det inte spelar roll.",
      "Ett konkret exempel var ett projektmöte där alla var positiva. Vi hade lagt ner månader på en idé, och ingen ville vara den som sa att den var dålig. Till slut frågade chefen: Om vi började om i dag, skulle vi välja samma väg? Det blev tyst. En person sa försiktigt nej. Sedan kom fler. Det var obekvämt, men det beslutade oss för att ändra riktning. I efterhand är jag tacksam för den frågan. Den bröt en kollektiv tankefälla. Vi lade till en vana: före varje större beslut ska någon spela rollen som kritiker och skriva ner de tre bästa motargumenten. Det låter dramatiskt, men det tar tio minuter. Tio minuter som kan spara månader. Det är svårt att argumentera mot det."
    ],
    "wordCount": 330,
    "glossary": [
      {
        "word": "snedvridning",
        "translation": "distorção (viés)"
      },
      {
        "word": "bekräftelsebias",
        "translation": "viés de confirmação"
      },
      {
        "word": "förlustaversion",
        "translation": "aversão à perda"
      },
      {
        "word": "tankefälla",
        "translation": "armadilha mental"
      },
      {
        "word": "beslutströtthet",
        "translation": "fadiga de decisão"
      },
      {
        "word": "förutfattad mening",
        "translation": "preconceito"
      },
      {
        "word": "magkänsla",
        "translation": "intuição"
      },
      {
        "word": "ensidig",
        "translation": "unilateral"
      }
    ],
    "targetWords": [
      "bekräftelsebias",
      "tenderar",
      "tankefälla",
      "förlustaversion",
      "förutfattad mening",
      "Beslutströtthet",
      "Motverka",
      "magkänsla"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad är bekräftelsebias enligt texten?",
        "options": [
          "Att söka information som stödjer sin uppfattning",
          "Att glömma allt",
          "Att alltid byta åsikt",
          "Att fatta beslut snabbt"
        ],
        "correctIndex": 0,
        "explanation": "Texten förklarar det som att vi söker information som stödjer vår uppfattning."
      },
      {
        "kind": "inference",
        "prompt": "Varför sägs en ensidig analys vara farligare än ingen analys?",
        "options": [
          "Den känns säker men saknar motperspektiv",
          "Den tar längre tid",
          "Den kräver mer papper",
          "Den är alltid fel"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att den är farligare för att den känns säker."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'magkänsla' i texten?",
        "options": [
          "En intuitiv känsla som inte är bevis",
          "En sjukdom",
          "En statistisk metod",
          "En typ av beslut"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att magkänsla inte är sanning."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att förklara kognitiva snedvridningar och hur man motverkar dem",
          "Att sälja en jacka",
          "Att kritisera psykologi",
          "Att beskriva ett projekt"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om beslutsfällor och motmedel."
      }
    ]
  },
  "sv-v9-b2-7": {
    "title": "Privatekonomi, inflation och långsiktigt sparande",
    "titlePt": "Privatekonomi, inflation och långsiktigt sparande",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Först sparade jag bara det som blev över. Sedan insåg jag att det aldrig blev något. Nu månadssparar jag direkt efter lönen. En buffert på tre månadskostnader är mitt första mål. Pengar på sparkonto är lättillgängliga men ger låg avkastning, särskilt när inflationen äter upp köpkraften.",
      "Inflation betyder att pengar urholkas över tid. Om du har 100 kronor på kontot och priserna stiger, är du fattigare fastän siffran är densamma. Ränta på ränta är motsatsen: avkastningen ger ny avkastning. På lång sikt kan det göra stor skillnad, men bara om man står ut med svängningar.",
      "Riskspridning är viktig. Att lägga allt i en aktie kan ge hög vinst men också stor förlust. En blandning av fonder och sparkonto passar min nivå. En del väljer kontanter hemma; det är okej för små belopp, men inte för hela sparandet. Avgörande är att veta vad pengarna ska användas till.",
      "Min pappa sa: Köp inte det du inte förstår. Det är ett bra råd. Visserligen tjänar experter mer ibland, men jag behöver inte slå dem. Jag behöver bara undvika dumma beslut. Nu läser jag en rapport per månad och rör inte sparandet. Långsiktigt sparande är tråkigt, och det är liksom poängen.",
      "Förra året föll mina fonder tio procent på en månad. Jag kände en stark lust att sälja, vilket är precis vad förlustaversionen säger att man ska göra. Men jag läste min plan: pengarna ska inte användas förrän om tio år. Så jag sålde ingenting. Ett halvår senare var värdet tillbaka. Det betyder inte att jag är ett geni; det betyder att planen fungerade bättre än känslan. Min pappa, som alltid sparade på sparkonto, tycker att börsen är ett lotteri. Jag förstår honom, och därför har jag en buffert där. Riskspridning handlar inte bara om fonder utan om livet: lite tryggt, lite chansning, och en plan man klarar av att följa när det skakar."
    ],
    "wordCount": 310,
    "glossary": [
      {
        "word": "köpkraft",
        "translation": "poder de compra"
      },
      {
        "word": "buffert",
        "translation": "reserva de emergência"
      },
      {
        "word": "urholkas",
        "translation": "ser corroído/erodido"
      },
      {
        "word": "ränta på ränta",
        "translation": "juros compostos"
      },
      {
        "word": "riskspridning",
        "translation": "diversificação de risco"
      },
      {
        "word": "avkastning",
        "translation": "rendimento"
      },
      {
        "word": "månadsspara",
        "translation": "poupar mensalmente"
      },
      {
        "word": "svängning",
        "translation": "oscilação"
      }
    ],
    "targetWords": [
      "månadssparar",
      "buffert",
      "sparkonto",
      "köpkraften",
      "urholkas",
      "Ränta på ränta",
      "Riskspridning",
      "avkastning"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad är personens första mål?",
        "options": [
          "En buffert på tre månadskostnader",
          "Att köpa aktier för allt",
          "Att sluta spara",
          "Att köpa en bil"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger: En buffert på tre månadskostnader är mitt första mål."
      },
      {
        "kind": "inference",
        "prompt": "Varför är pengar på sparkonto inte alltid en bra långsiktig lösning?",
        "options": [
          "Inflationen minskar köpkraften och avkastningen är låg",
          "Banken tar alla pengar",
          "Man får inte ta ut dem",
          "De är olagliga"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att de ger låg avkastning när inflationen äter upp köpkraften."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'urholkas' i texten?",
        "options": [
          "Att långsamt förlora i värde",
          "Att växa snabbt",
          "Att bli mer exakt",
          "Att byta valuta"
        ],
        "correctIndex": 0,
        "explanation": "Pengar urholkas när priserna stiger, alltså de tappar värde."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att dela grundläggande principer för långsiktigt sparande",
          "Att ge en garanterad aktietips",
          "Att kritisera banker",
          "Att förklara hur man tar lån"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om buffert, inflation, risk och långsiktighet."
      }
    ]
  },
  "sv-v9-b2-8": {
    "title": "Samtida krönikor, ironi och att läsa mellan raderna",
    "titlePt": "Samtida krönikor, ironi och att läsa mellan raderna",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Krönikören skrev: Det är fantastiskt hur snabbt tåget går – bara två timmar försenat i dag. Det är ironi: orden säger något positivt, men meningen betyder motsatsen. Att läsa mellan raderna är nödvändigt i en sådan text. Den bokstavliga tolkningen missar hela poängen.",
      "Ironi fungerar bäst när den är träffsäker och inte elak. En underdrift kan vara lika stark: Jag väntade en stund, när sanningen var fyra timmar. Underförstådd kritik är ofta skarpare än direkt kritik, eftersom läsaren själv får dra slutsatsen. Det gör läsaren till medskapare.",
      "En god krönika har också en skenbar enkelhet. Den verkar prata om ett tåg men handlar egentligen om politisk prioritering. Det som döljer sig bakom skämtet är ofta ett allvarligt budskap: vi vänjer oss vid det som borde förändras. I själva verket är humor ett sätt att säga det svåra.",
      "Jag läste en krönika som jag först inte förstod. Efter att ha läst den två gånger såg jag ironin: författaren hyllade ju precis det som var absurd. Det var en bra påminnelse. Numera markerar jag underliga meningar och frågar: menar hen verkligen detta? Ofta är svaret nej – och det är där texten börjar.",
      "Det är ibland svårt att veta när ironi är ironi. I sociala medier finns ingen röst, och tonfall försvinner. En mening som annars skulle vara uppenbar kan missförstås. Därför använder många emoji eller skriver /s. I en krönika är sammanhanget tydligare: hela textens riktning hjälper läsaren. Om författaren hyllar något orimligt, förstår man ofta att det är motsatsen som menas. Men inte alltid. Jag har själv läst en text bokstavligt och blivit förvånad över hur naiv den verkade. När jag läste om den skämdes jag lite. Mellan raderna fanns en kritik jag hade missat. Sedan dess läser jag långsammare när något verkar för enkelt. Skenbar enkelhet är ofta en varningssignal."
    ],
    "wordCount": 301,
    "glossary": [
      {
        "word": "krönika",
        "translation": "crônica/coluna"
      },
      {
        "word": "ironi",
        "translation": "ironia"
      },
      {
        "word": "underdrift",
        "translation": "eufemismo/atenuação"
      },
      {
        "word": "underförstådd",
        "translation": "subentendido"
      },
      {
        "word": "bokstavligt",
        "translation": "literalmente"
      },
      {
        "word": "skenbar",
        "translation": "aparente"
      },
      {
        "word": "träffsäker",
        "translation": "preciso/certeiro"
      },
      {
        "word": "åskådare",
        "translation": "espectador"
      }
    ],
    "targetWords": [
      "Mellan raderna",
      "krönika",
      "ironi",
      "underdrift",
      "Underförstådd",
      "skenbar",
      "I själva verket",
      "Träffsäker"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad betyder 'läsa mellan raderna' i texten?",
        "options": [
          "Att förstå det som inte sägs direkt",
          "Att läsa högt",
          "Att hoppa över texten",
          "Att läsa bara rubriken"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att det är nödvändigt när orden betyder något annat än de säger."
      },
      {
        "kind": "inference",
        "prompt": "Varför kan underförstådd kritik vara skarpare än direkt kritik?",
        "options": [
          "Läsaren får dra slutsatsen själv",
          "Den är längre",
          "Den är alltid snäll",
          "Den undviker humor"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att läsaren själv får dra slutsatsen och blir medskapare."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'skenbar enkelhet'?",
        "options": [
          "Enkelhet som ser så ut men som döljer något mer",
          "Något som är lätt att förstå",
          "Något som lyser",
          "En typ av krönika"
        ],
        "correctIndex": 0,
        "explanation": "Texten menar att krönikan verkar enkel men handlar om något djupare."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att lära ut hur man läser ironi och undertext i krönikor",
          "Att klaga på tåg",
          "Att skriva en krönika",
          "Att kritisera humor"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om ironi, underdrift och att läsa mellan raderna."
      }
    ]
  },
  "sv-v9-b2-9": {
    "title": "B2-syntes: strukturerad paneldebatt och konferenssamtal",
    "titlePt": "B2-syntes: strukturerad paneldebatt och konferenssamtal",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Välkomna till paneldebatten om framtidens arbetsmarknad. Jag skulle vilja knyta an till det föregående inlägget: debatten om kompetensutveckling. Varje panelist får tre minuter, och efter det går vi etappvis igenom frågor och svar. Det finns en målkonflikt mellan effektivitet och trygghet, och den vill jag inte dölja.",
      "En panelist sa: Vi har en motsättning mellan kortsiktig lönsamhet och långsiktig uthållighet. En annan svarade med nyckeltal: andelen som byter yrke, löneutveckling och sjukfrånvaro. Det var övertygande, men jag tänkte att siffror aldrig är hela berättelsen. Människor är inte nyckeltal.",
      "Ordföranden sammanfattade förutsättningarna för en bra debatt: lyssna, var konkret och undvik personangrepp. Hon frågade: Vad är en förutsättning för att fler ska få ett hållbart arbetsliv? Svaren skilde sig, men alla nämnde tid till återhämtning. Uthållighet är både en personlig och en strukturell fråga.",
      "Efteråt pratade jag med en deltagare i pausen. Hon sa: Jag kom hit för att bli utmanad, inte bekräftad. Det gillade jag. En bra debatt ändrar inte alltid min åsikt, men den förbättrar mina frågor. Nästa konferens ska jag skriva ner tre frågor i förväg. Det är ett enkelt sätt att bli bättre på att lyssna.",
      "Efter paneldebatten skrev jag ner tre saker som jag tar med mig. Först: en målkonflikt blir tydligare när någon säger den högt. Sedan: nyckeltal övertygar bara om de kopplas till människors erfarenheter. Sist: uthållighet i en debatt är inte att prata längre, utan att lyssna färdigt. Jag skickade mina anteckningar till ordföranden, och hon svarade att hon ville använda dem i sammanfattningen. Det kändes fint att bidra, även smått. Nästa gång vill jag våga ställa en följdfråga i stället för att bara anteckna. En paneldebatt är inte en föreställning att titta på, utan ett samtal man kan delta i. Det glömmer jag lätt när jag sitter i publiken."
    ],
    "wordCount": 297,
    "glossary": [
      {
        "word": "paneldebatt",
        "translation": "debate em painel"
      },
      {
        "word": "knyta an till",
        "translation": "relacionar-se com"
      },
      {
        "word": "inlägg",
        "translation": "intervenção/contribuição"
      },
      {
        "word": "målkonflikt",
        "translation": "conflito de objetivos"
      },
      {
        "word": "motsättning",
        "translation": "contradição/tensão"
      },
      {
        "word": "nyckeltal",
        "translation": "indicador-chave"
      },
      {
        "word": "etappvis",
        "translation": "por etapas"
      },
      {
        "word": "uthållighet",
        "translation": "persistência/sustentabilidade"
      }
    ],
    "targetWords": [
      "knyta an till",
      "föregående",
      "etappvis",
      "målkonflikt",
      "motsättning",
      "nyckeltal",
      "förutsättning",
      "uthållighet"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hur länge får varje panelist prata?",
        "options": [
          "Tre minuter",
          "Tio minuter",
          "En timme",
          "Det finns ingen gräns"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger: Varje panelist får tre minuter."
      },
      {
        "kind": "inference",
        "prompt": "Varför gillade författaren deltagarens kommentar i pausen?",
        "options": [
          "Hon ville bli utmanad, inte bekräftad",
          "Hon höll med om allt",
          "Hon ville gå hem",
          "Hon kritiserade alla"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger: Jag kom hit för att bli utmanad, inte bekräftad. Det gillade jag."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'målkonflikt' i texten?",
        "options": [
          "Att två viktiga mål står i konflikt med varandra",
          "Att någon saknar mål",
          "Att debatten är slut",
          "Att panelen är oense om språk"
        ],
        "correctIndex": 0,
        "explanation": "Texten nämner konflikten mellan effektivitet och trygghet."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att sammanfatta en paneldebatt och vad man lär sig av den",
          "Att boka lokalen",
          "Att kritisera konferenser",
          "Att ge en garanterad lösning på arbetsmarknaden"
        ],
        "correctIndex": 0,
        "explanation": "Texten är en B2-syntes av debatt, termer och reflektion."
      }
    ]
  },
  "sv-taboo-register-b2": {
    "title": "⚠️ Informellt Register: Vanliga Svordomar & Artiga Alternativ",
    "titlePt": "⚠️ Informellt Register: Vanliga Svordomar & Artiga Alternativ",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Jag slog tån i dörren i morse. Det gjorde ont, och jag sa: Attans! Sedan kom nästa smäll: bussen var försenad igen. Då muttrade jag: Jösses, vilken dag. Det finns starkare ord på svenska, som fan eller skit, men de passar inte i alla lägen.",
      "Svordomar har olika styrka. Oj då! och Attans! är milda. Jäklar och fasen är starkare men vanliga i vardagen. Fan och skit är grova och kan stöta. Tusans och tusan är lite ålderdomliga men charmiga. Skillnaden handlar om sammanhang: hos vänner, i skolan eller på ett möte.",
      "Ett bra sätt att uttrycka känsla utan svordomar är att använda adjektiv. Skitbra betyder mycket bra, men i en formell text skriver man hellre utmärkt. Skit samma betyder att det inte spelar någon roll, men man kan säga det spelar ingen roll. Paraflytten är enkel, och tonen blir helt annorlunda.",
      "Min lärare sa: Man får svära, men man måste veta var. I en intervju är risken stor att man sänder fel signal. I en film eller i en komedi kan grova ord vara helt rätt. Jag försöker tänka på mottagaren. Ibland säger jag bara: Oj då, det var inte meningen. Det är kort, ärligt och fungerar nästan överallt.",
      "Register betyder mycket i skrift också. I ett mejl till en chef skriver jag: Tyvärr kan jag inte delta, inte: Fan, jag kan inte komma. Samma innehåll, helt olika effekt. Skitbra kan bli utmärkt, jävligt bra kan bli mycket bra, och det suger kan bli det fungerar inte bra. Det är inte att ljuga; det är att välja ton. I en chatt med vänner är det däremot konstigt att vara för formell. En vän som skriver: Härmed meddelar jag att jag är sen, låter som en myndighet i stället för sig själv. Konsten är att känna av mottagaren. Jag brukar tänka: skulle jag säga detta högt till personen? Om svaret är tveksamt, skriver jag om. Språk är ett verktyg, och ett bra verktyg passar för det man bygger."
    ],
    "wordCount": 328,
    "glossary": [
      {
        "word": "svordom",
        "translation": "palavrão"
      },
      {
        "word": "register",
        "translation": "registro linguístico"
      },
      {
        "word": "mild",
        "translation": "brando/leve"
      },
      {
        "word": "grov",
        "translation": "grosseiro"
      },
      {
        "word": "stöta",
        "translation": "ofender"
      },
      {
        "word": "ålderdomlig",
        "translation": "arcaico"
      },
      {
        "word": "mottagare",
        "translation": "destinatário"
      },
      {
        "word": "signal",
        "translation": "sinal"
      }
    ],
    "targetWords": [
      "Attans",
      "Jösses",
      "Jäklar",
      "Tusan",
      "Skitbra",
      "Skit",
      "Paraflytten",
      "mottagaren"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vilka ord kallas milda i texten?",
        "options": [
          "Oj då! och Attans!",
          "Fan och skit",
          "Jäklar och fasen",
          "Tusans och tusan"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att Oj då! och Attans! är milda."
      },
      {
        "kind": "inference",
        "prompt": "Varför varnar läraren för svordomar i en intervju?",
        "options": [
          "De kan sända fel signal om ens register",
          "De är alltid olagliga",
          "De är för milda",
          "Man får inte prata"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att risken är stor att man sänder fel signal i en intervju."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'skit samma'?",
        "options": [
          "Det spelar ingen roll",
          "Det är äckligt",
          "Det är mycket viktigt",
          "Det är städat"
        ],
        "correctIndex": 0,
        "explanation": "Texten förklarar att det betyder att det inte spelar någon roll."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att jämföra svordomar och artiga alternativ efter situation",
          "Att förbjuda svordomar",
          "Att lära ut engelska",
          "Att beskriva en bussresa"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om register och tonval."
      }
    ]
  },
  "sv-c1-1": {
    "title": "Klarspråk och stilnivå i myndighetstext",
    "titlePt": "Klarspråk och stilnivå i myndighetstext",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Brevet från myndigheten började med en mening som krävde tre genomläsningar: 'Med anledning av inkomna synpunkter avseende ansökan om bostadsbidrag för perioden ifråga får härmed meddelas att ärendet efter erforderlig handläggning kommer att avgöras i ordinarie turordning.' Mottagaren, en trött undersköterska, lade brevet på köksbordet och kände sig dum. Det var inte honom det var fel på. Men det var lätt att tro det.",
      "Klarspråk är inte ett enkelt språk, utan ett mottagaranpassat språk. Det handlar inte om att förminska läsaren, utan om att respektera hennes tid och förmåga. En begriplig text är korrekt, tydlig och skriven för den som ska läsa den. Kanslisvenska, med sina långa kedjor av substantiv, kan se imponerande ut i en pärm, men den fungerar dåligt när någon behöver veta vad som gäller. Kravet är inte bara en god vilja. Sedan språklagen trädde i kraft ska offentlig svenska vara vårdad, enkel och begriplig, och myndigheter har ett särskilt ansvar för att anpassa texten till mottagaren. Det betyder inte att allt ska förenklas till barnspråk; juridiska begrepp kan behövas, men de ska förklaras. Klarspråksarbete handlar därför lika mycket om struktur som om ordval: rubriker, styckeindelning och en tydlig ordning gör ofta mer än att byta ut enstaka ord.",
      "Den vanligaste sjukan i myndighetstexter är substantivsjukan: verb har förvandlats till tunga substantiv. 'Efter erforderlig handläggning' betyder helt enkelt 'när vi har handlagt ditt ärende'. 'Vid bifall till ansökan' betyder 'om vi godkänner din ansökan'. När man skriver om till verb, blir meningen kortare och ansvaret tydligare. Vem gör vad? Det är den fråga varje mening borde svara på.",
      "Det finns också ett rättssäkerhetsperspektiv. Om en medborgare inte förstår ett beslut, kan hon svårligen överklaga det. Oklarhet gynnar den som redan kan systemet, inte den som behöver det mest. Därför arbetar allt fler myndigheter med klarspråk som en kvalitetsfråga, inte som en estetisk lyx. Begriplighet är en del av demokratin: beslut ska kunna granskas av den som berörs. Ett konkret exempel: 'Ansökan kan bifallas under förutsättning att samtliga handlingar inkommit' blev 'Vi kan bevilja din ansökan om alla handlingar har kommit in'. Samma beslut, men den andra meningen säger vem som gör vad och vad som krävs. Mottagaren slipper gissa om hon ska skicka något mer. Sådana omformuleringar sparar också handläggningstid, eftersom färre ringer och frågar. Klarspråk är därför inte bara vänlighet, utan effektivitet.",
      "Praktiskt börjar man bäst med läsaren: vem är hon, vad vet hon, vad behöver hon göra? Sedan skriver man ett kort första stycke som säger det viktigaste. Man använder aktiv form, konkreta verb och korta meningar, och förklarar facktermer när de inte går att undvika. Slutligen läser man högt eller ber någon annan läsa. Förstår en utomstående, är texten ofta klar. Det låter enkelt, men det kräver disciplin. En välskriven myndighetstext är en osynlig tjänst, men den gör stor skillnad i någons vardag."
    ],
    "wordCount": 469,
    "glossary": [
      {
        "word": "klarspråk",
        "translation": "linguagem clara"
      },
      {
        "word": "mottagaranpassad",
        "translation": "adaptada ao destinatário"
      },
      {
        "word": "substantivsjuka",
        "translation": "excesso de substantivos"
      },
      {
        "word": "handlägga",
        "translation": "processar/tramitar"
      },
      {
        "word": "begriplig",
        "translation": "compreensível"
      },
      {
        "word": "kanslisvenska",
        "translation": "sueco burocrático"
      },
      {
        "word": "rättssäkerhet",
        "translation": "segurança jurídica"
      },
      {
        "word": "överklaga",
        "translation": "recorrer"
      }
    ],
    "targetWords": [
      "Klarspråk",
      "mottagaranpassat",
      "begriplig",
      "Kanslisvenska",
      "substantivsjukan",
      "handläggning",
      "rättssäkerhet",
      "överklaga"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad betyder 'substantivsjuka' enligt texten?",
        "options": [
          "Att verb har förvandlats till tunga substantiv",
          "Att man skriver för korta meningar",
          "Att texten saknar rubriker",
          "Att man använder för många frågor"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att verb förvandlas till tunga substantiv och att meningen blir kortare när man skriver om till verb."
      },
      {
        "kind": "inference",
        "prompt": "Varför är klarspråk en rättssäkerhetsfråga?",
        "options": [
          "Den som inte förstår ett beslut kan svårligen överklaga det",
          "Det är snabbare att skriva enkelt",
          "Myndigheterna sparar pengar",
          "Alla medborgare har juridisk utbildning"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger uttryckligen att den som inte förstår kan ha svårt att överklaga."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'mottagaranpassad' i texten?",
        "options": [
          "Anpassad efter den som ska läsa",
          "Skriven för att imponera på kollegor",
          "Översatt till engelska",
          "Förkortad med förkortningar"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att språket ska anpassas efter läsaren."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att argumentera för klarspråk och visa hur man uppnår det",
          "Att lära ut juridiska paragrafer",
          "Att kritisera en enskild myndighet",
          "Att sälja en skrivkurs"
        ],
        "correctIndex": 0,
        "explanation": "Texten argumenterar för begriplighet och ger praktiska råd."
      }
    ]
  },
  "sv-c1-2": {
    "title": "Nyanserad sannolikhet och akademiskt språk",
    "titlePt": "Nyanserad sannolikhet och akademiskt språk",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "I en vetenskaplig artikel står det sällan att något 'bevisar' en hypotes. Författaren skriver hellre att resultaten 'torde tyda på' ett samband, att något 'förefaller vara' fallet, eller att slutsatsen gäller 'i viss mån'. Det kan låta undvikande, men det är en precisionens konst: varje uttryck anger hur säker man är, och på vilka grunder.",
      "Modala markörer som torde, förefalla, måhända och tämligen är inte utfyllnad. De signalerar att kunskapen är preliminär och att läsaren själv bör värdera bevisningen. Skillnaden mellan 'det är sant' och 'det finns stöd för' är avgörande i akademiskt språk. Ett förbehåll är en ärlig markering av gränsen för vad data kan säga, inte en svaghet. Det finns en historisk dimension: i äldre svensk vetenskaplig prosa var garderingen starkare, nästan högtidlig, med uttryck som 'måhända torde man kunna hävda'. Modern akademisk svenska har blivit mer direkt, men behåller precisionen. Skillnaden mellan 'visar' och 'tyder på' är fortfarande central, och handledare brukar lägga stor vikt vid just verbvalet. Ett svagt verb kan rädda en svag slutsats, men det kan också skymma en stark. Därför måste tonen matcha bevisningen.",
      "Jag skrev en uppsats om sömn och studieresultat. Först skrev jag: 'Sömnbrist försämrar resultat.' Min handledare kommenterade: 'Det är för starkt; ditt urval är litet.' Jag ändrade till: 'Resultaten torde tyda på att sömnbrist i viss mån försämrar resultat, men studien har begränsad generaliserbarhet.' Det var en bättre mening, fastän den var längre. Den var sann mot det jag faktiskt visste.",
      "Det finns förstås en risk att förbehållen staplas på varandra tills ingenting sägs. Om varje mening innehåller 'möjligen', 'troligen' och 'i vissa fall', blir texten dimmig. En god akademisk stil växlar: starka belägg får starka påståenden, svaga belägg får svaga. Hypotesen ska vara tydlig, metoden noggrann och slutsatsen ärlig. Det är balansen som kännetecknar mogen vetenskap, inte mängden garderingar. När granskaren skrev 'diskutera alternativa tolkningar' var det inte ett krav på fler förbehåll, utan på fler jämförelser. Jag lade till en sektion där jag prövade en konkurrerande förklaring: att studenter som sover mindre också arbetar mer. När jag kontrollerade för arbetstid minskade effekten, och jag skrev det. Uppsatsen blev svagare i retorisk mening men starkare i vetenskaplig mening. Min handledare sa att det var första gången hon kände att jag verkligen tänkte som forskare.",
      "Läsaren märker skillnaden. En text som vågar säga 'vi vet inte' är ofta mer övertygande än en som låtsas veta allt. Det gäller särskilt i debatten, där osäkerhet lätt framställs som svaghet. Jag försöker numera skriva så: tydligt om vad jag menar, försiktigt om vad jag kan belägga. Det gör texten långsammare att skriva, men snabbare att lita på. Till slut är det läsaren som avgör om garderingen känns ärlig eller undvikande, och den bedömningen beror på om texten ger skäl för sin försiktighet."
    ],
    "wordCount": 460,
    "glossary": [
      {
        "word": "hypotes",
        "translation": "hipótese"
      },
      {
        "word": "torde",
        "translation": "deveria (probabilidade)"
      },
      {
        "word": "förefalla",
        "translation": "parecer"
      },
      {
        "word": "förbehåll",
        "translation": "ressalva"
      },
      {
        "word": "tämligen",
        "translation": "bastante"
      },
      {
        "word": "i viss mån",
        "translation": "em certa medida"
      },
      {
        "word": "generaliserbarhet",
        "translation": "generalização"
      },
      {
        "word": "belägg",
        "translation": "evidência"
      }
    ],
    "targetWords": [
      "torde",
      "förefaller",
      "förbehåll",
      "Tämligen",
      "i viss mån",
      "hypotes",
      "belägg",
      "generaliserbarhet"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad anser handledaren om meningen 'Sömnbrist försämrar resultat'?",
        "options": [
          "Den är för stark eftersom urvalet är litet",
          "Den är för lång",
          "Den saknar källa",
          "Den är perfekt"
        ],
        "correctIndex": 0,
        "explanation": "Handledaren säger: 'Det är för starkt; ditt urval är litet.'"
      },
      {
        "kind": "inference",
        "prompt": "Varför är förbehåll inte en svaghet enligt texten?",
        "options": [
          "De markerar ärligt gränsen för vad data kan säga",
          "De fyller ut texten",
          "De imponerar på läsaren",
          "De krävs av tidskrifterna"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att ett förbehåll är en ärlig markering av gränsen för vad data kan säga."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'torde' i akademiskt språk?",
        "options": [
          "Det sannolika är att",
          "Det är bevisat",
          "Det är omöjligt",
          "Det är ironiskt"
        ],
        "correctIndex": 0,
        "explanation": "Torde uttrycker sannolikhet med viss försiktighet."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att förklara hur man uttrycker nyanserad säkerhet i akademisk text",
          "Att kritisera handledare",
          "Att sammanfatta en sömnstudie",
          "Att lära ut engelska modala verb"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om gardering, precision och balans i vetenskapligt skrivande."
      }
    ]
  },
  "sv-c1-3": {
    "title": "Satsförkortningar med presens particip",
    "titlePt": "Satsförkortningar med presens particip",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Protokollet avslutades med meningen: 'Styrelsen beslutade bordlägga frågan, gällande förslag har dock omprövats av arbetsutskottet.' Det är en typisk satsförkortning: en bisats har pressats samman till en participfras. I stället för 'eftersom förslaget gäller' skriver man 'gällande förslag'. Det sparar utrymme, men det kan också skapa otydlighet. Vem gäller förslaget för? Och vem omprövade det?",
      "Presens particip bildas oftast med -ande eller -ende: avgörande, gällande, återstående, studerande. Den fungerar som ett adverbial eller adjektiv: 'avgörande faktorer', 'återstående tid', 'studerande vid universitetet'. I formella texter är den vanlig, men den kräver att subjektet är tydligt. Annars uppstår syftningsfel: participfrasen ser ut att höra till något annat än det man menade. Det finns också absoluta konstruktioner där participen hänger löst: 'sett till helheten', 'med hänsyn taget till omständigheterna', 'oberoende av utfallet'. Dessa är etablerade och accepterade, eftersom de inte syftar på någon bestämd person. Problemet uppstår först när en lös particip ser ut att höra till ett subjekt som inte kan utföra handlingen. Gränsen mellan etablerat och felaktigt går inte alltid att dra med en regel; ibland krävs läsarens omdöme.",
      "Ett klassiskt syftningsfel är: 'Efter att ha granskat ärendet visade det sig att handlingen saknades.' Vem har granskat? Det är oklart, eftersom 'det' inte kan granska. Bättre: 'När handläggaren hade granskat ärendet, visade det sig att handlingen saknades.' Regeln är enkel: participfrasens underförstådda subjekt måste vara samma som huvudsatsens subjekt.",
      "I juridiska texter används particip ofta för att beskriva status: 'återstående belopp', 'gällande avtal', 'avgörande omständigheter'. Det är effektivt när termen är etablerad. Men när man skriver för en bredare publik, kan en hel bisats vara bättre. 'Det avtal som gäller' är längre än 'gällande avtal', men det är otvetydigt. Klarhet bör gå före elegans, särskilt när konsekvenserna är stora. En mening från ett beslut: 'Vid prövning av ärendet, beaktande att handlingarna varit tillgängliga, bedömdes ansökan uppfylla kraven.' Här är det oklart vem som prövar och vem som beaktar. En omarbetning: 'När vi prövade ärendet bedömde vi att ansökan uppfyllde kraven, eftersom handlingarna var tillgängliga.' Nu finns ett tydligt 'vi', och orsaken är uttalad. Meningen är längre, men den går att lita på. Det är varje myndighets målsättning.",
      "Jag läser myndighetstexter med pennan i handen och markerar varje participfras. Sedan frågar jag: vem gör vad? Oftast löses problemet med några ord. Det är ett litet hantverk, men det gör texten mycket lättare att lita på. Språklig precision är inte en fråga om stil, utan om ansvar. Den som skriver ett beslut måste veta vad hen faktiskt har bestämt. I praktiken är det ofta enklaste lösningen att skriva ut subjektet, även om det känns tjatigt; ett tydligt 'vi' är bättre än en elegant mening som ingen förstår. Det är ett litet hantverk som gör stor skillnad för den som ska fatta beslut utifrån texten."
    ],
    "wordCount": 461,
    "glossary": [
      {
        "word": "satsförkortning",
        "translation": "oração reduzida"
      },
      {
        "word": "presens particip",
        "translation": "particípio presente"
      },
      {
        "word": "syftningsfel",
        "translation": "erro de referência (ambiguidade)"
      },
      {
        "word": "bordlägga",
        "translation": "adiar (uma questão)"
      },
      {
        "word": "ompröva",
        "translation": "reconsiderar"
      },
      {
        "word": "avgörande",
        "translation": "decisivo"
      },
      {
        "word": "gällande",
        "translation": "vigente"
      },
      {
        "word": "återstående",
        "translation": "restante"
      }
    ],
    "targetWords": [
      "bordlägga",
      "gällande",
      "omprövats",
      "avgörande",
      "återstående",
      "Studerande",
      "syftningsfel",
      "handläggaren"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad betyder 'bordlägga' i protokollet?",
        "options": [
          "Att skjuta upp en fråga till senare",
          "Att avslå en fråga",
          "Att borda ett tåg",
          "Att skriva under direkt"
        ],
        "correctIndex": 0,
        "explanation": "Styrelsen beslutade bordlägga frågan, alltså skjuta upp den."
      },
      {
        "kind": "inference",
        "prompt": "Varför är meningen 'Efter att ha granskat ärendet visade det sig att handlingen saknades' problematisk?",
        "options": [
          "Det är oklart vem som granskade, eftersom 'det' inte kan granska",
          "Den är för lång",
          "Den saknar particip",
          "Den är för tydlig"
        ],
        "correctIndex": 0,
        "explanation": "Texten förklarar att syftningsfelet uppstår när subjekten inte stämmer."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'syftningsfel' i texten?",
        "options": [
          "Att en fras syftar på fel sak eller person",
          "Att man glömt en punkt",
          "Att texten är för kort",
          "Att man bytt tempus"
        ],
        "correctIndex": 0,
        "explanation": "Texten förklarar att participfrasen ser ut att höra till något annat än man menat."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att förklara satsförkortningar och hur man undviker syftningsfel",
          "Att lära ut protokollskrivning i detalj",
          "Att kritisera styrelser",
          "Att förenkla juridiska termer"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om presens particip och risken för otydlighet."
      }
    ]
  },
  "sv-c1-4": {
    "title": "Välfärdsstat, skattesystem och samhällsdebatt",
    "titlePt": "Välfärdsstat, skattesystem och samhällsdebatt",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Sverige beskrivs ofta som en välfärdsstat med höga skatter och starka offentliga tjänster. Grundtanken är att risker delas: sjukdom, arbetslöshet och ålder ska inte avgöra en människas livschanser. Skattesystemet är därför både ett finansieringssystem och ett fördelningsinstrument. Men när demografin förändras, med fler äldre och färre i arbetsför ålder, pressas modellen. Frågan är inte längre om den ska finnas, utan hur den ska klara sig.",
      "Debatten är ofta förenklad. En sida säger 'sänk skatterna', den andra 'höj dem'. I verkligheten handlar det om vilket uttag, vilken fördelning och vilka tjänster man prioriterar. Jämlikhet i hälsa och utbildning är målet, men vägen dit skiljer sig. I glesbygd kan det kosta dubbelt så mycket att driva en skola som i en storstad. Det talar för statliga utjämningssystem, men också för lokala lösningar. Skatteuttaget består av flera delar: inkomstskatt, arbetsgivaravgifter, mervärdesskatt och punktskatter. Det innebär att den nominella skattesatsen inte säger allt om hur mycket en person faktiskt betalar, och att olika inkomster beskattas på olika sätt. Progressiviteten är starkare i teorin än i praktiken, beroende på avdrag och kapitalinkomster. Sådana detaljer gör debatten svår, och det är just därför den förenklas. Men en ärlig diskussion måste börja med att skilja på vad man betalar och vad man får.",
      "Rättssäkerhet och legitimitet hänger ihop. Om medborgarna upplever att systemet är godtyckligt, minskar förtroendet, och då minskar också viljan att betala. Det syns i länder där korruption urholkat välfärden: skatten finns kvar, men tjänsterna försvinner. Därför är transparens, granskning och tydliga regler minst lika viktiga som skattesatsen.",
      "Jag arbetade en sommar på ett äldreboende. Där märkte jag att politiska beslut blev mycket konkreta: bemanning, tid för samtal, kvaliteten på maten. Ordet 'effektivisering' kunde betyda att två personer gjorde tre personers arbete. Det betyder inte att offentlig verksamhet är slöseri, men det betyder att pengar inte är abstrakta. Varje procent i budgeten är någons eftermiddag. Bemanningen är ett bra exempel. När en kommun sparar tio procent på äldreomsorgen märks det inte direkt i siffrorna, men i vardagen: färre hinner prata med den som är ledsen, fler väntar på hjälp. Det betyder inte att offentliga verksamheter inte kan effektiviseras; det betyder att besparingar har ett pris, och att priset ofta betalas av dem med minst makt. En välfärdsdebatt som bortser från det blir teknisk utan att vara sann.",
      "Min slutsats är att välfärdsstatsdebatten behöver både ekonomisk stringens och mänsklig närhet. Vi behöver siffror för att välja, och berättelser för att förstå vad valen betyder. En skatt är inte bara en kostnad, utan ett beslut om vilket samhälle vi vill ha. Frågan bör därför ställas öppet: vilka risker vill vi bära tillsammans? Det svaret har förändrats genom historien, och det kommer att förändras igen. Det är därför jag menar att välfärdsdebatten behöver både siffror och berättelser, och att ingen av dem är överflödig."
    ],
    "wordCount": 466,
    "glossary": [
      {
        "word": "välfärdsstat",
        "translation": "estado de bem-estar"
      },
      {
        "word": "rättssäkerhet",
        "translation": "segurança jurídica"
      },
      {
        "word": "glesbygd",
        "translation": "zona rural pouco povoada"
      },
      {
        "word": "urholka",
        "translation": "corroer"
      },
      {
        "word": "jämlikhet",
        "translation": "igualdade"
      },
      {
        "word": "demografi",
        "translation": "demografia"
      },
      {
        "word": "legitimitet",
        "translation": "legitimidade"
      },
      {
        "word": "utjämningssystem",
        "translation": "sistema de equalização"
      }
    ],
    "targetWords": [
      "välfärdsstat",
      "demografin",
      "Jämlikhet",
      "glesbygd",
      "Rättssäkerhet",
      "legitimitet",
      "urholkat",
      "förtroendet"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad pressar välfärdsmodellen enligt texten?",
        "options": [
          "Demografin med fler äldre och färre i arbetsför ålder",
          "Att skatterna är för låga",
          "Att ingen vill arbeta",
          "Att tjänsterna är för få"
        ],
        "correctIndex": 0,
        "explanation": "Texten nämner demografin som en press på modellen."
      },
      {
        "kind": "inference",
        "prompt": "Varför är rättssäkerhet och legitimitet viktiga för skattesystemet?",
        "options": [
          "Utan förtroende minskar viljan att betala",
          "De ökar skatteintäkterna direkt",
          "De ersätter demokratin",
          "De krävs av EU"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att förtroendet minskar och därmed viljan att betala om systemet upplevs godtyckligt."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'urholkat' i texten?",
        "options": [
          "Gradvis försvagat eller tömt",
          "Byggt up",
          "Ökat",
          "Reglerat"
        ],
        "correctIndex": 0,
        "explanation": "Korruption urholkar välfärden, alltså försvagar den gradvis."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att diskutera välfärdsstatens utmaningar och debattens villkor",
          "Att ge en garanterad skattepolitik",
          "Att beskriva en sommar på äldreboende",
          "Att kritisera alla skatter"
        ],
        "correctIndex": 0,
        "explanation": "Texten väger principer, praktik och retorik i välfärdsdebatten."
      }
    ]
  },
  "sv-c1-5": {
    "title": "Konflikthantering och strategisk medling",
    "titlePt": "Konflikthantering och strategisk medling",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "När två avdelningar hamnade i konflikt om budgeten, kallades en extern medlare in. Hon inledde med att säga: 'Jag har inte fog för att tro att någon av er är ohederlig, men jag har fog för att tro att ni pratar om olika saker.' Det var en skicklig öppning. Hon tog höjd för misstankar innan de hann bli anklagelser, och hon satte tonen: detta är ett problem att lösa, inte en kamp att vinna.",
      "Medling kräver opartiskhet, men inte neutralitet i meningen likgiltighet. En bra medlare bryr sig om resultatet och försöker förstå båda parter. Dödläget uppstår ofta när parterna argumenterar för sina positioner i stället för att tala om sina behov. 'Vi vill ha mer pengar' är en position. 'Vi är oroliga för att inte kunna leverera i tid' är ett behov. När man kommer till behoven, öppnar sig nya lösningar. Den så kallade intressemodellen bygger på just detta: bakom varje position finns intressen, och bakom dem ofta grundläggande behov som respekt, trygghet eller erkännande. En medlare som bara köpslår om summor missar dessa nivåer. Men det finns gränser: ibland är intressena faktiskt oförenliga, och då måste man välja eller skjuta upp. Att tro att alla konflikter kan lösas med empati är lika naivt som att tro att inga kan. Omdöme består i att veta vilken situation man har framför sig.",
      "Eskalering är den största risken. Ett hårt ord följs av ett hårdare, och snart handlar det om prestige. Medlarens uppgift är att bromsa: sammanfatta, spegla, fråga. 'Om jag förstår dig rätt, menar du att...' är en kraftfull mening, eftersom den tvingar lyssnaren att kontrollera om hon blivit rätt uppfattad. Det sänker temperaturen utan att någon förlorar ansiktet.",
      "I det här fallet visade det sig att konflikten egentligen handlade om en otydlig ansvarsfördelning. Avdelningarna hade olika mål men samma resurser, och ingen hade formell makt att prioritera. Lösningen blev en gemensam styrgrupp med tydliga mandat. Det var inte en kompromiss om pengar, utan en strukturell förändring. Medlingen hade lyckats genom att gå bakom siffrorna. Uppföljningen är avgörande. En medling som slutar med ett avtal, men utan struktur för genomförandet, kan falla tillbaka i konflikt. Därför bestämde vi en mötestakt och en kontaktperson. Det visade sig att den gemensamma styrgruppen behövde en tydlig ordförande, annars blev den en arena för samma gamla strid. Medlaren återkom två gånger för att stämma av. Det var en liten kostnad med stor effekt: parterna visste att någon följde upp, och det höll dem ansvariga.",
      "Jag tänker ofta på det när jag själv hamnar i konflikt. Det är frestande att försvara sin position, men det är sällan där lösningen finns. Att lyssna färdigt, sammanfatta den andras synpunkt och sedan säga sin egen är en enkel men krävande disciplin. Konflikter försvinner inte av att man undviker dem; de förändras av hur man möter dem. En god medlare är en slags spegel med tålamod."
    ],
    "wordCount": 477,
    "glossary": [
      {
        "word": "medling",
        "translation": "mediação"
      },
      {
        "word": "opartisk",
        "translation": "imparcial"
      },
      {
        "word": "dödläge",
        "translation": "impasse"
      },
      {
        "word": "eskalering",
        "translation": "escalada"
      },
      {
        "word": "ha fog för",
        "translation": "ter motivo para"
      },
      {
        "word": "ta höjd för",
        "translation": "prever/antecipar"
      },
      {
        "word": "prestige",
        "translation": "prestígio/orgulho"
      },
      {
        "word": "mandat",
        "translation": "mandato"
      }
    ],
    "targetWords": [
      "medlare",
      "opartiskhet",
      "Dödläget",
      "Eskalering",
      "har fog för",
      "tog höjd för",
      "prestige",
      "mandat"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad var konflikten egentligen om enligt texten?",
        "options": [
          "En otydlig ansvarsfördelning",
          "Stöld av pengar",
          "Olika löner",
          "Ett trasigt kontor"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att konflikten egentligen handlade om en otydlig ansvarsfördelning."
      },
      {
        "kind": "inference",
        "prompt": "Varför är skillnaden mellan position och behov viktig i medling?",
        "options": [
          "Behov öppnar för nya lösningar som positioner blockerar",
          "Positioner är alltid fel",
          "Behov är lättare att mäta",
          "Medlaren slipper lyssna"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att när man kommer till behoven öppnar sig nya lösningar."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'ta höjd för' i texten?",
        "options": [
          "Att förutse och förebygga något",
          "Att mäta en byggnad",
          "Att hoppa högt",
          "Att ignorera en risk"
        ],
        "correctIndex": 0,
        "explanation": "Medlaren tog höjd för misstankar, alltså förutsåg dem innan de blev anklagelser."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att analysera medlingens metod och konfliktens dynamik",
          "Att lära ut löneförhandling",
          "Att kritisera en avdelning",
          "Att beskriva en domstol"
        ],
        "correctIndex": 0,
        "explanation": "Texten följer en medling och drar lärdomar om konflikthantering."
      }
    ]
  },
  "sv-c1-6": {
    "title": "Finlandssvenska och regionala nyanser",
    "titlePt": "Finlandssvenska och regionala nyanser",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Finlandssvenska är inte en dialekt i vanlig mening, utan en regional varietet av svenska med egna etablerade drag. Den talas av en minoritet i Finland och har status i förhållande till finska, som är nationalspråk tillsammans med svenska. Skillnaderna mot sverigesvenska gäller främst ordval, uttal och vissa grammatiska mönster. Till exempel används 'rosk' för skräp och 'just svaret' i stället för 'just svarat' i vissa sammanhang.",
      "Uttalet skiljer sig: prosodin är ofta annorlunda, och vissa vokaler realiseras olika. För en svensk låter finlandssvenska igenkännbar men samtidigt främmande. Det är ingen gradskillnad i 'korrekthet', utan en fråga om variation. Språkbruk formas av historiska kontakter, skolsystem och medier. Att säga att den ena varianten är 'finare' är en social värdering, inte en språklig sanning. Historien förklarar en del. Efter 1809 låg Finland i det ryska imperiet, och administrativt användes svenska länge, medan finskan gradvis stärktes. Under 1900-talet blev finskan dominerande, och svenskans ställning minskade. I dag har svenskan officiell status, men andelen talare är runt fem procent. Åland är ett särfall med svenska som enda officiella språk. Att känna till detta gör att man förstår varför finlandssvenska talare ofta värnar sin varietet med eftertryck.",
      "Det uppstår ibland missförstånd. En finländsk kollega sa 'Jag är på semester' när hon menade semesterdag, medan en svensk förväntade sig en längre resa. Ett annat exempel är 'hiss' som kan användas olika, och ordet 'frukost' uttalas på olika sätt. Inget av detta är fel; det är skillnader i konvention. Kontexten löser oftast problemet, men man måste vara beredd att fråga.",
      "Jag lyssnade på en finlandssvensk podd i höstas. Först hörde jag mest uttalet, men snart glömde jag det och följde innehållet. Det är en nyttig erfarenhet: variation blir mest synlig när man inte förstår. När man förstår, märker man att det gemensamma språket bär mycket mer än skillnaderna. Det gemensamma är inte identiskt, men det är tillräckligt. Medier spelar också roll. Finlandssvenska tidningar och radioprogram gör varieteten synlig och hörbar på ett sätt som skolor inte kan ersätta. Jag prenumererade en månad på en finlandssvensk tidskrift, och det förändrade mitt läsande: jag slutade se avvikelser och började se rytm. Språk är inte bara ord, utan också en känsla av hemvist. När man läser mycket av en varietet, flyttar man sin egen gräns för vad som låter naturligt. Det är en nyttig erfarenhet för alla som vill förstå svenska i bredare mening.",
      "Kanske är det bästa sättet att närma sig variationen med respekt och nyfikenhet. Att fråga 'hur säger man där?' är bättre än att rätta. Språk är levande system, och de förändras även mellan generationer. Finlandssvenska påminner oss om att svenska inte har en enda centrum, utan flera. Det gör språket rikare, inte svagare. Kanske är det just därför språklig variation är så lustfylld: den påminner oss om att svenska inte är en enda röst, utan många."
    ],
    "wordCount": 470,
    "glossary": [
      {
        "word": "finlandssvenska",
        "translation": "sueco da Finlândia"
      },
      {
        "word": "nationalspråk",
        "translation": "língua nacional"
      },
      {
        "word": "varietet",
        "translation": "variante"
      },
      {
        "word": "dialekt",
        "translation": "dialeto"
      },
      {
        "word": "språkbruk",
        "translation": "uso da língua"
      },
      {
        "word": "uttal",
        "translation": "pronúncia"
      },
      {
        "word": "prosodi",
        "translation": "prosódia"
      },
      {
        "word": "konvention",
        "translation": "convenção"
      }
    ],
    "targetWords": [
      "Finlandssvenska",
      "nationalspråk",
      "varietet",
      "Uttalet",
      "Språkbruk",
      "dialekt",
      "konvention",
      "prosodin"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vilka skillnader nämns mellan finlandssvenska och sverigesvenska?",
        "options": [
          "Ordval, uttal och vissa grammatiska mönster",
          "Bara skriftspråket",
          "Inga skillnader",
          "Bara teckensystemet"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att skillnaderna främst gäller ordval, uttal och vissa grammatiska mönster."
      },
      {
        "kind": "inference",
        "prompt": "Varför sägs det inte vara en fråga om 'korrekthet'?",
        "options": [
          "Det handlar om variation, inte fel",
          "Alla talar sverigesvenska",
          "Finlandssvenska är en dialekt",
          "Man måste välja en variant"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att det inte är en gradskillnad i korrekthet utan en fråga om variation."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'konvention' i texten?",
        "options": [
          "Ett överenskommet bruk",
          "En lag",
          "En dialekt",
          "En grammatisk regel"
        ],
        "correctIndex": 0,
        "explanation": "Skillnaderna är konventioner, alltså överenskommet bruk, inte fel."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att beskriva finlandssvenska och hur man förhåller sig till variation",
          "Att lära ut finska",
          "Att kritisera Sveriges språkvård",
          "Att förklara ett ords etymologi"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om regional variation och respektfullt förhållningssätt."
      }
    ]
  },
  "sv-c1-7": {
    "title": "Litteraturkritik, stilistik och undertext",
    "titlePt": "Litteraturkritik, stilistik och undertext",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Romanen är avskalad till det yttre: få personer, korta kapitel, en gård på landet. Ändå rymmer den mycket. Gestaltningen är starkast i det som inte sägs: en blick, en tystnad vid middagsbordet, ett brev som aldrig skickas. Undertexten handlar om sorg och skuld, men författaren nämner aldrig ordet skuld. Det är just därför läsaren känner den så tydligt.",
      "Berättarperspektivet växlar mellan en äldre syster och ett barn. Det skapar tvetydighet: samma händelse får två betydelser. Barnet minns det som en lek; systern minns det som ett svek. Författaren dömer ingen, och metaforen med trädgården återkommer genom hela texten: igenvuxen, sedan röjd, sedan återvuxen. Bilden bär mer än något förklarande stycke skulle kunna göra. Jag jämförde romanen med ett par andra samtida verk. En del är mer experimentella, andra mer klassiska i formen. Det som skiljer den här texten är den nästan systematiska tystnaden: ingenting förklaras för läsaren, men ingenting lämnas åt slumpen. Författaren har skurit bort allt som inte bär. I en tid när många böcker förklarar sina känslor, är det en hållning. Det kan irritera, men det respekterar läsarens intelligens, och det är sällsynt.",
      "Stilistiskt är texten sparsmakad men rytmisk. Meningarna är långa när minnet flödar och korta när något gör ont. Det är en medveten gestaltning av tempo, inte en slump. En kritiker skulle kunna säga att den första tredjedelen är långsam, och det är sant, men långsamheten speglar berättarens motvilja att närma sig sanningen. När sanningen kommer, snabbar texten upp.",
      "Det finns också svagheter. Dialogen är ibland för litterär, som om personerna talar för läsaren snarare än till varandra. En biperson försvinner utan spår efter mitten. Men helheten håller. Romanen vågar lita på att läsaren orkar sitta med det obehagliga utan att få en förklaring. Det är ovanligt och värdefullt. Översättningen är också värd att nämna. Jag läste boken på svenska, och språket kändes aldrig stelt. En översättare måste fatta tusen små beslut: vilken synonym, vilken rytm, vilken tystnad som kan bevaras. Här verkar besluten vara gjorda med omsorg. Omslaget är däremot missvisande, som om förlaget ville sälja en romantisk berättelse i stället för en svår och sorglig. Det är en påminnelse om att böcker också är produkter, även när de är konst.",
      "Jag läste om slutet två gånger. Första gången tyckte jag att det var för öppet. Andra gången förstod jag att öppenheten var poängen: sorgen avslutas inte, den bara ändrar form. En bra recension ska inte avslöja detta, men den ska antyda att boken kräver tålamod. Jag rekommenderar den till läsare som gillar stillhet och undertext, inte till dem som vill ha handling i varje kapitel. Det är en bok som kräver något av sin läsare, och som ger desto mer tillbaka. Jag kommer att läsa om den, och det är det bästa betyg jag kan ge en roman."
    ],
    "wordCount": 464,
    "glossary": [
      {
        "word": "gestaltning",
        "translation": "construção/representação artística"
      },
      {
        "word": "tvetydighet",
        "translation": "ambiguidade"
      },
      {
        "word": "avskalad",
        "translation": "despojado"
      },
      {
        "word": "undertext",
        "translation": "subtexto"
      },
      {
        "word": "berättarperspektiv",
        "translation": "perspectiva narrativa"
      },
      {
        "word": "metafor",
        "translation": "metáfora"
      },
      {
        "word": "sparsmakad",
        "translation": "sóbrio/parcimonioso"
      },
      {
        "word": "biperson",
        "translation": "personagem secundário"
      }
    ],
    "targetWords": [
      "avskalad",
      "Gestaltningen",
      "Undertexten",
      "Berättarperspektivet",
      "tvetydighet",
      "metaforen",
      "gestaltning",
      "undertext"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad handlar undertexten om enligt texten?",
        "options": [
          "Sorg och skuld",
          "Kärlek och pengar",
          "Krig och fred",
          "Arbete och klass"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att undertexten handlar om sorg och skuld."
      },
      {
        "kind": "inference",
        "prompt": "Varför är den första tredjedelen långsam?",
        "options": [
          "Den speglar berättarens motvilja att närma sig sanningen",
          "Författaren hade bråttom",
          "Det finns inget innehåll",
          "Läsaren ska tröttna"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att långsamheten speglar berättarens motvilja."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'avskalad' om romanen?",
        "options": [
          "Enkel och ren, utan överflöd",
          "Full av detaljer",
          "Oavslutad",
          "Översatt"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att romanen är avskalad till det yttre: få personer, korta kapitel."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att recensera en roman med fokus på stil och undertext",
          "Att sammanfatta handlingen i detalj",
          "Att kritisera alla svenska romaner",
          "Att lära ut metaforer"
        ],
        "correctIndex": 0,
        "explanation": "Texten analyserar gestaltning, perspektiv och stil, och rekommenderar boken."
      }
    ]
  },
  "sv-c1-8": {
    "title": "AI, dataskydd och personlig integritet",
    "titlePt": "AI, dataskydd och personlig integritet",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "När en AI-tjänst föreslår vilket svar jag ska skicka, använder den text som jag redan har skrivit. Det är bekvämt, men det väcker frågor: vem äger mina formuleringar, och hur länge sparas de? Personlig integritet handlar inte bara om namn och personnummer, utan om mönster i beteende. En modell kan dra slutsatser om min hälsa eller mina åsikter från ordval jag inte ens tänker på. Följaktligen måste dataskydd börja långt före den slutliga analysen.",
      "En central risk är snedvridning. Om träningsdata domineras av vissa grupper, kan systemet prestera sämre för andra. Det är inte illvilja, utan statistik, men konsekvenserna kan bli diskriminering i rekrytering eller kreditgivning. Transparens är en del av svaret: användaren bör veta när en automatiserad rekommendation påverkar ett beslut. Samtycke är en annan del, men det räcker inte om användaren inte förstår vad hon samtycker till. Dataskyddsförordningen ger vissa rättigheter: tillgång, rättelse, radering och begränsning. Men rättigheter på papper är inte samma sak som makt i praktiken. Att få veta vilka data en tjänst lagrar kräver ofta en förfrågan, tålamod och teknisk förståelse. Data minimering, principen att inte samla mer än nödvändigt, är därför viktigare än långa användarvillkor. Om uppgifterna aldrig samlades in, behöver de inte skyddas. Det låter självklart, men affärsmodellerna pekar i motsatt riktning.",
      "Ansvarsskyldighet är den svåraste frågan. Om en algoritm fattar ett felaktigt beslut, vem bär ansvaret? Utvecklaren, företaget som använder systemet eller den människa som godkände utfallet? Jag menar att ansvaret måste vara personligt och spårbart. Ett dokument med principer räcker inte; det krävs granskning, loggar och en väg att överklaga. Annars blir 'AI gjorde det' en ursäkt som försvagar förtroendet.",
      "I praktiken betyder det att man bygger system där människan kan ingripa. Min arbetsplats införde en regel: automatiska beslut om kunder måste förklaras i klartext och kunna överprövas. Det tog tid, men kunderna blev tryggare. Följaktligen lönar sig integritet, inte bara juridiskt utan också affärsmässigt. Förtroende är svårt att reparera när det väl är brutet. Det finns också positiva exempel. En bank jag känner till införde en rutin där varje automatiserat kreditbeslut loggades med skäl och kunde granskas i efterhand. Det kostade pengar, men det gjorde diskriminering mätbar. Kunder som fick avslag kunde få en förklaring och överklaga. Det är så ansvarsskyldighet ser ut i praktiken: inte en paragraf, utan en process. Utan den är rätten till förklaring bara en princip. Med den blir den en erfarenhet, och förtroende byggs av erfarenheter.",
      "Jag är varken teknikfientlig eller naiv. AI kan göra stor nytta inom sjukvård, forskning och tillgänglighet. Men nyttan får inte köpas med osynlig övervakning. Frågan är inte om vi ska använda tekniken, utan på vilka villkor. Personlig integritet är inte ett hinder för innovation; det är en förutsättning för att innovationen ska accepteras. Det borde vara en självklar utgångspunkt, inte en eftertanke."
    ],
    "wordCount": 463,
    "glossary": [
      {
        "word": "personlig integritet",
        "translation": "privacidade pessoal"
      },
      {
        "word": "snedvridning",
        "translation": "viés/distorção"
      },
      {
        "word": "transparens",
        "translation": "transparência"
      },
      {
        "word": "samtycke",
        "translation": "consentimento"
      },
      {
        "word": "ansvarsskyldighet",
        "translation": "responsabilização"
      },
      {
        "word": "följaktligen",
        "translation": "consequentemente"
      },
      {
        "word": "överpröva",
        "translation": "rever/reescrever decisão"
      },
      {
        "word": "träningsdata",
        "translation": "dados de treinamento"
      }
    ],
    "targetWords": [
      "Personlig integritet",
      "Följaktligen",
      "snedvridning",
      "Transparens",
      "Samtycke",
      "Ansvarsskyldighet",
      "överprövas",
      "träningsdata"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad handlar personlig integritet om enligt texten, utöver namn och personnummer?",
        "options": [
          "Mönster i beteende",
          "Bara ekonomiska uppgifter",
          "Endast fingeravtryck",
          "Ingenting annat"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att det också handlar om mönster i beteende."
      },
      {
        "kind": "inference",
        "prompt": "Varför räcker inte samtycke alltid?",
        "options": [
          "Användaren kanske inte förstår vad hon samtycker till",
          "Samtycke är olagligt",
          "Ingen frågar någonsin",
          "Det är för dyrt"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att samtycke inte räcker om användaren inte förstår innebörden."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'snedvridning' i AI-sammanhang här?",
        "options": [
          "Skevhet i data eller resultat som kan leda till diskriminering",
          "En hastighetsökning",
          "En krypteringsmetod",
          "En typ av lagring"
        ],
        "correctIndex": 0,
        "explanation": "Texten förklarar att träningsdata kan dominera av vissa grupper och ge ojämlika resultat."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att diskutera AI, dataskydd och ansvar med nyanser",
          "Att sälja AI-tjänster",
          "Att förbjuda AI",
          "Att förklara hur en modell tränas tekniskt"
        ],
        "correctIndex": 0,
        "explanation": "Texten väger nytta, risker och ansvar."
      }
    ]
  },
  "sv-c1-9": {
    "title": "Retorik, nyanser och avancerade idiom",
    "titlePt": "Retorik, nyanser och avancerade idiom",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Talaren inledde med en retorisk fråga: 'Vill vi verkligen lämna den här frågan till nästa generation?' Sedan svarade hon inte direkt, utan lät tystnaden arbeta. Det är ett klassiskt grepp. Hon gick vidare med att bana väg för ett förslag som hon själv kallade 'modest men nödvändigt'. Icke desto mindre var det en betydande reform. Nyanseringen gjorde att motståndarna hade svårare att avfärda den som övermodig.",
      "Hon använde också idiom med precision. 'Vi ska inte sila mygg och svälja kameler', sa hon, och syftade på att man granskar små fel men accepterar stora orättvisor. Hon ville inte bara vara retorisk; hon ville att åhörarna skulle känna igen sig. Kärnfrågan, sa hon, är inte kostnaden utan prioriteringen. Det är ett argument som flyttar debatten från 'om' till 'hur'. Klassisk retorik delar in talet i ethos, pathos och logos: talarens trovärdighet, känslan och argumentet. Det är en användbar men ofullständig modell. Ethos byggs inte bara av titlar, utan av hur man hanterar motstånd. Pathos är inte manipulation, utan inlevelse. Logos är inte bara statistik, utan också hur man väljer vad som är relevant. En talare som bara använder en av dessa dimensioner blir lätt antingen torr, känslosam eller otydlig. Konsten är att växla.",
      "Att gå i bräschen för något är att leda vägen, ofta med risk. Hon påminde om att den som går först får mest motstånd. Icke desto mindre hade hon stått kvar. Det finns en skillnad mellan att vara envis och att vara uthållig: den ena lyssnar inte, den andra fortsätter trots att hon lyssnat. Hon ville tillhöra den andra kategorin, sa hon.",
      "Retorik är inte manipulation. Skillnaden ligger i ansvar: manipulation döljer sina syften, retorik redovisar dem. En bra talare ger publiken verktyg att invända. När hon sammanfattade, upprepade hon tre punkter: problemet, förslaget och kostnaden. Tretalet gjorde det lätt att minnas. Hon avslutade med en enkel mening: 'Jag kan ha fel, men då vill jag att ni visar mig var.' Publikanalys är en annan del som ofta glöms. Samma argument fungerar olika beroende på vem som lyssnar: en expertpublik vill ha metod, en bredare publik vill ha berättelser, en skeptisk publik vill höra sina invändningar först. Hon talade till en blandad publik, och det märktes: hon växlade mellan exempel och princip. När hon märkte att rummet blev oroligt, sänkte hon tempot. Det är improvisation på en stabil grund, och det kräver både förberedelse och närvaro. Utan det ena faller det andra.",
      "Efteråt diskuterade vi talet. En kollega tyckte att det var för försiktigt. En annan sa att försiktigheten var strategin. Jag tänkte att båda kunde ha rätt: tonen var mjuk, men innehållet var bestämt. Det är kanske den svåraste balansen i retorik. Att vara tydlig utan att vara hård, och ödmjuk utan att vara otydlig. Det är en konst som få behärskar, och hon var nära."
    ],
    "wordCount": 468,
    "glossary": [
      {
        "word": "retorisk fråga",
        "translation": "pergunta retórica"
      },
      {
        "word": "icke desto mindre",
        "translation": "não obstante"
      },
      {
        "word": "bana väg för",
        "translation": "abrir caminho para"
      },
      {
        "word": "gå i bräschen för",
        "translation": "liderar a defesa de"
      },
      {
        "word": "sila mygg",
        "translation": "coar mosquitos (exagerar em detalhes)"
      },
      {
        "word": "kärnfråga",
        "translation": "questão central"
      },
      {
        "word": "tretal",
        "translation": "tríade (recurso retórico)"
      },
      {
        "word": "behärska",
        "translation": "dominar"
      }
    ],
    "targetWords": [
      "retorisk fråga",
      "bana väg för",
      "Icke desto mindre",
      "sila mygg",
      "Kärnfrågan",
      "gå i bräschen för",
      "Tretalet",
      "behärskar"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad betyder 'sila mygg och svälja kameler' enligt texten?",
        "options": [
          "Att granska små fel men acceptera stora orättvisor",
          "Att vara vegetarian",
          "Att undvika alla misstag",
          "Att tala mycket"
        ],
        "correctIndex": 0,
        "explanation": "Texten förklarar idiomet direkt."
      },
      {
        "kind": "inference",
        "prompt": "Varför avslutade talaren med 'Jag kan ha fel, men då vill jag att ni visar mig var'?",
        "options": [
          "Det visar ödmjukhet och bjuder in invändningar",
          "Hon ville avsluta snabbt",
          "Hon visste att hon hade rätt",
          "Hon ville provocera"
        ],
        "correctIndex": 0,
        "explanation": "Meningen erkänner osäkerhet och uppmanar publiken att delta kritiskt."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'kärnfråga' i texten?",
        "options": [
          "Den viktigaste frågan",
          "En fråga om kärnor",
          "En retorisk figur",
          "Ett motargument"
        ],
        "correctIndex": 0,
        "explanation": "Kärnfrågan är den centrala frågan: prioriteringen, inte kostnaden."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att analysera retoriska grepp och nyansering i ett tal",
          "Att lära ut idiom på engelska",
          "Att kritisera talaren",
          "Att sammanfatta en budget"
        ],
        "correctIndex": 0,
        "explanation": "Texten undersöker hur talet fungerar och vilka grepp som används."
      }
    ]
  },
  "sv-c1-10": {
    "title": "Muntlig briljans, syntes och offentligt samtal",
    "titlePt": "Muntlig briljans, syntes och offentligt samtal",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Under det offentliga samtalet på Stadsbiblioteket fick paneldeltagarna en bred fråga: 'Hur ser ett hållbart kulturliv ut?' En av dem svarade utan manus, lugnt och strukturerat. Hon började med att sammanfatta de andras perspektiv, utan att förvränga dem. Sammantaget visade hon en lyhördhet som fick rummet att lyssna. Det är en underskattad färdighet: att kunna säga vad andra menar bättre än de själva gjorde.",
      "Hon obesvärat växlade mellan konkreta exempel och övergripande principer. Det gav nyansrikedom utan att tappa tråden. När en deltagare avbröt henne, svarade hon: 'Det är en bra invändning, låt mig först avsluta tanken.' Den meningen räddade samtalet. Hon höll sin egen linje samtidigt som hon erkände motpartens poäng. Det är svårt att göra i stunden, särskilt inför publik. Hon sa också att hon hade tränat på improvisationsteater. Det lät oväntat, men det hänger ihop: där lär man sig att acceptera andras utspel i stället för att blockera dem. Att säga 'ja, och ...' i stället för 'nej, men ...' förändrar samtalets riktning. I en panel kan man därmed bygga vidare på en motståndares poäng utan att ge upp sin egen. Det är en social färdighet mer än en språklig, men den syns direkt i hur man talar. Övning stärker både modet att tänka högt och kvaliteten i det man säger.",
      "Saklighet är en annan komponent. Hon sa inte 'alla pengar slösas bort', utan 'enligt rapporten går en fjärdedel till administration'. Hon skilde på belägg och tolkning. Genomslag kommer ofta från sådana detaljer: publiken känner att de kan lita på siffrorna, och då lyssnar de också på slutsatsen. Det är lättare att vara rolig än trovärdig, men trovärdigheten håller längre.",
      "Efteråt pratade jag med henne. Hon sa att hon tränade i tio år innan hon kände sig bekväm. Hon hade spelat in sig själv, läst högt och lärt sig att acceptera att tystnad inte är ett hot. 'Det värsta som kan hända är att någon inte håller med', sa hon. 'Det är inte fara; det är samtal.' Jag tänkte på hur mycket energi jag lägger på att fylla tystnader som egentligen inte behöver fyllas. Moderatorn spelade också en viktig roll. En bra moderator sammanfattar utan att styra, fördelar ordet utan att nedvärdera och vågar låta en fråga stå öppen. En dålig moderator gör panelen till en serie monologer. Den här kvällen var moderatorn skicklig: hon ställde en följdfråga som knöt de olika svaren till varandra. Det gjorde att samtalet blev en helhet. Publiken märker sådant, även om den inte kan sätta ord på det. God samtalsledning är osynlig men avgörande.",
      "Muntlig briljans handlar alltså mindre om vältalighet än om närvaro. Det är att lyssna färdigt, sammanfatta ärligt och svara på det som faktiskt sagts. Sammantaget är det en demokratisk färdighet, inte bara en scenkonst. Offentliga samtal blir bättre när deltagarna kan bygga vidare på varandra. Det är därför jag gick dit: inte för att bli underhållen, utan för att lära mig hur man tänker tillsammans."
    ],
    "wordCount": 488,
    "glossary": [
      {
        "word": "sammantaget",
        "translation": "em suma"
      },
      {
        "word": "obesvärat",
        "translation": "sem dificuldade"
      },
      {
        "word": "lyhördhet",
        "translation": "capacidade de ouvir"
      },
      {
        "word": "nyansrikedom",
        "translation": "riqueza de nuances"
      },
      {
        "word": "genomslag",
        "translation": "impacto/repercussão"
      },
      {
        "word": "saklighet",
        "translation": "objetividade"
      },
      {
        "word": "vältalighet",
        "translation": "eloquência"
      },
      {
        "word": "scenkonst",
        "translation": "arte cênica"
      }
    ],
    "targetWords": [
      "Sammantaget",
      "lyhördhet",
      "obesvärat",
      "nyansrikedom",
      "Saklighet",
      "Genomslag",
      "belägg",
      "vältalighet"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad inledde hon med att göra?",
        "options": [
          "Sammanfatta de andras perspektiv ärligt",
          "Kritisera alla",
          "Läsa upp sitt manus",
          "Ställa en fråga"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att hon började med att sammanfatta de andras perspektiv utan att förvränga dem."
      },
      {
        "kind": "inference",
        "prompt": "Varför sägs 'Det är inte fara; det är samtal' vara viktigt?",
        "options": [
          "Det visar att oenighet inte är ett hot",
          "Det betyder att alla håller med",
          "Det är ett skämt",
          "Det avslutar debatten"
        ],
        "correctIndex": 0,
        "explanation": "Hon menar att det värsta som kan hända är att någon inte håller med, vilket är en del av samtalet."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'obesvärat' i texten?",
        "options": [
          "Utan besvär, lätt och smidigt",
          "Med stor möda",
          "Efter lång tvekan",
          "Motvilligt"
        ],
        "correctIndex": 0,
        "explanation": "Hon växlade obesvärat, alltså utan besvär, mellan exempel och principer."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att beskriva muntlig briljans och god samtalskultur",
          "Att recensera ett bibliotek",
          "Att lära ut manusförfattande",
          "Att kritisera publiken"
        ],
        "correctIndex": 0,
        "explanation": "Texten analyserar närvaro, saklighet och lyssnande i offentligt samtal."
      }
    ]
  },
  "sv-v5-c1-1": {
    "title": "AI, produktivitet och arbetsmarknadens omvandling",
    "titlePt": "AI, produktivitet och arbetsmarknadens omvandling",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Frågan om AI och jobb ställs ofta som om det handlade om antingen eller: antingen försvinner jobb, eller så skapas nya. Verkligheten är mer sammansatt. Automatisering ersätter uppgifter, inte nödvändigtvis yrken. En jurist kan slippa läsa hundra sidor standardavtal men fortfarande behöva omdöme i den svåra frågan. Produktiviteten ökar när rutinarbete tas över, men vinsten fördelas inte automatiskt rättvist.",
      "Snarare än att fråga 'vilka jobb försvinner?' borde vi fråga 'vilka förmågor blir viktigare?' Omdöme, etik, kommunikation och kreativ problemlösning blir centrala. Kompetensutveckling är därför inte ett välgörenhetsprojekt, utan en ekonomisk nödvändighet. Företag som bara effektiviserar utan att investera i människor riskerar att tappa både kvalitet och lojalitet. I vården finns ett tydligt exempel. AI kan läsa röntgenbilder och flagga avvikelser, men läkaren måste fortfarande bedöma helheten: patientens historia, symtom, rädsla. I skolan kan AI hjälpa läraren med övningar, men relationen mellan elev och lärare går inte att automatisera. Diskussionen borde därför handla mindre om yrken som försvinner och mer om hur arbetsuppgifter fördelas. Det avgör löner, status och makt, och därför är det en politisk fråga, inte bara en teknisk.",
      "Upphovsrätt är en annan knut. När en modell tränas på texter och bilder, hur ska skaparna kompenseras? Regelverk är under utveckling, och ersättning är en känslig fråga. Det finns de som menar att träning är en form av inlärning och därför tillåten, och de som menar att det är en kollektiv expropriation. Oavsett vilket måste diskussionen bygga på fakta om vilka data som används.",
      "Jag märker effekterna i mitt eget arbete. Jag skriver snabbare med hjälp, men jag redigerar mer. Tiden som sparas används till kvalitet, inte till vila. Det är typiskt: teknologin flyttar arbetet, men den tar inte bort det. Därför är det viktigt att arbetsgivare inte använder AI som en ursäkt för att pressa fler uppgifter på samma människor. Produktivitet ska också komma de anställda till del. Ett företag jag följde valde att inte säga upp personal när det införde AI-verktyg. I stället fick alla utbildning och två timmar i veckan för att lära sig. Efter ett år hade de fler kunder men ungefär samma bemanning. Det var ingen filantropi; ledningen hade räknat ut att kompetens var deras enda varaktiga fördel. Motsatt exempel finns också: företag som effektiviserar bort folk och sedan tappar kunskap och engagemang. Kortsiktig vinst kan bli långsiktig förlust. Det är en sådan sak som siffror i kvartalsrapporten sällan visar.",
      "Min slutsats är att AI-politiken måste vara lika social som teknisk. Utan skyddsnät, utbildning och tydliga regler blir omställningen en klyfta. Med dem kan den bli en möjlighet. Frågan är inte om tekniken förändrar arbetsmarknaden, utan vem som får bestämma hur. Det valet är politiskt, inte teknologiskt, och det borde vi tala mer om. Det är den frågan jag tror kommer att avgöra om omställningen blir en möjlighet eller en klyfta."
    ],
    "wordCount": 466,
    "glossary": [
      {
        "word": "snarare än",
        "translation": "em vez de"
      },
      {
        "word": "upphovsrätt",
        "translation": "direitos autorais"
      },
      {
        "word": "omdöme",
        "translation": "discernimento"
      },
      {
        "word": "kompetensutveckling",
        "translation": "desenvolvimento de competências"
      },
      {
        "word": "automatisering",
        "translation": "automação"
      },
      {
        "word": "regelverk",
        "translation": "regulamentação"
      },
      {
        "word": "ersättning",
        "translation": "compensação/remuneração"
      },
      {
        "word": "skyddsnät",
        "translation": "rede de proteção social"
      }
    ],
    "targetWords": [
      "Automatisering",
      "omdöme",
      "Snarare än",
      "Kompetensutveckling",
      "Upphovsrätt",
      "Regelverk",
      "ersättning",
      "skyddsnät"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad ersätter automatiseringen enligt texten?",
        "options": [
          "Uppgifter, inte nödvändigtvis yrken",
          "Alla yrken",
          "Ingenting",
          "Bara chefer"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att automatisering ersätter uppgifter, inte nödvändigtvis yrken."
      },
      {
        "kind": "inference",
        "prompt": "Varför är kompetensutveckling en ekonomisk nödvändighet?",
        "options": [
          "Förmågor som omdöme och kommunikation blir viktigare",
          "Det ser bra ut i rapporter",
          "Alla måste bli programmerare",
          "Företagen tvingas av lagen"
        ],
        "correctIndex": 0,
        "explanation": "Texten kopplar förändrade förmågor till ekonomisk nödvändighet."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'omdöme' i texten?",
        "options": [
          "Förmåga att bedöma klokt",
          "En domstol",
          "Ett betyg",
          "En algoritm"
        ],
        "correctIndex": 0,
        "explanation": "Omdöme handlar om att bedöma, särskilt i svåra frågor."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att diskutera AI:s effekter på arbete och politik nyanserat",
          "Att sälja AI-verktyg",
          "Att förbjuda automatisering",
          "Att förklara hur neurala nätverk fungerar"
        ],
        "correctIndex": 0,
        "explanation": "Texten väger produktivitet, rättvisa och reglering."
      }
    ]
  },
  "sv-v5-c1-2": {
    "title": "Tryckfrihet, offentlighetsprincipen och källkritik",
    "titlePt": "Tryckfrihet, offentlighetsprincipen och källkritik",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "En journalist begärde ut handlingar från en kommun. Enligt offentlighetsprincipen har allmänheten rätt att läsa allmän handling, med vissa undantag. Kommunen svarade först att handlingen inte fanns, sedan att den var sekretessbelagd. Journalisten överklagade och fick rätt. Det är ett typiskt exempel på hur tryckfrihet fungerar i praktiken: inte som en abstrakt princip, utan som en process som kräver tålamod och kunskap.",
      "Offentlighetsprincipen är en del av den svenska författningen, och den bygger på att medborgarna ska kunna granska makten. Granskning är krävande; den kräver resurser, tid och juridisk kompetens. Källskydd skyddar den som lämnar information, och det är avgörande för att whistleblowers vågar tala. Utan källskydd blir granskning mest en odyssé i pressmeddelanden. Principen är inte ny. Redan 1766 fick Sverige världens första tryckfrihetsförordning i modern mening, med offentlighetsprincipen som en del. Bakom den stod bland annat prästen Anders Chydenius, som argumenterade för att medborgare behöver information för att kunna granska makten. Den är alltså äldre än demokratin själv, men har visat sig fungera som en motor för den. Det är en historia som sällan berättas i sin helhet, och den förtjänar mer uppmärksamhet än den får.",
      "Källkritik är den andra sidan av samma mynt. Fri information betyder också mycket felaktig information. Man bör fråga: vem säger detta, hur vet de det, och vilka intressen finns? En allmän handling är autentisk, men den är inte nödvändigtvis sann i sak. Skillnaden mellan äkthet och sanning är viktig, och den är ofta försummad i debatten.",
      "Jag läste en granskning av en upphandling. Artikeln lutade sig mot dokument, men också mot anonyma källor. Redaktionen förklarade varför källan var anonym och vad man hade gjort för att verifiera uppgifterna. Det var föredömligt. Såvida inte en redaktion kan visa sin metod, är det svårt för läsaren att bedöma förtroendet. Transparens är inte en garanti för kvalitet, men den är en förutsättning. Meddelarskydd är systern till källskydd: anställda i offentlig sektor har rätt att lämna information till medier utan att arbetsgivaren får ta reda på vem. Det är en stark princip, och den har prövats i domstol. I praktiken kräver den att rutiner finns och att chefer förstår dem. Enligt min erfarenhet är kunskapen ojämn: vissa arbetsplatser har tydliga kanaler, andra inte. Utan kunskap blir rättigheten teoretisk. Skydd i lag är nödvändigt men inte tillräckligt; det måste också finnas mod och infrastruktur.",
      "Icke desto mindre finns det gränser. Sekretess kan skydda individer mot integritetsintrång, och det är legitimt. Avvägningen mellan öppenhet och skydd är svår och bör göras medvetet, inte undangömt i en byråkratisk rutin. Sammantaget menar jag att offentlighetsprincipen är en av de bästa idéerna i svensk statsskick, just för att den tvingar makten att tåla ljus. Den förtjänar försvar, men också ständig diskussion."
    ],
    "wordCount": 450,
    "glossary": [
      {
        "word": "offentlighetsprincipen",
        "translation": "princípio da publicidade"
      },
      {
        "word": "allmän handling",
        "translation": "documento público"
      },
      {
        "word": "tryckfrihet",
        "translation": "liberdade de imprensa"
      },
      {
        "word": "sekretess",
        "translation": "sigilo"
      },
      {
        "word": "källskydd",
        "translation": "proteção da fonte"
      },
      {
        "word": "granskning",
        "translation": "investigação/fiscalização"
      },
      {
        "word": "såvida inte",
        "translation": "a menos que"
      },
      {
        "word": "upphandling",
        "translation": "licitação pública"
      }
    ],
    "targetWords": [
      "offentlighetsprincipen",
      "allmän handling",
      "Sekretess",
      "tryckfrihet",
      "Källskydd",
      "Granskning",
      "Såvida inte",
      "upphandling"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad hände med journalistens begäran?",
        "options": [
          "Kommunen nekade först men journalistens överklagande lyckades",
          "Kommunen gav handlingarna direkt",
          "Journalisten gav upp",
          "Handlingen brann upp"
        ],
        "correctIndex": 0,
        "explanation": "Texten beskriver hur kommunen svarade undvikande och journalisten fick rätt efter överklagande."
      },
      {
        "kind": "inference",
        "prompt": "Varför är källskydd viktigt?",
        "options": [
          "Utan det vågar färre lämna information",
          "Det skyddar myndigheterna",
          "Det gör granskning snabbare",
          "Det krävs för upphandlingar"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att utan källskydd blir granskningen mest pressmeddelanden."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder skillnaden mellan äkthet och sanning i texten?",
        "options": [
          "Ett dokument kan vara äkta men innehålla felaktiga påståenden",
          "De betyder samma sak",
          "Äkthet gäller bara bilder",
          "Sanning finns bara i domar"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att en allmän handling är autentisk men inte nödvändigtvis sann i sak."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att diskutera tryckfrihet, sekretess och källkritik",
          "Att kritisera en kommun",
          "Att förklara hur man blir journalist",
          "Att sammanfatta en upphandling"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om den svenska öppenhetsmodellen och dess gränser."
      }
    ]
  },
  "sv-v5-c1-3": {
    "title": "Arktis, energisäkerhet och geopolitik",
    "titlePt": "Arktis, energisäkerhet och geopolitik",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Arktis håller på att förändras snabbare än någon annan region. När isen smälter öppnas nya vattenvägar och nya resurser blir tillgängliga. Råvaror som fisk, olja och mineraler lockar, samtidigt som ekosystemen är sårbara. Regionen utgör en knutpunkt mellan klimatpolitik, säkerhetspolitik och ekonomi. Ingen enskild aktör kan ensam bestämma utvecklingen, vilket gör samarbete nödvändigt men också svårt.",
      "Infrastruktur är en nyckelfråga. Hamnar, fiberkablar och flygplatser är dyra och känsliga i ett hårt klimat. För Ryssland är nordvästpassagen strategisk; för NATO-länderna handlar det om kontroll och beredskap. Geopolitisk rivalitet syns i militära övningar och i utbyggnad av övervakning. Samtidigt finns ett etablerat samarbete i Arktiska rådet, som har visat sig motståndskraftigt men inte immun mot konjunkturer. Juridiken är en annan dimension. Svalbardtraktaten och Ilulissatdeklarationen reglerar delvis vad stater får göra, men de är skrivna i en annan tid och under andra förutsättningar. Arktiska rådet är det viktigaste forumet, men det har begränsad makt eftersom USA och Ryssland båda sitter där, och de är inte alltid beredda att samarbeta. Ursprungsbefolkningarna är representerade som paraplyorganisationer, vilket är en viktig men inte tillräcklig form av delaktighet. Rättigheter och geopolitik är ofta svåra att förena.",
      "Energisäkerhet handlar inte bara om tillgång, utan om pålitlighet. Självförsörjning är en del av svaret, men ingen nation är helt självförsörjande i en global ekonomi. Beredskap kräver lager, diversifiering och långsiktiga avtal. Min poäng är att sårbarhet inte försvinner genom att man slutar prata om den. Tvärtom: en ärlig analys av beroenden är grunden för en trovärdig politik.",
      "Jag lyssnade på en forskare som sa att Arktis ofta beskrivs som 'en arena' när det i själva verket är hem för fyra miljoner människor. Ursprungsbefolkningar har rättigheter och kunskap som sällan syns i säkerhetsdebatten. Det är en viktig korrigering. Geopolitik utan människor blir kartor utan liv. Att utgöra en del av lösningen innebär att lyssna på dem som bor där, inte bara på dem som analyserar därifrån. Sverige är också en arktisk stat, även om det lätt glöms bort. Kiruna och den norra landsdelen har gruvor, rymdverksamhet och en växande försvarsnärvaro. En klimatomställning som kräver mineraler ökar trycket på regionen, samtidigt som renskötseln behöver mark. Det är en klassisk målkonflikt: grön teknologi bygger på råvaror som bryts någonstans. Om man vill att omställningen ska vara rättvis, måste den också vara rättvis för dem som bor vid gruvorna. Det är lätt att glömma bort i den globala debatten.",
      "Vad kan jag som enskild göra? Inte mycket när det gäller stormakterna, men jag kan följa frågan seriöst, undvika förenklingar och stötta organisationer som arbetar med miljö och urfolk. Sammantaget är Arktis ett testfall för om världen kan hantera gemensamma resurser utan att förstöra dem. Svaret är ännu inte givet, och det är just därför engagemanget behövs. Isen smälter oavsett, men politiken är fortfarande en mänsklig handling."
    ],
    "wordCount": 462,
    "glossary": [
      {
        "word": "sårbarhet",
        "translation": "vulnerabilidade"
      },
      {
        "word": "utgöra",
        "translation": "constituir"
      },
      {
        "word": "råvara",
        "translation": "matéria-prima"
      },
      {
        "word": "infrastruktur",
        "translation": "infraestrutura"
      },
      {
        "word": "geopolitisk",
        "translation": "geopolítico"
      },
      {
        "word": "självförsörjning",
        "translation": "autossuficiência"
      },
      {
        "word": "beredskap",
        "translation": "prontidão"
      },
      {
        "word": "ursprungsbefolkning",
        "translation": "povos originários"
      }
    ],
    "targetWords": [
      "Råvaror",
      "sårbara",
      "utgör",
      "Infrastruktur",
      "Geopolitisk",
      "Energisäkerhet",
      "Självförsörjning",
      "Beredskap"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad öppnas när isen smälter?",
        "options": [
          "Nya vattenvägar och resurser",
          "Fler skogar",
          "Ny stadsbebyggelse",
          "Ingenting"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att nya vattenvägar öppnas och nya resurser blir tillgängliga."
      },
      {
        "kind": "inference",
        "prompt": "Varför är beskrivningen 'en arena' problematisk enligt forskaren?",
        "options": [
          "Arktis är hem för miljoner människor, inte bara en spelplan",
          "Regionen är obebodd",
          "Ingen forskar om Arktis",
          "Det är fel klimat"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att det är hem för fyra miljoner människor, inklusive ursprungsbefolkningar."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'självförsörjning' i texten?",
        "options": [
          "Att klara sig utan externa leveranser",
          "Att exportera allt",
          "Att sluta handla",
          "Att betala skatt"
        ],
        "correctIndex": 0,
        "explanation": "Texten diskuterar tillgång och pålitlighet i energisammanhang."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att analysera Arktis roll i energi- och säkerhetspolitik",
          "Att sälja resor till Arktis",
          "Att kritisera forskare",
          "Att beskriva en fiskart"
        ],
        "correctIndex": 0,
        "explanation": "Texten väger klimat, resurser, säkerhet och människor."
      }
    ]
  },
  "sv-v5-c1-4": {
    "title": "Vetenskaplig metod, kausalitet och felkällor",
    "titlePt": "Vetenskaplig metod, kausalitet och felkällor",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "En rubrik sa: 'Kaffe gör att folk lever längre.' Under den fanns en studie som visade att kaffedrickare hade lägre dödlighet. Men korrelation är inte orsakssamband. Kanske dricker friska människor mer kaffe, eller kanske kaffedrickare rör sig mer. Urvalet kan också vara snedvridet: studien byggde på frivilliga som redan var intresserade av hälsa. Det är en klassisk felkälla.",
      "För att belägga kausalitet behöver man mer än en observation. En kontrollgrupp, randomisering eller naturliga experiment hjälper. Validitet handlar om ifall man mäter det man tror: kaffekonsumtion kan mätas fel, och dödlighet kan påverkas av hundra andra faktorer. En longitudinell studie följer samma personer över tid och kan därför lättare utesluta alternativa förklaringar, men den är dyr och långsam. Effektstorlek är också viktig. En statistiskt signifikant skillnad kan vara försumbar i praktiken: om ett program ökar en testpoäng med en halv poäng, kan det vara meningslöst även om p-värdet är litet. Konfidensintervall säger mer än p-värden, eftersom de visar osäkerheten. Jag lärde mig att alltid fråga: hur stor är effekten, och för vem? Ett resultat kan gälla unga män i städer men inte äldre kvinnor på landsbygden. Generalisering är ingen självklarhet.",
      "Jag läste en annan studie om sömn. Den fann ett samband mellan skärmtid och sömnproblem. Men riktningen är oklar: sover man sämre för att man scrollar, eller scrollar man för att man inte kan sova? Forskarna var noggranna och skrev att sambandet inte fastställer orsak. Det är hedervärt. Populärvetenskapen tar ofta bort den nyansen, och då blir kunskapen felaktig.",
      "En annan felkälla är selektiv rapportering: resultat som inte passar publiceras inte. Det kan få en effekt att se starkare ut än den är. Forskarsamhället försöker motverka det med förregistrering och öppen data. Det är inte perfekt, men det är bättre än ingenting. Vetenskap är en metod, inte en samling sanningar, och dess styrka ligger i att den kan rätta sig själv. Replikeringskrisen i psykologin är ett lärorikt exempel. Flera kända resultat visade sig vara svagare än rapporterat, eller försvann helt. Det betyder inte att psykologin är ovetenskaplig, utan att incitamenten belönade sensationella fynd. Nu finns fler förregistreringar och fler öppna data, och det har redan förbättrat kvaliteten. Jag tycker att det är ett tecken på styrka att ett fält kan granska sig självt. Vetenskap utan självkritik är bara tro med siffror. Självkritiken är det som gör den annorlunda.",
      "Hur ska man då läsa nyheter om studier? Jag brukar leta efter fyra saker: är urvalet beskrivet, finns en kontrollgrupp, är effekten stor och har studien upprepats? Om svaret är nej på flera av dem, håller jag mig skeptisk. Det betyder inte att all forskning är osäker, utan att viss forskning är starkare än annan. Skillnaden är viktig, särskilt när någon vill sälja en livsstil på ett samband."
    ],
    "wordCount": 455,
    "glossary": [
      {
        "word": "orsakssamband",
        "translation": "relação causal"
      },
      {
        "word": "korrelation",
        "translation": "correlação"
      },
      {
        "word": "urval",
        "translation": "amostra"
      },
      {
        "word": "felkälla",
        "translation": "fonte de erro"
      },
      {
        "word": "validitet",
        "translation": "validade"
      },
      {
        "word": "kontrollgrupp",
        "translation": "grupo de controle"
      },
      {
        "word": "longitudinell",
        "translation": "longitudinal"
      },
      {
        "word": "snedvriden",
        "translation": "enviesada"
      }
    ],
    "targetWords": [
      "korrelation",
      "orsakssamband",
      "Urvalet",
      "felkälla",
      "Validitet",
      "kontrollgrupp",
      "longitudinell",
      "snedvridet"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad är problemet med rubriken 'Kaffe gör att folk lever längre'?",
        "options": [
          "Den drar en kausal slutsats från en korrelation",
          "Kaffe är farligt",
          "Studien saknades",
          "Ingen dricker kaffe"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att korrelation inte är orsakssamband."
      },
      {
        "kind": "inference",
        "prompt": "Varför är riktningen oklar i sömnstudien?",
        "options": [
          "Man vet inte om skärmtid orsakar sömnproblem eller tvärtom",
          "Sömn är omätbart",
          "Alla sover lika mycket",
          "Forskarna ljög"
        ],
        "correctIndex": 0,
        "explanation": "Texten ställer just den frågan: sover man sämre för att man scrollar, eller scrollar man för att man inte kan sova?"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'validitet' i texten?",
        "options": [
          "Att man mäter det man avser att mäta",
          "Att studien är lång",
          "Att resultatet är populärt",
          "Att urvalet är stort"
        ],
        "correctIndex": 0,
        "explanation": "Texten förklarar validitet som frågan om man mäter det man tror."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att lära läsaren kritiskt granska studier och nyheter",
          "Att avråda från kaffe",
          "Att kritisera alla forskare",
          "Att förklara sömnhygien"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om metod, felkällor och källkritik."
      }
    ]
  },
  "sv-v5-c1-5": {
    "title": "Tillitssamhället och social sammanhållning",
    "titlePt": "Tillitssamhället och social sammanhållning",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Svenska samhällen beskrivs ofta som högttillitsamhällen. Mellanmänsklig tillit betyder att man i allmänhet litar på främlingar, inte bara på släkt och vänner. Det har praktiska effekter: affärer går snabbare, institutioner fungerar bättre och människor samarbetar lättare. Men tillit är inte en nationalkaraktär; den byggs och förstörs av erfarenheter, av rättvisa och av hur makt utövas.",
      "Samhällskontraktet är den underförstådda överenskommelsen mellan medborgare och institutioner: vi betalar skatt och följer lagar, och staten erbjuder trygghet och rättssäkerhet i gengäld. När den upplevs som orättvis minskar legitimitet. Segregation och utanförskap urholkar kontraktet, eftersom människor som inte känner sig delaktiga har mindre anledning att lita på systemet. Det är inte bara en moralisk fråga, utan en praktisk. Forskningen om socialt kapital har visat att föreningar, idrott och lokala mötesplatser spelar stor roll. När människor arbetar tillsammans kring något konkret, byggs förtroende lättare än genom kampanjer. Robert Putnam beskrev hur föreningslivet i USA minskade och hur det hängde ihop med minskat engagemang. Sverige har fortfarande ett starkt föreningsliv, men också en växande ensamhet. Det är en paradox: formell tillit kan vara hög medan den informella gemenskapen försvagas. Att mäta bara en siffra kan alltså dölja mycket.",
      "I ett utanförskapsområde där jag undervisade fanns en stark intern tillit men låg tillit till myndigheter. Människor hjälpte varandra, men polisen betraktades med misstro. Det är en viktig nyans: tillit är inte en enda skala. Likvärdiga livsvillkor är en förutsättning för att tilliten ska omfatta hela samhället, inte bara den egna gruppen. Segregation minskar kontakt, och kontakt minskar fördomar.",
      "En del menar att mångfald automatiskt minskar tillit. Forskningen är mer nyanserad: korta möten kan öka osäkerhet, men långsiktiga institutioner och gemensamma aktiviteter kan bygga förtroende. Det avgörande är inte kulturell likhet, utan upplevelsen av rättvisa och delaktighet. Jag tror därför mer på policy än på påståenden om 'folkets natur'. Det är svårare, men det är också hoppfullt. Internationella mätningar visar att de nordiska länderna ligger högt, men de säger inte allt om vardagen. En invandrad person kan uppleva lägre tillit än en infödd, trots att institutionerna är desamma. Förklaringen ligger ofta i bemötande och erfarenheter: språk, byråkrati, diskriminering. Om man vill förstå tillit, måste man alltså lyssna på dem som har lite av den. Det är där gapet syns tydligast. Politik som bara mäter medelvärdet riskerar att missa dem som behöver mest. En sådan blind fläck kan kosta dyrt i längden.",
      "Vad betyder det för mig? Jag försöker delta där jag bor: i skolan, i föreningen, i grannskapet. Små handlingar bygger den tillit som politiken sedan kan använda. Ett tillitssamhälle är inte ett samhälle utan konflikter, utan ett samhälle som löser dem utan att förstöra grunden. Det är ett arbete varje dag, inte ett tillstånd man en gång uppnår."
    ],
    "wordCount": 451,
    "glossary": [
      {
        "word": "sammanhållning",
        "translation": "coesão"
      },
      {
        "word": "utanförskap",
        "translation": "exclusão social"
      },
      {
        "word": "likvärdig",
        "translation": "equivalente/equitativo"
      },
      {
        "word": "mellanmänsklig tillit",
        "translation": "confiança interpessoal"
      },
      {
        "word": "segregation",
        "translation": "segregação"
      },
      {
        "word": "samhällskontrakt",
        "translation": "contrato social"
      },
      {
        "word": "legitimitet",
        "translation": "legitimidade"
      },
      {
        "word": "delaktighet",
        "translation": "participação"
      }
    ],
    "targetWords": [
      "tillit",
      "Mellanmänsklig tillit",
      "Samhällskontraktet",
      "Segregation",
      "utanförskap",
      "Likvärdiga",
      "Delaktighet",
      "legitimitet"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad menas med mellanmänsklig tillit?",
        "options": [
          "Att man i allmänhet litar på främlingar",
          "Att man bara litar på släkt",
          "Att man inte litar på någon",
          "Att staten litar på medborgarna"
        ],
        "correctIndex": 0,
        "explanation": "Texten definierar det som tillit till främlingar, inte bara släkt och vänner."
      },
      {
        "kind": "inference",
        "prompt": "Varför är tillit inte en enda skala?",
        "options": [
          "Människor kan lita på varandra men misstro myndigheter",
          "Tillit kan inte mätas",
          "Alla litar på alla",
          "Tillit är medfödd"
        ],
        "correctIndex": 0,
        "explanation": "Texten beskriver ett område med stark intern tillit men låg tillit till myndigheter."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'urholkar kontraktet' i texten?",
        "options": [
          "Gradvis försvagar det",
          "Bygger det starkare",
          "Skriver om det",
          "Tar bort lagen"
        ],
        "correctIndex": 0,
        "explanation": "Segregation och utanförskap försvagar samhällskontraktet."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att diskutera tillit, sammanhållning och politikens roll",
          "Att mäta tillit statistiskt",
          "Att kritisera ett område",
          "Att beskriva svensk historia"
        ],
        "correctIndex": 0,
        "explanation": "Texten analyserar tillitens grunder och förnyelse."
      }
    ]
  },
  "sv-v5-c1-6": {
    "title": "Avtalsrätt och juridisk precision",
    "titlePt": "Avtalsrätt och juridisk precision",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Ett avtal är bindande när parterna har kommit överens, men vad överenskommelsen egentligen innebär är ofta en tolkningsfråga. En tvist kan uppstå kring ett enda ord: 'skälig tid' kan betyda en vecka i ett sammanhang och tre månader i ett annat. Därför är juridisk precision inte en estetisk fråga, utan en ekonomisk. Otydliga formuleringar kostar pengar i form av förhandlingar, förseningar och i värsta fall domstolsprocesser. Den som skriver avtal bör tänka som en framtida motpart: hur kan den här meningen missförstås?",
      "Avtalet träder i kraft vid en viss tidpunkt, och den tidpunkten kan vara avgörande. Om en part är beroende av en leverans innan avtalet gäller, måste det sägas uttryckligen. Ansvarsbegränsningar är en annan känslig punkt: de kan skydda en part från stora skadestånd, men de kan också vara oskäliga enligt lag. En vanlig formulering är att ansvaret begränsas till det belopp som faktiskt betalats, vilket kan vara rimligt för en tjänst men orimligt vid grov vårdslöshet. Domstolar gör ofta en helhetsbedömning.",
      "Hävning av avtalet är en stark åtgärd och kräver ofta ett väsentligt avtalsbrott. Det är skillnad mellan att begära rättelse, att kräva skadestånd och att häva. Rättelse innebär att motparten får chansen att åtgärda felet; skadestånd kompenserar ekonomisk förlust; hävning innebär att avtalet upphör. Ordningen spelar roll, och många avtal innehåller klausuler om vilka steg som måste följas först. Att hoppa över ett steg kan försvaga ens ställning betydligt, även om man har rätt i sak. Domstolarna väger också in parternas styrkeförhållande. Ett stort företag som dikterar villkoren åt en liten leverantör kan få svårare att hävda en hård klausul, särskilt om den aldrig förhandlades. Det betyder inte att avtalet är värdelöst, men att skrivningen granskas i sitt sammanhang. En klausul som kopierats från en mall och aldrig anpassats är därför en risk, inte en trygghet. Att förhandla om villkoren är också ett sätt att visa att man läst dem.",
      "Jag läste ett avtal som använde ordet 'omgående' utan definition. För en part betydde det 'samma dag', för den andra 'inom rimlig tid'. Vid en tvist blev det avgörande att mejlkonversationen visade vad man faktiskt hade menat. Det är en viktig lärdom: avtalet är inte bara dokumentet, utan också kommunikationen runt det. Därför sparas mejl, protokoll och anteckningar. Den som skriver 'vi enades om X' skapar bevis som kan vara mer värt än en elegant klausul ingen förstår.",
      "Min slutsats är att avtalsrätt handlar mindre om paragrafer än om tydlighet. Ett kort avtal som alla förstår kan vara bättre än ett långt som bara juristerna begriper. Samtidigt behövs fackkunskap för att undvika fällor som man inte ens visste fanns. Balansen är att skriva enkelt där det går och precist där det måste. En bra avtalsförfattare är en slags översättare mellan affärens verklighet och juridikens språk, och den rollen förtjänar mer respekt än den ofta får."
    ],
    "wordCount": 468,
    "glossary": [
      {
        "word": "tvist",
        "translation": "litígio"
      },
      {
        "word": "träda i kraft",
        "translation": "entrar em vigor"
      },
      {
        "word": "skälig tid",
        "translation": "prazo razoável"
      },
      {
        "word": "skadestånd",
        "translation": "indenização"
      },
      {
        "word": "ansvarsbegränsning",
        "translation": "limitação de responsabilidade"
      },
      {
        "word": "bindande",
        "translation": "vinculante"
      },
      {
        "word": "hävning",
        "translation": "rescisão"
      },
      {
        "word": "rättelse",
        "translation": "correção"
      }
    ],
    "targetWords": [
      "bindande",
      "tvist",
      "skälig tid",
      "träder i kraft",
      "Ansvarsbegränsningar",
      "skadestånd",
      "Hävning",
      "rättelse"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad krävs ofta för hävning enligt texten?",
        "options": [
          "Ett väsentligt avtalsbrott",
          "Ett muntligt löfte",
          "Att båda parter är eniga",
          "Att avtalet är kort"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att hävning är en stark åtgärd som ofta kräver ett väsentligt avtalsbrott."
      },
      {
        "kind": "inference",
        "prompt": "Varför kan otydliga formuleringar kosta pengar?",
        "options": [
          "De leder till förhandlingar, förseningar eller domstolsprocesser",
          "Jurister tar betalt per ord",
          "De gör avtalet längre",
          "De måste översättas"
        ],
        "correctIndex": 0,
        "explanation": "Texten räknar upp kostnaderna som uppstår vid otydlighet."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'rättelse' i texten?",
        "options": [
          "Att motparten får chansen att åtgärda felet",
          "Att avtalet upphör",
          "Att man får pengar",
          "Att man överklagar"
        ],
        "correctIndex": 0,
        "explanation": "Texten förklarar att rättelse innebär att motparten får chansen att åtgärda felet."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att förklara avtalsrättens precision och praktiska fällor",
          "Att lära ut hur man undviker alla tvister",
          "Att kritisera domstolar",
          "Att sälja ett avtalsformulär"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om tolkning, ansvar och tydlighet i avtal."
      }
    ]
  },
  "sv-v5-c1-7": {
    "title": "Nordisk historia och kulturarv",
    "titlePt": "Nordisk historia och kulturarv",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Kulturarv är inte bara gamla byggnader och museiföremål. Det är också språk, sånger, hantverk och de berättelser som människor använder för att förstå sig själva. I Norden har arvet ofta formen av bruk och traditioner: midsommar, fika, skogsbruk, kustfiske. Under 1800-talet och 1900-talet skedde en snabb industrialisering som förändrade dessa traditioner, och ibland förstörde dem. Att bevara arv är därför inte att frysa tiden, utan att välja vad som ska föras vidare, och varför.",
      "Kalmarunionen är ett exempel på ett nordiskt arv som fortfarande diskuteras. Unionen mellan Danmark, Norge och Sverige varade från slutet av 1300-talet till början av 1500-talet, med varierande grad av stabilitet. För vissa symboliserar den en förlorad gemenskap; för andra en historia av konflikt. Det är typiskt för historiska förbindelser: de kan användas för att bygga samarbete eller för att markera skillnad. Ett århundrade av tolkning har gett begreppet flera lager.",
      "Folkhemmet är ett annat begrepp med dubbel klang. Det beskrev ett samhälle där välfärd och jämlikhet skulle byggas tillsammans, och det förknippas med starka institutioner och en politisk kompromiss. Men det hade också en normativ sida: en föreställning om hur en 'riktig' svensk familj såg ut, vilken uteslöt många. Att erkänna båda sidorna är att ta arvet på allvar. Idealet och uteslutningen är inte motsatser; de är delar av samma historia. Under 1930-talet blev folkhemmet ett politiskt projekt med bostadsbyggande, sociala reformer och en stark stat. Det gav trygghet åt många, men det byggde också på en föreställning om befolkningens enhetlighet som inte stämde med verkligheten. Invandrare, romer och andra minoriteter stod utanför idealet. Kritiken kom senare, men den kom. I dag används ordet ibland positivt, ibland ironiskt. Båda tolkningarna är en del av arvet, och ingen av dem äger det ensam.",
      "Jag besökte ett lokalt museum där en utställning handlade om just detta. Föremålen var enkla: en sked, ett brev, en arbetsdräkt. Ändå berättade de om klasse, kön och migration. Museet hade valt att inkludera röster som tidigare saknats, och det gjorde utställningen starkare. Jag tänkte att kulturarv bäst fungerar som en förbindelselänk mellan generationer, inte som en mur mot det nya. En länk kan bära tyngd, men bara om den är fäst i båda ändar.",
      "Hur ska då arvet förvaltas? Jag menar att man bör vara generös i urvalet och noggrann i dokumentationen. Att digitalisera är bra, men inte tillräckligt; levande praktik behöver människor som utövar den. Språk är ett tydligt exempel: ett minoritetsspråk bevaras inte genom att skrivas in i en databas, utan genom att talas av barn. Det är en obekväm slutsats, eftersom den kräver resurser och långsiktighet. Kulturarv är ett arbete, inte ett tillstånd. Och det arbete som görs i dag är det som kommande generationer kommer att kalla sin historia."
    ],
    "wordCount": 451,
    "glossary": [
      {
        "word": "kulturarv",
        "translation": "patrimônio cultural"
      },
      {
        "word": "århundrade",
        "translation": "século"
      },
      {
        "word": "förbindelselänk",
        "translation": "elo de ligação"
      },
      {
        "word": "folkhemmet",
        "translation": "o \"lar do povo\" (modelo sueco)"
      },
      {
        "word": "Kalmarunionen",
        "translation": "União de Kalmar"
      },
      {
        "word": "industrialisering",
        "translation": "industrialização"
      },
      {
        "word": "förvalta",
        "translation": "administrar/cuidar de"
      },
      {
        "word": "uteslutning",
        "translation": "exclusão"
      }
    ],
    "targetWords": [
      "Kulturarv",
      "industrialisering",
      "Kalmarunionen",
      "förbindelser",
      "Folkhemmet",
      "århundrade",
      "förbindelselänk",
      "uteslöt"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad var Kalmarunionen?",
        "options": [
          "En union mellan Danmark, Norge och Sverige",
          "En handelsförening",
          "Ett krig mot Ryssland",
          "Ett museum"
        ],
        "correctIndex": 0,
        "explanation": "Texten beskriver unionen mellan de nordiska länderna från 1300-talets slut till 1500-talets början."
      },
      {
        "kind": "inference",
        "prompt": "Varför har folkhemmet dubbel klang?",
        "options": [
          "Det stod för välfärd men också för en norm som uteslöt många",
          "Det var bara en byggnad",
          "Det uppfanns av museer",
          "Alla var överens om det"
        ],
        "correctIndex": 0,
        "explanation": "Texten nämner både jämlikhetsidealet och den normativa uteslutningen."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'förvalta' arvet?",
        "options": [
          "Att vårda och föra vidare det",
          "Att sälja det",
          "Att glömma det",
          "Att förbjuda det"
        ],
        "correctIndex": 0,
        "explanation": "Texten diskuterar hur arvet ska bevaras och praktiseras."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att diskutera kulturarv, dess tolkningar och förvaltning",
          "Att sammanfatta nordisk historia i kronologisk ordning",
          "Att recensera ett museum",
          "Att argumentera för Kalmarunionens återupprättande"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om arvets betydelser och praktiska bevarande."
      }
    ]
  },
  "sv-v5-c1-8": {
    "title": "Tvåspråkighet, integration och språklig identitet",
    "titlePt": "Tvåspråkighet, integration och språklig identitet",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Flerspråkighet är en vardag för en stor del av världens befolkning, men beskrivs ofta som ett undantag. I Sverige talar många barn ett annat modersmål hemma och svenska i skolan. Det är ingen brist, utan en resurs, även om skolsystemet historiskt har behandlat det annorlunda. Modersmålsundervisning har funnits i olika former, ibland välvillig, ibland marginaliserad. Forskningen är förhållandevis tydlig: en stabil förstaspråksutveckling gynnar andraspråket, inte tvärtom. Att förbjuda ett språk brukar inte stärka ett annat.",
      "Begreppet integration är laddat. Det antyder att någon ska 'bli en del' av en helhet som redan existerar, medan delaktighet betonar att helheten också förändras. Tillhörighet skapas inte bara genom att lära sig språket, utan genom arbete, bostad, föreningsliv och bemötande. Brytning är ett uttal, inte ett mått på kompetens, men studier visar att arbetsgivare ibland bedömer brytning negativt. Det är en diskriminering som görs i tysthet, och den drabbar fler än man tror.",
      "Kodväxling, att växla mellan språk i samma samtal, är vanligt och funktionellt. Man väljer det språk som passar situationen, precis som man väljer formellt eller informellt register. Det är inte tecken på förvirring, utan på flexibilitet. Samtidigt kan barn känna skam över sitt modersmål om omgivningen värderar det lågt. Den skammen är social, inte språklig, och den kan ta lång tid att läka. Jag har hört vuxna berätta att de slutade tala sitt språk som unga, och att de senare sörjde det. Forskningen visar också att kodväxling följer regler; man byter inte var som helst, utan vid gränser som båda talarna förstår. Det är alltså en kompetens, inte ett slarv. Skolan har börjat uppmärksamma detta, även om utvecklingen går långsamt. Lärare som värderar elevernas språkliga erfarenheter ser oftare att eleverna vågar delta. Lärare som korrigerar varje avvikelse ser oftare tystnad. Skillnaden är stor, och den handlar mer om attityd än om metod. Det är en enkel insikt som kan förändra mycket.",
      "Min vän Amina växte upp tvåspråkigt i Malmö. Hon säger att svenskan var hennes 'skolspråk' och somaliskan hennes 'hjärtspråk', men att gränsen blev suddigare med åren. I dag skriver hon poesi på båda och översätter mellan dem. Hon menar att hon inte har två identiteter, utan en som ryms på två språk. Det är en viktig nyans: flerspråkighet är inte att vara två personer, utan att ha fler verktyg. Samhällets syn på dessa verktyg avgör om de blir en styrka eller en belastning.",
      "Vad kan man göra konkret? Skolor kan värdera modersmål högre, arbetsgivare kan granska sina urvalsprocesser, och alla kan vi vara nyfikna i stället för korrigerande. Språk är inte bara kommunikation, utan tillhörighet. Att säga till någon att hen talar 'fel' svenska kan vara sant i en snäv grammatisk mening men falskt i ett mänskligt perspektiv. Jag föredrar att tänka på språk som en trädgård: fler växter gör den inte mindre svensk, bara rikare. Det perspektivet gagnar både individen och samhället."
    ],
    "wordCount": 473,
    "glossary": [
      {
        "word": "delaktighet",
        "translation": "participação/inclusão"
      },
      {
        "word": "brytning",
        "translation": "sotaque"
      },
      {
        "word": "flerspråkighet",
        "translation": "multilinguismo"
      },
      {
        "word": "modersmål",
        "translation": "língua materna"
      },
      {
        "word": "tillhörighet",
        "translation": "pertencimento"
      },
      {
        "word": "kodväxling",
        "translation": "alternância de código"
      },
      {
        "word": "andraspråk",
        "translation": "segunda língua"
      },
      {
        "word": "marginaliserad",
        "translation": "marginalizada"
      }
    ],
    "targetWords": [
      "Flerspråkighet",
      "Modersmålsundervisning",
      "Delaktighet",
      "Tillhörighet",
      "Brytning",
      "Kodväxling",
      "modersmål",
      "andraspråket"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad visar forskningen om förstaspråk och andraspråk enligt texten?",
        "options": [
          "En stabil förstaspråksutveckling gynnar andraspråket",
          "Man måste välja ett språk",
          "Andraspråket måste komma först",
          "Modersmål hämmar inlärning"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att forskningen är förhållandevis tydlig på den punkten."
      },
      {
        "kind": "inference",
        "prompt": "Varför är begreppet 'integration' laddat enligt texten?",
        "options": [
          "Det antyder att bara den nya ska förändras, inte helheten",
          "Det är ett juridiskt begrepp",
          "Det betyder samma sak som delaktighet",
          "Det används bara om språk"
        ],
        "correctIndex": 0,
        "explanation": "Texten jämför integration med delaktighet och påpekar att helheten också förändras."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad kallas det när man växlar mellan språk i samma samtal?",
        "options": [
          "Kodväxling",
          "Brytning",
          "Modersmål",
          "Integration"
        ],
        "correctIndex": 0,
        "explanation": "Texten definierar kodväxling just så."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att diskutera flerspråkighet, identitet och samhällets syn",
          "Att lära ut somaliska",
          "Att kritisera skolan utan nyans",
          "Att argumentera för ett enda språk"
        ],
        "correctIndex": 0,
        "explanation": "Texten väger forskning, erfarenheter och praktiska förslag."
      }
    ]
  },
  "sv-v5-c1-9": {
    "title": "Moderatorns roll och fördjupande följdfrågor",
    "titlePt": "Moderatorns roll och fördjupande följdfrågor",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "En moderator har en märklig dubbelroll: att leda samtalet utan att dominera det. Under ett panelsamtal om bostadsmarknaden fick jag se hur en skicklig moderator arbetade. Hon började med att klargöra formatet och varför frågan är viktig, och gav sedan ordet till en deltagare i taget. När en ståndpunkt framfördes, upprepade hon den i kortform innan hon gick vidare. Det lät enkelt, men det krävde att hon lyssnade aktivt hela tiden, utan att själv vilja synas.",
      "Den fördjupande följdfrågan är moderatorns viktigaste verktyg. I stället för att byta ämne kan hon fråga: 'Vad bygger du det på?' eller 'Vad skulle få dig att ändra uppfattning?' Sådana frågor öppnar en ståndpunkt och visar dess beröringspunkter med andra. En del moderatorer försöker spetsa till debatten genom att provocera, men det leder ofta till att deltagarna försvarar sig i stället för att tänka. En bra följdfråga är nyfiken, inte fientlig. Den skiljer på vad personen menar och vad hon sagt.",
      "En annan uppgift är att sammanfatta utan att förvanska. Jag har hört moderatorer göra om en deltagares inlägg till en karikatyr, kanske av misstag, kanske av bekvämlighet. Det skadar förtroendet. En korrekt sammanfattning kan i stället vara en tjänst: 'Om jag förstår dig rätt menar du X, men du är tveksam till Y?' Då får talaren chansen att nyansera, och publiken hänger med. Sammanfattning är inte en sammanställning av vad moderatorn tycker, utan en spegling av vad som sagts. En annan infallsvinkel är tystnaden. En moderator behöver inte fylla varje paus; ibland är pausen det som får en deltagare att säga något viktigt. Jag har sett moderatorer som pratar mer än panelen, och då blir samtalet deras monolog med gäster. Det är en varning. Att hålla tyst är en aktiv handling, inte en passiv. Det kräver att man litar på att samtalet bär, och att man har förberett sig så väl att man kan släppa manuset.",
      "Jag fick själv prova rollen i ett studerandeforum. Det gick sisådär. Jag blev för engagerad i en fråga och glömde bort tiden, så en deltagare fick mindre utrymme än de andra. Efteråt påpekade en klasskamrat det, och hon hade rätt. Jag bad om ursäkt till den drabbade och lärde mig två saker: håll tiden noggrant, och fördela ordet medvetet. Det är lätt att tro att alla får lika mycket plats, men i praktiken tar den som är snabbast och säkrast för sig mest. En moderator måste motverka den snedvridningen.",
      "Nästa gång vill jag använda en enkel rutin: skriv ner tre nyckelfrågor i förväg, men var beredd att släppa dem. Lyssna efter motsättningar och pausa där. Ställ en följdfråga till den som pratar minst, inte bara till den som pratar mest. Och avsluta med att sammanfatta de punkter där deltagarna faktiskt närmade sig varandra, inte bara dem som skilde sig. Sammantaget tror jag att en moderator lyckas när deltagarna efteråt känner att de blev förstådda. Det är ett bättre mått än antalet applåder."
    ],
    "wordCount": 485,
    "glossary": [
      {
        "word": "moderator",
        "translation": "mediador/moderador"
      },
      {
        "word": "ståndpunkt",
        "translation": "posição/ponto de vista"
      },
      {
        "word": "beröringspunkt",
        "translation": "ponto de contato"
      },
      {
        "word": "spetsa till",
        "translation": "aguçar/tornar mais incisivo"
      },
      {
        "word": "följdfråga",
        "translation": "pergunta de acompanhamento"
      },
      {
        "word": "infallsvinkel",
        "translation": "ângulo/perspectiva"
      },
      {
        "word": "förvanska",
        "translation": "distorcer"
      },
      {
        "word": "spegling",
        "translation": "espelhamento"
      }
    ],
    "targetWords": [
      "moderator",
      "ståndpunkt",
      "beröringspunkter",
      "spetsa till",
      "följdfråga",
      "Sammanfattning",
      "inlägg",
      "infallsvinkel"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad gör moderatorn innan hon går vidare enligt texten?",
        "options": [
          "Upprepar ståndpunkten i kortform",
          "Byter ämne direkt",
          "Kritiserar deltagaren",
          "Ställer en provokativ fråga"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att hon upprepade ståndpunkten i kortform innan hon gick vidare."
      },
      {
        "kind": "inference",
        "prompt": "Varför är en nyfiken följdfråga bättre än en provocerande?",
        "options": [
          "Deltagaren tänker i stället för att försvara sig",
          "Den är lättare att ställa",
          "Den tar mindre tid",
          "Publiken gillar humor"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att provocerande frågor leder till försvar i stället för tänkande."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'spetsa till' i texten?",
        "options": [
          "Att göra en fråga eller debatt skarpare",
          "Att göra den mjukare",
          "Att avsluta samtalet",
          "Att sammanfatta"
        ],
        "correctIndex": 0,
        "explanation": "Texten använder det om att provocera för att skärpa debatten."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att beskriva moderatorns roll och lära av egna misstag",
          "Att recensera en paneldebatt",
          "Att lära ut hur man blir känd",
          "Att kritisera en klasskamrat"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om moderering, följdfrågor och förbättring."
      }
    ]
  },
  "sv-v5-c1-10": {
    "title": "Stilistik, precision och personlig röst på C1",
    "titlePt": "Stilistik, precision och personlig röst på C1",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "På C1-nivå handlar skrivande mindre om grammatik och mer om val. Man kan välja en koncis mening eller en utvecklande, en formell eller en personlig ton, ett konkret exempel eller en abstrakt princip. Stilkänsla är förmågan att veta vad som passar situationen. Det är inte samma sak som att skriva 'fint', och det är absolut inte samma sak som att skriva krångligt. En text kan vara formell utan att vara stel, och personlig utan att vara privat. Balansen är det som gör en röst igenkännbar.",
      "Meningsbyggnad är en del av detta. Korta meningar ger fart och tydlighet; långa meningar kan rymma nyanser och samband, men riskerar att tappa läsaren. Att variera rytmen är en konst, ungefär som i musik. Jag brukar läsa mina texter högt för att höra var de snubblar. Det är pinsamt, men effektivt. Ofta är problemet inte grammatiken, utan att en mening försöker säga två saker samtidigt. Delar man den, blir båda tydligare.",
      "Ordförrådets bredd ger träffsäkerhet. Det finns skillnad mellan 'säga', 'påstå', 'hävd' och 'anta', och mellan 'viktigt', 'avgörande' och 'oumbärligt'. Rätt ord kan bära en hel mening; fel ord kan göra den suddig. Samtidigt är ett stort ordförråd inte ett mål i sig. En prydlig text full av ovanliga ord kan vara svårare att förstå än en enkel. Det bästa ordet är ofta det som läsaren inte ens lägger märke till, därför att det passar så väl. Register är en del av ordförrådet, men inte bara en fråga om ord. 'Förbättra' och 'bättra på' betyder ungefär samma sak, men den ena passar i en rapport och den andra i ett samtal. Att välja rätt handlar om att veta vem som läser och varför. Jag har en kollega som skriver varje mejl som en akademisk artikel; det är imponerande men tröttsamt. En annan skriver allt som en chatt, även när det gäller ett formellt beslut. Båda har samma problem: de växlar inte register. Det är en vana man kan träna upp.",
      "Att finslipa en text är också att stryka. Jag brukar skriva en överflödig version först och sedan skära bort ungefär en tredjedel. Adverb, upprepningar, förklarande bisatser som inte tillför något. En bra redaktör frågar vid varje mening: vad händer här? Om svaret är 'ingenting' ska meningen bort. Men man ska akta sig för att skära bort det som bär känsla. En till synes överflödig detalj kan vara det som gör texten levande. Skillnaden mellan precision och torrhet är just den.",
      "Till slut: personlig röst är inte att skriva om sig själv hela tiden. Det är att ha en tydlig hållning, ett sätt att se, som genomsyrar texten även när ämnet är tekniskt. Jag märker det på författare jag beundrar: de kan skriva om skattesystemet och ändå höras som sig själva. Att utveckla en sådan röst tar år, men det går att träna. Läs mycket, skriv mycket, stryk mycket. Och våga vara tydlig. Otydlighet är ofta ett sätt att gömma sig, medan klarhet är en form av mod."
    ],
    "wordCount": 492,
    "glossary": [
      {
        "word": "stilkänsla",
        "translation": "sensibilidade de estilo"
      },
      {
        "word": "meningsbyggnad",
        "translation": "estrutura das frases"
      },
      {
        "word": "koncis",
        "translation": "conciso"
      },
      {
        "word": "ordförråd",
        "translation": "vocabulário"
      },
      {
        "word": "träffsäkerhet",
        "translation": "precisão"
      },
      {
        "word": "finslipa",
        "translation": "aprimorar/polir"
      },
      {
        "word": "överflödig",
        "translation": "supérfluo"
      },
      {
        "word": "oumbärlig",
        "translation": "indispensável"
      }
    ],
    "targetWords": [
      "koncis",
      "Stilkänsla",
      "Meningsbyggnad",
      "Ordförrådets",
      "träffsäkerhet",
      "finslipa",
      "överflödig",
      "oumbärligt"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad betyder stilkänsla enligt texten?",
        "options": [
          "Förmågan att veta vad som passar situationen",
          "Att skriva så krångligt som möjligt",
          "Att alltid vara personlig",
          "Att undvika korta meningar"
        ],
        "correctIndex": 0,
        "explanation": "Texten definierar det som förmågan att veta vad som passar situationen."
      },
      {
        "kind": "inference",
        "prompt": "Varför läser författaren sina texter högt?",
        "options": [
          "För att höra var de snubblar",
          "För att öva uttal",
          "För att ingen ska läsa dem",
          "För att spara tid"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att hon läser högt för att höra var texterna snubblar."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'överflödig version' i texten?",
        "options": [
          "Ett första utkast med onödigt innehåll",
          "En kortare version",
          "En översättning",
          "En slutlig version"
        ],
        "correctIndex": 0,
        "explanation": "Hon skriver en överflödig version först och skär sedan bort ungefär en tredjedel."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att diskutera stil, precision och personlig röst i skrivande",
          "Att lära ut grammatiska regler",
          "Att recensera författare",
          "Att ge en mall för formella brev"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om val, rytm, ord och redigering."
      }
    ]
  },
  "sv-v9-c1-1": {
    "title": "Tillämpad avtalssvenska: klausuler, ansvar och hävning",
    "titlePt": "Tillämpad avtalssvenska: klausuler, ansvar och hävning",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "I en kommersiell avtalsmall finns ofta en force majeure-klausul, ett skadeståndstak och en rättelseklausul. Varje formulering har en funktion, och varje funktion har ett pris. En force majeure-klausul skyddar mot händelser utanför kontroll, men om den är för bred kan den urholka hela avtalet. Därför brukar man räkna upp exempel och kräva skyndsamt varsel. Den som inte meddelar sin motpart i tid förlorar ofta sitt skydd, hur god grunden än var. Avtalet belönar den som dokumenterar.",
      "Ansvarsbegränsning är en annan central mekanism. Parterna kan komma överens om att skadeståndet inte ska överstiga ett visst belopp, eller att visst slags skada inte ersätts alls. Det är legitimt i affärssammanhang, men inte obegränsat: grov vårdslöshet och uppsåt kan inte alltid avtalas bort. Såvida inte lagen säger annat, gäller dock avtalet som parterna skrev det. Det gör läsningen avgörande. Jag har sett avtal där taket var så lågt att en enda försening uttömde hela skyddet, vilket knappast var tanken.",
      "Hävning är den sista utvägen. Enligt många avtal krävs ett väsentligt avtalsbrott, skriftligt meddelande och en chans till rättelse inom skälig tid. Om motparten inte rättar felet, kan man häva och kräva skadestånd. Men ordningen måste följas: rättelse först, hävning sedan. Att häva för tidigt kan göra att man själv anses ha brutit avtalet, vilket är en dyrbar ironi. Därför är det klokt att skriva ner datum, mejl och vilka åtgärder som vidtagits. En detalj som ofta glöms är hur meddelandet ska se ut. Ett skriftligt varsel ska vara daterat, tydligt och skickat till rätt mottagare. Om avtalet anger en särskild adress eller en viss funktion, räcker det inte att mejla en kollega. Formkrav finns av ett skäl: de gör det möjligt att i efterhand bevisa vad som hände. Den som har dokumentationen har ofta ett starkare läge, även om sakfrågan är jämn. Det är tråkigt men sant, och det är därför man sparar allt.",
      "En klausul om sekretess kan överleva avtalet under flera år, och en klausul om överlåtelse kan begränsa möjligheten att sälja sitt ansvar vidare. Dessa detaljer syns sällan i förhandlingen men blir avgörande i en tvist. Jag brukar läsa avtalet bakifrån, från bilagorna till definitionerna, eftersom det ofta är där de verkliga villkoren gömmer sig. En definition kan ändra hela innebörden av en bestämmelse, och en bilaga kan innehålla tidsfrister som ingen läst. Det är tråkigt arbete, men det är just därför det lönar sig.",
      "Sammanfattningsvis är avtalssvenska ett hantverk där precision möter strategi. Man skriver inte bara för domstolen, utan för motparten och för sig själv i framtiden. Ett bra avtal förebygger tvister genom att vara tydligt om vad som händer när något går fel. Ett dåligt avtal skjuter upp konflikten till ett dyrare läge. Att läsa, ställa frågor och begära ändringar är inte att vara besvärlig; det är att ta ansvar för det man skriver under. Och det ansvaret kan inte delegeras bort med en hänvisning till 'standardtext'."
    ],
    "wordCount": 480,
    "glossary": [
      {
        "word": "hävning",
        "translation": "rescisão"
      },
      {
        "word": "avtalsbrott",
        "translation": "quebra de contrato"
      },
      {
        "word": "force majeure",
        "translation": "força maior"
      },
      {
        "word": "såvida inte",
        "translation": "a menos que"
      },
      {
        "word": "rättelse",
        "translation": "correção"
      },
      {
        "word": "ansvarsbegränsning",
        "translation": "limitação de responsabilidade"
      },
      {
        "word": "skadestånd",
        "translation": "indenização"
      },
      {
        "word": "överlåta",
        "translation": "transferir/ceder"
      }
    ],
    "targetWords": [
      "force majeure",
      "skyndsamt",
      "Ansvarsbegränsning",
      "Såvida inte",
      "Hävning",
      "rättelse",
      "skadestånd",
      "överlåtelse"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad händer om en part inte varslar i tid om force majeure?",
        "options": [
          "Den förlorar ofta sitt skydd",
          "Avtalet blir ogiltigt direkt",
          "Skadeståndet fördubblas",
          "Ingenting"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att den som inte meddelar i tid ofta förlorar sitt skydd."
      },
      {
        "kind": "inference",
        "prompt": "Varför kan det vara farligt att häva för tidigt?",
        "options": [
          "Man kan själv anses ha brutit avtalet",
          "Avtalet fortsätter ändå",
          "Motparten får alltid rätt",
          "Domstolen tar längre tid"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att man själv kan anses ha brutit avtalet."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'skyndsamt' i texten?",
        "options": [
          "Snabbt och utan dröjsmål",
          "Noggrant men långsamt",
          "Skriftligt",
          "Kostnadsfritt"
        ],
        "correctIndex": 0,
        "explanation": "Varslet ska ske skyndsamt, alltså snabbt."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att förklara centrala avtalsklausuler och deras praktiska konsekvenser",
          "Att ge juridiska råd för en specifik tvist",
          "Att kritisera standardavtal",
          "Att lära ut hur man undviker alla avtal"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om force majeure, ansvar, hävning och läsning av avtal."
      }
    ]
  },
  "sv-v9-c1-2": {
    "title": "Akademiskt skrivande, forskningsdesign och disputation",
    "titlePt": "Akademiskt skrivande, forskningsdesign och disputation",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "En avhandling börjar ofta med en forskningslucka: en fråga som litteraturen inte har besvarat tillräckligt väl. Att formulera luckan är svårare än det låter. Man måste känna fältet, visa respekt för tidigare arbete och samtidigt argumentera för att något saknas. I ljuset av den befintliga forskningen ska ens bidrag framstå som relevant, inte bara nytt. En vanlig svaghet är att hävda att 'ingen har studerat X' när man egentligen menar 'jag hittade inte studien'. Noggrann litteraturgenomgång är därför en del av själva argumentet.",
      "Forskningsdesignen avgör vad man kan svara på. Urval och bortfall är centrala: om 40 procent av deltagarna försvinner, vem representerar då de kvarvarande? En longitudinell design följer samma personer över tid och kan stärka kausala slutsatser, men den är känslig för bortfall och resurskrävande. Tvärsnittsdata är billigare men svagare. Valet beror på frågan, inte på vad som är modernt. En bra design är den som bäst kan utesluta konkurrerande förklaringar inom de resurser man har.",
      "Under disputationen framträder svagheterna. Opponenten har läst noggrant och ställer frågor som ibland känns som attacker men oftast är en tjänst. En opponent som tar arbetet på allvar är bättre än en som bara berömmer. Jag närvarade vid en disputation där respondenten fick frågan: 'Om dina resultat är fel, vad skulle då vara sant i stället?' Hon svarade lugnt att det skulle innebära att sambandet var omvänt, och hon visade att hon hade tänkt på det. Det är vad man hoppas få höra: inte säkerhet, utan eftertanke. Opponenten har en dubbel roll: att pröva argumentet och att försvara vetenskapens spelregler. En hård fråga är inte en förolämpning, och ett beröm kan vara lika seriöst. Jag har sett opponenter som var alldeles för snälla, och det är faktiskt en otjänst: då framstår avhandlingen som mindre prövad än den är. Den bästa disputationen är den där respondenten får tänka på riktigt, inte bara försvara sig. Efteråt brukar alla, även opponenten, säga att de lärde sig något. Det är ett tecken på att det fungerade.",
      "Att belägga en slutsats kräver transparens. Alla val ska kunna granskas: kod, data och analysplan. I praktiken är det svårt, av sekretess- och integritetsskäl, men principen gäller. En avhandling är inte bara ett dokument, utan ett argument som ska tåla granskning. Därför är det klokt att skriva som om läsaren är skeptisk, för opponenten kommer att vara det. Och det är bra: en tes som inte mött motstånd är ofta en tes som inte prövats.",
      "Efter disputationen kände jag en blandning av respekt och lättnad. Det är en märklig ritual: en person står ensam inför en sal som ifrågasätter år av arbete. Men det är också en gemenskap: alla där vet hur det känns. Jag tog med mig tre lärdomar. Skriv så att metoderna kan granskas. Lyssna på kritik utan att ta den personligt. Och kom ihåg att forskning är ett samtal som fortsätter efter att man själv har lagt ner pennan. Det är både ödmjukande och tröstande."
    ],
    "wordCount": 488,
    "glossary": [
      {
        "word": "forskningslucka",
        "translation": "lacuna de pesquisa"
      },
      {
        "word": "disputation",
        "translation": "defesa de tese"
      },
      {
        "word": "opponent",
        "translation": "arguente/examinador"
      },
      {
        "word": "avhandling",
        "translation": "tese/dissertação"
      },
      {
        "word": "urval",
        "translation": "amostra"
      },
      {
        "word": "bortfall",
        "translation": "perda de participantes"
      },
      {
        "word": "belägga",
        "translation": "sustentar/comprovar"
      },
      {
        "word": "longitudinell",
        "translation": "longitudinal"
      }
    ],
    "targetWords": [
      "forskningslucka",
      "I ljuset av",
      "Urval",
      "bortfall",
      "longitudinell",
      "disputationen",
      "Opponenten",
      "belägga"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad är en forskningslucka?",
        "options": [
          "En fråga som litteraturen inte besvarat tillräckligt väl",
          "Ett fel i data",
          "En tom sida i avhandlingen",
          "Ett misslyckat experiment"
        ],
        "correctIndex": 0,
        "explanation": "Texten definierar det som en fråga som litteraturen inte har besvarat tillräckligt väl."
      },
      {
        "kind": "inference",
        "prompt": "Varför är en longitudinell design starkare för kausala slutsatser?",
        "options": [
          "Den följer samma personer över tid",
          "Den är kortare",
          "Den kräver ingen data",
          "Den undviker etik"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att den följer samma personer och därför kan stärka kausala slutsatser."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'bortfall' i texten?",
        "options": [
          "Deltagare som lämnar studien",
          "En statistisk metod",
          "En typ av urval",
          "Ett fel i koden"
        ],
        "correctIndex": 0,
        "explanation": "Texten talar om deltagare som försvinner, alltså bortfall."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att beskriva akademiskt hantverk från lucka till disputation",
          "Att ge en forskningsöversikt",
          "Att kritisera opponenter",
          "Att förklara hur man får en doktorandtjänst"
        ],
        "correctIndex": 0,
        "explanation": "Texten följer processen och drar lärdomar om metod och attityd."
      }
    ]
  },
  "sv-v9-c1-3": {
    "title": "Diplomati, interkulturell förhandling och nyanserad gardering",
    "titlePt": "Diplomati, interkulturell förhandling och nyanserad gardering",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Diplomati är konsten att vara tydlig utan att stänga dörrar. Ett uttalande kan bland annat innehålla garderingar som 'i nuläget', 'under förutsättning att' och 'förefaller'. Det är inte undvikande, utan precision: man säger exakt så mycket som man kan stå för. Ordalydelsen förhandlas ibland i timmar, eftersom varje ord kan tolkas olika av olika parter. En text som verkar vag kan vara resultatet av en kompromiss där alla fått något, och där ingen fått allt.",
      "Interkulturell förhandling kräver lyhördhet för skillnader i stil. Vissa kulturer föredrar direkta besked, andra indirekta signaler. Att feltolka artighet som löfte är en klassisk fälla. En part kan säga 'vi ska se vad vi kan göra', vilket i vissa sammanhang betyder nej och i andra betyder ja. Därför är det klokt att sammanfatta och bekräfta skriftligt. Ömsesidig förståelse byggs inte av antaganden, utan av kontrollfrågor. Det tar tid, men det sparar mer.",
      "Förankring är en annan central mekanism. Den som lägger fram första förslaget sätter ofta ramen, även om det inte är slumpen som avgör. Sonderingar inför ett formellt möte kan vara avgörande: vem kan tänka sig vad, och var finns rörelseutrymme? Genomförbarhet måste prövas tidigt, annars riskerar man en vacker målbild som ingen kan ratificera hemma. En diplomat vet att ett avtal som inte kan godkännas av den egna regeringen är värdelöst, hur elegant det än är. Ratificering är ofta den osynliga flaskhalsen. En förhandlare kan komma hem med en överenskommelse som regeringen, parlamentet eller en koalition sedan avvisar. Därför måste förhandlaren veta vilka krav som är absoluta och vilka som är flexibla, och hålla kontakt med hemmafronten under processen. Målbilden ska vara tydlig, men genomförbarheten styr. En pragmatisk lösning som kan godkännas är bättre än en perfekt som inte kan. Det är en lärdom som gäller i alla organisationer, inte bara mellan stater.",
      "Jag följde ett rollspel om en gränsfråga. Först ville jag föregripa motpartens argument och visa att jag redan tänkt på dem. Men jag märkte att det gjorde motparten defensiv. När jag i stället frågade 'hur ser ni på detta?' blev samtalet öppnare. Jag skrev ner tre ord: lyssna, sammanfatta, fråga. Det låter banalt, men i praktiken är det svårt att hålla sig till. Jag försökte också undvika att lova mer än jag kunde stå för. Gardering är inte svaghet, om den är ärlig.",
      "Efter rollspelet fick vi feedback. Min svaghet var att jag ibland försökte vara för rolig, vilket underminerade allvaret. Min styrka var att jag kunde byta perspektiv utan att förlora tråden. Diplomati är en mänsklig färdighet lika mycket som en juridisk. Det handlar om tålamod, minne och fantasi. Och om att komma ihåg att motparten också har en regering där hemma. Den insikten gör en förhandling mindre personlig och mer lösbar."
    ],
    "wordCount": 453,
    "glossary": [
      {
        "word": "gardering",
        "translation": "ressalva/proteção cautelosa"
      },
      {
        "word": "föregripa",
        "translation": "antecipar-se a"
      },
      {
        "word": "förefaller",
        "translation": "parece"
      },
      {
        "word": "ordalydelse",
        "translation": "redação textual"
      },
      {
        "word": "ömsesidigt",
        "translation": "mútuo"
      },
      {
        "word": "förankring",
        "translation": "ancoragem/consulta interna"
      },
      {
        "word": "sonderingar",
        "translation": "sondagens"
      },
      {
        "word": "ratificering",
        "translation": "ratificação"
      }
    ],
    "targetWords": [
      "garderingar",
      "Ordalydelsen",
      "Ömsesidig förståelse",
      "Förankring",
      "Sonderingar",
      "Genomförbarhet",
      "föregripa",
      "ratificera"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad kan 'vi ska se vad vi kan göra' betyda enligt texten?",
        "options": [
          "Antingen nej eller ja, beroende på sammanhang",
          "Alltid ja",
          "Alltid nej",
          "Ingenting"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att det i vissa sammanhang betyder nej och i andra ja."
      },
      {
        "kind": "inference",
        "prompt": "Varför måste genomförbarhet prövas tidigt?",
        "options": [
          "Ett avtal som inte kan ratificeras hemma är värdelöst",
          "Det är billigare",
          "Motparten kräver det",
          "Diplomater gillar planer"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att ett avtal som inte kan godkännas av regeringen är värdelöst."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'förankring' i förhandlingssammanhang?",
        "options": [
          "Att säkra stöd och acceptans hos dem man representerar",
          "Att kasta ankar",
          "Att skriva under snabbt",
          "Att avbryta samtalet"
        ],
        "correctIndex": 0,
        "explanation": "Texten kopplar förankring till att avtalet måste kunna godkännas hemma."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att beskriva diplomatins språk och förhandlingens praktik",
          "Att ge en historisk översikt",
          "Att kritisera diplomater",
          "Att lära ut ett specifikt lands protokoll"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om gardering, förankring och perspektivbyte."
      }
    ]
  },
  "sv-v9-c1-4": {
    "title": "Intelligent humor, finstämd sarkasm och kulturella anspelningar",
    "titlePt": "Intelligent humor, finstämd sarkasm och kulturella anspelningar",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Humor på C1-nivå handlar inte om att förstå alla skämt, utan om att förstå varför något är roligt. Det kan vara en oväntad vändning, en överdrift eller en anspelning på något som båda parter känner igen. En lakonisk kommentar kan vara roligare än en lång historia, eftersom underdriften lämnar något åt lyssnaren. Att förstå humor är därför att förstå kultur, inte bara språk. Det är också ett av de svåraste momenten i ett nytt språk, eftersom skämt bygger på delad kunskap.",
      "Sarkasm är en form av ironi som ofta är skarpare. 'Vilken fantastisk idé' kan betyda precis motsatsen, och skillnaden hörs på tonen eller läses i sammanhanget. Finstämd sarkasm är subtilare: den säger nästan ingenting och menar desto mer. Plump sarkasm, däremot, förklarar sitt eget skämt och tappar därmed effekten. Jag föredrar den finstämda varianten, även om den är riskabel: den kan missförstås, särskilt i skrift. En emoji kan rädda en mening, men också förstöra den.",
      "Kulturella anspelningar är ännu svårare. En hänvisning till en film, en politiker eller en historisk händelse förutsätter att mottagaren delar referensen. I en blandad grupp är det därför klokt att välja anspelningar som många förstår, eller att förklara dem kort. Jag var med om ett skämt om en svensk tv-serie som alla svenskar skrattade åt och jag inte förstod. En vän förklarade, och sedan skrattade jag åt min egen okunnighet. Det är en bra inställning: självdistans gör att man lär sig snabbare. Översättning av humor är en egen genre. En ordvits kan behöva ersättas av en helt annan, och en anspelning kan kräva en förklaring som dödar skämtet. Det är därför dubbade komedier ofta känns stelare än originalspråket. Min vän som översätter säger att hon ibland väljer att offra skämtet för att rädda rytmen, och ibland tvärtom. Det finns inget facit. Humor är kontextberoende, och kontexten flyttar sig när språket gör det. Att acceptera den förlusten är en del av hantverket.",
      "Ordvitsar är en annan kategori. De bygger på ljud eller dubbelbetydelser, och de är nästan omöjliga att översätta. En svensk ordvits kan vara obegriplig för en norrman, trots närheten mellan språken. Jag brukar samla ordvitsar i en anteckning, inte för att återanvända dem, utan för att förstå mekanismen. En bra ordvits rymmer överraskning och igenkänning samtidigt. När man hör den, tänker man: jag borde ha sett den komma. Det är just den känslan som är skrattet.",
      "Humor är också socialt: den kan binda samman eller utesluta. Ett skämt på någons bekostnad kan vara roligt för gruppen men skadligt för personen. Att skämta om sig själv är ofta säkrare, men kan också bli en mask. Jag försöker hålla två principer: skratta med, inte åt, och undvik skämt som kräver att någon annan ska känna sig liten. Det är inte moralism; det är helt enkelt bättre humor. Den som har glimten i ögat behöver inte trampa på någon för att vara rolig."
    ],
    "wordCount": 477,
    "glossary": [
      {
        "word": "glimten i ögat",
        "translation": "um brilho nos olhos (bom humor)"
      },
      {
        "word": "självdistans",
        "translation": "autodepreciação/leveza consigo"
      },
      {
        "word": "anspelning",
        "translation": "alusão"
      },
      {
        "word": "lakonisk",
        "translation": "lacônico"
      },
      {
        "word": "ordvits",
        "translation": "trocadilho"
      },
      {
        "word": "finstämd",
        "translation": "sutil/afinado"
      },
      {
        "word": "plump",
        "translation": "grosseiro/obtuso"
      },
      {
        "word": "rymmer",
        "translation": "contém abarca"
      }
    ],
    "targetWords": [
      "anspelning",
      "lakonisk",
      "underdriften",
      "finstämd",
      "Plump",
      "ordvitsar",
      "rymmer",
      "självdistans"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad bygger humor på enligt texten?",
        "options": [
          "Delad kunskap och igenkänning",
          "Bara ordvitsar",
          "Alltid elakhet",
          "Översättning"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att skämt bygger på delad kunskap och att humor handlar om kultur."
      },
      {
        "kind": "inference",
        "prompt": "Varför är plump sarkasm mindre effektiv?",
        "options": [
          "Den förklarar sitt eget skämt och tappar effekten",
          "Den är för kort",
          "Den är alltid elak",
          "Ingen förstår den"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att plump sarkasm förklarar sitt eget skämt."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'rymmer' i 'en bra ordvits rymmer överraskning'?",
        "options": [
          "Innehåller",
          "Saknar",
          "Förklarar",
          "Översätter"
        ],
        "correctIndex": 0,
        "explanation": "Rymmer betyder här innehåller."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att analysera humor, sarkasm och anspelningar på avancerad nivå",
          "Att lära ut svenska skämt",
          "Att kritisera sarkasm",
          "Att samla ordvitsar"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om hur humor fungerar och om sociala principer."
      }
    ]
  },
  "sv-v9-c1-5": {
    "title": "Exekutiv retorik: storytelling, rytm och retoriska frågor",
    "titlePt": "Exekutiv retorik: storytelling, rytm och retoriska frågor",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "En av de bästa talare jag hört var en vd som inte lät som en vd. Han började med en historia om en kund som ringde frustrerad, och han spelade upp samtalet i tre repliker. Sedan ställde han en retorisk fråga: 'Vad hade ni gjort?' Publiken blev tyst. Han svarade inte direkt, utan fortsatte historien. Det var storytelling i sin enklaste form: en person, ett problem, en vändning. Och det fungerade, för alla kände igen sig.",
      "Rytm är en underskattad del av retorik. En talare som talar i samma tempo hela tiden tröttar ut, hur klokt innehållet än är. Korta meningar ger eftertryck. Längre meningar, som rullar fram och bygger en tanke steg för steg, ger ett annat slags närvaro. Och tystnaden, den svåraste av alla, ger publiken tid att tänka. Konstpaus kallade man det i klassisk retorik. Jag har hört talare som fyller varje tystnad med 'eh' och därmed förlorar sin egen rytm.",
      "Tretalet är en klassiker av en anledning. 'Vi ska lyssna, vi ska lära och vi ska leverera' fastnar lättare än en enda lång mening. Men tretalet kan också bli högtravande om det används för ofta. Slagord är farliga av samma skäl: de klingar vackert men kan ersätta innehåll. En talare som bara har slagord blir snabbt tom. En talare som har äkthet och konkreta exempel kan tillåta sig att vara enkel. Det är kombinationen som enar publiken. Publikanalys påverkar också vilka exempel man väljer. Samma poäng kan bäras av en siffra, en scen eller en bild, och valet beror på vem som lyssnar. En teknisk publik vill veta metoden; en bred publik vill veta varför det spelar roll. Den talare som inte anpassar sig framstår antingen som ytlig eller som svår. Jag försöker därför alltid fråga: vad minns de i morgon? Oftast är svaret en scen, inte ett argument. Alltså bör scenen bära argumentet, inte tvärtom.",
      "Jag tränade på ett kort tal i en kurs. Först skrev jag det som en uppsats, med långa resonemang. Det var grått. Min lärare sa: 'Berätta om en person.' Så jag bytte ut en princip mot en scen: min mormor som lärde sig läsa som vuxen. Talet blev kortare men starkare. Det berörde människor. Jag förstod att fakta övertygar hjärnan, men berättelsen öppnar dörren. Utan den första kommer man inte in. Utan den andra stannar man bara en stund.",
      "Exekutiv retorik handlar ytterst om förtroende. En ledare som lovar för mycket tappar det snabbt; en som erkänner osäkerhet kan vinna mer. Jag minns att vd:n avslutade med att säga: 'Vi har inte alla svar, men vi vet vilka frågor vi måste ställa.' Det var ärligt och samtidigt slagkraftigt. Det är den svåraste balansen: att vara stark utan att spela allsmäktig. Publiken märker skillnaden direkt, även om den inte kan formulera den. Retorik är, när den fungerar bäst, bara sanning som är väl berättad."
    ],
    "wordCount": 473,
    "glossary": [
      {
        "word": "tretal",
        "translation": "tríade retórica"
      },
      {
        "word": "retorisk fråga",
        "translation": "pergunta retórica"
      },
      {
        "word": "slaggord",
        "translation": "slogan"
      },
      {
        "word": "äkthet",
        "translation": "autenticidade"
      },
      {
        "word": "berör",
        "translation": "comove/toca"
      },
      {
        "word": "slagkraftig",
        "translation": "impactante"
      },
      {
        "word": "konstpaus",
        "translation": "pausa dramática"
      },
      {
        "word": "högtravande",
        "translation": "solene/pomposo"
      }
    ],
    "targetWords": [
      "retorisk fråga",
      "storytelling",
      "Rytm",
      "Konstpaus",
      "Tretalet",
      "Slagord",
      "högtravande",
      "berörde"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hur började vd:n sitt tal?",
        "options": [
          "Med en historia om en frustrerad kund",
          "Med statistik",
          "Med ett skämt",
          "Med att presentera sig själv"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att han började med en historia om en kund som ringde frustrerad."
      },
      {
        "kind": "inference",
        "prompt": "Varför blev talet starkare när principen byttes mot en scen?",
        "options": [
          "Berättelsen berörde människor på ett annat sätt",
          "Det blev längre",
          "Det innehöll fler fakta",
          "Det tog kortare tid att skriva"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att talet blev kortare men starkare och att det berörde människor."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad är en konstpaus?",
        "options": [
          "En medveten tystnad för effekt",
          "En paus i musiken",
          "Ett fel i talet",
          "En typ av tretal"
        ],
        "correctIndex": 0,
        "explanation": "Texten förklarar att tystnaden ger publiken tid att tänka."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att analysera exekutiv retorik genom konkreta grepp",
          "Att lära ut hur man blir vd",
          "Att kritisera talare",
          "Att sammanfatta en kurs"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om storytelling, rytm, tretal och förtroende."
      }
    ]
  },
  "sv-v9-c1-6": {
    "title": "Bioetik, medicinska gränsdragningar och teknikreglering",
    "titlePt": "Bioetik, medicinska gränsdragningar och teknikreglering",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Genredigering har gjort det möjligt att ändra arvsmassan med stor precision. Det öppnar för behandling av obotliga sjukdomar, men också för frågor som inte har enkla svar. Ska man få redigera gener som inte påverkar sjukdom utan egenskaper? Vem ska få tillgång, och vem ska betala? Bioetik handlar inte om att vara emot teknik, utan om att bestämma gränser innan de blir brådskande. Försiktighetsprincipen säger att osäkerhet om risker är skäl att vara försiktig, inte skäl att ignorera dem.",
      "Etikprövning är en grundpelare. En klinisk prövning ska granskas av en oberoende nämnd innan den börjar, och deltagarna måste ge informerat samtycke. Det betyder att de ska förstå syftet, riskerna och alternativen. Samtycket är inte bara en underskrift, utan en process. Patienten ska kunna ändra sig, och hon ska inte känna sig pressad. När det gäller barn eller personer med nedsatt beslutskapacitet, blir frågan ännu känsligare. Där krävs företrädare och extra försiktighet.",
      "Patientsäkerhet är den praktiska sidan. En ny behandling kan vara lovande i tidiga studier men farlig i stor skala. Därför finns faser i prövningar: först säkerhet hos få, sedan effekt hos fler. Det tar år, och det kostar. En del patienter hinner inte vänta, vilket skapar ett etiskt dilemma: att öppna tidigare kan rädda liv, men också skada fler. Det finns ingen lösning som är kostnadsfri. Man måste välja vilka risker man accepterar, och vara ärlig om valet. Register över biverkningar är en annan viktig mekanism. De gör det möjligt att upptäcka sällsynta skador som inte syns i en liten studie. Men de fungerar bara om både patienter och läkare rapporterar, och rapporteringen är ojämn. Det betyder att frånvaro av signal inte alltid är frånvaro av risk. En försiktig tolkning är därför klok. Samtidigt kan för stor försiktighet hindra livsviktig behandling. Återigen handlar det om att väga, inte att välja en princip och glömma den andra. Etik är en praktik, inte en paragraf.",
      "Jag läste en debattartikel om genredigering där författaren skrev att 'vi inte kan stoppa utvecklingen'. Det är sant men irrelevant. Vi kan inte stoppa skrivkonsten heller, men vi reglerar vad som får publiceras. Frågan är inte om tekniken kommer, utan hur den används. Regelverk som åsidosätter patientens säkerhet är dåliga; regelverk som stryper all forskning är också dåliga. Det svåra är att hitta en mellanväg som kan ändras när kunskapen förändras. Statiska lagar möter dynamisk teknik, och det är därför vi behöver etiska diskussioner hela tiden.",
      "Min hållning är att genredigering av sjukdomsgener bör vara tillåten under strikt prövning, medan redigering för egenskaper bör vara förbjuden tills vi vet mycket mer. Jag säger 'tills', inte 'aldrig', eftersom kunskap förändras. Det viktiga är att besluten fattas öppet och med patienten i centrum. Bioetik är inte en bromskloss, utan ett styrsystem. Utan den kör vi fort utan att veta vart. Och inom medicin är konsekvenserna av det för stora för att lämna åt marknaden eller entusiasmen ensam."
    ],
    "wordCount": 479,
    "glossary": [
      {
        "word": "bioetik",
        "translation": "bioética"
      },
      {
        "word": "genredigering",
        "translation": "edição genética"
      },
      {
        "word": "etikprövning",
        "translation": "avaliação ética"
      },
      {
        "word": "försiktighetsprincipen",
        "translation": "princípio da precaução"
      },
      {
        "word": "klinisk prövning",
        "translation": "ensaio clínico"
      },
      {
        "word": "informerat samtycke",
        "translation": "consentimento informado"
      },
      {
        "word": "arvsmassa",
        "translation": "material genético"
      },
      {
        "word": "patientsäkerhet",
        "translation": "segurança do paciente"
      }
    ],
    "targetWords": [
      "Genredigering",
      "arvsmassan",
      "obotliga",
      "Bioetik",
      "Försiktighetsprincipen",
      "Etikprövning",
      "klinisk prövning",
      "informerat samtycke"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad krävs för en klinisk prövning enligt texten?",
        "options": [
          "Oberoende granskning och informerat samtycke",
          "Bara ett läkarintyg",
          "Kommunens tillstånd",
          "Ingen granskning"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att prövningen ska granskas av en oberoende nämnd och att deltagarna måste ge informerat samtycke."
      },
      {
        "kind": "inference",
        "prompt": "Varför är det etiska dilemmat med tidiga behandlingar svårt?",
        "options": [
          "Att öppna tidigare kan rädda liv men också skada fler",
          "Patienter vill inte ha behandling",
          "Forskare är giriga",
          "Lagarna saknas helt"
        ],
        "correctIndex": 0,
        "explanation": "Texten beskriver just den avvägningen."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'obotliga' i texten?",
        "options": [
          "Sjukdomar som inte kan botas",
          "Sjukdomar som är smittsamma",
          "Sjukdomar som är vanliga",
          "Sjukdomar som är milda"
        ],
        "correctIndex": 0,
        "explanation": "Genredigering öppnar för behandling av obotliga, alltså icke botbara, sjukdomar."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att diskutera bioetiska gränser inom genetik och medicin",
          "Att förbjuda genredigering",
          "Att förklara hur genteknik fungerar tekniskt",
          "Att kritisera patienter"
        ],
        "correctIndex": 0,
        "explanation": "Texten väger försiktighet, samtycke, säkerhet och regelverk."
      }
    ]
  },
  "sv-v9-c1-7": {
    "title": "Praktisk filosofi, moraliska dilemman och begreppsprecision",
    "titlePt": "Praktisk filosofi, moraliska dilemman och begreppsprecision",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Ett klassiskt dilemma: en spårvagn rullar mot fem personer, och du kan växla spåret så att den dödar en i stället. De flesta säger att man bör växla. Men om du måste knuffa en stor man ner på spåret för att stoppa vagnen, säger de flesta nej. Skillnaden är inte konsekvenserna, som är desamma, utan handlingens karaktär. Pliktetik skulle fråga om det är rätt att döda en oskyldig; konsekvensetik skulle räkna liv. Dilemmat är konstruerat, men det visar att våra intuitioner inte är en enda princip.",
      "I strikt mening är ett dilemma en situation där båda alternativen har en moralisk kostnad. Det skiljer sig från en svår fråga, där det finns ett bättre svar men det är svårt att hitta. Att blanda ihop dessa är vanligt i debatten: man kallar ett politiskt val för ett dilemma när det egentligen handlar om prioriteringar. Begreppsprecision är därför inte pedanteri, utan en förutsättning för att tänka klart. Om vi inte vet vad vi menar, vet vi inte vad vi bråkar om.",
      "Likabehandling är en princip som ofta citeras men sällan definieras. Betyder det att alla får samma behandling, eller att alla får likvärdiga möjligheter? Skillnaden är stor: resurser kan behöva fördelas ojämnt för att uppnå jämlikhet. En person med funktionsnedsättning kan behöva mer stöd för att uppnå samma delaktighet. Då är likabehandling i strikt mening orättvis. Det är därför välfärdsstaten talar om behov snarare än identiska insatser. Omdöme krävs för att tillämpa principen i praktiken. Distributiv rättvisa är det filosofiska namnet på den frågan. En del menar att resurser ska fördelas efter behov, andra efter insats, andra efter nytta. I praktiken blandar vi dessa principer: vården är behovsstyrd, löner delvis insatsstyrda, och politiska beslut ofta nyttostyrda. Det är inte nödvändigtvis inkonsekvent, utan ett uttryck för att olika sfärer har olika logik. Problemet uppstår när principerna blandas utan att någon märker det. Då kan en grupp systematiskt missgynnas, fastän varje enskilt beslut verkar rimligt. Det är strukturen, inte illviljan, som är problemet.",
      "En annan fråga är om moraliska omdömen kan vara objektiva. Jag tror att de kan vara mer eller mindre välgrundade, även om de inte är som matematiska satser. Argument, konsekvenser och empati spelar roll. Att blott hänvisa till tradition är inte ett argument; att hänvisa till konsekvenser för människor är starkare, men inte alltid avgörande. Oundvikligen måste vi välja vad som väger tyngst. Filosofin hjälper oss att se valen tydligare, inte att slippa dem.",
      "Jag använder filosofin i vardagen, särskilt när jag är oense med någon. Jag frågar: vilken princip bygger ditt argument på? Är det samma princip i båda fallen? Ofta upptäcker man att man själv är inkonsekvent. Det är obekvämt men nyttigt. Efterlevnad av principer är inte samma sak som att ha dem. En person som säger sig värna öppenhet men aldrig lyssnar, har en princip i ord men inte i handling. Filosofi börjar när man vågar granska sig själv med samma skärpa som man granskar andra."
    ],
    "wordCount": 487,
    "glossary": [
      {
        "word": "pliktetik",
        "translation": "ética do dever"
      },
      {
        "word": "konsekvensetik",
        "translation": "ética consequencialista"
      },
      {
        "word": "dilemma",
        "translation": "dilema"
      },
      {
        "word": "i strikt mening",
        "translation": "em sentido estrito"
      },
      {
        "word": "oförytterlig",
        "translation": "inalienável"
      },
      {
        "word": "blott",
        "translation": "apenas"
      },
      {
        "word": "oundvikligen",
        "translation": "inevitavelmente"
      },
      {
        "word": "efterlevnad",
        "translation": "cumprimento/seguimento"
      }
    ],
    "targetWords": [
      "dilemma",
      "Pliktetik",
      "konsekvensetik",
      "I strikt mening",
      "Likabehandling",
      "blott",
      "Oundvikligen",
      "Efterlevnad"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad skiljer ett dilemma från en svår fråga enligt texten?",
        "options": [
          "I ett dilemma har båda alternativen en moralisk kostnad",
          "Ett dilemma är alltid politiskt",
          "En svår fråga har inget svar",
          "Det finns ingen skillnad"
        ],
        "correctIndex": 0,
        "explanation": "Texten definierar dilemma som en situation där båda alternativen har en moralisk kostnad."
      },
      {
        "kind": "inference",
        "prompt": "Varför kan strikt likabehandling vara orättvis?",
        "options": [
          "Olika behov kräver olika stöd för samma delaktighet",
          "Alla är identiska",
          "Likabehandling är alltid omoralisk",
          "Resurser är oändliga"
        ],
        "correctIndex": 0,
        "explanation": "Texten ger exemplet med funktionsnedsättning och behovet av mer stöd."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'blott' i texten?",
        "options": [
          "Endast/apenas",
          "Naken",
          "Nära",
          "Plötsligt"
        ],
        "correctIndex": 0,
        "explanation": "Att blott hänvisa till tradition betyder att endast göra det."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att visa varför begreppsprecision och självgranskning behövs i moraliskt tänkande",
          "Att lösa spårvagnsdilemmat",
          "Att förbjuda konsekvensetik",
          "Att lära ut ett politiskt program"
        ],
        "correctIndex": 0,
        "explanation": "Texten diskuterar dilemmas struktur, likabehandling och filosofins praktiska nytta."
      }
    ]
  },
  "sv-v9-c1-8": {
    "title": "Sociolingvistisk variation, levande arkaismer och litterärt register",
    "titlePt": "Sociolingvistisk variation, levande arkaismer och litterärt register",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Språkliga arkaismer är inte alltid döda. Ord som 'torde', 'ingalunda' och 'tillika' lever kvar i formella texter, juridik och ibland i ironi. De fungerar som stilmarkörer: den som använder dem signalerar bildning, ålder eller en viss genre. Emellertid kan de också verka malplacerade, särskilt i en vardaglig text. En 'tillika' i ett sms är komisk, medan samma ord i en lagtext är naturligt. Kontexten avgör alltså om arkaismen är levande eller bara stel.",
      "Stilregister är ett användbart begrepp. Vi växlar mellan register beroende på situation: formellt, informellt, akademiskt, litterärt. En högtidlig stil kan höja en text, men den kan också skapa distans. I sakprosa är klarhet oftast viktigare än prakt. I skönlitteratur kan det motsatta gälla: en ålderdomlig ton kan bygga en värld. Att behärska växlingen är en del av avancerad språkförmåga. Det handlar inte om att veta vad som är 'rätt', utan om att veta vad som passar.",
      "Sociolingvistisk variation betyder att språk skiljer sig mellan grupper, åldrar och regioner. Det som en generation ser som arkaiskt kan nästa generation se som coolt, och vice versa. Sverige har dessutom flera minoritetsspråk med egen status, och deras registers påverkas av majoritetsspråket. Att beskriva variation är inte att döma den. En del tror att det finns en 'ren' svenska, men språkhistorien visar att blandning är regeln, inte undantaget. Det är en tröstande tanke för den som lär sig. Språkpolitiken speglar detta. Att en varietet har status betyder inte att den har resurser. Minoritetsspråk kan finnas i lagtext men saknas i skolan och medierna. Det är en glidning mellan formell och reell jämlikhet som är lätt att missa. Jag menar att resurser är det ärliga måttet: hur många lärare, böcker och program finns det? Utan dem blir status en symbol. Med dem kan ett språk leva vidare. Det är en politisk fråga, men också en kulturell: vad vill vi att nästa generation ska kunna?",
      "Jag läste en äldre roman där meningen 'Hären torde ingalunda hava upphört sin marsch' förekom. Först skrattade jag, men sedan tänkte jag att den var rätt vacker. Den skapade en tid och en ton. När en samtida författare använder samma stil, blir det ett medvetet val, och då måste det bäras av helheten. Eftertryck på en arkaism utan stöd i texten blir lätt pastisch. Jag försökte skriva ett stycke i den stilen och insåg hur svårt det är att göra det trovärdigt. Det kräver mer än att byta ut verb.",
      "Min slutsats är att arkaismer är ett verktyg som alla andra: de fungerar när de används med avsikt. Emellertid är det klokt att behärska det moderna språket först. Man kan inte leka med register om man inte känner grunden. Jag samlar på gamla uttryck, men jag använder dem sparsamt. Språk är ett arv och ett hantverk samtidigt, och den som skriver bör respektera båda. Det är kanske det mest litterära råd jag kan ge: lyssna på det förflutna, men skriv för nuet."
    ],
    "wordCount": 484,
    "glossary": [
      {
        "word": "emellertid",
        "translation": "contudo"
      },
      {
        "word": "torde",
        "translation": "deveria (probabilidade)"
      },
      {
        "word": "ingalunda",
        "translation": "de modo algum"
      },
      {
        "word": "tillika",
        "translation": "além disso/também"
      },
      {
        "word": "sakprosa",
        "translation": "prosa não ficcional"
      },
      {
        "word": "ålderdomlig",
        "translation": "arcaico"
      },
      {
        "word": "stilregister",
        "translation": "registro estilístico"
      },
      {
        "word": "högtidlig",
        "translation": "solene"
      }
    ],
    "targetWords": [
      "Emellertid",
      "torde",
      "ingalunda",
      "tillika",
      "Sakprosa",
      "ålderdomlig",
      "Stilregister",
      "Högtidlig"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad signalerar arkaismer enligt texten?",
        "options": [
          "Stil, genre eller bildning",
          "Att man är ung",
          "Att man inte kan svenska",
          "Att texten är översatt"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att de fungerar som stilmarkörer och signalerar exempelvis bildning eller genre."
      },
      {
        "kind": "inference",
        "prompt": "Varför är en 'tillika' i ett sms komisk?",
        "options": [
          "Registret är malplacerat i vardaglig text",
          "Ordet är förbjudet",
          "Ingen förstår det",
          "Det är engelska"
        ],
        "correctIndex": 0,
        "explanation": "Texten förklarar att kontexten avgör om arkaismen är levande eller stel."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'malplacerad' i texten?",
        "options": [
          "Felplacerad, passar inte",
          "Välplacerad",
          "Gammal",
          "Översatt"
        ],
        "correctIndex": 0,
        "explanation": "Det betyder att ordet inte passar i sammanhanget."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att diskutera register, arkaismer och sociolingvistisk variation",
          "Att lära ut fornsvenska",
          "Att kritisera moderna texter",
          "Att sammanställa en ordlista"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om stil, variation och hur man använder arkaismer medvetet."
      }
    ]
  },
  "sv-v9-c1-9": {
    "title": "Kritisk medieanalys, desinformation och argumentationsfel",
    "titlePt": "Kritisk medieanalys, desinformation och argumentationsfel",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "En viral bild påstod att en politiker gjort ett skandalöst uttalande. Innan jag delade den kollade jag: texten var klippt, bilden var från ett annat år. Det är ett typiskt exempel på desinformation, information som sprids medvetet för att vilseleda. Men inte all fel information är desinformation; mycket är bara felaktig eller slarvig. Skillnaden är viktig, eftersom åtgärden skiljer sig. Desinformation kräver granskning och motstånd, medan misstag kräver rättelse och utbildning.",
      "Argumentationsfel är vanliga i debatten. Halmgubben innebär att man tillskriver motståndaren en åsikt hon inte har och sedan motbevisar den. Falsk dikotomi säger att det bara finns två alternativ, när det finns fler. Personangrepp riktar sig mot personen i stället för argumentet. Dessa fel kan vara oavsiktliga, men de kan också användas medvetet för att förvränga. Att kunna namnge dem hjälper en att vederlägga dem utan att bli arg.",
      "Källkritik börjar med frågan: vem säger detta, och hur vet de det? En förstahandskälla är ofta starkare än en sammanfattning i tredje led. Omvänd bildsökning kan avslöja att en bild använts i ett annat sammanhang. Jag brukar också läsa hela artikeln, inte bara rubriken, eftersom rubriken ofta är mer dramatisk än innehållet. Det tar tid, men det är billigare än att sprida något falskt. Och en rättelse är alltid pinsammare än en kontroll. Mediekunnighet är en färdighet som kan läras. Skolan kan träna elever i att jämföra rubriker med innehåll, hitta källor och analysera bilder. Det är minst lika viktigt som att kunna läsa snabbt. Vuxna behöver också öva, eftersom desinformationen förändras. Jag brukar göra en övning själv: ta en nyhet jag gillar och försöka hitta det starkaste motargumentet. Det gör mig mindre benägen att dela den okritiskt. Ofta håller nyheten, men ibland gör den inte det. Den vanan är värd mer än tusen faktagranskningar.",
      "Medier har också egna begränsningar. Klickbaserade affärsmodeller belönar det sensationella, och nyhetsflödet går snabbt. En journalist kan göra fel även med goda avsikter. Därför är transparens viktig: att visa källor, erkänna fel och rätta dem. Jag tycker att förtroendet för medier byggs av just detta, inte av att hävda att man alltid har rätt. En redaktion som genomskådar sina egna fel är mer trovärdig än en som aldrig erkänner några.",
      "Vad kan en enskild göra? Jag följer tre regler: stanna innan jag delar, sök minst två oberoende källor och var extra försiktig med innehåll som gör mig arg. Känslor är ofta det som desinformation utnyttjar. I stället för att skrika högt kan man ställa en fråga: var kommer detta ifrån? Det är en liten handling, men i en tid av snabb spridning kan den göra stor skillnad. Kritisk medieanalys är inte cynism; det är ett ansvar. Och ansvar är, trots allt, något vi delar. Det är en liten vana, men den gör skillnad i en tid när allt går fort."
    ],
    "wordCount": 465,
    "glossary": [
      {
        "word": "halmgubbe",
        "translation": "espantalho (falácia)"
      },
      {
        "word": "falsk dikotomi",
        "translation": "falsa dicotomia"
      },
      {
        "word": "desinformation",
        "translation": "desinformação"
      },
      {
        "word": "vederlägga",
        "translation": "refutar"
      },
      {
        "word": "förvränga",
        "translation": "distorcer"
      },
      {
        "word": "personangrepp",
        "translation": "ataque pessoal"
      },
      {
        "word": "förstahandskälla",
        "translation": "fonte primária"
      },
      {
        "word": "omvänd bildsökning",
        "translation": "busca reversa de imagem"
      }
    ],
    "targetWords": [
      "desinformation",
      "Halmgubben",
      "Falsk dikotomi",
      "Personangrepp",
      "vederlägga",
      "förvränga",
      "förstahandskälla",
      "Omvänd bildsökning"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad är skillnaden mellan desinformation och fel information enligt texten?",
        "options": [
          "Desinformation sprids medvetet för att vilseleda",
          "Ingen skillnad",
          "Fel information är alltid värre",
          "Desinformation är alltid bilder"
        ],
        "correctIndex": 0,
        "explanation": "Texten definierar desinformation som medvetet vilseledande."
      },
      {
        "kind": "inference",
        "prompt": "Varför är det viktigt att kunna namnge argumentationsfel?",
        "options": [
          "Det hjälper en att vederlägga dem utan att bli arg",
          "Det gör en populär",
          "Det är ett skolämne",
          "Det ersätter källkritik"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att det hjälper en att vederlägga dem utan att bli arg."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad är en halmgubbe?",
        "options": [
          "Att tillskriva motståndaren en åsikt hon inte har och motbevisa den",
          "En riktig debattdeltagare",
          "En sorts statistik",
          "En bildsökning"
        ],
        "correctIndex": 0,
        "explanation": "Texten förklarar halmgubben precis så."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att lära ut kritisk medieanalys och källkritik",
          "Att kritisera alla journalister",
          "Att förbjuda sociala medier",
          "Att sammanställa en lista över lögner"
        ],
        "correctIndex": 0,
        "explanation": "Texten handlar om desinformation, argumentationsfel och personligt ansvar."
      }
    ]
  },
  "sv-v9-c1-10": {
    "title": "C1-capstone: tvärvetenskaplig konferens och helhetsbehärskning",
    "titlePt": "C1-capstone: tvärvetenskaplig konferens och helhetsbehärskning",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Konferensens tema var 'hållbarhet bortom sektorerna', och talarna kom från biologi, ekonomi, juridik och filosofi. Det tvärvetenskapliga greppet var ambitiöst, men också riskabelt: när alla talar sitt eget språk, kan samtalet splittras. Det som räddade dagen var moderatorns förmåga att skapa samsyn kring några få begrepp. Hon frågade varje talare: vad menar just du med 'hållbarhet'? Svaren skilde sig, och det var själva poängen. Begreppet värnar olika saker beroende på vem som använder det.",
      "Ett anförande handlade om ansvarsutkrävande. Talaren menade att hållbarhet utan mätbarhet blir en retorisk dekoration. Hon föreslog nyckeltal som kopplar utsläpp till hälsa och ekonomi, och hon beskrev hur man kan följa dem över tid. En annan talare invände att nyckeltal kan bli ensidiga: det som mäts blir det som prioriteras. Det var en giltig invändning. Sammantaget växte bilden: vi behöver både mätning och omdöme, och ingen av dem räcker ensam.",
      "Jag deltog i en workshop om slutdeklarationen. Vi skulle enas om fem punkter, och det var svårare än väntat. Varje formulering väckte motstånd, eftersom ord betyder olika i olika traditioner. Vi ägnade en timme åt att diskutera om ordet 'mål' skulle vara med. Det låter löjligt, men det visade hur svårt det är att bygga samsyn. Till slut skrev vi en deklaration som var försiktig men konkret. Obesvärat gick det inte, men vi kom fram. Förhandlingen om deklarationen lärde mig något om kompromisser. Vi hade olika mandat: akademiker kunde formulera fritt, praktiker måste kunna stå för texten inför sina organisationer. Det gjorde att vissa meningar var omöjliga för några, även om de var vackra. En senior deltagare sa: 'Skriv det som vi kan försvara, inte det vi drömmer om.' Det var en nykter påminnelse. En deklaration som ingen kan använda är sämre än en blygsam som alla kan citera. Jag tänker ofta på den meningen när jag skriver, särskilt i grupp.",
      "Det mest lärorika var att lyssna på motståndet. En jurist sa att deklarationen saknade rättslig grund; en biolog sa att den saknade ekologisk precision. Båda hade rätt. I stället för att försvara texten skrev vi om den: vi lade till en hänvisning till befintliga regelverk och en fotnot om osäkerheter. Det gjorde den mindre elegant men mer användbar. Jag tror att det är så tvärvetenskap fungerar i praktiken: inte genom att alla blir eniga, utan genom att alla lär sig något om sina egna blinda fläckar.",
      "Efter konferensen kände jag att jag hade fått ett helhetsgrepp om ämnet, även om jag inte förstod alla detaljer. Jag kunde följa argumenten, ställa relevanta frågor och sammanfatta några av dem för en vän. Det är ett bra mått på C1: man behärskar inte allt, men man kan röra sig i rummet. Jag tog med mig tre saker: begrepp måste klargöras tidigt, mätning måste kompletteras med omdöme, och samsyn kräver tålamod. Det är lärdomar som gäller långt utanför konferensens väggar."
    ],
    "wordCount": 472,
    "glossary": [
      {
        "word": "tvärvetenskaplig",
        "translation": "interdisciplinar"
      },
      {
        "word": "samsyn",
        "translation": "visão comum"
      },
      {
        "word": "slutdeklaration",
        "translation": "declaração final"
      },
      {
        "word": "ansvarsutkrävande",
        "translation": "responsabilização"
      },
      {
        "word": "anförande",
        "translation": "discurso"
      },
      {
        "word": "obesvärat",
        "translation": "sem dificuldade"
      },
      {
        "word": "helhetsgrepp",
        "translation": "abordagem integral"
      },
      {
        "word": "värnar",
        "translation": "defende/protege"
      }
    ],
    "targetWords": [
      "Tvärvetenskaplig",
      "samsyn",
      "anförande",
      "Ansvarsutkrävande",
      "Sammantaget",
      "Obesvärat",
      "helhetsgrepp",
      "värnar"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Vad var konferensens tema?",
        "options": [
          "Hållbarhet bortom sektorerna",
          "Svenska grammatik",
          "Ekonomisk tillväxt",
          "Litteraturkritik"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att temat var 'hållbarhet bortom sektorerna'."
      },
      {
        "kind": "inference",
        "prompt": "Varför var diskussionen om ordet 'mål' inte löjlig?",
        "options": [
          "Den visade hur svårt det är att bygga samsyn mellan traditioner",
          "Alla var trötta",
          "Ordet var förbjudet",
          "Man hade glömt agendan"
        ],
        "correctIndex": 0,
        "explanation": "Texten säger att det visade hur svårt det är att bygga samsyn."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Vad betyder 'ensidiga' i texten?",
        "options": [
          "Som bara ser en sida av saken",
          "Som är mycket exakta",
          "Som är skriftliga",
          "Som är dyra"
        ],
        "correctIndex": 0,
        "explanation": "Talaren varnade för att nyckeltal kan bli ensidiga, alltså bara täcka en dimension."
      },
      {
        "kind": "purpose",
        "prompt": "Vad är textens syfte?",
        "options": [
          "Att sammanfatta en tvärvetenskaplig konferens och vad C1-behärskning innebär",
          "Att kritisera akademin",
          "Att ge en fullständig referenslista",
          "Att argumentera för fler konferenser"
        ],
        "correctIndex": 0,
        "explanation": "Texten är en capstone som knyter ihop förståelse, deltagande och reflektion."
      }
    ]
  }
};
