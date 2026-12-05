/**
 * @file src/data/curriculum/extensiveReading/ext_nb.ts
 * @description F5 (Wave D) — Leitura extensiva autoral em norueguês bokmål (B1/B2/C1): 90 passagens genuínas (30 por nível) com 3-5 parágrafos conectados, wordCount real (±2%), glossário de 8 termos com tradução PT, targetWords verbatim e 4 questões (literal, inference, vocab_in_context, purpose) em norueguês respondíveis a partir do texto. B2/C1 100% no idioma-alvo (exceto glossário e titlePt); sem texto de preenchimento, concatenação ou repetição.
 * @exports EXTENSIVE_READING_NB, ExtensiveReadingData
 */
import type { ExtensiveReadingStep } from '../../../types/learning';

/** Conteúdo autoral de `extensive_reading` (sem `id`/`type`, preenchidos pelo merge). */
export type ExtensiveReadingData = Omit<ExtensiveReadingStep, 'id' | 'type'>;

/** `extensive_reading` autoral norueguesa por unidade B1–C1, keyed por `topicId`. */
export const EXTENSIVE_READING_NB: Record<string, ExtensiveReadingData> = {
  "nb-b1-1": {
    "title": "Leddsetninger og setningsadverb",
    "titlePt": "Orações Subordinadas & \"Ikke\" Antes do Verbo",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Aina jobbet med en rapport på kontoret i Trondheim, og hun måtte sende den til kollegaene i Bergen før lunsj. Hun skrev at hun dessverre ikke kunne levere tallene i dag, ettersom regnskapet fortsatt ikke var ferdig kontrollert. Da hun leste meldingen høyt, hørte hun at setningen lød underlig, selv om budskapet var klart. Hun visste at småordene sto feil, men hun visste ikke nøyaktig hvorfor.",
      "På norskkurset kvelden etter forklarte læreren forskjellen med et enkelt eksempel på tavlen. I en hovedsetning kan «ikke» stå etter verbet, som i «hun kan ikke levere rapporten i dag». I en leddsetning må setningsadverbene derimot komme før verbet, så «fordi hun ikke hadde kontrollert tallene» er den riktige rekkefølgen. Aina skrev regelen ned og understreket ordet leddsetning med en blå tusj.",
      "Hjemme ved kjøkkenbordet skrev hun meldingen på nytt og passet på å sette «ikke» foran verbet i begge leddsetningene. Denne gangen avsluttet hun med en vennlig hilsen og spurte kollegaene om de kunne vente til morgendagen. Hun trykket på send og fikk raskt svar fra Bergen, der lederen takket for beskjeden og bekreftet at utsettelsen gikk helt fint.",
      "I ukene som fulgte la Aina merke til regelen overalt, både i e-poster fra sjefen og i nyhetene på radioen. Når hun hørte «at han aldri hadde vært i Tromsø» eller «selv om hun ikke rakk toget», nikket hun fornøyd. Etter hvert ble det en vane å lese setningene høyt før hun sendte dem, og feilene ble langt færre enn før."
    ],
    "wordCount": 247,
    "glossary": [
      { "word": "leddsetning", "translation": "oração subordinada" },
      { "word": "hovedsetning", "translation": "oração principal" },
      { "word": "dessverre", "translation": "infelizmente" },
      { "word": "tallene", "translation": "os números" },
      { "word": "regnskapet", "translation": "a contabilidade" },
      { "word": "utsettelsen", "translation": "o adiamento" },
      { "word": "vennlig hilsen", "translation": "cumprimentos cordiais" },
      { "word": "meldingen", "translation": "a mensagem" }
    ],
    "targetWords": ["leddsetning", "ikke", "dessverre", "fordi", "ettersom", "hovedsetning"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvorfor kunne ikke Aina levere tallene samme dag?",
        "options": [
          "Fordi regnskapet ikke var ferdig kontrollert",
          "Fordi datamaskinen hennes var ødelagt",
          "Fordi kollegaene i Bergen var på ferie",
          "Fordi hun hadde glemt passordet sitt"
        ],
        "correctIndex": 0,
        "explanation": "Aina skrev at regnskapet fortsatt ikke var ferdig kontrollert, og derfor måtte leveringen vente til morgendagen."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor leste Aina meldingen høyt før hun sendte den?",
        "options": [
          "For å øve til en presentasjon",
          "Fordi hun hørte at ordstillingen lød feil",
          "For at kollegaene skulle høre stemmen hennes",
          "Fordi læreren ba hele klassen om det"
        ],
        "correctIndex": 1,
        "explanation": "Da Aina leste meldingen høyt, hørte hun at setningen lød underlig, og etterpå ble dette en fast vane før hun sendte e-poster."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «dessverre» i meldingen til Bergen?",
        "options": [
          "Heldigvis",
          "Kanskje i morgen",
          "Med beklagelse",
          "Veldig raskt"
        ],
        "correctIndex": 2,
        "explanation": "«Dessverre» uttrykker at det er beklagelig at tallene ikke kunne leveres i dag."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å annonsere et nytt norskkurs i Trondheim",
          "Å forklare hvor «ikke» skal stå i en leddsetning",
          "Å beskrive hvordan regnskap kontrolleres",
          "Å invitere kollegaene til lunsj i Bergen"
        ],
        "correctIndex": 1,
        "explanation": "Teksten følger Aina mens hun lærer at setningsadverb som «ikke» må komme før verbet i en leddsetning."
      }
    ]
  },
  "nb-b1-2": {
    "title": "Leddsetning først i setningen",
    "titlePt": "Subordinada Inicial & Inversão V2 na Principal",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Familien til Henrik planla en sommertur langs kysten på Vestlandet, og alle gledet seg til å se Geirangerfjorden. Når de reiste om morgenen, ville de ta ferga over fjorden før turistbusser fylte veiene. Selv om været var ustabilt, bestemte de seg for å reise likevel.",
      "Da de kom fram til kaien, sto det allerede mange biler i kø, men ferga hadde plass til alle. Hvis de hadde bestilt billetter på forhånd, ville de sluppet å vente, forklarte en ansatt ved billettluken. Henrik nikket og lovet at familien neste gang skulle bestille hjemmefra. Mens de ventet, kjøpte de kaffe og rundstykker i kiosken ved kaia og så på måkene som skrek over båtene.",
      "Overfarten tok omtrent en halv time, og fjorden lå speilblank mellom de bratte fjellene. Selv om skyene lå tungt over toppene, var lyset vakkert, og Henrik tok mange bilder til albumet sitt. Når man står på dekk og ser vannet glitre, glemmer man nesten alle bekymringene hjemme, sa moren hans og smilte. Barna ville gjerne se fossene ovenfra.",
      "På den andre siden av fjorden satte familien opp teltet på en liten campingplass med utsikt mot vannet. Fordi de hadde reist tidlig, fant de en fin plass i skyggen av noen bjørker. Om kvelden kokte de suppe på primusen og planla morgendagens tur til en utsiktsplass over bygda. Henrik tenkte at en setning som begynner med «når» alltid krever omvendt ordstilling etter kommaet, og han øvde høyt mens han telte."
    ],
    "wordCount": 241,
    "glossary": [
      { "word": "ferga", "translation": "a balsa" },
      { "word": "kaien", "translation": "o cais" },
      { "word": "billetter", "translation": "bilhetes" },
      { "word": "utsikt", "translation": "a vista" },
      { "word": "omvendt ordstilling", "translation": "inversão da ordem (V2)" },
      { "word": "utsiktsplass", "translation": "mirante" },
      { "word": "primusen", "translation": "o fogareiro a gás" },
      { "word": "fossene", "translation": "as cachoeiras" }
    ],
    "targetWords": ["når", "selv om", "hvis", "likevel", "ferga", "fjorden"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva gjorde familien da de kom fram til kaien?",
        "options": [
          "De satte opp teltet med en gang",
          "De ventet i kø mens de kjøpte kaffe og rundstykker",
          "De bestilte billetter til neste ferge",
          "De badet i fjorden før overfarten"
        ],
        "correctIndex": 1,
        "explanation": "Da familien kom fram, sto mange biler i kø, og mens de ventet, kjøpte de kaffe og rundstykker i kiosken."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor snakket Henrik høyt mens han telte ved teltet?",
        "options": [
          "Han øvde på regelen om omvendt ordstilling etter en leddsetning først i setningen",
          "Han lærte barna å telle til ti på norsk",
          "Han prøvde å huske hvor kald primusen var",
          "Han sang en gammel sjant for å holde varmen"
        ],
        "correctIndex": 0,
        "explanation": "Henrik tenkte at en setning som begynner med «når» krever omvendt ordstilling etter kommaet, og derfor øvde han høyt mens han telte."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «utsiktsplass» i teksten?",
        "options": [
          "Et sted med dårlig sikt",
          "En campingplass ved veien",
          "Et sted hvor man kan se langt over landskapet",
          "En parkering for turistbusser"
        ],
        "correctIndex": 2,
        "explanation": "Familien planla en tur til en utsiktsplass over bygda, altså et punkt med fin utsikt over landskapet."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å vise hvordan en setning med leddsetning først krever inversjon i hovedsetningen",
          "Å annonsere billige fergebilletter om sommeren",
          "Å forklare hvordan man pakker sekken til fjelltur",
          "Å beskrive været på Vestlandet i juli"
        ],
        "correctIndex": 0,
        "explanation": "Gjennom familiens tur viser teksten setninger som begynner med «når» og «selv om» med omvendt ordstilling etter kommaet."
      }
    ]
  },
  "nb-b1-3": {
    "title": "Passiv med -s og bli",
    "titlePt": "Voz Passiva: s-passiv vs. bli-passiv",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Den nye gangbrua over elva i Lillehammer skulle åpnes med en høytidelig seremoni på lørdag formiddag. Ordføreren ble invitert til å klippe snoren, og et lite kor fra kulturskolen skulle synge ved brufestet. Prosjektet ble fullført to uker før tiden, fordi arbeiderne hadde jobbet ekstra hardt i høstmånedene. Mange innbyggere gledet seg til å gå over brua for første gang, for den forkortet veien til skolen og sentrum betydelig.",
      "På lørdag morgen ble brua pyntet med flagg og blomster, og veien ble stengt for trafikk i noen timer. Snoren ble klippet nøyaktig klokka tolv, og applausen kunne høres over hele elvedalen. Etterpå ble det servert kaffe og kake til alle som møtte opp, mens barn løp over de nye plankene og testet rekkverket.",
      "Bli-passiv brukes til konkrete hendelser, forklarte læreren på kurset mandagen etter åpningen. «Brua ble åpnet av ordføreren» forteller om en bestemt handling på et bestemt tidspunkt. S-passiv beskriver derimot generelle regler og vaner, som «frokost serveres i første etasje» eller «rommene rengjøres hver formiddag». Begge formene har samme betydning i passiv, men de passer til ulike situasjoner i språket.",
      "Sofie, som gikk på kurset, noterte forskjellen i boken sin og skrev to egne setninger som eksempel. Hun skrev at sykkelveien ble ryddet av kommunen hver vinter, og at nye skilt ble satt opp langs elva. Da hun leste setningene høyt, skjønte hun at passiv gjorde teksten mer formell. Senere gikk hun over brua med hunden sin."
    ],
    "wordCount": 239,
    "glossary": [
      { "word": "gangbrua", "translation": "a ponte de pedestres" },
      { "word": "ordføreren", "translation": "o prefeito" },
      { "word": "snoren", "translation": "a fita" },
      { "word": "brufestet", "translation": "o pé da ponte" },
      { "word": "rekkverket", "translation": "o corrimão" },
      { "word": "plankene", "translation": "as tábuas" },
      { "word": "innbyggere", "translation": "moradores" },
      { "word": "applausen", "translation": "os aplausos" }
    ],
    "targetWords": ["ble", "passiv", "åpnes", "serveres", "rengjøres", "brua"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvem klippet snoren under åpningen av brua?",
        "options": [
          "Ingeniøren som tegnet brua",
          "Lederen for kulturskolen",
          "Ordføreren",
          "Sofie fra norskkurset"
        ],
        "correctIndex": 2,
        "explanation": "Teksten forteller at ordføreren ble invitert til å klippe snoren, og at snoren ble klippet nøyaktig klokka tolv."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor skrev Sofie egne setninger med passiv i boken sin?",
        "options": [
          "For å sende dem til kommunen",
          "For å øve og forstå forskjellen mellom bli-passiv og s-passiv",
          "For å dekorere den nye brua",
          "Fordi læreren skulle dele dem på Facebook"
        ],
        "correctIndex": 1,
        "explanation": "Sofie noterte forskjellen i boken sin og skrev to egne setninger som eksempel for å øve på passivformene."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «brufestet» i første avsnitt?",
        "options": [
          "En fest på brua om kvelden",
          "Stedet der brua møter land på hver side",
          "En bro som er stengt for trafikk",
          "Et kor som synger ved elva"
        ],
        "correctIndex": 1,
        "explanation": "Koret skulle synge ved brufestet, altså stedet der brua møter land, mens seremonien foregikk."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å protestere mot den nye brua i Lillehammer",
          "Å forklare forskjellen mellom s-passiv og bli-passiv gjennom en bruåpning",
          "Å annonsere gratis kake på lørdag",
          "Å beskrive hvordan en bro bygges fra bunnen av"
        ],
        "correctIndex": 1,
        "explanation": "Teksten bruker åpningen av gangbrua til å vise konkrete bli-passiver og generelle s-passiver med eksempler."
      }
    ]
  },
  "nb-b1-4": {
    "title": "Pluskvamperfektum (hadde + partisipp)",
    "titlePt": "Pluskvamperfektum & Sequência no Passado",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Henrik sto på kaien i Eidfjord og så nervøst på klokka, for ferga til Ulvik skulle gå om ti minutter. Heldigvis hadde han kjøpt billett på forhånd kvelden før, så han kunne kjøre rett om bord da porten åpnet. Kollegaen Ingrid hadde ringt tidligere og spurt om han rakk ferga, og han hadde svart at alt gikk etter planen. Da bommen endelig løftet seg, pustet han lettet ut og smilte til mannen i bomvakten.",
      "På kurset samme uke forklarte læreren pluskvamperfektum med nettopp denne situasjonen som eksempel. Når en handling skjedde før en annen handling i fortiden, bruker vi hadde pluss partisipp. «Han hadde kjøpt billett før ferga gikk» viser rekkefølgen klart, fordi kjøpet skjedde tidligere enn avgangen. Uten denne formen ville det vært vanskelig å vite hva som egentlig kom først i historien.",
      "Henrik øvde på tre nye setninger hjemme den kvelden, og han skrev om reisen sin fra morgenen. Han hadde våknet tidlig, hadde pakket sekken, og hadde drukket kaffe før han kjørte hjemmefra. Da han leste teksten høyt for kona si, lo de begge av hvor grundig han hadde forberedt turen. Kona hadde allerede vannet blomstene i hagen.",
      "Uken etter reiste Henrik samme vei igjen, men denne gangen var han roligere på kaien. Han visste at han hadde bestilt billett på forhånd, og han visste at Ingrid ventet ved mottakelsen i Ulvik. Da ferga la fra kai, tenkte han på regelens enkle mønster: først den tidligere handlingen med hadde, så den senere handlingen i preteritum."
    ],
    "wordCount": 248,
    "glossary": [
      { "word": "på forhånd", "translation": "antecipadamente" },
      { "word": "ferga", "translation": "a balsa" },
      { "word": "bomvakten", "translation": "o funcionário da cancela" },
      { "word": "pluskvamperfektum", "translation": "mais-que-perfeito" },
      { "word": "partisipp", "translation": "particípio" },
      { "word": "preteritum", "translation": "pretérito" },
      { "word": "avgangen", "translation": "a partida" },
      { "word": "mottakelsen", "translation": "a recepção" }
    ],
    "targetWords": ["hadde", "pluskvamperfektum", "partisipp", "før", "allerede", "ferga"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvorfor kunne Henrik kjøre rett om bord på ferga?",
        "options": [
          "Fordi han hadde kjøpt billett på forhånd",
          "Fordi bommen var ødelagt den dagen",
          "Fordi Ingrid hadde bestilt for ham",
          "Fordi han kjente mannen i bomvakten"
        ],
        "correctIndex": 0,
        "explanation": "Henrik hadde kjøpt billett på forhånd kvelden før, så han kunne kjøre rett om bord da porten åpnet."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor skrev Henrik om reisen sin hjemme den kvelden?",
        "options": [
          "For å sende den til reiseselskapet",
          "For å øve på pluskvamperfektum med egne setninger",
          "For at kona skulle lese den i avisen",
          "Fordi han hadde mistet bagasjen på ferga"
        ],
        "correctIndex": 1,
        "explanation": "Henrik øvde på setninger med hadde hjemme og skrev om reisen sin, der han hadde våknet, pakket og drukket kaffe i rekkefølge."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «partisipp» i forklaringen på kurset?",
        "options": [
          "Den mest brukte ordklassen i norsk",
          "Verbformen som står sammen med «hadde» i pluskvamperfektum",
          "Et annet ord for preteritum",
          "Navnet på en øvelse i klasserommet"
        ],
        "correctIndex": 1,
        "explanation": "Læreren forklarte at pluskvamperfektum dannes med hadde pluss partisipp, for eksempel «hadde kjøpt»."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å advare reisende mot å miste ferga i Eidfjord",
          "Å vise hvordan pluskvamperfektum angir rekkefølge i fortiden",
          "Å forklare hvordan en ferge fungerer teknisk",
          "Å invitere Ingrid på besøk til Ulvik"
        ],
        "correctIndex": 1,
        "explanation": "Teksten følger Henriks fergetur og forklarer at hadde pluss partisipp markerer en tidligere handling før en annen i fortiden."
      }
    ]
  },
  "nb-b1-5": {
    "title": "Betingelser: hvis og ville",
    "titlePt": "Condicionais Reais & Hipotéticas (Hvis / Ville)",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "På kontoret i Bergen diskuterte Henrik og Ingrid hvordan arbeidshverdagen kunne bli bedre om sommeren. Henrik sa at han ville hatt mer fleksibel arbeidstid i juni og juli, hvis ledelsen hadde tillatt det. Ingrid smilte og svarte at hun ville ha begynt tidligere om morgenen, dersom bussen hadde kjørt oftere.",
      "Læreren på norskkurset skrev to setninger på tavlen for klassen. «Hvis jeg har tid i morgen, baker jeg rundstykker» beskriver en handling som kan skje i virkeligheten. «Hvis jeg hadde hatt bedre tid i morges, ville jeg ha bakt rundstykker» er derimot en drøm om fortiden som aldri skjedde. Klassen gjentok eksemplene høyt, og Sofie forsto endelig hvorfor «ville» aldri står inne i selve hvis-setningen.",
      "Etter kurset gikk Sofie hjem og skrev et nytt avsnitt til dagboken sin om sommerplanene. Hvis været blir fint i juli, reiser vi til Lofoten med bil, skrev hun i nåtid fordi turen fremdeles var mulig. Men hvis vi hadde spart penger hele vinteren, ville vi ha leid en hytte ved sjøen, tilføyde hun og sukket litt. Hun visste at de måtte velge enkelt i år.",
      "Neste morgen delte Sofie teksten med Henrik på kontoret, og han leste den med interesse. Han mente at hennes ville-setning var helt korrekt, fordi handlingen hørte til fortiden. Ingrid la til at hvis alle på kontoret ville ha sommerfri i samme uke, måtte de planlegge tidlig. På vei hjem tenkte Sofie at betingelser egentlig handlet om to ting: hva som kan skje, og hva man gjerne skulle ha gjort."
    ],
    "wordCount": 250,
    "glossary": [
      { "word": "fleksibel arbeidstid", "translation": "horário de trabalho flexível" },
      { "word": "dersom", "translation": "caso, se" },
      { "word": "rundstykker", "translation": "pãezinhos" },
      { "word": "ledelsen", "translation": "a direção" },
      { "word": "dagboken", "translation": "o diário" },
      { "word": "hytte", "translation": "cabana" },
      { "word": "virkeligheten", "translation": "a realidade" },
      { "word": "betingelser", "translation": "condicionais" }
    ],
    "targetWords": ["hvis", "ville", "hadde", "dersom", "betingelser", "fleksibel"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva ville Henrik ha hatt om sommeren på kontoret?",
        "options": [
          "En ny datamaskin til avdelingen",
          "Mer fleksibel arbeidstid i juni og juli",
          "Fri hver fredag hele året",
          "En kantine med gratis lunsj"
        ],
        "correctIndex": 1,
        "explanation": "Henrik sa at han ville hatt mer fleksibel arbeidstid i juni og juli, hvis ledelsen hadde tillatt det."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor sukket Sofie da hun skrev om hytten ved sjøen?",
        "options": [
          "Fordi hun hadde mistet nøkkelen til hytten",
          "Fordi familien måtte velge det enklere alternativet i år",
          "Fordi været i Lofoten var for kaldt",
          "Fordi dagboken hennes var full"
        ],
        "correctIndex": 1,
        "explanation": "Sofie skrev at de ville ha leid en hytte hvis de hadde spart penger, men familien måtte velge det enklere alternativet og reise med bil i år."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «dersom» i Ingrids svar på kontoret?",
        "options": [
          "Selv om det regner",
          "Hvis, under en bestemt forutsetning",
          "Etter at bussen har gått",
          "Fordi alle er enige"
        ],
        "correctIndex": 1,
        "explanation": "Ingrid sa at hun ville ha begynt tidligere dersom bussen hadde kjørt oftere, altså hvis den forutsetningen var oppfylt."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å søke ny jobb i Bergen før sommeren",
          "Å vise forskjellen mellom virkelige og hypotetiske betingelser med hvis og ville",
          "Å planlegge en feriereise til Lofoten",
          "Å kritisere ledelsen på kontoret"
        ],
        "correctIndex": 1,
        "explanation": "Teksten kontrasterer betingelser som kan skje i nåtid med hypotetiske ville-setninger om fortiden gjennom eksempler fra kontoret og kurset."
      }
    ]
  },
  "nb-b1-6": {
    "title": "Relativsetninger uten som & preposisjoner",
    "titlePt": "Omissão de \"Som\" & Relativas com Preposição",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Ingrid inviterte vennene sine på middag fredag kveld, og hun valgte et lite sted i nærheten av sentrum i Bergen. Stedet de spiste på i går kveld, hadde en meny som varierer hver uke etter sesongen. Ingrid bestilte fiskesuppe, mens venninnen hennes valgte en salat med reker og avocado. Retten hun valgte, ble dagens høydepunkt ved bordet.",
      "På norskkurset dagen etter forklarte læreren at «som» kan droppes når det er objekt i relativsetningen. «Stedet vi spiste på» trenger ikke ordet «som», fordi stedet er noe vi spiste på, ikke den som spiste. Søsteren hun snakket om i går, bor i Stavanger og studerer medisin der. Preposisjonen står ofte igjen til slutt når vi utelater «som».",
      "Ingrid øvde hjemme med tre setninger om turen til Flåm som hun og familien tok i sommer. Byen hun bodde i før, ligger ved en fjord, og huset de leide der, lå helt nede ved vannet. Hun skrev setningene i boken sin og leste dem høyt for katten på sofaen. Etter hvert kjentes rekkefølgen naturlig, og hun sluttet å tenke så nøye over hvert ord.",
      "Helgen etter tok Ingrid med seg vennene tilbake til den samme restauranten, og de bestilte bord ved vinduet. Denne gangen la hun merke til at servitøren anbefalte en ny rett fra menyen, og alle smilte. På vei hjem sa venninnen at setningen om stedet i går hadde vært ukens morsomste øvelse. Ingrid lo og svarte at norsk egentlig var litt som et puslespill man legger på kjøkkenbordet."
    ],
    "wordCount": 247,
    "glossary": [
      { "word": "restauranten", "translation": "o restaurante" },
      { "word": "menyen", "translation": "o cardápio" },
      { "word": "sesongen", "translation": "a estação" },
      { "word": "fiskesuppe", "translation": "sopa de peixe" },
      { "word": "reker", "translation": "camarões" },
      { "word": "puslespill", "translation": "quebra-cabeça" },
      { "word": "servitøren", "translation": "o garçom" },
      { "word": "søsteren", "translation": "a irmã" }
    ],
    "targetWords": ["som", "spiste", "i går", "relativsetningen", "menyen", "høydepunkt"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva hadde stedet Ingrid valgte, og som de spiste på?",
        "options": [
          "En meny som varierer hver uke",
          "En stor hage med mange bord",
          "Et eget rom for store selskaper",
          "En kokk som kun lager pizza"
        ],
        "correctIndex": 0,
        "explanation": "Teksten forteller at stedet de spiste på i går kveld, hadde en meny som varierer hver uke etter sesongen."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor står preposisjonen igjen til slutt i «stedet vi spiste på»?",
        "options": [
          "Fordi læreren ikke liker lange setninger",
          "Fordi «som» er utelatt når stedet er objekt, og preposisjonen står igjen",
          "Fordi restauranten ligger langt fra sentrum",
          "Fordi Ingrid skrev setningen feil med vilje"
        ],
        "correctIndex": 1,
        "explanation": "Læreren forklarte at «som» kan droppes når det er objekt, og at preposisjonen ofte står igjen til slutt i setningen."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «høydepunkt» om retten Ingrid valgte?",
        "options": [
          "Det dyreste på menyen",
          "Det beste og mest minneverdige ved måltidet",
          "Retten som tok lengst å lage",
          "En rett som kun serveres ved vinduet"
        ],
        "correctIndex": 1,
        "explanation": "Retten Ingrid valgte, ble kalt dagens høydepunkt ved bordet, altså måltidets beste øyeblikk."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å annonsere en ny restaurant i Bergen",
          "Å vise hvordan «som» kan utelates i relativsetninger med preposisjon",
          "Å beskrive ingrediensene i en fiskesuppe",
          "Å invitere leseren på middag fredag kveld"
        ],
        "correctIndex": 1,
        "explanation": "Gjennom middagen og kurset viser teksten relativsetninger uten «som», der preposisjonen står igjen til slutt."
      }
    ]
  },
  "nb-b1-7": {
    "title": "Selv om, til tross for & for at",
    "titlePt": "Concessão & Finalidade: Selv om, Til tross for, For å / For at",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Styret for byfesten i Stavanger hadde et viktig møte om billettprisene til sommerens festival. Til tross for høy etterspørsel ønsket de å holde prisene stabile, for at flest mulig skulle kunne delta. Lederen Ingrid forklarte at festivalen tilhørte alle innbyggerne, også dem med liten lønn. Selv om mange artister var dyre i år, nektet styret å øke prisene betydelig.",
      "På kurset øvde klassen på forskjellen mellom «for å» og «for at» med egne setninger. «For å delta» bruker infinitiv når subjektet er det samme, mens «for at flest mulig skal kunne delta» har et nytt subjekt. Læreren skrev begge formene på tavlen, og Sofie noterte dem nøye i boken sin. Hun øvde høyt sammen med naboen på pulten til alle stoppet for å le.",
      "Etter møtet skrev Ingrid et brev til avisen der hun begrunnet avgjørelsen for publikum. Til tross for økte kostnader for scene og lyd, valgte styret å satse på lave priser. Selv om noen mente at festivalen burde tjene mer penger, ville styret at familier skulle ha råd til å komme. Brevet innledet hun med en vennlig hilsen og avsluttet med en invitasjon til hele byen.",
      "I juni ble festivalen en suksess med fulle gater og glade folk. Barn lekte ved havnen mens foreldrene lyttet til musikk fra hovedscenen i parken. Ingrid sto ved inngangen og delte ut programmer, og hun smilte til hver gjest som kom. Senere skrev hun i dagboken at beslutningen om prisene hadde vært riktig, selv om arbeidet hadde vært tungt."
    ],
    "wordCount": 248,
    "glossary": [
      { "word": "byfesten", "translation": "a festa da cidade" },
      { "word": "billettprisene", "translation": "os preços dos ingressos" },
      { "word": "etterspørsel", "translation": "a demanda" },
      { "word": "innbyggerne", "translation": "os moradores" },
      { "word": "begrunnet", "translation": "justificou" },
      { "word": "beslutningen", "translation": "a decisão" },
      { "word": "programmer", "translation": "programas do festival" },
      { "word": "hovedscenen", "translation": "o palco principal" }
    ],
    "targetWords": ["til tross for", "selv om", "for at", "for å", "etterspørsel", "delta"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvorfor ville styret holde billettprisene stabile?",
        "options": [
          "For at artister skulle tjene mer",
          "For at flest mulig skulle kunne delta på festivalen",
          "Fordi loven hindret høyere priser",
          "Fordi ingen ville kjøpe billetter i år"
        ],
        "correctIndex": 1,
        "explanation": "Styret ønsket å holde prisene stabile, for at flest mulig skulle kunne delta på festivalen, også familier med liten lønn."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor skrev Ingrid et brev til avisen etter møtet?",
        "options": [
          "For å klage på de høye artistprisene",
          "For å begrunne avgjørelsen om prisene for publikum",
          "For å søke penger til en ny scene",
          "For å invitere styret på middag"
        ],
        "correctIndex": 1,
        "explanation": "Etter møtet skrev Ingrid et brev til avisen der hun begrunnet avgjørelsen om stabile priser for publikum."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «etterspørsel» i første avsnitt?",
        "options": [
          "Et brev til styret",
          "Hvor mange som ønsker billetter",
          "Prisen på scenen og lyden",
          "Et møte med artistene"
        ],
        "correctIndex": 1,
        "explanation": "Teksten sier at det var høy etterspørsel, altså mange som ønsket å komme, men styret ville likevel holde prisene stabile."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare forskjellen mellom selv om, til tross for og for at gjennom en festival",
          "Å annonsere sommerfestivalen i Stavanger",
          "Å kritisere dyre artister i Norge",
          "Å lære leseren å skrive brev til avisen"
        ],
        "correctIndex": 0,
        "explanation": "Teksten vever styringsvedtaket og kursets øvelser sammen for å vise concessive og finale uttrykk i bruk."
      }
    ]
  },
  "nb-b1-8": {
    "title": "Derfor, fordi og likevel",
    "titlePt": "Conectivos: Derfor vs. Fordi & Likevel",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Henrik skulle reise til Ålesund med toget for å besøke søsteren sin i helgen. Fordi det hadde snødd kraftig hele natten, ble toget innstilt på grunn av snø på sporet. Derfor måtte alle passasjerene ta buss i stedet, selv om turen ble langt lengre enn planlagt. Henrik sukket litt, for han hadde gledet seg til å se fjorden fra togvinduet.",
      "På bussen satt han ved siden av en eldre dame som fortalte at hun reiste samme vei hver måned. Mange er skeptiske til nye avgifter, fordi hverdagen allerede er dyr, sa hun og smilte. Likevel viser erfaringen at slike tiltak kan redusere biltrafikken i byene, la hun til. Henrik nikket, for han husket diskusjonen i klassen om bompenger og kollektivtransport.",
      "Da bussen endelig nådde Ålesund, skinte solen over fjorden, og stemningen blant passasjerene var god likevel. Søsteren sto på stasjonen med en termos kaffe og ventet spent på broren sin. Fordi turen hadde tatt fire timer ekstra, var de begge sultne og glade da de møttes. Senere den kvelden spiste de vafler sammen og lo av hele den lange reisen.",
      "På kurset uken etter øvde klassen på bindeordene med hens historie som eksempel. «Fordi» forklarer årsaken i en leddsetning, mens «derfor» trekker konsekvensen i en hovedsetning. «Likevel» viser kontrast, som når stemningen var god likevel til tross for forsinkelsen. Sofie skrev tre setninger i boken sin om sin egen tur til toget, og læreren roste henne for de gode eksemplene."
    ],
    "wordCount": 240,
    "glossary": [
      { "word": "innstilt", "translation": "cancelado" },
      { "word": "passasjerene", "translation": "os passageiros" },
      { "word": "bompenger", "translation": "pedágios urbanos" },
      { "word": "forsinkelsen", "translation": "o atraso" },
      { "word": "spor", "translation": "trilhas" },
      { "word": "vafler", "translation": "waffles" },
      { "word": "termos", "translation": "garrafa térmica" },
      { "word": "stasjonen", "translation": "a estação" }
    ],
    "targetWords": ["derfor", "fordi", "likevel", "snø", "toget", "passasjerene"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvorfor ble toget til Ålesund innstilt?",
        "options": [
          "Fordi Henrik kom for sent til stasjonen",
          "På grunn av snø på sporet etter kraftig snøfall",
          "Fordi søsteren hans hadde avlyst besøket",
          "Fordi bussen var billigere den dagen"
        ],
        "correctIndex": 1,
        "explanation": "Fordi det hadde snødd kraftig hele natten, ble toget innstilt på grunn av snø på sporet."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor var stemningen god blant passasjerene til tross for turen?",
        "options": [
          "Fordi de alle skulle besøke samme familie",
          "Fordi bussen ankom i strålende sol og ventetiden ble delt med hyggelige folk",
          "Fordi toget kom tilbake en time senere",
          "Fordi ingen visste at turen var forsinket"
        ],
        "correctIndex": 1,
        "explanation": "Da bussen nådde Ålesund, skinte solen over fjorden, og stemningen var god likevel etter den lange turen."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «innstilt» om toget?",
        "options": [
          "Forsinket med ti minutter",
          "Kjørt med dobbel hastighet",
          "Avlyst og ikke gjennomført",
          "Fylt opp med ekstra passasjerer"
        ],
        "correctIndex": 2,
        "explanation": "Henriks tog ble innstilt på grunn av snø, så passasjerene måtte ta buss i stedet."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å vise bruken av fordi, derfor og likevel gjennom en forsinket togtur",
          "Å protestere mot bussrutene i Ålesund",
          "Å forklare hvordan snø ryddes fra togspor",
          "Å reklamere for tog til Ålesund"
        ],
        "correctIndex": 0,
        "explanation": "Henriks reise og påfølgende kursøvelse demonstrerer årsak, konsekvens og kontrast med fordi, derfor og likevel."
      }
    ]
  },
  "nb-b1-9": {
    "title": "Jobbintervju og karriere",
    "titlePt": "Entrevista de Emprego & Experiência Profissional",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Sofie søkte på en stilling som rådgiver ved et kontor i Oslo, og hun ble innkalt til intervju torsdag. Stillingen krevde relevant utdanning, gode norskkunnskaper og evne til å jobbe selvstendig. Hun hadde studert ved universitetet i Bergen og jobbet to år i en liten kommune før hun flyttet østover. Kvelden før øvde hun på svarene sammen med vennen Ingrid hjemme på kjøkkenet.",
      "Velkommen til intervju, sa personalsjefen og ba Sofie fortelle litt om seg selv og erfaringen sin. Kan du beskrive hvordan du håndterer stress og stramme tidsfrister, spurte han vennlig. Sofie svarte rolig at hun laget lister, prioriterte oppgavene og ba om hjelp i god tid når arbeidet hopet seg opp. Hun nevnte også at hun likte å samarbeide og lære av kollegene sine.",
      "Intervjuet varte i førti minutter, og spørsmålene handlet om erfaring, lønn og når hun kunne begynne. Sofie spurte tilbake om stillingens ansvar og om kontoret hadde fleksibel arbeidstid om sommeren. Personalsjefen smilte og forklarte at teamet besto av seks rådgivere med ulik bakgrunn. Han takket henne for besøket og lovet svar innen en uke.",
      "På toget hjem tenkte Sofie at nervøsiteten hadde forsvunnet så snart samtalen begynte for alvor. Hun hadde forberedt eksempler fra den forrige jobben sin og lyttet nøye til hvert spørsmål. Noen dager senere ringte kontoret og ba henne komme på et nytt møte med lederen. Sofie smilte bredt da hun forsto at drømmejobben kanskje snart ble hennes egen hverdag."
    ],
    "wordCount": 239,
    "glossary": [
      { "word": "stillingen", "translation": "a vaga" },
      { "word": "erfaringen", "translation": "a experiência" },
      { "word": "personalsjefen", "translation": "o gerente de RH" },
      { "word": "tidsfrister", "translation": "prazos" },
      { "word": "utdanning", "translation": "formação" },
      { "word": "søkte", "translation": "candidatou-se" },
      { "word": "samtalen", "translation": "a conversa" },
      { "word": "prioriterte", "translation": "priorizou" }
    ],
    "targetWords": ["intervju", "stilling", "erfaring", "selvstendig", "stress", "kollegene"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvilken stilling søkte Sofie på i Oslo?",
        "options": [
          "En stilling som rådgiver",
          "En stilling som bussjåfør",
          "En stilling som regnskapsfører",
          "En stilling som lærer på barneskolen"
        ],
        "correctIndex": 0,
        "explanation": "Sofie søkte på en stilling som rådgiver ved et kontor i Oslo og ble innkalt til intervju torsdag."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor ble Sofie roligere under intervjuet?",
        "options": [
          "Fordi personalsjefen ga henne kaffe og kake",
          "Fordi hun hadde forberedt eksempler og samtalen kom i gang",
          "Fordi intervjuet varte kortere enn planlagt",
          "Fordi vennen Ingrid svarte for henne"
        ],
        "correctIndex": 1,
        "explanation": "På toget hjem tenkte Sofie at nervøsiteten hadde forsvunnet så snart samtalen begynte, særlig fordi hun hadde forberedt eksempler."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «selvstendig» om arbeidet i stillingsannonsen?",
        "options": [
          "Å jobbe alene uten støtte fra andre",
          "Å jobbe kun om sommeren",
          "Å alltid ha fri på fredager",
          "Å lede hele kontoret alene"
        ],
        "correctIndex": 0,
        "explanation": "Stillingen krevde evne til å jobbe selvstendig, altså å kunne utføre oppgaver på egen hånd."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å annonsere en ledig rådgiverstilling i Oslo",
          "Å følge Sofie gjennom et jobbintervju fra forberedelse til svar",
          "Å kritisere stramme tidsfrister på norske kontorer",
          "Å forklare hvordan man skriver en søknad"
        ],
        "correctIndex": 1,
        "explanation": "Teksten skildrer Sofies søknad, forberedelse med Ingrid og selve intervjuet med personalsjefen."
      }
    ]
  },
  "nb-b1-10": {
    "title": "Klage og forbrukerrettigheter",
    "titlePt": "Reclamações, Suporte & Direitos do Consumidor",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Henrik bestilte et par hodetelefoner på nettet, og bestillingen skulle bli levert på tirsdag i forrige uke. Pakken kom aldri fram, og etter fire dager skrev han en høflig e-post til kundeservice. Han forklarte at bestilling nummer åttatusenått hundreogtotrettito ennå ikke hadde ankommet, og han ba om en oppdatering eller refusjon. Hele meldingen avsluttet han med vennlig hilsen og fullt navn.",
      "Kundeservice svarte neste morgen og beklaget forsinkelsen med en hjertelig unnskyldning. De forklarte at pakken lå på et lager i Drammen og ville bli sendt samme kveld med ny transport. Henrik fikk også et nytt sporingsnummer som han kunne følge på telefonen sin. Han svarte høflig tilbake og takket for rask hjelp, selv om han fortsatt var litt irritert.",
      "I norsktimen øvde klassen på å skrive klager med høflig, men fast tone. Læreren understreket at en god klage inneholder fakta, bestillingsnummer og et klart ønske om løsning. Sofie skrev et eksempel om en ødelagt lampe hun hadde kjøpt i januar. Hun ba først om reparasjon, og som alternativ ba hun om pengene tilbake.",
      "To dager senere sto pakken på trappen hjemme hos Henrik, og hodetelefonene fungerte perfekt. Lyden på begge sidene var klar, og batteriet varte lenge uten lading. Henrik sendte en kort takk til kundeservice og skrev at saken nå var løst. I dagboken noterte han at en høflig klage med alle fakta virket bedre enn å rope i telefonen."
    ],
    "wordCount": 232,
    "glossary": [
      { "word": "kundeservice", "translation": "atendimento ao cliente" },
      { "word": "bestillingen", "translation": "o pedido" },
      { "word": "refusjon", "translation": "reembolso" },
      { "word": "sporingsnummer", "translation": "código de rastreio" },
      { "word": "hodetelefonene", "translation": "os fones de ouvido" },
      { "word": "pakken", "translation": "o pacote" },
      { "word": "reparasjon", "translation": "o reparo" },
      { "word": "unnskyldning", "translation": "desculpa" }
    ],
    "targetWords": ["klage", "kundeservice", "bestilling", "refusjon", "pakken", "høflig"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva ba Henrik om i e-posten til kundeservice?",
        "options": [
          "En gratis ekstra pakke med hodetelefoner",
          "En oppdatering om leveringen eller refusjon",
          "Rabatt på neste bestilling i butikken",
          "Besøk av en tekniker hjemme hos ham"
        ],
        "correctIndex": 1,
        "explanation": "Henrik ba om en oppdatering eller refusjon fordi pakken ennå ikke hadde ankommet etter fire dager."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor fungerte Henriks klage godt, ifølge teksten?",
        "options": [
          "Fordi han skrev med store bokstaver i emnet",
          "Fordi den var høflig, men fast og inneholdt alle fakta",
          "Fordi han truet med å slutte å handle der",
          "Fordi han sendte klagen til avisen"
        ],
        "correctIndex": 1,
        "explanation": "Læreren understreket at en god klage inneholder fakta og et klart ønske, og Henriks høflige melding fikk rask hjelp."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «refusjon» i Henriks e-post?",
        "options": [
          "En ny pakke gratis",
          "Pengene tilbake for varen",
          "En unnskyldning på papir",
          "Et sporingsnummer til pakken"
        ],
        "correctIndex": 1,
        "explanation": "Henrik ba om oppdatering eller refusjon, altså pengene tilbake dersom pakken ikke kunne leveres."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å selge hodetelefoner på nettet til redusert pris",
          "Å vise hvordan en høflig, faktabasert klage løser et leveringsproblem",
          "Å kritisere transporten i Drammen",
          "Å annonsere norskkurs om forbrukerrettigheter"
        ],
        "correctIndex": 1,
        "explanation": "Teksten følger Henriks klage fra bestilling til løsning og fremhever høflig tone med bestillingsnummer og klart ønske."
      }
    ]
  },
  "nb-b1-11": {
    "title": "Indirekte tale og spørsmål",
    "titlePt": "Perguntas Indiretas & Discurso Relatado",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Henrik sto i resepsjonen på kontoret i Oslo da telefonen ringte fra vennen Ingrid. Hun lurte på om han kunne ta med seg rapporten til møtet klokka ni. Han svarte at han allerede hadde lagt den i vesken og skulle komme om ti minutter. Da han la på, smilte han, for samtalen hadde gått akkurat som planlagt den morgenen.",
      "På kurset forklarte læreren forskjellen mellom direkte og indirekte tale med enkle eksempler. «Kan du ta med rapporten?» blir indirekte «hun spurte om han kunne ta med rapporten». Etter «om» og «at» står subjektet før verbet i norsk, akkurat som i en vanlig leddsetning. Sofie noterte mønsteret og øvde på to setninger sammen med sidemannen sin i klassen.",
      "Sjefen spurte om alle hadde fått invitasjonen til møtet, og hun sa at møtet startet klokka ni. Henrik nikket og bekreftet at både han og kollegaene hadde lest e-posten nøye. Da de satte seg i møterommet, visste han at rapporten lå øverst i vesken hans. Ingrid nikket fornøyd fra den andre enden av bordet.",
      "Etter kurset gikk Henrik hjem og skrev en melding til søsteren sin om den nye regelen. Han fortalte at læreren hadde forklart forskjellen med eksempler fra hverdagen på kontoret. Søsteren svarte at hun kjente igjen mønsteret fra nyhetene på radioen hver morgen. Henrik la telefonen på bordet og tenkte at indirekte tale egentlig var lett når man husket ordstillingen i leddsetningen."
    ],
    "wordCount": 232,
    "glossary": [
      { "word": "resepsjonen", "translation": "a recepção" },
      { "word": "rapporten", "translation": "o relatório" },
      { "word": "invitasjonen", "translation": "o convite" },
      { "word": "møterommet", "translation": "a sala de reuniões" },
      { "word": "ordstillingen", "translation": "a ordem das palavras" },
      { "word": "samtalen", "translation": "a conversa" },
      { "word": "vesken", "translation": "a bolsa" },
      { "word": "mønsteret", "translation": "o padrão" }
    ],
    "targetWords": ["indirekte", "spurte", "om", "at", "leddsetning", "rapporten"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva lurte Ingrid på da hun ringte Henrik?",
        "options": [
          "Om han kunne ta med rapporten til møtet",
          "Om han ville bli med på lunsj etter møtet",
          "Om kontoret var åpent på lørdag",
          "Om han hadde sett nøklene hennes"
        ],
        "correctIndex": 0,
        "explanation": "Ingrid lurte på om Henrik kunne ta med seg rapporten til møtet klokka ni, og han svarte at den lå i vesken."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor skrev Henrik en melding til søsteren sin etter kurset?",
        "options": [
          "For å be henne kjøpe rapporten på kontoret",
          "For å fortelle om den nye regelen for indirekte tale",
          "For å invitere henne til møtet klokka ni",
          "Fordi telefonen hennes var ødelagt"
        ],
        "correctIndex": 1,
        "explanation": "Etter kurset fortalte Henrik søsteren at læreren hadde forklart forskjellen mellom direkte og indirekte tale med eksempler fra hverdagen."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «møterommet» i teksten?",
        "options": [
          "Rommet der man tar telefoner",
          "Rommet der møtet finner sted",
          "Et rom ved resepsjonen",
          "Sjefens private kontor"
        ],
        "correctIndex": 1,
        "explanation": "Da kollegaene satte seg i møterommet, begynte det planlagte møtet med rapporten fra Ingrid."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å annonsere et møte klokka ni på kontoret",
          "Å vise hvordan direkte spørsmål blir til indirekte tale med om og at",
          "Å beskrive hvordan en resepsjon fungerer",
          "Å invitere søsteren til et nytt norskkurs"
        ],
        "correctIndex": 1,
        "explanation": "Gjennom Henriks telefonsamtale og kurset viser teksten indirekte spørsmål og påstander med riktig ordstilling."
      }
    ]
  },
  "nb-b1-12": {
    "title": "Partikkelverb og sammensatte verb",
    "titlePt": "Verbos com Partícula vs. Prefixos Unidos",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Ingrid satt på biblioteket i Bergen og leste en vanskelig tekst til norskkurset sitt. Når du møter et nytt ord, bør du slå det opp og skrive ned et eksempel, hadde læreren sagt. Hun slo opp ordet «utsette» i ordboken og noterte at det betydde å flytte noe til en senere tid. Etterpå lukket hun boken og lovet seg selv at hun ikke skulle gi opp om hun glemte ordet første gang.",
      "Uken etter lærte klassen forskjellen mellom partikkelverb og sammensatte verb sammen. «Skrive under» og «underskrive» betyr det samme, men partikkelen kan skilles fra verbet i setningen. «Hun skrev under på kontrakten» er naturlig, mens «hun underskrev kontrakten» holder verbet samlet. Læreren skrev begge formene på tavlen, og elevene gjentok dem høyt med forskjellige setninger.",
      "Hjemme øvde Ingrid på tre nye partikkelverb i notatboken sin etter middag. Hun skrev at hun slår av lyset før hun går ut, og at hun legger nøkkelen tilbake på plassen sin. Deretter skrev hun en setning om å gi opp treningen, men krysset den ut. Hun ville nemlig ikke gi opp, selv om teksten på biblioteket hadde vært tung å lese.",
      "På kurset neste mandag fortalte Ingrid klassen om ordene hun hadde slått opp i helgen. Sidemannen hennes skrev under på en øvelse om partikkelverb og viste den stolt til læreren. Ingrid lo og sa at hun nå forsto hvorfor noen verb splittes og andre holdes sammen. Da hun gikk hjem, slo hun av lyset på gangen og la nøkkelen på plass."
    ],
    "wordCount": 249,
    "glossary": [
      { "word": "ordboken", "translation": "o dicionário" },
      { "word": "kontrakten", "translation": "o contrato" },
      { "word": "partikkelverb", "translation": "verbos com partícula" },
      { "word": "notatboken", "translation": "o caderno" },
      { "word": "treningen", "translation": "o treino" },
      { "word": "biblioteket", "translation": "a biblioteca" },
      { "word": "gangen", "translation": "o corredor" },
      { "word": "øvelse", "translation": "exercício" }
    ],
    "targetWords": ["slo opp", "gi opp", "utsette", "underskrive", "partikkelverb", "skrive under"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva gjorde Ingrid da hun møtte ordet «utsette» på biblioteket?",
        "options": [
          "Hun spurte sidemannen om betydningen",
          "Hun slo det opp i ordboken og noterte betydningen",
          "Hun byttet ut teksten med en lettere bok",
          "Hun sendte ordet til læreren på e-post"
        ],
        "correctIndex": 1,
        "explanation": "Ingrid slo opp ordet «utsette» i ordboken og noterte at det betydde å flytte noe til en senere tid."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor krysset Ingrid ut setningen om å gi opp treningen?",
        "options": [
          "Fordi hun allerede hadde sluttet på treningen",
          "Fordi hun ikke ville gi opp, selv om teksten var tung",
          "Fordi læreren hadde forbudt setningen i klassen",
          "Fordi notatboken hennes var full av setninger"
        ],
        "correctIndex": 1,
        "explanation": "Ingrid skrev en setning om å gi opp treningen, men krysset den ut fordi hun ikke ville gi opp."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr partikkelverb i teksten?",
        "options": [
          "Verb som alltid står alene i setningen",
          "Verb med en partikkel som kan skilles fra verbet",
          "Verb som kun brukes i skriftlige kontrakter",
          "Verb med det samme ordet i alle tider"
        ],
        "correctIndex": 1,
        "explanation": "Teksten forklarer at partikkelen i verb som «skrive under» kan skilles fra verbet, i motsetning til «underskrive»."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å vise forskjellen mellom partikkelverb og sammensatte verb gjennom Ingrids øvelser",
          "Å annonsere en ny ordbok på biblioteket i Bergen",
          "Å forklare hvordan kontrakter underskrives korrekt",
          "Å overbevise leseren om å slutte med trening"
        ],
        "correctIndex": 0,
        "explanation": "Ingrids arbeid på biblioteket og hjemme illustrerer partikkelverb som «slå opp» og «gi opp» mot sammensatte «underskrive»."
      }
    ]
  },
  "nb-b1-13": {
    "title": "Dugnad, tillit og friluftsliv",
    "titlePt": "Cultura Norueguesa: Dugnad & Friluftsliv",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Styret i Ingrids borettslag inviterte til høstdugnad søndag klokka tolv på tunet. De skulle rydde sykkelboden og vaske fellesarealene før vinteren kom til byen. Kaffe og boller ble servert klokka fjorten til alle som hadde hjulpet til. Etterpå ville barna grille pølser i sola mens foreldrene malte det gamle gjerdet ved porten.",
      "Henrik, som nettopp hadde flyttet inn i leiligheten på hjørnet, møtte opp med hansker og en rive. Han hadde raket løv hele formiddagen og kjent at fellesskapet på tunet var helt spesielt. Naboene hilste varmt på ham og forklarte hvor verktøyene lå i boden bak blokken. Snart jobbet alle side om side, og latteren hørtes fra balkongene hele ettermiddagen.",
      "På norskkurset mandagen etter snakket klassen om ordet dugnad og hvorfor det betydde så mye i Norge. Læreren forklarte at dugnad bygger tillit og samhold fordi alle melder seg frivillig uten lønn. Friluftsliv er en annen viktig verdi, der folk søker ut i naturen for ro og helse. Sofie noterte begge ordene og skrev at hun elsket å gå tur i skogen etter jobb.",
      "Uken etter gikk Henrik tur med Ingrid i marka over byen, og hun viste ham en sti langs elven. De drakk kaffe fra termos mens de så på fjorden langt under oss. Henrik sa at dugnaden hadde gitt ham nye venner på bare én søndag. Ingrid smilte og svarte at tillit vokser når folk møtes ute, både på tunet og blant trærne."
    ],
    "wordCount": 237,
    "glossary": [
      { "word": "borettslag", "translation": "condomínio" },
      { "word": "sykkelboden", "translation": "o bicicletário" },
      { "word": "fellesarealene", "translation": "as áreas comuns" },
      { "word": "samhold", "translation": "coesão" },
      { "word": "friluftsliv", "translation": "vida ao ar livre" },
      { "word": "tunet", "translation": "o pátio interno" },
      { "word": "høstdugnad", "translation": "mutirão de outono" },
      { "word": "tillit", "translation": "confiança" }
    ],
    "targetWords": ["dugnad", "tillit", "friluftsliv", "fellesskap", "samhold", "frivillig"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva skulle beboerne gjøre under høstdugnaden på tunet?",
        "options": [
          "Male leilighetene innvendig i blokken",
          "Rydde sykkelboden og vaske fellesarealene",
          "Bygge et nytt gjerde langs veien",
          "Grille pølser til hele nabolaget"
        ],
        "correctIndex": 1,
        "explanation": "Styret inviterte til høstdugnad der de skulle rydde sykkelboden og vaske fellesarealene før vinteren."
      },
      {
        "kind": "inference",
        "prompt": "Hva forsto Henrik etter dugnaden og turen i marka?",
        "options": [
          "At han burde flytte tilbake til byen",
          "At tillit vokser når folk møtes, både på dugnad og i naturen",
          "At verktøyene i boden var ødelagte",
          "At Ingrid ikke likte å gå tur i marka"
        ],
        "correctIndex": 1,
        "explanation": "Henrik sa at dugnaden hadde gitt ham nye venner, og Ingrid svarte at tillit vokser når folk møtes ute."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «dugnad» ifølge læreren på kurset?",
        "options": [
          "Betalt arbeid for kommunen",
          "Frivillig felles arbeid uten lønn som bygger tillit",
          "En fest kun for styret i borettslaget",
          "En tur i marka med termoskaffe"
        ],
        "correctIndex": 1,
        "explanation": "Læreren forklarte at dugnad bygger tillit og samhold fordi alle melder seg frivillig uten lønn."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å annonsere høstdugnad i Ingrids borettslag",
          "Å forklare dugnad og friluftsliv som norske verdier gjennom en flytting",
          "Å kritisere styret for å kreve gratis arbeid",
          "Å beskrive hvordan gjerder males før vinteren"
        ],
        "correctIndex": 1,
        "explanation": "Teksten følger Henrik fra dugnad til skogstur for å forklare fellesskap, tillit og friluftsliv i norsk kultur."
      }
    ]
  },
  "nb-b1-14": {
    "title": "Jo ... desto & pågående handling",
    "titlePt": "Correlação & Continuidade: Jo ... desto / Holde på med",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Forskning viser at jo lengre pauser man tar fra skjermen, desto bedre konsentrasjon får man når man holder på med krevende arbeid. Ingrid leste artikkelen på toget hjem fra kontoret og nikket anerkjennende. Hun hadde sittet foran datamaskinen hele formiddagen uten å reise seg fra stolen. Nå visste hun at hun trengte luft og bevegelse før hun kunne lese videre.",
      "På kurset forklarte læreren mønsteret jo ... desto med to enkle setninger på tavlen. «Jo sterkere kaffen er, desto bedre våkner jeg» fikk hele klassen til å le høyt. «Hva holder du på med?» er en naturlig måte å spørre om en pågående handling på norsk. Henrik øvde på spørsmålet sammen med sidemannen mens de drakk morgenkaffe i pausen.",
      "Hjemme sto Henrik på kjøkkenet og laget kaffe da telefonen ringte fra søsteren hans. Hun spurte hva han holdt på med, og han svarte at han sto og brygget en sterk kopp til kveldens lekser. Jo mer han lærte om språket, desto lettere kjentes hverdagen på kontoret, sa han og lo. Søsteren lo tilbake og sa at hun holdt på med å lære seg spansk om kveldene.",
      "Uken etter tok Ingrid og Henrik en pause sammen i parken etter lunsj på kontoret. Jo mer de snakket sammen på norsk, desto tryggere ble de på ordene sine, konstaterte Ingrid fornøyd. De bestemte seg for å møtes hver onsdag for å øve til prøven i mai. Da de gikk tilbake, holdt de begge på med å tenke på nye setninger til neste time."
    ],
    "wordCount": 250,
    "glossary": [
      { "word": "konsentrasjon", "translation": "concentração" },
      { "word": "skjermen", "translation": "a tela" },
      { "word": "pauser", "translation": "pausas" },
      { "word": "pågående handling", "translation": "ação em andamento" },
      { "word": "morgenkaffe", "translation": "o café da manhã" },
      { "word": "lekser", "translation": "o dever de casa" },
      { "word": "prøven", "translation": "a prova" },
      { "word": "krevende", "translation": "exigente" }
    ],
    "targetWords": ["jo", "desto", "holder på med", "pågående", "konsentrasjon", "pauser"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva viser forskningen som Ingrid leste på toget?",
        "options": [
          "At sterk kaffe er best om morgenen",
          "At jo lengre pauser fra skjermen, desto bedre konsentrasjon ved krevende arbeid",
          "At man bør slutte å jobbe før lunsj",
          "At alle bør lære spansk om kveldene"
        ],
        "correctIndex": 1,
        "explanation": "Artikkelen viste at jo lengre pauser man tar fra skjermen, desto bedre konsentrasjon får man ved krevende arbeid."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor lo klassen av setningen om kaffen på kurset?",
        "options": [
          "Fordi læreren hadde sølt kaffe på tavlen",
          "Fordi jo sterkere kaffen er, desto bedre våkner man, og alle kjente seg igjen",
          "Fordi ingen i klassen likte kaffe",
          "Fordi setningen sto på spansk i stedet"
        ],
        "correctIndex": 1,
        "explanation": "Mønsteret jo ... desto ble forklart med kaffen, og setningen fikk klassen til å le fordi alle kjente følelsen igjen."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «holder på med» i spørsmålet «Hva holder du på med?»?",
        "options": [
          "Hva du holder i hånden akkurat nå",
          "Hvilken handling du er midt i akkurat nå",
          "Hva du skal gjøre neste år",
          "Hvem du jobber sammen med på kontoret"
        ],
        "correctIndex": 1,
        "explanation": "«Hva holder du på med?» spør om en pågående handling, som Henrik som sto og brygget kaffe da søsteren ringte."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å bevise at kaffe er sunnere enn te",
          "Å vise mønsteret jo ... desto og uttrykket holder på med i hverdagen",
          "Å annonsere en prøve i mai på kontoret",
          "Å forklare hvordan skjermer påvirker øynene"
        ],
        "correctIndex": 1,
        "explanation": "Gjennom Ingrid og Henrik demonstrerer teksten korrelasjonen jo ... desto og spørsmål om pågående handlinger."
      }
    ]
  },
  "nb-b1-15": {
    "title": "Halvveis B1: Meninger og argumentasjon",
    "titlePt": "Meio do Caminho B1: Debate & Síntese",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Sofie bodde i sentrum av byen og mente at flere gater burde gjøres bilfrie før sommeren. Selv om noen butikker var bekymret for handelen, viste eksempler fra andre byer at salget økte når folk kunne gå trygt. Hun skrev et innlegg til lokalavisen der hun argumenterte for flere sykkelveier og bredere fortau. Innlegget avsluttet hun med en invitasjon til debattmøtet på biblioteket torsdag.",
      "På kurset øvde klassen på å begrunne meninger med fordi, selv om og likevel i samme setning. Henrik sa at han var enig i hovedsaken, men at kommunen måtte lytte til butikkene i sentrum. Læreren roste begge for klare eksempler fra egen hverdag i stedet for bare generelle svar. Sofie noterte at gode argumenter svarte på innvendinger før de kom fra motstanderne.",
      "Debattmøtet på biblioteket ble fullt av folk fra hele nabolaget den kvelden det foregikk. En butikkar sa at handelen kunne falle hvis gatene ble stengt for all trafikk. Sofie svarte rolig at erfaringer fra gågater i andre land viste motsatt resultat for små butikker. Selv om hun var nervøs, sto hun fast på at trygge gater var best på lang sikt.",
      "Etter møtet takket arrangøren alle fremmøtte for en saklig og hyggelig diskusjon om byen. Henrik og Sofie gikk hjem sammen gjennom den nye gågaten og snakket om kvelden. De ble enige om å skrive et felles brev til kommunen med forslag om flere sykkelparkeringer. På vei hjem tenkte Sofie at argumentasjon ligner en bro: den må bære begge sider trygt framover."
    ],
    "wordCount": 247,
    "glossary": [
      { "word": "bilfrie", "translation": "livres de carros" },
      { "word": "fortau", "translation": "calçadas" },
      { "word": "innlegget", "translation": "o artigo de opinião" },
      { "word": "innvendinger", "translation": "objeções" },
      { "word": "gågate", "translation": "rua de pedestres" },
      { "word": "sykkelparkeringer", "translation": "estacionamentos de bicicletas" },
      { "word": "diskusjon", "translation": "a discussão" },
      { "word": "saklig", "translation": "objetiva" }
    ],
    "targetWords": ["mening", "argumenterte", "selv om", "likevel", "bilfrie", "debattmøtet"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva mente Sofie at kommunen burde gjøre i sentrum?",
        "options": [
          "Bygge flere parkeringsplasser for biler",
          "Gjøre flere gater bilfrie og utvide sykkelveiene",
          "Stenge biblioteket om kveldene",
          "Øke prisene i butikkene i sentrum"
        ],
        "correctIndex": 1,
        "explanation": "Sofie mente at flere gater burde gjøres bilfrie, og hun argumenterte for flere sykkelveier og bredere fortau."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor var Sofie nervøs under debattmøtet på biblioteket?",
        "options": [
          "Fordi biblioteket var nesten tomt den kvelden",
          "Fordi hun skulle forsvare sitt syn mot bekymrede butikker foran mange folk",
          "Fordi arrangøren ba henne lese innlegget høyt",
          "Fordi Henrik var uenig med henne i alt"
        ],
        "correctIndex": 1,
        "explanation": "Selv om hun var nervøs, sto Sofie fast på at trygge gater var best på lang sikt for små butikker også."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «saklig» om diskusjonen etter møtet?",
        "options": [
          "Høylytt og kaotisk",
          "Faktabasert og respektfull",
          "Kort og uinteressant",
          "Hemmelig og lukket"
        ],
        "correctIndex": 1,
        "explanation": "Arrangøren takket alle for en saklig og hyggelig diskusjon, altså en faktabasert og respektfull meningsutveksling."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å annonsere et debattmøte på biblioteket torsdag",
          "Å vise hvordan man bygger og forsvarer meninger med argumenter",
          "Å protestere mot alle parkeringsplasser i byen",
          "Å forklare forskjellen på fortau og gågater"
        ],
        "correctIndex": 1,
        "explanation": "Gjennom Sofies innlegg og debatt viser teksten hvordan fordi, selv om og likevel brukes til å argumentere nyansert."
      }
    ]
  },
  "nb-b1-16": {
    "title": "Helsevesen, henvisning og sykmelding",
    "titlePt": "Sistema de Saúde, Encaminhamento & Licenças",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Ingrid våknet med høy feber en tirsdag morgen og kjente seg helt utslitt i kroppen. Hun måtte bruke egenmelding på jobben den dagen, fordi hun ikke klarte å stå opp av sengen. Lederen svarte hyggelig på meldingen og ba henne hvile hjemme og drikke mye vann. Ingrid la telefonen på nattbordet og sovnet igjen under det varme dynen.",
      "Etter to dager ble feberen verre, så Ingrid bestilte time hos fastlegen sin i byen. Legen undersøkte henne nøye og skrev ut en sykmelding i tre dager til å begynne med. Han forklarte at hun måtte ta det med ro og unngå tungt arbeid mens kroppen restituerte. Sykmeldingen ble registrert automatisk på Helsenorge samme ettermiddag.",
      "På norskkurset uken etter øvde klassen på ord fra helsevesenet sammen med læreren. De lærte om henvisning til sykehus, egenandel hos legen og frikort når man har betalt nok. Henrik fortalte klassen at han hadde fått frikort i posten etter å ha passert grensen for året. Læreren nikket og sa at systemet var laget for å hjelpe folk med store utgifter.",
      "Da Ingrid kom tilbake på jobben mandagen etter, følte hun seg frisk og full av energi igjen. Kollegaene spurte hvordan hun hadde det, og hun svarte at feberen endelig var borte. Hun lovet å passe bedre på søvnen sin resten av vinteren framover. På vei hjem tenkte hun at egenmelding og sykmelding var gode ord å kunne i Norge."
    ],
    "wordCount": 233,
    "glossary": [
      { "word": "feber", "translation": "febre" },
      { "word": "egenmelding", "translation": "autodeclaração de doença" },
      { "word": "fastlegen", "translation": "o médico de família" },
      { "word": "sykmelding", "translation": "atestado médico" },
      { "word": "henvisning", "translation": "encaminhamento" },
      { "word": "egenandel", "translation": "franquia do paciente" },
      { "word": "frikort", "translation": "cartão de isenção" },
      { "word": "restituerte", "translation": "se recuperava" }
    ],
    "targetWords": ["sykmelding", "egenmelding", "feber", "henvisning", "frikort", "fastlegen"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvorfor brukte Ingrid egenmelding på jobben tirsdagen?",
        "options": [
          "Fordi hun skulle på ferie med familien",
          "Fordi hun hadde høy feber og ikke klarte å stå opp",
          "Fordi kontoret var stengt for oppussing",
          "Fordi sjefen ba henne bli hjemme"
        ],
        "correctIndex": 1,
        "explanation": "Ingrid våknet med høy feber og måtte bruke egenmelding, fordi hun ikke klarte å stå opp av sengen."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor bestilte Ingrid time hos fastlegen etter to dager?",
        "options": [
          "Fordi feberen ble verre i stedet for bedre",
          "Fordi lederen krevde en legeerklæring med en gang",
          "Fordi hun ville ha frikort i posten",
          "Fordi kurset hennes startet igjen mandagen etter"
        ],
        "correctIndex": 0,
        "explanation": "Etter to dager ble feberen verre, så Ingrid bestilte time hos fastlegen, som skrev sykmelding i tre dager."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «frikort» i teksten?",
        "options": [
          "Et kort til gratis bussreiser",
          "Bevis på at man har betalt nok egenandeler for året",
          "Et kort til treningsstudioet",
          "En billett til sykehuset"
        ],
        "correctIndex": 1,
        "explanation": "Henrik hadde fått frikort i posten etter å ha betalt egenandeler over grensen for året."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å advare leseren mot feber om vinteren",
          "Å forklare egenmelding, sykmelding og frikort gjennom Ingrids sykdom",
          "Å kritisere fastlegenes arbeidsmetoder",
          "Å annonsere ledige timer hos fastlegen i byen"
        ],
        "correctIndex": 1,
        "explanation": "Ingrids sykdom fører leseren gjennom egenmelding, time hos fastlegen, sykmelding og frikort i det norske helsevesenet."
      }
    ]
  },
  "nb-b1-17": {
    "title": "Bank, skattemelding og personlig økonomi",
    "titlePt": "Banco, Declaração de Impostos & Finanças Cotidianas",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Henrik logget inn i nettbanken sin en mandag morgen for å sjekke boliglånet sitt. Styringsrenten var blitt justert, og renten på lånet økte med et kvart prosentpoeng fra neste måned. Banken hadde laget en ny nedbetalingsplan som han kunne se på skjermen med en gang. Henrik noterte den nye summen og bestemte seg for å spare litt mer hver måned framover.",
      "Senere den uken leverte han skattemeldingen på nettet, for fristen var trettiende april det året. Meldingen var nesten ferdig utfylt fra før, og han sjekket alle tall nøye før han sendte. Fordi han hadde pendlet langt til jobb, førte han opp reisefradrag for de mange kilometerne. Til slutt signerte han elektronisk med BankID og pustet lettet ut på stolen.",
      "På kurset øvde klassen på ord om personlig økonomi sammen med læreren sin. De snakket om sparekonto, avtalegiro for faste regninger og restskatt hvis man hadde tjent for mye. Sofie fortalte at hun brukte avtalegiro til strøm og telefon hver måned automatisk. Læreren sa at gode vaner i nettbanken gjorde økonomien mye roligere i hverdagen.",
      "Om kvelden satte Henrik seg ved kjøkkenbordet og laget et enkelt budsjett til familien. Han skrev ned inntekter, boliglån og matutgifter, og han la til litt ekstra til ferien. Kona hans så på tallene og nikket, for planen virket både realistisk og trygg. Før de la seg, krysset Henrik av to viktige ting på listen sin for våren."
    ],
    "wordCount": 233,
    "glossary": [
      { "word": "nettbanken", "translation": "o banco online" },
      { "word": "boliglånet", "translation": "o financiamento imobiliário" },
      { "word": "skattemeldingen", "translation": "a declaração de imposto" },
      { "word": "reisefradrag", "translation": "dedução de deslocamento" },
      { "word": "sparekonto", "translation": "a conta poupança" },
      { "word": "avtalegiro", "translation": "débito automático" },
      { "word": "restskatt", "translation": "imposto residual a pagar" },
      { "word": "budsjett", "translation": "o orçamento" }
    ],
    "targetWords": ["skattemelding", "boliglån", "reisefradrag", "sparekonto", "avtalegiro", "restskatt"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva skjedde med renten på Henriks boliglån?",
        "options": [
          "Den sank med et kvart prosentpoeng",
          "Den økte med et kvart prosentpoeng fra neste måned",
          "Den ble den samme som året før",
          "Den ble fjernet av banken helt"
        ],
        "correctIndex": 1,
        "explanation": "Styringsrenten var blitt justert, og renten på Henriks boliglån økte med et kvart prosentpoeng fra neste måned."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor førte Henrik opp reisefradrag i skattemeldingen?",
        "options": [
          "Fordi han hadde kjøpt en ny bil det året",
          "Fordi han hadde pendlet langt til jobb med mange kilometer",
          "Fordi banken ba ham om det på telefon",
          "Fordi kona hans insisterte på ekstra fradrag"
        ],
        "correctIndex": 1,
        "explanation": "Fordi Henrik hadde pendlet langt til jobb, førte han opp reisefradrag for de mange kilometerne i skattemeldingen."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «avtalegiro» i kursets samtale?",
        "options": [
          "Et lån til ny bil",
          "Automatisk betaling av faste regninger hver måned",
          "En konto kun for feriepengene",
          "Et brev fra skatteetaten"
        ],
        "correctIndex": 1,
        "explanation": "Sofie brukte avtalegiro til strøm og telefon hver måned, altså automatisk betaling av faste regninger."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare pengesystemet og norske økonomiord gjennom Henriks nettbank og skattemelding",
          "Å klage på banken for høyere rente",
          "Å annonsere nye boliglån med lav rente",
          "Å lære leseren å bruke BankID til alt"
        ],
        "correctIndex": 0,
        "explanation": "Henriks morgen i nettbanken og leveringen av skattemeldingen fører til en naturlig innføring i økonomiordene på kurset."
      }
    ]
  },
  "nb-b1-18": {
    "title": "Høyere utdanning, Lånekassen og fagbrev",
    "titlePt": "Ensino Superior, Bolsas & Formação Profissional",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Sofie studerte ved universitetet i Bergen og tok studiepoeng i norsk og historie hvert semester. Når hun besto alle eksamener til normert tid, ble opptil førti prosent av studielånet fra Lånekassen omgjort til stipend. Hun visste at gode resultater lønner seg, og hun jobbet hardt for gode karakterer. Etter studiene drømte hun om å bli lærer på en videregående skole i nærheten.",
      "På kurset snakket klassen om yrkesfag og fagbrev som alternativ til universitetet. Henrik fortalte at broren hans var lærling hos en elektrikermester og tok fagbrev etter fire år. Begge veiene ga gode jobber, mente læreren, så valget handlet mest om hva man likte å gjøre. Sofie noterte ord som lærling, forelesning og pensum i boken sin til eksamen.",
      "I store forelesninger satt hundrevis av studenter og hørte på professoren i auditoriet. Etterpå møttes Sofie med seminargruppen sin der de diskuterte pensum aktivt sammen. Læreren i seminaret stilte spørsmål som fikk alle til å tenke høyt og begrunne svarene sine. Sofie elsket denne formen, for her fikk hun snakke mye mer enn i den store salen.",
      "Om våren besto Sofie alle eksamenene sine med gode karakterer og ble ferdig i tide. En del av lånet ble slettet som stipend, og hun takket moren sin for støtten alle årene. Nå planla hun å søke på lærerjobber rundt Bergen før sommeren begynte for alvor. På vei hjem tenkte hun at både studier og fagbrev var stolte veier inn i arbeidslivet."
    ],
    "wordCount": 239,
    "glossary": [
      { "word": "studiepoeng", "translation": "créditos universitários" },
      { "word": "stipend", "translation": "bolsa de estudos" },
      { "word": "Lånekassen", "translation": "o fundo estudantil" },
      { "word": "fagbrev", "translation": "certificado profissional" },
      { "word": "lærling", "translation": "aprendiz" },
      { "word": "forelesninger", "translation": "aulas expositivas" },
      { "word": "pensum", "translation": "a bibliografia do curso" },
      { "word": "auditoriet", "translation": "o auditório" }
    ],
    "targetWords": ["studiepoeng", "fagbrev", "lærling", "forelesning", "pensum", "stipend"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva skjer med studielånet når Sofie består alle eksamener til normert tid?",
        "options": [
          "Hele lånet må betales tilbake med en gang",
          "Opptil førti prosent blir omgjort til stipend",
          "Lånet dobles automatisk av Lånekassen",
          "Ingenting endres for studenten"
        ],
        "correctIndex": 1,
        "explanation": "Når Sofie besto alle eksamener til normert tid, ble opptil førti prosent av studielånet omgjort til stipend."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor elsket Sofie seminargruppen mer enn de store forelesningene?",
        "options": [
          "Fordi professoren aldri stilte spørsmål der",
          "Fordi hun fikk snakke mye og begrunne svarene sine aktivt",
          "Fordi seminaret sluttet tidligere om dagen",
          "Fordi pensum var kortere i seminaret"
        ],
        "correctIndex": 1,
        "explanation": "I seminargruppen diskuterte de pensum aktivt, og Sofie elsket formen fordi hun fikk snakke mye mer enn i den store salen."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «lærling» om Henriks bror?",
        "options": [
          "En student ved universitetet",
          "En person under opplæring i et yrke hos en mester",
          "En lærer på videregående skole",
          "En kunde i elektrikerbutikken"
        ],
        "correctIndex": 1,
        "explanation": "Henriks bror var lærling hos en elektrikermester og tok fagbrev etter fire år i yrket."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å vise universitetsstudier og yrkesfag som to valide veier til arbeidslivet",
          "Å søke stipend fra Lånekassen for leseren",
          "Å kritisere store forelesninger ved norske universiteter",
          "Å forklare hvordan fagbrev skrives ut"
        ],
        "correctIndex": 0,
        "explanation": "Sofies studier og Henriks brors lærlingtid presenterer høyere utdanning og yrkesfag side om side."
      }
    ]
  },
  "nb-b1-19": {
    "title": "Frivillighet, lag og foreningsliv",
    "titlePt": "Voluntariado, Associações & Vida Comunitária",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Ingrid trengte to frivillige til å stå i kiosken under håndballcupen på lørdag formiddag. Lucas meldte seg straks og sa at han kunne ta vakten fra ti til ett hvis noen viste ham kassaapparatet. Kiosken skulle selge vafler og kaffe til hundrevis av barn og foreldre fra hele distriktet. Styret i idrettslaget takket begge varmt for hjelpen før turneringen begynte for alvor.",
      "På årsmøtet i idrettslaget ble de enige om å arrangere en gratis fotballskole for barn i nabolaget i juni. Foreningen lokket med fellesskap, gode trenere og matpause midt på dagen for alle deltakerne. Ingrid noterte forslagene og lovet å sende referatet til medlemmene innen en uke. Senere den kvelden spiste familien hennes middag sammen og snakket om helgens planer.",
      "I norsktimen øvde klassen på ord om lag og foreningsliv sammen med læreren sin. De lærte om styre, årsmøte og lokalsamfunn, og om hvordan frivillige holder klubben levende. Henrik fortalte at han spilte på håndballaget til byen og elsket stemningen i hallen. Læreren smilte og sa at Norge uten frivillige ville vært et mye stille sted.",
      "Lørdagen etter sto Lucas i kiosken med forkle på og smilte til køen av fornøyde foreldre. Han slo inn prisene på kassaapparatet akkurat som Ingrid hadde vist ham på forhånd. Da cupen var over, hjalp alle til med å rydde hallen og bære bordene ut. Lucas gikk hjem sliten, men stolt, og tenkte at lokalsamfunnet hans trivdes best når folk stilte opp sammen."
    ],
    "wordCount": 240,
    "glossary": [
      { "word": "frivillige", "translation": "voluntários" },
      { "word": "kiosken", "translation": "o quiosque" },
      { "word": "kassaapparatet", "translation": "o caixa registradora" },
      { "word": "årsmøtet", "translation": "a assembleia anual" },
      { "word": "idrettslaget", "translation": "a associação esportiva" },
      { "word": "lokalsamfunnet", "translation": "a comunidade local" },
      { "word": "fotballskole", "translation": "escola de futebol" },
      { "word": "foreningen", "translation": "a associação" }
    ],
    "targetWords": ["frivillig", "idrettslag", "årsmøte", "fellesskap", "lokalsamfunn", "styre"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvilken vakt tok Lucas i kiosken under håndballcupen?",
        "options": [
          "Fra ett til fire om ettermiddagen",
          "Fra ti til ett på formiddagen",
          "Hele dagen fra åtte til atten",
          "Kun om kvelden etter turneringen"
        ],
        "correctIndex": 1,
        "explanation": "Lucas sa at han kunne ta vakten fra ti til ett hvis noen viste ham kassaapparatet i kiosken."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor var Lucas stolt da han gikk hjem etter cupen?",
        "options": [
          "Fordi laget hans vant hele turneringen",
          "Fordi han hadde hjulpet lokalsamfunnet og mestret kassaapparatet",
          "Fordi styret ga ham betalt for vakten",
          "Fordi Ingrid takket ham på årsmøtet"
        ],
        "correctIndex": 1,
        "explanation": "Lucas gikk hjem sliten, men stolt, etter å ha hjulpet i kiosken og ryddet hallen sammen med alle."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «årsmøte» i idrettslaget?",
        "options": [
          "Et møte kun for trenerne i klubben",
          "Medlemmenes årlige møte der man vedtar planer og velger nytt styre",
          "En kamp mot et annet lag om våren",
          "Et kurs for nye frivillige i kiosken"
        ],
        "correctIndex": 1,
        "explanation": "På årsmøtet ble medlemmene enige om fotballskolen, og Ingrid skulle sende referatet til medlemmene."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å vise hvordan frivillighet og foreningsliv holder lokalsamfunnet levende",
          "Å annonsere håndballcupen lørdag formiddag",
          "Å selge vafler og kaffe i kiosken billig",
          "Å forklare hvordan et kassaapparat fungerer"
        ],
        "correctIndex": 0,
        "explanation": "Fra kiosk til årsmøte viser teksten hvordan frivillige i idrettslaget skaper fellesskap i lokalsamfunnet."
      }
    ]
  },
  "nb-b1-20": {
    "title": "Ubestemte pronomen: alle, alt, hver og begge",
    "titlePt": "Pronomes Indefinidos: Alle, Alt, Hver, Begge & Enhver",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Henrik likte både te og kaffe om morgenen, og han drakk begge deler før han gikk hjemmefra. Søstrene hans, Ingrid og Sofie, hadde begge lovet å komme på middag fredag kveld. Begge bodde i Bergen og studerte på universitetet der om dagen. Henrik visste at kvelden med søstrene alltid ble hyggelig, så han handlet inn mat til alle tre.",
      "På kurset forklarte læreren forskjellen mellom alle, alt, hver og begge med tydelige eksempler. «Alle elevene» bruker flertall, mens «alt» beskriver noe i entall nøytrum. «Hver» og «hvert» går med ett substantiv om gangen, som hver dag og hvert svar. «Begge» betyr nøyaktig to, enten av samme slag eller av to ulike ting sammen.",
      "Klassen øvde med setninger om egen hverdag hele timen etter forklaringen på tavlen. Vi spurte begge kandidatene til rådgiverstillingen, og hvert svar viste vilje til samarbeid. Ikke alt kan løses på én dag, men alle var villige til å hjelpe hverandre. Sofie skrev setningene i boken sin og understreket ordene alle og hver med blyant.",
      "Om kvelden kom begge søstrene til Henrik med blomster og en kake til kaffen. Han serverte te til den ene og kaffe til den andre, akkurat som de likte best. Alle tre lo da han fortalte om pronomenene på kurset, for hver hadde sin egen historie. Før de gikk, lovet de å møtes igjen opp hver fredag framover i høst."
    ],
    "wordCount": 228,
    "glossary": [
      { "word": "begge deler", "translation": "as duas coisas" },
      { "word": "søstrene", "translation": "as irmãs" },
      { "word": "kandidatene", "translation": "os candidatos" },
      { "word": "pronomenene", "translation": "os pronomes" },
      { "word": "blyant", "translation": "o lápis" },
      { "word": "middag", "translation": "o jantar" },
      { "word": "hyggelig", "translation": "agradável" },
      { "word": "blomster", "translation": "flores" }
    ],
    "targetWords": ["alle", "alt", "hver", "begge", "hvert", "begge deler"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva drakk Henrik begge deler av om morgenen?",
        "options": [
          "Te og melk",
          "Te og kaffe",
          "Kaffe og sjokolade",
          "Vann og juice"
        ],
        "correctIndex": 1,
        "explanation": "Henrik likte både te og kaffe om morgenen, og han drakk begge deler før han gikk hjemmefra."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor handlet Henrik inn mat til alle tre før fredagskvelden?",
        "options": [
          "Fordi begge søstrene hans skulle komme på middag",
          "Fordi skolen ba ham lage mat til klassen",
          "Fordi han ventet besøk av kandidatene til stillingen",
          "Fordi hver dag krever ekstra mat i Bergen"
        ],
        "correctIndex": 0,
        "explanation": "Begge søstrene hans hadde lovet å komme på middag, så han handlet inn mat til alle tre."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «hver» i forklaringen på kurset?",
        "options": [
          "Begge sammen på én gang",
          "Ett substantiv om gangen, for eksempel hver dag",
          "Alt i flertall uten unntak",
          "Nøyaktig to personer"
        ],
        "correctIndex": 1,
        "explanation": "Læreren forklarte at «hver» og «hvert» går med ett substantiv om gangen, som hver dag og hvert svar."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare alle, alt, hver og begge gjennom Henriks hverdag og kurset",
          "Å invitere søstrene på middag hver fredag",
          "Å beskrive te- og kaffevaner i Bergen",
          "Å søke på en rådgiverstilling med begge kandidatene"
        ],
        "correctIndex": 0,
        "explanation": "Teksten vever Henrik og søstrene sammen med kursforklaringen av de ubestemte pronomene i naturlige setninger."
      }
    ]
  },
  "nb-b1-21": {
    "title": "Partisipp som adjektiv: -ende og -et",
    "titlePt": "Particípios como Adjetivos: -ende vs. -et/-t",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Ingrid så en film på kinoen i Bergen og skrev en kort anmeldelse til skoleavisen etterpå. Filmen hadde et fengslende manus, men enkelte scener virket litt forhastede og uklare. Alt i alt ble hun dypt berørt av hovedrollen og tårer i øynene hennes. På vei hjem tenkte hun at filmen både var spennende og litt skuffende på samme tid.",
      "På kurset uken etter forklarte læreren forskjellen mellom -ende og -et som adjektiv. Det som skaper følelsen, tar -ende: en spennende film eller en inspirerende forelesning for studentene. Det som føler følelsen, tar -et: en begeistret elev eller en skuffet tilskuer i salen. Klassen øvde med egne eksempler fra hverdagen og leste dem høyt for hverandre i små grupper.",
      "Henrik skrev at konferansen hadde vært veldig inspirerende, og at deltakerne gikk hjem både fornøyde og motiverte. Ingrid lo og sa at setningen hans var helt perfekt med begge formene i samme linje. De ble enige om at -ende beskriver årsaken, mens -et beskriver den som opplever. Senere skrev Ingrid disse to ordene på første side i notatboken sin med rød tusj.",
      "Helgen etter så Sofie den samme filmen sammen med vennene sine på kinoen i sentrum. Hun advarte dem om at slutten var berørende, men at man ikke burde tørke tårene for tidlig. Alle tre var enige om at hovedpersonen var imponerende, selv om handlingen var litt krevende innimellom. Da lyset kom på i salen, reiste de seg fornøyde og snakket om filmen hele veien hjem."
    ],
    "wordCount": 245,
    "glossary": [
      { "word": "anmeldelse", "translation": "crítica" },
      { "word": "fengslende", "translation": "cativante" },
      { "word": "berørt", "translation": "comovida" },
      { "word": "inspirerende", "translation": "inspiradora" },
      { "word": "begeistret", "translation": "entusiasmado" },
      { "word": "skuffet", "translation": "decepcionado" },
      { "word": "tilskuer", "translation": "espectador" },
      { "word": "imponerende", "translation": "impressionante" }
    ],
    "targetWords": ["spennende", "inspirerende", "berørt", "skuffet", "begeistret", "fengslende"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvordan opplevde Ingrid filmen i sin anmeldelse?",
        "options": [
          "Som kjedelig og altfor lang",
          "Som spennende, men med enkelte forhastede scener",
          "Som en komedie uten alvor",
          "Som helt feil valg for skoleavisen"
        ],
        "correctIndex": 1,
        "explanation": "Ingrid skrev at filmen hadde et fengslende manus, men at enkelte scener virket litt forhastede og uklare."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor skrev Ingrid ordene i rød tusj i notatboken sin?",
        "options": [
          "Fordi hun ville utheve forskjellen mellom -ende og -et",
          "Fordi tusjen lå igjen på pulten i klassen",
          "Fordi anmeldelsen skulle være rød på avisen",
          "Fordi læreren krevde rødt blekk til alle notatene"
        ],
        "correctIndex": 0,
        "explanation": "Ingrid skrev de to formene på første side i notatboken med rød tusj for å huske forskjellen mellom årsak og opplevelse."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «berørt» i anmeldelsen?",
        "options": [
          "Irritert av lyden i salen",
          "Rørt i følelsene av hovedrollen",
          "Utmattet etter en lang dag",
          "Sikker på at filmen var dårlig"
        ],
        "correctIndex": 1,
        "explanation": "Ingrid ble dypt berørt av hovedrollen og fikk tårer i øynene, altså rørt i følelsene."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare forskjellen mellom -ende og -et som adjektiv gjennom en filmanmeldelse",
          "Å annonsere en ny film på kinoen i Bergen",
          "Å kritisere skoleavisen for sine anmeldelser",
          "Å beskrive hvordan en konferanse arrangeres"
        ],
        "correctIndex": 0,
        "explanation": "Filmanmeldelsen og kursets forklaring viser at -ende skaper følelsen, mens -et beskriver den som føler den."
      }
    ]
  },
  "nb-b1-22": {
    "title": "Faste verbforbindelser og uttrykk",
    "titlePt": "Locuções Verbais & Postura Idiomática (Bli stående / Få til)",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Henrik satt fast i et kundemøte til klokka fire og sendte en melding til kollegaen Ingrid på kontoret. Beklager, jeg blir sittende i møtet til fire, skrev han fort fra telefonen under bordet. Kan du ta deg av bestillingen min og sende den før halv fire i dag, ba han. Ingrid svarte at hun skulle få til å sende den og at han ikke trengte å bekymre seg.",
      "Den kvelden kjørte bussen forbi holdeplassen deres uten å stoppe, og de ble stående i regnet og vente. Heldigvis kom en kollega kjørende med bil og tilbød dem skyss hjem til sentrum. På kurset neste morgen lo klassen av historien og gjentok uttrykkene sammen. Læreren sa at slike faste forbindelser gjorde språket naturlig og levende i samtalen.",
      "Klassen øvde på uttrykk som bli stående, komme gående og få til med setninger fra egen hverdag. Ingrid sa at hun så kollegaen komme gående over tunet med en stor kasse i hendene. Sofie tilføyde at hun endelig hadde fått til å sykle til jobb selv om regnet øste på. Læreren nikket fornøyd og skrev de beste setningene på tavlen for hele klassen.",
      "Etter timen møtte Henrik Ingrid i gangen og takket henne for bestillingen. Jeg la merke til at du sendte den før halv fire, sa han og smilte bredt. Ingrid svarte at hun gjerne hjalp til, for slik fungerte teamet deres best på travle dager. Da de gikk ut, så de en kollega komme gående med kaffe til alle på kontoret."
    ],
    "wordCount": 248,
    "glossary": [
      { "word": "kundemøte", "translation": "reunião com cliente" },
      { "word": "bestillingen", "translation": "o pedido" },
      { "word": "holdeplassen", "translation": "o ponto de ônibus" },
      { "word": "skyss", "translation": "a carona" },
      { "word": "uttrykkene", "translation": "as expressões" },
      { "word": "kasse", "translation": "caixa" },
      { "word": "bekymre", "translation": "preocupar-se" },
      { "word": "travle", "translation": "corridos" }
    ],
    "targetWords": ["blir sittende", "bli stående", "komme gående", "få til", "la merke til", "ta deg av"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva ba Henrik Ingrid om i meldingen fra kundemøtet?",
        "options": [
          "Å ta ham med hjem i bilen sin",
          "Å ta seg av bestillingen og sende den før halv fire",
          "Å flytte møtet til klokka fire",
          "Å skrive en klage til kunden"
        ],
        "correctIndex": 1,
        "explanation": "Henrik ba Ingrid ta seg av bestillingen og sende den før halv fire, og hun svarte at hun skulle få til det."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor lo klassen av historien om bussen neste morgen?",
        "options": [
          "Fordi bussen hadde kjørt feil vei hele dagen",
          "Fordi uttrykkene bli stående og komme gående passet perfekt til det som skjedde",
          "Fordi kollegaen nektet å gi dem skyss",
          "Fordi regnet hadde ødelagt alle bøkene deres"
        ],
        "correctIndex": 1,
        "explanation": "Da bussen kjørte forbi, ble de stående i regnet, og en kollega kom kjørende, så uttrykkene passet til historien."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «få til» i Ingrids svar?",
        "options": [
          "Å gi opp helt",
          "Å klare å gjennomføre noe til tross for hindringer",
          "Å sende noe med posten",
          "Å sitte fast i et møte"
        ],
        "correctIndex": 1,
        "explanation": "Ingrid sa at hun skulle få til å sende bestillingen, altså klare utfordringen innen tidsfristen."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare faste verbforbindelser som bli stående og få til i hverdagen",
          "Å klage på busselskapet i byen",
          "Å annonsere et kundemøte klokka fire",
          "Å beskrive hvordan bestillinger pakkes på kontoret"
        ],
        "correctIndex": 0,
        "explanation": "Henriks møte, busshistorien og kursøvelsene viser hvordan bli stående, komme gående og få til brukes naturlig."
      }
    ]
  },
  "nb-b1-23": {
    "title": "Trafikk, vinterkjøring og elbil",
    "titlePt": "Trânsito, Direção no Inverno & Eletromobilidade",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Vegvesenet meldte om vanskelige kjøreforhold over Hardangervidda på grunn av snøfokk og sterk vind. Kolonnekjøring var innført fordi sikten var dårlig og veien full av løssnø. Henrik, som skulle kjøre til Geilo med elbilen sin, la til piggdekk på hjulene kvelden før. Han pakket også kjetting, ullpledd og ekstra mat i bagasjerommet på bilen.",
      "Neste morgen advarte Ingrid ham om at rekkevidden på elbilen synker i streng kulde. Det er lurt å planlegge et stopp ved en hurtiglader før fjellovergangen, sa hun klokt. Henrik nikket og la inn ladestasjonen på veien til Gol i kartet på telefonen. Han visste at bilen brukte mer strøm til oppvarming når temperaturen falt under null kaldt.",
      "På kurset snakket klassen om trafikkord som vikeplikt, bompenger og bremselengde i vinterføre. Læreren forklarte at bremselengden blir mye lengre på is enn på tørr asfalt om sommeren. Sofie noterte at vinterdekk er påbudt av loven i Norge fra november til april hvert år. Henrik tilføyde at elbiler er stille og rene, men at kulden setter grensene for rekkevidden.",
      "På turen over fjellet gikk alt rolig i kolonnekjøring bak brøytebilen gjennom snøværet. Ved ladestasjonen på Gol fylte Henrik batteriet mens han drakk kaffe i veikroa ved siden av. Da han kjørte videre, var veiene salte og fine, og sikten bedre etter fjellet. Hjemme gratulerte Ingrid ham med turen og sa at god planlegging alltid lønner seg om vinteren."
    ],
    "wordCount": 230,
    "glossary": [
      { "word": "kjøreforhold", "translation": "condições de condução" },
      { "word": "kolonnekjøring", "translation": "condução em comboio" },
      { "word": "piggdekk", "translation": "pneus com cravos" },
      { "word": "rekkevidden", "translation": "a autonomia" },
      { "word": "hurtiglader", "translation": "carregador rápido" },
      { "word": "vikeplikt", "translation": "prioridade" },
      { "word": "bremselengde", "translation": "a distância de frenagem" },
      { "word": "vinterdekk", "translation": "pneus de inverno" }
    ],
    "targetWords": ["kolonnekjøring", "piggdekk", "rekkevidden", "hurtiglader", "vikeplikt", "bompenger"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva var vanskelig på Hardangervidda den morgenen Henrik skulle kjøre?",
        "options": [
          "Veien var stengt på grunn av et ras",
          "Snøfokk og sterk vind ga dårlig sikt og løssnø på veien",
          "Bilen hans hadde tomt batteri ved fjellet",
          "Kolonnekjøring var forbudt av vegvesenet"
        ],
        "correctIndex": 1,
        "explanation": "Vegvesenet meldte om vanskelige forhold over Hardangervidda på grunn av snøfokk, og kolonnekjøring var innført."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor rådet Ingrid Henrik til å planlegge et ladestopp?",
        "options": [
          "Fordi hurtigladeren ga gratis kaffe til sjåfører",
          "Fordi rekkevidden på elbilen synker i streng kulde, særlig med oppvarming",
          "Fordi veien til Gol var kortere enn fjellet",
          "Fordi piggdekkene må lades opp hver dag"
        ],
        "correctIndex": 1,
        "explanation": "Ingrid advarte om at rekkevidden synker i streng kulde, så et stopp ved en hurtiglader før fjellet var lurt."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «vikeplikt» i trafikktimen?",
        "options": [
          "Plikten til å stoppe bilen helt",
          "Plikten til å la andre i trafikken kjøre først der skiltet krever det",
          "En avgift for å parkere i byen",
          "Et påbud om å kjøre sakte i kolonner"
        ],
        "correctIndex": 1,
        "explanation": "Klassen lærte ord som vikeplikt og bremselengde, der vikeplikt handler om å la andre kjøre først."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å bevise at elbiler er bedre enn bensinbiler om vinteren",
          "Å vise trygg vinterkjøring med elbil over fjellet fra forberedelse til ankomst",
          "Å annonsere hurtigladere langs veien til Gol",
          "Å kritisere vegvesenet for kolonnekjøring"
        ],
        "correctIndex": 1,
        "explanation": "Teksten følger Henriks forberedelser, piggdekk og ladestopp på vei over Hardangervidda i snøvær."
      }
    ]
  },
  "nb-b1-24": {
    "title": "Boligkjøp, visning og borettslag",
    "titlePt": "Compra de Imóvel, Visita & Condomínio (Borettslag)",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Sofie gikk på visning i et rolig borettslag på søndag ettermiddag sammen med vennen Ingrid. Leiligheten var lys med tre rom og en hyggelig balkong mot bakgården i blokken. Prisantydningen sto i annonsen sammen med fellesgjelden på to hundre og femti tusen kroner. Megleren forklarte at felleskostnadene inkluderte varmtvann, internett og vaktmestertjenester hver måned.",
      "Tilstandsrapporten viste at badet var nyoppusset, men at kjøkkenet trengte nye fronter snart. Sofie tenkte nøye gjennom tallene mens hun gikk gjennom alle rommene i leiligheten. Hvis hun kjøpte boligen, skulle hun delta i budrunden på nettet dagen etter visningen. Ingrid rådet henne til å sette en klar grense for hvor mye hun kunne betale.",
      "På kurset øvde klassen på ord om boligkjøp sammen med læreren den uken etter visningen. De snakket om andelsleilighet, borettslag og budrunde, og om hvordan meglere jobber for selgeren. Henrik fortalte at han hadde kjøpt sin egen leilighet året før med hjelp fra foreldrene. Læreren understreket at en tilstandsrapport alltid bør leses nøye før man byr på en bolig.",
      "Sofie bydde forsiktig i budrunden og ble til slutt overbudt med femti tusen kroner av en annen kjøper. Hun var skuffet en stund, men Ingrid minnet henne på at flere leiligheter kom for salg snart. Uken etter fant Sofie en annen bolig i samme borettslag med fin utsikt mot fjorden. Denne gangen kjente hun seg roligere og gledet seg til å sende inn sitt første bud."
    ],
    "wordCount": 234,
    "glossary": [
      { "word": "borettslag", "translation": "condomínio" },
      { "word": "visning", "translation": "visita ao imóvel" },
      { "word": "prisantydningen", "translation": "o preço pedido" },
      { "word": "fellesgjeld", "translation": "a dívida comum" },
      { "word": "megleren", "translation": "o corretor" },
      { "word": "tilstandsrapporten", "translation": "o laudo do imóvel" },
      { "word": "budrunden", "translation": "o leilão de lances" },
      { "word": "felleskostnadene", "translation": "as taxas condominiais" }
    ],
    "targetWords": ["borettslag", "visning", "prisantydningen", "fellesgjeld", "budrunde", "megler"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvor mye var fellesgjelden på leiligheten Sofie så på visning?",
        "options": [
          "To hundre og femti tusen kroner",
          "Tre millioner åtte hundre tusen",
          "Femti tusen kroner i måneden",
          "Ingen gjeld i det hele tatt"
        ],
        "correctIndex": 0,
        "explanation": "Prisantydningen sto i annonsen sammen med fellesgjelden på to hundre og femti tusen kroner for leiligheten."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor satte Ingrid råd om en klar grense før budrunden?",
        "options": [
          "Fordi megleren krevde det skriftlig før visningen",
          "Fordi Sofie ikke burde by mer enn hun hadde råd til",
          "Fordi borettslaget forbyr høye bud på leiligheter",
          "Fordi tilstandsrapporten var for kort å lese"
        ],
        "correctIndex": 1,
        "explanation": "Ingrid rådet Sofie til å sette en klar grense for hvor mye hun kunne betale før hun deltok i budrunden."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «budrunde» i teksten?",
        "options": [
          "En runde på idrettsbanen bak blokken",
          "Perioden der kjøpere byr mot hverandre om boligen",
          "Et møte i styret i borettslaget",
          "En fest etter visningen på søndag"
        ],
        "correctIndex": 1,
        "explanation": "Sofie skulle delta i budrunden på nettet dagen etter visningen, der kjøpere byr mot hverandre."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å selge leiligheten i borettslaget til høyeste pris",
          "Å følge Sofie gjennom visning og budrunde med boligord fra kurset",
          "Å kritisere megleren for høye priser",
          "Å forklare hvordan gjeld nedbetales i Norge"
        ],
        "correctIndex": 1,
        "explanation": "Sofies visning, tilstandsrapport og budrunde veves sammen med klassens øvelse i boligord som andelsleilighet og fellesgjeld."
      }
    ]
  },
  "nb-b1-25": {
    "title": "Personvern, BankID og digital sikkerhet",
    "titlePt": "Privacidade Digital, BankID & Segurança Online",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Henrik fikk en merkelig SMS om at en pakke ikke kunne leveres til adressen hans. Meldingen ba ham klikke på en lenke og logge inn med BankID for å bekrefte adressen. Han ble mistenksom og ringte Ingrid, som advarte ham om at dette var et forsøk på svindel. Henrik slettet meldingen med en gang og klikket aldri på lenken i tekstmeldingen.",
      "På kurset gikk klassen gjennom sikkerhetstips for personvern på nettet sammen med læreren. Bruk unike passord i en passordbehandler og aktiver totrinnsbekreftelse på alle kontoene dine, sa læreren bestemt. Sjekk alltid avsenderadressen før du åpner vedlegg i e-poster fra ukjente. Sofie noterte tipsene og bestemte seg for å bytte passordet sitt samme kveld hjemme.",
      "Henrik fortalte klassen om SMS-en og at han nesten hadde klikket på lenken i farta. Læreren forklarte at svindlere ofte bruker BankID-angst for å få folk til å handle raskt. Aldri del passord eller engangskoder med noen, selv om meldingen ser offisiell ut, understreket hun. Klassen nikket alvorlig og lagret nummeret til svindelvarsling i telefonene sine.",
      "Om kvelden hjalp Henrik søsteren sin med å aktivere totrinnsbekreftelse på e-posten hennes. Han viste henne hvordan passordbehandleren lagret alle passordene trygt på mobilen. Søsteren takket ham og sa at hun burde ha spurt tidligere i stedet for å vente. Før han gikk hjem, lovet han å sjekke avsenderadresser nøye hver eneste gang framover."
    ],
    "wordCount": 225,
    "glossary": [
      { "word": "personvern", "translation": "privacidade" },
      { "word": "svindel", "translation": "fraude" },
      { "word": "totrinnsbekreftelse", "translation": "autenticação em duas etapas" },
      { "word": "passordbehandleren", "translation": "o gerenciador de senhas" },
      { "word": "lenken", "translation": "o link" },
      { "word": "avsenderadressen", "translation": "o endereço do remetente" },
      { "word": "engangskoder", "translation": "códigos descartáveis" },
      { "word": "vedlegg", "translation": "os anexos" }
    ],
    "targetWords": ["personvern", "svindel", "BankID", "passord", "totrinnsbekreftelse", "mistenksom"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva ville SMS-en til Henrik at han skulle gjøre?",
        "options": [
          "Sende pakken til en ny adresse",
          "Klikke på en lenke og logge inn med BankID",
          "Ringe kundeservice om leveringen",
          "Betale toll for pakken på posten"
        ],
        "correctIndex": 1,
        "explanation": "SMS-en ba Henrik klikke på en lenke og logge inn med BankID, men Ingrid advarte om et forsøk på svindel."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor fortalte Henrik klassen om den merkelige SMS-en?",
        "options": [
          "For å advare andre mot svindel og vise hvordan det nesten gikk galt",
          "Fordi han ville ha tilbake pakken fra lageret",
          "Fordi læreren ba ham lese meldingen høyt",
          "Fordi han hadde mistet BankID-en sin"
        ],
        "correctIndex": 0,
        "explanation": "Henrik fortalte at han nesten hadde klikket på lenken i farta, og læreren brukte det til å forklare svindelfellen."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «totrinnsbekreftelse» i sikkerhetstipsene?",
        "options": [
          "Å bekrefte en adresse to ganger",
          "Ekstra sikkerhet der man bekrefter identiteten med en kode i tillegg til passordet",
          "Å logge inn med BankID hver dag",
          "Å aldri åpne e-post med vedlegg"
        ],
        "correctIndex": 1,
        "explanation": "Læreren rådde alle til å aktivere totrinnsbekreftelse, altså ekstra kodebekreftelse i tillegg til passordet."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å selge en ny passordbehandler til leseren",
          "Å lære digital sikkerhet mot svindel gjennom Henriks SMS og kursets tips",
          "Å klage på mobiloperatøren for spam",
          "Å forklare hvordan pakker leveres i Norge"
        ],
        "correctIndex": 1,
        "explanation": "Fra den falske SMS-en til passordbytte og totrinnsbekreftelse viser teksten praktisk personvern på nettet."
      }
    ]
  },
  "nb-b1-26": {
    "title": "Syttende mai, jul og norske tradisjoner",
    "titlePt": "17. mai, Natal & Tradições Sazonais Norueguesas",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Syttende mai begynte tidlig hjemme hos Ingrid i Bergen med en lang frokost sammen med vennene. Etterpå gikk de ut i byen for å heie på korpsene og barnetoget i hovedgaten. Ingrid hadde på seg bunaden sin fra Hardanger med sølvknapper og flotte broderier på ermene. Alle smilte og sang til musikken mens flaggene vaiet i den friske morgenluften.",
      "I desember inviterte borettslaget til årets julebord fredag kveld i fellesrommet nede. De serverte tradisjonell julemat som ribbe, pinnekjøtt og lutefisk, samt gode vegetaralternativer til gjestene. Henrik hjalp til med å pynte treet og henge lyslenker i vinduene før folk kom. Senere spilte koret julesanger, og alle sang med rundt bordene fulle av mat og latter.",
      "På norskkurset snakket klassen om påskekrim og hvorfor nordmenn leser mange kriminalromaner i påsken. Læreren forklarte at hyttetur i fjellet, ski og påskenøtter var faste tradisjoner for familier. Sofie fortalte at familien hennes alltid feiret syttende mai med is og bløtkake til alle sammen. Henrik noterte ordene barnetog, korps og feiring i boken sin til prøven.",
      "Da våren kom, inviterte Ingrid Henrik til å gå i barnetoget sammen med familien hennes i byen. Han lånte en bunad av fetteren sin og følte seg stolt i den fine drakten. Hele dagen spilte korpsene i gatene, og barna ropte hurra mens de vinket til folkemengden. Om kvelden sovnet Henrik fornøyd og tenkte at tradisjonene gjorde Norge til et varmt sted."
    ],
    "wordCount": 233,
    "glossary": [
      { "word": "bunaden", "translation": "o traje típico" },
      { "word": "barnetoget", "translation": "o desfile infantil" },
      { "word": "julebord", "translation": "a ceia de Natal" },
      { "word": "påskekrim", "translation": "romance policial de Páscoa" },
      { "word": "feiring", "translation": "a celebração" },
      { "word": "korpsene", "translation": "as bandas" },
      { "word": "lyslenker", "translation": "cordões de luzes" },
      { "word": "folkemengden", "translation": "a multidão" }
    ],
    "targetWords": ["syttende mai", "bunad", "barnetog", "korps", "julebord", "tradisjoner"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva hadde Ingrid på seg på syttende mai?",
        "options": [
          "En rød vinterjakke med hette",
          "Bunaden sin fra Hardanger med sølvknapper",
          "En blå elevuniform fra skolen",
          "En sommerkjole med blomster på"
        ],
        "correctIndex": 1,
        "explanation": "Ingrid hadde på seg bunaden sin fra Hardanger med sølvknapper og broderier da hun heiet på barnetoget."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor følte Henrik seg stolt i bunaden til fetteren?",
        "options": [
          "Fordi den var mye dyrere enn hans egne klær",
          "Fordi han fikk gå i barnetoget og delta i tradisjonen med familien",
          "Fordi alle i byen hadde samme bunad",
          "Fordi korpsene spilte favorittsangen hans"
        ],
        "correctIndex": 1,
        "explanation": "Henrik lånte en bunad og gikk i barnetoget med familien, og om kvelden sovnet han fornøyd av stoltheten."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «påskekrim» i klassens samtale?",
        "options": [
          "En reise til Kriminalomsorgen i påsken",
          "Kriminalromaner som leses mye i påskehøytiden i Norge",
          "En krimserie på fjernsyn for barn",
          "En avisreportasje om påskeværet"
        ],
        "correctIndex": 1,
        "explanation": "Læreren forklarte at nordmenn leser mange kriminalromaner i påsken, derav ordet påskekrim."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å presentere norske tradisjoner fra syttende mai til jul og påske",
          "Å annonsere julebordet i fellesrommet i desember",
          "Å selge bunader fra Hardanger med sølvknapper",
          "Å kritisere barnetoget i Bergens gater"
        ],
        "correctIndex": 0,
        "explanation": "Gjennom Ingrid og Henrik viser teksten bunad, barnetog, julebord og påskekrim som sentrale norske tradisjoner."
      }
    ]
  },
  "nb-b1-27": {
    "title": "Tidspreposisjoner: i, på, om og for ... siden",
    "titlePt": "Preposições Temporais: I, På, Om & For ... Siden",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Sofie lærte tidspreposisjonene i, på, om og for ... siden på norskkurset en tirsdag formiddag. Forskjellen var tydelig: «Jeg lærte dette på én uke» betyr hvor fort det gikk. «Jeg øvde i én uke» betyr hvor lenge aktiviteten varte sammenhengende. «Jeg begynte for én uke siden» forteller nøyaktig når det hele startet den gangen.",
      "Klassen øvde med setninger om eget liv hele timen etter forklaringen på tavlen. Vi har jobbet med prosjektet i seks måneder, men fullførte siste fase på bare tre dager, sa Henrik stolt. Om en stund kommer vennen min på besøk, la Ingrid til med et smil. Sofie noterte uttrykk som i løpet av og etter hvert i margene på arket sitt.",
      "Hjemme skrev Sofie dagbok om det nye prosjektet på skolen der hun jobbet. Hun begynte for tre uker siden med klassen sin og hadde øvd i fjorten dager allerede. På bare to dager fullførte elevene hele oppgaven om været og klimaet på skolen. Hun visste at hun om en måned skulle vise resultatet til foreldrene på et møte.",
      "I helgen fortalte hun moren sin om forskjellene over middagsbordet hjemme hos familien. Mammaen lo og sa at hun selv hadde lært norsk på ett år for lenge siden. Sofie svarte at hun fortsatt øvde i én time hver dag etter jobb for å bli bedre. Før de la seg, lovet hun å begynne for alvor på neste kapittel om en uke."
    ],
    "wordCount": 235,
    "glossary": [
      { "word": "tidspreposisjonene", "translation": "as preposições temporais" },
      { "word": "sammenhengende", "translation": "continuamente" },
      { "word": "for lenge siden", "translation": "há muito tempo" },
      { "word": "om en stund", "translation": "daqui a pouco" },
      { "word": "i løpet av", "translation": "no decorrer de" },
      { "word": "etter hvert", "translation": "pouco a pouco" },
      { "word": "måned", "translation": "mês" },
      { "word": "margene", "translation": "as margens" }
    ],
    "targetWords": ["på én uke", "i én uke", "for én uke siden", "om en stund", "i løpet av", "tidspreposisjonene"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva betyr «jeg lærte dette på én uke» ifølge læreren?",
        "options": [
          "At aktiviteten varte i én uke",
          "Hvor fort det gikk å lære det",
          "At man begynte for én uke siden",
          "At man skal øve om én uke"
        ],
        "correctIndex": 1,
        "explanation": "«Jeg lærte dette på én uke» betyr hvor fort det gikk, mens «jeg øvde i én uke» betyr hvor lenge aktiviteten varte."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor noterte Sofie uttrykk i margene på arket sitt?",
        "options": [
          "Fordi hun mistet boken sin på kurset",
          "For å huske tidspreposisjonene til egen dagbokskriving",
          "Fordi læreren krevde margnotater i timen",
          "For å vise teksten til moren sin hjemme"
        ],
        "correctIndex": 1,
        "explanation": "Sofie noterte uttrykk som i løpet av og etter hvert i margene, og brukte dem senere i dagboken om prosjektet."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «for tre uker siden» om Sofies prosjekt?",
        "options": [
          "Om tre uker i framtiden",
          "At det startet for tre uker siden og tiden har gått ettersom",
          "At det varte i tre uker totalt",
          "At det skal fullføres i løpet av tre dager"
        ],
        "correctIndex": 1,
        "explanation": "Sofie begynte for tre uker siden med klassen sin, altså er starttidspunktet tre uker tilbake i tid."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare i, på, om og for ... siden gjennom kurset og Sofies dagbok",
          "Å planlegge et skoleprosjekt om vær og klima",
          "Å beskrive hvordan moren hennes lærte norsk",
          "Å annonsere et foreldremøte om en måned"
        ],
        "correctIndex": 0,
        "explanation": "Gjennom klassens øvelser og Sofies dagbok viser teksten forskjellen på varighet, tempo og starttidspunkt."
      }
    ]
  },
  "nb-b1-28": {
    "title": "Avslutning B1: Helhetlig argumentasjon og muntlig",
    "titlePt": "Conclusão B1: Simulação Norskprøven & Síntese Geral",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Henrik satt på biblioteket i byen og forberedte seg til den muntlige prøven på B1-nivå som ventet. Temaet han hadde valgt, var om kollektivtransport burde være gratis for alle innbyggere. Etter min mening ville gratis buss og tog ført til mindre kø og renere luft, skrev han i notatene sine. Likevel husket han at noen måtte betale gjennom skatten for at tilbudet skulle fungere.",
      "På kurset øvde klassen på simuleringen av Norskprøven sammen med læreren sin hele uken. Det lønner seg å gi konkrete eksempler fra egen hverdag i stedet for bare generelle svar, sa læreren. Sofie fortalte om bussen hun tok hver morgen til jobben i sentrum av byen. Henrik la til at han syklet når været var fint, men tok toget om vinteren.",
      "Under prøven satt Henrik rolig overfor eksaminatoren og svarte på spørsmål om arbeid, ferie og miljø. Han begrunnet meningene sine med både fordeler og ulemper, slik klassen hadde øvd på i timene. Selv om hjertet banket hardt i begynnelsen, ble stemmen hans tryggere for hvert svar han ga. Eksamensvakta ga ham papir og blyant til å notere underveis i samtalen.",
      "Etter prøven møtte han Ingrid utenfor bygget, og begge smilte bredt av lettelse og stolthet. De visste at de hadde bestått den muntlige delen med gode resultater på kurset sitt. På kafeen ved siden av feiret de med kaffe og skolebrød, slik man gjør etter en stor innsats. Henrik tenkte at B1-nivået nå var oppnådd, og at veien videre mot B2 lå åpen foran ham."
    ],
    "wordCount": 250,
    "glossary": [
      { "word": "muntlige prøven", "translation": "a prova oral" },
      { "word": "Norskprøven", "translation": "o exame de norueguês" },
      { "word": "kollektivtransport", "translation": "o transporte público" },
      { "word": "eksaminatoren", "translation": "o examinador" },
      { "word": "skolebrød", "translation": "o pão escolar doce" },
      { "word": "simuleringen", "translation": "a simulação" },
      { "word": "innbyggere", "translation": "moradores" },
      { "word": "lettelse", "translation": "o alívio" }
    ],
    "targetWords": ["etter min mening", "muntlige", "kollektivtransport", "likevel", "eksaminatoren", "simuleringen"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva var temaet Henrik valgte til den muntlige prøven?",
        "options": [
          "Om barn bør ha lekser hver dag",
          "Om kollektivtransport burde være gratis for alle",
          "Om man bør feriere i Norge eller utlandet",
          "Om biler er bedre enn sykler i byen"
        ],
        "correctIndex": 1,
        "explanation": "Henriks tema var om kollektivtransport burde være gratis, og han argumenterte for mindre kø og renere luft i notatene."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor ble Henrik tryggere under selve prøven?",
        "options": [
          "Fordi eksaminatoren ga ham alle svarene på papir",
          "Fordi han hadde øvd på å begrunne med fordeler og ulemper i timene",
          "Fordi Ingrid satt rett ved siden av ham",
          "Fordi prøven ble avlyst og flyttet til våren"
        ],
        "correctIndex": 1,
        "explanation": "Selv om hjertet banket hardt i begynnelsen, ble stemmen hans tryggere etter hvert som han svarte med øvde argumenter."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «etter min mening» i Henriks notater?",
        "options": [
          "Ifølge en ekspert",
          "Slik jeg personlig vurderer saken",
          "Etter at møtet er ferdig",
          "Som alle innbyggerne mener"
        ],
        "correctIndex": 1,
        "explanation": "Henrik skrev «etter min mening ville gratis buss ført til mindre kø», altså hans personlige vurdering av saken."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å vise helheten på B1 gjennom forberedelse og gjennomføring av muntlig Norskprøven",
          "Å protestere mot gratis kollektivtransport i byen",
          "Å annonsere kurs i argumentasjon for nybegynnere",
          "Å beskrive hvordan skolebrød bakes på kafeen"
        ],
        "correctIndex": 0,
        "explanation": "Fra biblioteknotater og simulering til selve prøven og feiringen oppsummerer teksten B1-ferdighetene i bruk."
      }
    ]
  },
  "nb-idioms-b1": {
    "title": "Norske Uttrykk og Idiomer",
    "titlePt": "Expressões Idiomáticas Norueguesas Essenciais",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Selv om oppgaven på kurset virket vanskelig, holdt Ingrid hodet kaldt og fant en smart løsning. Teksten om klima var full av ukjente ord, men hun ba om hjelp og tok det med ro. Etter en halvtime skjønte hun hovedbudskapet og smilte fornøyd til læreren sin. Resten av klassen klappet da hun forklarte svaret sitt for alle på tavlen.",
      "På kurset forklarte læreren uttrykk som «på tide», «midt i blinken» og «uten tvil» med egne eksempler. «Det er på tide å feire» betyr at øyeblikket endelig er kommet etter lang venting. «Svarte du midt i blinken» fikk Henrik til å le, for han hadde gjettet riktig første gang. Alle gjentok uttrykkene høyt og skrev dem i notatbøkene sine etterpå.",
      "Uken etter brukte Ingrid uttrykkene i hverdagen både på jobb og hjemme hos familien sin. På sparket løste hun et vanskelig problem på kontoret uten å tenke lenge først. Kollegaen sa at reversasjonen hennes var uten tvil, og Henrik nikket enig ved siden av. Om kvelden feiret familien at alt gikk bra til slutt med kake og kaffe.",
      "Fra nå av lovet Ingrid å bruke idiomene forsiktig og alltid i riktig sammenheng. Hun visste at bildespråk kunne forvirre, så hun forklarte ordene når vennene fra utlandet var med. Henrik svarte at han elsket uttrykket «ta det med ro», fordi det passet til hans rolige natur. Da de gikk hjem, sa de til hverandre at språket var blitt litt mer levende den dagen."
    ],
    "wordCount": 241,
    "glossary": [
      { "word": "hodet kaldt", "translation": "a cabeça fria (calma)" },
      { "word": "på tide", "translation": "já era hora" },
      { "word": "midt i blinken", "translation": "em cheio, exatamente" },
      { "word": "uten tvil", "translation": "sem dúvida" },
      { "word": "på sparket", "translation": "de improviso" },
      { "word": "bildespråk", "translation": "a linguagem figurada" },
      { "word": "idiomene", "translation": "as expressões idiomáticas" },
      { "word": "løsning", "translation": "a solução" }
    ],
    "targetWords": ["tok det med ro", "på tide", "gikk bra", "hodet kaldt", "uten tvil", "midt i blinken"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvordan løste Ingrid den vanskelige oppgaven på kurset?",
        "options": [
          "Hun ba en venn om å gjøre den for henne",
          "Hun holdt hodet kaldt, ba om hjelp og tok det med ro",
          "Hun forlot timen før oppgaven var ferdig",
          "Hun kopierte svaret fra sidemannen sin"
        ],
        "correctIndex": 1,
        "explanation": "Selv om oppgaven virket vanskelig, holdt Ingrid hodet kaldt og ba om hjelp før hun fant en smart løsning."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor forklarte Ingrid uttrykkene når vennene fra utlandet var med?",
        "options": [
          "Fordi hun ikke likte å bruke idiomer hjemme",
          "Fordi bildespråk kan forvirre dem som ikke kjenner det",
          "Fordi læreren krevde forklaring på alle uttrykk",
          "Fordi vennene hennes aldri forsto norsk i det hele tatt"
        ],
        "correctIndex": 1,
        "explanation": "Ingrid visste at bildespråk kunne forvirre, så hun forklarte ordene når vennene fra utlandet var med henne."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «på sparket» om Ingrids løsning på kontoret?",
        "options": [
          "Langsomt og nøye over flere dager",
          "Umiddelbart og uten lang tenking",
          "Sammen med hele kollegiet",
          "Etter at sjefen hadde bedt om det"
        ],
        "correctIndex": 1,
        "explanation": "På sparket løste hun problemet på kontoret uten å tenke lenge først, altså umiddelbart."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å lære viktige norske idiomer gjennom Ingrids bruk i hverdag og kurs",
          "Å kritisere skoleoppgavene for å være for vanskelige",
          "Å annonsere feiring med kake og kaffe for klassen",
          "Å bevise at bildespråk er unødvendig i norsk"
        ],
        "correctIndex": 0,
        "explanation": "Gjennom oppgaven, kurset og hverdagen viser teksten idiomer som holde hodet kaldt, på tide og uten tvil i bruk."
      }
    ]
  },
  "nb-slang-b1": {
    "title": "Norsk Slang og Hverdagsspråk",
    "titlePt": "Gírias Norueguesas do Dia a Dia",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Den nye filmen som Henrik og vennene så fredag kveld, var sykt bra, sa han begeistret etterpå. Kult at du også likte den, svarte Ingrid og lo mens de gikk ut av kinoen sammen. Utenfor sto regnet ned over gaten, men stemningen var likevel kjempebra blant gjengen. Henrik foreslo at de skulle henge litt etterpå på den lille kafeen ved hjørnet.",
      "På kurset uken etter snakket klassen om hverdagsspråk og slang som unge folk bruker daglig. Læreren forklarte at «kompis» betyr god venn, og at «digg» betyr deilig eller veldig bra. «Null stress» sa Henrik da sidemannen stresset med lekser til morgendagen. Klassen lo og gjentok ordene høyt, for mange kjente dem igjen fra serier og musikk.",
      "Sofie elsket ordet «koselig», for det beskrev den lille kafeen med tente lys på bordene. Hun sa at hun pleide å chille der med en kakao etter skolen om vinteren. Ingrid nikket og sa at ordet «skikkelig» kunne bety både veldig og ordentlig i setninger. Læreren smilte og sa at slang utviklet seg raskt, så bare halvparten ville brukes om fem år.",
      "Etter kurset hengte gjengen sammen ved elven og så på båtene som seilte forbi i solnedgangen. Henrik sa at filmen dagen før hadde vært kjempebra jobba av hele teamet bak den. Sofie svarte at hun digget stemningen og at kvelden føltes skikkelig koselig sammen. På vei hjem tenkte hun at selv slang kunne lære henne mer om livet til unge nordmenn."
    ],
    "wordCount": 240,
    "glossary": [
      { "word": "sykt bra", "translation": "muito bom (gíria)" },
      { "word": "kult", "translation": "legal" },
      { "word": "kompis", "translation": "companheiro, amigo" },
      { "word": "koselig", "translation": "aconchegante" },
      { "word": "chille", "translation": "relaxar" },
      { "word": "digg", "translation": "muito bom, delicioso" },
      { "word": "null stress", "translation": "sem estresse" },
      { "word": "henge", "translation": "passar um tempo junto" }
    ],
    "targetWords": ["koselig", "kjempebra", "kult", "kompis", "chille", "sykt bra"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva sa Henrik om den nye filmen etter kinoen fredag kveld?",
        "options": [
          "At den var sykt bra",
          "At den var altfor lang og kjedelig",
          "At han vil se den igjen i morgen",
          "At musikken var for høy for ham"
        ],
        "correctIndex": 0,
        "explanation": "Henrik sa begeistret at den nye filmen var sykt bra, og Ingrid svarte at det var kult at han likte den."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor lo klassen da Henrik sa null stress på kurset?",
        "options": [
          "Fordi sidemannen hadde glemt lekser til morgendagen",
          "Fordi uttrykket var kjent fra serier og musikk, og situasjonen var morsom",
          "Fordi læreren hadde forbudt all slang i timen",
          "Fordi ingen i klassen forsto ordet stress"
        ],
        "correctIndex": 1,
        "explanation": "Henrik sa null stress da sidemannen stresset med lekser, og klassen lo fordi mange kjente uttrykket igjen."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «koselig» om kafeen med tente lys?",
        "options": [
          "Eldre og sliten bygning",
          "Varm og behagelig atmosfære med tente lys",
          "Et sted med mye fart og bråk",
          "En kafe som er dyr å besøke"
        ],
        "correctIndex": 1,
        "explanation": "Sofie elsket ordet koselig fordi det beskrev kafeen med tente lys, altså en varm og behagelig atmosfære."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å vise norsk hverdagsslang hos unge folk gjennom filmkveld og norskkurs",
          "Å annonsere en ny film på kinoen fredag kveld",
          "Å kritisere unge nordmenns språkbruk sterkt",
          "Å lære leseren å slutte å bruke slang"
        ],
        "correctIndex": 0,
        "explanation": "Fra kinokvelden til kursets forklaring av kompis, digg og null stress presenterer teksten levende hverdagsspråk."
      }
    ]
  },
  "nb-b2-1": {
    "title": "Bokmål og nynorsk: to sidestilte skriftspråk",
    "titlePt": "Bokmål og nynorsk: to sidestilte skriftspråk",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Norge er et av få land i verden der befolkningen bruker to offisielle skriftspråk i hverdagen. Rundt åttifem prosent av befolkningen skriver bokmål, mens resten hovedsakelig bruker nynorsk i vestlige distrikter. Likevel møter alle elever begge målformene på skolen, i lærebøker og i offentlige skjemaer gjennom hele oppveksten. Forskjellen kan virke liten for utenforstående, men valget av målform betyr mye for identitet og tilhørighet. Når Henrik fra Oslo leser en nynorsktekst, merker han ord og former han aldri bruker selv.",
      "Historisk vokste bokmålet frem fra dansk skriftspråk etter unionen med Danmark, mens nynorsken ble bygget fra norske dialekter på 1800-tallet. Ivar Aasen reiste landet rundt og samlet ord og bøyninger for å skape et skriftspråk med norske røtter. Språkrådet arbeider fortsatt med å holde begge målformene oppdaterte og sidestilte i lovverket. Mange kommuner vedtar én hovedmålform, men ansatte må ofte lese og forstå begge i arbeidet sitt. Denne doble standarden regnes både som krevende og som et uttrykk for demokratisk respekt.",
      "I NRK produseres nyheter på bokmål og nynorsk hver eneste dag året gjennom. Aviser på Vestlandet skriver nynorsk, mens riksavisene i øst holder fast ved bokmål i sine spalter. Elever på skolen lærer sidemål fra ungdomstrinnet, og mange kjenner begge formene godt som voksne. Likevel velger de fleste foreldre bokmål til barna sine i dag, selv i nynorskkommuner med tradisjon. Diskusjonen om målformen vekker sterke følelser fordi språket henger tett sammen med sted og familie.",
      "Sammenligningen «jeg vet ikke hva som skjer i dag» og «eg veit ikkje kva som skjer i dag» viser forskjellene tydelig. Personlige pronomen, negasjon og spørreord endrer form, mens resten av setningen forblir nesten identisk. For en innvandrer kan begge former føles som to språk, men de fleste nordmenn leser dem uten problemer. Ingrid, som vokste opp med nynorsk i Sogn, sier at bokmål føles naturlig i møter med kolleger. Henrik svarer at nynorsk gir ham en følelse av nærhet til fjord og fjell i vestlandet."
    ],
    "wordCount": 322,
    "glossary": [
      { "word": "skriftspråk", "translation": "língua escrita" },
      { "word": "sidestilte", "translation": "em pé de igualdade" },
      { "word": "hovedmålform", "translation": "forma linguística principal" },
      { "word": "sidemål", "translation": "segunda forma escrita" },
      { "word": "forskjellen", "translation": "a diferença" },
      { "word": "tilhørighet", "translation": "o senso de pertencimento" },
      { "word": "lovverket", "translation": "a legislação" },
      { "word": "spalter", "translation": "as colunas do jornal" }
    ],
    "targetWords": ["skriftspråk", "bokmål", "nynorsk", "sidestilte", "sidemål", "offentlige"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvor stor andel av befolkningen skriver bokmål?",
        "options": [
          "Rundt halvparten av befolkningen",
          "Rundt åttifem prosent av befolkningen",
          "Nesten alle i hele landet",
          "Under ti prosent av befolkningen"
        ],
        "correctIndex": 1,
        "explanation": "Rundt åttifem prosent av befolkningen skriver bokmål, mens resten hovedsakelig bruker nynorsk i vestlige distrikter."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor vekker målformsvalget sterke følelser i Norge?",
        "options": [
          "Fordi språket henger tett sammen med sted, familie og identitet",
          "Fordi bokmål er forbudt i vestlige kommuner",
          "Fordi nynorsk aldri brukes i aviser",
          "Fordi skolen bare underviser i én form"
        ],
        "correctIndex": 0,
        "explanation": "Diskusjonen vekker følelser fordi språket henger tett sammen med sted og familie, og valget betyr mye for identitet og tilhørighet."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «sidestilte» om de to skriftspråkene?",
        "options": [
          "At det ene alltid er viktigere",
          "At de har samme status i lovverket",
          "At de skrives med samme bokstaver",
          "At bare én av dem er offisiell"
        ],
        "correctIndex": 1,
        "explanation": "Språkrådet arbeider med å holde begge målformene oppdaterte og sidestilte i lovverket, altså med lik status."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å bevise at bokmål bør avskaffes i Norge",
          "Å forklare historien og hverdagen til bokmål og nynorsk som sidestilte former",
          "Å argumentere for én eneste skriftsnorm",
          "Å beskrive hvordan dialekter forsvinner fra landet"
        ],
        "correctIndex": 1,
        "explanation": "Teksten følger begge målformer fra historien til NRK og skolen og viser hvordan de sameksisterer i hverdagen."
      }
    ]
  },
  "nb-b2-2": {
    "title": "Norske dialekter og språklig mangfold",
    "titlePt": "Norske dialekter og språklig mangfold",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Få land har så sterke dialekter som Norge, der folk kan høre hvor du kommer fra på få sekunder. På Østlandet møter man tjukk l og tostavings tonelag i mange ord og setninger. Vestnorsk preges av skarre-r og bevarte endevokaler, særlig langs kysten fra Rogaland til Møre. Trønderske dialekter kutter ofte sluttvokaler i infinitiv, slik at «å kaste» blir «å kast» i tale. Disse forskjellene skaper mangfold som innbyggerne setter stor pris på i hverdagen.",
      "Da Henrik fra Bergen sier «eg går på skulen», bruker han tydelig skarre-r og nynorske former i talen. Ingrid fra Oslo ler og svarer med rullende r og østlandske ord fra hovedstaden hun bor i. Begge forstår hverandre uten problemer, selv om uttalen høres svært ulik ut for øret. Barn lærer dialekten hjemmefra før de møter andre varianter på skolen og i media senere. Mange voksne beholder dialekten hele livet, selv etter flytting til en annen landsdel i landet.",
      "Språkforskere kartlegger dialekter for å bevare mangfoldet før det forsvinner med sentralisering og flytting. Digital medier og nasjonal fjernsyn har jevnet ut noen forskjeller i dagligtale blant unge mennesker. Likevel står dialektene sterkt i NRK, der mange programledere snakker med egen dialekt på lufta. Identitet spiller en viktig rolle, for dialekten signaliserer tilhørighet til et sted og en historie. Noen arbeidsgivere ber ansatte dempe dialekten i møter, men trenden går mot større aksept nå.",
      "For en nyankommen kan dialektene virke som et ekstra språk å lære ved siden av bokmål. Lyttetrøking i hverdagen er derfor avgjørende for å forstå naboer, kolleger og lærere rundt seg. Heldigvis skriver og leser alle nordmenn tilnærmet likt, slik at skriftlig kommunikasjon sjelden byr på problemer. Ingrid sier at dialektene gjør Norge rikere, fordi hvert område får beholde sin helt egen stemme. Henrik er enig og tilføyer at mangfoldet også gjør reiser gjennom landet mer spennende."
    ],
    "wordCount": 305,
    "glossary": [
      { "word": "dialekter", "translation": "dialetos" },
      { "word": "skarre-r", "translation": "r gutural" },
      { "word": "endevokaler", "translation": "vogais finais" },
      { "word": "mangfold", "translation": "a diversidade" },
      { "word": "tilhørighet", "translation": "o senso de pertencimento" },
      { "word": "språkforskere", "translation": "linguistas pesquisadores" },
      { "word": "sentralisering", "translation": "a centralização" },
      { "word": "programledere", "translation": "apresentadores" }
    ],
    "targetWords": ["dialekter", "skarre-r", "tjukk l", "endevokaler", "mangfold", "identitet"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva kjennetegner trønderske dialekter i teksten?",
        "options": [
          "De bruker alltid skarre-r i all tale",
          "De kutter ofte sluttvokaler i infinitiv",
          "De har tjukk l i hvert eneste ord",
          "De bevarer alle endevokaler fra gammelt av"
        ],
        "correctIndex": 1,
        "explanation": "Trønderske dialekter kutter ofte sluttvokaler i infinitiv, slik at «å kaste» blir «å kast» i daglig tale."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor beholder mange voksne dialekten etter flytting?",
        "options": [
          "Fordi loven krever dialekt i arbeidslivet",
          "Fordi dialekten signaliserer identitet og tilhørighet til et sted",
          "Fordi de aldri møter andre varianter",
          "Fordi bokmål er forbudt i NRK"
        ],
        "correctIndex": 1,
        "explanation": "Identitet spiller en viktig rolle, for dialekten signaliserer tilhørighet til et sted og en historie gjennom hele livet."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «mangfold» om norske dialekter?",
        "options": [
          "At alle snakker helt likt overalt",
          "At ulike regioner har sine egne trekk og varianter",
          "At skriftspråket har to målformer",
          "At barn lærer dialekt hjemmefra"
        ],
        "correctIndex": 1,
        "explanation": "Forskjellene mellom tjukk l, skarre-r og kuttede endevokaler skaper et språklig mangfold i Norge."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å beskrive norske dialekter og deres betydning for identitet og fellesskap",
          "Å overbevise alle om å slutte med dialekt",
          "Å annonsere en språkreise gjennom landet",
          "Å forklare forskjellen på skriftspråk og talespråk"
        ],
        "correctIndex": 0,
        "explanation": "Teksten presenterer hovedtrekkene fra øst, vest og Trøndelag og drøfter hva dialektmangfoldet betyr i hverdagen."
      }
    ]
  },
  "nb-b2-3": {
    "title": "Velferdsstaten, NAV og likestilling",
    "titlePt": "Velferdsstaten, NAV og likestilling",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Den norske velferdsstaten bygger på en idé om at alle skal ha rett til trygghet ved sykdom og arbeidsledighet. NAV administrerer dagpenger, sykepenger og arbeidsavklaring for innbyggere som faller utenfor arbeidslivet en periode. Samtidig minner arbeidslinjen om prinsippet om at det alltid skal lønne seg å jobbe fremfor å motta trygdeytelser. Denne balansen mellom støtte og krav preger debatten om velferd i Stortinget hvert år. Mange nordmenn verdsetter systemet høyt, men diskuterer hvordan det kan finansieres i framtiden.",
      "Likestilling i arbeidslivet støttes av utbygde barnehager med makspris og øremerket foreldrepermisjon til begge foreldrene. Når far tar ut sine uker hjemme, øker sjansen for at mor kommer raskt tilbake i full stilling. Barnehageplass til lave priser gjør det mulig for begge foreldre å jobbe og betale skatt. Ingrid, som fikk barn i fjor, sier at permisjonen ga familien trygghet i en ny livsfase. Henrik tilføyer at likestilling også handler om å dele husarbeid og omsorg likt hjemme.",
      "Sysselsettingen i Norge er blant de høyeste i verden, noe som styrker velferdsstatens økonomi betydelig. Høy deltagelse i arbeidslivet gir skatteinntekter som finansierer helse, skole og eldreomsorg for alle innbyggere. Samtidig møter systemet utfordringer med eldre bølger, færre arbeidstakere og økende utgifter til pensjon. Debatten handler derfor ofte om hvordan man kan holde flere i arbeid lenger uten å svekke rettighetene. Arbeidsmiljø og inkluderende tiltak nevnes som nøkler til å nå dette målet nasjonalt.",
      "For nyankomne kan NAV virke byråkratisk og vanskelig å forstå i starten av oppholdet i landet. Språk, skjemaer og møter med veiledere krever både tid og tålmodighet fra den enkelte søker. Likevel opplever mange at systemet gir en ny start etter sykdom eller tap av arbeid. Ingrid sier at velferdsstaten viser et samfunn som tar ansvar for sine svakeste medlemmer. Henrik svarer at tillit til systemet gjør det lettere å betale skatt med god samvittighet."
    ],
    "wordCount": 305,
    "glossary": [
      { "word": "velferdsstaten", "translation": "o estado de bem-estar" },
      { "word": "dagpenger", "translation": "o seguro-desemprego" },
      { "word": "foreldrepermisjon", "translation": "a licença parental" },
      { "word": "sysselsettingen", "translation": "o emprego" },
      { "word": "trygdeytelser", "translation": "os benefícios sociais" },
      { "word": "arbeidslinjen", "translation": "a linha do trabalho" },
      { "word": "makspris", "translation": "preço máximo" },
      { "word": "byråkratisk", "translation": "burocrático" }
    ],
    "targetWords": ["velferdsstaten", "NAV", "likestilling", "foreldrepermisjon", "sysselsettingen", "trygdeytelser"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva administrerer NAV ifølge teksten?",
        "options": [
          "Kun pensjoner til eldre innbyggere",
          "Dagpenger, sykepenger og arbeidsavklaring for innbyggere",
          "Skatter og avgifter for bedrifter",
          "Barnehageplasser og skoleplasser"
        ],
        "correctIndex": 1,
        "explanation": "NAV administrerer dagpenger, sykepenger og arbeidsavklaring for innbyggere som faller utenfor arbeidslivet en periode."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor støtter systemet likestilling gjennom foreldrepermisjon?",
        "options": [
          "Fordi mødre ikke skal jobbe etter fødsel",
          "Fordi øremerkede uker til far øker sjansen for at mor kommer raskt tilbake i stilling",
          "Fordi barnehager er gratis for alle familier",
          "Fordi arbeidslinjen krever full stilling for alle"
        ],
        "correctIndex": 1,
        "explanation": "Når far tar ut sine øremerkede uker, øker sjansen for at mor kommer raskt tilbake i full stilling i arbeidslivet."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «arbeidslinjen» i velferdsdebatten?",
        "options": [
          "En lov som forbyr trygdeytelser",
          "Prinsippet om at det alltid skal lønne seg å jobbe fremfor å motta støtte",
          "En kø for å få dagpenger hos NAV",
          "Arbeidstiden for ansatte i barnehager"
        ],
        "correctIndex": 1,
        "explanation": "Arbeidslinjen minner om at det alltid skal lønne seg å jobbe sammenlignet med å motta trygdeytelser."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å drøfte velferdsstatens prinsipper, likestilling og framtidige utfordringer",
          "Å klage på NAVs lange ventetider",
          "Å annonsere ledige stillinger i barnehager",
          "Å bevise at skattesystemet bør avskaffes"
        ],
        "correctIndex": 0,
        "explanation": "Teksten forklarer NAV, arbeidslinjen og likestillingstiltak og stiller spørsmål ved finansieringen når befolkningen eldes."
      }
    ]
  },
  "nb-b2-4": {
    "title": "Oljeøkonomien, Oljefondet og handlingsregelen",
    "titlePt": "Oljeøkonomien, Oljefondet og handlingsregelen",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Norge har i løpet av få tiår blitt en av verdens rikeste nasjoner takket være olje og gass fra kontinentalsokkelen. Ved å investere oljeinntektene i internasjonale aksjer, obligasjoner og eiendom har landet bygget opp verdens største statlige investeringsfond. Fondet eies av folket, men forvaltes profesjonelt av Norges Bank med strenge etiske retningslinjer for investeringer. Formålet er å sikre nasjonalformuen for framtidige generasjoner etter at oljen er utvunnet og borte. Denne unike modellen vekker internasjonal oppmerksomhet blant økonomer og politikere verden over.",
      "Handlingsregelen er det viktigste verktøyet for å styre bruken av oljepenger over statsbudsjettet. Regelen sier at bruken over tid skal tilsvare tre prosent av fondets verdi, slik at kapitalen bevares. Realavkastningen på investeringene finansierer dermed en del av velferden uten å tappe selve fondet tomt. Hensikten er å unngå overoppheting i økonomien, der høy oljepris driver lønninger og priser ukontrollerbart oppover. Politikerne må vise disiplin i gode tider for at regelen skal fungere i praksis.",
      "Oljeøkonomien skaper likevel dilemmaer når klimapolitikken krever reduserte utslipp og grønn omstilling nasjonalt. Norge selger olje og gass til Europa samtidig som landet forplikter seg til å kutte egne utslipp kraftig. Kritikere spør hvor lenge denne dobbeltheten kan forsvares internasjonalt i klimadebatten framover. Forsvarere peker på at norsk produksjon har lavere utslipp enn olje fra mange andre land. Debatten berører grunnleggende spørsmål om ansvar, økonomi og framtidige arbeidsplasser i Norge.",
      "For Henrik, som studerer økonomi i Oslo, er fondet et eksempel på langsiktig tenkning i politikken. Han forklarer at generasjoner som ikke er født ennå, også har krav på rikdommen under havbunnen. Ingrid svarer at fondet gir trygghet i krisetider, slik erfaringene under pandemien viste tydelig. Begge er enige om at handlingsregelen krever modenhet fra styrende partier over tid. Til slutt handler oljepolitikken om hvem vi er som nasjon og hva vi prioriterer høyest."
    ],
    "wordCount": 300,
    "glossary": [
      { "word": "kontinentalsokkelen", "translation": "a plataforma continental" },
      { "word": "handlingsregelen", "translation": "a regra fiscal do petróleo" },
      { "word": "realavkastningen", "translation": "o retorno real" },
      { "word": "overoppheting", "translation": "o superaquecimento econômico" },
      { "word": "statsbudsjettet", "translation": "o orçamento do Estado" },
      { "word": "forvaltes", "translation": "é gerido" },
      { "word": "nasjonalformuen", "translation": "a riqueza nacional" },
      { "word": "generasjoner", "translation": "gerações" }
    ],
    "targetWords": ["handlingsregelen", "kontinentalsokkelen", "realavkastningen", "oljeinntektene", "statsbudsjettet"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva sier handlingsregelen om bruken av oljepenger?",
        "options": [
          "At alt skal brukes samme år på veier",
          "At bruken over tid skal tilsvare tre prosent av fondets verdi",
          "At fondet aldri skal røres av politikere",
          "At oljeinntektene deles likt hver måned"
        ],
        "correctIndex": 1,
        "explanation": "Handlingsregelen sier at bruken over statsbudsjettet over tid skal tilsvare tre prosent av fondets verdi."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor er handlingsregelen viktig for økonomien?",
        "options": [
          "Fordi den hindrer overoppheting og bevarer kapitalen for framtiden",
          "Fordi den garanterer høy lønnsvekst hvert år",
          "Fordi den forbyr investeringer i utlandet",
          "Fordi den øker oljeprisen på verdensmarkedet"
        ],
        "correctIndex": 0,
        "explanation": "Hensikten er å unngå overoppheting i økonomien og bevare kapitalen, slik at realavkastningen kan finansiere velferden."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «realavkastningen» i teksten?",
        "options": [
          "Skatt på oljeinntekter fra sokkelen",
          "Den reelle gevinsten fondet får av sine investeringer",
          "Prisen på olje i internasjonale markeder",
          "Lønnsøkningen i norske bedrifter"
        ],
        "correctIndex": 1,
        "explanation": "Realavkastningen på investeringene finansierer en del av velferden uten å tappe selve fondet for kapital."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare Oljefondet og handlingsregelen og dilemmaene i norsk oljepolitikk",
          "Å selge aksjer i internasjonale fond til leseren",
          "Å bevise at oljeproduksjon bør stanses umiddelbart",
          "Å beskrive hvordan Norges Bank styres daglig"
        ],
        "correctIndex": 0,
        "explanation": "Teksten presenterer fondets oppbygging, handlingsregelen og spenningen mellom oljeøkonomi og klimapolitikk."
      }
    ]
  },
  "nb-b2-5": {
    "title": "Grønn omstilling, vannkraft og havvind",
    "titlePt": "Grønn omstilling, vannkraft og havvind",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Klimaforliket krever kraftige utslippskutt innen 2030 for at Norge skal nå sine internasjonale mål. Eksperter peker på at energieffektivisering i bygg må kombineres med oppgradering av eksisterende vannkraftverk landet rundt. Selv om Norge har rikelig med ren vannkraft, vil elektrifisering av transport og industri kreve betydelig mer fornybar strøm. De neste tjue årene må det bygges ut både sol, vind og nett for å dekke etterspørselen som vokser. Denne omstillingen berører alt fra boliger til store industribedrifter langs kysten.",
      "Vannkraften har vært ryggraden i norsk kraftproduksjon i mer enn hundre år med stabile leveranser. Mange gamle kraftverk trenger nå oppgradering for å produsere mer strøm fra samme vannmengde i elvene. Samtidig presser naturvernere på for å verne gjenværende elver mot nye inngrep i vassdragene. Havvind ute på kontinentalsokkelen beskrives som den neste store muligheten for norsk energiproduksjon. Store parker til havs kan levere strøm til både Norge og Europa i framtiden.",
      "Konfliktene handler ofte om areal, der vindkraft på land skaper sterke reaksjoner i lokalsamfunn over hele landet. Reindriften på Finnmarksvidda har ført saken helt til Høyesterett med krav om vern av beiteområder. En offentlig konsekvensutredning skal avveie kostnader og gevinster før nye prosjekter får godkjenning. Ingrid, som bor i Trøndelag, sier at folk ønsker grønn energi, men ikke ødelagt natur nær hjemmet. Henrik svarer at kompromisser må finnes dersom omstillingen skal lykkes nasjonalt over tid.",
      "Industrien etterspør stadig mer strøm til batterifabrikker, hydrogen og grønn stålproduksjon i Norge. Samtidig frykter husholdningene høye strømpriser i vintermånedene når forbruket topper seg i kalde perioder. Myndighetene lover å bygge nett og produksjon i takt, men tempoet i utbyggingen er et hett debatt tema. For mange er grønn omstilling et spørsmål om arbeidsplasser og bosetting i distriktene framover. Til syvende og sist handler det om hvilken framtid Norge ønsker å gi sine barn og barnebarn."
    ],
    "wordCount": 302,
    "glossary": [
      { "word": "utslippskutt", "translation": "os cortes de emissões" },
      { "word": "vannkraftverk", "translation": "usinas hidrelétricas" },
      { "word": "havvind", "translation": "energia eólica offshore" },
      { "word": "fornybar", "translation": "renovável" },
      { "word": "konsekvensutredning", "translation": "estudo de impacto ambiental" },
      { "word": "reindriften", "translation": "a criação de renas" },
      { "word": "elektrifisering", "translation": "a eletrificação" },
      { "word": "vassdragene", "translation": "as bacias hidrográficas" }
    ],
    "targetWords": ["grønn omstilling", "vannkraft", "havvind", "utslippskutt", "fornybar", "konsekvensutredning"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva krever klimaforliket innen 2030?",
        "options": [
          "Stans av all vannkraftproduksjon i landet",
          "Kraftige utslippskutt for å nå internasjonale mål",
          "Bygging av nye oljeplattformer på sokkelen",
          "Full elektrifisering av all transport innen året"
        ],
        "correctIndex": 1,
        "explanation": "Klimaforliket krever kraftige utslippskutt innen 2030, kombinert med effektivisering i bygg og oppgradering av vannkraftverk."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor oppstår konflikter om vindkraft på land?",
        "options": [
          "Fordi vindmøller produserer for lite strøm",
          "Fordi utbygging berører natur og reindriftsområder i lokalsamfunn",
          "Fordi nettet er fullt overalt i landet",
          "Fordi industrien ikke ønsker mer strøm"
        ],
        "correctIndex": 1,
        "explanation": "Konfliktene handler om areal, der vindkraft på land skaper reaksjoner og spørsmål om vern av beiteområder og natur."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «konsekvensutredning» i teksten?",
        "options": [
          "En offentlig undersøkelse av kostnader og gevinster før godkjenning",
          "En avgift på strømforbruk i vintermånedene",
          "En plan for å stenge gamle kraftverk",
          "Et vedtak i Stortinget om klimaforliket"
        ],
        "correctIndex": 0,
        "explanation": "En offentlig konsekvensutredning skal avveie kostnader og gevinster før nye energiprosjekter får godkjenning."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å drøfte grønn omstilling med vannkraft, havvind og arealkonflikter i Norge",
          "Å annonsere billig strøm til husstander om vinteren",
          "Å bevise at olje er bedre enn fornybar energi",
          "Å beskrive hvordan vindmøller monteres til havs"
        ],
        "correctIndex": 0,
        "explanation": "Teksten vever klimaforlik, vannkraftoppgradering og havvind sammen med lokales konflikter om natur og arbeidsplasser."
      }
    ]
  },
  "nb-b2-6": {
    "title": "Trepartssamarbeidet, fagforeninger og arbeidsmiljø",
    "titlePt": "Trepartssamarbeidet, fagforeninger og arbeidsmiljø",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Det norske arbeidslivet preges av trepartssamarbeid, der stat, arbeidsgivere og arbeidstakere forhandler sammen om lønn og vilkår. Hver vår møtes arbeidsgiverorganisasjonene og fagforeningene til lønnsoppgjør, ofte med mekling fra Riksmekleren i sentrum. Målet er å sikre økt kjøpekraft for folk flest uten å svekke konkurranseevnen til norske bedrifter. Resultatet nedfelles i en tariffavtale som gjelder for hele bransjen i to år. Denne modellen regnes som en hovedårsak til høy sysselsetting og lav streik i Norge.",
      "Arbeidsmiljøloven stiller krav til både fysisk og psykososialt arbeidsmiljø på alle norske arbeidsplasser. Det lokale verneombudet har rett til å stanse arbeid ved umiddelbar fare for liv og helse på byggeplassen. Tillitsvalgte i bedriften hjelper kolleger med spørsmål om lønn, ferie og oppsigelser i arbeidshverdagen. Arbeidsgiver må ha saklig grunn for oppsigelse, og prosessen skal være grundig og dokumentert skriftlig. Disse rettighetene gir trygghet som mange arbeidstakere i andre land bare kan drømme om.",
      "Ingrid, som er tillitsvalgt i kommunen, forteller at jobben krever både mot og empati i møte med kolleger. Hun må lytte nøye før hun tar opp saker med ledelsen på vegne av de ansatte. Henrik, som jobber i industrien, mener trepartssamarbeidet har gitt ham bedre lønn og tryggere arbeidsdager. Likevel opplever begge at tempoet i arbeidslivet øker presset på den enkelte arbeidstaker nå. Samtaler om arbeidsmiljø må derfor tas jevnlig, ikke bare ved konflikter eller klager.",
      "Internasjonalt ser mange land til Norge når de diskuterer hvordan man kan kombinere fleksibilitet og trygghet. Begrepet flexicurity beskriver nettopp denne balansen mellom frihet for bedrifter og sikkerhet for arbeidstakere. Kritikere advarer mot byråkrati og høye kostnader for små virksomheter som sliter med å følge reglene. Forsvarerne svarer at gode relasjoner mellom partene betaler seg i form av produktivitet og tillit. Slik sett er trepartssamarbeidet både økonomisk fornuft og samfunnsverdi på samme tid."
    ],
    "wordCount": 298,
    "glossary": [
      { "word": "trepartssamarbeid", "translation": "cooperação tripartite" },
      { "word": "tariffavtale", "translation": "acordo coletivo" },
      { "word": "verneombudet", "translation": "o representante de segurança" },
      { "word": "tillitsvalgte", "translation": "o representante sindical" },
      { "word": "saklig grunn", "translation": "motivo justo" },
      { "word": "arbeidsmiljøloven", "translation": "a lei do ambiente de trabalho" },
      { "word": "kjøpekraft", "translation": "o poder de compra" },
      { "word": "konkurranseevnen", "translation": "a competitividade" }
    ],
    "targetWords": ["trepartssamarbeidet", "fagforeningene", "tariffavtale", "verneombudet", "arbeidsmiljøloven", "tillitsvalgte"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvem deltar i trepartssamarbeidet ifølge teksten?",
        "options": [
          "Kun staten og kommunene",
          "Stat, arbeidsgivere og arbeidstakere",
          "Kun arbeidsgiverorganisasjoner alene",
          "Norges Bank og fagforeningene"
        ],
        "correctIndex": 1,
        "explanation": "Trepartssamarbeidet består av stat, arbeidsgivere og arbeidstakere som forhandler sammen om lønn og vilkår."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor har verneombudet rett til å stanse arbeid?",
        "options": [
          "Fordi bedriften har gått konkurs",
          "Ved umiddelbar fare for liv og helse på arbeidsplassen",
          "Fordi fagforeningen krever høyere lønn",
          "Fordi tariffavtalen er utløpt"
        ],
        "correctIndex": 1,
        "explanation": "Arbeidsmiljøloven gir verneombudet rett til å stanse arbeid ved umiddelbar fare for liv og helse."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «tariffavtale» i teksten?",
        "options": [
          "En personlig avtale mellom to kolleger",
          "En avtale om lønn og vilkår for hele bransjen",
          "En kontrakt for salg av en bedrift",
          "Et skjema for søknad om dagpenger"
        ],
        "correctIndex": 1,
        "explanation": "Resultatet av lønnsoppgjøret nedfelles i en tariffavtale som gjelder for hele bransjen i to år."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare trepartssamarbeid, tariffavtaler og arbeidsmiljølovens rettigheter",
          "Å oppfordre leseren til å melde seg i fagforening",
          "Å kritisere Riksmekleren for meklingsprosessen",
          "Å beskrive en typisk arbeidsdag i industrien"
        ],
        "correctIndex": 0,
        "explanation": "Teksten presenterer forhandlingssystemet, verneombudets rolle og balansen mellom fleksibilitet og trygghet i Norge."
      }
    ]
  },
  "nb-b2-7": {
    "title": "Epistemiske modalverb: sannsynlighet og rykter",
    "titlePt": "Epistemiske modalverb: sannsynlighet og rykter",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "På kurset arbeidet klassen med epistemiske modalverb, altså verb som uttrykker hva man tror om sannheten. Læreren skrev forskjellene på tavlen med store bokstaver så alle kunne se dem godt. «Han skal være dyktig» betyr at folk sier det, men at man ikke selv har bevis. «Han må være dyktig» betyr at man konkluderer det ut fra konkrete bevis og observasjoner. Denne nyansen er viktig i norsk, særlig i nyheter og muntlige vurderinger på arbeid.",
      "Ingrid brukte eksempler fra hverdagen for å vise forskjellen for de andre elevene i klassen. Telefonen er avslått og pulten er tom, sa hun og trakk på skuldrene mot vennene. Han må ha gått til tannlegen, konkluderte hun ut fra bevisene om morgenen på kontoret. Eller så kan han ha tatt bussen litt tidligere i dag, la sidemannen forsiktig til i samtalen. Begge forklaringene var mulige, men den første føltes mest sannsynlig for gruppen.",
      "Rykter sprer seg raskt i små miljøer, og modalverbene hjelper oss å markere hvor sikre vi er. «Hun skal visstnok ha fått ny jobb» gjengir hva andre har fortalt uten garanti for sannhet. «Hun må ha fått ny jobb» sier at man selv har sett tegnene og drar en slutning. Utvilsomt sterkest er «hun har helt sikkert fått ny jobb», der tvilen er borte for den som snakker. Å velge riktig verb viser respekt for fakta i samtaler med andre mennesker.",
      "Henrik øvde hjemme med setninger om naboen som aldri svarte på døren den uken. Han må være på ferie, tenkte han, fordi postkassen bugnet av aviser på trappen hans. Samtidig kunne han visstnok være syk, hadde en kollega fortalt ham dagen før. Henrik bestemte seg for å ringe ham og spørre direkte i stedet for å gjette videre. Epistemiske modalverb lærte ham nemlig at gjetting sjelden erstatter et konkret spørsmål."
    ],
    "wordCount": 300,
    "glossary": [
      { "word": "epistemiske modalverb", "translation": "verbos modais epistêmicos" },
      { "word": "sannsynlig", "translation": "provável" },
      { "word": "konkluderer", "translation": "conclui" },
      { "word": "visstnok", "translation": "ao que consta" },
      { "word": "utvilsomt", "translation": "indubitavelmente" },
      { "word": "observasjoner", "translation": "as observações" },
      { "word": "bevisene", "translation": "as provas" },
      { "word": "slutning", "translation": "a conclusão" }
    ],
    "targetWords": ["skal", "må", "kan", "visstnok", "epistemiske", "sannsynlig"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva betyr «han skal være dyktig» ifølge læreren?",
        "options": [
          "At man har sett bevis på dyktigheten hans",
          "At folk sier det, uten at man selv har bevis",
          "At han helt sikkert er dyktig",
          "At han må studere mer for å bli dyktig"
        ],
        "correctIndex": 1,
        "explanation": "«Han skal være dyktig» betyr at folk sier det, men at man ikke selv har bevis for påstanden."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor konkluderte Ingrid at kollegaen måtte ha gått til tannlegen?",
        "options": [
          "Fordi noen hadde fortalt henne om timen",
          "Fordi telefonen var avslått og pulten var tom om morgenen",
          "Fordi bussen var forsinket den dagen",
          "Fordi sjefen hadde gitt ham fri fra arbeid"
        ],
        "correctIndex": 1,
        "explanation": "Ingrid trakk slutningen ut fra bevisene: telefonen avslått og pulten tom, så han må ha gått til tannlegen."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «visstnok» i setningen om naboen?",
        "options": [
          "Med full sikkerhet",
          "Etter det folk har fortalt, uten garanti",
          "Motsatt av det alle tror",
          "I morgen tidlig på kontoret"
        ],
        "correctIndex": 1,
        "explanation": "«Kan han visstnok være syk» gjengir ryktet fra en kollega, altså etter det folk har fortalt uten garanti."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare hvordan modalverb markerer sikkerhet, slutninger og rykter i norsk",
          "Å spre rykter om kollegaer på kontoret",
          "Å bevise at tannlegen var stengt den dagen",
          "Å lære elevene å unngå alle modalverb"
        ],
        "correctIndex": 0,
        "explanation": "Gjennom kursets eksempler viser teksten forskjellen på skal, må og kan som uttrykk for grad av sikkerhet."
      }
    ]
  },
  "nb-b2-8": {
    "title": "Modale partikler i dagligtale: jo, vel, nok og visst",
    "titlePt": "Modale partikler i dagligtale: jo, vel, nok og visst",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "De små partiklene jo, vel, nok og visst endrer tonen i en setning uten å endre selve innholdet. Når Ingrid sier «det var da synd», viser partikkelen empati og forståelse for den andre. «Det ordner seg nok» gir trøst og signaliserer at man tror på en god utgang. Slike nyanser gjør norsk muntlig språk rikere og mer personlig enn bokstavlig oversettelse kan fange. For innvandrere er partiklene ofte det vanskeligste å mestre fullt ut i samtalen.",
      "I klasserommet forklarte læreren hver partikkel med levende eksempler fra studentenes egen hverdag. «Han kommer vel snart» uttrykker en høflig forventning, ikke en fast påstand om togets ankomst. «Bussen er nok litt forsinket i rushtiden» beroliger lytteren fordi forsinkelsen har en naturlig årsak. «Han er visst syk i dag» formidler at man har hørt om sykdommen fra andre mennesker. Klassen gjentok setningene høyt sammen, og latteren fylte rommet under øvelsen.",
      "Henrik brukte partiklene forsiktig i samtaler med Ingrid på kontoret den uken etter timen. Han sa at det var jo fredag, da forsinkelser skjer oftere enn ellers i uken. Ingrid lo og svarte at han begynte å høres norsk ut i småordene sine nå. Likevel merket han at vel kunne lyde tvilende hvis han brukte det i feil setning. Læreren rådet alle til å lytte mye før de selv prøvde partiklene aktivt i tale.",
      "Til tross alt er partiklene verken grammatiske feil eller fyllord uten betydning i språket. De signaliserer holdninger som enighet, tvil, trøst og overraskelse i daglig kommunikasjon mellom folk. Forskere kaller dem modale partikler fordi de farger påstanden med talerens egen vurdering. En student som bruker jo riktig, høres umiddelbart mer naturlig ut for norske ører enn før. Derfor øvde klassen videre med små dialoger hver eneste uke framover i kurset."
    ],
    "wordCount": 290,
    "glossary": [
      { "word": "partiklene", "translation": "as partículas" },
      { "word": "nyanser", "translation": "as nuances" },
      { "word": "beroliger", "translation": "acalma" },
      { "word": "forståelse", "translation": "a compreensão" },
      { "word": "forventning", "translation": "a expectativa" },
      { "word": "årsak", "translation": "a causa" },
      { "word": "holdninger", "translation": "as atitudes" },
      { "word": "talerens", "translation": "do falante" }
    ],
    "targetWords": ["jo", "vel", "nok", "visst", "partiklene", "nyanser"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva uttrykker «kommer vel snart» ifølge læreren?",
        "options": [
          "En fast påstand om ankomsten",
          "En høflig forventning, ikke en garanti",
          "En klage over togets forsinkelse",
          "Et spørsmål om bussbilletten"
        ],
        "correctIndex": 1,
        "explanation": "«Han kommer vel snart» uttrykker en høflig forventning, ikke en fast påstand om at toget kommer nå."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor komplimenterte Ingrid Henriks småord etter timen?",
        "options": [
          "Fordi han snakket perfekt norsk uten feil",
          "Fordi han begynte å høres norsk ut i bruken av partiklene",
          "Fordi han husket alle bussrutene i byen",
          "Fordi han nektet å bruke partikler mer"
        ],
        "correctIndex": 1,
        "explanation": "Ingrid lo og sa at Henrik begynte å høres norsk ut i småordene sine etter øvelsen i klassen."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «det ordner seg nok» i teksten?",
        "options": [
          "Alt blir mye verre framover",
          "Trøstende tro på at det vil gå bra til slutt",
          "At noen andre må ordne alt",
          "At problemet aldri løses i det hele tatt"
        ],
        "correctIndex": 1,
        "explanation": "«Det ordner seg nok» gir trøst og signaliserer at man tror på en god utgang av situasjonen."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare modale partiklers nyanser av holdning i norsk dagligtale",
          "Å forby partikler i offisielle tekster",
          "Å beskrive bussforsinkelser i rushtiden",
          "Å bevise at grammatikk er unødvendig"
        ],
        "correctIndex": 0,
        "explanation": "Teksten følger partiklene jo, vel, nok og visst fra klasserommet til kontorets samtaler med holdningsnyanser."
      }
    ]
  },
  "nb-b2-9": {
    "title": "Upersonlig passiv og formell saksprosa",
    "titlePt": "Upersonlig passiv og formell saksprosa",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Formell saksprosa bruker ofte upersonlig passiv for å fokusere på saken fremfor enkeltpersoner i teksten. «Det ventes stor trafikk ut av byene før påskeferien» er et klassisk eksempel fra nyhetsmeldinger. «Det anbefales derfor at reisende beregner god tid» unngår direkte tiltale og lyder nøytralt. Slike konstruksjoner finnes i offentlige kunngjøringer, rapporter og vedtak fra forvaltningen hver dag. De skaper avstand og autoritet, men kan også virke fjerne for leseren.",
      "På møtet i går ble det vedtatt at alle offentlige bygg skal redusere energiforbruket med tjue prosent. Vedtaket ble kunngjort på kommunens nettsider samme kveld etter at referatet var ferdigstilt. Henrik, som jobber i administrasjonen, måtte skrive høringsvar til flere etater om forslaget. Han hevdet at tallene var usikre, men begrunnet innvendingene sine med konkrete målinger fra byggene. Språket skulle være saksorientert og uten personlige pronomen i hele dokumentet.",
      "På norskkurset øvde klassen på å skrive om samme hendelse både personlig og upersonlig. «Vi vedtok å spare strøm» ble til «det ble vedtatt å spare strøm» i formell stil. Læreren forklarte at passiv flytter fokuset fra den som handler til selve handlingen. Ingrid merket at teksten ble mer formell, men også mer anonym og tung å lese. Klassen diskuterte når myndighetene bør skrive tydelig med subjekt og når passiv passer bedre.",
      "I aviser og rapporter brukes passiv til å presentere fakta uten å peke på kilder ved navn. «Det antas at etterspørselen vil øke» formidler en vurdering som eksperter står bak anonymt. Henrik lærte å begrunne egne påstander med tall, slik at passiven ikke skjuler svak argumentasjon. Til slutt skrev han et levende brev til lokalavisen med personlig take i stedet for passiv. Læreren roste ham fordi teksten nå traff leseren direkte og tydelig."
    ],
    "wordCount": 283,
    "glossary": [
      { "word": "upersonlig passiv", "translation": "passiva impessoal" },
      { "word": "saksprosa", "translation": "prosa formal" },
      { "word": "vedtatt", "translation": "aprovado" },
      { "word": "høringsvar", "translation": "resposta à consulta pública" },
      { "word": "begrunnet", "translation": "justificou" },
      { "word": "antas", "translation": "supõe-se" },
      { "word": "kunngjort", "translation": "anunciado" },
      { "word": "forvaltningen", "translation": "a administração pública" }
    ],
    "targetWords": ["det ventes", "det anbefales", "det ble vedtatt", "passiv", "upersonlig", "formell"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva ble vedtatt på møtet i går ifølge teksten?",
        "options": [
          "At alle skal kjøre mer bil til påske",
          "At offentlige bygg skal redusere energiforbruket med tjue prosent",
          "At høringssvar skal skrives personlig",
          "At aviser skal slutte med passivformer"
        ],
        "correctIndex": 1,
        "explanation": "På møtet ble det vedtatt at alle offentlige bygg skal redusere energiforbruket med tjue prosent innen fem år."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor skrev Henrik til slutt et personlig brev til lokalavisen?",
        "options": [
          "Fordi passivteksten hans ble avvist av redaksjonen",
          "Fordi han ville treffe leseren direkte i stedet for anonym saksprosa",
          "Fordi kommunen forbød passiv i alle dokumenter",
          "Fordi læreren krevde en ekstra oppgave i kurset"
        ],
        "correctIndex": 1,
        "explanation": "Henrik skrev et levende brev med personlig take, og læreren roste ham fordi teksten traff leseren direkte."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «upersonlig passiv» i første avsnitt?",
        "options": [
          "Passiv som skjuler den handlende personen",
          "En setning uten verb i det hele tatt",
          "Skriftlig norsk brukt kun i taler",
          "En form som bare brukes i skjønnlitteratur"
        ],
        "correctIndex": 0,
        "explanation": "Upersonlig passiv som «det ventes» og «det anbefales» fokuserer på saken fremfor enkeltpersoner i teksten."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare upersonlig passiv i formell saksprosa og dens virkning",
          "Å vedta nye regler for energibruk i offentlig sektor",
          "Å kritisere aviser for å bruke passivformer",
          "Å annonsere påsketrafikk ut av byene"
        ],
        "correctIndex": 0,
        "explanation": "Fra trafikkmeldinger til høringssvar viser teksten hvordan passiv skaper nøytralitet, autoritet og noen ganger avstand."
      }
    ]
  },
  "nb-b2-10": {
    "title": "Nominalisering og kompakt sakprosa",
    "titlePt": "Nominalisering og kompakt sakprosa",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "I formell saksprosa forvandles handlinger ofte til substantiver gjennom nominalisering i setningene. «Etter en markant økning i etterspørselen har styret vedtatt utvidelse av kapasiteten» er et typisk eksempel. Ordet økning erstatter verbet øker, og teksten blir tettere og mer formell i tonen. Slike konstruksjoner sparer plass i rapporter, men kan gjøre språket tungt for vanlige lesere. Språkrådet advarer mot det de kaller substantivsyke i offentlige dokumenter.",
      "På kurset forklarte læreren forskjellen med setningen «foreta en gjennomgang av» som eksempel. Ofte kan man skrive «gjennomgå» direkte og gjøre teksten langt mer leservennlig for folk flest. Henrik øvde på å omskrive tunge setninger til enklere verbformer uten å miste presisjon. Ingrid tilføyde at god saksprosa balanserer nøyaktighet med klarhet for mottakerne. Klassen sammenlignet to versjoner av samme melding og valgte den klareste av dem.",
      "I bedriften der Henrik jobber, skrives møtereferater ofte med mange nominaliseringer i hver setning. «Gjennomføringen av vurderingen av nedleggelsen» får kolleger til å sukke høyt på møtene. Lederen ba derfor alle om å skrive kortere setninger med aktive verb fra nå av. Resultatet ble referater som folk faktisk leste ferdig før neste møte i kalenderen. Språket ble mer levende, og misforståelser om ansvar og tidsfrister ble færre.",
      "Likevel har nominalisering en plass i fagprosa der begreper må samles og gjenbrukes presist. «Vurdering», «utvidelse» og «nedleggelse» er etablerte ord i økonomi og administrasjon som leserne kjenner igjen. Ingrid sier at nøkkelen ligger i å dosere, ikke å forby, tunge substantivkonstruksjoner helt. Henrik svarer at leservennlig språk også øker tilliten til det offentlige over tid. Slik blir kompakt sakprosa et håndverk mer enn et sett faste regler. Slike valg viser respekt for leserens tid og tillit til avsenderen i både offentlig og privat sektor."
    ],
    "wordCount": 284,
    "glossary": [
      { "word": "nominalisering", "translation": "a nominalização" },
      { "word": "etterspørselen", "translation": "a demanda" },
      { "word": "utvidelse", "translation": "a expansão" },
      { "word": "gjennomgå", "translation": "revisar, analisar" },
      { "word": "leservennlig", "translation": "fácil de ler" },
      { "word": "substantivsyke", "translation": "doença dos substantivos" },
      { "word": "nedleggelsen", "translation": "o encerramento" },
      { "word": "møtereferater", "translation": "as atas de reunião" }
    ],
    "targetWords": ["nominalisering", "gjennomføring", "vurdering", "utvidelse", "nedleggelse", "leservennlig"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva advarer Språkrådet mot i offentlige dokumenter?",
        "options": [
          "Korte setninger med aktive verb",
          "Det de kaller substantivsyke i dokumentene",
          "Bruk av tall i rapporter og referater",
          "Personlige pronomen i formell prosa"
        ],
        "correctIndex": 1,
        "explanation": "Språkrådet advarer mot det de kaller substantivsyke, der handlinger pakkes inn i tunge substantiver."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor ba lederen alle om kortere setninger med aktive verb?",
        "options": [
          "Fordi referatene aldri ble ferdigstilt i formell stil",
          "Fordi folk skulle lese dem ferdig og forstå ansvar og tidsfrister",
          "Fordi nominalisering er forbudt i bedriften",
          "Fordi Henrik klaget over språket på møtene"
        ],
        "correctIndex": 1,
        "explanation": "Resultatet ble referater folk faktisk leste ferdig, med færre misforståelser om ansvar og tidsfrister på møtene."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «leservennlig» om en tekst i teksten?",
        "options": [
          "Skrevet kun for fagfolk",
          "Enkel å lese og forstå for mottakerne",
          "Full av tunge substantivkonstruksjoner",
          "Oversatt fra et annet språk"
        ],
        "correctIndex": 1,
        "explanation": "Å skrive «gjennomgå» direkte gjør teksten mer leservennlig, fordi den blir enklere å forstå for folk flest."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å drøfte nominalisering og balansen mellom presisjon og klarhet i saksprosa",
          "Å vedta utvidelse av produksjonskapasiteten i bedriften",
          "Å forby alle substantiver i norske dokumenter",
          "Å beskrive hvordan etterspørselen øker i markedet"
        ],
        "correctIndex": 0,
        "explanation": "Fra Språkrådets varsel til bedriftens referater viser teksten nominaliseringens fordeler og språklige kostnader."
      }
    ]
  },
  "nb-b2-11": {
    "title": "Medier, ytringsfrihet og kildekritikk",
    "titlePt": "Medier, ytringsfrihet og kildekritikk",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Det norske medielandskapet preges av sterke redaksjoner som kombinerer ytringsfrihet med redaktøransvar overfor leserne. En nyhetsmelding skal gjengi fakta nøkternt, mens en kronikk argumenterer for et tydelig standpunkt signert av forfatteren. Forskjellen mellom sjangrene er avgjørende for at leseren skal forstå hva som er dokumentert og hva som er meninger. Vær Varsom-plakaten gir etiske retningslinjer for pressen, blant annet krav om samtidig imøtegåelse ved alvorlige beskyldninger. Slike regler beskytter både ytringsfriheten og den enkelte borger mot uriktige påstander.",
      "I sosiale medier spres oppsiktsvekkende overskrifter raskt videre uten at folk sjekker kilden først. Før du deler en sensasjonell nyhet, bør du undersøke om den er bekreftet av flere uavhengige og troverdige kilder. Faktasjekk har blitt en fast del av arbeidet i redaksjoner som møter desinformasjon fra utlandet. Henrik forteller klassen at han tidligere delte en falsk nyhet om en kjendis uten å tenke over saken. Etterpå skammet han seg og lovet å lese hele artikkelen før han trykket på del.",
      "På kurset øvde elevene på kildekritikk med eksempler fra aviser og nettsteder de bruker daglig. De sammenlignet overskriften med selve artikkelen og oppdaget at overskriften ofte var mer dramatisk enn innholdet. Ingrid spurte hvem som hadde skrevet teksten og hvilke kilder forfatteren hadde oppgitt i saken. Læreren forklarte at anonyme kilder krever ekstra forsiktighet og bekreftelse fra flere hold før publisering. Gruppen ble enige om at tillit bygges når mediene retter feil åpent overfor publikum.",
      "Ytringsfriheten beskyttes av Grunnloven, men den innebærer også ansvar for hvordan man ytrer seg offentlig. Henrik mener at sterke meninger beriker samfunnsdebatten så lenge de bygger på verifiserbare fakta. Ingrid svarer at hatprat og bevisste løgner undergraver tilliten som demokratiet trenger for å fungere. Begge er enige om at kildekritikk er en ferdighet alle borgere bør lære seg tidlig i skolegangen. Til syvende og sist avgjør leserens egen dømmekraft kvaliteten på den offentlige samtalen."
    ],
    "wordCount": 308,
    "glossary": [
      { "word": "kildekritikk", "translation": "a crítica de fontes" },
      { "word": "ytringsfrihet", "translation": "a liberdade de expressão" },
      { "word": "desinformasjon", "translation": "a desinformação" },
      { "word": "faktasjekk", "translation": "a checagem de fatos" },
      { "word": "redaktøransvar", "translation": "a responsabilidade editorial" },
      { "word": "troverdige", "translation": "confiáveis" },
      { "word": "imøtegåelse", "translation": "o direito de resposta" },
      { "word": "samtidig", "translation": "simultâneo" }
    ],
    "targetWords": ["kildekritikk", "ytringsfrihet", "desinformasjon", "faktasjekk", "nyhetsmelding", "kronikk"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva er forskjellen på en nyhetsmelding og en kronikk?",
        "options": [
          "Nyheten er kortere enn kronikken alltid",
          "Nyheten gjengir fakta nøkternt, mens kronikken argumenterer for et standpunkt",
          "Kronikken er skrevet av redaktøren selv",
          "Nyheten kan aldri inneholde meninger"
        ],
        "correctIndex": 1,
        "explanation": "En nyhetsmelding skal gjengi fakta nøkternt, mens en kronikk argumenterer for et tydelig standpunkt signert av forfatteren."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor skammet Henrik seg etter å ha delt den falske nyheten?",
        "options": [
          "Fordi kjendisen saksøkte ham for ærekrenkelse",
          "Fordi han delte den uten å sjekke kilden først",
          "Fordi læreren oppdaget feilen i klassen",
          "Fordi nyheten viste seg å være sann"
        ],
        "correctIndex": 1,
        "explanation": "Henrik delte en falsk nyhet uten å tenke over saken, og etterpå lovet han å lese hele artikkelen først."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «imøtegåelse» i Vær Varsom-plakaten?",
        "options": [
          "Å nekte noen å skrive i avisen",
          "Rett til å svare på alvorlige beskyldninger samtidig",
          "Å fjerne en artikkel fra internett",
          "Å betale erstatning for en feil"
        ],
        "correctIndex": 1,
        "explanation": "Plakaten krever blant annet samtidig imøtegåelse, altså rett til å svare på alvorlige beskyldninger i samme sak."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å drøfte ytringsfrihet, redaktøransvar og kildekritikk i norske medier",
          "Å selge abonnementer på riksaviser billigere",
          "Å bevise at sosiale medier bør forbys",
          "Å forklare hvordan en kronikk skrives trinn for trinn"
        ],
        "correctIndex": 0,
        "explanation": "Teksten knytter sjangforskjell, faktasjekk og Grunnlovens ytringsfrihet sammen til leserens ansvar for kildekritikk."
      }
    ]
  },
  "nb-b2-12": {
    "title": "Psykisk helse, utbrenthet og grensesetting",
    "titlePt": "Psykisk helse, utbrenthet og grensesetting",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Psykisk helse nevnes stadig oftere i debatten om arbeidslivet, der tempoet oppleves som stadig høyere. Jevnlige pauser, realistiske frister og åpen dialog med nærmeste leder reduserer risikoen for langvarig stress. Når arbeidspresset holder et høyt nivå over mange måneder, kan kroppen begynne å si ifra med symptomer. Søvnproblemer og konstant uro kan være tidlige tegn på at man er i ferd med å møte veggen. Å ta slike signaler alvorlig tidlig kan forebygge alvorlig utbrenthet senere.",
      "Utbrenthet utvikles sjelden over natten, men gjennom langvarig belastning uten tilstrekkelig avlastning og hvile. Grensesetting handler om å si nei til ekstra oppgaver når kapasiteten allerede er full på jobben. Ingrid forteller at hun tidligere svarte ja til alt og jobbet kvelder hjemme uten betaling. Etter et møte med fastlegen begynte hun å beskytte fritiden sin med faste avtaler om trening. Hun merket at energien kom tilbake gradvis da grensene ble tydeligere i hverdagen.",
      "På norskkurset diskuterte klassen kulturforskjeller i hvordan folk snakker om psykisk helse offentlig. I Norge er det blitt mer vanlig å være åpen om angst og depresjon i mediene de siste årene. Henrik sier at vennen hans fra Sverige opplevde samme åpenhet i sitt arbeidsliv hjemme. Læreren forklarte at helsesykepleier og fastlege er første steg for mange som søker hjelp. Klassen ble enige om at tidlig hjelp styrker både den enkelte og arbeidsplassen som helhet.",
      "Henrik, som selv har kjent på utbrenthet etter et krevende prosjekt, delte erfaringene sine åpent. Han hadde trodd at pauser var tegn på latskap, men lærte at hvile er nødvendig for å yte godt. Etter samtaler med lederen fikk han redusert arbeidsmengden en periode og veiledning underveis. I dag setter han tydelige grenser for e-post om kveldene og i helgene hjemme. Historien hans minner alle på at psykisk helse må tas like alvorlig som fysisk helse."
    ],
    "wordCount": 301,
    "glossary": [
      { "word": "utbrenthet", "translation": "a exaustão" },
      { "word": "grensesetting", "translation": "o estabelecimento de limites" },
      { "word": "arbeidspresset", "translation": "a pressão no trabalho" },
      { "word": "avlastning", "translation": "o alívio" },
      { "word": "møte veggen", "translation": "chegar ao limite" },
      { "word": "uro", "translation": "a inquietação" },
      { "word": "psykisk helse", "translation": "a saúde mental" },
      { "word": "kapasiteten", "translation": "a capacidade" }
    ],
    "targetWords": ["psykisk helse", "utbrenthet", "grensesetting", "arbeidspresset", "møte veggen", "avlastning"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvilke tidlige tegn kan varsle at man møter veggen?",
        "options": [
          "Økt matlyst og bedre søvn",
          "Søvnproblemer og konstant uro",
          "Mer energi på jobben enn før",
          "Bedre konsentrasjon i møter"
        ],
        "correctIndex": 1,
        "explanation": "Søvnproblemer og konstant uro kan være tidlige tegn på at man er i ferd med å møte veggen ved langvarig stress."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor begynte Ingrid å beskytte fritiden sin med faste avtaler?",
        "options": [
          "Fordi fastlegen forbød henne å jobbe kvelder",
          "Fordi hun trengte avlastning og energien kom tilbake med tydelige grenser",
          "Fordi treningssenteret krevde bundet avtale",
          "Fordi lederen påla henne overtidsnekt"
        ],
        "correctIndex": 1,
        "explanation": "Ingrid beskyttet fritiden med trening etter å ha jobbet kvelder uten betaling, og energien kom tilbake gradvis med grenser."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «å møte veggen» ifølge teksten?",
        "options": [
          "Å bygge en vegg på arbeidsplassen",
          "Å nå grensen for belastning og bli utbrent",
          "Å reise til en fjellvegg i helgen",
          "Å nekte å svare på e-poster"
        ],
        "correctIndex": 1,
        "explanation": "Søvnproblemer og uro varsler at man møter veggen, altså når grensen for belastning og risikerer utbrenthet."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare utbrenthet og grensesetting for bedre psykisk helse i arbeidslivet",
          "Å kritisere fastleger for lange ventetider",
          "Å bevise at pauser på jobben er latskap",
          "Å annonsere treningsavtaler for ansatte"
        ],
        "correctIndex": 0,
        "explanation": "Gjennom Ingrid og Henrik viser teksten tidlige tegn, grensesetting og åpenhet som forebygging mot utbrenthet."
      }
    ]
  },
  "nb-b2-13": {
    "title": "Samisk kultur, urfolksrettigheter og Sápmi",
    "titlePt": "Samisk kultur, urfolksrettigheter og Sápmi",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Sápmi er det samiske hjemlandet som strekker seg over store deler av Nord-Norge, Sverige, Finland og Russland. Samene er anerkjent som urfolk i Norge, med rettigheter som er nedfelt i grunnloven og i spesiallovgiving. Sametinget i Karasjok representerer samiske interesser i saker om språk, kultur og arealbruk i nord. Fornorskingspolitikken innebar at samiske og kvenske barn ble sendt på internatskoler der bare norsk var tillatt. Denne politikken preget generasjoner og førte til tap av språk og kulturell stolthet i mange familier.",
      "I dag arbeider staten med å styrke samisk språk og rettigheter gjennom lover og bevilgninger til undervisning. Stadig flere unge tar tilbake språket som besteforeldrene ikke fikk bruke på skolen under fornorskingen. Reindriften er en sentral næring og kulturform, der flyttsamene følger dyrene mellom vinter- og sommerbeite. Konflikter om vindkraft og gruver skaper likevel spenninger mellom samiske interesser og nasjonale energibehov. Høyesterett har slått fast at samiske rettigheter etter menneskerettighetene må veie tungt i slike saker.",
      "På norskkurset lærte klassen om joik, samisk musikkform som uttrykker følelser og tilhørighet til sted og slekt. Læreren spilte et opptak der en joiker fremførte en personlig joik for sin egen mor. Ingrid sa at hun ble rørt av hvor personlig og ærlig uttrykket opplevdes i stemmen. Henrik forklarte at samekofte og fargerike bånd signaliserer familie og region i Sápmi. Begge var enige om at kunnskap om urfolk tilhører allmenndannelsen i Norge i dag.",
      "I mediene høres samisk musikk og joik stadig oftere på nasjonale scener og festivaler om sommeren. Unge samer bruker sosiale medier til å dele språk, håndverk og debattinnlegg om rettigheter og naturvern. Samtidig opplever mange diskriminering og hets når de står frem med samisk identitet offentlig. Derfor understreker Sametinget betydningen av kunnskap i skolen allerede fra barneskolen av. Målet er et samfunn der samisk kultur lever videre med stolthet og likeverd med majoriteten."
    ],
    "wordCount": 304,
    "glossary": [
      { "word": "urfolk", "translation": "povo indígena" },
      { "word": "Sametinget", "translation": "o Parlamento Sámi" },
      { "word": "reindriften", "translation": "a criação de renas" },
      { "word": "fornorskingspolitikken", "translation": "a política de norueguização" },
      { "word": "joik", "translation": "o canto joik" },
      { "word": "sommerbeite", "translation": "a pastagem de verão" },
      { "word": "internatskoler", "translation": "escolas internas" },
      { "word": "diskriminering", "translation": "a discriminação" }
    ],
    "targetWords": ["urfolk", "Sametinget", "reindriften", "fornorskingspolitikken", "joik", "Sápmi"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva innebar fornorskingspolitikken for samiske barn?",
        "options": [
          "At de fikk gratis laptop på skolen",
          "At de ble sendt på internatskoler der bare norsk var tillatt",
          "At de lærte joik og reindrift i timene",
          "At samisk språk ble obligatorisk fag"
        ],
        "correctIndex": 1,
        "explanation": "Fornorskingspolitikken innebar at samiske og kvenske barn ble sendt på internatskoler der bare norsk var tillatt."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor tar stadig flere unge tilbake det samiske språket?",
        "options": [
          "Fordi staten forbyr norsk i skolen nå",
          "Fordi de ønsker å gjenoppbygge språket besteforeldrene ikke fikk bruke",
          "Fordi reindriften krever samisk på alle møter",
          "Fordi joik er populært i sosiale medier"
        ],
        "correctIndex": 1,
        "explanation": "Unge tar tilbake språket som besteforeldrene ikke fikk bruke på skolen, i et arbeid for å styrke samisk rettigheter og kultur."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «joik» i klassens opplevelse?",
        "options": [
          "En samisk dans fra Sápmi",
          "En personlig sangform som uttrykker følelser for sted og slekt",
          "En tradisjonell samekofte med farger",
          "Et møte i Sametinget i Karasjok"
        ],
        "correctIndex": 1,
        "explanation": "Joik er samisk musikkform som uttrykker følelser og tilhørighet til sted og slekt, ofte personlig og ærlig."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare samisk kultur, fornorsking og kampen for urfolksrettigheter i Norge",
          "Å overbevise leseren om å slutte med reindrift",
          "Å annonsere en festival med joik om sommeren",
          "Å kritisere Sametinget for bevilgningene sine"
        ],
        "correctIndex": 0,
        "explanation": "Teksten følger Sápmi fra fornorsking til dagens språkgjenoppbygging, vindkraftkonflikter og synlig joik i mediene."
      }
    ]
  },
  "nb-b2-14": {
    "title": "Byutvikling, arkitektur og bilfrie byrom",
    "titlePt": "Byutvikling, arkitektur og bilfrie byrom",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Norske byer gjennomgår en omfattende byutvikling der fortetting og nye knutepunkter former sentrum på nytt. Der det tidligere lå motorveier og containere langs havna i Oslo, finnes nå badeplasser og biblioteker ved fjorden. Planene prioriterer kollektivtransport, sykkelveier og grønne lunger framfor nye parkeringsplasser for biler. Mjøstårnet i Brumunddal er et kjent eksempel på moderne trebygg i høyden ved Mjøsa. Bruk av massivtre binder karbon og gir et varmt innemiljø for beboerne i bygningen.",
      "Fortetting betyr at byen bygges tettere rundt kollektivknutepunkter i stedet for å spre seg utover jordene. Innbyggerne får kortere avstand til skole, handel og offentlig transport i hverdagen sin. Samtidig frykter noen at grønne områder forsvinner når boliger presses inn i hver ledige lomme. Arkitektene strever derfor med å bevare særpreg og utsikt mot fjell og vann i nye prosjekter. Debatten handler om hvordan byens identitet kan bevares under veksten framover.",
      "I Bergen diskuterer bystyret om gågaten skal utvides til hele sentrum før neste turistsesong. Butikkene er delte, der noen frykter tap av kunder som kommer med bil til sentrum. Ingrid, som bor i byen, mener at bilfrie gater gir mer liv mellom husene om sommeren. Henrik svarer at gode bussforbindelser er avgjørende for at folk velger bort bilen frivillig. Begge peker på at barn må kunne gå trygt til skolen uten tung trafikk i gatene.",
      "Internasjonalt imponeres arkitekter over hvordan Norge kombinerer trebygg, fjordtilgang og lavutslipp i nye distrikter. Likevel minner miljøorganisasjoner om at materialer og transport under bygging også gir store utslipp. En konsekvensutredning av hvert prosjekt skal derfor vise utslipp gjennom hele levetiden til bygget. Byutvikling blir dermed et spørsmål om klima, økonomi og trivsel på samme tid for innbyggerne. Fremtidsbyen skal være tett, grønn og tilgjengelig for alle som bor der lenge."
    ],
    "wordCount": 289,
    "glossary": [
      { "word": "byutvikling", "translation": "o desenvolvimento urbano" },
      { "word": "fortetting", "translation": "o adensamento" },
      { "word": "knutepunkt", "translation": "o polo de transporte" },
      { "word": "massivtre", "translation": "madeira maciça" },
      { "word": "særpreg", "translation": "a característica própria" },
      { "word": "grønne lunger", "translation": "áreas verdes" },
      { "word": "bilfrie", "translation": "livres de carros" },
      { "word": "konsekvensutredning", "translation": "estudo de impacto" }
    ],
    "targetWords": ["byutvikling", "fortetting", "massivtre", "grønne lunger", "bilfrie", "knutepunkt"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva finnes nå der motorveier og containere lå i Oslo havn?",
        "options": [
          "Nye parkeringsplasser for biler",
          "Badeplasser, biblioteker og gågater ved fjorden",
          "Et stort kjøpesenter med kinosaler",
          "Industriområder langs hele fjorden"
        ],
        "correctIndex": 1,
        "explanation": "Der motorveier og containere lå langs havna i Oslo, finnes nå badeplasser, biblioteker og lange gågater ved fjorden."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor bekymrer fortetting noen innbyggere i byene?",
        "options": [
          "Fordi boliger blir billigere for alle",
          "Fordi grønne områder kan forsvinne og særpreg gå tapt",
          "Fordi kollektivtransporten blir bedre",
          "Fordi trebygg binder for lite karbon"
        ],
        "correctIndex": 1,
        "explanation": "Noen frykter at grønne områder forsvinner, og arkitektene må bevare særpreg og utsikt mot fjell og vann."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «fortetting» i byutviklingen?",
        "options": [
          "Å bygge byen tettere rundt knutepunkter i stedet for å spre seg",
          "Å plante flere trær i sentrumsgatene",
          "Å tette fjorden med nye brygger",
          "Å øke antall biler i sentrum"
        ],
        "correctIndex": 0,
        "explanation": "Fortetting betyr at byen bygges tettere rundt kollektivknutepunkter i stedet for å spre seg utover jordene."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å drøfte byutvikling, fortetting og bilfrie byrom med trebygg i Norge",
          "Å selge leiligheter i Mjøstårnet til høye priser",
          "Å kritisere alle nye bygg i Bergen sentrum",
          "Å forklare hvordan massivtre produseres industrielt"
        ],
        "correctIndex": 0,
        "explanation": "Fra Oslos havn til Mjøstårnet i tre drøfter teksten hvordan tette, grønne byer kan kombineres med klima og trivsel."
      }
    ]
  },
  "nb-b2-15": {
    "title": "Innovasjon, gründerskap og digitalisering",
    "titlePt": "Innovasjon, gründerskap og digitalisering",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Norge har blitt et foregangsland i digitalisering av offentlige tjenester som innbyggerne bruker daglig. Felles portaler gjør at borgere slipper å levere de samme opplysningene til flere etater i systemet. Samtidig må myndighetene sørge for gode alternativer for dem som ikke er digitale av ulike grunner. Inkludering i skjæringspunktet mellom teknologi og humaniora er et viktig tema i fagdebatten. Verdiskaping gjennom nye løsninger gir arbeidsplasser i oppstartsbedrifter over hele landet.",
      "En ny norsk oppstartsbedrift har utviklet sensorer som oppdager lekkasjer i vannrør automatisk før store skader oppstår. Gründeren bak ideen fikk støtte fra et innovasjonsmiljø i Trondheim med kontorplasser og mentorer. Produktet selges nå til kommuner som ønsker å spare både vann og penger på vedlikehold av rørnett. Historien viser hvordan gründere kan kombinere teknisk kunnskap med samfunnsnyttige formål i praksis. Investorer følger spent med på om selskapet klarer å vokse internasjonalt framover.",
      "På kurset diskuterte klassen etiske sider ved automatisering og kunstig intelligens i arbeidslivet. Ingrid sa at digitale tjenester frigjør tid til mer menneskelig arbeid med innbyggerne i kommunen. Henrik svarte at enkelte jobber forsvinner, særlig rutineoppgaver som maskiner utfører raskere og billigere. Begge var enige om at opplæring må følge teknologien for at ingen skal falle utenfor. Digital kompetanse regnes derfor som like viktig som fagkunnskap i mange yrker nå.",
      "Staten legger til rette for innovasjon gjennom skatteordninger, lån og støtte til forskning ved universiteter. Likevel opplever gründere at regelverket kan være tungt for små selskaper i oppstartsfasen. Debatten handler om hvordan man kan stimulere nyskaping uten å senke sikkerhetskrav og forbrukervern. For Norge, med høy oljeavhengighet, er digital verdiskaping en nøkkel til omstilling etter oljealderen. Slik blir innovasjon både økonomisk strategi og samfunnsvisjon i det lange løp."
    ],
    "wordCount": 281,
    "glossary": [
      { "word": "digitalisering", "translation": "a digitalização" },
      { "word": "gründere", "translation": "empreendedores" },
      { "word": "verdiskaping", "translation": "a criação de valor" },
      { "word": "skjæringspunktet", "translation": "a interseção" },
      { "word": "oppstartsbedrift", "translation": "startup" },
      { "word": "inkludering", "translation": "a inclusão" },
      { "word": "sensorer", "translation": "sensores" },
      { "word": "lekkasjer", "translation": "vazamentos" }
    ],
    "targetWords": ["digitalisering", "gründere", "verdiskaping", "oppstartsbedrift", "inkludering", "innovasjon"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva har den norske oppstartsbedriften utviklet?",
        "options": [
          "En app for å bestille kaffe",
          "Sensorer som oppdager lekkasjer i vannrør automatisk",
          "En robot som utfører alle rutinejobber",
          "Et nytt sosialt medium for kommuner"
        ],
        "correctIndex": 1,
        "explanation": "Oppstartsbedriften har utviklet sensorer som oppdager lekkasjer i vannrør automatisk før store skader rekker å oppstå."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor må myndighetene sørge for ikke-digitale alternativer?",
        "options": [
          "Fordi datamaskiner er forbudt i etater",
          "For dem som ikke er digitale av ulike grunner, slik at ingen faller utenfor",
          "Fordi fellesportaler er for trege",
          "Fordi gründere ønsker analoge tjenester"
        ],
        "correctIndex": 1,
        "explanation": "Samtidig må myndighetene sørge for gode alternativer for dem som ikke er digitale, altså inkludering i digitaliseringen."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «verdiskaping» i innovasjonsdebatten?",
        "options": [
          "Å trykke nye sedler i sentralbanken",
          "Å skape nye verdier, løsninger og arbeidsplasser",
          "Å øke skatten på alle bedrifter",
          "Å samle data fra innbyggerne"
        ],
        "correctIndex": 1,
        "explanation": "Verdiskaping gjennom nye løsninger gir arbeidsplasser, og digital verdiskaping er nøkkel til omstilling etter oljealderen."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å drøfte innovasjon, gründerskap og digitalisering med etisk inkludering i Norge",
          "Å selge sensorer til vannverk over hele landet",
          "Å bevise at automatisering er alltid negativt",
          "Å annonsere et nytt innovasjonsmiljø i Trondheim"
        ],
        "correctIndex": 0,
        "explanation": "Teksten vever offentlige portaler, en sensoroppstart og opplæringsdebatten sammen til et bilde av digital omstilling."
      }
    ]
  },
  "nb-b2-16": {
    "title": "Faste og løse verbforbindelser: betydningsforskjell",
    "titlePt": "Faste og løse verbforbindelser: betydningsforskjell",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Norsk har mange verb som endrer betydning alt etter om de skrives sammen eller skilles i setningen. «Legen undersøkte pasienten nøye» betyr at legen foretok en medisinsk undersøkelse på sykehuset. «Barnet søkte under sengen etter ballen» betyr derimot at barnet lette fysisk under møbelet i rommet. Forskjellen mellom undersøke og søke under er liten i bokstavene, men stor i meningen for lytteren. Slike feller er kjent for alle som lærer norsk som andrespråk i voksen alder.",
      "På kurset forklarte læreren par som overtale og tale over med eksempler fra hverdagen til elevene. «Jeg overtalte ham til å bli» betyr at jeg overbeviste ham med argumenter og gode grunner. «Tale over» brukes derimot i betydningen snakke over noen, slik at man avbryter den andre. Ingrid noterte at utsette betyr å flytte noe til en senere tid i kalenderen. Å sette ut betyr å sette noe fysisk ute, for eksempel planter på balkongen om sommeren.",
      "Henrik fortalte klassen om en morgen da kaffekjelen sto på komfyren og telefonen ringte samtidig. Han skulle sette over kaffen til gjestene, men samtalen fikk ham til å utsette avreisen med to timer. Læreren lo og sa at setningen hans viste begge formene i bruk på én gang. Klassen øvde med setninger om å oversette tekster og å avbryte møter når tiden rant ut. Etter timen følte Henrik seg tryggere på forskjellen mellom faste og løse forbindelser.",
      "I ordbøker markeres betydningen ofte med eksempler som viser hva verbet betyr i sammenhengen. Å gjennomgå en tekst betyr å lese den nøye fra start til slutt med kritiske øyne. Å gå gjennom en tunnel betyr derimot å bevege seg fysisk gjennom den mørke passasjen. Sofie skrev begge eksemplene i boken sin og øvde på å bruke dem i egne setninger. Hun visste at små forskjeller i skrift kan endre hele meningen i en viktig e-post."
    ],
    "wordCount": 306,
    "glossary": [
      { "word": "undersøkte", "translation": "examinou" },
      { "word": "overtale", "translation": "persuadir" },
      { "word": "utsette", "translation": "adiar" },
      { "word": "oversette", "translation": "traduzir" },
      { "word": "avbryte", "translation": "interromper" },
      { "word": "gjennomgå", "translation": "revisar" },
      { "word": "kaffekjelen", "translation": "a cafeteira" },
      { "word": "avreisen", "translation": "a partida" }
    ],
    "targetWords": ["undersøkte", "overtale", "utsette", "oversette", "avbryte", "gjennomgå"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva betyr «legen undersøkte pasienten» ifølge teksten?",
        "options": [
          "Legen lette etter pasienten i bygningen",
          "Legen foretok en medisinsk undersøkelse på sykehuset",
          "Legen søkte under sengen etter pasienten",
          "Legen avbrøt samtalen med pasienten"
        ],
        "correctIndex": 1,
        "explanation": "«Legen undersøkte pasienten nøye» betyr at legen foretok en medisinsk undersøkelse, i motsetning til å søke under sengen."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor satte Henrik over kaffen, men utsatte likevel avreisen?",
        "options": [
          "Fordi kaffekjelen var ødelagt den morgenen",
          "Fordi telefonsamtalen fikk ham til å flytte avreisen to timer",
          "Fordi gjestene ba ham om å bli lenger",
          "Fordi toget til byen var innstilt"
        ],
        "correctIndex": 1,
        "explanation": "Henrik skulle sette over kaffen, men samtalen fikk ham til å utsette avreisen med to timer den morgenen."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «å gjennomgå en tekst» i siste avsnitt?",
        "options": [
          "Å gå fysisk gjennom en tunnel av papir",
          "Å lese teksten nøye fra start til slutt",
          "Å sette teksten ut på balkongen",
          "Å avbryte lesingen midt i avsnittet"
        ],
        "correctIndex": 1,
        "explanation": "Å gjennomgå en tekst betyr å lese den nøye fra start til slutt, i motsetning til å gå gjennom en tunnel."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å vise betydningsforskjeller mellom faste og løse verbforbindelser i norsk",
          "Å lære leseren å brygge kaffe på komfyren",
          "Å beskrive hvordan leger undersøker pasienter",
          "Å overbevise alle om å aldri avbryte møter"
        ],
        "correctIndex": 0,
        "explanation": "Gjennom par som undersøke og søke under viser teksten hvordan sammenstilling av verb endrer meningen."
      }
    ]
  },
  "nb-b2-17": {
    "title": "Forbehold, innvendinger og nyansert enighet",
    "titlePt": "Forbehold, innvendinger og nyansert enighet",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "I saklig debatt er det sjelden alt enten svart eller hvitt i spørsmålene som diskuteres offentlig. Tallene viser for så vidt en nedgang i arbeidsledigheten, men bildet er mer sammensatt enn overskrifter antyder. Nedgangen skyldes delvis sesongvariasjoner i bygg og landbruk over hele landet ifølge statistikken. Det er derfor grunn til å tolke tallene med varsomhet før man trekker bastante slutninger. Nyansert enighet styrker tilliten i samfunnsdebatten mer enn bastante påstander gjør.",
      "På kurset øvde klassen på å formulere forbehold med uttrykk som for så vidt og likefullt i setninger. Du har et godt poeng når det gjelder kostnader, sa Ingrid til Henrik med et smil. Likefullt mener jeg at vi må se på den langsiktige gevinsten før vi avviser ideen helt. Henrik svarte at han var enig i hovedsaken, men at innvendingen om risikoen måtte tas på alvor. Slik lærer elevene å være uenige uten å være ufine mot hverandre.",
      "I lokalpolitikken møtes slike nyanser daglig i saker om budsjett, skole og eldreomsorg i kommunen. Politikerne må balansere krav fra ulike grupper samtidig som økonomien setter klare grenser for vedtak. Tvert imot hevdet opposisjonen at kuttene ville ramme de svakeste innbyggerne hardest i hverdagen. Ordføreren svarte rolig at tallene ble gjennomgått på nytt før endelig avgjørelse ble fattet. Etter møtet takket begge sider hverandre for en saklig tone tross uenigheten.",
      "Henrik avsluttet debattøvelsen med å si at han ville ha forbehold mot forslaget i første omgang. Han ba om flere tall fra administrasjonen før klassen tok stilling til saken i timen. Ingrid nikket og sa at varsom tolkning av statistikk var et tegn på styrke, ikke svakhet. Læreren roste begge for diplomatiske svar som både anerkjente og utfordret motpartens argumenter. Slik ble nyansert enighet et verktøy elevene kunne bruke i arbeidslivet framover."
    ],
    "wordCount": 293,
    "glossary": [
      { "word": "forbehold", "translation": "a ressalva" },
      { "word": "innvending", "translation": "a objeção" },
      { "word": "for så vidt", "translation": "até certo ponto" },
      { "word": "likefullt", "translation": "ainda assim" },
      { "word": "nyansert", "translation": "nuanceado" },
      { "word": "tvert imot", "translation": "pelo contrário" },
      { "word": "sesongvariasjoner", "translation": "as variações sazonais" },
      { "word": "statistikken", "translation": "as estatísticas" }
    ],
    "targetWords": ["forbehold", "innvending", "for så vidt", "likefullt", "tvert imot", "nyansert"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva skyldes nedgangen i arbeidsledigheten delvis, ifølge teksten?",
        "options": [
          "Høyere skatter på bedrifter i hele landet",
          "Sesongvariasjoner i bygg og landbruk",
          "Flere pensjonister på arbeidsmarkedet",
          "Stans i all industriell produksjon"
        ],
        "correctIndex": 1,
        "explanation": "Nedgangen skyldes delvis sesongvariasjoner i bygg og landbruk, så tallene må tolkes med varsomhet."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor ba Henrik om flere tall før klassen tok stilling?",
        "options": [
          "Fordi han ville utsette debatten til neste uke",
          "Fordi han hadde forbehold og ville tolke statistikken varsomt",
          "Fordi Ingrid motsatte seg hele forslaget hans",
          "Fordi administratoren nektet å levere tall"
        ],
        "correctIndex": 1,
        "explanation": "Henrik hadde forbehold mot forslaget og ba om flere tall før klassen tok stilling til saken."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «likefullt» i Ingrids svar til Henrik?",
        "options": [
          "Derfor avviser vi ideen umiddelbart",
          "Likevel, til tross for poenget ditt om kostnader",
          "Tvert imot, helt motsatt av det du sier",
          "For så vidt er poenget ditt feil"
        ],
        "correctIndex": 1,
        "explanation": "Ingrid sa likefullt at man må se på den langsiktige gevinsten, altså likevel til tross for kostnadspoenget."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å lære forbehold, innvendinger og nyansert enighet i saklig debatt",
          "Å bevise at arbeidsledigheten er på vei ned for godt",
          "Å kritisere opposisjonen i lokalpolitikken sterkt",
          "Å annonsere et debattmøte om budsjett og skole"
        ],
        "correctIndex": 0,
        "explanation": "Fra statistikk til lokalpolitikken viser teksten hvordan for så vidt og likefullt skaper diplomatiske, nyanserte svar."
      }
    ]
  },
  "nb-b2-18": {
    "title": "Politikk, Stortinget og koalisjonsregjeringer",
    "titlePt": "Politikk, Stortinget og koalisjonsregjeringer",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Ved stortingsvalg hvert fjerde år velges representanter fra alle fylker til Stortinget i Oslo. Det norske valgsystemet er forholdstallsvalg, der partienes stemmeandel avgjør hvor mange mandater de får. Sperregrensen på fire prosent sikrer at små partier må kjempe for å bli representert nasjonalt i tillegg. Høy valgdeltakelse, ofte over sytti prosent, preger valgkampene med saklige partilederdebatter på fjernsyn. Disse debattene gir velgerne innsikt i partienes standpunkter før de avgir stemme.",
      "I norsk politikk er kompromisser mellom ulike partier helt avgjørende i hverdagen på Stortinget. Det finnes sjelden ett parti med rent flertall alene i nasjonalforsamlingen gjennom en hel stortingsperiode. Koalisjonsregjeringer dannes derfor av flere partier som enes om en felles plattform før regjeringsdannelsen. Mindretaltsregjeringer må søke støtte sak for sak hos opposisjonen for å få flertall i salen. Denne forhandlingskulturen preger lovgivningen og gjør store reformer ofte brede og varige.",
      "Ingrid, som studerer statsvitenskap, forklarer at velgerne verdsetter stabilitet høyere enn raske vendinger i politikken. Hun peker på at bred enighet om pensjon og energi har gitt ro i samfunnet over tid. Henrik svarer at kompromisser også kan virke handlingslammende når kriser krever raske og tydelige vedtak. Begge er enige om at debatten på Stortinget speiler konfliktene og verdiene i befolkningen. Valgkampen neste år vil vise om velgerne ønsker kursendring eller fortsettelse av nåværende linje.",
      "På kurset diskuterte klassen forskjellen mellom norsk politikk og systemene i hjemlandene til elevene. Mange ble overrasket over hvor stor plass saklig argumentasjon får i norske valgkamper på fjernsyn. Læreren forklarte at tillit mellom partiene bygges gjennom år med samarbeid i komiteer og forhandlinger. Ingrid tilføyde at opposisjonen spiller en viktig rolle som kontrollør av regjeringens arbeid og budsjett. Slik fungerer demokratiet i praksis, med flertall, mindretall og respekt i salen."
    ],
    "wordCount": 286,
    "glossary": [
      { "word": "Stortinget", "translation": "o Parlamento norueguês" },
      { "word": "koalisjonsregjeringer", "translation": "os governos de coalizão" },
      { "word": "valgdeltakelse", "translation": "a participação eleitoral" },
      { "word": "sperregrensen", "translation": "a cláusula de barreira" },
      { "word": "flertall", "translation": "a maioria" },
      { "word": "opposisjonen", "translation": "a oposição" },
      { "word": "mandater", "translation": "as cadeiras" },
      { "word": "forhandlingskulturen", "translation": "a cultura de negociação" }
    ],
    "targetWords": ["Stortinget", "koalisjonsregjeringer", "valgdeltakelse", "sperregrensen", "flertall", "opposisjon"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvor ofte holdes stortingsvalg i Norge?",
        "options": [
          "Hvert andre år",
          "Hvert fjerde år",
          "Hvert sjette år",
          "Kun ved krise eller oppløsning"
        ],
        "correctIndex": 1,
        "explanation": "Ved stortingsvalg hvert fjerde år velges representanter fra alle fylker til Stortinget i Oslo."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor dannes koalisjonsregjeringer i Norge?",
        "options": [
          "Fordi loven forbyr ettpartiregjeringer",
          "Fordi det sjelden finnes ett parti med rent flertall alene",
          "Fordi velgerne ønsker mange ministre",
          "Fordi opposisjonen krever deltakelse i regjeringen"
        ],
        "correctIndex": 1,
        "explanation": "Det finnes sjelden ett parti med rent flertall alene, så koalisjonsregjeringer dannes av flere partier med felles plattform."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «sperregrensen» på fire prosent?",
        "options": [
          "En avgift partier betaler til staten",
          "Grensen små partier må passere for nasjonal representasjon",
          "Et forbud mot debatter på fjernsyn",
          "Antall mandater et parti minst får"
        ],
        "correctIndex": 1,
        "explanation": "Sperregrensen på fire prosent sikrer at små partier må kjempe for å passere grensen og bli representert nasjonalt."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare stortingsvalg, flertall og koalisjonsregjeringer i norsk politikk",
          "Å overbevise leseren om å stemme på ett parti",
          "Å kritisere høy valgdeltakelse i valgkampene",
          "Å beskrive partilederdebatter på fjernsyn dramaturgisk"
        ],
        "correctIndex": 0,
        "explanation": "Teksten presenterer forholdstallsvalg og sperregrense og viser hvorfor kompromisser preger lovgivningen i salen."
      }
    ]
  },
  "nb-b2-19": {
    "title": "Sjømat, havbruk og bærekraftig matproduksjon",
    "titlePt": "Sjømat, havbruk og bærekraftig matproduksjon",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Norge er blant verdens største eksportører av sjømat, med laks og ørret som ledende produkter fra havbruket. Gjennom strengere fiskekvoter og bedre teknologi for lukkede merder håper forskere å gjøre produksjonen mer bærekraftig. Havbruket skaper tusenvis av arbeidsplasser langs kysten, fra Finnmark i nord til Agder i sør. Samtidig møter næringen kritikk for lakselus, fôrspill og påvirkning på ville fiskestammer i fjordene. Balansen mellom verdiskaping og naturhensyn preger debatten om sjømat i Norge.",
      "Matsvinn står for store globale utslipp av klimagasser i matproduksjon og forbruk over hele verden. Ved å datomerke varer med «best før, ofte god etter» reduserer norske dagligvarekjeder mengden spiselig mat som kastes. Ingrid forteller at familien planlegger innkjøpene nøye hver uke for å unngå svinn fra kjøleskapet hjemme. Henrik viser til kortreist mat som et supplement til storeksporten av laks fra fjordene. Begge poengene handler om å spise smartere uten å ofre kvaliteten på maten.",
      "På kurset diskuterte klassen overfiske og hvordan kvoter fastsettes av myndigheter og forskere sammen. Fiskekvoter skal sikre at bestandene i havet tåler fangsten som tas ut hvert eneste år. Læreren forklarte at lukkede merder kan hindre rømming av oppdrettsfisk ut i naturen. Likevel gjenstår utfordringer med sykdom og lus som krever streng kontroll i anleggene langs kysten. Forskningen på fôr fra alger og insekter kan redusere belastningen fra villfisk betydelig framover.",
      "Forbrukerne i Europa etterspør stadig etisk og miljøvennlig sjømat med full sporbarhet fra hav til bord. Norske produsenter svarer med sertifiseringer og åpenhet om hvordan fisken har blitt produsert i fjordene. Ingrid sier at nordisk mattradisjon med tørrfisk og lutefisk fortsatt står sterkt i hjemmene. Henrik tilføyer at nye retter med sjømat tiltrekker unge kokker i byene om sommeren. Slik forenes gamle tradisjoner med framtidens bærekraftige matproduksjon på tallerkenen."
    ],
    "wordCount": 289,
    "glossary": [
      { "word": "havbruket", "translation": "a aquicultura" },
      { "word": "matsvinn", "translation": "o desperdício de alimentos" },
      { "word": "fiskekvoter", "translation": "as cotas de pesca" },
      { "word": "sjømat", "translation": "os frutos do mar" },
      { "word": "overfiske", "translation": "a sobrepesca" },
      { "word": "kortreist mat", "translation": "alimento de origem local" },
      { "word": "lakselus", "translation": "o piolho do salmão" },
      { "word": "sporbarhet", "translation": "a rastreabilidade" }
    ],
    "targetWords": ["havbruk", "matsvinn", "fiskekvoter", "sjømat", "overfiske", "bærekraftig"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva skal lukkede merder og strengere kvoter bidra til?",
        "options": [
          "Å øke eksporten av laks til Europa",
          "Å gjøre sjømatproduksjonen mer bærekraftig",
          "Å redusere antall arbeidsplasser langs kysten",
          "Å fjerne lakselus helt fra fjordene"
        ],
        "correctIndex": 1,
        "explanation": "Gjennom strengere fiskekvoter og lukkede merder håper forskere å gjøre sjømatproduksjonen mer bærekraftig i Norge."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor merker butikkene varer med «best før, ofte god etter»?",
        "options": [
          "For å øke salget av nye produkter",
          "For å redusere mengden spiselig mat som kastes",
          "Fordi loven krever ny merking av all mat",
          "Fordi kundene klager over datomerking"
        ],
        "correctIndex": 1,
        "explanation": "Ved å bruke teksten «best før, ofte god etter» reduserer kjedene matsvinnet av spiselig mat som ellers kastes."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «kortreist mat» i samtalen?",
        "options": [
          "Mat importert fra fjerne kontinenter",
          "Mat produsert nær der den spises, med kort transport",
          "Mat som er laget i løpet av kort tid",
          "Mat servert på restaurant i sentrum"
        ],
        "correctIndex": 1,
        "explanation": "Henrik viser til kortreist mat som supplement, altså mat produsert nær forbrukeren med kort transportvei."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å drøfte havbruk, kvoter og bærekraftig matproduksjon fra fjord til bord",
          "Å selge laks og ørret til europeiske markeder",
          "Å overbevise alle om å slutte å spise fisk",
          "Å beskrive hvordan tørrfisk tørkes i fjordene"
        ],
        "correctIndex": 0,
        "explanation": "Teksten knytter havbrukets verdiskaping til kvoter, matsvinn og forbrukernes krav om sporbarhet og bærekraft."
      }
    ]
  },
  "nb-b2-20": {
    "title": "Samtidslitteratur, scenekunst og kulturanalyse",
    "titlePt": "Samtidslitteratur, scenekunst og kulturanalyse",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Gjennom en lavmælt, men intens fortellerstemme skildrer en ny roman ensomhet i en liten kystbygd i nord. Forfatteren balanserer mesterlig mellom sårbarhet og tørr humor i hverdagsscenene fra bygda gjennom boken. Leseren møter en ung kvinne som vender hjem etter mange år i hovedstaden og storbylivet. Langsomt avdekkes spenninger i familien som bunner i gamle konflikter om arv og tilhørighet. Romanen har blitt en av årets mest omtalte titler i norsk samtidslitteratur.",
      "På Nationaltheatret i Oslo settes Jon Fosses dramatikk jevnlig opp med minimalistisk scenografi og lange pauser. Fosse fikk Nobelprisen i litteratur for sin nyskapende dramatikk og prosa der gjentakelser sier mer enn monologer. Skuespillerne bærer stykkene med presis tolkning av stillhet, blikk og små bevegelser på scenen. Kritikere roser hvordan virkemidler som pause og repetisjon skaper spenning uten store virkemidler ellers. Publikum sitter tause etter forestillingen og tenker lenge over det de har sett på scenen.",
      "På kurset analyserte klassen et utdrag fra romanen med fokus på fortellerstemme og billedspråk. Ingrid pekte på hvordan forfatteren bruker havet som metafor for tap og håp gjennom hele teksten. Henrik svarte at den tørre humoren gjorde de vonde scenene lettere å bære for leseren. Læreren forklarte at tolkning aldri er endelig, fordi lesere bringer egne erfaringer inn i verket. Samtalen fortsatte lenge etter timen om hva romanens slutning egentlig betydde for hovedpersonen.",
      "Scenekunst og litteratur speiler hverandre ved at begge utforsker hva det vil si å være menneske i dag. Samtidslitteraturen tar opp temaer som klima, identitet og ensomhet i et digitalisert samfunn i endring. Kritikere debatterer om verkenes kvalitet måles best av priser eller av lesernes langvarige engasjement over tid. Ingrid mener at gode bøker og forestillinger etterlater spørsmål hos publikum lenge etterpå. Henrik er enig og tilføyer at kulturanalyse lærer oss å se vår egen tid klarere."
    ],
    "wordCount": 298,
    "glossary": [
      { "word": "fortellerstemme", "translation": "a voz narrativa" },
      { "word": "samtidslitteratur", "translation": "a literatura contemporânea" },
      { "word": "virkemidler", "translation": "os recursos expressivos" },
      { "word": "tolkning", "translation": "a interpretação" },
      { "word": "scenekunst", "translation": "as artes cênicas" },
      { "word": "erfaringer", "translation": "as experiências" },
      { "word": "metafor", "translation": "a metáfora" },
      { "word": "ensomhet", "translation": "a solidão" }
    ],
    "targetWords": ["samtidslitteratur", "fortellerstemme", "virkemidler", "dramatikk", "tolkning", "scenekunst"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva skildrer romanen ifølge teksten?",
        "options": [
          "En reise gjennom storbyer i Europa",
          "Ensomhet i en liten kystbygd i nord",
          "Livshistorien til en berømt skuespiller",
          "Byggingen av en ny bro over fjorden"
        ],
        "correctIndex": 1,
        "explanation": "Romanen skildrer ensomhet i en liten kystbygd i nord gjennom en lavmælt, men intens fortellerstemme."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor bla publikum tause etter Fosse-forestillingen?",
        "options": [
          "Fordi skuespillerne glemte replikkene sine",
          "Fordi pauser og gjentakelser etterlot spørsmål som trengte ettertanke",
          "Fordi salen var kald og ubehagelig",
          "Fordi forestillingen varte lenge uten pause"
        ],
        "correctIndex": 1,
        "explanation": "Publikum sitter tause etterpå og tenker lenge, fordi Fosses pauser og gjentakelser sier mer enn monologer."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «virkemiddel» om Fosses pauser?",
        "options": [
          "Et teknisk hjelpemiddel på teateret",
          "Et kunstnerisk grep som skaper virkning hos publikum",
          "En billigere billett for studenter",
          "En scene som kan flyttes i salen"
        ],
        "correctIndex": 1,
        "explanation": "Kritikere roser hvordan virkemidler som pause og repetisjon skaper spenning, altså kunstneriske grep hos publikum og lesere."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å analysere samtidslitteratur og scenekunst som speil for vår tid",
          "Å annonsere Nobelprisutdelingen til Jon Fosse",
          "Å selge billetter til Nationaltheatret i Oslo",
          "Å bevise at romaner er bedre enn teater"
        ],
        "correctIndex": 0,
        "explanation": "Teksten vever analyse av en roman og Fosses dramatikk sammen for å vise felles temaer i dagens kultur."
      }
    ]
  },
  "nb-b2-21": {
    "title": "Arktisk forskning, klima og polare endringer",
    "titlePt": "Arktisk forskning, klima og polare endringer",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Når hvit is smelter og erstattes av mørkt hav, absorberes mer solvarme i Arktis gjennom sommeren. Denne selvforsterkende effekten kalles albedo-tilbakekobling og akselererer oppvarmingen i de polare områdene. Forskere ved Norsk Polarinstitutt observerer at breene trekker seg tilbake år for år på Svalbard. Samtidig fører varmere havstrømmer sørlige fiskearter stadig lenger nord langs kysten av landet. Målinger fra observasjonsstasjoner i nord viser endringer som bekymrer forskere internasjonalt.",
      "Permafrosten, den evig frosne bakken i tundraen, begynner nå å tine mange steder i Sibir og Alaska. Når torv og is smelter, slippes store mengder metan ut i atmosfæren fra de dypere jordlagene. Metan er en kraftig drivhusgass som forsterker oppvarmingen betydelig mer enn karbondioksid på kort sikt. Lokale innbyggere merker effektene gjennom sigende hus og telehiv i veier og rørledninger vinterstid. Forskningsprosjekter kartlegger derfor tiningen med sensorer plassert dypt nede i bakken året rundt.",
      "På kurset diskuterte klassen havnivåstigning og hva den kan bety for kystbyer i Norge framover. Læreren forklarte at smeltevann fra Grønlandsisen bidrar mest til den globale økningen i havnivået i dag. Henrik spurte om Longyearbyen på Svalbard må flytte deler av bebyggelsen nærmere fjellet. Ingrid svarte at polarnatten også rammer forskningen, fordi feltarbeid må planlegges nøye i mørketiden. Begge var enige om at arktiske endringer krever internasjonalt samarbeid over landegrensene.",
      "Isbjørnene på Svalbard jakter på is, og mindre is gir færre leveområder for disse rovdyrene i nord. Fotografier fra forskningscruis dokumenterer hvordan dyrene må svømme lengre avstander mellom isflakene om sommeren. Samtidig ser forskere at nye arter etablerer seg i fjordene etter hvert som vannet varmes opp. Økosystemer endres raskere enn mange arter rekker å tilpasse seg de nye forholdene i naturen. Derfor kalles Arktis ofte for klodens tidlige varslingssystem i klimadebatten internasjonalt."
    ],
    "wordCount": 285,
    "glossary": [
      { "word": "kystbyer", "translation": "as cidades costeiras" },
      { "word": "permafrost", "translation": "o permafrost" },
      { "word": "havnivå", "translation": "o nível do mar" },
      { "word": "observasjonsstasjoner", "translation": "as estações de observação" },
      { "word": "polarnatt", "translation": "a noite polar" },
      { "word": "selvforsterkende", "translation": "auto-reforçante" },
      { "word": "metan", "translation": "o metano" },
      { "word": "isbjørnene", "translation": "os ursos polares" }
    ],
    "targetWords": ["albedo-tilbakekobling", "permafrost", "metan", "havnivå", "polarnatt", "Svalbard"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva kalles effekten når hvit is erstattes av mørkt hav?",
        "options": [
          "Polarstrøm-effekt",
          "Albedo-tilbakekobling",
          "Permafrost-tining",
          "Havnivåstigning"
        ],
        "correctIndex": 1,
        "explanation": "Når hvit is smelter og erstattes av mørkt hav, absorberes mer solvarme. Denne selvforsterkende effekten kalles albedo-tilbakekobling."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor bekymrer tiningen permafrosten forskere?",
        "options": [
          "Fordi rørledninger fryser om vinteren",
          "Fordi store mengder metan slippes ut i atmosfæren",
          "Fordi husene synker høyere opp fra bakken",
          "Fordi tundraen blir mørkere om sommeren"
        ],
        "correctIndex": 1,
        "explanation": "Når torv og is i permafrosten smelter, slippes store mengder metan ut, en kraftig drivhusgass som forsterker oppvarmingen."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «polarnatt» i Ingrids svar om feltarbeid?",
        "options": [
          "En mørk natt med stjerner i sør",
          "Den lange mørketiden om vinteren i Arktis uten sol",
          "En stormfull natt på havet ved Svalbard",
          "Tiden forskere tilbringer på isbreene"
        ],
        "correctIndex": 1,
        "explanation": "Ingrid sa at polarnatten rammer forskningen, fordi feltarbeid må planlegges nøye i mørketiden uten sol over horisonten."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare arktiske klimaendringer med albedo, permafrost og havnivå",
          "Å annonsere et forskningscruise til Svalbard",
          "Å bevise at isbjørnene forsvinner i løpet av året",
          "Å beskrive hvordan man bygger hus i tundraen"
        ],
        "correctIndex": 0,
        "explanation": "Teksten knytter smeltende is og permafrosttining til havnivå og økosystemer i nord under klimadebatten."
      }
    ]
  },
  "nb-b2-22": {
    "title": "Idiomer og billedlige uttrykk i norsk",
    "titlePt": "Idiomer og billedlige uttrykk i norsk",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Norske idiomer gir språket farger og humor som ikke lar seg oversette ordrett til andre språk. «Å ta vann over hodet» brukes når noen påtar seg større oppgaver enn de klarer å gjennomføre. «Å ha ugler i mosen» betyr at noe virker mistenkelig eller at noen planlegger noe i hemmelighet. Slike billedlige uttrykk vokser frem fra hverdagsliv, sjøfart og natur i det norske landskapet. For innvandrere kan de virke forvirrende, men de åpner døren til kulturen når man forstår dem.",
      "I forhandlinger på jobben bruker nordmenn ofte uttrykk for å skape tillit uten å høres formelle ut. Selv om forhandlingene så fastlåste ut i starten, hadde sjefen is i magen gjennom hele prosessen. Han la kortene på bordet til slutt, slik at alle parter visste hva som sto på spill. Etter to dager gikk avtalen på skinner, og samarbeidet mellom bedriftene ble gjenopptatt rolig. Henrik noterte alle uttrykkene og øvde på å bruke dem i egne setninger hjemme.",
      "På kurset forklarte læreren uttrykket «å være i samme båt» med et bilde av folk i en robåt. Alle i båten må ro i takt for at den skal komme seg framover på vannet i fjorden. Ingrid tilføyde at uttrykket brukes når flere deler samme problem eller samme utfordring i hverdagen. Klassen lo da læreren lot som han rodde mens han forklarte meningen med bevegelser. Slik ble et vanskelig idiom lett å huske for elevene i rommet.",
      "Likevel advarte læreren mot å bruke for mange idiomer i formelle tekster og eksamener på kurset. Billedspråk kan gjøre en e-post levende, men det kan også forvirre lesere fra andre kulturer og land. Henrik svarte at han elsket uttrykket «ha is i magen», fordi det beskrev hans rolige kollega perfekt. Ingrid var enig og sa at idiomer er som krydder i mat, best i moderate mengder. Til slutt handlet timen om å finne balansen mellom presisjon og norsk sjarm."
    ],
    "wordCount": 314,
    "glossary": [
      { "word": "idiomer", "translation": "as expressões idiomáticas" },
      { "word": "ha is i magen", "translation": "ter sangue frio" },
      { "word": "på skinner", "translation": "nos trilhos" },
      { "word": "ta vann over hodet", "translation": "assumir mais do que aguenta" },
      { "word": "la kortene på bordet", "translation": "colocou as cartas na mesa" },
      { "word": "i samme båt", "translation": "no mesmo barco" },
      { "word": "ugler i mosen", "translation": "algo suspeito" },
      { "word": "billedlige uttrykk", "translation": "expressões figuradas" }
    ],
    "targetWords": ["ha is i magen", "på skinner", "ta vann over hodet", "la kortene på bordet", "i samme båt", "ugler i mosen"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva betyr «å ta vann over hodet» ifølge teksten?",
        "options": [
          "Å bade i kaldt vann om vinteren",
          "Å påta seg større oppgaver enn man klarer",
          "Å drikke for mye vann på en dag",
          "Å svømme over en fjord i storm"
        ],
        "correctIndex": 1,
        "explanation": "«Å ta vann over hodet» brukes når noen påtar seg større oppgaver enn de klarer å gjennomføre i praksis."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor advarte læreren mot for mange idiomer i formelle tekster?",
        "options": [
          "Fordi idiomer er forbudt i eksamener",
          "Fordi billedspråk kan forvirre lesere fra andre kulturer",
          "Fordi sjefen liker kun tørt språk i avtaler",
          "Fordi elevene glemmer uttrykkene for fort"
        ],
        "correctIndex": 1,
        "explanation": "Billedspråk kan gjøre en e-post levende, men det kan også forvirre lesere fra andre kulturer og land."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «å ha is i magen» om sjefen i forhandlingene?",
        "options": [
          "Å være sulten under møtet",
          "Å holde roen og vente tålmodig på riktig øyeblikk",
          "Å spise is før viktige avgjørelser",
          "Å fryse i møterommet hele dagen"
        ],
        "correctIndex": 1,
        "explanation": "Sjefen hadde is i magen, altså han holdt roen tålmodig mens forhandlingene så fastlåste ut i starten."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare norske idiomer og doseringen av billedspråk i tale og tekst",
          "Å lære leseren å ro båt i fjorden om sommeren",
          "Å kritisere alle som bruker idiomer på jobben",
          "Å oversette norske uttrykk til engelsk direkte"
        ],
        "correctIndex": 0,
        "explanation": "Fra forhandlinger til klasserom viser teksten idiomer som is i magen og på skinner i levende bruk."
      }
    ]
  },
  "nb-b2-23": {
    "title": "Inkluderende skole, trivsel og tilpasset opplæring",
    "titlePt": "Inkluderende skole, trivsel og tilpasset opplæring",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Opplæringsloven krever at ansatte følger med, melder fra til rektor og setter inn konkrete tiltak ved mistanke om mobbing. Skolen har nulltoleranse for krenkelser, og læringsmiljøet skal være trygt for alle elever hver dag. Tilpasset opplæring betyr at undervisningen tilpasses den enkelte elevs nivå, tempo og interesser i klasserommet. Både elever som trenger ekstra støtte og elever som ønsker større faglige utfordringer, skal utvikle seg. Denne inkluderingen regnes som en grunnstein i norsk skolepolitikk nasjonalt.",
      "Frafall i videregående skole er en vedvarende utfordring som myndighetene arbeider aktivt mot i dag. Ulikheter i læringsmiljø kan føre til at elever mister motivasjonen og slutter før eksamen er avlagt. Ingrid, som jobber som lærer, sier at tidlig oppfølging av fravær er avgjørende for å hindre frafall. Henrik tilføyer at gode relasjoner mellom lærer og elev skaper trivsel som holder elevene i skolen. Skolenes sosiallærere og rådgivere bistår familier med både faglige og personlige utfordringer underveis.",
      "På kurset diskuterte klassen hvordan inkluderende skole skiller seg fra systemene i hjemlandene deres. Mange ble imponert over at alle elever skal lære sammen i samme klasserom så lenge som mulig. Læreren forklarte at spesialundervisning gis innenfor fellesskapet så langt det er forsvarlig for eleven. Sofie spurte hvordan skolen balanserer hensynet til den enkelte og til gruppen i timene. Svaret handler om differensiert undervisning og tett samarbeid med foreldrene hjemme.",
      "Trivsel på skolen måles årlig gjennom elevundersøkelser som kommunene publiserer offentlig på nettet. Resultatene brukes til å forbedre miljøet i klasserommene og ute på skolegården i pausene. En inkluderende skole gir rom for ulikhet, der språklige og kulturelle forskjeller ses som ressurser. Ingrid mener at dette gjør norske barn mer tolerante og samarbeidsvillige som voksne borgere. Slik rustes elevene for et arbeidsliv der mangfold er en styrke i mange yrker."
    ],
    "wordCount": 292,
    "glossary": [
      { "word": "tilpasset opplæring", "translation": "o ensino adaptado" },
      { "word": "læringsmiljø", "translation": "o ambiente de aprendizagem" },
      { "word": "frafall", "translation": "a evasão escolar" },
      { "word": "mobbing", "translation": "o bullying" },
      { "word": "trivsel", "translation": "o bem-estar" },
      { "word": "nulltoleranse", "translation": "a tolerância zero" },
      { "word": "spesialundervisning", "translation": "o ensino especial" },
      { "word": "elevundersøkelser", "translation": "as pesquisas com alunos" }
    ],
    "targetWords": ["tilpasset opplæring", "læringsmiljø", "frafall", "mobbing", "trivsel", "inkluderende"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva krever opplæringsloven ved mistanke om mobbing?",
        "options": [
          "At eleven bytter skole umiddelbart",
          "At ansatte følger med, melder fra til rektor og setter inn tiltak",
          "At foreldrene ordner saken hjemme alene",
          "At klassen stemmer over tiltakene i timen"
        ],
        "correctIndex": 1,
        "explanation": "Opplæringsloven krever at ansatte følger med, melder fra til rektor og setter inn konkrete tiltak ved mistanke om mobbing."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor er tidlig oppfølging av fravær avgjørende ifølge Ingrid?",
        "options": [
          "Fordi fravær alltid fører til stryk på eksamen",
          "For å hindre frafall i videregående skole",
          "Fordi foreldrene krever rapport hver uke",
          "Fordi læringsmiljøet bedres av fravær alene"
        ],
        "correctIndex": 1,
        "explanation": "Ingrid sier at tidlig oppfølging av fravær er avgjørende for å hindre frafall i videregående skole."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «tilpasset opplæring» i teksten?",
        "options": [
          "Undervisning som er lik for alle elever",
          "Undervisning tilpasset den enkelte elevs nivå, tempo og interesser",
          "Privatundervisning kun for de rikeste elevene",
          "Ekstra lekser for elever som glemmer bøkene"
        ],
        "correctIndex": 1,
        "explanation": "Tilpasset opplæring betyr at undervisningen tilpasses den enkelte elevs nivå og tempo i klasserommet."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare inkluderende skole med tilpasset opplæring, trivsel og forebygging av frafall",
          "Å kritisere lærere for for mye tilpasset undervisning",
          "Å annonsere nye elevundersøkelser for kommunene",
          "Å bevise at spesialundervisning bør avskaffes"
        ],
        "correctIndex": 0,
        "explanation": "Teksten knytter nulltoleranse mot mobbing til differensiering og tidlig oppfølging mot frafall i skolen."
      }
    ]
  },
  "nb-b2-24": {
    "title": "Tekstbinding, henvisningsord og avanserte bindeord",
    "titlePt": "Tekstbinding, henvisningsord og avanserte bindeord",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "God tekstbinding gjør at leseren kan følge tankegangen uten å stoppe opp underveis i avsnittet. Henvisningsord som dette, det og denne peker tilbake på tidligere informasjon i teksten for leseren. Avanserte bindeord som imidlertid, dessuten og følgelig markerer forholdet mellom setninger mer presist. Uten slik binding blir selv gode argumenter vanskelige å følge for en utenforstående leser. Derfor øver skribenter bevisst på overganger mellom avsnitt i akademiske og journalistiske tekster.",
      "I en kronikk om byutvikling brukte forfatteren «imidlertid» for å snu argumentet etter en lovord. Senere viste «følgelig» at konklusjonen fulgte logisk av premissene som var lagt frem i teksten. Ingrid bemerket at bindeordene styrte leseren gjennom resonneringen uten at forfatteren måtte forklare mekanikken. Henrik svarte at han selv ofte glemmer overgangene og hopper rett til neste poeng i sine tekster. Læreren rådet begge til å lese høyt for å høre hvor bindingen manglet i utkastet.",
      "Henvisningskjeden er særlig viktig i lange forklarende tekster om politikk, økonomi og naturvitenskap. Når «denne undersøkelsen» viser tilbake til en studie nevnt tre avsnitt tidligere, må referansen være entydig. Ambiguøse henvisninger skaper forvirring, særlig når flere substantiver konkurrerer om pronomenets oppmerksomhet. Fagredaktører strammer derfor tekstbindingen før publisering i bøker og tidsskrifter for allmennheten. Resultatet blir prosa som flyter jevnt fra premiss til konklusjon for leseren.",
      "På kurset skrev elevene korte tekster der de måtte bruke minst tre avanserte bindeord riktig. Sofie brukte dessuten, imidlertid og følgelig i en tekst om havvind og kystmiljø i nord. Læreren roste henne fordi henvisningene var klare og overgangene markerte logikken tydelig for leseren. Henrik tilføyde at god tekstbinding også handler om gjentakelse av nøkkelord i rimelig grad. Slik lærer de å skrive tekster som henger sammen fra første til siste setning."
    ],
    "wordCount": 283,
    "glossary": [
      { "word": "tekstbinding", "translation": "a coesão textual" },
      { "word": "henvisningsord", "translation": "as palavras referenciais" },
      { "word": "bindeord", "translation": "os conectivos" },
      { "word": "imidlertid", "translation": "entretanto" },
      { "word": "følgelig", "translation": "consequentemente" },
      { "word": "dessuten", "translation": "além disso" },
      { "word": "premissene", "translation": "as premissas" },
      { "word": "resonneringen", "translation": "o raciocínio" }
    ],
    "targetWords": ["tekstbinding", "henvisningsord", "imidlertid", "følgelig", "dessuten", "bindeord"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva gjør henvisningsord som dette og denne?",
        "options": [
          "De avslutter et avsnitt brått",
          "De peker tilbake på tidligere informasjon i teksten",
          "De erstatter alle substantiver helt",
          "De markerer slutten på en kronikk"
        ],
        "correctIndex": 1,
        "explanation": "Henvisningsord som dette, det og denne peker tilbake på tidligere informasjon i teksten for leseren."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor rådet læreren elevene til å lese tekstene høyt?",
        "options": [
          "Fordi høytlesning er obligatorisk på kurset",
          "For å høre hvor bindingen og overgangene manglet i utkastet",
          "Fordi naboklassen ba om ro i rommet",
          "For å imponere forfatteren av kronikken"
        ],
        "correctIndex": 1,
        "explanation": "Læreren rådet dem til å lese høyt for å høre hvor bindingen manglet i utkastet sitt før levering."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «følgelig» i kronikkens resonnering?",
        "options": [
          "Likevel, tross premissene over",
          "Som en logisk følge av det som er lagt frem",
          "Etterpå i kronologisk rekkefølge",
          "Uten sammenheng med forrige setning"
        ],
        "correctIndex": 1,
        "explanation": "«Følgelig» viste at konklusjonen fulgte logisk av premissene som forfatteren hadde lagt frem i teksten."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare tekstbinding med henvisningsord og avanserte bindeord",
          "Å skrive en kronikk om byutvikling i Oslo",
          "Å bevise at overganger er unødvendige i prosa",
          "Å analysere en studie om havvind i nord"
        ],
        "correctIndex": 0,
        "explanation": "Fra kronikkens imidlertid til elevenes øvingstekster viser teksten hvordan binding styrer leserens vei gjennom argumenter."
      }
    ]
  },
  "nb-b2-25": {
    "title": "Prosjektledelse, milepæler og forhandlinger",
    "titlePt": "Prosjektledelse, milepæler og forhandlinger",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Et vellykket prosjekt krever tydelige milepæler som alle deltakere kan følge underveis i arbeidet. Prosjektlederen setter opp en fremdriftsplan med tidsfrister, ansvar og ressurser for hver fase av prosjektet. Når en milepæl feiler, må årsaken avdekkes raskt slik at resten av planen kan justeres i tide. Ingrid, som leder et digitaliseringsprosjekt i kommunen, holder ukentlige statusmøter med teamet sitt. Hver fredag oppdateres risikolisten over hindringer som kan forsinke leveransen til brukerne.",
      "Forhandlinger er en kjerneverdighet når eksterne leverandører skal velges til store prosjekter i offentlig sektor. Partene må avveie pris mot kvalitet og leveringssikkerhet over flere år framover i kontrakten. Henrik forteller at bedriften hans tapte en anbudskonkurranse fordi tilbudet var for optimistisk på tid. Læreren forklarer at realistiske estimater bygger tillit mellom kunde og leverandør i slike prosesser. Gode forhandlinger handler derfor like mye om relasjoner som om tall og klausuler i kontrakten.",
      "På kurset simulerte klassen en forhandling om et nytt bibliotekbygg i en mellomstor norsk by. Ingrid spilte ordfører, mens Henrik representerte entreprenøren som ønsket høyere budsjett for prosjektet. Etter harde diskusjoner ble de enige om en kompromissløsning med byggestart neste vår. Øvelsen viste at tydelig kommunikasjon om forventninger hindrer misforståelser underveis i prosjektet. Læreren roste begge parter for å lytte aktivt gjennom hele forhandlingsrunden i klassen.",
      "Risiko og usikkerhet er uløselig knyttet til enhver prosjektgjennomføring, uansett hvor grundig planen er. Erfarne prosjektledere setter av buffer i budsjett og tid til uforutsette hendelser underveis i arbeidet. Når milepæler nås, markerer teamet fremgangen sammen for å bevare motivasjonen i gruppen. Henrik konkluderer med at prosjektledelse er et håndverk som læres best gjennom erfaring og refleksjon. Slik utvikles både ledere og team over tid i store og små prosjekter nasjonalt."
    ],
    "wordCount": 281,
    "glossary": [
      { "word": "milepæler", "translation": "os marcos" },
      { "word": "fremdriftsplan", "translation": "o cronograma" },
      { "word": "forhandlinger", "translation": "as negociações" },
      { "word": "anbudskonkurranse", "translation": "a licitação" },
      { "word": "estimater", "translation": "as estimativas" },
      { "word": "risikolisten", "translation": "a lista de riscos" },
      { "word": "kompromissløsning", "translation": "a solução de compromisso" },
      { "word": "leveransen", "translation": "a entrega" }
    ],
    "targetWords": ["prosjektledelse", "milepæler", "fremdriftsplan", "forhandlinger", "tidsfrister", "risikolisten"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva gjør Ingrid hver fredag i digitaliseringsprosjektet?",
        "options": [
          "Hun sender faktura til leverandøren",
          "Hun oppdaterer risikolisten over hindringer som kan forsinke leveransen",
          "Hun avslutter ukentlige statusmøter tidlig",
          "Hun skriver kronikker om prosjektet i avisen"
        ],
        "correctIndex": 1,
        "explanation": "Hver fredag oppdateres risikolisten over hindringer som kan forsinke leveransen til brukerne i prosjektet."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor tapte Henriks bedrift anbudskonkurransen?",
        "options": [
          "Fordi tilbudet var for dyrt sammenlignet med konkurrentene",
          "Fordi tilbudet var for optimistisk på tid",
          "Fordi kontrakten manglet viktige klausuler",
          "Fordi kunden ønsket en annen leverandør"
        ],
        "correctIndex": 1,
        "explanation": "Henrik forteller at bedriften tapte anbudet fordi tilbudet var for optimistisk på tid i fremdriftsplanen deres."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «milepæler» i prosjektarbeid?",
        "options": [
          "Steiner langs veien til byggeplassen",
          "Klare kontrollpunkter i planen som alle kan følge underveis",
          "Møter kun for prosjektlederen og kunden",
          "Ekstra budsjettposter til uforutsette utgifter"
        ],
        "correctIndex": 1,
        "explanation": "Milepæler er tydelige kontrollpunkter i fremdriftsplanen som alle deltakere kan følge underveis i prosjektet."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare prosjektledelse med milepæler, risiko og forhandlinger i praksis",
          "Å selge et nytt bibliotekbygg til en mellomstor by",
          "Å kritisere alle optimistiske estimater i anbud",
          "Å beskrive en typisk fredag på et kontor i kommunen"
        ],
        "correctIndex": 0,
        "explanation": "Teksten følger fremdriftsplaner og en simulert forhandling for å vise hvordan prosjekter styres mot leveranse."
      }
    ]
  },
  "nb-b2-26": {
    "title": "Bærekraftig reiseliv, masseturisme og allemannsretten",
    "titlePt": "Bærekraftig reiseliv, masseturisme og allemannsretten",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Turismen til Norge har vokst kraftig de siste ti årene, særlig med cruiseanløp til fjordbyene om sommeren. Geiranger og Flåm sliter med masseturisme som belaster små lokalsamfunn og sårbar natur gjennom høysesongen. Bærekraftig reiseliv handler om å spre besøkende utover i tid og rom, ikke bare øke antallet totalt. Myndighetene ønsker flere gjester om våren og høsten, slik at arbeidsplassene vedvarer hele året. Balansen mellom inntekt og slitasje preger debatten i kommuner med stor turisme hver sommer.",
      "Allemannsretten gir alle rett til å ferdes og slå leir i utmark, så lenge man tar hensyn og etterlater lite spor. Ingrid, som vokste opp med friluftsliv i fjellet, sier at retten er en hjørnestein i norsk kultur. Henrik tilføyer at utenlandske turister ofte misforstår reglene og setter opp telt på innmark uten tillatelse. Loven krever ryddighet og respekt for grunneiere, dyr og planter i naturen rundt oss. Kunnskap om allemannsretten er derfor en del av opplæringen i mange reiselivsbedrifter nå.",
      "På kurset diskuterte klassen hvordan cruiseindustrien påvirker luftkvaliteten i fjordene med utslipp fra store skip. Flere byer har vedtatt krav om landstrøm for skip som ligger til kai i havnene sine om sommeren. Samtidig frykter lokale bedrifter tap av inntekter dersom antallet anløp reduseres for raskt i Norge. Læreren forklarte at bærekraftig reiseliv krever langsiktig planlegging fremfor kortsiktige tiltak hvert år. Gruppen ble enige om at kvalitet bør prioriteres høyere enn kvantitet i framtiden.",
      "Sofie, som jobber i et hotell i Bergen, forteller at gjestene i økende grad etterspør ekte naturopplevelser. Hun anbefaler fotturer med lokal guide som alternativ til store bussturer i sentrum på sommeren. Henrik svarer at små grupper gir bedre opplevelser og mindre slitasje på stiene i fjellet. Begge mener at allemannsretten må formidles aktivt til besøkende fra utlandet før de ankommer Norge. Slik kan reiselivet gi glede uten å ødelegge naturen som tiltrekker folk hit."
    ],
    "wordCount": 307,
    "glossary": [
      { "word": "masseturisme", "translation": "o turismo de massa" },
      { "word": "allemannsretten", "translation": "o direito de acesso à natureza" },
      { "word": "cruiseanløp", "translation": "as escalas de navios de cruzeiro" },
      { "word": "lokalsamfunn", "translation": "as comunidades locais" },
      { "word": "utmark", "translation": "as áreas não cultivadas" },
      { "word": "innmark", "translation": "as terras cultivadas" },
      { "word": "landstrøm", "translation": "a energia de cais" },
      { "word": "høysesongen", "translation": "a alta temporada" }
    ],
    "targetWords": ["allemannsretten", "masseturisme", "bærekraftig reiseliv", "cruise", "utmark", "landstrøm"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva gir allemannsretten alle rett til?",
        "options": [
          "Å eie et stykke utmark i fjellet",
          "Å ferdes og slå leir i utmark med hensyn og ryddighet",
          "Å fiske hvor som helst uten kvote",
          "Å bygge hytte på innmark uten søknad"
        ],
        "correctIndex": 1,
        "explanation": "Allemannsretten gir alle rett til å ferdes og slå leir i utmark, så lenge man tar hensyn og etterlater lite spor."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor ønsker myndighetene flere gjester om våren og høsten?",
        "options": [
          "Fordi hotellene er stengt om sommeren",
          "For å spre besøkende i tid og bevare arbeidsplasser hele året",
          "Fordi cruise skipene ankommer sjeldnere da",
          "Fordi fjordene er tomme for turister i april"
        ],
        "correctIndex": 1,
        "explanation": "Bærekraftig reiseliv handler om å spre besøkende utover i tid og rom, slik at arbeidsplassene vedvarer hele året."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «masseturisme» om Geiranger og Flåm?",
        "options": [
          "Turisme med få besøkende året rundt",
          "Svært mange besøkende som belaster lokalsamfunn og natur",
          "Reiser kun for spesielt interesserte fotografer",
          "Ferier med guide i små grupper i fjellet"
        ],
        "correctIndex": 1,
        "explanation": "Geiranger og Flåm sliter med masseturisme som belaster små lokalsamfunn og sårbar natur gjennom høysesongen."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å drøfte bærekraftig reiseliv, masseturisme og allemannsretten i Norge",
          "Å annonsere cruiseanløp til fjordbyene om sommeren",
          "Å overbevise alle om å slutte å reise til Norge",
          "Å beskrive en fottur med lokal guide i fjellet"
        ],
        "correctIndex": 0,
        "explanation": "Teksten knytter cruise belastning og allemannsrettens regler til kravet om å spre turismen mer bærekraftig."
      }
    ]
  },
  "nb-b2-27": {
    "title": "Faste preposisjoner etter verb og adjektiv",
    "titlePt": "Faste preposisjoner etter verb og adjektiv",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Mange norske verb og adjektiver krever en fast preposisjon som ikke kan byttes ut fritt i språket. Man venter på bussen, er redd for hunder og gleder seg til ferien i beskrivelsene elevene skriver. Å tvinge gjennom en regel er feil fordi de faste preposisjonene må læres som ordpar med verbet. Feil preposisjon er blant de vanligste feilene selv hos avanserte innvandrere på B2-nivå i språket. Derfor øver klassen systematisk på kombinasjoner de møter i arbeidslivet og i tekstene sine.",
      "På kurset forklarte læreren at enkelte adjektiver tar andre preposisjoner enn man forventer fra morsmålet. Å være interessert i historie er riktig, mens interessert på historie høres umiddelbart feil ut for nordmenn. Ingrid noterte at man er avhengig av søvn for å yte godt på jobben gjennom en lang arbeidsuke. Henrik tilføyde at han var stolt over søsterens innsats på skolen den våren som gikk. Begge eksemplene ble skrevet på tavlen til repetisjon før kursets siste prøve nærmet seg.",
      "I skriftlige oppgaver retter læreren strengere på preposisjonene enn på andre småfeil i teksten. En setning som «jeg har bodd her siden to tusen ti» krever siden med tidspunkt, ikke etter eller for. Sofie fortalte at hun tidligere skrev «vant til å på å stå tidlig» og måtte omskrive hele setningen. Etter øvelsen forsto hun at vant til hører sammen med infinitiv i samme uttrykk. Slik finpusser elevene språket sitt mot presist, norsk språkbruk i alle fag.",
      "Til slutt laget klassen egne eksempler med preposisjoner som er vanskelige for dem å huske riktig. «Han er opptatt med arbeid» og «hun er opptatt av politikk» har ulik betydning selv om adjektivet er det samme. Læreren forklarte at forskjellen viser hvordan preposisjonen endrer hele meningen i setningen for leseren. Ingrid sa at hun nå la merke til faste forbindelser overalt, også i nyhetene på radioen. Henrik nikket og lovet å lese høyt hver gang han var usikker på preposisjonen i en setning."
    ],
    "wordCount": 319,
    "glossary": [
      { "word": "preposisjon", "translation": "a preposição" },
      { "word": "venter på", "translation": "espera por" },
      { "word": "redd for", "translation": "com medo de" },
      { "word": "interessert i", "translation": "interessado em" },
      { "word": "avhengig av", "translation": "dependente de" },
      { "word": "stolt over", "translation": "orgulhoso de" },
      { "word": "siden", "translation": "desde" },
      { "word": "opptatt med", "translation": "ocupado com" }
    ],
    "targetWords": ["preposisjoner", "venter på", "redd for", "interessert i", "avhengig av", "stolt over"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva er blant de vanligste feilene hos avanserte innvandrere?",
        "options": [
          "Feil bøying av sterke verb",
          "Feil preposisjon etter verb og adjektiv",
          "For mange henvisningsord i teksten",
          "Manglende subjekt i hovedsetninger"
        ],
        "correctIndex": 1,
        "explanation": "Feil preposisjon er blant de vanligste feilene selv hos avanserte innvandrere på B2-nivå i språket."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor måtte Sofie omskrive setningen sin om å stå tidlig?",
        "options": [
          "Fordi læreren krevde kortere setninger i oppgaven",
          "Fordi riktig uttrykk er vant til med infinitiv, ikke vant til å på",
          "Fordi setningen handlet om et annet tidspunkt",
          "Fordi hun hadde brukt feil personlig pronomen"
        ],
        "correctIndex": 1,
        "explanation": "Sofie forsto at vant til hører sammen med infinitiv, etter å ha skrevet feil kombinasjon i utkastet sitt."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «interessert i» om historie i eksempelet?",
        "options": [
          "Å eie bøker om historie",
          "Å ha lyst til å lære mer om faget",
          "Å studere historie på universitetet",
          "Å være redd for historiske hendelser"
        ],
        "correctIndex": 1,
        "explanation": "Å være interessert i historie er riktig uttrykk for å ha lyst til å lære mer om faget i timene."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare faste preposisjoner etter verb og adjektiv gjennom klasseøvelser",
          "Å beskrive hva elevene skal gjøre i sommerferien",
          "Å kritisere lærere som retter for strengt på prøver",
          "Å bevise at preposisjoner kan byttes fritt"
        ],
        "correctIndex": 0,
        "explanation": "Gjennom tavleeksempler og tekstretting viser teksten hvordan ventet på, redd for og stolt over må læres som par."
      }
    ]
  },
  "nb-b2-28": {
    "title": "Teknologietikk, algoritmer og ansvarlighet",
    "titlePt": "Teknologietikk, algoritmer og ansvarlighet",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Algoritmer styrer i økende grad hvordan vi ser nyheter, søker jobber og får lån godkjent i samfunnet. Når en algoritme avviser en søknad, er det sjelden åpenbart hvilke data som avgjorde utfallet for søkeren. Teknologietikk handler om å stille krav til forklarbarhet, rettferdighet og ansvar hos dem som bygger systemene. Slike spørsmål engasjerer både jurister, ingeniører og filosofer i debatten om kunstig intelligens i dag. Uten etiske retningslinjer risikerer vi å automatisere urettferdighet i stor skala over tid.",
      "I Norge har Datatilsynet strenge regler for behandling av personopplysninger i offentlige og private systemer. Bedrifter må dokumentere hvordan beslutninger tas, særlig når de berører enkeltmenneskers rettigheter og økonomi. Henrik, som utvikler programvare, forteller at teamet hans tester algoritmer for skjevheter før lansering. Ingrid svarer at brukere fortjener en forklaring når en automatisk beslutning går dem imot i saken. Ansvarlighet betyr derfor både teknisk innsikt og vilje til å stå til rette for konsekvensene.",
      "På kurset diskuterte klassen et tenkt eksempel der en algoritme rangerte jobbsøkere etter ansiktstrekk. Læreren forklarte at slik bruk bryter med diskrimineringsloven og folks grunnleggende rettigheter i arbeidslivet. Sofie bemerket at teknologi aldri er nøytral når mennesker velger data og mål for systemene de bygger. Begge sider ble enige om at menneskelig vurdering må beholdes i viktige beslutninger om folks liv. Etikk må derfor inn tidlig i utviklingen, ikke legges til i ettertid som et plaster.",
      "Internasjonalt arbeider EU med ny lovgivning som klassifiserer kunstig intelligens etter risiko for samfunnet. Systemer med høy risiko, som i helse og rettsvesen, møter strengere krav til åpenhet og kontroll. Kritikere frykter at for mye regulering kan bremse innovasjon i europeiske bedrifter på verdensmarkedet. Forsvarere svarer at tillit til teknologien er forutsetningen for at folk vil ta den i bruk. Slik blir teknologietikk en del av konkurranseevnen i framtidens digitale økonomi globalt sett."
    ],
    "wordCount": 301,
    "glossary": [
      { "word": "algoritmer", "translation": "os algoritmos" },
      { "word": "teknologietikk", "translation": "a ética da tecnologia" },
      { "word": "forklarbarhet", "translation": "a explicabilidade" },
      { "word": "skjevheter", "translation": "os vieses" },
      { "word": "personopplysninger", "translation": "os dados pessoais" },
      { "word": "ansvarlighet", "translation": "a responsabilidade" },
      { "word": "diskrimineringsloven", "translation": "a lei antidiscriminação" },
      { "word": "datatilsynet", "translation": "a autoridade de proteção de dados" }
    ],
    "targetWords": ["algoritmer", "teknologietikk", "ansvarlighet", "personopplysninger", "skjevheter", "kunstig intelligens"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva handler teknologietikk om ifølge teksten?",
        "options": [
          "Å programmere raskere algoritmer for bedrifter",
          "Å stille krav til forklarbarhet, rettferdighet og ansvar",
          "Å forby all kunstig intelligens i samfunnet",
          "Å selge personopplysninger til annonsører"
        ],
        "correctIndex": 1,
        "explanation": "Teknologietikk handler om å stille krav til forklarbarhet, rettferdighet og ansvar hos dem som bygger systemene."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor tester Henriks team algoritmer for skjevheter før lansering?",
        "options": [
          "Fordi loven krever at systemer er helt nøytrale",
          "For å unngå automatisert urettferdighet mot brukerne",
          "Fordi sjefen ønsker raskere programvareutvikling",
          "Fordi Datatilsynet besøker kontoret hver måned"
        ],
        "correctIndex": 1,
        "explanation": "Henriks team tester for skjevheter fordi beslutninger må kunne forklares og stå til rette overfor brukerne."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «skjevheter» om algoritmer i teksten?",
        "options": [
          "Feil i koden som krasjer programmet",
          "Urettferdige mønstre som favoriserer enkelte grupper",
          "Manglende data om brukernes alder",
          "Skrå skrift i brukergrensesnittet"
        ],
        "correctIndex": 1,
        "explanation": "Algoritmer testes for skjevheter, altså urettferdige mønstre som kan favorisere enkelte grupper i beslutninger."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å drøfte teknologietikk, algoritmisk ansvarlighet og risiko i kunstig intelligens",
          "Å lære leseren å programmere enkle algoritmer",
          "Å bevise at EU-regulering bør avskaffes",
          "Å annonsere nye stillinger hos Datatilsynet"
        ],
        "correctIndex": 0,
        "explanation": "Fra Datatilsynets regler til EUs risikoklassifisering viser teksten hvordan etikk preger utvikling og tillit."
      }
    ]
  },
  "nb-b2-29": {
    "title": "Oppsummering B2: Drøftende tekst og muntlig debatt",
    "titlePt": "Oppsummering B2: Drøftende tekst og muntlig debatt",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Etter måneder med øvelser i drøftende tekst samlet klassen seg til siste undervisning før eksamen på kurset. Temaet for oppsummeringen var om Norge bør tillate flere vindkraftverk langs kysten i framtiden. Elevene skulle både skrive en drøftende tekst og forsvare synspunktene sine muntlig i debatt. Læreren understreket at gode tekster presenterer flere sider før forfatteren konkluderer med sitt eget standpunkt. Denne øvelsen samlet alle ferdigheter fra B2-nivået i ett arbeid.",
      "Ingrid argumenterte for vindkraft til havs med tall om arbeidsplasser og utslippskutt i energisektoren. Henrik var skeptisk til vindkraft på land og pekte på konflikter med naturvern og reindrift i nord. Begge brukte på den ene siden og på den andre siden for å strukturere argumentene sine tydelig. Klassen lærte å innlede med bakgrunn, deretter drøfte fordeler og ulemper, og avslutte med en konklusjon. Læreren roste dem for å bruke bindeord og henvisninger presist gjennom tekstene sine.",
      "I den muntlige debatten måtte elevene svare på spørsmål fra medelever og fra læreren i rommet. Sofie ble utfordret på strømpriser og sa at havvind kan stabilisere tilførselen om vinteren i Norge. Henrik svarte at nettet må bygges ut samtidig for at strømmen skal nå forbrukerne i sør. Debatten viste at selv uenige elever kan respektere hverandres argumenter i en saklig tone. Etterpå skrev de refleksjonsnotater om hva de hadde lært av motpartens poenger.",
      "Til slutt oppsummerte læreren B2-målene: drøfte nyansert, begrunne med eksempler og skrive sammenhengende tekster. Elevene visste at neste steg var C1, der kravene til presisjon og register vil øke betydelig framover. Ingrid sa at hun nå turte å delta i offentlige debatter på norsk uten å bli nervøs. Henrik tilføyde at drøftende tekst hadde lært ham å tenke i flere retninger samtidig. Slik ble kursets siste uke en verdig avslutning på et krevende, men givende år."
    ],
    "wordCount": 297,
    "glossary": [
      { "word": "drøftende tekst", "translation": "o texto argumentativo-discussivo" },
      { "word": "debatt", "translation": "o debate" },
      { "word": "standpunkt", "translation": "o ponto de vista" },
      { "word": "konkluderer", "translation": "conclui" },
      { "word": "innlede", "translation": "introduzir" },
      { "word": "refleksjonsnotater", "translation": "as anotações reflexivas" },
      { "word": "på den ene siden", "translation": "por um lado" },
      { "word": "på den andre siden", "translation": "por outro lado" }
    ],
    "targetWords": ["drøftende tekst", "debatt", "på den ene siden", "på den andre siden", "konklusjon", "standpunkt"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva var temaet for oppsummeringen før eksamen?",
        "options": [
          "Om skolen bør ha mer lekser for elevene",
          "Om Norge bør tillate flere vindkraftverk langs kysten",
          "Om biler skal forbys i byene om sommeren",
          "Om havvind er billigere enn vannkraft"
        ],
        "correctIndex": 1,
        "explanation": "Temaet var om Norge bør tillate flere vindkraftverk langs kysten, med både drøftende tekst og muntlig debatt."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor roste læreren elevene for tekstene sine i timen?",
        "options": [
          "Fordi alle var enige med hverandre til slutt",
          "Fordi de brukte bindeord og henvisninger presist gjennom tekstene",
          "Fordi tekstene var kortere enn kravet var",
          "Fordi ingen stilte spørsmål i debatten etterpå"
        ],
        "correctIndex": 1,
        "explanation": "Læreren roste dem for å bruke bindeord og henvisninger presist, og for å strukturere argumentene tydelig."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «drøftende tekst» i kursets arbeid?",
        "options": [
          "En tekst som kun forteller en historie",
          "En tekst som vurderer flere sider før konklusjon",
          "En liste over krav til eksamen",
          "Et brev til en venn om ferieplaner"
        ],
        "correctIndex": 1,
        "explanation": "En drøftende tekst presenterer flere sider av en sak før forfatteren konkluderer med sitt eget standpunkt."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å oppsummere B2 gjennom vindkraftdebatt i skriftlig og muntlig form",
          "Å avgjøre om vindkraft til havs er en god ide",
          "Å annonsere eksamen på C1-nivå for klassen",
          "Å kritisere debattformatet på kurset sterkt"
        ],
        "correctIndex": 0,
        "explanation": "Teksten følger klassen fra tekststruktur til debatt og refleksjon som en samlet B2-oppsummering."
      }
    ]
  },
  "nb-taboo-register-b2": {
    "title": "Uformelt Register: Kraftuttrykk og Høflige Alternativer",
    "titlePt": "Uformelt Register: Kraftuttrykk og Høflige Alternativer",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Hvert språk har kraftuttrykk som signaliserer sterke følelser, men som passer dårlig i formelle sammenhenger. På norsk brukes ord som faen og helvete som forsterkende uttrykk i dagligtale blant unge og voksne. I formelle møter og i skriftlig kommunikasjon erstattes de med mildere alternativer som faktisk eller virkelig. Å velge riktig register viser høflighet og respekt for mottakerne i ulike situasjoner. Denne bevisstheten er en del av det mange kaller språklig kompetanse på B2-nivå.",
      "I klasserommet diskuterte elevene når kraftuttrykk oppleves som humor og når de virker vulgære på andre. Ingrid sa at hun aldri ville brukt faen på jobben, men at ordet slapp ut hjemme med søstrene. Henrik bemerket at unge nordmenn bruker kraftuttrykk hyppigere enn eldre generasjoner gjør i dagligtale. Læreren forklarte at register ikke handler om å være høytidelig, men om å tilpasse språket til mottakerne. Klassen ble enige om å lytte mer før de selv valgte uttrykk i samtaler.",
      "I mediene setter redaksjonene grenser for hvilke kraftuttrykk som kan trykkes i aviser og sendes på fjernsyn. Nyhetsopplesere unngår sterke banneord, mens debattprogrammer slipper gjennom mer følelsesladet språk fra gjestene. Sofie pekte på at sosiale medier har senket terskelen for grovt språk i offentlig debatt på nettet. Henrik svarte at anonymiteten gjør folk modigere til å fornærme andre uten konsekvenser. Begge var enige om at høflige alternativer ofte er mer presise og treffende i argumentasjonen.",
      "Å mestre register er derfor mer enn å kunne mange ord på norsk i samtaler hver dag. Det handler om å vite når man skal være formell, når man kan være uformell, og aldri være vulgær. Ingrid konkluderte med at et velvalgt mildt uttrykk kan ha større virkning enn et kraftuttrykk. Henrik tilføyde at han nå tenkte over mottakerne før han snakket i jobbsammenheng og privat. Slik ble timen om tabuspråk en påminnelse om at språk også er sosial kompetanse."
    ],
    "wordCount": 308,
    "glossary": [
      { "word": "kraftuttrykk", "translation": "as expressões fortes" },
      { "word": "register", "translation": "o registro" },
      { "word": "høflighet", "translation": "a cortesia" },
      { "word": "mildere alternativer", "translation": "alternativas mais suaves" },
      { "word": "vulgære", "translation": "vulgares" },
      { "word": "terskelen", "translation": "o limiar" },
      { "word": "anonymiteten", "translation": "o anonimato" },
      { "word": "tabuspråk", "translation": "a linguagem tabu" }
    ],
    "targetWords": ["kraftuttrykk", "register", "høflige alternativer", "formelle", "uformell", "vulgær"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvilke ord nevnes som kraftuttrykk i norsk dagligtale?",
        "options": [
          "Takk og vær så snill",
          "Faen og helvete",
          "Kanskje og muligens",
          "Vennligst og hjertelig"
        ],
        "correctIndex": 1,
        "explanation": "På norsk brukes ord som faen og helvete som forsterkende kraftuttrykk i dagligtale blant unge og voksne."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor vil ikke Ingrid bruke faen på jobben?",
        "options": [
          "Fordi sjefen har forbudt all følelsesfull kommunikasjon",
          "Fordi kraftuttrykk passer dårlig i formelle sammenhenger og viser manglende respekt",
          "Fordi hun glemmer ordet under stress på jobben",
          "Fordi kollegene hennes aldri bruker sterke ord"
        ],
        "correctIndex": 1,
        "explanation": "Ingrid sa at hun aldri ville brukt faen på jobben, fordi registerhandler om å tilpasse språket til mottakerne."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «register» om språket i teksten?",
        "options": [
          "Et register over alle elever på skolen",
          "Språklig nivå tilpasset situasjon og mottaker",
          "En bok der man skriver kraftuttrykk",
          "Stemmen til en nyhetsoppleser på fjernsyn"
        ],
        "correctIndex": 1,
        "explanation": "Register handler om å tilpasse språket til mottakerne, enten formell, uformell eller aldri vulgær i valget av uttrykk."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare kraftuttrykk, register og høflige alternativer i norsk kommunikasjon",
          "Å oppfordre leseren til å bruke flere banneord daglig",
          "Å kritisere nyhetsopplesere for å være for høflige",
          "Å bevise at anonymitet på nettet er positivt"
        ],
        "correctIndex": 0,
        "explanation": "Teksten drøfter når kraftuttrykk passer og når mildere alternativer treffer bedre i formell og uformell kommunikasjon."
      }
    ]
  },
  "nb-c1-1": {
    "title": "Akademisk skriving, problemstilling og forskningsmetode",
    "titlePt": "Akademisk skriving, problemstilling og forskningsmetode",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Akademisk skriving skiller seg fra hverdagsspråk ved at påstander må begrunnes systematisk og dokumenteres nøye. En god problemstilling avgrenser et undersøkelsesområde så presist at det lar seg besvare innenfor rammene av oppgaven. Forskningsspørsmålet bør være åpent nok til å romme ny kunnskap, men avgrenset nok til å unngå en endeløs gjennomgang av litteraturen. Veiledere ved universitetene legger vekt på at problemstillingen skal styre både metodevalg og analyse i arbeidet videre. Uten en klar problemstilling risikerer studenten å samle materiale som aldri finner sin plass i den endelige teksten. Derfor revideres problemstillingen ofte underveis, når litteraturgjennomgangen avdekker hull og nye vinklinger på emnet.",
      "Metodevalget følger av problemstillingen og avgjør hvordan data samles inn og analyseres i prosjektet. Kvantitative metoder egner seg for å måle utbredelse og sammenhenger, mens kvalitative metoder utforsker meninger og erfaringer i dybden. En forsker som studerer ungdoms lesevaner, kan kombinere spørreundersøkelser med intervjuer for å få et rikere bilde av fenomenet. Triangulering, altså bruk av flere metoder, styrker troverdigheten når funnene fra ulike kilder peker i samme retning. Like fullt må hver metode begrunnes i forhold til forskningsspørsmålet og de teoretiske perspektivene som ligger til grunn.",
      "Litteraturgjennomgangen viser hvor forskningen står i dag og hvilke spørsmål som fortsatt er ubesvarte av fagfellesskapet. Studenten må forholde seg kritisk til kildene, vurdere deres aktualitet og diskutere motstridende funn i feltet. Å gjengi tidligere forskning uten egen vurdering gir teksten et refererende preg som svekker argumentasjonen betydelig. En sterk gjennomgang identifiserer uenigheter i litteraturen og plasserer det nye prosjektet i en faglig sammenheng. Slik begrunnes relevansen av studien overfor lesere som kjenner feltet fra før og stiller krav til presisjon. En grundig gjennomgang avslører dessuten hvilke blinde flekker studenten selv må dekke før en forsvarlig konklusjon kan trekkes i oppgaven.",
      "Den akademiske teksten bygges opp med en logisk progresjon fra innledning til konklusjon gjennom kapitlene. Hvert avsnitt bør ha en klar temasetning etterfulgt av begrunnelser, eksempler og drøfting av alternative tolkninger. Referanseteknikken, enten Harvard eller fotnoter, signaliserer tilhørighet til en fagtradisjon og gjør etterprøving mulig. Språket preges av nominaliseringer og passive konstruksjoner som fremhever saken fremfor forfatterens person. Likevel krever god akademisk stil variasjon, slik at teksten ikke blir tung og monoton for leseren å følge.",
      "Til syvende og sist handler akademisk skriving om å delta i en faglig samtale med ærlighet og grundighet. Forskeren må være åpen om metodevalg, begrensninger og usikkerhet i resultatene som presenteres for fellesskapet. Peer review sikrer at påstander tåler kritisk granskning fra kolleger med kompetanse på området. Når en tekst består denne prøven, bidrar den til å flytte kunnskapsgrensen et lite, men reelt steg videre. Studenten lærer gjennom prosessen at skriving er tenkning på papiret, ikke bare formidling av ferdige tanker. Prosessen lærer studenten å stille spørsmål ved egne antakelser med faglig ydmykhet og nysgjerrighet."
    ],
    "wordCount": 461,
    "glossary": [
      { "word": "problemstilling", "translation": "a formulação do problema" },
      { "word": "litteraturgjennomgangen", "translation": "a revisão de literatura" },
      { "word": "triangulering", "translation": "a triangulação" },
      { "word": "referanseteknikken", "translation": "a técnica de referência" },
      { "word": "nominaliseringer", "translation": "as nominalizações" },
      { "word": "peer review", "translation": "a revisão por pares" },
      { "word": "begrunnelser", "translation": "as justificações" },
      { "word": "temasetning", "translation": "a frase temática" }
    ],
    "targetWords": ["problemstilling", "forskningsspørsmålet", "litteraturgjennomgangen", "metodevalg", "triangulering", "referanseteknikken"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva bør en god problemstilling gjøre ifølge teksten?",
        "options": [
          "Oppsummere all litteratur innenfor feltet",
          "Avgrense undersøkelsesområdet så presist at det lar seg besvare",
          "Unngå alle spørsmål som er åpne",
          "Erstatte valg av forskningsmetode helt"
        ],
        "correctIndex": 1,
        "explanation": "En god problemstilling avgrenser et undersøkelsesområde så presist at det lar seg besvare innenfor rammene av oppgaven som stilles."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor revideres problemstillingen ofte underveis i arbeidet?",
        "options": [
          "Fordi veilederen krever det i siste kapittel",
          "Fordi litteraturgjennomgangen kan avdekke hull og nye vinklinger",
          "Fordi metoden alltid endres underveis i prosjekter",
          "Fordi konklusjonen må skrives før innledningen"
        ],
        "correctIndex": 1,
        "explanation": "Problemstillingen revideres ofte underveis, når litteraturgjennomgangen avdekker hull og nye vinklinger på emnet som studeres."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «triangulering» i metodevalget?",
        "options": [
          "Å kun bruke én metode grundig",
          "Å bruke flere metoder slik at funnene styrker hverandre",
          "Å måle tre variabler samtidig i undersøkelsen",
          "Å samle data fra tre forskjellige land"
        ],
        "correctIndex": 1,
        "explanation": "Triangulering, altså bruk av flere metoder, styrker troverdigheten når funnene fra ulike kilder peker i samme retning."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare akademisk skriving fra problemstilling via metode til faglig vurdering",
          "Å kritisere alle passive konstruksjoner i akademisk prosa",
          "Å annonsere nye veiledere ved universitetene",
          "Å bevise at kvantitative metoder er best"
        ],
        "correctIndex": 0,
        "explanation": "Teksten følger skriveprosessen fra problemstilling og litteraturgjennomgang til peer review og faglig samtale."
      }
    ]
  },
  "nb-c1-2": {
    "title": "Grunnloven, maktfordeling og rettsstatens prinsipper",
    "titlePt": "Grunnloven, maktfordeling og rettsstatens prinsipper",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Grunnloven av 1814 er Norges øverste lov og danner rammen for det norske demokratiet den dag i dag. Maktfordeling mellom Stortinget, regjeringen og domstolene skal hindre at makt konsentreres hos én aktør. Lovgivende, utøvende og dømmende makt holdes bevisst adskilt for å sikre balanse og kontroll i systemet. Denne tredelingen går tilbake til opplysningstidens tenkere som fryktet eneveldens overgrep mot borgerne. I praksis samarbeider institusjonene tett, men kontrollen mellom dem må aldri svekkes av politisk press. Historien viser at friheten sjelden bevares av seg selv, men må forsvares av institusjoner med ryggrad og uavhengighet i hverdagen. Slik balanse krever både strukturer og kultur hos dem som forvalter makten på vegne av folket.",
      "Rettsstatens prinsipper krever at myndighetene handler innenfor lovens rammer og at borgerne kjenner sine rettigheter. Ingen skal dømmes uten lovlig prosess, og straffen må stå i forhold til den overtredelsen som er begått. Domstolenes uavhengighet er avgjørende for at enkeltmennesker kan stole på at tvister avgjøres rettferdig. Når regjeringen legger frem lovforslag, må konsekvensene for rettssikkerheten utredes grundig før vedtak fattes. Slik vernes minoritetene mot tilfeldige flertall i nasjonalforsamlingen gjennom konstitusjonelle skranker. Uten slike skranker kan et midlertidig flertall endre spillereglene til egen fordel i neste valgkamp.",
      "Den parlamentariske styringsordningen innebærer at regjeringen må ha støtte i Stortinget for å sitte ved makten. Systemet bygger tillit og forutsigbarhet, men kan også føre til langvarige forhandlinger ved regjeringsdannelser etter valg. Koalisjoner og mindretaltsregjeringer preger norsk politikk fordi sperregrensen og forholdstallsvalg gir mange partier plass. Kontrollmekanismer som Riksrevisjonen og Sivilombudet gransker forvaltningen på vegne av Stortinget og borgerne. Gjennom disse organene holdes makten synlig og ansvarlig overfor velgerne i demokratiet. Denne åpenheten om maktutøvelsen er selve limet som holder tilliten mellom borgere og institusjoner oppe over tid.",
      "Menneskerettighetene er nedfelt i Grunnloven gjennom egne bestemmelser som verner ytringsfrihet, privatliv og likebehandling. Domstolene kan prøve lover mot Grunnloven, selv om slik grunnlovsprøving skjer sjelden i norsk rettspraksis. Internasjonale konvensjoner binder Norge til å respektere grunnleggende rettigheter på tvers av landegrensene. Debatten om rettsstatens tilstand handler ofte om ressurser til domstolene og ventetid på avgjørelser. Tillit til institusjonene må pleies aktivt, særlig i krisetider når fristelsen til kortsiktige vedtak øker. Befolkningens støtte til domstolene er en ressurs som svekkes raskt dersom uavhengigheten utfordres offentlig.",
      "For studenten som studerer samfunnsfag, er Grunnloven mer enn et historisk dokument fra Eidsvoll i 1814. Den er et levende rammeverk som former hvordan lover lages, tolkes og håndheves i hverdagen. Når Stortinget vedtar nye lover, må de tåle prøving mot grunnleggende friheter og rettigheter for alle. Slik hindrer konstitusjonen at politiske flertall kan overstyre rettigheter til enkeltpersoner over natten. Maktfordelingen er med andre ord en forsikring om frihet, bygget av erfaring med maktmisbruk gjennom historien. Derfor leser jurister Grunnloven på nytt i hver generasjon, med blikket rettet mot nye trusler mot friheten."
    ],
    "wordCount": 465,
    "glossary": [
      { "word": "maktfordeling", "translation": "a separação de poderes" },
      { "word": "rettsstatens prinsipper", "translation": "os princípios do Estado de Direito" },
      { "word": "grunnlovsprøving", "translation": "o controle de constitucionalidade" },
      { "word": "mindretaltsregjeringer", "translation": "os governos minoritários" },
      { "word": "Riksrevisjonen", "translation": "a Auditoria Nacional" },
      { "word": "konstitusjonelle skranker", "translation": "os limites constitucionais" },
      { "word": "eneveldens", "translation": "do absolutismo" },
      { "word": "forvaltningen", "translation": "a administração" }
    ],
    "targetWords": ["Grunnloven", "maktfordeling", "rettsstatens", "domstolene", "parlamentariske", "menneskerettighetene"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvilke tre makter skilles i maktfordelingen?",
        "options": [
          "Kongen, adelen og folket",
          "Lovgivende, utøvende og dømmende makt",
          "Kommunen, fylket og staten",
          "Regjeringen, opposisjonen og pressen"
        ],
        "correctIndex": 1,
        "explanation": "Lovgivende, utøvende og dømmende makt holdes bevisst adskilt for å hindre at makt konsentreres hos én aktør."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor er domstolenes uavhengighet avgjørende i rettsstaten?",
        "options": [
          "Fordi dommere ofte stiller til valg i Stortinget",
          "For at enkeltmennesker kan stole på rettferdig avgjørelse av tvister",
          "Fordi regjeringen ønsker raske avgjørelser i rettssaker",
          "Fordi Riksrevisjonen styrer domstolenes budsjett"
        ],
        "correctIndex": 1,
        "explanation": "Domstolenes uavhengighet er avgjørende for at enkeltmennesker kan stole på at tvister avgjøres rettferdig uten politisk press."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «grunnlovsprøving» i teksten?",
        "options": [
          "En eksamen i grunnloven for jurister",
          "Domstolenes prøving av lover mot Grunnloven",
          "En avstemning i Stortinget om grunnloven",
          "Kontroll av regjeringens budsjett av Riksrevisjonen"
        ],
        "correctIndex": 1,
        "explanation": "Domstolene kan prøve lover mot Grunnloven gjennom grunnlovsprøving, selv om det skjer sjelden i norsk rettspraksis."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare Grunnloven, maktfordeling og rettsstatens prinsipper i Norge",
          "Å kritisere koalisjonsregjeringer for å være svake",
          "Å annonsere valg til Stortinget hvert fjerde år",
          "Å beskrive Eidsvollforsamlingen i 1814 i detalj"
        ],
        "correctIndex": 0,
        "explanation": "Teksten følger maktfordelingens begrunnelse fra opplysningstiden til dagens kontrollorganer og menneskerettigheter."
      }
    ]
  },
  "nb-c1-3": {
    "title": "Forvaltningsrett, kontraktsrett og rettssikkerhet",
    "titlePt": "Forvaltningsrett, kontraktsrett og rettssikkerhet",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Forvaltningsretten regulerer forholdet mellom borgeren og det offentlige apparatet i vedtak og saksbehandling daglig. Saksbehandlingsregler om veiledning, partsinnsyn og begrunnelse skal sikre at vedtak blir til å stole på. Når NAV eller kommunen fatter et enkeltvedtak, kan borgeren klage til overordnet organ innen fristen i brevet. Rettssikkerhet innebærer at myndighetene må opptre forsvarlig, likt og forutsigbart i alle enkeltsaker som behandles. Feil begått i forvaltningen kan i verste fall ramme borgerens økonomi og rettigheter betydelig. Grundig veiledning fra saksbehandleren reduserer dessuten behovet for korreksjoner i ettertid betydelig.",
      "Kontraktsretten bygger på avtalefrihet, men med viktige unntak for å verne den svakere parten i avtaler. Løfteprinsippet innebærer at en bundet avtale må holdes, selv om den senere viser seg ulønnsom for en part. Samtidig kan urimelige vilkår i standardkontrakter settes til side dersom de skaper åpenbar ubalanse. Forbrukervernet er særlig sterkt når næringsdrivende selger varer og tjenester til private forbrukere. I tvister må domstolene tolke partenes felles intensjon og de omstendighetene som lå til grunn for avtalen. Standardiserte kontrakter må derfor leses med kritiske øyne, særlig av forbrukere uten juridisk erfaring.",
      "Sivilombudet behandler klager over offentlig forvaltning og kan kritisere saksbehandlingen uten å endre vedtaket selv. Ombudets uttalelser har likevel stor vekt, fordi etatene vanligvis retter seg etter dem i senere saker. Ingrid, som jobber med saksbehandling i kommunen, understreker betydningen av å lytte til partenes innspill tidlig. Henrik svarer at klare frister og skriftlige begrunnelser forebygger mange konflikter før de havner hos klageorganer. Rettssikkerhet skapes altså i møtet mellom borger og stat, ikke bare i domstolene alene. Når borgeren opplever å bli hørt, øker legitimiteten til vedtaket selv når utfallet går imot ønskene hennes.",
      "I internasjonale kontrakter forhandles ofte om verneting og lovvalg for å unngå uforutsette tvister senere. Norske selskaper må forholde seg til EØS-regler i konkurranser om offentlige kontrakter over landegrensene. Anskaffelsesregler skal sikre likebehandling og åpenhet når staten kjøper varer og tjenester for fellesskapet. Brudd på regelverket kan føre til at kontrakten kjennes ugyldig av domstolene etter klage fra tapende leverandører. Slik binder kontraktsretten økonomi, rettferdighet og tillit sammen i et felles rettssystem. Åpenhet i anskaffelser hindrer dessuten korrupsjon og styrker konkurransen mellom leverandørene på markedet.",
      "For den som studerer juss, er forvaltningsrett og kontraktsrett to sider av samme mynt i møtet mellom stat og marked. Begge rettsområder krever at beslutninger kan begrunnes, etterprøves og korrigeres ved feil i prosessen. Studenten lærer at godt språk i vedtak og kontrakter forebygger tvister mer effektivt enn lange rettssaker. Når borgeren forstår sine rettigheter og plikter, styrkes tilliten til hele det offentlige systemet. Rettssikkerhet er derfor ikke et abstrakt ideal, men en daglig praksis i forvaltning og avtaler. Forvaltningen lærer av klager og ombudets kritikk, slik at praksis gradvis forbedres til beste for alle borgere."
    ],
    "wordCount": 454,
    "glossary": [
      { "word": "forvaltningsretten", "translation": "o direito administrativo" },
      { "word": "enkeltvedtak", "translation": "a decisão individual" },
      { "word": "rettssikkerhet", "translation": "a segurança jurídica" },
      { "word": "saksbehandlingsregler", "translation": "as regras de tramitação" },
      { "word": "partsinnsyn", "translation": "o acesso das partes ao processo" },
      { "word": "løfteprinsippet", "translation": "o princípio da promessa" },
      { "word": "verneting", "translation": "o foro competente" },
      { "word": "lovvalg", "translation": "a escolha da lei aplicável" }
    ],
    "targetWords": ["forvaltningsretten", "kontraktsretten", "rettssikkerhet", "enkeltvedtak", "klage", "avtalefrihet"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva kan borgeren gjøre når et enkeltvedtak er fattet?",
        "options": [
          "Ignorere vedtaket og vente på neste brev",
          "Klage til overordnet organ innen fristen i brevet",
          "Betale erstatning til kommunen umiddelbart",
          "Be Sivilombudet endre vedtaket direkte"
        ],
        "correctIndex": 1,
        "explanation": "Når et enkeltvedtak er fattet, kan borgeren klage til overordnet organ innen fristen som står i brevet fra etaten."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor kan urimelige vilkår settes til side i kontrakter?",
        "options": [
          "Fordi avtalefrihet gjelder uten unntak i norsk rett",
          "Fordi domstolene verner den svakere parten mot åpenbar ubalanse",
          "Fordi kontrakter aldri kan håndheves juridisk",
          "Fordi forbrukere alltid vinner i tvister mot selskaper"
        ],
        "correctIndex": 1,
        "explanation": "Urimelige vilkår kan settes til side dersom de skaper åpenbar ubalanse, som et unntak for å verne den svakere parten."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «partsinnsyn» i saksbehandlingen?",
        "options": [
          "At saksbehandleren ser bort fra partens syn",
          "Partens rett til å se dokumentene i egen sak",
          "Et møte der begge parter tegner kontrakter",
          "Kontroll av ansatte i kommunen av ledelsen"
        ],
        "correctIndex": 1,
        "explanation": "Saksbehandlingsregler om partsinnsyn sikrer at parten kan se dokumentene i egen sak og svare på grunnlaget."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare forvaltningsrett, kontraktsrett og rettssikkerhet i møtet mellom borger og stat",
          "Å lære leseren å skrive en gyldig kontrakt alene",
          "Å kritisere Sivilombudet for å mangle makt",
          "Å beskrive hvordan EØS-regler vedtas i Stortinget"
        ],
        "correctIndex": 0,
        "explanation": "Teksten knytter klageadgang og partsinnsyn til avtalefrihetens grenser og daglig rettssikkerhet i forvaltningen."
      }
    ]
  },
  "nb-c1-4": {
    "title": "Utenrikspolitikk, nordisk samarbeid og EØS-avtalen",
    "titlePt": "Utenrikspolitikk, nordisk samarbeid og EØS-avtalen",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Norsk utenrikspolitikk bygger på allianser, folkeretten og et sterkt engasjement for fredsforhandlinger internasjonalt. Medlemskapet i NATO forplikter Norge til kollektivt forsvar sammen med allierte i Europa og Nord-Amerika. Samtidig har landet en lang tradisjon for bistand og humanitært arbeid i konfliktområder verden over. Utenriksdepartementet koordinerer politikken overfor FN, EU og nabostatene i nordområdene hver dag. Denne bredden gjør Norge til en aktør som er større enn folketallet skulle tilsi internasjonalt. Diplomater fra små land anerkjennes ofte for evnen til å bygge broer mellom motstridende parter i konflikter. Samtidig krever dette profesjonalitet og utholdenhet i forhandlinger som varer i årevis uten synlige resultater.",
      "Det nordiske samarbeidet gjennom Nordisk råd og ministerrådet er unikt i verden hva gjelder tillit og integrasjon. Fri bevegelse for arbeid, studier og helsevesen gjør Norden til et felles hjemmemarked for innbyggerne. Felles passfrihet og likeverdige rettigheter preger hverdagen for nordmenn som bor i Sverige eller Danmark. Henrik, som pendler til København, opplever at språkforskjellene forsvinner etter få måneder i jobben. Samarbeidet hviler på felles verdier om demokrati, velferd og åpenhet i samfunnet. Nordmenn som bor i utlandet opplever at nordisk tillit gjør overganger og nye bosteder langt enklere å mestre.",
      "EØS-avtalen knytter Norge til EUs indre marked uten å være medlem av Unionen selv i dag. Avtalen gir fri bevegelse for varer, tjenester, kapital og personer mellom Norge og EU-landene. Samtidig må Norge overta store deler av EUs regelverk gjennom EØS-komiteen uten stemmerett i Rådet. Kritikere kaller dette demokratisk underskudd, mens tilhengere peker på økonomiske fordeler for eksportnæringer. Debatten om tilknytning til Europa preger norsk politikk med jevne mellomrom ved folkeavstemninger historisk sett. Handelsnæringer langs kysten er særlig avhengige av forutsigbare rammer for eksport og import av varer. Debatten gjenoppstår ved hver stortingsmelding om Europas framtid og Norges plass i unionens indre liv.",
      "I nordområdene møter Norge stormaktspolitikken i Arktis med krav om respekt for folkeretten og miljøet. Svalbardtraktaten gir Norge suverenitet over øygruppen med begrensninger for militær virksomhet der. Samtidig øker interessen for sjøveier og ressurser i Polhavet etter hvert som isen smelter om somrene. Ingrid mener at diplomati og forskning må veie tyngre enn militære muskler i nord. Henrik svarer at troverdig forsvar og allianser er en forutsetning for fredelig sameksistens i regionen. Klimaendringer åpner nye ruter, men skaper også nye sikkerhetspolitiske spørsmål som krever kloke svar.",
      "Utenrikspolitikken illustrerer spenningen mellom suverenitet og samarbeid i en liten, men ressurssterk nasjon. Norge må balansere nasjonale interesser mot forpliktelser i NATO, EØS og det nordiske fellesskapet samtidig. Gjennom aktiv deltakelse i FN og bistandsarbeid søker landet innflytelse utover sin størrelse internasjonalt. Studenten som studerer internasjonale relasjoner ser hvordan verdier og interesser veves sammen i beslutningene. Slik formes Norges rolle i verden av både historie, geografi og dagens politiske valg. Utenriksledelsen må derfor veie næringsinteresser og allianser mot langsiktige verdier i hver enkelt beslutning som fattes."
    ],
    "wordCount": 468,
    "glossary": [
      { "word": "EØS-avtalen", "translation": "o Acordo do EEE" },
      { "word": "samarbeidet", "translation": "a cooperação" },
      { "word": "Svalbardtraktaten", "translation": "o Tratado de Svalbard" },
      { "word": "suverenitet", "translation": "a soberania" },
      { "word": "folkeretten", "translation": "o direito internacional" },
      { "word": "indre marked", "translation": "o mercado interno" },
      { "word": "demokratisk underskudd", "translation": "o déficit democrático" },
      { "word": "kollektivt forsvar", "translation": "a defesa coletiva" }
    ],
    "targetWords": ["utenrikspolitikk", "NATO", "EØS-avtalen", "nordområdene", "Svalbardtraktaten", "samarbeid"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva gir EØS-avtalen Norge tilgang til?",
        "options": [
          "Fullt medlemskap i EU med stemmerett",
          "Fri bevegelse på EUs indre marked uten EU-medlemskap",
          "Skattefri handel med alle land i verden",
          "Rett til å delta i EUs rådsmøter"
        ],
        "correctIndex": 1,
        "explanation": "EØS-avtalen knytter Norge til EUs indre marked med fri bevegelse, uten å være medlem av Unionen selv."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor kaller kritikere EØS-avtalen for demokratisk underskudd?",
        "options": [
          "Fordi Norge betaler for mye i kontingent til EU",
          "Fordi Norge overtar regler uten stemmerett i Rådet",
          "Fordi eksportnæringene taper på avtalen økonomisk",
          "Fordi Stortinget aldri behandler EØS-saker"
        ],
        "correctIndex": 1,
        "explanation": "Kritikere peker på at Norge må overta store deler av EUs regelverk gjennom EØS-komiteen uten stemmerett i Rådet."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «suverenitet» om Svalbard i teksten?",
        "options": [
          "At øygruppen styres av FN direkte",
          "Norges rett til å utøve statsmakt over øygruppen innenfor traktaten",
          "At ingen land kan seile i Polhavet",
          "At militær virksomhet er påbudt der"
        ],
        "correctIndex": 1,
        "explanation": "Svalbardtraktaten gir Norge suverenitet over øygruppen, med begrensninger for militær virksomhet som traktaten fastsetter."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare norsk utenrikspolitikk gjennom NATO, Norden, EØS og nordområdene",
          "Å overbevise leseren om å melde Norge inn i EU",
          "Å beskrive en pendlertur til København for arbeid",
          "Å kritisere bistandsarbeidet i konfliktområder verden over"
        ],
        "correctIndex": 0,
        "explanation": "Teksten knytter allianser og fredsarbeid til nordisk integrasjon, EØS-debatten og stormaktspolitikken i Arktis."
      }
    ]
  },
  "nb-c1-5": {
    "title": "Retorikk, appellformer og logiske feilslutninger",
    "titlePt": "Retorikk, appellformer og logiske feilslutninger",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Retorikk er kunsten å overbevise gjennom velvalgte ord, struktur og fremføring foran et publikum. De gamle grekerne delte talekunsten inn i ethos, pathos og logos som tre grunnleggende appellmidler. Ethos handler om talerens troverdighet og karakter, pathos om å vekke følelser hos lytterne i salen. Logos bygger på fornuft, bevis og sammenhengende resonnement som tåler kritisk prøving. En dyktig taler veksler bevisst mellom appellformene avhengig av sak og publikum i situasjonen. En taler som behersker alle tre, forstår at samme argument må pakkes ulikt inn i strid og i forsoning.",
      "I politiske taler på Stortinget kombineres ethos og logos når ministre forsvarer budsjettforslag overfor opposisjonen. Pathos brukes mer varsomt i skriftlige dokumenter, der nøkternhet signaliserer seriøsitet og faglig tyngde. Ingrid analyserer taler med fokus på hvordan språklige virkemidler styrer publikums oppmerksomhet gjennom argumentasjonen. Henrik bemerker at en personlig historie ofte veier tyngre enn statistikk i debatter på fjernsyn. Begge er enige om at retorikk krever etikk, ellers blir overbevisning lett til manipulasjon av velgerne. Etikk er derfor ikke pynt på retorikken, men selve forutsetningen for at overbevisning skal fortjene tillit.",
      "Logiske feilslutninger er formelle feil i resonnementet som kan underminere selv velmenende budskap helt. En stråmannsfeil tillegger motparten et standpunkt som vedkommende aldri har fremmet i debatten. Ad hominem-angrep retter seg mot personens karakter i stedet for mot saken som diskuteres i salen. Falsk dikotomi presenterer bare to alternativer, selv om det finnes flere mulige løsninger på problemet. Å avsløre slike feil er en del av kildekritikken alle borgere bør mestre i mediesamfunnet. Kunnskap om slike feilslutninger beskytter også unge lesere som møter synliggjorte budskap på sosiale medier hver dag.",
      "På kurset øvde elevene på å holde korte taler om et tema de brant for i hverdagen. Sofie brukte pathos med en personlig historie om bestemorens kamp for å lære norsk som voksen. Henrik bygget sin tale på logos med tall fra arbeidsmarkedet og tydelige kilder i presentasjonen. Læreren ga tilbakemelding på ethos, altså hvordan studentenes fremføring skapte tillit i rommet. Etterpå diskuterte de hvor grensen går mellom slagkraftig retorikk og uærlig påvirkning av lytterne. Studentene erfarer at forberedelse og struktur ofte betyr mer for gjennomslaget enn spontanhet i øyeblikket.",
      "Retorikkens relevans fornyes i sosiale medier, der korte budskap konkurrerer om oppmerksomhet døgnet rundt. Algoritmer belønner følelsesladet innhold, noe som formes debatten mot polarisering og forenkling av komplekse saker. Derfor er bevissthet om appellformer et demokratisk vern for den enkelte borger i møtet med propaganda. Den som kjenner stråmannsfeil og falske dikotomier, lar seg vanskeligere føre bak lyset i valgkamper. Slik blir klassisk talekunst et verktøy for kritisk tenkning i det moderne samfunnet. Retorisk bevissthet gir borgeren et språk for å avsløre tomme slagord og krevende underbyggede påstander i debatten. Slik forblir talekunsten levende, ikke museal, i norske klasserom og offentlig rom."
    ],
    "wordCount": 462,
    "glossary": [
      { "word": "appellformer", "translation": "as formas de apelo" },
      { "word": "ethos", "translation": "o ethos (credibilidade)" },
      { "word": "pathos", "translation": "o pathos (emoção)" },
      { "word": "logos", "translation": "o logos (razão)" },
      { "word": "stråmannsfeil", "translation": "a falácia do espantalho" },
      { "word": "falsk dikotomi", "translation": "a falsa dicotomia" },
      { "word": "talerens troverdighet", "translation": "a credibilidade do orador" },
      { "word": "polarisering", "translation": "a polarização" }
    ],
    "targetWords": ["retorikk", "ethos", "pathos", "logos", "appellmidler", "feilslutninger"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva er de tre grunnleggende appellmidlene i retorikken?",
        "options": [
          "Fakta, følelser og humor",
          "Ethos, pathos og logos",
          "Inntro, hoveddel og avslutning",
          "Tale, skrift og bilde"
        ],
        "correctIndex": 1,
        "explanation": "De gamle grekerne delte talekunsten inn i ethos, pathos og logos som tre grunnleggende appellmidler for taleren."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor kan retorikk bli manipulasjon uten etikk?",
        "options": [
          "Fordi talere sjelden bruker statistikk i debatter",
          "Fordi overbevisning uten etikk lett går over i manipulasjon av velgerne",
          "Fordi publikum alltid gjennomskuer alle virkemidler",
          "Fordi Stortinget forbyr følelsesladet språk i taler"
        ],
        "correctIndex": 1,
        "explanation": "Begge var enige om at retorikk krever etikk, ellers blir overbevisning lett til manipulasjon av velgerne i debatten."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «stråmannsfeil» i en debatt?",
        "options": [
          "Å bygge en stråmann av papir på scenen",
          "Å tillegge motparten et standpunkt vedkommende aldri har fremmet",
          "Å angripe motpartens personlige karakter direkte",
          "Å presentere kun to mulige løsninger"
        ],
        "correctIndex": 1,
        "explanation": "En stråmannsfeil tillegger motparten et standpunkt som vedkommende aldri har fremmet i debatten i salen eller mediene."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare retorikkens appellformer og logiske feilslutninger som demokratisk vern",
          "Å lære leseren å holde en tale i Stortinget",
          "Å kritisere alle politiske talere for manipulasjon",
          "Å beskrive hvordan algoritmer rangerer innhold i sosiale medier"
        ],
        "correctIndex": 0,
        "explanation": "Teksten knytter ethos, pathos og logos til feilslutninger og medienes polarisering i dagens samfunnsdebatt."
      }
    ]
  },
  "nb-c1-6": {
    "title": "Utbrytningssetninger, fremheving og avansert ordstilling",
    "titlePt": "Utbrytningssetninger, fremheving og avansert ordstilling",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Utbrytningssetninger brukes til å fremheve én del av en setning ved å flytte den til førsteposisjon i utsagnet. Konstruksjoner som «det er Ingrid som har skrevet brevet» setter fokus på hvem som utførte handlingen i situasjonen. I norsk skjer fremhevingen ofte med det som formelt subjekt etterfulgt av relativsetning med som. Denne ordstillingen er særlig vanlig i muntlig språk, der taleren ønsker å presisere en opplysning overfor lytterne. Skribenter benytter den også i sakprosa når en bestemt aktør må skilles tydelig ut fra mengden av andre deltakere. Uten slik fremheving kan en setning virke flat og miste den nyansen forfatteren egentlig ønsket å formidle til leseren. Derfor øver avanserte språkelever systematisk på å variere ordstillingen i egne tekster for å unngå monotoni.",
      "På kurset arbeidet klassen med å omskrive vanlige setninger til utbrytninger med ulike fokuspunkter i teksten. «Henrik kjøpte huset i fjor» kan bli «det var Henrik som kjøpte huset i fjor» med personfokus. Alternativt kan tidspunktet fremheves: «det var i fjor Henrik kjøpte huset ved fjorden». Ingrid bemerket at begge versjonene er grammatiske, men at de svarer på forskjellige spørsmål fra leseren. Læreren forklarte at valg av fokus avslører hva forfatteren anser som tekstens viktigste informasjon i avsnittet. Elevene diskuterte deretter hvilken versjon som passet best i en nyhetsartikkel om boligmarkedet i byen.",
      "Fremheving kan også skje gjennom gjentakelse av subjektet i forkant av hovedsetningen i talespråk. «Ingrid, hun har allerede levert rapporten til styret» er en dobbelt fremheving som høres engasjert ut muntlig. I formell skriftlig prosa unngår man derimot slike konstruksjoner, fordi de kan virke klønete og upresise for leseren. Henrik spurte om utbrytninger kunne misbrukes, slik at alt fremhevet til slutt mister sin virkningfullhet. Læreren svarte ja og kalte det inflasjon i fremheving, der ingen del lenger skiller seg ut. Balansen mellom klarhet og spissformulering er kjernen i avansert ordstillingskompetanse på C1-nivå.",
      "I litterære tekster bruker forfattere utbrytninger for å skape rytme og dramatikk i fortellingen underveis. En setning som «det var havet som kalte ham hjem igjen» åpner et avsnitt med et sterkt bilde for leseren. Slike grep binder sammen tema og stemning på en måte som nøktern sakprosa sjelden oppnår alene. På kurset analyserte klassen et utdrag der forfatteren vekslet mellom utbrytning og normal ordstilling gjennom hele kapitlet. Ingrid mente at variasjonen ga teksten pust og hindret at leseren ble trett av samme setningsmønster om igjen. Henrik tilføyde at fremheving også kan markere et vendepunkt i handlingen for hovedpersonen i historien. Sammen ble de enige om at ordstilling er en del av stilens signatur hos enhver forfatter.",
      "For den som skriver akademisk, er utbrytninger et virkemiddel til å presisere hvem som hevder hva i litteraturen. Setningen «det er Weber som knytter byråkrati til rasjonalitet» plasserer ansvaret for påstanden entydig hos kilden. Uten fremhevingen kan det oppstå tvil om det er forfatteren eller kilden som står bak vurderingen i teksten. Slike nyanser avgjør ofte karakteren på eksamener der presisjon i kildebruk veier tungt i vurderingen. Samtidig advarer veiledere mot å overdrive utbrytninger i fagtekster, fordi de kan virke teatralske for leseren. Målet er en avmålt bruk som tjener argumentasjonen fremfor å tiltrekke seg oppmerksomhet på bekostning av substansen. Slik blir fremheving et tegn på språklig modenhet, ikke et forsøk på å imponere med vanskelige konstruksjoner. Til slutt øvde elevene på å revidere egne tekster ved å markere alle setninger med samme mønster. Sofie oppdaget at nesten hver setning i utkastet hennes begynte med subjekt og verb i samme rekkefølge. Etter omskriving med noen få utbrytninger fikk teksten en helt annen flyt for leseren å følge. Læreren konkluderte med at avansert ordstilling handler om å velge, ikke om å imponere med kompliserte setninger. Fremheving fungerer best når den er sjelden og treffer et punkt som virkelig fortjener leserens ekstra oppmerksomhet. Fra nå av ville de lese egne utkast med blikket rettet mot setningsbegynnelsene i hver eneste tekst."
    ],
    "wordCount": 642,
    "glossary": [
      { "word": "utbrytningssetninger", "translation": "as orações de focalização (cleft)" },
      { "word": "fremheving", "translation": "o realce" },
      { "word": "ordstillingen", "translation": "a ordem das palavras" },
      { "word": "førsteposisjon", "translation": "a primeira posição" },
      { "word": "relativsetning", "translation": "a oração relativa" },
      { "word": "inflasjon i fremheving", "translation": "a inflação do realce" },
      { "word": "dobbelt fremheving", "translation": "o realce duplo" },
      { "word": "setningsbegynnelsene", "translation": "os inícios de frase" }
    ],
    "targetWords": ["utbrytningssetninger", "fremheving", "det er", "ordstilling", "som", "førsteposisjon"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvordan fremheves en del i en utbrytningssetning?",
        "options": [
          "Ved å gjenta hele setningen ordrett to ganger",
          "Ved å flytte den til førsteposisjon med det som formelt subjekt",
          "Ved å sette komma før og etter verbet",
          "Ved å bruke store bokstaver i starten av setningen"
        ],
        "correctIndex": 1,
        "explanation": "Utbrytninger fremhever én del ved å flytte den til førsteposisjon, ofte med det som formelt subjekt og relativsetning med som."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor advarte læreren mot å overdrive utbrytninger i tekster?",
        "options": [
          "Fordi utbrytninger er forbudt i formell skriftlig prosa",
          "Fordi alt fremhevet til slutt mister virkningen når ingen del skiller seg ut",
          "Fordi lesere misliker all variasjon i setningsmønstre",
          "Fordi veiledere aldri leser ferdig lange tekster"
        ],
        "correctIndex": 1,
        "explanation": "Læreren kalte det inflasjon i fremheving, der ingen del lenger skiller seg ut når alt fremheves i teksten."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «dobbelt fremheving» i Henrik og Ingrids talespråk?",
        "options": [
          "Å fremheve to setninger i samme avsnitt",
          "Å gjenta subjektet, som «Ingrid, hun har levert rapporten»",
          "Å bruke to utrops tegn til slutt",
          "Å fremheve både tid og sted samtidig"
        ],
        "correctIndex": 1,
        "explanation": "Dobbelt fremheving gjenter subjektet i forkant av hovedsetningen, som i talespråkets «Ingrid, hun har allerede levert rapporten»."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare utbrytningssetninger og fremheving som verktøy for presisjon og stil",
          "Å kritisere alle som skriver med normal ordstilling",
          "Å annonsere en ny lærebok i norsk grammatikk",
          "Å bevise at muntlig språk er bedre enn skriftspråk"
        ],
        "correctIndex": 0,
        "explanation": "Teksten følger utbrytninger fra klasserommet til litteratur og akademisk prosa som redskap for fokus og kildepresisjon."
      }
    ]
  },
  "nb-c1-7": {
    "title": "Konjunktiv, faste formler og høytidelig stil",
    "titlePt": "Konjunktiv, faste formler og høytidelig stil",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Konjunktiv er en gammel verbalform i norsk som i dag lever videre mest i faste formler og høytidelig språk. Former som «leve», «gud signe» og «det være seg» opptrer i taler, hilsener og seremonielle tekster ved spesielle anledninger. I daglig tale er konjunktiv stort sett erstattet av presens og futurum i de fleste sammenhenger. Likevel møter språkelever formene i litteratur, lover og høytidelige hilsener som fortsatt brukes offentlig. Å forstå konjunktiv er derfor nødvendig for å lese eldre tekster med full forståelse av nyansene. En setning som «lenge leve kongen» uttrykker et ønske, ikke en konstatering av en eksisterende tilstand.",
      "Faste formler bevarer eldre former fordi de er knyttet til tradisjon, seremonier og høytidelighet i språksammenhengen. «Takk for maten» og «velkommen» er hilsener som alle nordmenn kjenner godt fra hverdagen sin. I bryllupper og begravelser brukes formler som «æret være ditt minne» for å vise respekt overfor de etterlatte. Slike uttrykk tåler ikke modernisering uten at noe av verdigheten i anledningen går tapt for deltakerne. Læreren forklarte at formlene fungerer som rituelle språkhandlinger med fast form og mening. De gjenkjennes umiddelbart av lytterne og skaper en felles ramme rundt viktige livshendelser.",
      "I akademisk sammenheng møter studenter konjunktiv i eldre kilder, lover og oversettelser fra gammelnorsk tid. «Det være seg» innleder en oppramsing av alternativer på en høytidelig måte i juridiske tekster. Henrik bemerket at han hadde sett formen i grunnlovstekster og i kongelige kunngjøringer gjennom historien. Ingrid svarte at hun kjente igjen «gud bedre» som et uttrykk for oppgitthet i eldre litteratur. Begge ble enige om at slike former signaliserer avstand til hverdagens nøkterne språkbruk i dag. Derfor krever de forklaring for yngre lesere som aldri har møtt formene i vanlig tale.",
      "Konjunktivens fall i dagligtale henger sammen med forenklinger i språket over flere århundrer i Norge. Presensformer har overtatt funksjonene som konjunktiv engang fylte i ønsker og betingelser i setninger. Likevel lever formene videre i faste uttrykk fordi tradisjonen veier tyngre enn reglenes forenkling over tid. I skjønnlitteratur bruker forfattere gjerne konjunktiv for å gi teksten et tidløst eller høytidelig preg. Sofie leste et dikt der «måtte vinden være god» ga diktet en klang av velsignelse for sjøfareren. Læreren viste hvordan én verbalform kan endre hele tekstens tone og atmosfære for leseren.",
      "For avanserte språkelever er målsettingen ikke å bruke konjunktiv daglig, men å forstå og gjenkjenne den i kontekst. Man bør kunne lese en høytidelig tale uten å misforstå formlene som feil i språket underveis. Henrik øvde på å lese kongens nyttårstale med oppmerksomhet på de faste formlene i teksten. Ingrid noterte at «leve» i et hurra-rop er konjunktiv, ikke vanlig presens i setningen. Slik åpner historisk språkforståelse døren til litteratur og samfunnstekster som ellers ville forblitt lukkede. Det er denne dybden som skiller C1-beherskelse fra ren kommunikativ flyt i daglig samtale. Samtidig advarer språkrådet mot å bruke høytidelige former i ordinære tekster der klarhet er målet for avsenderen. En e-post som åpnes med «det være seg bekreftet» vil virke merkelig og fjernt for mottakerne i dag. God stil handler om å matche registeret med situasjonen, mottakeren og formålet med teksten som skrives. Læreren konkluderte med at elevene nå skulle øve på å velge mellom hverdagsspråk og høytidelig stil bevisst. De ble enige om at begge registre har sin plass, gitt at avsenderen forstår forskjellene mellom dem. Slik blir historisk grammatikk et praktisk verktøy i moderne skriveopplæring på høyeste nivå."
    ],
    "wordCount": 562,
    "glossary": [
      { "word": "konjunktiv", "translation": "o subjuntivo" },
      { "word": "faste formler", "translation": "as fórmulas fixas" },
      { "word": "høytidelig stil", "translation": "o estilo solene" },
      { "word": "felles ramme", "translation": "a moldura comum" },
      { "word": "det være seg", "translation": "seja (ele)" },
      { "word": "gjennom historien", "translation": "ao longo da história" },
      { "word": "nyttårstale", "translation": "o discurso de Ano Novo" },
      { "word": "døren", "translation": "a porta" }
    ],
    "targetWords": ["konjunktiv", "faste formler", "høytidelig", "leve", "det være seg", "seremonielle"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvor lever konjunktiv videre i norsk i dag?",
        "options": [
          "Mest i daglig muntlig samtale mellom venner",
          "Mest i faste formler og høytidelig språk",
          "Kun i muntlige dialekter på Vestlandet",
          "I alle norske e-poster til arbeidsgivere"
        ],
        "correctIndex": 1,
        "explanation": "Konjunktiv lever videre mest i faste formler og høytidelig språk, som i taler, hilsener og seremonier ved spesielle anledninger."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor tåler ikke rituelle formler modernisering uten tap?",
        "options": [
          "Fordi Språkrådet forbyr nye former i seremonier",
          "Fordi noe av verdigheten i anledningen går tapt for deltakerne",
          "Fordi yngre lesere misliker alle faste uttrykk",
          "Fordi formler alltid er grammatisk feil i dag"
        ],
        "correctIndex": 1,
        "explanation": "Slike uttrykk tåler ikke modernisering uten at noe av verdigheten i anledningen går tapt for deltakerne som bruker dem."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «lenge leve kongen» som formel?",
        "options": [
          "En konstatering om kongens alder",
          "Et ønske uttrykt med konjunktiv, ikke en påstand",
          "Et krav om ny regjeringsdannelse i landet",
          "En beskrivelse av kongens helsetilstand"
        ],
        "correctIndex": 1,
        "explanation": "«Lenge leve kongen» uttrykker et ønske gjennom konjunktiv, ikke en konstatering av en eksisterende tilstand i riket."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare konjunktiv og faste formler som levende elementer i høytidelig norsk",
          "Å oppfordre alle til å gjeninnføre konjunktiv i dagligtalen",
          "Å kritisere Språkrådet for forbud mot gamle former",
          "Å beskrive kongens nyttårstale i detalj år for år"
        ],
        "correctIndex": 0,
        "explanation": "Teksten følger konjunktiv fra rituelle formler til litteratur og peker på registeret som avgjør når formene hører hjemme."
      }
    ]
  },
  "nb-c1-8": {
    "title": "Makroøkonomi, pengepolitikk og styringsrente",
    "titlePt": "Makroøkonomi, pengepolitikk og styringsrente",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Makroøkonomi studerer økonomien som helhet, med vekt på vekst, arbeidsledighet, inflasjon og offentlige finanser i samfunnet. Pengepolitikken er myndighetenes verktøy for å styre etterspørselen gjennom styringsrenten som Norges Bank fastsetter. Når renten settes opp, blir lån dyrere og forbruket dempes for å holde prisveksten under kontroll. Inflasjonsmålet på to prosent er et anker for forventningene til husholdninger og bedrifter i økonomien. Tillit til at målet nås er avgjørende for at lønnsdannelsen ikke skyter fart i en selvforsterkende spiral.",
      "Norges Bank er en uavhengig sentralbank som skal sikre stabilitet i pengevesenet og et velfungerende betalingssystem. Rentemøtene åtte ganger i året følges nøye av markedsaktører, medier og økonomer i inn- og utland. Renteprognosene i bankens rapporter signaliserer hvor renten likely vil bevege seg i tiden fremover for låntakere. Henrik, som nettopp har kjøpt bolig, følger rentebeslutningene med samme oppmerksomhet som fotballkamper. Ingrid påpeker at beslutningene griper inn i hverdagsøkonomien til familier over hele landet på ulike måter.",
      "I nedgangstider kan sentralbanken senke renten for å stimulere etterspørselen og holde hjulene i gang i økonomien. Lav rente gjør det billigere å investere i nye boliger, maskiner og arbeidsplasser i næringslivet. Samtidig advarer økonomer mot at langvarig lav rente kan blåse opp boligpriser og gjeldsbelastning for husholdningene. Balansen mellom kortsiktig stimulans og langsiktig stabilitet er pengepolitikkens kjerneproblem i praksis. Derfor kommuniserer sentralbanken begrunnelsene sine åpent for å forankre forventningene i markedet.",
      "Konjunkturredskapet i prisveksten avhenger av lønnsvekst, importpriser og forventninger til fremtidig inflasjon i økonomien. Hvis lønnskravene skyter i været på grunn av frykt for prisstigning, kan inflasjonen forsterkes ytterligere. Partene i arbeidslivet må derfor vise moderasjon i lønnsoppgjørene for at målet skal kunne nås. Frontfagsmodellen har lenge sikret at konkurranseutsatt industri setter normen for lønnsveksten i Norge. Denne modellen beskrives internasjonalt som en forklaring på landets stabile inntektsoppgjør gjennom flere tiår.",
      "For studenter i samfunnsøkonomi er pengepolitikk et møtepunkt mellom teori, institusjoner og politiske prioriteringer i praksis. Man lærer at renten ikke virker likt på alle, men rammer ulike grupper ulikt avhengig av gjeld og sparing. En renteheving kan kjøle ned en overopphetet boligsektor, men øker samtidig belastningen for familier med store lån. Debatten om fordelingsvirkninger følger derfor pengepolitikken tett i mediene og i Stortingets spørretimer. Slik blir makroøkonomiske beslutninger til konkrete konsekvenser i folks liv og lommebøker hver eneste måned. Internasjonalt påvirkes norsk økonomi av rentebeslutninger i USA og eurosonen gjennom kapitalstrømmer og kronekursen. En sterkere eller svakere krone påvirker importprisene og dermed inflasjonen som Norges Bank skal holde i sjakk. Valutakursens bevegelser kan forsterke eller dempe effekten av rentepolitikken på hjemmemarkedet betydelig. Derfor overvåkes internasjonale markeder daglig av analytikere i banken og i finansnæringen i Oslo. Samspillet mellom krone, oljepris og renter gjør norsk makroøkonomi til et felt i stadig bevegelse."
    ],
    "wordCount": 450,
    "glossary": [
      { "word": "makroøkonomi", "translation": "a macroeconomia" },
      { "word": "pengepolitikk", "translation": "a política monetária" },
      { "word": "styringsrenten", "translation": "a taxa de juro básica" },
      { "word": "inflasjonsmålet", "translation": "a meta de inflação" },
      { "word": "sentralbank", "translation": "o banco central" },
      { "word": "renteprognosene", "translation": "as projeções de juros" },
      { "word": "frontfagsmodellen", "translation": "o modelo do setor exposto" },
      { "word": "konjunkturredskapet", "translation": "o ciclo econômico" }
    ],
    "targetWords": ["makroøkonomi", "pengepolitikk", "styringsrenten", "inflasjon", "sentralbank", "Norges Bank"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva er inflasjonsmålet i norsk pengepolitikk?",
        "options": [
          "Null prosent over tid",
          "To prosent over tid",
          "Fem prosent per år alltid",
          "Akkurat lik lønnsveksten i industrien"
        ],
        "correctIndex": 1,
        "explanation": "Inflasjonsmålet på to prosent er et anker for forventningene til husholdninger og bedrifter i økonomien over tid."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor er tillit til inflasjonsmålet avgjørende?",
        "options": [
          "Fordi banken da slipper å sette renten",
          "For at lønnsdannelsen ikke skal skyte fart i en selvforsterkende spiral",
          "Fordi husholdningene sparer mer ved lav tillit",
          "Fordi kronen styrker seg automatisk ved mistillit"
        ],
        "correctIndex": 1,
        "explanation": "Tillit til at målet nås er avgjørende for at lønnsdannelsen ikke skyter fart i en selvforsterkende prisspiral."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «frontfagsmodellen» i lønnsdannelsen?",
        "options": [
          "At staten fastsetter alle lønninger",
          "At konkurranseutsatt industri setter normen for lønnsveksten",
          "At fagforeningene nektes å forhandle lønn",
          "At frontfaget alltid får høyeste lønnsøkning"
        ],
        "correctIndex": 1,
        "explanation": "Frontfagsmodellen har sikret at konkurranseutsatt industri setter normen for lønnsveksten i Norge gjennom flere tiår."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare makroøkonomi og pengepolitikk gjennom styringsrenten og inflasjonsmålet",
          "Å oppfordre leseren til å ta opp store boliglån",
          "Å kritisere Norges Bank for å sette renten for høyt",
          "Å beskrive hvordan kronekursen fastsettes av Stortinget"
        ],
        "correctIndex": 0,
        "explanation": "Teksten knytter styringsrente, inflasjonsmål og frontfag sammen til hvordan pengepolitikken virker i husholdningers hverdag."
      }
    ]
  },
  "nb-c1-9": {
    "title": "Karbonfangst, hydrogen og industriell avkarbonisering",
    "titlePt": "Karbonfangst, hydrogen og industriell avkarbonisering",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Industriell avkarbonisering handler om å kutte utslippene fra tungindustri som stål, sement og kjemikalier nasjonalt. Disse sektorene er vanskelige å elektrifisere direkte, fordi prosessene krever svært høye temperaturer i produksjonen. Karbonfangst og lagring ses derfor som en nødvendig teknologi for å nå klimamålene innen 2030 og 2050. Norge har geologiske formasjoner under havbunnen som egner seg godt til sikker lagring av karbondioksid over tid. Langskip-prosjektet er statens satsing for å demonstrere fangst og lagring i full skala i landet.",
      "Ammoniakk og hydrogen fremstår som energibærere for sektorer der batterier ikke strekker til for lagring. Grønt hydrogen produseres ved elektrolyse av vann med strøm fra fornybare kilder som vann- og vindkraft. Blått hydrogen fremstilles fra naturgass med karbonfangst, noe som reiser spørsmål om utslipp i hele verdikjeden. Ingrid understreker at energieffektiviteten i hydrogenkjeden er lavere enn direkte elektrifisering i mange tilfeller. Henrik svarer at hydrogen likevel kan være eneste løsning for skipsfart og tungtransport over lange avstander.",
      "Karbonfangst ved sementfabrikker i Brevik og Norcem viser hvordan prosessen kan integreres i eksisterende industri. Fanget karbondioksid transporteres med skip til lagringsfelt på norsk kontinentalsokkel i Nordsjøen. Kostnadene er høye, og prosjektene er avhengige av statlig støtte for å være lønnsomme for bedriftene. Kritikere spør om fangst teknologien låser fast fossil industri i stedet for å fremme reelle kutt. Forsvarerne peker på at utslippene må ned nå, også i sektorer uten fullverdige alternativer ennå.",
      "På kurset diskuterte klassen EUs taksonomi og hvordan den styrer investeringer mot grønne prosjekter i Europa. Klassifiseringen avgjør hvilke aktiviteter som regnes som bærekraftige for finansinstitusjoner og selskaper nasjonalt. Sofie bemerket at hydrogen fra naturgass med fangst kan kvalifiseres som overgangsaktivitet under strenge vilkår. Læreren forklarte at taksonomien skal hindre grønnvasking og gi investorer pålitelig informasjon om prosjekter. Slik veies tekniske løsninger mot klimamål og økonomiske insentiver i praksis på markedet.",
      "For Norge som energinasjon er avkarbonisering både en utfordring og en forretningsmulighet internasjonalt. Ekspertise fra olje- og gassnæringen kan overføres til havvind, batterier og karbonlagring i nye markeder. Samtidig må omstillingen skje raskt nok til å oppfylle forpliktelsene i Parisavtalen innen fristene som er satt. Arbeidsplasser i industrien står på spill dersom Norge lykkes eller mislykkes i å posisjonere seg tidlig. Debatten handler derfor om mer enn teknologi, nemlig om fremtidens næringsgrunnlag langs kysten. Forskere minner om at karbonfangst ikke erstatter reduksjoner ved kilden i det lange løp for klimaet. Den bør prioriteres der utslippene er vanskeligst å unngå med dagens kunnskap og teknologi på markedet. Ingrid konkluderer med at kombinasjonen av effektivisering, elektrifisering og fangst gir størst samlet effekt nasjonalt. Henrik tilføyer at hydrogen må selges til kunder som faktisk etterspør det til konkurransedyktige priser framover. Slik blir industriell avkarbonisering et kappløp mellom teknologi, politikk og markedets vilje til å betale."
    ],
    "wordCount": 453,
    "glossary": [
      { "word": "karbonfangst", "translation": "a captura de carbono" },
      { "word": "avkarbonisering", "translation": "a descarbonização" },
      { "word": "elektrolyse", "translation": "a eletrólise" },
      { "word": "taksonomi", "translation": "a taxonomia" },
      { "word": "grønnvasking", "translation": "o greenwashing" },
      { "word": "kontinentalsokkel", "translation": "a plataforma continental" },
      { "word": "energibærere", "translation": "os vetores energéticos" },
      { "word": "lagringsfelt", "translation": "os campos de armazenamento" }
    ],
    "targetWords": ["karbonfangst", "hydrogen", "avkarbonisering", "elektrifisering", "utslippene", "Parisavtalen"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvorfor er karbonfangst nødvendig for tungindustri?",
        "options": [
          "Fordi sementfabrikker selger karbondioksid til kunder",
          "Fordi sektorene er vanskelige å elektrifisere på grunn av høye temperaturer",
          "Fordi Norge forbyr all elektrisk produksjon i industrien",
          "Fordi hydrogen er forbudt i EUs taksonomi"
        ],
        "correctIndex": 1,
        "explanation": "Tungindustri er vanskelig å elektrifisere direkte fordi prosessene krever svært høye temperaturer, så karbonfangst ses som nødvendig."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor er hydrogenkjeden mindre effektiv ifølge Ingrid?",
        "options": [
          "Fordi elektrolyse av vann er forbudt i Norge",
          "Fordi effektiviteten er lavere enn direkte elektrifisering i mange tilfeller",
          "Fordi grønt hydrogen alltid er dyrere enn blått",
          "Fordi skip aldri kan bruke hydrogen som drivstoff"
        ],
        "correctIndex": 1,
        "explanation": "Ingrid understreker at energieffektiviteten i hydrogenkjeden er lavere enn direkte elektrifisering, selv om hydrogen kan løsne skipsfart."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «grønnvasking» i taksonomiens sammenheng?",
        "options": [
          "Å vaske maskiner i sementfabrikker",
          "Å gi inntrykk av bærekraft uten reelle miljøforbedringer",
          "Å plante trær langs kysten i Norge",
          "Å lagre karbondioksid under havbunnen"
        ],
        "correctIndex": 1,
        "explanation": "Taksonomien skal hindre grønnvasking, altså å gi inntrykk av bærekraft uten reelle forbedringer for investorer og kunder."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å drøfte karbonfangst, hydrogen og industriell avkarbonisering i Norge og EU",
          "Å selge ammoniakk og hydrogen til skipsfarten internasjonalt",
          "Å bevise at karbonfangst alltid er lønnsomt for bedrifter",
          "Å beskrive hvordan sement produseres med høye temperaturer"
        ],
        "correctIndex": 0,
        "explanation": "Teksten vever Langskip, hydrogentyper og EUs taksonomi sammen til spørsmålet om hvordan industrien kutter utslipp."
      }
    ]
  },
  "nb-c1-10": {
    "title": "Anvendt etikk, samfunnskontrakt og moralske dilemmaer",
    "titlePt": "Anvendt etikk, samfunnskontrakt og moralske dilemmaer",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Anvendt etikk stiller spørsmål ved hvordan prinsipper bør veie mot hverandre når verdier kolliderer i praksis. I helsevesenet oppstår dilemmaer når ressursene ikke strekker til for alle pasienter som trenger behandling. Prioriteringsdebatten handler om hvem som får hjelp først når ventelistene vokser i sykehusene nasjonalt. Etiske retningslinjer skal sikre at beslutninger tas åpent og begrunnes på en måte borgere kan akseptere. Uten slike rammer risikerer fordelingen å bli tilfeldig og oppleves som urettferdig av dem som rammes.",
      "Samfunnskontrakten er en idé om en underforstått avtale mellom borgerne og staten de lever under. Borgerne godtar lover og skatter mot at staten beskytter frihet, sikkerhet og felles goder for alle. John Locke og Jean-Jacques Rousseau formulerte tidlige versjoner av kontraktstanken i opplysningstiden med stor gjennomslagskraft. I moderne debatt brukes kontrakten til å begrunne plikten til å bidra, for eksempel gjennom skattlegging og verneplikt. Den stiller også krav til staten om rettferdighet i bytte for lydighet under lovene.",
      "På kurset diskuterte klassen et tenkt dilemma der en lege må velge mellom to pasienter til ett behandlingssted. Ingrid argumenterte for å prioritere den yngste pasienten med best prognose for et langt liv etterpå. Henrik svarte at alle liv har lik verdi og at alder ikke bør avgjøre hvem som hjelpes først i nøden. Læreren forklarte at ingen enkle regler løser slike dilemmaer tilfredsstillende for alle parter i saken. Studentene ble enige om at åpen debatt om kriteriene er minst like viktig som selve beslutningen.",
      "Moralske dilemmaer finnes også i klimapolitikken, der dagens forbruk rammer fremtidige generasjoner som ikke har stemme. Spørsmålet om hvor mye vi skylder dem som kommer etter oss, utfordrer samfunnskontraktens tidsperspektiv betydelig. Sofie bemerket at unge stemmer i klimadebatten taler nettopp på vegne av dem som ennå ikke er født. Henrik tilføyde at økonomisk vekst i dag kan underminere grunnlaget for velferd for barna våre senere. Slik viser anvendt etikk at abstrakte prinsipper får konkrete følger for folks liv.",
      "I arbeidslivet møter ledere etiske valg mellom lønnsomhet på kort sikt og anstendighet overfor ansatte og kunder. Å si opp mange ansatte for å øke aksjekursen kan være lovlig, men likevel moralsk utfordrende for mange. Bedrifters samfunnsansvar diskuteres derfor i styrerommene med krav om åpenhet om konsekvenser for lokalsamfunnene. Ingrid mener at tillit til næringslivet svekkes når kortsiktige gevinster går foran langsiktig ansvar i praksis. Henrik svarer at konkurranse presser selskaper til harde valg, men at grenser likevel må respekteres. Anvendt etikk lærer oss derfor å leve med uenighet uten å gi opp kravet om begrunnelser for beslutningene. Gode samtaler om verdier krever lytting, presisjon og vilje til å se saken fra motpartens ståsted i rommet. Læreren konkluderte med at dilemmaer sjelden forsvinner, men at måten vi håndterer dem på definerer samfunnet vårt. Studentene skrev til slutt egne refleksjoner der de anvendte begreper som kontraktstanke og prioritering på konkrete saker. Slik ble abstrakte teorier til verktøy for å tenke klart i vanskelige situasjoner i hverdagen."
    ],
    "wordCount": 483,
    "glossary": [
      { "word": "anvendt etikk", "translation": "a ética aplicada" },
      { "word": "samfunnskontrakten", "translation": "o contrato social" },
      { "word": "prioriteringsdebatten", "translation": "o debate de priorização" },
      { "word": "moralske dilemmaer", "translation": "os dilemas morais" },
      { "word": "fremtidige generasjoner", "translation": "as futuras gerações" },
      { "word": "samfunnsansvar", "translation": "a responsabilidade social" },
      { "word": "begrunnelser for beslutningene", "translation": "as justificações das decisões" },
      { "word": "prognose", "translation": "o prognóstico" }
    ],
    "targetWords": ["anvendt etikk", "samfunnskontrakten", "moralske dilemmaer", "prioritering", "ressursene", "prinsipper"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva handler prioriteringsdebatten i helsevesenet om?",
        "options": [
          "Hvem som bygger nye sykehus i landet",
          "Hvem som får hjelp først når ressursene ikke strekker til",
          "Hvor mange leger som trengs i hver kommune",
          "Hvordan pasienter klager på ventelister"
        ],
        "correctIndex": 1,
        "explanation": "Prioriteringsdebatten handler om hvem som får hjelp først når ressursene ikke strekker til for alle pasienter i sykehusene."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor ble elevene enige om at åpen debatt om kriteriene er viktig?",
        "options": [
          "Fordi ingen enkle regler løser dilemmaene tilfredsstillende for alle parter",
          "Fordi legen alltid velger den yngste pasienten automatisk",
          "Fordi pasientene ønsker hemmelige beslutningsregler i sykehus",
          "Fordi læreren krevde enighet før timen var slutt"
        ],
        "correctIndex": 1,
        "explanation": "Ingen enkle regler løser slike dilemmaer tilfredsstillende, så åpen debatt om kriteriene er minst like viktig som beslutningen."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «samfunnskontrakten» i teksten?",
        "options": [
          "En skriftlig avtale mellom to naboer",
          "En underforstått avtale om rettigheter og plikter mellom borger og stat",
          "En kontrakt for bygging av offentlige veier",
          "Et vedtak i Stortinget om skatter"
        ],
        "correctIndex": 1,
        "explanation": "Samfunnskontrakten er idéen om en underforstått avtale der borgerne godtar lover og skatter mot beskyttelse og goder."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare anvendt etikk gjennom prioritering, samfunnskontrakt og moralske dilemmaer",
          "Å avgjøre hvem som skal få behandling på sykehus",
          "Å kritisere ledere som sier opp ansatte for aksjekursen",
          "Å bevise at samfunnskontrakten er en skriftlig avtale"
        ],
        "correctIndex": 0,
        "explanation": "Teksten knytter helseprioritering og klimaspørsmål til kontraktstanken og kravet om begrunnede beslutninger i samfunnet."
      }
    ]
  },
  "nb-c1-11": {
    "title": "Henrik Ibsen, samfunnskritikk og litterær kanon",
    "titlePt": "Henrik Ibsen, samfunnskritikk og litterær kanon",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Henrik Ibsen regnes som Norges mest betydningsfulle dramatiker og en av verdens mest spilte forfattere gjennom historien. Stykker som Et dukkehjem, Gengangere og Vildanden utfordret borgerlige normer i Europa på 1800-tallet. Nora Helmers avgang fra hjemmet sjokkerte samtiden og ble stående som et symbol på kvinners krav om frihet. Ibsen skrev om livsløgner, sosialt press og moralske konflikter med en presisjon som fortsatt treffer publikum i dag. Verkene hans inngår i den litterære kanon som norske elever møter i skolen allerede tidlig i ungdomstrinnet. Gjennom oversettelser har dramaene nådd scener på alle kontinenter og påvirket teaterhistorien gjennom mer enn hundre år.",
      "Ibsens samfunnskritikk rammet ikke bare ekteskapet, men også venstreløgn, materialisme og hykleri i offentligheten dengang. Han mente at mennesket må bryte med tilvante forestillinger for å kunne leve et sant og fritt liv. Kritikere i samtiden kalte ham skandaløs, mens forsvarere så en profet for moderne tanker og frihet. Debattene rundt stykkene bidro til å endre synet på kvinners rettigheter og individets ansvar i samfunnet. Den litterære kanon bevarer slike verker fordi de stadig gir nye generasjoner stoff til ettertanke og diskusjon.",
      "På kurset leste elevene utdrag fra Et dukkehjem og diskuterte scenen der Nora forlater hjemmet for godt. Ingrid bemerket at Torvald behandler kona som en dukke, ikke som et likeverdig menneske med egne tanker. Henrik svarte at stykket fortsatt er aktuelt i debatter om likestilling og økonomisk kontroll i ekteskapet. Læreren forklarte at Ibsen sjelden gir entydige svar, men stiller spørsmål som publikum må besvare selv. Klassen ble enige om at gode dramaer overlever fordi konfliktens kjerne er allmennmenneskelig og tidløs i sin form. Etter timen ble elevene enige om å skrive egne avslutninger på stykket som øvelse i tolkning og empati.",
      "Ibsens språk preges av realistiske dialoger der makt og løgn avdekkes i små, hverdagslige replikker mellom personene. Under overflaten av høflighet skjules harme, frykt og begjær som driver handlingen ubønnhørlig fremover mot slutten. Virkemidler som bakgrunnshistorier og symboler, for eksempel dukkehjemmet selv, forsterker verkets betydning for leseren. Hedvig i Vildanden og Nora i dukkehjemmet har blitt arketypiske figurer i litteraturen om sannhet og selvbedrag. Analyser av slike figurer viser hvordan Ibsen kombinerer psykologi med samfunnskritikk på mesterlig vis.",
      "Norskundervisningen behandler Ibsen som et ankerpunkt for å forstå landets kulturhistorie og selvforståelse i dag. Elevene lærer at kanon ikke er fastlagt for alltid, men stadig forhandles om i lys av nye perspektiver. Samtidig står Ibsens posisjon urokkelig fordi verkene tåler nye iscenesettelser i stadig nye samfunn og teknologier. Ingrid konkluderte med at et dukkehjem ikke bare handler om ekteskap, men om individets rett til å tenke selv. Henrik tilføyde at det er grunnen til at stykket aldri blir foreldet på scenen eller i klasserommet. Slik lever kanon videre i nye tolkninger som stadig avdekker lag i teksten som tidligere generasjoner overså."
    ],
    "wordCount": 465,
    "glossary": [
      { "word": "samfunnskritikk", "translation": "a crítica social" },
      { "word": "litterære kanon", "translation": "o cânone literário" },
      { "word": "livsløgner", "translation": "as mentiras da vida" },
      { "word": "hykleri", "translation": "a hipocrisia" },
      { "word": "virkemidler", "translation": "os recursos expressivos" },
      { "word": "selvbedrag", "translation": "o autoengano" },
      { "word": "iscenesettelser", "translation": "as encenações" },
      { "word": "bakgrunnshistorier", "translation": "as histórias de fundo" }
    ],
    "targetWords": ["samfunnskritikk", "kanon", "Et dukkehjem", "livsløgner", "hykleri", "venstreløgn"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva sjokkerte samtiden i Et dukkehjem?",
        "options": [
          "At Nora bygde et nytt hus ved fjorden",
          "At Nora forlot hjemmet i et krav om frihet",
          "At Torvald solgte huset til fremmede folk",
          "At barna flyttet inn hos naboene sine"
        ],
        "correctIndex": 1,
        "explanation": "Nora Helmers avgang fra hjemmet sjokkerte samtiden og ble stående som et symbol på kvinners krav om frihet i ekteskapet."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor overlever Ibsens dramaer ifølge klassen?",
        "options": [
          "Fordi handlingen foregår i moderne storbyer i dag",
          "Fordi konfliktens kjerne er allmennmenneskelig og tidløs",
          "Fordi kanon tvinger elever til å lese dem",
          "Fordi scenografien alltid er spektakulær på teatrene"
        ],
        "correctIndex": 1,
        "explanation": "Klassen ble enige om at gode dramaer overlever fordi konfliktens kjerne er allmennmenneskelig og tidløs i sin form og språkdrakt."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «livsløgner» i Ibsens kritikk?",
        "options": [
          "Små hvite løgner i dagligtalen",
          "Selvbedrag og tilvante forestillinger man lever etter",
          "Skrøner fortalt rundt bålet om kvelden",
          "Falske nyheter i dagens aviser"
        ],
        "correctIndex": 1,
        "explanation": "Ibsen skrev om livsløgner, sosialt press og moralske konflikter, der mennesker må bryte med selvbedrag for å leve sant."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å analysere Ibsens samfunnskritikk og hans plass i den litterære kanon",
          "Å overbevise leseren om å slutte å lese Ibsen",
          "Å beskrive hvordan et dukkehjem bygges på scenen",
          "Å kritisere norskundervisningen for å velge gamle tekster"
        ],
        "correctIndex": 0,
        "explanation": "Teksten følger Et dukkehjem fra skandale til skolekanon og viser hvordan samfunnskritikken fortsatt gir ettertanke i dag."
      }
    ]
  },
  "nb-c1-12": {
    "title": "Avansert kontrastiv lesing: nynorsk i forvaltning og presse",
    "titlePt": "Avansert kontrastiv lesing: nynorsk i forvaltning og presse",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Kontrastiv lesing mellom bokmål og nynorsk avdekker forskjeller i ordvalg, bøyning og setningsbygning på et detaljert nivå. En avansert leser veksler ubesværet mellom målformene i forvaltningstekster, pressemeldinger og litteratur fra hele landet. Offentlige organer i nynorskdistrikter sender korrespondanse på nynorsk til borgere som forstår begge former godt. NRK produserer daglige nyhetssendinger på nynorsk som når seere i alle fylker gjennom døgnet. Denne dobbeltheten krever språklig fleksibilitet som norske elever utvikler gjennom skolegangen over mange år. Språklig fleksibilitet regnes derfor som en sentral kompetanse i norsk offentlig sektor i dag.",
      "I pressen skriver aviser som Bergens Tidende og Klassekampen med tydelige nynorske profiler i sine spalter daglig. Overskrifter på nynorsk signaliserer regional tilhørighet og redaksjonell identitet overfor leserne i vestlandsfylkene. Samtidig leser de fleste nordmenn bokmål i riksmedier uten problemer i hverdagen sin på arbeid og fritid. Henrik, som vokste opp med bokmål i Oslo, sier at nynorsk føles naturlig i Vestlandsaviser han abonnerer på. Ingrid svarer at hun foretrekker nynorsk i lokalavisen fordi språket speiler dialekten i bygda hennes. Lesere i alle landsdeler møter dermed nynorsk i aviser, kringkasting og litteratur gjennom hele uken.",
      "Forvaltningsloven gir borgerne rett til å få svar på den målformen de selv bruker i henvendelser. Staten har plikt til å bruke minst tjuefem prosent nynorsk i allmenn korrespondanse over hele landet. Søknader på nynorsk skal behandles likeverdig med bokmålssøknader i alle etater og direktorater i Norge. Læreren forklarte at disse reglene beskytter minoritetsspråket mot gradvis utvanning i offentlig sektor. Elevene diskuterte om kvoteringen styrker nynorskens stilling eller skaper kunstige tekster for leserne. Reglene tolkes imidlertid ulikt i kommunene, noe som skaper variasjon i praksis fra sted til sted i landet.",
      "Kontrastiv lesing av parallelltekster viser hvordan samme innhold kan uttrykkes med ulik grammatikk og ordtilfang. «Eg veit ikkje» og «jeg vet ikke» bærer samme betydning, men ulik kulturell klang i teksten for leseren. Avanserte oversettere veksler bevisst mellom formene avhengig av oppdragsgiver, sjanger og publikum for teksten. På kurset oversatte elevene en pressemelding fra bokmål til nynorsk med tilbakemelding fra læreren. Øvelsen lærte dem at nynorsk ikke er bokmål med noen bokstaver byttet ut i teksten. Forskjellene avdekker dessuten hvordan kultur og geografi former ordvalg og satsbygning i skriftspråket vårt.",
      "Språkdebatten om nynorsken handler i bunn og grunn om demokrati, identitet og kulturell mangfold i Norge. Forsvarere peker på at to skriftformer gir rom for ulike tradisjoner og regionale stemmer i offentligheten. Kritikere mener at dobbeltarbeid i skolen og forvaltningen er sløsing med fellesskapets ressurser i en travel tid. Ingrid konkluderer med at kontrastiv kompetanse beriker alle som arbeider med tekst profesjonelt i Norge. Henrik er enig og tilføyer at evnen til å veksle målform er et tegn på språklig modenhet på C1-nivå. Øvelsen gir selvtillit i møte med begge tradisjoner."
    ],
    "wordCount": 456,
    "glossary": [
      { "word": "kontrastiv lesing", "translation": "a leitura contrastiva" },
      { "word": "målformene", "translation": "as formas linguísticas" },
      { "word": "forvaltningsloven", "translation": "a lei administrativa" },
      { "word": "parallelltekster", "translation": "os textos paralelos" },
      { "word": "korrespondanse", "translation": "a correspondência" },
      { "word": "direktorater", "translation": "as diretorias" },
      { "word": "utvanning", "translation": "o enfraquecimento" },
      { "word": "ordtilfang", "translation": "o vocabulário" }
    ],
    "targetWords": ["kontrastiv", "nynorsk", "forvaltning", "pressemeldinger", "målformen", "parallelltekster"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvilken rett gir forvaltningsloven borgerne?",
        "options": [
          "Rett til å få svar på målformen de selv bruker",
          "Rett til å velge bosted i hele landet",
          "Rett til gratis abonnement på lokalavisen",
          "Rett til å slippe å betale skatt i Norge"
        ],
        "correctIndex": 0,
        "explanation": "Forvaltningsloven gir borgerne rett til å få svar på den målformen de selv bruker i henvendelser til etatene."
      },
      {
        "kind": "inference",
        "prompt": "Hva lærte øvelsen med pressemeldingen elevene?",
        "options": [
          "At nynorsk er bokmål med noen bokstaver byttet ut",
          "At nynorsk har egen grammatikk og uttrykksmåte",
          "At oversettelse kun handler om vokalenes uttale",
          "At læreren foretrekker bokmål i alle tekster"
        ],
        "correctIndex": 1,
        "explanation": "Øvelsen lærte dem at nynorsk ikke er bokmål med noen bokstaver byttet ut, men et eget skriftspråk med egen grammatikk. Forskjellene avdekker dessuten hvordan kultur og geografi former ordvalg og satsbygning i skriftspråket vårt.",
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «parallelltekster» i den kontrastive lesingen?",
        "options": [
          "To tekster som leses samtidig av to personer",
          "Tekster med samme innhold på hver sin målform",
          "Avsnitt som gjentas ordrett i samme artikkel",
          "Overskrifter som står ved siden av hverandre"
        ],
        "correctIndex": 1,
        "explanation": "Kontrastiv lesing av parallelltekster viser samme innhold uttrykt med ulik grammatikk og ordtilfang på de to målformene."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare avansert kontrastiv lesing mellom bokmål og nynorsk i forvaltning og presse",
          "Å bevise at nynorsk bør avskaffes i offentlig forvaltning",
          "Å annonsere nye sendinger på NRK for publikum",
          "Å beskrive hvordan en pressemelding skrives trinnvis"
        ],
        "correctIndex": 0,
        "explanation": "Teksten følger målformenes plass i lover, aviser og oversettelsesøvelser og viser hva kontrastiv kompetanse innebærer."
      }
    ]
  },
  "nb-c1-13": {
    "title": "Bioetikk, bioteknologi og prioriteringer i helsevesenet",
    "titlePt": "Bioetikk, bioteknologi og prioriteringer i helsevesenet",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Bioetikk er et tverrfaglig felt som vurderer moralske spørsmål knyttet til bioteknologiens raske utvikling i samfunnet. Genterapi, fosterdiagnostikk og kunstig befruktning reiser spørsmål om livets begynnelse og menneskets verdi og integritet. I Norge regulerer bioteknologiloven hvilke metoder som er tillatt i behandling og forskning på humane celler. Loven bygger på prinsipper om respekt for menneskeverdet og vern mot diskriminering på genetisk grunnlag. Debattene i Bioteknologirådet speiler grunnleggende uenigheter om hva som bør være tillatt i framtiden. Rådet behandler søknader om forskning på befruktede egg og delibererer om grensene for hva som er akseptabelt.",
      "Prioriteringer i helsevesenet innebærer vanskelige valg når kostbare behandlinger ikke kan tilbys alle umiddelbart. Nye genterapier mot sjeldne sykdommer kan koste millioner per pasient og strekke budsjettene i sykehusene. Kriterier som alvorlighet, nytte og kostnadseffektivitet skal veie tungt i beslutningene om innføring av nye metoder. Ingrid mener at åpenhet om kriteriene er avgjørende for tilliten til prioriteringene blant innbyggerne. Henrik svarer at sjeldne sykdommer lett taper i debatter der store pasientgrupper har sterkere stemme i offentligheten. Samtidig krever prioriteringer at ressurser til forebygging veies mot dyre behandlinger for få pasienter.",
      "På kurset diskuterte klassen fosterdiagnostikk og retten til å vite om alvorlige sykdommer før fødselen finner sted. Læreren forklarte at hensynet til kvinnens autonomi må veies mot hensynet til fosterets liv og integritet. Sofie bemerket at kunnskap kan oppleves som både befriende og belastende for vordende foreldre i en sårbar situasjon. Etiske komiteer ved sykehusene bistår klinikere i konkrete dilemmaer der reglene ikke gir entydige svar. Slike komiteer sikrer at beslutninger drøftes i et tverrfaglig fellesskap med ulik kompetanse. Komiteene møtes jevnlig for å drøfte enkeltsaker der loven gir rom for skjønn og tolkning.",
      "Bioteknologiske gjennombrudd som CRISPR-teknologien åpner muligheter for å redigere gener med stor presisjon i laboratorier. Samtidig frykter forskere at teknologien kan misbrukes til å designe ønskede egenskaper hos framtidige barn. Internasjonale retningslinjer forsøker å hindre arvelige endringer i menneskelige kjønnsceller av sikkerhetshensyn. Bekymringene handler både om sikkerhet og om hva det vil si å være menneske i en teknologisk tidsalder. Debatten krever derfor deltakelse fra borgere utenfor forskernes rekker i beslutningsprosessene nasjonalt. Uten bred deltakelse risikerer debatten å bli en lukket samtale mellom eksperter og politikere på toppen.",
      "For beslutningstakere i helsepolitikken er bioetikk et verktøy for å forene innovasjon med menneskeverdet i praksis. Nye metoder må vurderes både medisinsk og etisk før de tas i bruk i klinisk behandling av pasienter. Tillit til forskning avhenger av at publikum opplever prosessene som åpne og begrunnede i offentligheten. Ingrid konkluderer med at prioriteringer aldri blir rent tekniske spørsmål, men alltid normative valg for samfunnet. Henrik tilføyde at nettopp derfor hører bioetikk hjemme i den demokratiske samtalen om helse i Norge. Etikkens rolle er å holde disse samtalene åpne, begrunnede og forankret i fellesskapets grunnverdier over tid."
    ],
    "wordCount": 462,
    "glossary": [
      { "word": "bioetikk", "translation": "a bioética" },
      { "word": "bioteknologiloven", "translation": "a lei de biotecnologia" },
      { "word": "fosterdiagnostikk", "translation": "o diagnóstico prenatal" },
      { "word": "genterapi", "translation": "a terapia gênica" },
      { "word": "prioriteringer", "translation": "as priorizações" },
      { "word": "kostnadseffektivitet", "translation": "a custo-efetividade" },
      { "word": "menneskeverdet", "translation": "a dignidade humana" },
      { "word": "kjønnsceller", "translation": "as células germinativas" }
    ],
    "targetWords": ["bioetikk", "bioteknologi", "prioriteringer", "genterapi", "fosterdiagnostikk", "menneskeverdet"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvilke kriterier skal veie tungt i prioriteringer av nye behandlinger?",
        "options": [
          "Pasientens alder og bosted alene",
          "Alvorlighet, nytte og kostnadseffektivitet",
          "Legens personlige interesser i feltet",
          "Sykehusets beliggenhet i landet"
        ],
        "correctIndex": 1,
        "explanation": "Kriterier som alvorlighet, nytte og kostnadseffektivitet skal veie tungt i beslutningene om innføring av nye behandlingsmetoder i helsevesenet."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor er åpenhet om kriteriene avgjørende ifølge Ingrid?",
        "options": [
          "Fordi media krever innsyn i alle budsjetter",
          "For tilliten til prioriteringene blant innbyggerne",
          "Fordi sjeldne sykdommer ellers alltid prioriteres først",
          "Fordi Bioteknologirådet pålegger åpenhet i loven"
        ],
        "correctIndex": 1,
        "explanation": "Ingrid mener at åpenhet om kriteriene er avgjørende for tilliten til prioriteringene blant innbyggerne i helsevesenet nasjonalt."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «fosterdiagnostikk» i debatten på kurset?",
        "options": [
          "Behandling av sykdommer hos nyfødte barn",
          "Undersøkelser før fødselen for å avdekke sykdommer",
          "Kirurgi utført på fosteret i mors liv",
          "Registrering av fødsler i folkeregisteret"
        ],
        "correctIndex": 1,
        "explanation": "Fosterdiagnostikk er undersøkelser før fødselen for å avdekke alvorlige sykdommer, med hensyn til kvinnens autonomi og fosterets liv."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare bioetikk og prioriteringer i møtet med ny bioteknologi",
          "Å bevise at CRISPR bør tillates på mennesker umiddelbart",
          "Å kritisere genterapi for å være for kostbar",
          "Å beskrive hvordan en etisk komité arbeider daglig"
        ],
        "correctIndex": 0,
        "explanation": "Teksten knytter bioteknologiloven og fosterdiagnostikk til prioriteringskriterier og spørsmålet om menneskeverd i helsevesenet."
      }
    ]
  },
  "nb-c1-14": {
    "title": "Miljørett, Grunnloven § 112 og aktsomhetsvurderinger",
    "titlePt": "Miljørett, Grunnloven § 112 og aktsomhetsvurderinger",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Grunnlovens paragraf 112 slår fast at enhver har rett til et miljø som sikrer helsen og til en natur som vernes. Bestemmelsen forplikter statlige myndigheter til å iverksette tiltak som gjennomfører rettighetene i praksis over tid. Paragrafen ble styrket i 2014 for å gi naturmangfold og framtidige generasjoner tydeligere vern i grunnloven. Miljøretten omfatter lover om forurensning, naturforvaltning og klima som regulerer forholdet mellom menneske og natur. Sammen utgjør de et rettslig rammeverk som skal balansere utvikling mot vern av livsgrunnlaget vårt. Paragrafens virkekraft vurderes løpende av jurister som følger med på rettspraksis i miljøsaker nasjonalt.",
      "Aktsomhetsvurderinger er et sentralt verktøy i miljøretten for å forebygge skade før den oppstår i naturen. Føre-var-prinsippet innebærer at mangel på vitenskapelig sikkerhet ikke skal utsette tiltak mot alvorlig miljøskade. Utbyggere og kommuner må vurdere risikoen for naturmangfoldet tidlig i planprosesser som berører sårbare områder. Henrik, som arbeider i en kommune, forteller at konsekvensutredninger ofte avdekker konflikter med verneinteresser. Ingrid svarer at grundige vurderinger forebygger dyre rettssaker og irreversible inngrep i verdifull natur. Tidlig involvering av grunneiere og organisasjoner gir dessuten bedre forankring for vedtak som senere må forsvares.",
      "Klimasøksmålet mot staten, der unge klimaaktivister utfordret oljeutvinning i Barentshavet, prøvde paragraf 112 for domstolene. Høyesterett slo fast at bestemmelsen gir borgerne en rettighet, men med tilbakeholdenhet i domstolens prøving. Saken viste spenningen mellom folkevalgte organers handlefrihet og retten til et sunt miljø for kommende generasjoner. Læreren forklarte at domstolene sjelden overprøver politiske avveininger, men kan sette grenser ved åpenbare brudd. Debatten etter dommen handlet om hvem som bør ha siste ordet i klimaspørsmål i Norge. Domstolens rolle i slike saker debatteres i jussmiljøene med hensyn til demokrati og rettssikkerhet.",
      "I praksis opererer miljøretten gjennom et nett av lover som forurensningsloven, naturmangfoldloven og plan- og bygningsloven. Tillatelser til inngrep i natur må begrunnes og kan påklages av organisasjoner med miljøvern som formål. Europeiske regler om habitatvern og vannforvaltning påvirker norsk saksbehandling gjennom EØS-avtalen i økende grad. Sofie bemerket at lokalsamfunn ofte opplever at sentrale miljøhensyn overstyrer lokale ønsker om utvikling. Henrik svarte at grundige høringer er måten å bygge legitimitet for vanskelige avveininger på i demokratiet. Klageretten til miljøorganisasjoner sikrer at sårbare interesser får gehør selv når de mangler politisk makt.",
      "Framtidens miljørett vil preges av klimaendringenes konsekvenser for kyst, fjell og landbruk i Norge. Jurister må utvikle rettsregler som ivaretar både tilpasning og utslippskutt i et skiftende klima nasjonalt. Aktsomhetsvurderinger blir stadig viktigere når usikkerheten øker om flom, ras og tørkeperioder framover. Ingrid konkluderer med at paragraf 112 minner oss om at naturen ikke er eiendom uten grenser i loven. Henrik tilføyde at miljørettens styrke ligger i å oversette verdier til håndhevbare plikter for myndigheter og næringsliv. Samarbeid mellom stat, kommune og næringsliv er derfor avgjørende for at miljøretten skal fungere i praksis."
    ],
    "wordCount": 459,
    "glossary": [
      { "word": "miljøretten", "translation": "o direito ambiental" },
      { "word": "aktsomhetsvurderinger", "translation": "as avaliações de precaução" },
      { "word": "føre-var-prinsippet", "translation": "o princípio da precaução" },
      { "word": "naturmangfoldet", "translation": "a biodiversidade" },
      { "word": "konsekvensutredninger", "translation": "os estudos de impacto" },
      { "word": "klimasøksmålet", "translation": "a ação climática" },
      { "word": "tilbakeholdenhet", "translation": "a moderação" },
      { "word": "habitatvern", "translation": "a proteção de habitats" }
    ],
    "targetWords": ["miljørett", "paragraf 112", "aktsomhetsvurderinger", "føre-var-prinsippet", "naturmangfold", "klimasøksmålet"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva slår Grunnlovens paragraf 112 fast?",
        "options": [
          "At staten kan ekspropriere all natur i landet",
          "At enhver har rett til et miljø som sikrer helsen og vern av naturen",
          "At oljeutvinning i Barentshavet er forbudt for alltid",
          "At kommunene alene bestemmer all miljøpolitikk"
        ],
        "correctIndex": 1,
        "explanation": "Paragraf 112 slår fast at enhver har rett til et miljø som sikrer helsen og til en natur som vernes for framtiden."
      },
      {
        "kind": "inference",
        "prompt": "Hva viste klimasøksmålet om domstolenes rolle?",
        "options": [
          "At Høyesterett alltid overprøver politiske beslutninger",
          "At domstolen gir rettigheten vern, men viser tilbakeholdenhet i prøvingen",
          "At unge aktivister vant fullt fram i retten",
          "At paragraf 112 ble fjernet fra Grunnloven"
        ],
        "correctIndex": 1,
        "explanation": "Høyesterett slo fast at bestemmelsen gir borgerne en rettighet, men med tilbakeholdenhet i domstolens prøving av politiske avveininger."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «føre-var-prinsippet» i aktsomhetsvurderinger?",
        "options": [
          "At man kan handle fritt uten vitenskapelig grunnlag",
          "At mangel på sikkerhet ikke skal utsette tiltak mot alvorlig miljøskade",
          "At utbyggere alltid vinner i plansaker om natur",
          "At konsekvensutredninger kan droppes ved tidspress"
        ],
        "correctIndex": 1,
        "explanation": "Føre-var-prinsippet innebærer at mangel på vitenskapelig sikkerhet ikke skal utsette tiltak mot alvorlig miljøskade i naturen."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare miljøretten gjennom paragraf 112, føre-var og klimasøksmålet",
          "Å overbevise leseren om å slutte all oljeutvinning umiddelbart",
          "Å beskrive hvordan en konsekvensutredning skrives trinn for trinn",
          "Å kritisere Høyesterett for tilbakeholdenhet i klimasaker"
        ],
        "correctIndex": 0,
        "explanation": "Teksten knytter grunnlovsretten til aktsomhetsvurderinger og domstolenes grenser i klima- og naturforvaltningen."
      }
    ]
  },
  "nb-c1-15": {
    "title": "Tillitssamfunnet, sosial mobilitet og utenforskap",
    "titlePt": "Tillitssamfunnet, sosial mobilitet og utenforskap",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Norge omtales ofte som et tillitssamfunn der borgere stoler på hverandre og på offentlige institusjoner i hverdagen. Høy tillit gjør det mulig å ha lave barrierer, for eksempel åpne barnehager og ubetjente butikker på bygda. Forskere knytter tilliten til likhet, velferd og lav korrupsjon i det norske samfunnet gjennom tiår. Når folk opplever systemet som rettferdig, øker viljen til å betale skatt og følge felles regler. Tillit er derfor en samfunnsressurs som må vedlikeholdes aktivt av politikere og borgere sammen. Når tilliten svekkes, må fellesskapet betale med mer byråkrati og kontroll for å oppnå samme trygghet.",
      "Sosial mobilitet handler om muligheten til å bevege seg mellom sosiale lag ut fra egen innsats og evner. Utdanningssystemet er det viktigste verktøyet for mobilitet, fordi det gir alle barn en reell sjanse til videre studier. Likevel viser forskning at foreldres utdanning fortsatt påvirker barns valg og prestasjoner i skolen betydelig. Ingrid mener at kulturell kapital hjemmefra kan gi forsprang som skolen må arbeide bevisst for å utjevne. Henrik svarer at gratis utdanning og lån fra Lånekassen gjør veien åpen for mange flere i dag. Likevel krever mobilitet at skolen kompenserer for forskjeller i hjemmenes ressurser og kulturelle støtte.",
      "Utenforskap oppstår når enkeltmennesker eller grupper faller utenfor arbeidsliv, utdanning og sosiale fellesskap over tid. Langvarig arbeidsledighet, rusproblemer og psykiske lidelser kan isolere folk fra samfunnets viktigste arenaer for deltakelse. Tiltak som arbeidsrettet rehabilitering og oppfølgingsteam forsøker å inkludere utsatte grupper i arbeidslivet igjen. Læreren understreket at utenforskap truer tilliten dersom store grupper opplever at systemet svikter dem. Derfor må velferdsstaten kombineres med aktive broer inn i fellesskapet for alle innbyggere. Arbeid og utdanning er de sterkeste broene inn i fellesskapet for mennesker som står i fare for utenforskap.",
      "På kurset diskuterte klassen hvordan tillit påvirkes av medienes fokus på skandaler og negative hendelser i samfunnet. Sofie bemerket at nyhetsbildet kan skape inntrykk av at samfunnet er farligere og mer splittet enn det er. Henrik svarte at personlige møter på tvers av grupper bygger tillit mer effektivt enn medieoverskrifter alene. Begge ble enige om at lokalsamfunn med sterke frivillige lag opplever høyere tillit blant innbyggerne sine. Dugnad og foreningsliv fungerer dermed som sosiale lim i et ellers individualisert samfunn. Slike møteplasser må pleies bevisst i en tid der mye av samhandlingen flyttes til digitale flater.",
      "Framtidens tillitssamfunn utfordres av økende ulikhet, polarisering og nye former for digital spredning av mistillit. Unge voksnes møte med boligmarkedet og usikre jobber tester troen på at innsats lønner seg i Norge. Myndighetene må derfor investere i utdanning, arbeidsplasser og boliger som gir reell mobilitet for alle unge. Ingrid konkluderer med at tillit ikke er en arv, men et resultat av rettferdige institusjoner over tid. Henrik tilføyde at hver enkelt av oss bidrar til tilliten gjennom ærlighet og deltakelse i fellesskapet. Ingen enkelt institusjon kan alene bære tilliten; den bygges i summen av små, pålitelige handlinger hver dag."
    ],
    "wordCount": 478,
    "glossary": [
      { "word": "tillitssamfunn", "translation": "a sociedade de confiança" },
      { "word": "sosial mobilitet", "translation": "a mobilidade social" },
      { "word": "utenforskap", "translation": "a exclusão social" },
      { "word": "kulturell kapital", "translation": "o capital cultural" },
      { "word": "arbeidsrettet rehabilitering", "translation": "a reabilitação profissional" },
      { "word": "polarisering", "translation": "a polarização" },
      { "word": "velferdsstaten", "translation": "o Estado de bem-estar" },
      { "word": "fellesskapet", "translation": "a comunidade" }
    ],
    "targetWords": ["tillitssamfunn", "sosial mobilitet", "utenforskap", "tillit", "utdanningssystemet", "dugnad"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva gjør høy tillit mulig i Norge ifølge teksten?",
        "options": [
          "Avskaffelse av alle offentlige skatter",
          "Lave barrierer som åpne barnehager og ubetjente butikker",
          "Forbud mot negative nyheter i mediene",
          "Tvungen dugnad for alle innbyggere hver uke"
        ],
        "correctIndex": 1,
        "explanation": "Høy tillit gjør det mulig å ha lave barrierer, for eksempel åpne barnehager og ubetjente butikker på bygda i Norge."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor truer utenforskap tilliten i samfunnet?",
        "options": [
          "Fordi store grupper opplever at systemet svikter dem",
          "Fordi arbeidslivet krever for mye av alle innbyggere",
          "Fordi mediene sjelden dekker negative hendelser",
          "Fordi frivillige lag forvitrer i lokalsamfunnene"
        ],
        "correctIndex": 1,
        "explanation": "Utenforskap truer tilliten dersom store grupper opplever at systemet svikter dem, og de faller utenfor fellesskapet over tid."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «sosial mobilitet» i teksten?",
        "options": [
          "Flytting mellom kommuner for å finne arbeid",
          "Muligheten til å bevege seg mellom sosiale lag ut fra innsats",
          "Bruk av kollektivtransport i byer i Norge",
          "Deltakelse i frivillige lag i lokalsamfunnet"
        ],
        "correctIndex": 1,
        "explanation": "Sosial mobilitet handler om muligheten til å bevege seg mellom sosiale lag ut fra egen innsats og evner, særlig gjennom utdanning."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å drøfte tillit, sosial mobilitet og utenforskap i det norske samfunnet",
          "Å bevise at Norge er verdens beste land å bo i",
          "Å kritisere mediene for alle negative nyheter de sender",
          "Å beskrive hvordan en ubetjent butikk på bygda fungerer"
        ],
        "correctIndex": 0,
        "explanation": "Teksten knytter lav korrupsjon og velferd til mobilitet gjennom utdanning og kampen mot utenforskap i fellesskapet."
      }
    ]
  },
  "nb-c1-16": {
    "title": "Historiebevissthet: okkupasjon, motstand og gjenreisning",
    "titlePt": "Historiebevissthet: okkupasjon, motstand og gjenreisning",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Historiebevissthet handler om hvordan fortiden preger vår forståelse av nåtiden og våre valg for framtiden. Andre verdenskrig setter dype spor i norsk kollektiv hukommelse gjennom okkupasjon, motstand og gjenreisning etter krigen. Den tyske okkupasjonen fra 1940 til 1945 innebar sensur, arrestasjoner og deportasjoner som rammet mange familier hardt. Motstandsbevegelsen og Milorg organiserte motstand i hemmelighet med fare for eget liv og familiens sikkerhet. Disse erfaringene former norske verdier om frihet og demokrati den dag i dag i samfunnet. Minnet om okkupasjonen inngår i læreplanene som et demokrativern for kommende generasjoner i Norge.",
      "Gjenreisningen av byer som Hammerfest og Narvik etter krigen vitner om vilje til å bygge landet opp igjen fra grunnen. Amerikansk Marshallhjelp og norsk dugnadsånd bidro til at industri og boliger reiste seg raskt etter ødeleggelsene. Krigsgenerasjonen bar erfaringene videre inn i velferdsstatens oppbygging gjennom arbeid og politisk deltakelse. Ingrid, hvis bestefar var fisker i Lofoten under krigen, forteller historier om rasjonering og samhold i bygda. Henrik svarer at slike familiefortellinger gjør historien konkret for unge mennesker i dag.",
      "I skolen undervises elevene om okkupasjonen for å forstå hvorfor ytringsfrihet og rettsstat må forsvares aktivt. 17. mai-feiringen forbindes med minnet om frigjøringen i 1945 og gjenforeningen med kongefamilien i eksil. Læreren forklarte at historiebevissthet også gjelder kolonialisme overfor samer og fornorskingspolitikkens konsekvenser i nord. Sofie bemerket at nasjonale fortellinger lett forenkler virkeligheten med helter og skurker i svart-hvitt. Derfor krever god historieundervisning kilder, motstemmer og nyansering av forklaringene som gis i lærebøkene. Kritisk historiebevissthet lærer elevene å spørre hvem som fikk fortelle historien, og hvem som ble utelatt.",
      "Minneskultur i Norge preges av frigjøringsdagen 8. mai, med taler som knytter motstandens verdier til dagens demokrati. Samtidig pågår debatter om hvordan okkupasjonshistorien skal formidles i en tid der øyenvitnene dør ut. Museer og skoleklasser arbeider med muntlige kilder og foto for å bevare stemmene fra krigsgenerasjonen levende lengst mulig. Henrik mener at digitale arkiver kan gjøre historien tilgjengelig for unge langt utover klasserommene i landet. Ingrid tilføyer at levende fortellinger skaper empati på en måte statistikk sjelden klarer alene. Slike fortellinger binder generasjoner sammen og gir unge et språk for å forstå verdier som frihet og solidaritet.",
      "Historiebevissthet er til syvende og sist et verktøy for å forstå hvem vi er og hvor grensene går for akseptabel maktutøvelse. Erfaringene fra okkupasjonen minner oss om at demokratiet ikke er selvsagt, men må forsvares av hver generasjon på nytt. Studentene konkluderer med at gjenreisningen viser hva samhold og arbeid kan utrette etter katastrofer. Slik blir fortiden ikke et museum, men en ressurs for å møte dagens kriser med lærdom og mot. Derfor hører krigshistorien hjemme i pensum, ikke bare på minnedager i kalenderen hvert år i mai. Derfor er historien ikke fortid alene, men en aktiv del av hvordan Norge forstår seg selv i dag."
    ],
    "wordCount": 464,
    "glossary": [
      { "word": "historiebevissthet", "translation": "a consciência histórica" },
      { "word": "okkupasjonen", "translation": "a ocupação" },
      { "word": "motstandsbevegelsen", "translation": "o movimento de resistência" },
      { "word": "gjenreisningen", "translation": "a reconstrução" },
      { "word": "kollektiv hukommelse", "translation": "a memória coletiva" },
      { "word": "ødeleggelsene", "translation": "as destruições" },
      { "word": "frigjøringsdagen", "translation": "o dia da libertação" },
      { "word": "øyenvitnene", "translation": "as testemunhas oculares" }
    ],
    "targetWords": ["historiebevissthet", "okkupasjon", "motstandsbevegelsen", "gjenreisningen", "frihet", "demokrati"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva innebar den tyske okkupasjonen av Norge?",
        "options": [
          "Fri presse og frie valg i hele perioden",
          "Sensur, arrestasjoner og deportasjoner som rammet familier",
          "Øyeblikkelig okkupasjonsslutt etter invasjonen i 1940",
          "Forbud mot all motstand i landet"
        ],
        "correctIndex": 1,
        "explanation": "Den tyske okkupasjonen fra 1940 til 1945 innebar sensur, arrestasjoner og deportasjoner som rammet mange familier hardt i Norge."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor arbeider museer med muntlige kilder fra krigsgenerasjonen?",
        "options": [
          "Fordi skriftlige kilder er forbudt i undervisning",
          "For å bevare stemmene før øyenvitnene dør ut",
          "Fordi fotoene fra krigen er ødelagte i arkivene",
          "Fordi elevene misliker lærebøker om historien"
        ],
        "correctIndex": 1,
        "explanation": "Museer og skoleklasser arbeider med muntlige kilder for å bevare stemmene fra krigsgenerasjonen levende så lenge som mulig."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «gjenreisningen» etter krigen?",
        "options": [
          "Byggingen av en ny regjeringsbygning i Oslo",
          "Oppbyggingen av ødelagte byer, industri og boliger",
          "Etterforskningen av krigsforbrytelser i Nord-Norge",
          "Innføringen av nytt alfabet i skolene"
        ],
        "correctIndex": 1,
        "explanation": "Gjenreisningen av byer som Hammerfest og Narvik vitner om viljen til å bygge landet opp igjen fra grunnen etter ødeleggelsene."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å vise hvordan okkupasjon, motstand og gjenreisning former norsk historiebevissthet",
          "Å bevise at krigen var nødvendig for velferdsstaten",
          "Å beskrive Hammerfests arkitektur etter gjenoppbyggingen",
          "Å kritisere 17. mai-feiringen for å være overdreven"
        ],
        "correctIndex": 0,
        "explanation": "Teksten knytter kollektiv hukommelse fra okkupasjonen til dagens forsvar av frihet og minnekultur i skolen."
      }
    ]
  },
  "nb-c1-17": {
    "title": "Fredsmekling, folkerett og diplomatisk språk",
    "titlePt": "Fredsmekling, folkerett og diplomatisk språk",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Fredsmekling er en sentral del av norsk utenrikspolitikk, der landet opptrer som nøytral tilrettelegger i konflikter. Folkeretten danner rammen for meklingsarbeidet, med prinsipper om staters suverenitet og forbud mot vold mellom nasjoner. Diplomatiske utsendinger fra Oslo har bidratt i prosesser i Midtøsten, Colombia og flere afrikanske land gjennom tiår. Tillit til Norges rolle som ærlig megler bygges over tid gjennom diskresjon og resultater i vanskelige forhandlinger. Partene vet at norske meglere ikke har egne territoriale interesser å forfølge i konfliktene de håndterer. Diskresjon og tillit er etiske forutsetninger som norske meglere verner nøye i alle prosesser de deltar i.",
      "Diplomatisk språk preges av nøye avveide formuleringer som åpner dører uten å lukke noen i fellen. En setning som «partene uttrykker bekymring» kan i realiteten signalisere dyp uenighet mellom motpartene i rommet. Erfarne diplomater leser mellom linjene i uttalelser og hører hva som bevisst utelates av hensyn til prosessen. Ingrid, som studerer internasjonal politikk, analyserer pressemeldinger for å avdekke slike nyanser i språket. Henrik bemerker at denne presisjonen krever språklig kompetanse på høyeste nivå i norsk og engelsk. Presisjonen avgjør ofte om partene tør å bevege seg videre i forhandlingene.",
      "Folkerettens forbud mot aggresjon er nedfelt i FN-pakten og regnes som en grunnstein i det internasjonale systemet. Når stater bryter forbudet, stilles spørsmålet om ansvar og reaksjoner fra det internasjonale samfunnet. Norge argumenterer konsekvent for at tvister skal løses gjennom forhandlinger og domstolene, ikke gjennom våpenmakt. Sikkerhetsrådet kan vedta sanksjoner, men stormaktsvetoene begrenser ofte rådets handlekraft i akutte kriser. Norge støtter derfor FN-systemet aktivt, selv når vetoene lammer handlingen i de verste krisene. Derfor får uformell mekling av land som Norge stor betydning i konflikter der systemet svinger.",
      "På kurset diskuterte klassen Oslo-avtalen og lærdommene fra meklingen mellom Israel og PLO i nittitallet. Prosessen viste at hemmelige kanaler kan åpne spor for fred som offentlig retorikk hadde stengt for lenge. Samtidig minner resultatet om at fredsavtaler krever implementering og tillit over mange år etter undertegnelsen. Sofie bemerket at meklingens diskresjon er en forutsetning som til tider er vanskelig å forene med åpenhet. Læreren svarte at balansen mellom åpenhet og diskresjon er kjernen i diplomatisk håndverk i praksis. Denne balansen læres best gjennom erfaring fra feltet og tett samarbeid med partene over tid.",
      "For unge diplomater er fredsarbeid både et kall og et håndverk som læres gjennom erfaring i feltet. Språkkompetanse, kulturforståelse og tålmodighet veier like tungt som juridisk kunnskap i relasjonen til partene. Ingrid konkluderer med at diplomatisk språk er et redskap for å bevare samtalen selv når uenigheten er dyp. Henrik tilføyde at folkeretten gir meklingen et normativt kompass å navigere etter i stormfulle farvann. Slik bidrar Norge, til tross for sin størrelse, til å holde liv i håpet om fredelige løsninger internasjonalt. Ulike land bidrar ulikt til fredsarbeidet, men Norges stemme veier tungt takket være troverdighet og utholdenhet."
    ],
    "wordCount": 469,
    "glossary": [
      { "word": "fredsmekling", "translation": "a mediação de paz" },
      { "word": "folkeretten", "translation": "o direito internacional" },
      { "word": "diplomatisk språk", "translation": "a linguagem diplomática" },
      { "word": "suverenitet", "translation": "a soberania" },
      { "word": "Sikkerhetsrådet", "translation": "o Conselho de Segurança" },
      { "word": "meklingsarbeidet", "translation": "o trabalho de mediação" },
      { "word": "stormaktsvetoene", "translation": "os vetos das grandes potências" },
      { "word": "implementering", "translation": "a implementação" }
    ],
    "targetWords": ["fredsmekling", "folkeretten", "diplomatisk", "meglere", "FN-pakten", "forhandlinger"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hvorfor stoler partene på Norge som megler?",
        "options": [
          "Fordi Norge har territorielle interesser i konfliktene",
          "Fordi Norge er nøytral og uten egne territoriale interesser",
          "Fordi norske diplomater alltid støtter den ene parten",
          "Fordi meklingen foregår åpent i pressen hele tiden"
        ],
        "correctIndex": 1,
        "explanation": "Partene vet at norske meglere ikke har egne territoriale interesser å forfølge i konfliktene de håndterer internasjonalt."
      },
      {
        "kind": "inference",
        "prompt": "Hva signaliserer «partene uttrykker bekymring» i diplomatisk språk?",
        "options": [
          "Enighet om alle spørsmålene i forhandlingene",
          "Dyp uenighet som bevisst nedtones i formuleringen",
          "Avslutning på meklingsprosessen med en gang",
          "At partene ønsker nye våpenhviler umiddelbart"
        ],
        "correctIndex": 1,
        "explanation": "En setning som «partene uttrykker bekymring» kan signalisere dyp uenighet mellom motpartene i rommet under forhandlingene."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «implementering» om fredsavtaler?",
        "options": [
          "Undertegnelsen av avtalen på papiret",
          "Gjennomføringen av avtalens bestemmelser i praksis over tid",
          "Pressemeldingen som kunngjør avtalen offentlig",
          "Møtet der partene håndhilser for kameraene"
        ],
        "correctIndex": 1,
        "explanation": "Fredsavtaler krever implementering over mange år etter undertegnelsen, altså gjennomføringen av bestemmelsene i praksis av partene."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare fredsmekling, folkerett og diplomatisk språk i norsk utenrikspolitikk",
          "Å kritisere FN for å være handlingslammet i kriser",
          "Å bevise at hemmelige forhandlinger er alltid best",
          "Å beskrive Oslo-avtalens undertegnelse i detalj"
        ],
        "correctIndex": 0,
        "explanation": "Teksten knytter nøytral mekling til folkerettens regler og diplomatisk presisjonsspråk i internasjonale fredsprosesser."
      }
    ]
  },
  "nb-c1-18": {
    "title": "Ironi, underdrivelse og tørr norsk humor",
    "titlePt": "Ironi, underdrivelse og tørr norsk humor",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Tørr norsk humor bygger ofte på underdrivelse, der store hendelser omtales som om de var helt vanlige. «Det var litt kjølig» kan være meldingen etter en tur i minus tjue grader og sterk vind på Hardangervidda. Ironi snur betydningen på hodet ved å si det motsatte av det man egentlig mener i sammenhengen. Når Henrik sier «fint vær» om regn og storm på hyttetur, forstår vennene at han mener det motsatte. Denne formen krever felles bakgrunn for å virke, ellers misforstås den lett av utenforstående lyttere. Humoren fungerer best når den er gjenkjennelig for alle som hører den i rommet samtalen foregår i.",
      "Underdrivelsen er mer enn humor; den er en kommunikasjonsform som demper konflikter og skaper fellesskap i samtalen. I stedet for å skryte av prestasjoner sier nordmenn gjerne at det «gikk passe bra» selv ved gode resultater. Janteloven bidrar til at overdreven selvskryt oppfattes som usmakelig i norske sosiale sammenhenger i hverdagen. Ingrid forteller at hun etter en vellykket eksamen sa «det gikk nå an» til foreldrene sine hjemme. Foreldrene smilte, fordi de forsto at underdrivelsen skjulte en reell glede over resultatet. Fenomenet kalles ofte forsiktighet, men det rommer også stolthet over det man har oppnådd i fellesskap.",
      "På kurset analyserte klassen eksempler på ironi i norske viser, standup og filmer med tørr humor. Læreren viste et klipp der en komiker omtalte en katastrofal arbeidsuke som «en helt vanlig mandag». Elevene lo, men diskuterte også hvordan ironi kan ekskludere dem som ikke kjenner koden i språket. Sofie bemerket at innvandrere ofte misforstår ironi som bokstavelige påstander i hverdagslige samtaler. Derfor understreket læreren at god ironi krever signaler som tonefall, mimikk og felles kontekst mellom partene. Slike signaler er avgjørende for at ironien skal leses som vennlig spøk og ikke som avvisning i samtalen.",
      "I skriftlig form er ironi risikabel, fordi leseren mangler tonefall og ansiktsuttrykk til å tolke intensjonen riktig. En e-post med tørr humor til en ny kollega kan derfor oppleves som kald eller arrogant helt uforvarende. Henrik forteller at han en gang skrev «kult» om et krevende dobbeltvakt-opplegg, og sjefen tok det bokstavelig. Etterpå lærte han å markere ironi tydeligere i skrift, eller la den ligge helt unna i jobbsammenheng. Læreren rådet alle til å tenke over mottakeren før de brukte ironi i skriftlig kommunikasjon.",
      "Tørr humor er samtidig et sosialt lim som skaper nærhet når den brukes med varmte og timing i samtalen. Et velplassert underdrivende svar kan lette stemningen i et anspent møte uten å bagatellisere sakens alvor. Ingrid konkluderer med at ironi beherskes best av dem som kjenner både språket og menneskene de snakker med. Henrik tilføyde at humor på C1-nivå handler om nyanser som bokstavelige oversettelser aldri fanger fullt ut. Slik blir den tørre humoren et uttrykk for norsk kultur og en utfordring for språklærere overalt."
    ],
    "wordCount": 464,
    "glossary": [
      { "word": "underdrivelse", "translation": "o eufemismo (litotes)" },
      { "word": "ironi", "translation": "a ironia" },
      { "word": "janteloven", "translation": "a lei de Jante" },
      { "word": "bagatellisere", "translation": "minimizar" },
      { "word": "tonefall", "translation": "a entonação" },
      { "word": "mimikk", "translation": "a expressão facial" },
      { "word": "arrogant", "translation": "arrogante" },
      { "word": "nyanser", "translation": "as nuances" }
    ],
    "targetWords": ["ironi", "underdrivelse", "tørr humor", "janteloven", "tonefall", "mimikk"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva betyr «det var litt kjølig» som underdrivelse?",
        "options": [
          "At temperaturen var behagelig mild",
          "At kulden var ekstrem, i minus tjue grader",
          "At rommet trengte mer ventilasjon",
          "At været endret seg i løpet av dagen"
        ],
        "correctIndex": 1,
        "explanation": "Underdrivelsen «det var litt kjølig» kan være meldingen etter minus tjue grader og sterk vind på Hardangervidda om vinteren."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor er ironi risikabel i skriftlig kommunikasjon?",
        "options": [
          "Fordi leseren mangler tonefall og ansiktsuttrykk til å tolke intensjonen",
          "Fordi e-poster alltid leses av sjefen først",
          "Fordi tørr humor er forbudt på arbeidsplassen",
          "Fordi kolleger misliker all humor i skrift"
        ],
        "correctIndex": 1,
        "explanation": "I skriftlig form er ironi risikabel, fordi leseren mangler tonefall og ansiktsuttrykk til å tolke intensjonen riktig i meldingen."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «janteloven» for selvskryt i Norge?",
        "options": [
          "At alle skal skryte åpent av prestasjoner",
          "At overdreven selvskryt oppfattes som usmakelig sosialt",
          "At loven pålegger beskjedenhet i taler offentlig",
          "At nordmenn aldri får lov til å feire seire"
        ],
        "correctIndex": 1,
        "explanation": "Janteloven bidrar til at overdreven selvskryt oppfattes som usmakelig i norske sosiale sammenhenger i hverdagen og på jobben."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare ironi, underdrivelse og tørr humor som norsk kommunikasjonsform",
          "Å bevise at nordmenn aldri er morsomme i selskap",
          "Å forby all ironi i skriftlig kommunikasjon på jobben",
          "Å beskrive Janteloven som en norsk lovtekst"
        ],
        "correctIndex": 0,
        "explanation": "Teksten følger underdrivelse fra fjelltur til e-post og viser hvordan ironi krever felles kontekst og timing."
      }
    ]
  },
  "nb-c1-19": {
    "title": "Leksikalsk presisjon, konnotasjoner og falske venner",
    "titlePt": "Leksikalsk presisjon, konnotasjoner og falske venner",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Leksikalsk presisjon handler om å velge det ordet som treffer betydningen mest nøyaktig i konteksten som gis. Synonymer er sjelden helt likeverdige, fordi de bærer ulike konnotasjoner og binder seg til ulike registre. «Billig» om en vare og «rimelig» om en pris kan virke nær, men nyansen er reell for leseren. En avansert skribent vurderer derfor ordets historie, klang og assosiasjoner før valget tas i teksten. Slike valg skiller flytende språkbruk fra presis, profesjonell tekstformidling i offentligheten. Presisjon er med andre ord et etisk valg som respekterer leserens tid og intellekt.",
      "Konnotasjoner er understrømmen av følelser og assosiasjoner et ord vekker utover dets nøkterne definisjon i ordboken. Ordet «ambisiøs» kan roses som positivt om en ung forsker, men kritiseres som kaldt om en politiker. Samme glose skifter altså verdi alt etter hvem den beskriver og i hvilken sammenheng den brukes. På kurset analyserte elevene avisoverskrifter for å se hvordan ett ord kan styre leserens holdning til saken. Ingrid bemerket at «omstridt» i en overskrift allerede varsler konflikt før artikkelen er lest ferdig. Slike overskrifter selger aviser, men de fordrer kritisk lesing for å unngå forutinntatte meninger.",
      "Falske venner er ord som ligner hverandre på tvers av språk, men betyr noe helt annet i bruken. Norsk «eventuelt» betyr muligens, mens engelsk eventually betyr til slutt på lengre sikt i betydningen. «Aktuell» på norsk betyr relevant nå, ikke actual på engelsk som betyr virkelig eller faktisk. Henrik forteller at han i en e-post skrev actual om en aktuell sak og måtte omskrive hele avsnittet. Slike feil avslører at overflatisk likhet kan føre selv erfarne oversettere på ville veier i arbeidslivet. Falske venner er derfor et yndet tema i språkkurs, fordi feilene er lette å begå og vanskelige å oppdage.",
      "Profesjonelle oversettere arbeider systematisk med terminologi for å unngå både falske venner og upresise synonymer. De bygger egne databaser over fagord med definisjoner og eksempler fra autentiske tekster i faget sitt. I EU-institusjonene deles terminologiarbeidet mellom oversettere på alle medlemsspråkene i unionen daglig. Sofie øvde på å oversette en avtale der «tvetydig» måtte skilles fra «flertydig» med klar betydning. Læreren understreket at ett feilvalgt ord kan endre juridisk mening i en hel kontraktstekst. Oversetterens arbeid viser at språkets presisjon aldri er gitt, men må bygges opp ord for ord i faget.",
      "For språkelever på C1-nivå er leksikalsk presisjon et mål som aldri fullføres, men stadig nærmer på nytt. Man lærer å lese ordbøker kritisk, notere kollokasjoner og lytte etter nyanser i morsmålstaleres bruk av språket. Henrik konkluderer med at synonymer er verktøy, ikke kvitteringer for frihet til å velge tilfeldig i teksten. Ingrid tilføyde at konnotasjoner er kulturens avtrykk i språket som ingen ordbok alene kan erstatte fullt ut. Slik blir ordvalget et håndverk der presisjon og finfølelse går hånd i hånd gjennom hele skriveprosessen. Hver tekst blir dermed en øvelse i oppmerksomhet, der ett ord kan veie tyngre enn hele avsnitt i betydning."
    ],
    "wordCount": 481,
    "glossary": [
      { "word": "leksikalsk presisjon", "translation": "a precisão lexical" },
      { "word": "konnotasjoner", "translation": "as conotações" },
      { "word": "falske venner", "translation": "os falsos cognatos" },
      { "word": "terminologi", "translation": "a terminologia" },
      { "word": "kollokasjoner", "translation": "as colocações" },
      { "word": "assosiasjoner", "translation": "as associações" },
      { "word": "ambisiøs", "translation": "ambicioso" },
      { "word": "tvetydig", "translation": "ambíguo" }
    ],
    "targetWords": ["leksikalsk presisjon", "konnotasjoner", "falske venner", "synonymer", "eventuelt", "aktuell"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva betyr norsk «eventuelt» i motsetning til engelsk eventually?",
        "options": [
          "Til slutt på lengre sikt",
          "Muligens, hvis omstendighetene tillater det",
          "Alltid og uten unntak i alle tilfeller",
          "Etter at fristen er utløpt for lenge siden"
        ],
        "correctIndex": 1,
        "explanation": "Norsk «eventuelt» betyr muligens, mens engelsk eventually betyr til slutt på lengre sikt i betydningen av ordet i bruken."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor måtte Henrik omskrive avsnittet i e-posten sin?",
        "options": [
          "Fordi sjefen ba om kortere tekst i meldingen",
          "Fordi han brukte actual om en aktuell sak ved en feil",
          "Fordi mottakeren ikke forsto norsk i det hele tatt",
          "Fordi ordboken manglet ordet i oversettelsen hans"
        ],
        "correctIndex": 1,
        "explanation": "Henrik skrev actual om en aktuell sak, en falsk venn, og måtte omskrive hele avsnittet for å unngå misforståelse hos mottakeren."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «konnotasjoner» om ordet ambisiøs?",
        "options": [
          "Den nøkterne definisjonen i ordboken alene",
          "Understrømmen av følelser og assosiasjoner ordet vekker",
          "Bokstavene ordet består av i alfabetet",
          "Uttalen av ordet i ulike dialekter"
        ],
        "correctIndex": 1,
        "explanation": "Konnotasjoner er understrømmen av følelser og assosiasjoner et ord vekker utover definisjonen, slik ambisiøs kan roses eller kritiseres."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare leksikalsk presisjon med konnotasjoner og falske venner mellom språk",
          "Å bevise at synonymer alltid kan byttes fritt",
          "Å beskrive hvordan EU oversetter lover daglig",
          "Å kritisere ordbøker for å være unøyaktige"
        ],
        "correctIndex": 0,
        "explanation": "Teksten følger ordvalg fra overskrifter til oversetteres databaser og viser hvordan presisjon skiller profesjonell tekst."
      }
    ]
  },
  "nb-c1-20": {
    "title": "Virksomhetsstyring, internkontroll og etterlevelse",
    "titlePt": "Virksomhetsstyring, internkontroll og etterlevelse",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Virksomhetsstyring handler om hvordan ledelsen setter mål, fordeler ansvar og følger opp resultater i organisasjonen systematisk. Internkontroll er prosessene som sikrer at virksomheten drives i tråd med lover, regler og egne retningslinjer. Etterlevelse, eller compliance, betyr at ansatte kjenner kravene og handler i samsvar med dem i hverdagen. Disse tre begrepene utgjør en treenighet som moderne styring av bedrifter og etater hviler på i praksis. Sammen sikrer de at mål omsettes til handling gjennom kontrollerte og etterprøvbare prosesser hver dag. Uten dem blir styring tilfeldig og sårbar for feil som kunne vært forebygget med enkle rutiner.",
      "Risikostyring er en del av internkontrollen der virksomheten kartlegger hendelser som kan true målene og verdiene sine. En risikovurdering veier sannsynligheten for hendelsen mot konsekvensen dersom den inntreffer i driften. Henrik, som arbeider i finansnæringen, beskriver hvordan systemer varsler om mistenkelige transaksjoner automatisk. Ingrid spør om kontrollen også dekker mer klassiske risikoer som svindel og tillitsbrudd blant ansatte. Begge er enige om at gode kontroller må kombineres med kultur for åpenhet og varsling i organisasjonen. Uten slik kultur blir kontroller lett en rutine som ansatte omgår når tidspresset øker i driften.",
      "Regulatoriske krav stilles stadig strengere til virksomheter innen finans, helse og energi i Norge og Europa. Hvitvaskingsloven forplikter banker til å kjenne kundene sine og melde mistenkelige forhold til myndighetene. GDPR-regelverket krever dokumentasjon av hvordan personopplysninger behandles i alle systemer virksomheten bruker. Læreren forklarte at etterlevelse ikke er et kontorarbeid for spesialister alene, men et ansvar på alle nivåer. Enhver ansatt som håndterer data eller penger, deltar dermed i virksomhetens kontrollarbeid i praksis. Dokumentasjon av prosessene er derfor like viktig som selve handlingene som utføres av de ansatte.",
      "Skandaler i næringslivet, som Enron og finanskrisen i 2008, har ført til skjerpede krav til styreansvar og revisjon. Styre og ledelse må kunne dokumentere at de har fulgt opp risiko og internkontroll på forsvarlig måte overfor eiere. Whistleblowing-varsling beskytter ansatte som melder fra om kritikkverdige forhold uten frykt for gjengjeldelse. Sofie bemerket at varslernes mot er avgjørende for å avdekke misligheter før de vokser seg store. Læreren svarte at kultur for å si fra er den sterkeste kontrollen av alle i en organisasjon. Varslernes beskyttelse i loven styrker dermed hele kontrollmiljøet i virksomheter av alle størrelser.",
      "For studenter i økonomi og jus er virksomhetsstyring et felt der rett, økonomi og organisasjonspsykologi møtes. Man lærer at regler alene aldri sikrer god styring dersom kulturen undergraver dem i hverdagen. Henrik konkluderer med at etterlevelse som oppleves meningsfull, får ansatte til å følge den av overbevisning. Ingrid tilføyde at internkontrollens beste tester er prosesser som faktisk brukes, ikke permer som samler støv. Slik blir styring til slutt et spørsmål om tillit, ansvar og felles verdier i organisasjonen. Slik blir styring en kultur som bæres av menneskene, ikke bare av systemene som understøtter dem."
    ],
    "wordCount": 465,
    "glossary": [
      { "word": "virksomhetsstyring", "translation": "a governança corporativa" },
      { "word": "internkontroll", "translation": "o controle interno" },
      { "word": "etterlevelse", "translation": "a conformidade (compliance)" },
      { "word": "risikostyring", "translation": "a gestão de riscos" },
      { "word": "hvitvaskingsloven", "translation": "a lei antilavagem" },
      { "word": "whistleblowing-varsling", "translation": "a denúncia protegida" },
      { "word": "transaksjoner", "translation": "as transações" },
      { "word": "misligheter", "translation": "as irregularidades" }
    ],
    "targetWords": ["virksomhetsstyring", "internkontroll", "etterlevelse", "risikostyring", "compliance", "transaksjoner"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva betyr etterlevelse eller compliance i virksomheter?",
        "options": [
          "Å utvikle nye markedsføringskampanjer",
          "Å kjenne kravene og handle i samsvar med dem i hverdagen",
          "Å ansette flere revisorer i regnskapssystemet",
          "Å avvikle all internkontroll i organisasjonen"
        ],
        "correctIndex": 1,
        "explanation": "Etterlevelse, eller compliance, betyr at ansatte kjenner kravene og handler i samsvar med dem i hverdagen på arbeidsplassen."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor er varslernes mot avgjørende ifølge Sofie?",
        "options": [
          "Fordi revisorer aldri oppdager misligheter selv",
          "For å avdekke kritikkverdige forhold før de vokser seg store",
          "Fordi styret krever rapporter hver fredag ettermiddag",
          "Fordi GDPR-regelverket pålegger varslerne taushetsplikt"
        ],
        "correctIndex": 1,
        "explanation": "Sofie bemerket at varslernes mot er avgjørende for å avdekke misligheter før de vokser seg store i organisasjonen."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «internkontroll» i teksten?",
        "options": [
          "Kontroll av ansatte gjennom overvåkingskameraer",
          "Prosesser som sikrer drift i tråd med lover og retningslinjer",
          "En avdeling som kun arbeider med regnskap",
          "Møter der ledelsen kontrollerer ferieønskene til ansatte"
        ],
        "correctIndex": 1,
        "explanation": "Internkontroll er prosessene som sikrer at virksomheten drives i tråd med lover, regler og egne retningslinjer i praksis."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare virksomhetsstyring, internkontroll og etterlevelse i moderne organisasjoner",
          "Å bevise at regler alene sikrer god styring i bedrifter",
          "Å annonsere nye revisorer til finansnæringen i Oslo",
          "Å beskrive hvordan Henrik varsler om transaksjoner"
        ],
        "correctIndex": 0,
        "explanation": "Teksten knytter risikovurdering og hvitvaskingsregler til varslingskultur og styreansvar etter store skandaler i næringslivet."
      }
    ]
  },
  "nb-c1-21": {
    "title": "Kunstig intelligens, opphavsrett og åndsverk",
    "titlePt": "Kunstig intelligens, opphavsrett og åndsverk",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Generativ kunstig intelligens kan nå skape tekst, bilder og musikk som ligner menneskelige verk til forveksling. Dette reiser grunnleggende spørsmål om opphavsretten og hvem som eier rettighetene til slike resultater i praksis. Åndsverk er beskyttet i norsk lov når det skyldes menneskelig skapende innsats med originalitet og særpreg. Hvis en modell er trent på millioner av verk, oppstår spørsmålet om trening i seg selv krenker rettigheter. Jurister og kunstnere debatterer i dag grensene for bruk av andres arbeider i treningsdataene til systemene. Uavklarheten skaper usikkerhet for både kunstnere og utviklere som ønsker rettferdige spilleregler i feltet.",
      "Forfattere og illustratører frykter at arbeidene deres brukes til å trene konkurrenter som kopierer stilen deres. Bildemodeller kan fremkalle motiver i en levende kunstners stil med et enkelt tekstprompt fra en bruker. Samtidig ser andre muligheter for kreativt samarbeid mellom mennesker og maskiner i kunstnerisk arbeid. Ingrid, som er illustratør, forteller at hun tester verktøy for å få ideer til nye komposisjoner og farger. Henrik svarer at verktøyet frigjør tid til dramaturgi og fortelling fremfor rent håndverk i produksjonen. Samtidig reiser verktøyene spørsmål om kunstnerisk egenart når stilen tilpasses maskinelle forslag i prosessen.",
      "På kurset diskuterte klassen om en tekst skrevet av KI kan oppnå opphavsrettslig vern i Norge i dag. Læreren forklarte at vernet forutsetter en menneskelig opphaver med skapende bidrag til uttrykket i verket som vurderes. En bruker som skriver detaljerte instruksjoner, kan i noen tilfeller regnes som medskaper av resultatet systemet produserer. Grensene er flytende og avklares gradvis gjennom rettspraksis og veiledninger fra myndighetene i årene framover. Studentene ble enige om at åpenhet om bruk av KI er en forutsetning for tillit hos publikum. Åpenhet om prosessen blir dermed en etisk norm som vinner gehør i kulturdebatten om AI-genererte verk.",
      "Internasjonalt vedtar lovgivere nye regler for transparens i kunstig intelligens og merking av syntetisk innhold. EU-forordningen krever at brukere informeres når de samhandler med systemer som etterligner menneskelig kommunikasjon. Samtidig diskuteres unntak for tekstutvinning i opphavsretten, noe som tillater trening på store datamengder lovlig. Sofie bemerket at unntakene favoriserer store teknologigiganter med datakraft til å samle treningsdata globalt. Henrik svarte at mindre aktører trenger klare spilleregler for å kunne konkurrere rettferdig i markedet. Balansen mellom innovasjon og rettferdighet er kjernen i den politiske debatten om regulering av feltet.",
      "For fremtidens kultur gjenstår spørsmålet om hva originalitet betyr når maskiner lærer av all menneskelig kreativitet. Åndsverkets beskyttelse hviler på forestillingen om det skapende individet bak verket som vurderes juridisk. Hvis kreativiteten deles med algoritmer, må loven utvikle nye begreper for bidrag og ansvar i prosessen. Ingrid konkluderer med at kunstneren ikke forsvinner, men at rollen endres mot kuratering og regisering av prosesser. Henrik tilføyde at opphavsretten må beskytte både mennesker og tilliten til det kulturelle mangfoldet i samfunnet. Loven må derfor utvikles i takt med teknologien, med respekt for både skapere og fellesskapet som helhet."
    ],
    "wordCount": 473,
    "glossary": [
      { "word": "kunstig intelligens", "translation": "a inteligência artificial" },
      { "word": "opphavsretten", "translation": "o direito autoral" },
      { "word": "åndsverk", "translation": "a obra intelectual" },
      { "word": "treningsdataene", "translation": "os dados de treinamento" },
      { "word": "tekstprompt", "translation": "o prompt de texto" },
      { "word": "rettspraksis", "translation": "a jurisprudência" },
      { "word": "tekstutvinning", "translation": "a mineração de texto" },
      { "word": "kuratering", "translation": "a curadoria" }
    ],
    "targetWords": ["kunstig intelligens", "opphavsrett", "åndsverk", "treningsdata", "opphaver", "originalitet"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Når er et åndsverk beskyttet i norsk lov?",
        "options": [
          "Når det er produsert av en datamaskin alene",
          "Når det skyldes menneskelig skapende innsats med originalitet",
          "Når det selges for en høy pris på markedet",
          "Når mange brukere liker det på sosiale medier"
        ],
        "correctIndex": 1,
        "explanation": "Åndsverk er beskyttet i norsk lov når det skyldes menneskelig skapende innsats med originalitet og særpreg hos opphaveren."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor frykter illustratører at arbeidene deres brukes i trening?",
        "options": [
          "Fordi modellene forbyr all menneskelig kreativitet i framtiden",
          "Fordi systemer kan kopiere stilen deres og lage konkurrenter til dem",
          "Fordi treningsdata ødelegger maskinvaren i datamaskiner",
          "Fordi loven krever at alle verk offentliggjøres gratis"
        ],
        "correctIndex": 1,
        "explanation": "Illustratører frykter at arbeidene deres brukes til å trene konkurrenter som kopierer stilen deres med et enkelt tekstprompt fra brukere."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «åndsverk» i denne teksten?",
        "options": [
          "Et åndelig byggverk som et kapell",
          "Et skapende verk med originalitet beskyttet av opphavsretten",
          "En datamaskin som skriver tekster selv",
          "En ånd som bor i et gammelt hus"
        ],
        "correctIndex": 1,
        "explanation": "Åndsverk er et skapende verk med originalitet som beskyttes av opphavsretten når det skyldes menneskelig innsats hos opphaveren."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å drøfte kunstig intelligens, opphavsrett og åndsverkets framtid i lovgivningen",
          "Å lære leseren å trene en bildemodell selv",
          "Å bevise at kunstnere aldri kan bruke KI-verktøy",
          "Å annonsere nye EU-forordninger om transparens i systemer"
        ],
        "correctIndex": 0,
        "explanation": "Teksten knytter treningsdata og tekstprompt til spørsmålet om hvem som eier verk skapt med generative systemer."
      }
    ]
  },
  "nb-c1-22": {
    "title": "Demografi, eldrebølge og distriktspolitikk",
    "titlePt": "Demografi, eldrebølge og distriktspolitikk",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Demografiske endringer preger Norge på en måte som utfordrer både velferdsstaten og bosetningen i distriktene fremover. Eldrebølgen, der etterkrigsgenerasjonene når pensjonsalder, øker behovet for helse- og omsorgstjenester i alle kommuner. Samtidig synker fødselstallene i mange innlandskommuner, noe som truer grunnlaget for skoler og lokale tjenester over tid. Distriktspolitikken forsøker å motvirke sentraliseringen gjennom tilskudd, skattefordeler og utbygging av bredbånd til bygdene. Likevel fortsetter utflyttingen fra små steder til byene, der arbeidsmarkedet og studietilbudene er bredere og mer attraktive for unge mennesker. Distriktspolitikken må derfor tenke langsiktig for å snu utflyttingen og bevare levende lokalsamfunn i hele landet.",
      "Arbeidsinnvandring fra EU-landene har bidratt til å holde befolkningsveksten oppe, særlig i vekstregioner og bynære strøk. Nordmenn som pendler over store avstander, prioriterer fleksible boformer som kombinerer byjobb med familieliv på landsbygda. På kurset diskuterte klassen om distriktene kan tiltrekke seg nye innbyggere med hjemmekontor og lavere boligpriser. Ingrid bemerket at god bredbåndsdekning og barnehager er avgjørende for at unge familier velger å bli værende i bygda. Henrik svarte at arbeidsplasser innenfor grønne næringer kan gi distriktene et nytt økonomisk bein å stå på i framtiden. Gode arbeidsplasser i bygdene er en forutsetning for at unge familier velger å bli værende over tid.",
      "Eldrebølgen setter eldreomsorgen under press, med mangel på helsepersonell og økende ventelister for institusjonsplasser i kommunene. Pensjonsreformen hevet aldersgrensene for å sikre at flere står lenger i arbeid og bidrar til fellesskapets kasser. Likevel er det stor variasjon mellom kommunene i hvordan de møter demografiske utfordringer i tjenesteproduksjonen. Noen steder lykkes med innovasjoner som velferdsteknologi og samlokalisering av tjenester for eldre innbyggere. Andre sliter med å rekruttere sykepleiere og leger til distriktskommuner med lange avstander og små fagmiljøer. Rekrutteringen til distriktene krever derfor både lønnstiltak og gode boforhold for helsearbeidere og familiene deres.",
      "Distriktspolitikkens virkemidler spenner fra distriktstilskudd til differensiert arbeidsgiveravgift som gjør det billigere å ansette i pressområder. Debatten handler ofte om hvorvidt statlige arbeidsplasser bør desentraliseres for å styrke regionene utenfor hovedstaden. Sofie bemerket at digitalisering gjør det mulig å utføre mange kunnskapsjobber fra hjemmekontor i hele landet. Læreren forklarte at bosetning også handler om kultur, natur og livskvalitet, ikke bare lønn og avstander til arbeidsplassen. Slik veies økonomiske insentiver mot verdier som trivsel og tilhørighet i politiske beslutninger om distriktene. Gode tjenester i bygdene er med andre ord en forutsetning for at folk velger å bli værende der.",
      "Framtidens demografi vil prege alt fra pensjonsfinansiering til kommunestruktur og beredskap i Norge. Politikerne må balansere hensynet til eldre innbyggere mot behovet for investeringer i barn og unge i vekst. Ingrid konkluderer med at eldrebølgen ikke er en krise, men en planleggingsutfordring som krever langsiktig tenkning. Henrik tilføyde at distriktenes stemmer må høres i Stortinget for at balansen i landet skal bevares over tid. Demografi blir dermed et spørsmål om hva slags samfunn vi ønsker å videreføre til neste generasjon av nordmenn. Bevisste valg i dag avgjør om distriktene fortsatt vil ha livskraftige samfunn om tjue år."
    ],
    "wordCount": 488,
    "glossary": [
      { "word": "eldrebølgen", "translation": "a onda de idosos" },
      { "word": "distriktspolitikken", "translation": "a política distrital" },
      { "word": "fødselstallene", "translation": "os índices de natalidade" },
      { "word": "velferdsteknologi", "translation": "a tecnologia de bem-estar" },
      { "word": "pensjonsreformen", "translation": "a reforma das pensões" },
      { "word": "arbeidsgiveravgift", "translation": "a contribuição patronal" },
      { "word": "hjemmekontor", "translation": "o escritório em casa" },
      { "word": "bosetning", "translation": "o povoamento" }
    ],
    "targetWords": ["demografi", "eldrebølgen", "distriktspolitikken", "fødselstallene", "bosetning", "pensjonsreformen"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva øker behovet for helse- og omsorgstjenester?",
        "options": [
          "Synkende fødselstall i alle kommuner",
          "Eldrebølgen der etterkrigsgenerasjonene når pensjonsalder",
          "Styrket bredbåndsdekning i distriktene",
          "Flere arbeidsinnvandrere i bynære strøk"
        ],
        "correctIndex": 1,
        "explanation": "Eldrebølgen, der etterkrigsgenerasjonene når pensjonsalder, øker behovet for helse- og omsorgstjenester i alle kommuner i landet."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor er bredbånd og barnehager avgjørende for distriktene ifølge Ingrid?",
        "options": [
          "Fordi unge familier krever nett og barnehageplass for å bli værende",
          "Fordi staten pålegger kommunene å bygge ut nett",
          "Fordi eldrebølgen krever mer bredbånd i omsorgsboliger",
          "Fordi arbeidsgiveravgiften er lavere med godt nett"
        ],
        "correctIndex": 1,
        "explanation": "Ingrid bemerket at god bredbåndsdekning og barnehager er avgjørende for at unge familier velger å bli værende i bygda sin."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «eldrebølgen» i teksten?",
        "options": [
          "En flom som rammer eldre boliger i distriktene",
          "Den store gruppen etterkrigsgenerasjoner som når pensjonsalder",
          "En bølge av protester fra pensjonister i byene",
          "Økning i arbeidsgiveravgiften for eldre arbeidstakere"
        ],
        "correctIndex": 1,
        "explanation": "Eldrebølgen er perioden der etterkrigsgenerasjonene når pensjonsalder og øker etterspørselen etter helse- og omsorgstjenester i kommunene."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å drøfte demografiske endringer, eldrebølgen og distriktspolitikkens virkemidler i Norge",
          "Å overbevise alle unge om å flytte til distriktene",
          "Å kritisere pensjonsreformen for å heve aldersgrensene",
          "Å beskrive hvordan hjemmekontor fungerer i praksis"
        ],
        "correctIndex": 0,
        "explanation": "Teksten knytter synkende fødselstall og eldrebølgen til distriktstiltak som bredbånd, barnehager og differensiert arbeidsgiveravgift."
      }
    ]
  },
  "nb-c1-23": {
    "title": "Filmkritikk, estetikk og nordisk fortellerkunst",
    "titlePt": "Filmkritikk, estetikk og nordisk fortellerkunst",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Nordisk film har de siste tiårene fått internasjonal oppmerksomhet for sin nøkterne fortellerstil og visuelle stringens. Regissører som Joachim Trier og Thomas Vinterberg utforsker hverdagsliv med psykologisk dybde og presise observasjoner. Filmestetikken kjennetegnes av naturlig lys, lange stillbilder og dialog som bærer handlingen fremover uten overflødig forklaring. Kritikerne roser hvordan nordiske filmer kombinerer intimitet med eksistensielle spørsmål om identitet og tilhørighet i samfunnet. Denne stilen skiller seg markant fra Hollywoods raske klipping og forklarende sidehandlinger i mange produksjoner. Slik skapes en fortellertradisjon som mange unge filmskapere i Norden viderefører i sine egne verk i dag.",
      "Filmkritikkens rolle er å vurdere verkets kunstneriske kvaliteter og plassere filmen i en bredere kulturell sammenheng. En god kritikk analyserer regi, foto, musikk og skuespill med begreper som publikum kan forstå og diskutere. Henrik, som skriver filmkritikk for etstudentmedium, understreker betydningen av å begrunne dommen sin grundig for leserne. Ingrid svarer at kritikk også kan åpne øynene for detaljer i filmen som en vanlig seer lett overser. Slik blir kritikken et bindeledd mellom filmskaperens intensjoner og publikums opplevelse av verket. Kritikken lærer dermed leseren å se filmen med nye øyne og større forståelse for håndverket bak.",
      "Nordisk fortellerkunst preges av troverdige karakterer som feiler og famler, snarere enn helter med enkle løsninger. Konfrontasjoner foregår i små rom, med stillhet og undertekster som bærer like mye mening som replikkene gjør. Naturen fungerer ofte som speil for karakterenes indre liv, fra øde fjellvidder til mørk vinterkyst i nord. På kurset analyserte klassen en scene der kameraet holdt seg på et ansikt lenge etter at dialogen hadde stoppet. Læreren forklarte at slike valg skaper spenning gjennom tilbakeholdenhet fremfor gjennom effekter og høye lyder. Denne tilbakeholdenheten krever tålmodige seere som er villige til å lese bilder like nøye som dialog.",
      "Estetikkdebatten i filmverdenen handler også om hvem som får fortelle historier og hvilke stemmer som slipper til på lerretet. Kvinnelige regissører og minoritetsstemmer krever plass i en bransje som lenge har vært dominert av menn fra majoriteten. Sofie bemerket at nordisk film i dag viser et bredere mangfold av liv enn for tjue år siden i Norge. Henrik tilføyde at strømmetjenester har endret publikums vaner og dermed også kritikernes arbeidshverdag betydelig. Begge var enige om at filmen fortsatt er et kraftfullt medium for å utforske menneskelige konflikter. Nye stemmer beriker fortellingene og gjør nordisk film mer relevant for et mangfoldig publikum i dag.",
      "Framtidens nordiske film må balansere kunstnerisk ambisjon med publikums forventninger i en global strømmevirkelighet. Kritikere må navigere mellom entusiasme og presisjon for å bevare tilliten hos lesere som søker veiledning i filmjungelen. Ingrid konkluderer med at god filmkritikk er en form for langsom lesing som beriker opplevelsen av verket etterpå. Henrik svarte at nettopp derfor hører filmkritikk hjemme på C1-nivå i språkopplæringen for voksne studenter. Slik forenes estetisk refleksjon med språklig presisjon i analysen av levende bilder. God kritikk er derfor en investering i publikums evne til å forstå og glede seg over filmkunsten."
    ],
    "wordCount": 488,
    "glossary": [
      { "word": "filmestetikken", "translation": "a estética do cinema" },
      { "word": "fortellerstil", "translation": "o estilo narrativo" },
      { "word": "sidehandlinger", "translation": "as subtramas" },
      { "word": "regi", "translation": "a direção" },
      { "word": "strømmetjenester", "translation": "os serviços de streaming" },
      { "word": "tilbakeholdenhet", "translation": "a contenção" },
      { "word": "levende bilder", "translation": "as imagens em movimento" },
      { "word": "troverdige", "translation": "críveis" }
    ],
    "targetWords": ["filmkritikk", "estetikk", "nordisk fortellerkunst", "regi", "kritikk", "filmskaperens"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva kjennetegner nordisk filmestetikk ifølge teksten?",
        "options": [
          "Rask klipping og forklarende understatements",
          "Naturlig lys, lange stillbilder og nøktern fortellerstil",
          "Mye action og spesialeffekter i hver scene",
          "Kommentarspor som forklarer handlingen til publikum"
        ],
        "correctIndex": 1,
        "explanation": "Filmestetikken kjennetegnes av naturlig lys, lange stillbilder og dialog som bærer handlingen fremover uten overflødig forklaring i scenene."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor understreker Henrik betydningen av å begrunne kritikken?",
        "options": [
          "Fordi redaktøren krever lange tekster hver uke",
          "For at leserne skal forstå og diskutere vurderingen hans",
          "Fordi filmen ellers ikke får publikum i salen",
          "Fordi kritikere aldri tør å ha sterke meninger"
        ],
        "correctIndex": 1,
        "explanation": "Henrik understreker betydningen av å begrunne dommen sin grundig for leserne, slik at kritikken kan diskuteres og etterprøves."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «tilbakeholdenhet» om den lange scenen i analysen?",
        "options": [
          "At kameraet beveger seg så raskt som mulig",
          "At spenningen skapes gjennom stillhet fremfor effekter",
          "At skuespillerne snakker så høyt de kan",
          "At dialogen erstattes av musikk hele tiden"
        ],
        "correctIndex": 1,
        "explanation": "Slik spenning gjennom tilbakeholdenhet fremfor effekter forklarte læreren, der kameraet holdt seg på ansiktet etter dialogen."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å analysere filmkritikk, estetikk og nordisk fortellerkunst i dagens medielandskap",
          "Å annonsere en ny film av Joachim Trier for publikum",
          "Å bevise at Hollywood lager bedre filmer enn Norden",
          "Å beskrive hvordan strømmetjenester lages teknisk"
        ],
        "correctIndex": 0,
        "explanation": "Teksten knytter nordisk nøkternhet til kritikerens rolle som bindeledd mellom filmskapere og publikum i strømmealderen."
      }
    ]
  },
  "nb-c1-24": {
    "title": "Vitenskapsteori, kausalitet og bekreftelsesfeller",
    "titlePt": "Vitenskapsteori, kausalitet og bekreftelsesfeller",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Vitenskapsteori undersøker hvordan kunnskap kan oppnås pålitelig, og hvilke kriterier som skiller vitenskap fra synsing. Kausalitet er et sentralt begrep, der man spør om en hendelse faktisk forårsaket en annen hendelse i virkeligheten. Korrelasjon innebærer at to forhold varierer sammen, uten at den ene nødvendigvis forårsaker den andre i praksis. Forskere må derfor kontrollere for bakenforliggende faktorer før de trekker slutninger om årsakssammenhenger i dataene sine. God vitenskapelig metode bygger på nøkkelen, etterprøvbarhet og vilje til å forkaste hypoteser som ikke tåler testen. Slik skiller vitenskapen seg fra meninger som aldri utsettes for kritisk prøving i fellesskapet av forskere.",
      "Bekreftelsesfeller, eller confirmation bias, beskriver tendensen til å søke etter informasjon som bekrefter egne antakelser. Mennesker legger lettere merke til og husker bevis som passer med det de allerede tror om verdenen rundt seg. I forskningen kan slike feller føre til selektiv rapportering og overvurdering av egne resultater i publikasjoner. Ingrid forteller at hun i egen studie overså data som motsatte seg hypotesen sin i starten av analysen. Først da veilederen ba henne lete aktivt etter motbevis, så hun svakhetene i materialet sitt tydeligere. Bevisstheten om slike feller er første skritt mot bedre forskning på alle fagområder i universitetene.",
      "På kurset diskuterte klassen dobbeltblind-studier som et verktøy mot bias i medisinsk forskning på nye legemidler. Verken forskere eller deltakere vet hvem som får virkestoffet eller placebo i studien som gjennomføres. Slik reduseres både forventningseffekter hos pasienter og ubevisste påvirkninger fra forskernes side underveis. Henrik bemerket at metoden også brukes i rettspsykologi for å teste vitners hukommelse pålitelig. Læreren forklarte at ingen metoder eliminerer bias fullstendig, men at de reduserer den betydelig i praksis. Metoden er derfor en hjørnestein i moderne klinisk forskning på legemidler og behandlinger for pasienter.",
      "Kausalitet i samfunnsvitenskapen er særlig krevende, fordi mennesker påvirkes av kultur, økonomi og tilfeldigheter samtidig. En økning i ungdomskriminalitet kan skyldes mange samvirkende faktorer som ikke lar seg isolere i et laboratorium. Forskningsdesign med kontrollgrupper og naturlige eksperimenter forsøker likevel å nærme seg årsaksforklaringer på samfunnsplan. Sofie bemerket at politikere ofte forveksler korrelasjon med årsak i debatter om lov og orden i samfunnet. Læreren svarte at nettopp derfor hører vitenskapsteori hjemme i allmenndannelsen for borgere i et demokrati. Kunnskap om årsak og korrelasjon gir borgere bedre grunnlag for å vurdere politiske påstander i debatten.",
      "Forskningsetikk er vitenskapsteoriens praktiske tvilling, med krav om ærlighet, åpenhet og respekt for studiedeltakere i prosjekter. Fabricering av data og selektiv publisering undergraver tilliten til hele forskningssystemet over tid på lengre sikt. Ingrid konkluderer med at kritisk tenkning begynner med å stille spørsmål ved egne konklusjoner i arbeidet sitt. Henrik tilføyde at bekreftelsesfeller rammer alle, men at bevissthet om dem er første skritt mot bedre forskning. Slik blir vitenskapsteori et vern mot selvbedrag, både i laboratoriet og i den offentlige debatten. Åpenhet om metoder og resultater styrker tilliten til vitenskapen i samfunnet som helhet på lang sikt."
    ],
    "wordCount": 478,
    "glossary": [
      { "word": "vitenskapsteori", "translation": "a filosofia da ciência" },
      { "word": "kausalitet", "translation": "a causalidade" },
      { "word": "korrelasjon", "translation": "a correlação" },
      { "word": "bekreftelsesfeller", "translation": "os vieses de confirmação" },
      { "word": "virkestoffet", "translation": "o princípio ativo" },
      { "word": "placebo", "translation": "o placebo" },
      { "word": "etterprøvbarhet", "translation": "a verificabilidade" },
      { "word": "bias", "translation": "o viés" }
    ],
    "targetWords": ["vitenskapsteori", "kausalitet", "korrelasjon", "bekreftelsesfeller", "hypoteser", "metode"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva betyr korrelasjon ifølge teksten?",
        "options": [
          "At den ene hendelsen alltid forårsaker den andre",
          "At to forhold varierer sammen uten nødvendigvis årsakssammenheng",
          "At forskeren bevisst manipulerer alle variabler i studien",
          "At dataene er fullstendig nøytrale og uten bias"
        ],
        "correctIndex": 1,
        "explanation": "Korrelasjon innebærer at to forhold varierer sammen, uten at den ene nødvendigvis forårsaker den andre i praksis i studien."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor overså Ingrid data som motsatte seg hypotesen hennes?",
        "options": [
          "Fordi veilederen skjulte dataene for henne bevisst",
          "På grunn av bekreftelsesfeller som favoriserte egne antakelser",
          "Fordi datamaskinen slettet filene under analysen hennes",
          "Fordi motbevisene kom for sent til å brukes"
        ],
        "correctIndex": 1,
        "explanation": "Ingrid overså data som motsatte seg hypotesen, et eksempel på bekreftelsesfeller der man søker etter bekreftende informasjon."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «dobbeltblind» om en studie?",
        "options": [
          "At studien publiseres uten fagfellevurdering",
          "At verken forskere eller deltakere vet hvem som får placebo",
          "At to forskere konkurrerer om samme data",
          "At studien gjentas to ganger med samme metode"
        ],
        "correctIndex": 1,
        "explanation": "I dobbeltblind-studier vet verken forskere eller deltakere hvem som får virkestoffet eller placebo i studien som gjennomføres."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare vitenskapsteori med kausalitet, korrelasjon og bekreftelsesfeller",
          "Å bevise at korrelasjon alltid beviser årsakssammenheng",
          "Å kritisere all medisinsk forskning for bias i studier",
          "Å beskrive hvordan placebo virker på pasienters smerte"
        ],
        "correctIndex": 0,
        "explanation": "Teksten knytter hypotesetesting og etterprøvbarhet til dobbeltblind design som vern mot selvbedrag i forskning og debatt."
      }
    ]
  },
  "nb-c1-25": {
    "title": "Krisekommunikasjon, åpenhet og omdømmehåndtering",
    "titlePt": "Krisekommunikasjon, åpenhet og omdømmehåndtering",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Krisekommunikasjon handler om å informere åpent når en organisasjon rammes av alvorlige hendelser som truer tilliten. De første timene etter en krise er avgjørende for hvordan publikum vurderer organisasjonens troverdighet og handlekraft. Åpenhet krever at ledelsen innrømmer fakta som er kjent, anerkjenner usikkerhet og unngår spekulasjoner i uttalelsene sine. Omdømmehåndtering består i å bygge langsiktig tillit gjennom konsistent handling, ikke gjennom kortsiktige pressestrategier alene. Bedrifter og myndigheter som skjuler feil, taper ofte mer omdømme når sannheten til slutt kommer frem i lyset. Erfarne kommunikasjonsrådgivere øver derfor regelmessig på å formidle vanskelige budskap klart og empatisk under press.",
      "Et kjent eksempel er oljeutslippet der selskapet raskt tok ansvar og satte i gang omfattende opprydding langs kysten. Konsernsjefen stilte seggjengelig for pressen hver dag med konkrete tall og planer for det videre arbeidet. Ingrid, som studerer kommunikasjon, analyserte uttalelsene for å se hvordan språket signaliserte ansvar og kontroll. Henrik bemerket at troverdigheten økte da selskapet også erkjente feilene i beredskapsplanene sine offentlig. Slik ble en potensiell omdømmeskade håndtert med åpenhet fremfor fornektelse og bortforklaringer i mediene. Tilliten gjenkjennes i at kundene vender tilbake selv etter alvorlige hendelser som har rammet virksomheten hardt.",
      "På kurset simulerte klassen en krise der en skole måtte håndtere rykter om mobbing i sosiale medier. Elevene spilte rektor, foreldrerepresentanter og journalister i en øvelse som krevde presist og rolig språk fra alle. Læreren understreket at første uttalelse må inneholde empatiske ord for de berørte partene i saken omgående. Sofie bemerket at juridiske forbehold lett kan virke kalde dersom empatien mangler i budskapet som sendes ut. Klassen ble enige om at menneskelig varme og faktuell presisjon må gå hånd i hånd i krisetider. Øvelsen lærte elevene at første uttalelse ofte setter tonen for hele kriseforløpet som følger etterpå.",
      "Sosiale medier akselererer krisens forløp ved å spre rykter raskere enn organisasjoners egne kanaler rekker å svare. En virksomhet uten beredskapsplan for kommunikasjon vil tape definisjonsmakten i de første avgjørende timene etter hendelsen. Derfor øver profesjonelle kommunikasjonsavdelinger regelmessig på scenarioer sammen med ledelsen i forkant av kriser. Henrik tilføyde at beredskapen også må inkludere talspersoner som kan opptre rolig under press i direkte intervjuer. Slik reduseres risikoen for tabbeutsagn som forverrer krisen ytterligere i etterkant av hendelsen. Beredskapens kvalitet måles derfor ikke av planenes lengde, men av handlingenes hurtighet og klarhet i praksis.",
      "Omdømme bygges over år og kan ødelegges på timer når organisasjoner fremstår som likegyldige eller uredelige i håndteringen. Tillit gjenoppbygges langsomt gjennom handlinger som viser læring og forbedring etter at krisen er avklart for publikum. Ingrid konkluderer med at krisekommunikasjon i bunn og grunn handler om respekt for dem som rammes av hendelsen. Henrik svarte at åpenhet er en investering som betaler seg tilbake i tillit når neste krise melder seg en dag. Slik blir omdømmehåndtering et spørsmål om karakter, ikke bare om strategi og pressetaktikk alene. Organisasjoner som investerer i tillit før krisen inntreffer, står sterkere når den først rammer dem."
    ],
    "wordCount": 484,
    "glossary": [
      { "word": "krisekommunikasjon", "translation": "a comunicação de crise" },
      { "word": "omdømmehåndtering", "translation": "a gestão de reputação" },
      { "word": "beredskapsplanene", "translation": "os planos de contingência" },
      { "word": "definisjonsmakten", "translation": "o poder de definição (da narrativa)" },
      { "word": "talspersoner", "translation": "os porta-vozes" },
      { "word": "bortforklaringer", "translation": "as desculpas evasivas" },
      { "word": "pressestrategier", "translation": "as estratégias de imprensa" },
      { "word": "uredelige", "translation": "desonestas" }
    ],
    "targetWords": ["krisekommunikasjon", "åpenhet", "omdømmehåndtering", "tillit", "beredskapsplanene", "omdømme"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva er avgjørende i de første timene etter en krise?",
        "options": [
          "Hvordan publikum vurderer organisasjonens troverdighet og handlekraft",
          "Hvor mange pressemeldinger som sendes ut samme dag",
          "Om aksjekursen stiger i løpet av ettermiddagen",
          "Hvilken advokat som uttaler seg først i mediene"
        ],
        "correctIndex": 0,
        "explanation": "De første timene etter en krise er avgjørende for hvordan publikum vurderer organisasjonens troverdighet og handlekraft i håndteringen."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor økte selskapets troverdighet etter oljeutslippet?",
        "options": [
          "Fordi selskapet nektet for alle feil i beredskapen",
          "Fordi selskapet tok ansvar og erkjente feilene offentlig",
          "Fordi pressen fikk strengere sensurregler etter hendelsen",
          "Fordi oppryddingen ble avsluttet samme dag som utslippet"
        ],
        "correctIndex": 1,
        "explanation": "Troverdigheten økte da selskapet tok ansvar, stilte seg tilgjengelig og erkjente feilene i beredskapsplanene sine offentlig for alle."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «omdømmehåndtering» i teksten?",
        "options": [
          "Å kjøpe reklameplass i store medier",
          "Å bygge langsiktig tillit gjennom konsistent handling",
          "Å sensurere negative omtaler på internett",
          "Å bytte navn på selskapet etter en krise"
        ],
        "correctIndex": 1,
        "explanation": "Omdømmehåndtering består i å bygge langsiktig tillit gjennom konsistent handling, ikke gjennom kortsiktige pressestrategier alene i krisetider."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare krisekommunikasjon og omdømmehåndtering gjennom åpenhet og beredskap",
          "Å kritisere alle virksomheter for dårlig håndtering av kriser",
          "Å bevise at sosiale medier alltid forverrer kriser",
          "Å beskrive hvordan en beredskapsplan skrives trinnvis"
        ],
        "correctIndex": 0,
        "explanation": "Teksten følger oljeutslippet og klassesimuleringen for å vise hvordan åpenhet og empatisk presisjon bevarer tillit i kriser."
      }
    ]
  },
  "nb-c1-26": {
    "title": "Språkpolitikk, domenetap og norske avløserord",
    "titlePt": "Språkpolitikk, domenetap og norske avløserord",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Språkpolitikk handler om hvilke normer og tiltak samfunnet vedtar for å sikre språket på alle områder av livet. Domenetap beskriver prosessen der engelsk overtar funksjoner som tidligere tilhørte norsk i forskning og høyere utdanning. Når forelesninger på universiteter holdes på engelsk, svekkes norsk som fagspråk for neste generasjon av akademikere. Språkrådet arbeider derfor med å utvikle norske avløserord for nye engelske uttrykk i teknologi og samfunnsliv. Målet er at norsk skal forbli et fullverdig språk for vitenskap, forvaltning og dagligliv i framtiden.",
      "Avløserord som «smittevern» og «skjermtid» viser hvordan norsk kan skape egne uttrykk for nye fenomener. «E-post» har erstattet eldre lånord, mens «weekend» fortsatt konkurrerer med «helg» i dagligtalen blant unge nordmenn. Henrik bemerker at noen avløserord vinner frem raskt, mens andre forblir kunstige og lite brukte i praksis. Ingrid svarer at språkbrukerne til slutt avgjør hvilke ord som lever videre i talespråket over tid. Derfor må rådets forslag observeres opp mot faktisk bruk i medier og samtaler. Utbredelsen avhenger av at ordet oppleves nyttig og naturlig for brukerne i skole, arbeid og fritid.",
      "I høyere utdanning diskuteres om engelskspråklige studier er nødvendig for å tiltrekke seg internasjonale studenter og forskere. Universiteter opplever press fra rankingsystemer som belønner publikasjoner på engelsk i prestisjetunge tidsskrifter globalt. Likevel krever norsk lov at fagterminologi utvikles på bokmål og nynorsk for studenter i profesjonsutdanningene nasjonalt. Sofie bemerker at fagspråk på norsk er avgjørende for at leger og lærere kan kommunisere presist med pasienter og elever. Læreren forklarte at domenetap derfor ikke bare er et språkspørsmål, men også et demokratispørsmål for innbyggerne. Når fagord mangler på norsk, tvinges praktikere til å låne engelske termer i sin daglige kommunikasjon med publikum.",
      "Mediene spiller en nøkkelrolle i språkets utvikling gjennom ordvalg i overskrifter, programmer og sosiale medier hver dag. Engelsk påvirker ungdomsspråket gjennom spill, musikk og plattformer der fornorsking av lånord skjer i høyt tempo hele tiden. Samtidig skaper kunstnere nye norske uttrykk som spres via serier og viser med stor rekkevidde i befolkningen. På kurset samlet elevene eksempler på avløserord fra egne medievaner og diskuterte hvilke som fungerte best. Øvelsen viste at språkpolitikk ikke bare vedtas av råd, men leves av brukerne hver eneste dag. Ungdomsspråkets lånord viser at fornorsking skjer nedenfra gjennom bruk, ikke bare ovenfra gjennom vedtak og råd.",
      "Framtidens norsk vil preges av kontakten med engelsk på måter ingen kan forutsi fullstendig i dag. Målet for språkpolitikken er ikke å stenge engelsk ute, men å sikre at norsk beholder funksjoner i alle samfunnsområder. Ingrid konkluderer med at avløserord er et verktøy, ikke en garanti for språkets overlevelse på lengre sikt. Henrik tilføyde at bevisste brukere bidrar mest ved å velge norsk der det er naturlig og presist å gjøre det. Slik blir språkvalg i hverdagen en del av den langsiktige kampen mot domenetap i Norge. Språkpolitikkens suksess måles derfor i klasserom, redaksjoner og laboratorier, ikke bare i dokumenter fra rådene."
    ],
    "wordCount": 478,
    "glossary": [
      { "word": "språkpolitikk", "translation": "a política linguística" },
      { "word": "domenetap", "translation": "a perda de domínios" },
      { "word": "avløserord", "translation": "as palavras substitutas" },
      { "word": "fagspråk", "translation": "a linguagem especializada" },
      { "word": "terminologi", "translation": "a terminologia" },
      { "word": "fornorsking", "translation": "a norueguização" },
      { "word": "overlevelse", "translation": "a sobrevivência" },
      { "word": "plattformer", "translation": "as plataformas" }
    ],
    "targetWords": ["språkpolitikk", "domenetap", "avløserord", "norsk", "engelsk", "Språkrådet"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva beskriver begrepet domenetap?",
        "options": [
          "At norsk mister funksjoner til engelsk i fag og utdanning",
          "At dialekter forsvinner fra små bygder i landet",
          "At bokmål og nynorsk slås sammen til én form",
          "At studenter slutter å lære fremmedspråk på skolen"
        ],
        "correctIndex": 0,
        "explanation": "Domenetap beskriver prosessen der engelsk overtar funksjoner som tidligere tilhørte norsk i forskning og høyere utdanning nasjonalt."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor avgjør språkbrukerne til slutt avløserordenes skjebne?",
        "options": [
          "Fordi Språkrådet pålegger alle å bruke forslagene",
          "Fordi ord lever videre i talespråket gjennom faktisk bruk over tid",
          "Fordi mediene sensurerer alle andre ord i overskrifter",
          "Fordi ordbøker trykker nye ord uten vurdering av bruken"
        ],
        "correctIndex": 1,
        "explanation": "Ingrid svarer at språkbrukerne til slutt avgjør hvilke ord som lever videre i talespråket over tid i samfunnet."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «avløserord» i Språkrådets arbeid?",
        "options": [
          "Engelske ord som erstatter gamle dialektord",
          "Norske uttrykk laget for å erstatte nye lånord",
          "Ord som politiets avløserordninger bruker internt",
          "Feilstavede ord elevene må rette i tekster"
        ],
        "correctIndex": 1,
        "explanation": "Språkrådet utvikler norske avløserord for nye engelske uttrykk, altså norske uttrykk laget for å erstatte lånord i bruken."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å drøfte språkpolitikk, domenetap og avløserord i norsk språkutvikling",
          "Å forby all bruk av engelsk i norske universiteter",
          "Å bevise at norsk er truet av utryddelse snart",
          "Å annonsere Språkrådets nye ordlister for publikum"
        ],
        "correctIndex": 0,
        "explanation": "Teksten knytter universitetsengelsk og ungdomsspråk til avløserord som verktøy for å bevare norsk i alle samfunnsområder."
      }
    ]
  },
  "nb-c1-27": {
    "title": "Strafferett, rehabilitering og konfliktråd",
    "titlePt": "Strafferett, rehabilitering og konfliktråd",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Strafferetten skal ivareta samfunnets behov for trygghet samtidig som den respekterer den dømtes menneskeverd og rettssikkerhet. Soning i Norge er organisert etter rehabiliteringsidealet, der fengselstiden skal forberede den domfelte på et liv uten kriminalitet. Utdanning, arbeidstrening og behandling for rusavhengighet er sentrale tilbud i norske fengsler og i friomsorgen. Målet er at færre skal vende tilbake til kriminalitet etter løslatelse og på nytt skade andre mennesker. Forskning viser at tett oppfølging etter soning reduserer tilbakefallet betydelig sammenlignet med løslatelse uten støtte. Oppfølgingen krever samarbeid mellom kriminalomsorgen, kommunen og frivillige organisasjoner i lokalsamfunnet etter løslatelsen.",
      "Konfliktrådet tilbyr mekling mellom fornærmede og lovbryter i saker der begge parter ønsker å møtes og snakke sammen. Prosessen gir den fornærmede mulighet til å stille spørsmål og uttrykke konsekvensene av handlingen direkte til gjerningspersonen. Lovbryteren får anledning til å ta ansvar, unnskylde seg og foreslå hvordan skaden kan rettes opp i ettertid. Ingrid, som arbeider i konfliktrådet, forteller at mange møter ender med oppriktige unnskyldninger og avtaler om erstatning. Henrik bemerker at slik gjenopprettende rettferdighet kan utfylle domstolens straff i mindre alvorlige saker om kriminalitet. Møtene kan dermed bøte på skader som en ordinær rettssak sjelden reparerer fullt ut for ofrene.",
      "Norsk kriminalomsorg bygger på normalitetsprinsippet, som innebærer at livet inne skal ligne livet ute så langt sikkerheten tillater. Innslåste dører og grå uniformer er erstattet med sivile klær, egne rom og meningsfulle aktiviteter i hverdagen. Likevel debatteres det om straffen er tilstrekkelig streng til å ha avskrekkende virkning på nye lovbrudd. Sofie bemerker at trygghet for ofrene må veies tungt mot håpet om at lovbryteren kan endre atferd varig. Læreren forklarte at legitimiteten til straffen hviler på balansen mellom rettferdighet og human behandling. Rettssikkerheten ivaretas gjennom klageadgang og kontroll av soningsforholdene av uavhengige tilsynsorganer i staten.",
      "Strafferettens debatt handler også om forebygging, der tidlig innsats mot ungdomskriminalitet regnes som mest effektivt samfunnsmessig. Politiet, barnevernet og skolen samarbeider om ungdommer i risikosonen før lovbruddene eskalerer til alvorlige handlinger. Mentorer og fritidstilbud gir alternativer til miljøer der kriminalitet fremstår som eneste vei til status og inntekt. På kurset diskuterte klassen hvor grensen går mellom kontroll og tillit i arbeidet med utsatt ungdom i lokalsamfunnet. Begge sider ble enige om at straff alene sjelden endrer livsløp, men at konsekvenser må være tydelige og forutsigbare. Forebyggingen lykkes best når voksne rundt ungdommen viser omsorg og setter grenser med respekt og konsekvens.",
      "Framtidens kriminalomsorg vil måtte håndtere nye former for kriminalitet, fra nettkriminalitet til organisert gjengvirksomhet i byene. Rehabilitering må tilpasses rusavhengighet, psykiske lidelser og traumer som ofte ligger bak gjentatt kriminalitet hos enkeltpersoner. Ingrid konkluderer med at et human strafferettsystem måles på om det gjør samfunnet tryggere over tid. Henrik tilføyde at konfliktrådets møter viser at rettferdighet også kan bety å gjenopprette relasjoner og tillit. Slik forenes straff, omsorg og ansvar i et system som strekker seg utover selve soningen i fengselet. Slik kan straffen både verne samfunnet og gi den dømte en reell sjanse til et nytt liv etterpå."
    ],
    "wordCount": 492,
    "glossary": [
      { "word": "rehabiliteringsidealet", "translation": "o ideal de reabilitação" },
      { "word": "konfliktrådet", "translation": "o conselho de conflitos" },
      { "word": "gjenopprettende rettferdighet", "translation": "a justiça restaurativa" },
      { "word": "normalitetsprinsippet", "translation": "o princípio da normalidade" },
      { "word": "kriminalomsorg", "translation": "a administração penal" },
      { "word": "tilbakefallet", "translation": "a reincidência" },
      { "word": "lovbryteren", "translation": "o infrator" },
      { "word": "fornærmede", "translation": "a vítima" }
    ],
    "targetWords": ["strafferetten", "rehabilitering", "konfliktrådet", "soning", "tilbakefall", "gjenopprettende"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva er målet med rehabilitering i norske fengsler?",
        "options": [
          "At færre vender tilbake til kriminalitet etter løslatelse",
          "At soningen varer så lenge som mulig for alle",
          "At lovbryteren mister all kontakt med familien sin",
          "At straffens avskrekking erstatter all behandling"
        ],
        "correctIndex": 0,
        "explanation": "Målet er at færre skal vende tilbake til kriminalitet etter løslatelse og på nytt skade andre mennesker i samfunnet."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor møtes fornærmede og lovbryter i konfliktrådet?",
        "options": [
          "For at domstolen skal spare tid i rettssaker",
          "For at fornærmede kan stille spørsmål og lovbryter ta ansvar",
          "Fordi begge parter krever straff utenfor fengsel",
          "Fordi mekling er obligatorisk i alle straffesaker"
        ],
        "correctIndex": 1,
        "explanation": "Konfliktrådet gir fornærmede mulighet til å stille spørsmål direkte, mens lovbryteren får anledning til å ta ansvar og unnskylde seg."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «normalitetsprinsippet» i kriminalomsorgen?",
        "options": [
          "At alle innsatte behandles helt likt uavhengig av behov",
          "At livet inne skal ligne livet ute så langt sikkerheten tillater",
          "At fengsler skal drives som vanlige sykehus i landet",
          "At straff alltid skal være mildest mulig i alle saker"
        ],
        "correctIndex": 1,
        "explanation": "Normalitetsprinsippet innebærer at livet inne skal ligne livet ute så langt sikkerheten tillater, med sivile klær og meningsfulle aktiviteter."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare norsk strafferett med rehabilitering og konfliktrådets gjenopprettende prosesser",
          "Å overbevise leseren om at straff alene endrer livsløp",
          "Å kritisere fengsler for å være for behagelige for innsatte",
          "Å beskrive hvordan en mekling i konfliktrådet foregår trinnvis"
        ],
        "correctIndex": 0,
        "explanation": "Teksten knytter soning og rehabilitering til konfliktrådets møter og forebygging av ungdomskriminalitet i samfunnet."
      }
    ]
  },
  "nb-c1-28": {
    "title": "Arktis, Svalbardtraktaten og sikkerhetspolitikk",
    "titlePt": "Arktis, Svalbardtraktaten og sikkerhetspolitikk",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Arktis har blitt et sentralt område i internasjonal sikkerhetspolitikk etter hvert som isen smelter og havområdene åpnes. Svalbardtraktaten av 1920 gir Norge suverenitet over øygruppen, med forbud mot militære befestninger og krigshandlinger der. Samtidig har traktaten åpnet øyene for forskning, kulldrift og turisme fra mange land med tilknytning til stedet. Norge forvalter Svalbard med hensyn til miljø, sivil virksomhet og internasjonale forpliktelser overfor traktatstatene. Balansen mellom suverenitet og åpenhet preger norsk politikk på øyene gjennom hverdagsbeslutninger i Longyearbyen. Virksomheten på øyene er liten i skala, men symbolsk tung i forholdet mellom Norge og traktatstatene internasjonalt. Kunnskapen som samles inn på Svalbard, deles åpent med forskere over hele verden gjennom publiserte data og rapporter.",
      "Stormaktsspillingen i nordområdene har økt i omfang etter at Russland og Kina har vist større interesse for regionen. Forsvaret overvåker aktivitetene i Barentshavet og luftrommet nord for fastlandet med allierte partnere i NATO. Ingrid, som forsker på sikkerhetspolitikk, understreker at troverdig tilstedeværelse forebygger misforståelser mellom statene i nord. Henrik svarer at økonomiske interesser i fiskeri og energi også krever stabilitet og forutsigbarhet i farvannene rundt Svalbard. Begge er enige om at diplomati må ledsage militær beredskap for å unngå eskalering i regionen. Regelmessige øvelser og dialogkanaler reduserer risikoen for uhell som kan misforstås av nabostatene i nord.",
      "Klimaendringene åpner sjøveien over Polhavet, noe som forkorter avstanden mellom Europa og Asia betydelig for skipsfarten. Nye ruter gir muligheter for handel, men krever også beredskap for redningsaksjoner i krevende værforhold i nord. Kystvakten og redningstjenesten øver regelmessig på scenarier for ulykker med cruiseskip i isfylte farvann. Læreren forklarte at miljørisikoen øker proporsjonalt med trafikken i sårbare arktiske økosystemer langs kysten. Derfor diskuteres reguleringer for å verne naturen mens næringsinteressene ivaretas forsvarlig av myndighetene. Reguleringene må derfor forankres i folkeretten og i tett samarbeid med brukerne langs kysten av landet.",
      "Svalbard som forskningsarena tiltrekker vitenskapsfolk fra hele verden til studier av klima, isbreer og økosystemer i nord. Universitetets senter i Longyearbyen samarbeider med institusjoner i mange land om målinger over flere tiår i regionen. Forskernes arbeid gir Norge en stemme basert på kunnskap i internasjonale forhandlinger om Arktis og klima. Sofie bemerker at sivil tilstedeværelse på Svalbard også er en del av suverenitetshevdelsen i praksis hver dag. Henrik tilføyde at traktatens åpenhet for forskning styrker Norges legitimitet som forvalter av øygruppen internasjonalt.",
      "Sikkerhetspolitikken i Arktis handler til syvende og sist om å bevare stabilitet i et område med økende strategisk betydning. Norge må balansere allianser, traktatforpliktelser og miljøhensyn i beslutninger som fattes med blikket mot framtiden. Ingrid konkluderer med at kunnskap og sivil virksomhet er like viktige som militære kapasiteter i nordområdene. Henrik svarte at troverdighet bygges over tid gjennom forutsigbar adferd og respekt for avtalene som ligger til grunn. Slik blir Svalbard et møtested for vitenskap, diplomati og sikkerhetspolitikk i verdens nordligste region. Fremtiden i Arktis avhenger av at Norge kombinerer fast tilstedeværelse med respekt for internasjonale avtaler."
    ],
    "wordCount": 479,
    "glossary": [
      { "word": "Svalbardtraktaten", "translation": "o Tratado de Svalbard" },
      { "word": "suverenitet", "translation": "a soberania" },
      { "word": "nordområdene", "translation": "as áreas do norte" },
      { "word": "sjøveien", "translation": "a rota marítima" },
      { "word": "beredskap", "translation": "a prontidão" },
      { "word": "Kystvakten", "translation": "a Guarda Costeira" },
      { "word": "suverenitetshevdelsen", "translation": "a afirmação de soberania" },
      { "word": "traktatstatene", "translation": "os Estados do tratado" }
    ],
    "targetWords": ["Arktis", "Svalbardtraktaten", "suverenitet", "sikkerhetspolitikk", "nordområdene", "Longyearbyen"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva forbyr Svalbardtraktaten på øygruppen?",
        "options": [
          "All forskning og turisme på Svalbard",
          "Militære befestninger og krigshandlinger der",
          "Fiske og sjøfart i farvannene rundt øyene",
          "Norsk sivil administrasjon i Longyearbyen sentrum"
        ],
        "correctIndex": 1,
        "explanation": "Traktaten gir Norge suverenitet med forbud mot militære befestninger og krigshandlinger på Svalbard i strid med avtalen."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor øver kystvakten på redningsaksjoner i isfylte farvann?",
        "options": [
          "Fordi cruiseskip aldri seiler i Arktis om sommeren",
          "Fordi økende trafikk gir større miljø- og ulykkesrisiko i nord",
          "Fordi traktaten pålegger militære øvelser årlig der",
          "Fordi forskere på Svalbard krever evakuering hver vinter"
        ],
        "correctIndex": 1,
        "explanation": "Miljørisikoen øker med trafikken i sårbare arktiske økosystemer, og beredskapen øves på ulykker med cruiseskip i isfylte farvann."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «suverenitet» om Svalbard i traktaten?",
        "options": [
          "At øygruppen styres av FN gjennom traktaten",
          "Norges rett til å utøve statsmakt innenfor traktatens rammer",
          "At alle land kan bygge militærbaser der fritt",
          "At forskere eier grunnen der de har laboratorier"
        ],
        "correctIndex": 1,
        "explanation": "Traktaten gir Norge suverenitet over øygruppen, altså retten til å utøve statsmakt innenfor rammene traktaten fastsetter for virksomheten."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare Arktis og Svalbardtraktatens rolle i sikkerhetspolitikk og forskning",
          "Å overbevise leseren om å reise på cruise til Svalbard",
          "Å kritisere Russland og Kina for interessen i nordområdene",
          "Å beskrive hvordan en redningsaksjon i is gjennomføres"
        ],
        "correctIndex": 0,
        "explanation": "Teksten knytter traktatens suverenitet til stormaktsspilling, sjøveier og forskning som elementer i nordlig sikkerhetspolitikk."
      }
    ]
  },
  "nb-c1-29": {
    "title": "Essayistikk, billedspråk og stilistisk spennvidde",
    "titlePt": "Essayistikk, billedspråk og stilistisk spennvidde",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Essayistikken er en fleksibel skriveform som beveger seg mellom personlig refleksjon og faglig analyse i samme tekst. Et godt essay utforsker et tema gjennom tanker, assosiasjoner og eksempler fremfor strenge krav til metode og dokumentasjon. Billedspråket gir essayisten et verktøy for å konkretisere abstrakte ideer i bilder leseren kan leve seg inn i. Metaforer om reiser, hav og hus brukes ofte for å belyse menneskelige erfaringer på tvers av kulturer. Stilistisk spennvidde betyr at forfatteren behersker registre fra det nøkterne til det poetiske i samme verk.",
      "Norske essayister som Siri Hustvedt og Karl Ove Knausgård har vist hvordan det personlige kan åpne allmenne spørsmål. Deres tekster veksler mellom selvbiografiske scener og filosofiske betraktninger om minne, kropp og identitet i samfunnet. Henrik bemerker at essayets styrke ligger i stemmen, altså forfatterens særegne måte å tenke høyt på papiret. Ingrid svarer at billedspråket må bæres av presisjon, ellers blir teksten vag og pretensiøs for leseren å følge. Begge er enige om at essayet krever modenhet i både tenkning og språklig fremstilling over tid.",
      "På kurset skrev elevene korte essay der de måtte kombinere et konkret bilde med en abstrakt tanke i teksten. Sofie brukte bildet av en pappa som reparerer en gammel sykkel for å skrive om tålmodighet og overføring av kunnskap. Læreren forklarte at gode metaforer er presise, ikke bare vakre, og at de tåler å granskes av leseren nøye. Klassen diskuterte hvordan et sterkt bilde kan forankre et resonnement som ellers ville blitt for abstrakt alene. Etterpå omskrev elevene tekstene sine med blikket rettet mot bildenes funksjon i argumentasjonen. Bildenes presisjon avgjør dermed om essayet oppleves som innsiktsfullt eller kun som stemningsfullt i leserens vurdering.",
      "Essayistikken står i spenningsforhold til akademisk prosa, der dokumentasjon og nøytralitet veier tyngre enn stemme og billedbruk. Likevel låner forskere essayets grep når de skal formidle kompleks kunnskap til allmennheten i bøker og kronikker. Billedspråket kan da gjøre abstrakte teorier tilgjengelige uten å forflate innholdet i fremstillingen for leseren. Læreren understreket at balansen mellom personlig stemme og faglig troverdighet er essayets kunstneriske kjerne i sjangeren. Elevene ble enige om at spennvidden krever disiplin, ikke bare frihet til å assosiere fritt i teksten.",
      "Framtidens essayistikk vil utfordres av digitale formater der korte tekster konkurrerer om oppmerksomheten i sosiale medier. Langformen krever tid fra leseren, noe som gjør essayets belønning særlig verdsatt av dem som tar seg tid til fordypning. Ingrid konkluderer med at billedspråket er essayets minne, det leseren husker lenge etter at argumentene er glemt. Henrik tilføyde at stilistisk spennvidde er et tegn på språklig modenhet som utvikles gjennom lesing og skriving over år. Slik forblir essayet en levende form for tenkning på norsk i møte med nye medier og generasjoner. Essayets overlevelse vitner om et vedvarende behov for tekster som tenker langsomt i en akselerert medieverden."
    ],
    "wordCount": 462,
    "glossary": [
      { "word": "essayistikk", "translation": "a ensaística" },
      { "word": "billedspråk", "translation": "a linguagem figurada" },
      { "word": "metaforer", "translation": "as metáforas" },
      { "word": "stilistisk spennvidde", "translation": "a amplitude estilística" },
      { "word": "assosiasjoner", "translation": "as associações" },
      { "word": "pretensiøs", "translation": "pretensioso" },
      { "word": "dokumentasjon", "translation": "a documentação" },
      { "word": "fordypning", "translation": "o aprofundamento" }
    ],
    "targetWords": ["essayistikk", "billedspråk", "metaforer", "stilistisk spennvidde", "stemme", "registre"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva kjennetegner essayets form ifølge teksten?",
        "options": [
          "Strenge krav til metode og dokumentasjon",
          "Fri bevegelse mellom refleksjon og analyse med personlig stemme",
          "Kun korte setninger uten billedspråk i teksten",
          "Obligatorisk fotnotesystem som i akademiske avhandlinger"
        ],
        "correctIndex": 1,
        "explanation": "Essayistikken beveger seg fritt mellom personlig refleksjon og faglig analyse, uten strenge krav til metode og dokumentasjon som i akademisk prosa."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor må billedspråket bæres av presisjon ifølge Ingrid?",
        "options": [
          "Fordi vakre bilder alltid imponerer lesere mest",
          "Ellers blir teksten vag og pretensiøs for leseren å følge",
          "Fordi læreren forbyr metaforer i elevenes tekster",
          "Fordi essayets styrke kun ligger i stemmen alene"
        ],
        "correctIndex": 1,
        "explanation": "Ingrid svarer at billedspråket må bæres av presisjon, ellers blir teksten vag og pretensiøs for leseren å følge i resonnementet."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «stilistisk spennvidde» hos en forfatter?",
        "options": [
          "Å kun skrive i ett nøkternt register hele tiden",
          "Å beherske registre fra det nøkterne til det poetiske",
          "Å unngå alle former for billedspråk i teksten",
          "Å kopiere stilen til andre essayister nøyaktig"
        ],
        "correctIndex": 1,
        "explanation": "Stilistisk spennvidde betyr at forfatteren behersker registre fra det nøkterne til det poetiske i samme verk, avhengig av formål og stoff."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å forklare essayistikkens billedspråk og stilistiske spennvidde som sjanger",
          "Å bevise at essay er bedre enn akademisk prosa alltid",
          "Å annonsere nye bøker av Hustvedt og Knausgård",
          "Å kritisere korte tekster i sosiale medier sterkt"
        ],
        "correctIndex": 0,
        "explanation": "Teksten følger essayets stemme og metaforer fra klasseøvelsen til fagformidling og digitale formater i dagens medielandskap."
      }
    ]
  },
  "nb-c1-30": {
    "title": "C1-syntese: tverrfaglig symposium og full beherskelse av norsk",
    "titlePt": "C1-syntese: tverrfaglig symposium og full beherskelse av norsk",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Et tverrfaglig symposium samler forskere fra ulike disipliner for å belyse et felles tema fra flere perspektiver samtidig. Temaet for årets symposium var hvordan kunstig intelligens endrer arbeidslivet, med innlegg fra jus, økonomi og sosiologi. Deltakerne måtte mestre fagterminologi fra egne felt og formidle den presist til kolleger utenfor disiplinen i salen. Full beherskelse av norsk innebærer å veksle mellom bokmål og nynorsk, formelt og uformelt register etter situasjonen. Slike arenaer stiller de høyeste kravene til språklig presisjon og argumentativ klarhet i offentligheten. Slike arenaer viser kursets hensikt bedre enn noen eksamen alene kan dokumentere overfor omverdenen.",
      "Morgenens første innlegg presenterte juridiske utfordringer ved algoritmiske beslutninger i forvaltningen og næringslivet. Foredragsholderen brukte uttrykk som rettssikkerhet og etterprøvbarhet med definisjoner som publikum kunne følge i notatene sine. Deretter beskrev en økonom hvordan automatisering endrer produktivitet og sysselsetting i ulike bransjer over tid. Ingrid bemerket at overgangen var sømløs takket være presise henvisninger mellom innleggene fra de ulike fagene. Slik bygges et felles begrepsapparat som gjør tverrfaglig samtale mulig uten misforståelser underveis.",
      "Ettermiddagen viet salen til debatt om etikk og ansvar i utviklingen av ny teknologi for samfunnet. Sosiologen pekte på hvordan digitale verktøy kan forsterke ulikhet dersom tilgangen fordeles ujevnt i befolkningen. Henrik, som deltok som studentobservatør, noterte seg spørsmålene han ville stille i plenum etter pausen. Da ordet ble gitt til publikum, svarte han med en nyansert kommentar om opplæringens rolle i omstillingen. Læreren roste ham fordi innlegget kombinerte faglig tyngde med klar, muntlig fremstilling for salen.",
      "Symposiets avsluttende panel samlet alle innledere til en drøfting av hva full språklig beherskelse betyr i praksis. En lingvist understreket betydningen av å mestre sjangerforskjeller, fra fagartikkel til debattinnlegg og muntlig formidling. Sofie bemerket at studentene gjennom kurset hadde øvd på nettopp denne variasjonen i skriftlige og muntlige oppgaver. Panelet ble enige om at norsk på C1-nivå krever evnen til å tenke kritisk og uttrykke seg presist samtidig i alle sammenhenger. Slik ble symposiet en levende demonstrasjon av kompetansen kurset hadde sikte på å utvikle.",
      "Etter symposiet møttes deltakerne til uformell samtale i foajeen der kontakter og ideer ble utvekslet på tvers av faggrensene. Ingrid konkluderer med at full beherskelse av norsk ikke er et endepunkt, men en praksis som vedlikeholdes daglig. Henrik svarte at tverrfaglige møter tvinger en til å forklare det selvsagte i eget fag med nye ord og bilder. Begge ble enige om at reisen mot språklig modenhet fortsetter i arbeidslivet og i videre studier etter kurset. Varige nettverk fra symposiet kan dessuten åpne dører til samarbeid på tvers av fag i årene framover. Symposiet ble dermed både en avslutning og en begynnelse på en livslang samtale om språkets muligheter. Dermed avsluttes kurset ikke med et punktum, men med en invitasjon til fortsatt språklig mestring i livet."
    ],
    "wordCount": 457,
    "glossary": [
      { "word": "symposium", "translation": "o simpósio" },
      { "word": "tverrfaglig", "translation": "interdisciplinar" },
      { "word": "fagterminologi", "translation": "a terminologia especializada" },
      { "word": "begrepsapparat", "translation": "o aparato conceitual" },
      { "word": "full beherskelse", "translation": "o domínio pleno" },
      { "word": "innleggene", "translation": "as apresentações" },
      { "word": "panel", "translation": "o painel" },
      { "word": "foajeen", "translation": "o foyer" }
    ],
    "targetWords": ["symposium", "tverrfaglig", "full beherskelse av norsk", "fagterminologi", "disipliner", "begrepsapparat"],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Hva var temaet for årets symposium?",
        "options": [
          "Hvordan oljeprisen påvirker norsk økonomi",
          "Hvordan kunstig intelligens endrer arbeidslivet",
          "Hvordan nynorsk skal reformeres i skolen",
          "Hvordan fjordenes økosystemer kan reddes"
        ],
        "correctIndex": 1,
        "explanation": "Temaet for symposiet var hvordan kunstig intelligens endrer arbeidslivet, med innlegg fra jus, økonomi og sosiologi blant annet."
      },
      {
        "kind": "inference",
        "prompt": "Hvorfor roste læreren Henriks innlegg til publikum?",
        "options": [
          "Fordi han spurte om pausen i programmet",
          "Fordi innlegget kombinerte faglig tyngde med klar muntlig fremstilling",
          "Fordi han satt i paneldebatten på scenen",
          "Fordi han noterte flittig under hele symposiet"
        ],
        "correctIndex": 1,
        "explanation": "Læreren roste Henrik fordi innlegget kombinerte faglig tyngde med klar muntlig fremstilling for salen under debatten om etikk."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Hva betyr «begrepsapparat» i symposiets samtale?",
        "options": [
          "Et teknisk apparat for målinger i laboratoriet",
          "Et felles begrepssett som gjør tverrfaglig samtale mulig",
          "En liste over deltakernes navn og titler",
          "Et maskineri for trykking av programmet"
        ],
        "correctIndex": 1,
        "explanation": "Slik bygges et felles begrepsapparat som gjør tverrfaglig samtale mulig uten misforståelser underveis i diskusjonene på symposiet."
      },
      {
        "kind": "purpose",
        "prompt": "Hva er hovedformålet med teksten?",
        "options": [
          "Å vise C1-syntese gjennom et tverrfaglig symposium om kunstig intelligens og arbeidsliv",
          "Å overbevise leseren om å slutte å studere sosiologi",
          "Å annonsere neste års symposium for nye deltakere",
          "Å bevise at bokmål er bedre enn nynorsk i debatter"
        ],
        "correctIndex": 0,
        "explanation": "Teksten følger symposiet fra juridiske innlegg til avsluttende panel og viser full beherskelse av norsk i praksis."
      }
    ]
  },
};
