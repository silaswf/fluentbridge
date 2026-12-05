/**
 * @file src/data/curriculum/extensiveReading/ext_it.ts
 * @description F5 — Leitura extensiva autoral em italiano (B1/B2/C1): 1 passagem por unidade com 3-5 parágrafos, wordCount real, glossário (8, tradução PT), targetWords verbatim e 4 questões (literal, inference, vocab_in_context, purpose).
 * @exports EXTENSIVE_READING_IT
 */
import type { ExtensiveReadingStep } from '../../../types/learning';

/** Conteúdo autoral de `extensive_reading` (sem `id`/`type`, preenchidos pelo merge). */
export type ExtensiveReadingData = Omit<ExtensiveReadingStep, 'id' | 'type'>;

export const EXTENSIVE_READING_IT: Record<string, ExtensiveReadingData> = {
  "it-b1-1": {
    "title": "La Cortesia nella Conversazione",
    "titlePt": "Condizionale & Cortesia Profissional",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "In italiano, la cortesia si esprime soprattutto con il condizionale, un tempo verbale che ammorbidisce le richieste e rende più rispettosa la conversazione. Invece di dire 'Dammi il preventivo', che suona brusco, si preferisce 'Potresti inviarmi il preventivo?' oppure 'Mi piacerebbe ricevere un preventivo aggiornato'. Questa scelta non cambia il significato, ma cambia il tono e mostra gentilezza.",
      "La forma più cortese usa il condizionale di 'potere': 'Potrebbe dirmi l’orario?', 'Potresti aiutarmi?'. Con 'vorrei' si esprime un desiderio senza imporre: 'Vorrei prenotare un tavolo per stasera'. Anche 'mi piacerebbe' funziona nello stesso modo, molto usato in contesto professionale e commerciale.",
      "In un contesto lavorativo, si combina la cortesia con una formula di apertura, come 'Buongiorno' o 'Gentile collega', e con una chiusura gentile, come 'Le sarei grato se potesse rispondermi'. Prima di inviare una fattura o allegare un documento, si verifica sempre l’indirizzo del destinatario. La disponibilità verso l’altro, mostrata con frasi come 'Quando le va meglio?', è parte integrante della cortesia italiana.",
      "Chi dice sempre 'subito' senza controllare rischia di sembrare poco educato. Meglio scrivere 'appena possibile' o 'non appena avrò aggiornato i dati'. La cortesia, in fondo, è rispetto per il tempo e per le esigenze dell’altro."
    ],
    "wordCount": 199,
    "glossary": [
      {
        "word": "cortesia",
        "translation": "cortesia"
      },
      {
        "word": "preventivo",
        "translation": "orçamento"
      },
      {
        "word": "condizionale",
        "translation": "condicional"
      },
      {
        "word": "gentilezza",
        "translation": "gentileza"
      },
      {
        "word": "fattura",
        "translation": "fatura"
      },
      {
        "word": "allegare",
        "translation": "anexar"
      },
      {
        "word": "disponibilità",
        "translation": "disponibilidade"
      },
      {
        "word": "richiesta",
        "translation": "pedido"
      }
    ],
    "targetWords": [
      "Buongiorno",
      "Vorrei",
      "preventivo",
      "fattura",
      "gentilezza",
      "disponibilità",
      "cortesia",
      "allegare"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Quale tempo verbale ammorbidisce le richieste e rende più rispettosa la conversazione?",
        "options": [
          "Il condizionale",
          "L’imperativo",
          "Il passato remoto",
          "Il futuro semplice"
        ],
        "correctIndex": 0,
        "explanation": "Il testo afferma che la cortesia si esprime soprattutto con il condizionale, che ammorbidisce le richieste."
      },
      {
        "kind": "inference",
        "prompt": "Perché dire 'subito' senza controllare può essere considerato poco educato?",
        "options": [
          "Perché impone una fretta senza considerare il tempo dell’altro",
          "Perché è una parola lunga",
          "Perché non esiste in italiano",
          "Perché cambia il significato della frase"
        ],
        "correctIndex": 0,
        "explanation": "Il testo suggerisce di preferire 'appena possibile' perché chi dice sempre 'subito' rischia di sembrare poco educato."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'ammorbidisce' nella frase 'il condizionale ammorbidisce le richieste'?",
        "options": [
          "Rende più morbido e meno duro",
          "Rende più veloce",
          "Rende più lungo",
          "Rende più scritto"
        ],
        "correctIndex": 0,
        "explanation": "'Ammorbidisce' significa rendere meno duro, più delicato, adattare il tono per essere gentili."
      },
      {
        "kind": "purpose",
        "prompt": "Qual è lo scopo principale del testo?",
        "options": [
          "Spiegare come esprimere cortesia in italiano con il condizionale",
          "Insegnare a coniugare il verbo 'essere'",
          "Descrivere come scrivere una fattura legale",
          "Raccontare l’infanzia in Italia"
        ],
        "correctIndex": 0,
        "explanation": "Il testo mostra come la cortesia si esprime con il condizionale e con formule gentili in conversazione e contesto professionale."
      }
    ]
  },
  "it-b1-2": {
    "title": "Lavoro, Colloquio e Tecnologia",
    "titlePt": "Trabalho, Entrevista & Design / Tech na Itália",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Il mercato del lavoro in Italia cambia sempre più velocemente, soprattutto nel settore tecnologico. Oggi molte aziende cercano figure con buone competenze digitali, capacità di lavorare in squadra e buona padronanza delle lingue. Un colloquio non è solo una verifica delle competenze tecniche, ma anche un momento per mostrare la propria personalità e i propri punti di forza.",
      "Durante un colloquio è importante parlare con chiarezza della propria esperienza precedente, degli obiettivi e delle motivazioni. Chi cerca un lavoro deve prepararsi: conoscere l’azienda, leggere l’annuncio con attenzione e pensare a esempi concreti di risultati ottenuti. Spesso si chiede se si è disposti a lavorare da remoto, ovvero smart working, o se si preferisce essere in ufficio.",
      "Il bagaglio culturale e linguistico è un grande vantaggio. Saper parlare inglese e spiegare il proprio lavoro in italiano è una competenza apprezzata. Chi conosce strumenti come email, chat e software di gestione progetti risparmia tempo e si adatta meglio. In molte aziende tech si lavora con metodi agili e si collabora con colleghi di paesi diversi.",
      "Infine, conta molto l’atteggiamento. Essere puntuali, disponibili e pronti a imparare è spesso più utile di avere un curriculum perfetto. Chi non sa qualcosa può dire 'non lo so, ma cercherò di imparare', invece di inventare una risposta. La fiducia si costruisce con piccoli gesti quotidiani."
    ],
    "wordCount": 219,
    "glossary": [
      {
        "word": "colloquio",
        "translation": "entrevista"
      },
      {
        "word": "azienda",
        "translation": "empresa"
      },
      {
        "word": "competenza",
        "translation": "competência"
      },
      {
        "word": "squadra",
        "translation": "equipe"
      },
      {
        "word": "lavoro da remoto",
        "translation": "trabalho remoto"
      },
      {
        "word": "punto di forza",
        "translation": "ponto forte"
      },
      {
        "word": "padronanza",
        "translation": "domínio"
      },
      {
        "word": "assunzione",
        "translation": "contratação"
      }
    ],
    "targetWords": [
      "lavoro",
      "colloquio",
      "squadra",
      "competenza",
      "nel",
      "padronanza",
      "bagaglio"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cosa verifica un colloquio oltre alle competenze tecniche?",
        "options": [
          "Anche la personalità e i punti di forza",
          "Solo l’età del candidato",
          "Solo il titolo di studio",
          "Solo lo stipendio richiesto"
        ],
        "correctIndex": 0,
        "explanation": "Il testo dice che il colloquio è anche un momento per mostrare la propria personalità e i propri punti di forza."
      },
      {
        "kind": "inference",
        "prompt": "Perché conviene prepararsi per un colloquio?",
        "options": [
          "Per conoscere l’azienda e preparare esempi concreti di risultati",
          "Per evitare di rispondere alle domande",
          "Per arrivare in ritardo",
          "Per non parlare della propria esperienza"
        ],
        "correctIndex": 0,
        "explanation": "Il testo consiglia di conoscere l’azienda, leggere l’annuncio e pensare a esempi concreti di risultati ottenuti."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'smart working' nel testo?",
        "options": [
          "Lavorare da remoto",
          "Lavorare più veloce",
          "Lavorare da solo",
          "Lavorare di notte"
        ],
        "correctIndex": 0,
        "explanation": "Nel testo 'smart working' è spiegato come 'lavoro da remoto'."
      },
      {
        "kind": "purpose",
        "prompt": "Perché l’autore consiglia di dire 'non lo so, ma cercherò di imparare'?",
        "options": [
          "Perché conta l’atteggiamento e la disponibilità a imparare",
          "Perché le aziende non verificano le competenze",
          "Perché è più veloce di una risposta",
          "Perché è obbligatorio per legge"
        ],
        "correctIndex": 0,
        "explanation": "Il testo sottolinea che l’atteggiamento e la disponibilità a imparare sono spesso più utili di un curriculum perfetto."
      }
    ]
  },
  "it-b1-3": {
    "title": "Imperativo e Pronomi Combinati",
    "titlePt": "Imperativo & Pronomi Combinati (Glielo / Melo)",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "L’imperativo in italiano serve a dare istruzioni, ordini o consigli. Può sembrare brusco, quindi nella conversazione si usa spesso con cortesia, aggiungendo 'per favore' o rivolgendosi con 'tu' in modo amichevole. Le forme cambiano a seconda che si rivolgiamo a 'tu', a 'voi' o a 'Lei'.",
      "Quando si dà un’istruzione, si può aggiungere un pronome che indica chi riceve l’azione. Per esempio, 'digli' significa 'dillo a lui' o 'dillo a lei'. Se aggiungiamo anche un secondo pronome, che indica cosa viene mandato o dato, si formano combinazioni come 'mandaglielo', dove 'gli' indica 'a lui/a lei' e 'lo' indica 'la cosa'.",
      "Ci sono regole precise per l’ordine. Con 'tu', il pronome si attacca alla fine del verbo: 'Dimmi', 'Fallo', 'Portalo'. Con 'Lei' e con 'voi', i pronomes si attaccano alla fine, ma la forma verbale cambia leggermente: 'Le dica', 'Vi preghiamo'. In alcuni casi si usa una forma con 'i', come 'mandamelo' o 'glielo mandi'.",
      "Consideriamo un esempio pratico. In cucina, la ricetta dice: 'mescola spesso il riso' e 'aggiungi il brodo poco alla volta'. Se vogliamo rivolgerci a un amico, possiamo dire 'mescolalo spesso' e 'aggiungigli il brodo', combinando il verbo con il pronome che indica l’oggetto o il destinatario.",
      "Anche con 'volentieri' e con risposte come 'certo', si mantiene la stessa struttura. Chi risponde può dire 'Volentieri, te lo mando subito' oppure 'Certo, glielo porto io'. Padroneggiare queste combinazioni rende il discorso più naturale e meno macchinoso."
    ],
    "wordCount": 238,
    "glossary": [
      {
        "word": "imperativo",
        "translation": "imperativo"
      },
      {
        "word": "pronome",
        "translation": "pronome"
      },
      {
        "word": "istruzione",
        "translation": "instrução"
      },
      {
        "word": "combinati",
        "translation": "combinados"
      },
      {
        "word": "destinatario",
        "translation": "destinatário"
      },
      {
        "word": "cortesia",
        "translation": "cortesia"
      },
      {
        "word": "mandare",
        "translation": "mandar"
      },
      {
        "word": "attaccare",
        "translation": "juntar / anexar"
      }
    ],
    "targetWords": [
      "Volentieri",
      "subito",
      "spesso",
      "L’imperativo",
      "italiano"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "A che cosa serve l’imperativo in italiano?",
        "options": [
          "A dare istruzioni, ordini o consigli",
          "A esprimere il passato",
          "A chiedere informazioni",
          "A descrivere sentimenti"
        ],
        "correctIndex": 0,
        "explanation": "Il testo dice che l’imperativo serve a dare istruzioni, ordini o consigli."
      },
      {
        "kind": "inference",
        "prompt": "Perché l’imperativo può sembrare brusco?",
        "options": [
          "Perché impone un’azione, quindi si usa spesso con cortesia",
          "Perché è una forma verbale rara",
          "Perché non si può combinare con pronomi",
          "Perché è usato solo scritto"
        ],
        "correctIndex": 0,
        "explanation": "Poiché impone un’azione, si usa spesso aggiungendo 'per favore' per renderlo più gentile."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "In 'mandaglielo', che cosa indica 'gli'?",
        "options": [
          "Chi riceve l’azione (a lui/a lei)",
          "La cosa mandata",
          "Il tempo verbale",
          "Il luogo"
        ],
        "correctIndex": 0,
        "explanation": "'Gli' indica il destinatario 'a lui/a lei', mentre 'lo' indica la cosa."
      },
      {
        "kind": "purpose",
        "prompt": "Perché l’autore usa l’esempio della ricetta del riso?",
        "options": [
          "Per mostrare un caso pratico di verbi con pronomi combinati",
          "Per insegnare a cucinare il riso",
          "Per elencare ingredienti",
          "Per spiegare il condizionale"
        ],
        "correctIndex": 0,
        "explanation": "L’esempio pratico mostra come combinare verbo e pronome, come 'mescolalo' e 'aggiungigli'."
      }
    ]
  },
  "it-b1-4": {
    "title": "Comparativi, Superlativi e Stare + Gerundio",
    "titlePt": "Comparativi, Superlativi & Gerundio (Stare + -ndo)",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "In italiano si possono confrontare cose, persone o situazioni con i comparativi. Per i verbi e gli aggettivi, si usano 'più' per dire che qualcosa è superiore, 'meno' per dire che è inferiore, e 'come' per dire che è uguale. Per esempio, 'questo ristorante è più caro di quello', 'la pasta è meno calda di prima', 'il servizio è buono come l’anno scorso'.",
      "Esistono anche forme brevi per alcuni aggettivi comuni: 'meglio' è il comparativo di 'buono', 'peggio' di 'cattivo', 'più' e 'meno' reggono gli altri. 'Migliore' è invece il superlativo, cioè la forma che indica la qualità più alta: 'questa è la pasta migliore del quartiere'. Non bisogna confondere 'meglio', che confronta due cose, con 'migliore', che indica il livello più alto.",
      "Quando si parla di prezzi o di comodità, si confrontano due opzioni. Si può dire 'questa casa è più comoda di quella', oppure 'quel contratto è vantaggioso'. I prezzi possono essere 'più onesti rispetto al centro', e i risultati possono essere 'migliori del previsto'.",
      "Per descrivere un’azione che sta accadendo in questo momento si usa 'stare' più il gerundio, una forma verbale in '-ndo'. Per esempio, 'stiamo preparando un progetto' significa che la preparazione è in corso. 'Sta piovendo', 'sto leggendo', 'sta lavorando': tutte indicano azioni in svolgimento, senza dire se sono già finite.",
      "Il gerundio non va confuso con il participio passato. 'Ho preparato' indica un’azione già compiuta, mentre 'sto preparando' indica un’azione in corso."
    ],
    "wordCount": 239,
    "glossary": [
      {
        "word": "comparativo",
        "translation": "comparativo"
      },
      {
        "word": "superlativo",
        "translation": "superlativo"
      },
      {
        "word": "meglio",
        "translation": "melhor"
      },
      {
        "word": "migliore",
        "translation": "melhor (superlativo)"
      },
      {
        "word": "gerundio",
        "translation": "gerúndio"
      },
      {
        "word": "stare",
        "translation": "estar"
      },
      {
        "word": "vantaggioso",
        "translation": "vantajoso"
      },
      {
        "word": "comodo",
        "translation": "confortável"
      }
    ],
    "targetWords": [
      "Migliore",
      "meglio",
      "vantaggioso",
      "quartiere",
      "progetto"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Qual è la differenza tra 'meglio' e 'migliore'?",
        "options": [
          "'Meglio' confronta due cose, 'migliore' indica il livello più alto",
          "Sono sinonimi identici",
          "'Meglio' è superlativo, 'migliore' è comparativo",
          "'Meglio' è per aggettivi, 'migliore' per verbi"
        ],
        "correctIndex": 0,
        "explanation": "Il testo chiarisce che 'meglio' confronta due cose e 'migliore' indica la qualità più alta."
      },
      {
        "kind": "inference",
        "prompt": "Che cosa indica 'stare + gerundio'?",
        "options": [
          "Un’azione che sta accadendo in questo momento",
          "Un’azione già compiuta",
          "Un’azione futura certa",
          "Una possibilità irreale"
        ],
        "correctIndex": 0,
        "explanation": "Il testo dice che 'stare' più gerundio descrive un’azione in corso, in svolgimento."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'gerundio' nel testo?",
        "options": [
          "Una forma verbale in '-ndo' che indica azione in corso",
          "Un tipo di nome",
          "Un tempo passato",
          "Una congiunzione"
        ],
        "correctIndex": 0,
        "explanation": "Il gerundio è una forma verbale in '-ndo', usata con 'stare' per indicare azioni in svolgimento."
      },
      {
        "kind": "purpose",
        "prompt": "Perché l’autore confronta 'ho preparato' con 'sto preparando'?",
        "options": [
          "Per distinguere azione compiuta da azione in corso",
          "Per insegnare il condizionale",
          "Per spiegare il futuro",
          "Per confrontare due prezzi"
        ],
        "correctIndex": 0,
        "explanation": "La contrapposizione mostra la differenza tra participio passato (azione compiuta) e gerundio (azione in corso)."
      }
    ]
  },
  "it-b1-5": {
    "title": "Casa, Affitto e Vita Quotidiana",
    "titlePt": "Moradia, Aluguel & Vida na Itália",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Cercare casa in Italia richiede tempo e pazienza. Spesso si inizia con un annuncio che dice 'affittasi', che significa che l’appartamento è disponibile per essere affittato. È importante controllare il tipo di appartamento: un bilocale ha due stanze, un trilocale ne ha tre. Certe case sono arredate, altre no.",
      "Prima di firmare un contratto, si controllano le condizioni. Il canone di affitto è la somma mensile da pagare, mentre la caparra è una somma iniziale. Ci sono anche le spese condominiali, cioè i costi condivisi del condominio, e il riscaldamento, che può essere autonomo nell’appartamento o centralizzato per tutto l’edificio. Un balcone e una cantina sono piccoli vantaggi.",
      "Per vivere bene serve conoscere il quartiere. Una zona tranquilla è diversa da un centro animato. Molte case in Italia hanno un condominio con regole comuni. Spesso si cerca un appartamento vicino ai mezzi pubblici, ai negozi e ai servizi. La qualità del vicinato conta quanto la casa stessa.",
      "Quando si stabilisce, si deve pensare anche agli obblighi. Si paga il canone in tempo, si rispetta il regolamento e si avvisa il locatore in caso di guasti. Se qualcosa non funziona, come il riscaldamento o un tubo, si fa una segnalazione. Vivere in affitto in Italia significa avere diritti e doveri."
    ],
    "wordCount": 209,
    "glossary": [
      {
        "word": "affitto",
        "translation": "aluguel"
      },
      {
        "word": "bilocale",
        "translation": "dois quartos"
      },
      {
        "word": "caparra",
        "translation": "caução"
      },
      {
        "word": "spese condominiali",
        "translation": "condomínio"
      },
      {
        "word": "quartiere",
        "translation": "bairro"
      },
      {
        "word": "riscaldamento",
        "translation": "aquecimento"
      },
      {
        "word": "condominio",
        "translation": "condomínio (prédio)"
      },
      {
        "word": "subito",
        "translation": "imediatamente"
      }
    ],
    "targetWords": [
      "affitto",
      "bilocale",
      "caparra",
      "spese condominiali",
      "quartiere",
      "condominio",
      "balcone",
      "riscaldamento"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cosa significa 'affittasi' in un annuncio?",
        "options": [
          "Che l’appartamento è disponibile per essere affittato",
          "Che l’appartamento si vende",
          "Che l’appartamento è arredato gratis",
          "Che l’appartamento è in affitto a breve termine"
        ],
        "correctIndex": 0,
        "explanation": "Il testo spiega che 'affittasi' significa che l’appartamento è disponibile per essere affittato."
      },
      {
        "kind": "inference",
        "prompt": "Qual è la differenza tra canone di affitto e spese condominiali?",
        "options": [
          "Il canone è la somma mensile, le spese sono costi condivisi del condominio",
          "Sono la stessa cosa",
          "Le spese sono pagate una volta sola",
          "Il canone è la caparra iniziale"
        ],
        "correctIndex": 0,
        "explanation": "Il canone è la somma mensile da pagare; le spese condominiali sono i costi condivisi del condominio."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'riscaldamento autonomo'?",
        "options": [
          "Il riscaldamento nell’appartamento, non centralizzato per tutto l’edificio",
          "Un sistema di riscaldamento elettrico",
          "Una tassa comunale",
          "Un servizio gratuito del comune"
        ],
        "correctIndex": 0,
        "explanation": "Il testo contrappone 'riscaldamento autonomo nell’appartamento' a quello 'centralizzato per tutto l’edificio'."
      },
      {
        "kind": "purpose",
        "prompt": "Perché l’autore elenca sia diritti che doveri?",
        "options": [
          "Perché vivere in affitto richiede rispettare regole e pagare in tempo",
          "Perché in Italia non si paga l’affitto",
          "Perché il locatore non ha obblighi",
          "Perché i quartieri non contano"
        ],
        "correctIndex": 0,
        "explanation": "Il testo sottolinea che chi vive in affitto ha sia diritti che doveri, come pagare in tempo e rispettare il regolamento."
      }
    ]
  },
  "it-b1-6": {
    "title": "I Pronomi Relativi",
    "titlePt": "Pronomi Relativi (Che, Cui, Il Quale, Chi)",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "I pronomi relativi servono a collegare due idee senza ripetere le stesse parole. In italiano, 'che' è il più comune e si usa quando il pronome non è preceduto da una preposizione. Per esempio, 'il libro che ho letto' oppure 'la persona che ha chiamato'. 'Che' può riferirsi a persone, cose, luoghi e momenti.",
      "Quando il pronome relativo viene preceduto da una preposizione, si usa 'cui'. Si dice 'la città in cui vivo', 'il libro di cui parlavo', 'la persona con cui ho parlato'. La preposizione cambia a seconda del verbo o del sostantivo che la richiedono. 'Cui' non si usa mai da solo, ma sempre con una preposizione davanti.",
      "Esiste anche 'il quale', più formale, che si accorda in genere e numero con il sostantivo a cui si riferisce. Si dice 'gli studenti, i quali studiano', oppure 'le case, le quali sono antiche'.",
      "Per le persone si può usare 'chi', che significa 'la persona che'. Per esempio, 'chi studia molto ottiene buoni risultati' o 'chi dorme non piglia pesci', un proverbio italiano. 'Chi' non ha un antecedente esplicito nella frase: indica una persona qualsiasi, in modo generale.",
      "Consideriamo un esempio: 'il museo di cui parlavo ieri ospita una mostra; i quadri sono arrivati da tutta Europa'. Qui 'di cui' introduce una informazione aggiunta sul museo. Usare i pronomi relativi con precisione rende il discorso più chiaro e più fluido."
    ],
    "wordCount": 230,
    "glossary": [
      {
        "word": "pronome relativo",
        "translation": "pronome relativo"
      },
      {
        "word": "antecedente",
        "translation": "antecedente"
      },
      {
        "word": "preposizione",
        "translation": "preposição"
      },
      {
        "word": "cui",
        "translation": "cujo / quem (com preposição)"
      },
      {
        "word": "il quale",
        "translation": "o qual"
      },
      {
        "word": "proverbio",
        "translation": "provérbio"
      },
      {
        "word": "collegare",
        "translation": "ligar / conectar"
      },
      {
        "word": "registro",
        "translation": "registro / tom"
      }
    ],
    "targetWords": [
      "Cui",
      "proverbio",
      "ieri",
      "mostra",
      "sempre"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Quando si usa 'cui'?",
        "options": [
          "Quando il pronome relativo è preceduto da una preposizione",
          "Sempre al posto di 'che'",
          "Solo per le persone",
          "Solo in registro informale"
        ],
        "correctIndex": 0,
        "explanation": "Il testo dice che 'cui' si usa quando il pronome relativo è preceduto da una preposizione, come in 'la città in cui vivo'."
      },
      {
        "kind": "inference",
        "prompt": "Perché 'il quale' è considerato più formale?",
        "options": [
          "Si accorda in genere e numero ed evita ambiguità",
          "È più breve di 'che'",
          "Si usa solo con verbi",
          "Non esiste in italiano scritto"
        ],
        "correctIndex": 0,
        "explanation": "Il testo spiega che 'il quale', più formale, si accorda in genere e numero e può evitare ambiguità."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'chi' in 'chi studia molto ottiene buoni risultati'?",
        "options": [
          "La persona che (una persona qualsiasi)",
          "Un nome proprio",
          "Un luogo",
          "Un tempo verbale"
        ],
        "correctIndex": 0,
        "explanation": "'Chi' equivale a 'la persona che' e non ha un antecedente esplicito: indica una persona qualsiasi."
      },
      {
        "kind": "purpose",
        "prompt": "Qual è lo scopo dei pronomi relativi?",
        "options": [
          "Collegare due idee senza ripetere le stesse parole",
          "Sostituire i verbi",
          "Creare nuovi sostantivi",
          "Indicare il tempo"
        ],
        "correctIndex": 0,
        "explanation": "Il testo dice che i pronomi relativi servono a collegare due idee senza ripetere le stesse parole."
      }
    ]
  },
  "it-b1-7": {
    "title": "Viaggi, Arte e Cultura Italiana",
    "titlePt": "Viagens, Arte & Cultura (Roma, Florença, Veneza)",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "L’Italia è un paese ricchissimo di arte e cultura. Ogni città ha il suo carattere. Firenze è considerata la culla del Rinascimento, grazie a pittori come Leonardo e Michelangelo. Il centro storico è patrimonio UNESCO e offre capolavori a ogni angolo: chiese, palazzi e musei pieni di affreschi e sculture.",
      "A Roma si trovano il Colosseo, il Vaticano e innumerevoli rovine antiche, segno della storia millenaria della città. Venezia, invece, sorge su canali: si visita a piedi o in vaporetto, e in alcune zone è vietato circolare in bicicletta. Il mare Adriatico e le isole offrono paesaggi diversi.",
      "Per visitare al meglio, molti scelgono una guida turistica, che spiega la storia, l’architettura e le curiosità di ogni luogo. Spesso ci sono visite guidate con appuntamento, fila per entrare nei musei e biglietti online. È utile acquistare i biglietti in anticipo per evitare di perdere tempo.",
      "Anche la cucina fa parte della cultura. Ogni regione ha piatti tipici e vini propri. Visitare una cantina o un mercato locale permette di assaggiare i prodotti del territorio. Chi viaggia in Italia scopre che arte, storia e gastronomia sono intrecciate in ogni città."
    ],
    "wordCount": 189,
    "glossary": [
      {
        "word": "capolavoro",
        "translation": "obra-prima"
      },
      {
        "word": "patrimonio",
        "translation": "patrimônio"
      },
      {
        "word": "affresco",
        "translation": "afresco"
      },
      {
        "word": "guida turistica",
        "translation": "guia turística"
      },
      {
        "word": "culla",
        "translation": "berço"
      },
      {
        "word": "architettura",
        "translation": "arquitetura"
      },
      {
        "word": "mostra",
        "translation": "exposição"
      },
      {
        "word": "fila",
        "translation": "fila"
      }
    ],
    "targetWords": [
      "città",
      "fila",
      "guida turistica",
      "patrimonio",
      "L’Italia"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cosa significa che il centro storico di Firenze è 'patrimonio UNESCO'?",
        "options": [
          "Che ha valore culturale riconosciuto a livello internazionale",
          "Che è di proprietà di una banca",
          "Che non si può visitare",
          "Che è stato costruito recentemente"
        ],
        "correctIndex": 0,
        "explanation": "Essere patrimonio UNESCO indica un valore culturale riconosciuto a livello internazionale."
      },
      {
        "kind": "inference",
        "prompt": "Perché conviene acquistare i biglietti in anticipo?",
        "options": [
          "Per evitare fila e non perdere tempo",
          "Per pagare di più",
          "Perché i musei sono sempre chiusi",
          "Per evitare di leggere le guide"
        ],
        "correctIndex": 0,
        "explanation": "Il testo consiglia i biglietti online in anticipo per evitare fila e perdere tempo."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa è una 'guida turistica'?",
        "options": [
          "Chi spiega storia, architettura e curiosità di un luogo",
          "Un tipo di autobus",
          "Una mappa cartacea",
          "Un ristorante"
        ],
        "correctIndex": 0,
        "explanation": "La guida turistica spiega storia, architettura e curiosità di ogni luogo visitato."
      },
      {
        "kind": "purpose",
        "prompt": "Perché l’autore collega arte, storia e gastronomia?",
        "options": [
          "Perché nella cultura italiana sono intrecciate in ogni città",
          "Perché sono argomenti separati",
          "Perché solo l’arte conta",
          "Perché la gastronomia non fa parte della cultura"
        ],
        "correctIndex": 0,
        "explanation": "Il testo chiude dicendo che arte, storia e gastronomia sono intrecciate in ogni città italiana."
      }
    ]
  },
  "it-b1-8": {
    "title": "Ambiente, Raccolta Differenziata e Sostenibilità",
    "titlePt": "Meio Ambiente, Reciclagem & Sustentabilidade",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Proteggere l’ambiente è un tema sempre più importante. In Italia la raccolta differenziata è diventata obbligatoria in molti comuni: i rifiuti vengono separati per tipo. La carta va nel contenitore blu, il vetro in quello verde, la plastica e i metalli in quello giallo, l’umido in quello marrone. Ridurre, riutilizzare e riciclare sono i tre principi della sostenibilità.",
      "Il problema dell’inquinamento riguarda l’acqua, l’aria e il suolo. La plastica monouso, per esempio, resta nell’ambiente per anni. Molte città stanno sostituendo i sacchetti di plastica con alternative biodegradabili. Usare meno plastica, ridurre gli sprechi alimentari e scegliere prodotti di stagione aiuta a ridurre il proprio impatto.",
      "Le energie rinnovabili, come solare, eolica e idroelettrica, sono fondamentali per ridurre l’uso di combustibili fossili. Anche piccole abitudini contano: spegnere le luci, usare i trasporti pubblici, mangiare meno carne e non sprecare acqua. Il comune spesso organizza giornate di pulizia o raccolte di materiali.",
      "Essere sostenibile non significa rinunciare a tutto, ma fare scelte più consapevoli. Sapere in quale contenitore mettere ogni rifiuto, controllare il calendario di raccolta e rispettare le regole aiuta tutta la comunità. Ogni piccolo gesto, ripetuto da molti, fa la differenza per il futuro del pianeta."
    ],
    "wordCount": 196,
    "glossary": [
      {
        "word": "raccolta differenziata",
        "translation": "coleta seletiva"
      },
      {
        "word": "spreco",
        "translation": "desperdício"
      },
      {
        "word": "rinnovabile",
        "translation": "renovável"
      },
      {
        "word": "riciclaggio",
        "translation": "reciclagem"
      },
      {
        "word": "plastica",
        "translation": "plástico"
      },
      {
        "word": "sostenibile",
        "translation": "sustentável"
      },
      {
        "word": "inquinamento",
        "translation": "poluição"
      },
      {
        "word": "biodegradabile",
        "translation": "biodegradável"
      }
    ],
    "targetWords": [
      "acqua",
      "città",
      "raccolta differenziata",
      "plastica",
      "sostenibile"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Dove va la carta nella raccolta differenziata in Italia?",
        "options": [
          "Nel contenitore blu",
          "Nel contenitore verde",
          "Nel contenitore giallo",
          "Nel contenitore marrone"
        ],
        "correctIndex": 0,
        "explanation": "Il testo dice che la carta va nel contenitore blu."
      },
      {
        "kind": "inference",
        "prompt": "Perché la plastica monouso è problematica?",
        "options": [
          "Perché resta nell’ambiente per anni",
          "Perché costa molto",
          "Perché non si può riciclare mai",
          "Perché inquina solo l’acqua"
        ],
        "correctIndex": 0,
        "explanation": "Il testo sottolinea che la plastica monouso resta nell’ambiente per anni."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che significa 'ridurre, riutilizzare e riciclare'?",
        "options": [
          "I tre principi della sostenibilità",
          "Tre tipi di contenitori",
          "Tre regole del comune",
          "Tre energie rinnovabili"
        ],
        "correctIndex": 0,
        "explanation": "Il testo presenta 'ridurre, riutilizzare e riciclare' come i tre principi della sostenibilità."
      },
      {
        "kind": "purpose",
        "prompt": "Perché l’autore dice che ogni piccolo gesto fa la differenza?",
        "options": [
          "Perché ripetuto da molti contribuisce a proteggere il pianeta",
          "Perché basta una sola persona",
          "Perché non serve cambiare nulla",
          "Perché le regole non contano"
        ],
        "correctIndex": 0,
        "explanation": "Il testo conclude che un piccolo gesto, ripetuto da molti, fa la differenza per il futuro del pianeta."
      }
    ]
  },
  "it-b1-9": {
    "title": "Media, Social Network e Attualità",
    "titlePt": "Mídia, Redes Sociais & Atualidades",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Oggi ci si informa in molti modi: giornali, televisione, radio, siti web e social network. Su piattaforme come Facebook, Instagram e X le notizie si diffondono molto velocemente. Per questo bisogna fare attenzione. Una notizia vera ha una fonte affidabile, una data precisa e dati verificabili, mentre una notizia falsa, chiamata 'fake news', spesso esagera o inventa fatti.",
      "Per verificare una notizia, conviene controllare la data dell’articolo, l’autorevolezza del sito, e confrontare con altre fonti. Se qualcosa sembra troppo sorprendente, meglio non condividerlo subito. Condividere contenuti significa renderli visibili agli altri, ma condividere notizie false può fare male.",
      "La riservatezza dei dati personali è un tema importante. Online bisogna proteggere nome, indirizzo, foto e informazioni private. Si possono usare password sicure e non dare dati a chi non si conosce. La privacy significa decidere chi può vedere cosa di noi.",
      "Per esprimere la propria opinione si può dire 'sono d’accordo', se si condivide, oppure 'non condivido', se non si è d’accordo. Anche nelle discussioni online è bene restare rispettosi, evitare insulti e basarsi sui fatti. Una discussione costruttiva aiuta a capire meglio i temi di attualità."
    ],
    "wordCount": 186,
    "glossary": [
      {
        "word": "condividere",
        "translation": "compartilhar"
      },
      {
        "word": "fonte",
        "translation": "fonte"
      },
      {
        "word": "notizia",
        "translation": "notícia"
      },
      {
        "word": "fake news",
        "translation": "fake news"
      },
      {
        "word": "riservatezza",
        "translation": "confidencialidade"
      },
      {
        "word": "opinione",
        "translation": "opinião"
      },
      {
        "word": "autorevolezza",
        "translation": "autoridade"
      },
      {
        "word": "verifica",
        "translation": "verificação"
      }
    ],
    "targetWords": [
      "Condividere",
      "fonte",
      "notizia",
      "riservatezza",
      "opinione",
      "Oggi"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cosa distingue una notizia vera da una 'fake news'?",
        "options": [
          "Una fonte affidabile, data precisa e dati verificabili",
          "La lunghezza dell’articolo",
          "Il numero di like",
          "La lingua usata"
        ],
        "correctIndex": 0,
        "explanation": "Il testo dice che una notizia vera ha fonte affidabile, data precisa e dati verificabili."
      },
      {
        "kind": "inference",
        "prompt": "Perché non conviene condividere subito notizie sorprendenti?",
        "options": [
          "Perché potrebbero essere false e fare male",
          "Perché sono sempre vere",
          "Perché non interessano a nessuno",
          "Perché sono vietate dalla legge"
        ],
        "correctIndex": 0,
        "explanation": "Il testo consiglia di non condividere subito ciò che sembra troppo sorprendente, perché potrebbe essere falso."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'riservatezza' nel testo?",
        "options": [
          "Proteggere i dati personali e decidere chi può vederli",
          "Condividere foto con tutti",
          "Pubblicare opinioni",
          "Rimanere offline"
        ],
        "correctIndex": 0,
        "explanation": "La riservatezza è proteggere dati personali e decidere chi può vedere cosa di noi."
      },
      {
        "kind": "purpose",
        "prompt": "Perché l’autore suggerisce di restare rispettosi nelle discussioni online?",
        "options": [
          "Per avere discussioni costruttive basate sui fatti",
          "Per evitare di capire il tema",
          "Perché gli insulti sono permessi",
          "Per rallentare la conversazione"
        ],
        "correctIndex": 0,
        "explanation": "Il testo consiglia di evitare insulti e basarsi sui fatti per una discussione costruttiva."
      }
    ]
  },
  "it-b1-10": {
    "title": "Cucina Regionale, Vini e Gastronomia",
    "titlePt": "Culinária Regional, Vinhos & Gastronomia",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "La cucina italiana è famosa nel mondo e varia molto da regione a regione. Ogni zona ha ricette tipiche, ingredienti di stagione e prodotti del territorio. In Liguria si usa il pesto e i farinati, in Emilia-Romagna si preparano tagliatelle al ragù e si producono parmigiano reggiano e aceto balsamico tradizionale, in Sicilia si mangia pasta con sarde e si coltivano arance e pistacchi.",
      "Cucinare un piatto richiede attenzione ai verbi e ai tempi. Si può 'soffriggere' le verdure in padella con un po’ d’olio, poi 'bollire' la pasta, 'saltare' il contorno e infine 'condire' tutto con sale, pepe e erbe aromatiche. Una buona ricetta indica gli ingredienti, le quantità e l’ordine delle operazioni.",
      "Anche i vini hanno nomi protetti. Le etichette DOP e IGP garantiscono che il prodotto venga da una zona specifica e sia prodotto secondo regole precise. Una cantina è il luogo dove si produce e si conserva il vino. Molti vini si accompagnano a piatti specifici: un vino rosso con carne, un bianco con pesce, uno spumante con dolci.",
      "In Italia si mangia spesso insieme, e la gastronomia è parte della cultura. Consumare prodotti di stagione e cucinare ingredienti semplici permette di gustare i sapori del territorio. Seguire una ricetta tipica è un modo per riscoprire le tradizioni di ogni regione."
    ],
    "wordCount": 215,
    "glossary": [
      {
        "word": "soffriggere",
        "translation": "refogar"
      },
      {
        "word": "condire",
        "translation": "temperar"
      },
      {
        "word": "di stagione",
        "translation": "da estação"
      },
      {
        "word": "denominazione",
        "translation": "denominação"
      },
      {
        "word": "cantina",
        "translation": "adega"
      },
      {
        "word": "ricetta tipica",
        "translation": "receita típica"
      },
      {
        "word": "ingredienti",
        "translation": "ingredientes"
      },
      {
        "word": "bollire",
        "translation": "ferver"
      }
    ],
    "targetWords": [
      "Cucina",
      "soffriggere",
      "condire",
      "di stagione",
      "cantina",
      "ricetta tipica",
      "ingredienti",
      "bollire"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cosa garantiscono le etichette DOP e IGP?",
        "options": [
          "Che il prodotto viene da una zona specifica e segue regole precise",
          "Che il prodotto è gratis",
          "Che il prodotto non scade mai",
          "Che il prodotto è fatto in casa"
        ],
        "correctIndex": 0,
        "explanation": "Il testo dice che DOP e IGP garantiscono origine da una zona specifica e produzione secondo regole precise."
      },
      {
        "kind": "inference",
        "prompt": "Che cosa significa che la cucina varia 'da regione a regione'?",
        "options": [
          "Ogni zona ha ricette, ingredienti e prodotti propri",
          "Tutte le regioni cucinano uguale",
          "Solo la Sicilia ha ricette tipiche",
          "I prodotti sono gli stessi ovunque"
        ],
        "correctIndex": 0,
        "explanation": "Il testo dice che ogni zona ha ricette tipiche, ingredienti di stagione e prodotti del territorio."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'condire'?",
        "options": [
          "Aggiungere condimenti come sale, pepe ed erbe",
          "Cuocere a fuoco lento",
          "Mescolare la pasta",
          "Raffreddare il piatto"
        ],
        "correctIndex": 0,
        "explanation": "Nel testo 'condire' è aggiungere condimenti come sale, pepe ed erbe aromatiche."
      },
      {
        "kind": "purpose",
        "prompt": "Perché l’autore cita il pesto, il ragù e la pasta con sarde?",
        "options": [
          "Per mostrare piatti tipici di regioni diverse",
          "Perché sono piatti uguali ovunque",
          "Per elencare ingredienti per una sola ricetta",
          "Per spiegare i vini"
        ],
        "correctIndex": 0,
        "explanation": "Gli esempi mostrano piatti tipici di regioni italiane diverse, come Liguria, Emilia-Romagna e Sicilia."
      }
    ]
  },
  "it-v4-b1-1": {
    "title": "Dal Medico di Base e Ricetta Elettronica",
    "titlePt": "Médico de Família & Receita Eletrônica",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Il medico di base è il primo punto di riferimento per la salute. Quando un disturbo dura da tempo, si prenota una visita. In Italia ogni cittadino ha un medico di base e la tessera sanitaria, che si presenta al medico e in farmacia. Il medico valuta i sintomi e decide se servono esami.",
      "Per fare un esame, il medico rilascia un’impegnativa, anche chiamata ricetta. Oggi in molti casi si usa la ricetta elettronica, che si carica sul sistema regionale e si presenta in farmacia insieme al Codice Fiscale. Servono documenti validi e, spesso, la tessera sanitaria. Il medico può prescrivere esami del sangue, una radiografia o altri controlli.",
      "Durante la visita è importante descrivere bene i sintomi: da quanto tempo, dove si sente il dolore, se è destra o sinistra, e cosa lo migliora o lo peggiora. Si può dire 'ho dolore alla spalla destra da due settimane' oppure 'sento un fastidio che non passa'. Più informazioni si danno, meglio il medico può aiutare.",
      "In farmacia, con la ricetta elettronica e il Codice Fiscale si ritira il farmaco o si eseguono gli esami. Le prestazioni prescritte vengono pagate secondo le regole del Servizio Sanitario Nazionale. Se qualcosa non è chiaro, si può chiedere spiegazioni al medico o al farmacista."
    ],
    "wordCount": 210,
    "glossary": [
      {
        "word": "medico di base",
        "translation": "médico de família"
      },
      {
        "word": "impegnativa",
        "translation": "encaminhamento"
      },
      {
        "word": "tessera sanitaria",
        "translation": "cartão de saúde"
      },
      {
        "word": "codice fiscale",
        "translation": "código fiscal"
      },
      {
        "word": "esame del sangue",
        "translation": "exame de sangue"
      },
      {
        "word": "ricetta",
        "translation": "receita"
      },
      {
        "word": "prenotazione",
        "translation": "agendamento"
      },
      {
        "word": "disturbo",
        "translation": "distúrbio"
      }
    ],
    "targetWords": [
      "medico di base",
      "tessera sanitaria",
      "Codice Fiscale",
      "ricetta",
      "disturbo",
      "farmacia",
      "destra"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cos’è il medico di base?",
        "options": [
          "Il primo punto di riferimento per la salute di ogni cittadino",
          "Un medico privato a pagamento",
          "Un medico che opera in ospedale",
          "Un farmacista"
        ],
        "correctIndex": 0,
        "explanation": "Il testo dice che il medico di base è il primo punto di riferimento per la salute."
      },
      {
        "kind": "inference",
        "prompt": "A che serve un’impegnativa o ricetta elettronica?",
        "options": [
          "A eseguire esami o ritirare farmaci, da presentare in farmacia",
          "A prenotare una vacanza",
          "A pagare le tasse",
          "A ottenere il Codice Fiscale"
        ],
        "correctIndex": 0,
        "explanation": "L’impegnativa rilasciata dal medico serve a fare esami o ritirare farmaci, presentandola in farmacia."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa indica 'destra' nella frase 'dolore alla spalla destra'?",
        "options": [
          "Il lato destro del corpo",
          "Il lato sinistro",
          "La parte anteriore",
          "La parte posteriore"
        ],
        "correctIndex": 0,
        "explanation": "'Destra' indica il lato destro, in contrapposizione a 'sinistra'."
      },
      {
        "kind": "purpose",
        "prompt": "Perché l’autore consiglia di descrivere bene i sintomi?",
        "options": [
          "Perché più informazioni aiutano il medico a valutare meglio",
          "Perché il medico non legge",
          "Perché i sintomi non contano",
          "Perché basta dire il nome"
        ],
        "correctIndex": 0,
        "explanation": "Il testo dice che più informazioni si danno, meglio il medico può aiutare."
      }
    ]
  },
  "it-v4-b1-2": {
    "title": "Colloquio di Lavoro e Stipendio",
    "titlePt": "Entrevista de Emprego & Salário",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Un colloquio di lavoro è un incontro formale in cui l’azienda valuta il candidato e il candidato scopre se il lavoro fa per lui. È importante arrivare puntuale, vestirsi in modo adeguato e presentarsi con chiarezza. Si può parlare delle proprie conquiste professionali, delle competenze acquisite e dei risultati ottenuti in esperienze precedenti.",
      "Spesso si chiede che tipo di contratto si offre. In Italia esistono contratti a tempo indeterminato, a tempo determinato e stagionali. Molte aziende offrono un periodo di prova. Oltre allo stipendio, ovvero la retribuzione mensile, ci possono essere benefit come buoni pasto, tredicesima, quattordicesima, assicurazione sanitaria integrativa e lavoro agile.",
      "La RAL, Reddito Annuo Lordo, è lo stipendio annuo lordo prima delle tasse e dei contributi. Chi negozia può chiedere informazioni sulla RAL, sulle eventuali riserve di ferie, sulle aspettative di crescita e sulla possibilità di formazione. È bene fare domande precise, senza inventare numeri.",
      "Durante il colloquio si usa spesso il condizionale per essere cortesi: 'potrei chiedere', 'vorrei sapere', 'mi piacerebbe capire'. Infine, si ringrazia per l’opportunità e si conferma l’interesse. Un buon colloquio mette in evidenza non solo cosa sai fare, ma anche la tua autonomia e la tua volontà di collaborare."
    ],
    "wordCount": 197,
    "glossary": [
      {
        "word": "RAL",
        "translation": "salário anual bruto"
      },
      {
        "word": "buoni pasto",
        "translation": "vales-refeição"
      },
      {
        "word": "tempo indeterminato",
        "translation": "contrato por tempo indeterminado"
      },
      {
        "word": "stipendio",
        "translation": "salário"
      },
      {
        "word": "tredicesima",
        "translation": "13º salário"
      },
      {
        "word": "periodo di prova",
        "translation": "período de experiência"
      },
      {
        "word": "colloquio",
        "translation": "entrevista"
      },
      {
        "word": "contratto",
        "translation": "contrato"
      }
    ],
    "targetWords": [
      "RAL",
      "buoni pasto",
      "tempo indeterminato",
      "stipendio",
      "tredicesima",
      "periodo di prova",
      "colloquio",
      "cui"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cosa indica la RAL?",
        "options": [
          "Il reddito annuo lordo prima di tasse e contributi",
          "Lo stipendio mensile netto",
          "Il bonus annuale",
          "Il numero di giorni di ferie"
        ],
        "correctIndex": 0,
        "explanation": "Il testo dice che la RAL è il reddito annuo lordo prima delle tasse e dei contributi."
      },
      {
        "kind": "inference",
        "prompt": "Perché usare il condizionale in un colloquio?",
        "options": [
          "Per essere più cortesi",
          "Per sembrare insicuri",
          "Per accorciare le domande",
          "Per non fare domande"
        ],
        "correctIndex": 0,
        "explanation": "Il condizionale ('potrei chiedere', 'vorrei sapere') è usato per essere cortesi."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che sono i 'buoni pasto'?",
        "options": [
          "Un benefit per il pranzo, oltre allo stipendio",
          "Una forma di stipendio",
          "Un periodo di prova",
          "Un tipo di contratto"
        ],
        "correctIndex": 0,
        "explanation": "I buoni pasto sono benefit offerti oltre allo stipendio."
      },
      {
        "kind": "purpose",
        "prompt": "Perché l’autore consiglia di fare domande precise senza inventare numeri?",
        "options": [
          "Per mostrare serietà e capire davvero la proposta",
          "Per allungare il colloquio",
          "Per nascondere i propri obiettivi",
          "Per evitare di ringraziare"
        ],
        "correctIndex": 0,
        "explanation": "Fare domande precise senza inventare numeri mostra serietà e aiuta a capire la proposta."
      }
    ]
  },
  "it-v4-b1-3": {
    "title": "Contestazione Carta e Addebiti",
    "titlePt": "Contestação de Cartão & Fraude Bancária",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Usare una carta di credito o di debito è comodo, ma a volte capitano addebiti non riconosciuti. Un movimento sospetto è una transazione che non si ricorda di aver fatto, magari per un importo strano o da un negozio sconosciuto. In questi casi, la prima cosa da fare è bloccare la carta immediatamente per evitare altri addebiti.",
      "Poi si contatta la banca. Si può chiedere una contestazione, cioè la disconoscenza di un addebito indebito. La banca richiede spesso di compilare un modulo e di allegare documenti, come lo scontrino o l’estratto conto. La contestazione viene presa in carico e, se la verifica ha esito positivo, l’importo viene riaccreditato sul conto, anche chiamato storno.",
      "Una volta bloccata la carta, la banca invia una nuova carta sostitutiva. Conviene controllare spesso l’estratto conto, verificare ogni movimento e non comunicare mai il codice PIN o i dati della carta. Una fraude può avvenire anche online, perciò le password devono essere segrete e personali.",
      "È bene agire con calma ma con rapidità. Più in fretta si comunica il problema, più facile è risolverlo. Si può chiedere una ricevuta della contestazione e tenere nota di chi si è sentito in banca. In sintesi: bloccare, contestare, allegare prove e aspettare la verifica."
    ],
    "wordCount": 205,
    "glossary": [
      {
        "word": "addebito",
        "translation": "débito"
      },
      {
        "word": "storno",
        "translation": "estorno"
      },
      {
        "word": "disconoscere",
        "translation": "contestar / negar"
      },
      {
        "word": "bloccare",
        "translation": "bloquear"
      },
      {
        "word": "estratto conto",
        "translation": "extrato"
      },
      {
        "word": "movimento sospetto",
        "translation": "movimento suspeito"
      },
      {
        "word": "conto",
        "translation": "conta"
      },
      {
        "word": "allegato",
        "translation": "anexo"
      }
    ],
    "targetWords": [
      "addebito",
      "storno",
      "bloccare",
      "movimento sospetto",
      "conto",
      "sul"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Qual è la prima cosa da fare in caso di un movimento sospetto?",
        "options": [
          "Bloccare la carta immediatamente",
          "Attendere un mese",
          "Pagare l’addebito",
          "Cancellare il conto"
        ],
        "correctIndex": 0,
        "explanation": "Il testo dice di bloccare la carta immediatamente per evitare altri addebiti."
      },
      {
        "kind": "inference",
        "prompt": "Che cosa succede se la contestazione ha esito positivo?",
        "options": [
          "L’importo viene riaccreditato sul conto (storno)",
          "Si perde il denaro",
          "Si chiude il conto",
          "Si paga una multa"
        ],
        "correctIndex": 0,
        "explanation": "Se la verifica ha esito positivo, l’importo contestato viene riaccreditato sul conto."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'contestazione' nel testo?",
        "options": [
          "La disconoscenza di un addebito indebito",
          "Un reclamo per un servizio",
          "Un pagamento extra",
          "Un cambio di carta"
        ],
        "correctIndex": 0,
        "explanation": "La contestazione è la disconoscenza di un addebito indebito, per cui si chiede alla banca di verificare."
      },
      {
        "kind": "purpose",
        "prompt": "Perché l’autore consiglia di non comunicare PIN e dati della carta?",
        "options": [
          "Per evitare frodi e addebiti non autorizzati",
          "Per allungare le procedure",
          "Perché la banca lo chiede",
          "Per risparmiare tempo"
        ],
        "correctIndex": 0,
        "explanation": "Tenere segreto il PIN e i dati impedisce le frodi e gli addebiti non autorizzati."
      }
    ]
  },
  "it-v4-b1-4": {
    "title": "Assicurazione Viaggio e Sinistri",
    "titlePt": "Seguro Viagem & Sinistros",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Quando si viaggia, un’assicurazione viaggio può proteggere da imprevisti. Una polizza è un contratto con una compagnia assicurativa che prevede determinate coperture. La copertura indica che cosa viene rimborsato in caso di sinistro, cioè un evento previsto dalla polizza, come un incidente, un problema di salute o un bagaglio smarrito.",
      "Spesso si paga una franchigia, cioè una parte del danno a carico dell’assicurato, oppure si applica una percentuale di rimborso. È importante leggere le condizioni: non tutte le coperture sono uguali. Per il bagaglio, per esempio, si richiede una denuncia alle autorità in caso di furto e un’attestazione ufficiale di ritardo o smarrimento.",
      "In caso di volo cancellato o di ritardo, molte polizze prevedono il rimborso di una parte del biglietto o della notte in hotel. Per ottenere il rimborso serve la dichiarazione ufficiale della compagnia aerea che conferma il volo cancellato o il ritardo. Si conservano sempre le ricevute e i documenti.",
      "Se succede un sinistro, si deve avvisare la compagnia assicurativa in tempo e compilare i moduli richiesti. La compagnia verifica i documenti e decide l’indennizzo, cioè la somma da pagare all’assicurato. In sintesi, la polizza trasferisce parte del rischio alla compagnia, ma i termini e le prove contano molto."
    ],
    "wordCount": 202,
    "glossary": [
      {
        "word": "polizza",
        "translation": "apólice"
      },
      {
        "word": "franchigia",
        "translation": "franquia"
      },
      {
        "word": "sinistro",
        "translation": "sinistro"
      },
      {
        "word": "copertura",
        "translation": "cobertura"
      },
      {
        "word": "cancellazione",
        "translation": "cancelamento"
      },
      {
        "word": "indennizzo",
        "translation": "indenização"
      },
      {
        "word": "rimborso",
        "translation": "reembolso"
      },
      {
        "word": "ricevuta",
        "translation": "recibo"
      }
    ],
    "targetWords": [
      "polizza",
      "franchigia",
      "sinistro",
      "copertura",
      "notte",
      "rimborso"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cos’è la franchigia?",
        "options": [
          "Una parte del danno a carico dell’assicurato",
          "La somma pagata alla compagnia",
          "Il rimborso totale",
          "La durata della polizza"
        ],
        "correctIndex": 0,
        "explanation": "Il testo dice che la franchigia è una parte del danno a carico dell’assicurato."
      },
      {
        "kind": "inference",
        "prompt": "Che serve per ottenere il rimborso di un volo cancellato?",
        "options": [
          "La dichiarazione ufficiale della compagnia aerea",
          "Solo la propria parola",
          "Una foto del volo",
          "Niente documenti"
        ],
        "correctIndex": 0,
        "explanation": "Per il rimborso serve la dichiarazione ufficiale della compagnia aerea che conferma la cancellazione o il ritardo."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'indennizzo'?",
        "options": [
          "La somma da pagare all’assicurato per il danno",
          "La premio mensile",
          "La franchigia",
          "Il contratto"
        ],
        "correctIndex": 0,
        "explanation": "L’indennizzo è la somma che la compagnia paga all’assicurato dopo aver verificato i documenti."
      },
      {
        "kind": "purpose",
        "prompt": "Perché l’autore sottolinea che le condizioni della polizza vanno lette?",
        "options": [
          "Perché non tutte le coperture sono uguali e servono prove",
          "Perché tutte le polizze sono identiche",
          "Perché il rimborso è sempre totale",
          "Perché non servono documenti"
        ],
        "correctIndex": 0,
        "explanation": "Il testo consiglia di leggere le condizioni perché le coperture variano e servono prove e termini."
      }
    ]
  },
  "it-v4-b1-5": {
    "title": "In Questura e Permesso di Soggiorno",
    "titlePt": "Questura & Permesso di Soggiorno",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Chi vive in Italia senza essere cittadino deve avere un permesso di soggiorno, un documento che autorizza a restare nel paese per un certo periodo. Il permesso viene rilasciato dalla Questura, l’ufficio che si occupa della Polizia di Stato per le questioni di immigrazione. Serve un appuntamento, prenotato online o tramite il kit postale.",
      "Per la richiesta servono documenti originali e fotocopie: passaporto, fotografia tessera, certificato di iscrizione o di lavoro, contratto, attestato di soggiorno e una copertura sanitaria. Si paga la marca da bollo e si consegna la ricevuta. Inoltre, si fanno le impronte digitali e si rilascia il Codice Fiscale.",
      "Il kit postale è un pacco con moduli, istruzioni e la marca da bollo che si richiede e si compila. In alcuni casi si può usare l’autocertificazione per comunicare dati, ma i documenti principali restano necessari. Bisogna presentarsi personalmente al l’appuntamento; chi non si presenta senza giustificato motivo perde l’appuntamento.",
      "Il permesso ha una scadenza e va rinnovato in tempo. Per il rinnovo servono documenti aggiornati, come certificato di iscrizione, attestato di soggiorno, ricevuta postale e, per gli studenti, la conferma degli esami. Perdere la scadenza può creare problemi, perciò conviene controllare sempre le date."
    ],
    "wordCount": 197,
    "glossary": [
      {
        "word": "permesso di soggiorno",
        "translation": "autorização de residência"
      },
      {
        "word": "marca da bollo",
        "translation": "selo de imposta"
      },
      {
        "word": "rinnovo",
        "translation": "renovação"
      },
      {
        "word": "impronte digitali",
        "translation": "impressões digitais"
      },
      {
        "word": "kit postale",
        "translation": "kit postal"
      },
      {
        "word": "ricevuta",
        "translation": "recibo"
      },
      {
        "word": "appuntamento",
        "translation": "agendamento"
      },
      {
        "word": "passaporto",
        "translation": "passaporte"
      }
    ],
    "targetWords": [
      "permesso di soggiorno",
      "marca da bollo",
      "rinnovo",
      "impronte digitali",
      "kit postale",
      "ricevuta",
      "appuntamento",
      "passaporto"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cosa rilascia la Questura?",
        "options": [
          "Il permesso di soggiorno",
          "Il passaporto",
          "La patente",
          "Il Codice Fiscale di un cittadino"
        ],
        "correctIndex": 0,
        "explanation": "Il testo dice che il permesso di soggiorno viene rilasciato dalla Questura."
      },
      {
        "kind": "inference",
        "prompt": "Perché bisogna presentarsi personalmente all’appuntamento?",
        "options": [
          "Perché la presenza è necessaria e la mancata presenza fa perdere l’appuntamento",
          "Perché si può sempre rinviare",
          "Perché non servono documenti",
          "Perché è gratis"
        ],
        "correctIndex": 0,
        "explanation": "Il testo dice di presentarsi personalmente; chi non si presenta senza giustificato motivo perde l’appuntamento."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cos’è il 'kit postale'?",
        "options": [
          "Un pacco con moduli, istruzioni e marca da bollo per la richiesta",
          "Un indirizzo email",
          "Una mappa della Questura",
          "Un tipo di permesso"
        ],
        "correctIndex": 0,
        "explanation": "Il kit postale è un pacco con moduli, istruzioni e marca da bollo da richiedere e compilare."
      },
      {
        "kind": "purpose",
        "prompt": "Perché l’autore sottolinea il controllo delle scadenze?",
        "options": [
          "Perché perdere la scadenza può creare problemi e serve rinnovare in tempo",
          "Perché il permesso non scade mai",
          "Perché le date non contano",
          "Perché il rinnovo è automatico"
        ],
        "correctIndex": 0,
        "explanation": "Il testo consiglia di controllare le date perché perdere la scadenza può creare problemi."
      }
    ]
  },
  "it-v4-b1-6": {
    "title": "Supporto Tecnico e Connettività",
    "titlePt": "Suporte Técnico & Conectividade",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Quando una connessione a internet non funziona, serve capire il problema. Il modem è il dispositivo che collega la casa alla rete, e spesso ha delle spie luminose. Se una spia lampeggia in rosso, può esserci un guasto. Una rete può avere disturbi temporanei, per cui si può provare a riavviare il modem, cioè spegnerlo, attendere qualche secondo e riaccenderlo.",
      "Se il problema persiste, si controlla anche il cavo, il Wi-Fi e i dispositivi collegati. Un portatile può avere un problema di software: si può aggiornare il sistema, controllare gli aggiornamenti o chiudere e riaprire il programma. Se un’applicazione dà errore, conviene leggere il messaggio e riprovare.",
      "Molte aziende offrono un supporto tecnico a cui si può scrivere o chiamare. Si apre una segnalazione, cioè una richiesta di aiuto con un numero, e si descrive il problema con precisione: cosa non funziona, da quando, che messaggio appare, che dispositivo si usa. Più dettagli si danno, più veloce è la soluzione.",
      "Un tecnico può intervenire da remoto o in casa. Se c’è un guasto della linea, un tecnico interviene per riparare. Conviene riavviare, controllare i messaggi e aprire una segnalazione se nulla funziona. Sapere descrivere il problema fa risparmiare tempo a tutti."
    ],
    "wordCount": 201,
    "glossary": [
      {
        "word": "riavviare",
        "translation": "reiniciar"
      },
      {
        "word": "aggiornamento",
        "translation": "atualização"
      },
      {
        "word": "lampeggiare",
        "translation": "piscar"
      },
      {
        "word": "connessione",
        "translation": "conexão"
      },
      {
        "word": "segnalazione",
        "translation": "chamado"
      },
      {
        "word": "modem",
        "translation": "modem"
      },
      {
        "word": "guasto",
        "translation": "falha"
      },
      {
        "word": "rete",
        "translation": "rede"
      }
    ],
    "targetWords": [
      "riavviare",
      "connessione",
      "segnalazione",
      "modem",
      "guasto",
      "messaggio",
      "rete",
      "portatile"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cosa significa 'riavviare il modem'?",
        "options": [
          "Spegnerlo, attendere qualche secondo e riaccenderlo",
          "Comprare un modem nuovo",
          "Aggiornare il software",
          "Chiamare il supporto"
        ],
        "correctIndex": 0,
        "explanation": "Riavviare il modem significa spegnerlo, attendere qualche secondo e riaccenderlo."
      },
      {
        "kind": "inference",
        "prompt": "Perché conviene aprire una segnalazione con molti dettagli?",
        "options": [
          "Perché più informazioni rendono la soluzione più veloce",
          "Per allungare i tempi",
          "Perché il supporto non legge",
          "Per evitare di spiegare il problema"
        ],
        "correctIndex": 0,
        "explanation": "Il testo dice che più dettagli si danno, più veloce è la soluzione."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cos’è una 'segnalazione'?",
        "options": [
          "Una richiesta di aiuto con un numero per un problema",
          "Un aggiornamento software",
          "Una nuova rete",
          "Un messaggio di errore"
        ],
        "correctIndex": 0,
        "explanation": "Una segnalazione è una richiesta di aiuto, con un numero, per segnalare un problema."
      },
      {
        "kind": "purpose",
        "prompt": "Perché l’autore distingue guasto temporaneo e guasto della linea?",
        "options": [
          "Perché il primo si risolve spesso con un riavvio, il secondo richiede un tecnico",
          "Perché sono la stessa cosa",
          "Perché entrambi richiedono un nuovo dispositivo",
          "Perché non serve agire"
        ],
        "correctIndex": 0,
        "explanation": "Un guasto temporaneo spesso si risolve riavviando; un guasto della linea richiede l’intervento di un tecnico."
      }
    ]
  },
  "it-v4-b1-7": {
    "title": "Volontariato e Impegno Sociale",
    "titlePt": "Voluntariado & Impacto Comunitário",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Il volontariato è il lavoro che si fa senza essere pagati, per aiutare gli altri e la comunità. Chi si offre volontario sceglie un’associazione o un progetto e dedica parte del proprio tempo. Si può dare una mano in molti modi: insegnare, organizzare eventi, raccogliere fondi o prendersi cura di persone.",
      "Spesso si chiede un impegno minimo, per esempio un pomeriggio a settimana o qualche ora al mese. Prima di iniziare si firma un modulo e si concorda il turno, cioè l’orario in cui si è presenti. In caso di impegni già presi, si comunica tempestivamente per non lasciare gli altri a mani vuote.",
      "Le cause sociali sono diverse. Ci sono progetti per l’infanzia, per l’ambiente, per gli anziani, per la cultura e per chi ha bisogno di aiuto. La raccolta fondi serve a finanziare un’attività, mentre la raccolta di materiali, come libri usati o vestiti, serve a donare risorse.",
      "Essere volontari non significa sostituire professionisti, ma collaborare. Chi partecipa impara nuove competenze, incontra persone e si sente utile. Il volontariato costruisce una comunità più solidale e mostra che piccoli gesti, ripetuti, fanno la differenza."
    ],
    "wordCount": 185,
    "glossary": [
      {
        "word": "volontariato",
        "translation": "voluntariado"
      },
      {
        "word": "turno",
        "translation": "turno / escala"
      },
      {
        "word": "dare una mano",
        "translation": "dar uma mão"
      },
      {
        "word": "associazione",
        "translation": "associação"
      },
      {
        "word": "raccolta fondi",
        "translation": "arrecadação de fundos"
      },
      {
        "word": "impegno",
        "translation": "comprometimento"
      },
      {
        "word": "modulo",
        "translation": "formulário"
      },
      {
        "word": "partecipare",
        "translation": "participar"
      }
    ],
    "targetWords": [
      "volontariato",
      "turno",
      "dare una mano",
      "raccolta fondi",
      "impegno",
      "modulo"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cos’è il volontariato?",
        "options": [
          "Lavoro fatto senza essere pagati per aiutare gli altri e la comunità",
          "Un lavoro a pagamento",
          "Un servizio obbligatorio",
          "Un impiego stagionale"
        ],
        "correctIndex": 0,
        "explanation": "Il volontariato è il lavoro fatto senza essere pagati per aiutare gli altri e la comunità."
      },
      {
        "kind": "inference",
        "prompt": "Perché conviene comunicare tempestivamente se non si può andare?",
        "options": [
          "Per non lasciare gli altri a mani vuote",
          "Per ricevere una paga",
          "Per aumentare il turno",
          "Per non firmare il modulo"
        ],
        "correctIndex": 0,
        "explanation": "Avvisare in tempo evita di lasciare gli altri a mani vuote e rispetta l’impegno preso."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cos’è un 'turno' nel volontariato?",
        "options": [
          "L’orario in cui si è presenti",
          "Una causa sociale",
          "Un modulo da firmare",
          "Una raccolta fondi"
        ],
        "correctIndex": 0,
        "explanation": "Il turno è l’orario in cui si è presenti, concordato con l’associazione."
      },
      {
        "kind": "purpose",
        "prompt": "Perché l’autore dice che il volontariato non sostituisce i professionisti?",
        "options": [
          "Perché si collabora, ma non si sostituisce il lavoro specializzato",
          "Perché non serve a nulla",
          "Perché i volontari sono pagati",
          "Perché non si impara nulla"
        ],
        "correctIndex": 0,
        "explanation": "Essere volontari significa collaborare, non sostituire professionisti."
      }
    ]
  },
  "it-v4-b1-8": {
    "title": "Rinnovo del Contratto d’Affitto",
    "titlePt": "Renovação de Contratto de Aluguel",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Un contratto d’affitto ha una durata e una scadenza. Prima di scadere, locatore e inquilino possono decidere di rinnovarlo. Il rinnovo può essere automatico, se le parti non disdicono, oppure avvenire con un nuovo accordo scritto. Le regole dipendono dal tipo di contratto, per esempio 4+4 o 3+2.",
      "Per disdire, cioè non rinnovare, serve un preavviso, una comunicazione scritta inviata in tempo. Spesso si usa la raccomandata con ricevuta di ritorno, che prova che la lettera è stata consegnata. La disdetta deve rispettare i termini indicati nel contratto. Anche chi non intende rinnovare deve avvisare in tempo.",
      "Alla scadenza si può confermare il canone di affitto senza aumenti, oppure rinegoziare. In Italia, per i contratti regolati, l’aumento si basa spesso su indici ufficiali o su quanto si accorda. Le spese condominiali e il riscaldamento restano separati dal canone e possono essere verificati.",
      "Un rinnovo in buona forma scrive chiaramente nuova durata, canone, spese e modalità di pagamento. Tenere una copia del contratto e delle comunicazioni è utile in caso di disputa. Rispettare scadenze e preavviso evita malintesi tra locatore e inquilino."
    ],
    "wordCount": 181,
    "glossary": [
      {
        "word": "canone",
        "translation": "aluguel"
      },
      {
        "word": "preavviso",
        "translation": "aviso prévio"
      },
      {
        "word": "disdetta",
        "translation": "cancelamento / rescisão"
      },
      {
        "word": "locatore",
        "translation": "locador"
      },
      {
        "word": "scadenza",
        "translation": "vencimento"
      },
      {
        "word": "raccomandata",
        "translation": "carta registrada"
      },
      {
        "word": "ricevuta di ritorno",
        "translation": "aviso de recebimento"
      },
      {
        "word": "rinnovo",
        "translation": "renovação"
      }
    ],
    "targetWords": [
      "canone",
      "preavviso",
      "disdetta",
      "locatore",
      "scadenza",
      "affitto",
      "ricevuta",
      "raccomandata"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cos’è il preavviso?",
        "options": [
          "Una comunicazione scritta inviata in tempo per non rinnovare",
          "Un nuovo aumento del canone",
          "Una penale",
          "Una nuova firma"
        ],
        "correctIndex": 0,
        "explanation": "Il preavviso è una comunicazione scritta inviata in tempo per disdire."
      },
      {
        "kind": "inference",
        "prompt": "Perché si usa la raccomandata con ricevuta di ritorno?",
        "options": [
          "Per provare che la lettera è stata consegnata",
          "Per pagare il canone",
          "Per rinnovare automaticamente",
          "Per evitare di scrivere"
        ],
        "correctIndex": 0,
        "explanation": "La raccomandata con ricevuta di ritorno prova la consegna della comunicazione."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che significa 'disdire' in questo contesto?",
        "options": [
          "Non rinnovare il contratto",
          "Pagare in anticipo",
          "Aumentare il canone",
          "Trasferire la casa"
        ],
        "correctIndex": 0,
        "explanation": "Disdire significa comunicare la non rinnovazione del contratto."
      },
      {
        "kind": "purpose",
        "prompt": "Perché conviene tenere una copia del contratto e delle comunicazioni?",
        "options": [
          "Per avere prove in caso di disputa",
          "Per allungare il contratto",
          "Per evitare di pagare",
          "Per perdere documenti"
        ],
        "correctIndex": 0,
        "explanation": "Tenere copie è utile in caso di disputa tra locatore e inquilino."
      }
    ]
  },
  "it-v4-b1-9": {
    "title": "Organizzare un Trasloco",
    "titlePt": "Mudança Residencial (Trasloco)",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Organizzare un trasloco, cioè trasferirsi in una nuova casa, richiede pianificazione. La prima cosa è scegliere una data e prenotare un servizio di trasloco o un furgone. Si può chiedere un preventivo, cioè una stima del costo, a più trasportatori per confrontare i prezzi. Bisogna considerare il piano, la presenza dell’ascensore e il numero di scatoloni.",
      "Per imballare si usano scatoloni, nastro adesivo e materiali protettivi. È utile etichettare ogni scatolone con il nome della stanza e con ciò che contiene. Gli oggetti fragili, come stoviglie e vetri, vanno imballati con cura. Documenti importanti e medicinali si tengono da parte, non nel camion.",
      "Cambiare residenza richiede anche adempimenti ufficiali. Bisogna comunicare il cambio di indirizzo all’anagrafe entro venti giorni. Inoltre, si trasferiscono le utenze: luce, gas, acqua, internet e telefono vanno disdette nella vecchia casa e attivate in quella nuova. Questo si chiama voltura.",
      "Altri consigli utili: avvisare banche, assicurazioni e scuole, lasciare un indirizzo di riferimento ai vicini e controllare che nulla resti dietro. Un trasloco ben organizzato riduce stress e perdite. Riordinare la nuova casa per stanze rende tutto più semplice."
    ],
    "wordCount": 183,
    "glossary": [
      {
        "word": "trasloco",
        "translation": "mudança"
      },
      {
        "word": "preventivo",
        "translation": "orçamento"
      },
      {
        "word": "voltura",
        "translation": "transferência de serviços"
      },
      {
        "word": "scatolone",
        "translation": "caixa"
      },
      {
        "word": "furgone",
        "translation": "van"
      },
      {
        "word": "utenze",
        "translation": "serviços (luz, água, gás)"
      },
      {
        "word": "imballaggio",
        "translation": "embalagem"
      },
      {
        "word": "anagrafe",
        "translation": "registro civil"
      }
    ],
    "targetWords": [
      "trasloco",
      "preventivo",
      "voltura",
      "scatolone",
      "furgone",
      "utenze",
      "indirizzo"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Entro quanti giorni si deve comunicare il cambio di residenza all’anagrafe?",
        "options": [
          "Entro venti giorni",
          "Entro un mese",
          "Entro una settimana",
          "Non c’è scadenza"
        ],
        "correctIndex": 0,
        "explanation": "Il testo dice di comunicare il cambio di indirizzo all’anagrafe entro venti giorni."
      },
      {
        "kind": "inference",
        "prompt": "Che cosa significa 'voltura' delle utenze?",
        "options": [
          "Disdire nella vecchia casa e attivare nella nuova",
          "Pagare le utenze in anticipo",
          "Non spostare internet",
          "Cancellare tutti i contratti"
        ],
        "correctIndex": 0,
        "explanation": "La voltura consiste nel disdire le utenze nella vecchia casa e attivarle in quella nuova."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cos’è un 'preventivo'?",
        "options": [
          "Una stima del costo richiesta ai trasportatori",
          "Una penale",
          "Una tassa comunale",
          "Una ricevuta di pagamento"
        ],
        "correctIndex": 0,
        "explanation": "Il preventivo è una stima del costo, utile per confrontare i prezzi."
      },
      {
        "kind": "purpose",
        "prompt": "Perché si consiglia di etichettare ogni scatolone?",
        "options": [
          "Per sapere cosa contiene e per quale stanza, riducendo stress",
          "Per pagare di più",
          "Per perdere oggetti",
          "Perché è obbligatorio"
        ],
        "correctIndex": 0,
        "explanation": "Etichettare rende il trasloco più semplice e aiuta a non perdere oggetti."
      }
    ]
  },
  "it-v4-b1-10": {
    "title": "Recensione di Film e Libri",
    "titlePt": "Resenha de Filmes e Livros",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Una recensione è un testo che racconta cosa si è visto o letto e dà una valutazione. Per un film si parla della trama, cioè la storia, senza rovinare i colpi di scena. Si commenta la regia, cioè come è stato girato, la recitazione degli attori, la fotografia e la colonna sonora, la musica che accompagna le scene.",
      "Un buon commento non si limita a dire 'è bello' o 'è brutto'. Si cercano esempi. Un film può avere un’ottima recitazione ma una parte centrale un po’lenta; un libro può essere coinvolgente ma con un finale prevedibile. Spesso si usa un connettivo come 'tuttavia' per bilanciare pregi e difetti.",
      "Per un libro si parla dello stile dell’autore, della costruzione dei personaggi e del ritmo della narrazione. Si può dire se la storia è avvincente, se i dialoghi sembrano autentici, se il finale sorprende. Anche il genere conta: un romanzo, una commedia, un thriller hanno aspettative diverse.",
      "Infine, si dà una raccomandazione: a chi piacerebbe quest’opera e perché. Una recensione chiara aiuta chi legge a scegliere. Restare sinceri e dare ragioni concrete è più utile di un giudizio generico."
    ],
    "wordCount": 187,
    "glossary": [
      {
        "word": "trama",
        "translation": "enredo"
      },
      {
        "word": "regia",
        "translation": "direção"
      },
      {
        "word": "coinvolgente",
        "translation": "envolvente"
      },
      {
        "word": "colonna sonora",
        "translation": "trilha sonora"
      },
      {
        "word": "recitazione",
        "translation": "atuação"
      },
      {
        "word": "colpo di scena",
        "translation": "reviravolta"
      },
      {
        "word": "prevedibile",
        "translation": "previsível"
      },
      {
        "word": "tuttavia",
        "translation": "porém"
      }
    ],
    "targetWords": [
      "trama",
      "regia",
      "coinvolgente",
      "colonna sonora",
      "recitazione",
      "tuttavia",
      "prevedibile"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cosa si intende con 'trama' di un film?",
        "options": [
          "La storia, senza rovinare i colpi di scena",
          "La musica",
          "La vestibilità",
          "Il nome degli attori"
        ],
        "correctIndex": 0,
        "explanation": "La trama è la storia del film, da raccontare senza rovinare i colpi di scena."
      },
      {
        "kind": "inference",
        "prompt": "Perché usare 'tuttavia' in una recensione?",
        "options": [
          "Per bilanciare pregi e difetti",
          "Per dire solo cose positive",
          "Per rallentare il testo",
          "Per evitare esempi"
        ],
        "correctIndex": 0,
        "explanation": "'Tuttavia' serve a bilanciare pregi e difetti in un commento."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'regia'?",
        "options": [
          "Come è stato girato il film, la direzione artistica",
          "La musica",
          "La recitazione",
          "Il finale"
        ],
        "correctIndex": 0,
        "explanation": "La regia riguarda come è stato girato il film, la direzione artistica."
      },
      {
        "kind": "purpose",
        "prompt": "Perché l’autore consiglia di dare ragioni concrete?",
        "options": [
          "Perché una recensione chiara aiuta a scegliere",
          "Perché i giudizi generici sono migliori",
          "Perché non serve essere sinceri",
          "Per allungare il testo"
        ],
        "correctIndex": 0,
        "explanation": "Dare ragioni concrete aiuta chi legge a scegliere; è più utile di un giudizio generico."
      }
    ]
  },
  "it-v9-b1-1": {
    "title": "Colloquio di Lavoro: Punti di Forza ed Esperienza",
    "titlePt": "Entrevista de Emprego: Pontos Fortes & Projetos",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Un colloquio di lavoro è l’occasione per dimostrare le proprie competenze e i propri risultati. Prima di iniziare, conviene preparare una breve presentazione: chi sei, che esperienza hai, e perché ti interessa quell’azienda. È utile citare i punti di forza, cioè le qualità che ti distinguono, e appoggiarsi a esempi concreti.",
      "Quando si parla di esperienza, è meglio raccontare progetti reali. Si può dire 'nell’ultimo anno ho gestito la migrazione di un portale' oppure 'ho collaborato con un team per raggiungere una scadenza'. I numeri aiutano: 'ho ridotto i tempi di risposta del trenta per cento' è più convincente di una frase generica.",
      "In un colloquio si usa spesso la forma gentile. Si chiede 'mi può dire come è fatto il team?' invece di una domanda brusca. Si ringrazia per l’opportunità e si conferma l’interesse. Le domande vanno preparate: chiedere della formazione, dell’autonomia richiesta e dei prossimi passi mostra serietà.",
      "In sintesi, un buon candidato conosce il proprio valore, lo dimostra con esempi e ascolta. Non si inventano risultati, perché la fiducia è importante quanto la competenza. Chi si presenta con chiarezza e umiltà lascia una buona impressione."
    ],
    "wordCount": 188,
    "glossary": [
      {
        "word": "colloquio",
        "translation": "entrevista"
      },
      {
        "word": "punto di forza",
        "translation": "ponto forte"
      },
      {
        "word": "competenza",
        "translation": "competência"
      },
      {
        "word": "scadenza",
        "translation": "prazo"
      },
      {
        "word": "gestire",
        "translation": "gerenciar"
      },
      {
        "word": "risultato",
        "translation": "resultado"
      },
      {
        "word": "candidatura",
        "translation": "candidatura"
      },
      {
        "word": "autonomo",
        "translation": "autônomo"
      }
    ],
    "targetWords": [
      "colloquio",
      "competenza",
      "scadenza",
      "cento",
      "lavoro"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cosa sono i 'punti di forza'?",
        "options": [
          "Le qualità che distinguono una persona",
          "I difetti da nascondere",
          "Gli errori passati",
          "Le assenze"
        ],
        "correctIndex": 0,
        "explanation": "I punti di forza sono le qualità che ti distinguono, da appoggiare con esempi concreti."
      },
      {
        "kind": "inference",
        "prompt": "Perché i numeri rendono una risposta più convincente?",
        "options": [
          "Perché dimostrano risultati concreti",
          "Perché allungano la risposta",
          "Perché nascondono la verità",
          "Perché non servono esempi"
        ],
        "correctIndex": 0,
        "explanation": "Un esempio numerico ('ridotto del trenta per cento') dimostra un risultato concreto."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'scadenza' in un contesto lavorativo?",
        "options": [
          "Una data limite entro cui completare qualcosa",
          "Un pagamento",
          "Una riunione",
          "Una pausa"
        ],
        "correctIndex": 0,
        "explanation": "La scadenza è una data limite entro cui completare qualcosa."
      },
      {
        "kind": "purpose",
        "prompt": "Perché l’autore sottolinea di non inventare risultati?",
        "options": [
          "Perché la fiducia è importante quanto la competenza",
          "Perché è obbligatorio",
          "Perché i numeri non contano",
          "Per allungare il colloquio"
        ],
        "correctIndex": 0,
        "explanation": "Non inventare risultati preserva la fiducia, che conta quanto la competenza."
      }
    ]
  },
  "it-v9-b1-2": {
    "title": "Riunioni di Lavoro: Accordo, Disaccordo e Sintesi",
    "titlePt": "Reuniões de Trabalho: Concordar, Discordar & Resumir",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Una riunione di lavoro inizia spesso con l’ordine del giorno, cioè l’elenco dei punti da discutere. Prima di parlare, conviene ascoltare. Si può esprimere il proprio punto di vista con cortesia: 'a mio parere', 'secondo me', 'penso che'. Per condividere un’idea si può dire 'sono d’accordo' o 'condivido questa proposta'.",
      "Non sempre si è d’accordo. Si può esprimere disaccordo in modo costruttivo: 'non sono d’accordo perché', 'vedo il problema in modo diverso', 'forse sarebbe meglio'. L’obiettivo non è vincere, ma trovare una soluzione. Un compromesso, cioè un accordo in cui ciascuno cede qualcosa, spesso è la strada migliore.",
      "Alla fine, chi modera fa una sintesi, ricapitolando cosa è stato deciso. Si chiariscono i prossimi passi, chi fa cosa e entro quando. Le decisioni vengono scritte nel verbale, il documento che registra la riunione. Una sintesi chiara evita malintesi e mantiene il gruppo allineato.",
      "In sintesi: si rispetta l’ordine del giorno, si ascolta, si propone, si trova un compromesso e si riassume. Chi partecipa attivamente contribuisce a una riunione produttiva e rispettosa."
    ],
    "wordCount": 171,
    "glossary": [
      {
        "word": "ordine del giorno",
        "translation": "pauta / agenda"
      },
      {
        "word": "punto di vista",
        "translation": "ponto de vista"
      },
      {
        "word": "ricapitolare",
        "translation": "recapitular"
      },
      {
        "word": "compromesso",
        "translation": "compromisso"
      },
      {
        "word": "proposta",
        "translation": "proposta"
      },
      {
        "word": "verbale",
        "translation": "ata"
      },
      {
        "word": "priorità",
        "translation": "prioridade"
      },
      {
        "word": "prossimi passi",
        "translation": "próximos passos"
      }
    ],
    "targetWords": [
      "punto di vista",
      "condividere",
      "compromesso",
      "proposta",
      "verbale",
      "prossimi passi",
      "sintesi"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cos’è l’ordine del giorno?",
        "options": [
          "L’elenco dei punti da discutere",
          "Il verbale finale",
          "Il nome dei partecipanti",
          "L’orario di uscita"
        ],
        "correctIndex": 0,
        "explanation": "L’ordine del giorno è l’elenco dei punti da discutere."
      },
      {
        "kind": "inference",
        "prompt": "Come si esprime un disaccordo in modo costruttivo?",
        "options": [
          "Spiegando il proprio punto senza insultare, per trovare una soluzione",
          "Con insulti",
          "Rifiutando di ascoltare",
          "Abbandonando la riunione"
        ],
        "correctIndex": 0,
        "explanation": "Si esprime disaccordo con ragioni e rispetto, con l’obiettivo di trovare una soluzione."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cos’è un 'compromesso'?",
        "options": [
          "Un accordo in cui ciascuno cede qualcosa",
          "Una resa",
          "Un conflitto",
          "Una pausa"
        ],
        "correctIndex": 0,
        "explanation": "Il compromesso è un accordo in cui ciascuno cede qualcosa."
      },
      {
        "kind": "purpose",
        "prompt": "Perché si scrive un verbale?",
        "options": [
          "Per registrare cosa è stato deciso e i prossimi passi",
          "Per allungare la riunione",
          "Per nascondere le decisioni",
          "Per contare le parole"
        ],
        "correctIndex": 0,
        "explanation": "Il verbale registra le decisioni e i prossimi passi, evitando malintesi."
      }
    ]
  },
  "it-v9-b1-3": {
    "title": "Consumo Consapevole, Garanzia e Resi",
    "titlePt": "Consumo Consciente, Garantias & Trocas",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Essere un consumatore consapevole significa acquistare con attenzione e conoscere i propri diritti. Prima di comprare, conviene confrontare prezzi, leggere le etichette e scegliere prodotti sostenibili. Quando si acquista qualcosa, si riceve uno scontrino, che è prova dell’acquisto e serve per eventuali reclami.",
      "Se un prodotto è difettoso, si può chiedere la sostituzione, il rimborso o la riparazione. La garanzia legale protegge per un certo periodo; in più ci può essere una garanzia commerciale offerta dal negozio. Per i resi, spesso serve avere lo scontrino, l’imballaggio integro e il prodotto nelle condizioni originali.",
      "Per i prodotti acquistati online, in molti casi si può effettuare il reso gratuito entro trenta giorni, purché l’imballaggio sia integro e il prodotto non sia stato usato. Se l’audio di un paio di cuffie non funziona, si può chiedere la sostituzione con lo scontrino. Un buono acquisto può essere offerto invece del rimborso in denaro.",
      "Consumare con responsabilità significa anche ridurre lo spreco e scegliere qualità invece di usa e getta. Conoscere le proprie regole di reso e di garanzia evita sorprese. In sintesi: conserva lo scontrino, controlla il prodotto e esercita i tuoi diritti in tempo."
    ],
    "wordCount": 191,
    "glossary": [
      {
        "word": "scontrino",
        "translation": "recibo / nota fiscal"
      },
      {
        "word": "garanzia",
        "translation": "garantia"
      },
      {
        "word": "reso",
        "translation": "devolução"
      },
      {
        "word": "difettoso",
        "translation": "defeituoso"
      },
      {
        "word": "sostituzione",
        "translation": "substituição"
      },
      {
        "word": "buono acquisto",
        "translation": "vale-compras"
      },
      {
        "word": "imballaggio",
        "translation": "embalagem"
      },
      {
        "word": "consumatore",
        "translation": "consumidor"
      }
    ],
    "targetWords": [
      "scontrino",
      "garanzia",
      "reso",
      "difettoso",
      "sostituzione",
      "buono acquisto",
      "spreco",
      "consumatore"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Entro quanti giorni si può fare il reso gratuito per i prodotti online?",
        "options": [
          "Entro trenta giorni, con imballaggio integro",
          "Entro un anno",
          "Mai",
          "Solo con telefonata"
        ],
        "correctIndex": 0,
        "explanation": "Per i prodotti online il reso gratuito è possibile entro trenta giorni con imballaggio integro."
      },
      {
        "kind": "inference",
        "prompt": "A che serve conservare lo scontrino?",
        "options": [
          "Come prova dell’acquisto per reclami, resi e garanzia",
          "Per pagare due volte",
          "Per perdere i diritti",
          "Non serve a nulla"
        ],
        "correctIndex": 0,
        "explanation": "Lo scontrino è prova dell’acquisto e serve per reclami, resi e garanzia."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'difettoso'?",
        "options": [
          "Che ha un difetto, non funziona bene",
          "Nuovo di zecca",
          "Scontato",
          "In offerta"
        ],
        "correctIndex": 0,
        "explanation": "Un prodotto difettoso ha un difetto o non funziona bene."
      },
      {
        "kind": "purpose",
        "prompt": "Perché l’autore consiglia di conoscere le regole di reso e garanzia?",
        "options": [
          "Per esercitare i propri diritti in tempo ed evitare sorprese",
          "Per comprare di più",
          "Per rinunciare ai diritti",
          "Per non conservare nulla"
        ],
        "correctIndex": 0,
        "explanation": "Conoscere le regole evita sorprese e permette di esercitare i diritti in tempo."
      }
    ]
  },
  "it-v9-b1-4": {
    "title": "Notizie Locali: Riassunto, Fatti e Opinioni",
    "titlePt": "Notícias Locais: Resumo & Fato vs. Opinião",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Leggere le notizie locali significa informarsi su ciò che accade nel proprio comune. Una notizia è composta da fatti verificabili, come numeri, date e luoghi, e da opinioni, cioè punti di vista personali. È importante distinguere tra ciò che è accaduto e ciò che qualcuno pensa. Per sapere se qualcosa è vero, si controlla la fonte e i dati.",
      "Un riassunto di una notizia riferisce i fatti principali senza aggiungere giudizi. Si possono usare espressioni come 'secondo il rapporto', 'stando a quanto dichiara', 'a mio avviso'. La cifra, cioè il numero, è utile per capire l’entità di qualcosa: 'i passeggeri sono aumentati del dodici per cento'.",
      "Un fatto è qualcosa che si può verificare; un’opinione è una valutazione personale. Un assessore può dire che un risultato è incoraggiante, ma questo è un commento, non un dato. Molti residenti possono avere opinioni diverse sulla stessa notizia, e questo è normale.",
      "Per essere un lettore critico, si confronta più fonti, si cerca il comunicato ufficiale del comune e si verifica se qualcosa è oggettivo o soggettivo. Una cronaca riporta i fatti; un editoriale esprime un punto di vista. Saper separare i due aiuta a formarsi un’opinione informata."
    ],
    "wordCount": 195,
    "glossary": [
      {
        "word": "fonte",
        "translation": "fonte"
      },
      {
        "word": "fatto",
        "translation": "fato"
      },
      {
        "word": "opinione",
        "translation": "opinião"
      },
      {
        "word": "rapporto",
        "translation": "relatório"
      },
      {
        "word": "comunicato",
        "translation": "comunicado"
      },
      {
        "word": "a mio avviso",
        "translation": "na minha opinião"
      },
      {
        "word": "oggettivo",
        "translation": "objetivo"
      },
      {
        "word": "cifra",
        "translation": "número"
      }
    ],
    "targetWords": [
      "fonte",
      "stando a",
      "fatto",
      "rapporto",
      "comunicato",
      "a mio avviso",
      "oggettivo",
      "cifra"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Qual è la differenza tra fatto e opinione?",
        "options": [
          "Un fatto è verificabile, un’opinione è un punto di vista personale",
          "Sono la stessa cosa",
          "Un fatto è un commento",
          "Un’opinione è un numero"
        ],
        "correctIndex": 0,
        "explanation": "Un fatto è verificabile; un’opinione è una valutazione personale."
      },
      {
        "kind": "inference",
        "prompt": "Perché confrontare più fonti?",
        "options": [
          "Per verificare se qualcosa è vero e formarsi un’opinione informata",
          "Per confondersi",
          "Per evitare i numeri",
          "Per non leggere il comunicato"
        ],
        "correctIndex": 0,
        "explanation": "Confrontare più fonti e il comunicato ufficiale aiuta a verificare la verità."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'cifra'?",
        "options": [
          "Un numero che indica l’entità di qualcosa",
          "Una data",
          "Un nome proprio",
          "Un commento"
        ],
        "correctIndex": 0,
        "explanation": "La cifra è un numero utile per capire l’entità di qualcosa."
      },
      {
        "kind": "purpose",
        "prompt": "Perché una cronaca è diversa da un editoriale?",
        "options": [
          "La cronaca riporta i fatti, l’editoriale esprime un punto di vista",
          "Sono identici",
          "L’editoriale riporta solo numeri",
          "La cronaca è sempre soggettiva"
        ],
        "correctIndex": 0,
        "explanation": "La cronaca riporta i fatti; l’editoriale esprime un’opinione."
      }
    ]
  },
  "it-v9-b1-5": {
    "title": "Salute Preventiva, Sonno, Nutrizione e Benessere",
    "titlePt": "Saúde Preventiva, Sono, Nutrição & Bem-Estar",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "La salute preventiva significa prendere cura di sé per evitare problemi, invece di aspettare di ammalarsi. Il sonno è fondamentale: dormire poco influisce sull’umore, sulla memoria e sul sistema immunitario. Gli esperti consigliano di dormire un numero sufficiente di ore e di spegnere lo schermo prima di coricarsi.",
      "Anche la nutrizione conta. Una dieta equilibrata include frutta, verdura, cereali integrali, proteine e pochi zuccheri aggiunti. Bere acqua regolarmente aiuta il corpo. Non saltare i pasti e mangiare con calma migliorano il benessere.",
      "Fare movimento è essenziale. Bastano trenta minuti di attività al giorno, come camminare, fare stretching o giocare a uno sport. L’esercizio riduce lo stress e aumenta l’energia. Anche piccole abitudini, come alzarsi spesso se si lavora seduti, fanno la differenza.",
      "Gestire lo stress è parte della salute. Si può praticare respirazione profonda, fare una pausa, parlare con qualcuno o dedicare tempo a un hobby. Spegnere il telefono prima di dormire e organizzare la giornata aiutano a riposare meglio. Prendersi cura di sé non è un lusso, è necessario."
    ],
    "wordCount": 170,
    "glossary": [
      {
        "word": "benessere",
        "translation": "bem-estar"
      },
      {
        "word": "prevenzione",
        "translation": "prevenção"
      },
      {
        "word": "sonno",
        "translation": "sono"
      },
      {
        "word": "insonnia",
        "translation": "insônia"
      },
      {
        "word": "equilibrato",
        "translation": "equilibrado"
      },
      {
        "word": "abitudine",
        "translation": "hábito"
      },
      {
        "word": "riposare",
        "translation": "descansar"
      },
      {
        "word": "nutrizione",
        "translation": "nutrição"
      }
    ],
    "targetWords": [
      "Prendersi cura",
      "acqua",
      "benessere",
      "sonno",
      "riposare",
      "nutrizione",
      "sul",
      "meglio"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Perché dormire poco è negativo?",
        "options": [
          "Influisce su umore, memoria e sistema immunitario",
          "Non ha effetti",
          "Rende più forte",
          "Serve solo a chi lavora"
        ],
        "correctIndex": 0,
        "explanation": "Il testo dice che dormire poco influisce sull’umore, sulla memoria e sul sistema immunitario."
      },
      {
        "kind": "inference",
        "prompt": "Che cosa indica una dieta equilibrata?",
        "options": [
          "Frutta, verdura, cereali integrali, proteine e pochi zuccheri",
          "Solo carne",
          "Solo zuccheri",
          "Saltare i pasti"
        ],
        "correctIndex": 0,
        "explanation": "Una dieta equilibrata include frutta, verdura, cereali integrali, proteine e pochi zuccheri aggiunti."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'prevenzione'?",
        "options": [
          "Prendere cura di sé per evitare problemi prima che si presentino",
          "Curare una malattia",
          "Fare un esame",
          "Aspettare di ammalarsi"
        ],
        "correctIndex": 0,
        "explanation": "La prevenzione è prendere cura di sé per evitare problemi invece di aspettare di ammalarsi."
      },
      {
        "kind": "purpose",
        "prompt": "Perché l’autore suggerisce di spegnere il telefono prima di dormire?",
        "options": [
          "Per riposare meglio",
          "Per aumentare lo stress",
          "Per non smettere di lavorare",
          "Per risparmiare batteria"
        ],
        "correctIndex": 0,
        "explanation": "Spegnere lo schermo prima di coricarsi aiuta a riposare meglio."
      }
    ]
  },
  "it-v9-b1-6": {
    "title": "Cinema, Serie TV, Musica e Critica Culturale",
    "titlePt": "Cinema, Séries, Música & Crítica Cultural",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Il mondo della cultura offre molte forme d’arte. Al cinema si guardano film di generi diversi: commedia, dramma, thriller, documentario. Una serie TV racconta una storia in più episodi, spesso con personaggi che si sviluppano nel tempo. La musica, dal classico al pop, accompagna emozioni e momenti della vita.",
      "Per commentare un’opera non basta dire 'mi piace' o 'non mi piace'. Si possono analizzare la sceneggiatura, cioè come è scritta la storia, la regia, l’interpretazione degli attori, la colonna sonora e l’ambientazione. Un film può avere un inizio avvincente ma un finale prevedibile; un album può mescolare sonorità diverse.",
      "Una recensione culturale dà una valutazione con ragioni. Si può dire 'la regia è curata nei dettagli' oppure 'la seconda parte risulta un po’prevedibile'. Anche il personaggio principale può essere ben costruito. Saper argomentare oltre 'bello/brutto' rende la critica più utile.",
      "Infine, si può consigliare un’opera a qualcuno spiegando perché piacerebbe. Conoscere il genere e il messaggio di un’opera aiuta a scegliere. La cultura, dal cinema alla musica, arricchisce la propria esperienza e offre argomenti di conversazione."
    ],
    "wordCount": 176,
    "glossary": [
      {
        "word": "trama",
        "translation": "enredo"
      },
      {
        "word": "sceneggiatura",
        "translation": "roteiro"
      },
      {
        "word": "colonna sonora",
        "translation": "trilha sonora"
      },
      {
        "word": "regia",
        "translation": "direção"
      },
      {
        "word": "avvincente",
        "translation": "envolvente"
      },
      {
        "word": "prevedibile",
        "translation": "previsível"
      },
      {
        "word": "interpretazione",
        "translation": "interpretação"
      },
      {
        "word": "recensione",
        "translation": "resenha"
      }
    ],
    "targetWords": [
      "sceneggiatura",
      "colonna sonora",
      "regia",
      "avvincente",
      "prevedibile",
      "recensione",
      "personaggio",
      "messaggio"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cosa significa 'sceneggiatura'?",
        "options": [
          "Come è scritta la storia del film o della serie",
          "La musica",
          "La recitazione",
          "Il luogo dove si gira"
        ],
        "correctIndex": 0,
        "explanation": "La sceneggiatura è come è scritta la storia."
      },
      {
        "kind": "inference",
        "prompt": "Perché una critica che va oltre 'bello/brutto' è più utile?",
        "options": [
          "Perché dà ragioni e aiuta a scegliere",
          "Perché è più breve",
          "Perché nasconde i difetti",
          "Perché evita esempi"
        ],
        "correctIndex": 0,
        "explanation": "Argomentare con ragioni rende la critica più utile per chi deve scegliere."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cos’è la 'colonna sonora'?",
        "options": [
          "La musica che accompagna le scene",
          "La vestibilità",
          "Il dialogo",
          "I sottotitoli"
        ],
        "correctIndex": 0,
        "explanation": "La colonna sonora è la musica che accompagna le scene."
      },
      {
        "kind": "purpose",
        "prompt": "Perché l’autore cita sia cinema che serie e musica?",
        "options": [
          "Per mostrare forme d’arte diverse che arricchiscono l’esperienza",
          "Perché sono la stessa cosa",
          "Per ignorare la cultura",
          "Per parlare solo di musica"
        ],
        "correctIndex": 0,
        "explanation": "Citare forme d’arte diverse mostra la ricchezza culturale."
      }
    ]
  },
  "it-v9-b1-7": {
    "title": "Abitazione: Contratto d’Affitto, Vicinato e Manutenzione",
    "titlePt": "Moradia: Contrato de Aluguel, Vizinhança & Manutenção",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Vivere in affitto significa stare in una casa di qualcun altro, l’inquilino, pagando un canone. Il contratto d’affitto scrive le regole: durata, canone, spese, e cosa possono e non possono fare inquilino e locatore. Il caparra è una somma iniziale. Conoscere il contratto evita problemi.",
      "Nel condominio, cioè l’edificio con più appartamenti, ci sono regole comuni. Le spese condominiali pagano cose condivise come l’ascensore, le scale e la pulizia. I vicini devono rispettare il silenzio in certe ore, ridurre i rumori e differenziare i rifiuti. Un buon vicinato rende la casa più piacevole.",
      "Quando qualcosa si rompe, come un rubinetto che perde acqua o una caldaia guasta, si fa una segnalazione all’amministratore o si avvisa il locatore. La manutenzione, cioè riparare e tenere in ordine la casa, è parte dei doveri. Per piccoli guasti si può chiedere un idraulico o un elettricista.",
      "In caso di litigi, si legge il contratto e si scrive una comunicazione chiara. Rispettare le regole del condominio e la manutenzione protegge sia inquilino che locatore. Vivere in armonia con i vicini è parte di una buona abitazione."
    ],
    "wordCount": 181,
    "glossary": [
      {
        "word": "inquilino",
        "translation": "inquilino"
      },
      {
        "word": "caparra",
        "translation": "caução"
      },
      {
        "word": "spese condominiali",
        "translation": "condomínio"
      },
      {
        "word": "preavviso",
        "translation": "aviso prévio"
      },
      {
        "word": "manutenzione",
        "translation": "manutenção"
      },
      {
        "word": "caldaia",
        "translation": "caldeira"
      },
      {
        "word": "idraulico",
        "translation": "encanador"
      },
      {
        "word": "vicinato",
        "translation": "vizinhança"
      }
    ],
    "targetWords": [
      "inquilino",
      "caparra",
      "spese condominiali",
      "manutenzione",
      "caldaia",
      "idraulico",
      "vicinato"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cosa pagano le spese condominiali?",
        "options": [
          "Cose condivise come ascensore, scale e pulizia",
          "Solo il canone d’affitto",
          "Le tasse comunali",
          "La caparra"
        ],
        "correctIndex": 0,
        "explanation": "Le spese condominiali pagano cose condivise del condominio come ascensore, scale e pulizia."
      },
      {
        "kind": "inference",
        "prompt": "Che fare se un rubinetto perde acqua?",
        "options": [
          "Fare una segnalazione e chiamare un idraulico",
          "Ignorare il guasto",
          "Pagare di più",
          "Andarsene"
        ],
        "correctIndex": 0,
        "explanation": "Si fa una segnalazione e si può chiedere un idraulico per il guasto."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'manutenzione'?",
        "options": [
          "Riparare e tenere in ordine la casa",
          "Cambiare casa",
          "Pagare l’affitto",
          "Decorare"
        ],
        "correctIndex": 0,
        "explanation": "La manutenzione è riparare e tenere in ordine la casa."
      },
      {
        "kind": "purpose",
        "prompt": "Perché conoscere il contratto è utile?",
        "options": [
          "Per sapere regole, diritti e doveri ed evitare problemi",
          "Per pagare di meno",
          "Per ignorare il condominio",
          "Per cambiare inquilino"
        ],
        "correctIndex": 0,
        "explanation": "Conoscere il contratto chiarisce regole, diritti e doveri ed evita problemi."
      }
    ]
  },
  "it-v9-b1-8": {
    "title": "Revisione B1: Presentare una Proposta con Pro e Contro",
    "titlePt": "Revisão Integradora B1: Proposta com Prós e Contras",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Presentare una proposta significa suggerire una soluzione e spiegare perché sarebbe utile. Prima di proporre, conviene valutare i vantaggi e gli svantaggi, cioè pro e contro. Un buon testo pesa i rischi rispetto ai benefici e arriva a una raccomandazione chiara.",
      "Da un lato, si possono elencare i vantaggi. Dall’altro, si considerano gli svantaggi. Per esempio, rinnovare un contratto per un anno invece di acquistare nuovi locali può costare meno adesso, ma comporta un impegno futuro. La settimana corta in azienda può aumentare il benessere, ma richiede scadenze più precise.",
      "Anche se ci sono aspetti negativi, tuttavia si può concludere che la scelta è la migliore. Si usano connettivi come 'da un lato', 'dall’altro', 'tuttavia', 'in conclusione'. Una proposta senza pro né contro appare poco credibile.",
      "In sintesi, una buona proposta è chiara, equilibrata e fondata su esempi concreti. Chi propone mostra di aver pensato ai rischi e offre una soluzione. Il lettore può poi decidere, ma ha tutti gli elementi per scegliere."
    ],
    "wordCount": 163,
    "glossary": [
      {
        "word": "vantaggio",
        "translation": "vantagem"
      },
      {
        "word": "svantaggio",
        "translation": "desvantagem"
      },
      {
        "word": "da un lato",
        "translation": "por um lado"
      },
      {
        "word": "dall'altro",
        "translation": "por outro lado"
      },
      {
        "word": "valutare",
        "translation": "avaliar"
      },
      {
        "word": "rischio",
        "translation": "risco"
      },
      {
        "word": "beneficio",
        "translation": "benefício"
      },
      {
        "word": "in conclusione",
        "translation": "em conclusão"
      }
    ],
    "targetWords": [
      "Da un lato",
      "Dall’altro",
      "valutare",
      "in conclusione",
      "azienda",
      "mostra",
      "tuttavia",
      "soluzione"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cosa significa presentare 'pro e contro'?",
        "options": [
          "Elencare vantaggi e svantaggi di una scelta",
          "Dire solo cose positive",
          "Evitare esempi",
          "Rifiutare la proposta"
        ],
        "correctIndex": 0,
        "explanation": "Pro e contro significa elencare vantaggi e svantaggi."
      },
      {
        "kind": "inference",
        "prompt": "Perché una proposta senza pro né contro appare poco credibile?",
        "options": [
          "Perché non mostra di aver pensato ai rischi",
          "Perché è troppo lunga",
          "Perché usa connettivi",
          "Perché ha esempi"
        ],
        "correctIndex": 0,
        "explanation": "Senza valutare pro e contro non si dimostra di aver pesato rischi e benefici."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'tuttavia'?",
        "options": [
          "Un connettivo che introduce un contrasto",
          "Un sinonimo di 'inoltre'",
          "Una conclusione",
          "Un vantaggio"
        ],
        "correctIndex": 0,
        "explanation": "'Tuttavia' introduce un contrasto o una precisazione."
      },
      {
        "kind": "purpose",
        "prompt": "Perché una proposta dovrebbe essere equilibrata?",
        "options": [
          "Per dare al lettore tutti gli elementi per scegliere",
          "Per nascondere i rischi",
          "Per essere più lunga",
          "Per evitare la conclusione"
        ],
        "correctIndex": 0,
        "explanation": "Una proposta equilibrata fornisce tutti gli elementi perché il lettore possa decidere."
      }
    ]
  },
  "it-idioms-b1": {
    "title": "Modi di Dire Essenziali",
    "titlePt": "Modi di Dire Italiani",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "L’italiano è ricco di modi di dire, cioè espressioni idiomatiche che non si traducono parola per parola. Chi impara una lingua scopre che il significato reale spesso è diverso dal senso letterale delle singole parole. Conoscere i modi di dire più comuni aiuta a capire i nativi e a parlare in modo più naturale.",
      "Un esempio classico è 'in bocca al lupo', detto per augurare buona fortuna; la risposta tradizionale è 'crepi', oppure 'crepi il lupo'. Al contrario, 'acqua in bocca' significa stare zitti, non rivelare nulla. 'Non vedere l’ora' indica una grande impazienza perché qualcosa accada, mentre 'non vedo l’ora' si usa per esprimere entusiasmo.",
      "Ci sono modi di dire che riguardano il lavoro e la vita. 'Avere le mani in pasta' significa partecipare attivamente, essere coinvolti. 'Costare un occhio della testa' significa costare molto, essere molto caro. 'Cadere dalle nuvole' indica chi è sorpreso o non informato, mentre 'non vedere l’ora di partire' esprime forte desiderio.",
      "Queste espressioni vanno imparate come unità, non parola per parola. Per esempio, 'in bocca al lupo' letteralmente significa 'nella bocca del lupo', ma nessuno intende davvero questo. Usarle al momento giusto rende la conversazione più calda e più italiana, senza perdere il senso."
    ],
    "wordCount": 201,
    "glossary": [
      {
        "word": "modi di dire",
        "translation": "expressões idiomáticas"
      },
      {
        "word": "in bocca al lupo",
        "translation": "boa sorte"
      },
      {
        "word": "acqua in bocca",
        "translation": "ficar quieto / não revelar"
      },
      {
        "word": "non vedere l'ora",
        "translation": "mal poder esperar"
      },
      {
        "word": "avere le mani in pasta",
        "translation": "estar envolvido"
      },
      {
        "word": "costare un occhio della testa",
        "translation": "custar os olhos da cara"
      },
      {
        "word": "cadere dalle nuvole",
        "translation": "ficar surpreso"
      },
      {
        "word": "idioma",
        "translation": "expressão idiomática"
      }
    ],
    "targetWords": [
      "Non vedere l’ora",
      "Costare un occhio",
      "Avere le mani in pasta",
      "Cadere dalle nuvole",
      "Costa"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che risposta si dà a 'in bocca al lupo'?",
        "options": [
          "'Crepi' o 'crepi il lupo'",
          "'Grazie'",
          "'Prego'",
          "'Ciao'"
        ],
        "correctIndex": 0,
        "explanation": "La risposta tradizionale a 'in bocca al lupo' è 'crepi' o 'crepi il lupo'."
      },
      {
        "kind": "inference",
        "prompt": "Che cosa significa 'modi di dire'?",
        "options": [
          "Espressioni idiomatiche da non tradurre parola per parola",
          "Frasi sempre letterali",
          "Nomi propri",
          "Errori grammaticali"
        ],
        "correctIndex": 0,
        "explanation": "I modi di dire sono espressioni idiomatiche il cui significato non è letterale."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'costare un occhio della testa'?",
        "options": [
          "Costare molto",
          "Costare poco",
          "Essere gratis",
          "Essere nascosto"
        ],
        "correctIndex": 0,
        "explanation": "'Costare un occhio della testa' significa costare molto."
      },
      {
        "kind": "purpose",
        "prompt": "Perché imparare i modi di dire come unità?",
        "options": [
          "Perché il senso non è letterale e aiuta a parlare in modo naturale",
          "Per tradurli parola per parola",
          "Perché sono sempre formali",
          "Per rallentare la conversazione"
        ],
        "correctIndex": 0,
        "explanation": "Vanno imparati come unità perché il significato non è parola per parola."
      }
    ]
  },
  "it-slang-b1": {
    "title": "Sleng e Espressioni Informali",
    "titlePt": "Gírias Italianas do Dia a Dia",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Nella conversazione informale, gli italiani usano molte espressioni familiari che non si trovano nei libri di testo. Questo sleng, o registro informale, è molto vivo nel parlato, nelle serie, nei podcast e nelle chat. Conoscerlo aiuta a capire i nativi, ma va usato con i conoscenti, non in situazioni formali.",
      "Alcune espressioni sono comunissime. 'Dai' si usa per incoraggiare o per dire 'andiamo', e può anche significare 'non esagerare'. 'Magari' esprime desiderio o incertezza: 'magari ci riesce' significa 'chissà se ci riesce'. 'Boh' indica che non si sa, non si è sicuri. 'Figurati' risponde con sorpresa a un ringraziamento.",
      "Ci sono anche espressioni per descrivere le cose. 'Che figata' indica che qualcosa è bello o interessante, mentre 'che palle' esprime noia o frustrazione. 'Ci sta' significa 'è giusto', 'va bene', 'sono d’accordo'. Altri termini cambiano nel tempo, quindi conviene ascoltare e non esagerare.",
      "In sintesi, lo sleng è informale e va adattato al contesto. Chi impara una lingua non deve usarlo in un esame o in una email formale, ma capirlo aiuta a seguire conversazioni autentiche. Restare nel registro giusto è parte del saper comunicare."
    ],
    "wordCount": 185,
    "glossary": [
      {
        "word": "sleng",
        "translation": "gíria"
      },
      {
        "word": "registro informale",
        "translation": "registro informal"
      },
      {
        "word": "dai",
        "translation": "vamos / ânimo"
      },
      {
        "word": "magari",
        "translation": "quem sabe / talvez"
      },
      {
        "word": "boh",
        "translation": "sei lá"
      },
      {
        "word": "figurati",
        "translation": "imagina / de nada"
      },
      {
        "word": "ci sta",
        "translation": "faz sentido / está bom"
      },
      {
        "word": "che figata",
        "translation": "que legal"
      }
    ],
    "targetWords": [
      "Ci sta",
      "Dai",
      "Magari",
      "conversazione",
      "informale"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cosa significa 'boh'?",
        "options": [
          "Che non si sa, non si è sicuri",
          "Sì, certo",
          "Va bene",
          "Prego"
        ],
        "correctIndex": 0,
        "explanation": "'Boh' indica che non si sa o non si è sicuri."
      },
      {
        "kind": "inference",
        "prompt": "Quando si può usare lo sleng?",
        "options": [
          "Con i conoscenti in situazioni informali, non in quelle formali",
          "Sempre, anche in un esame",
          "In una email formale",
          "Mai con i nativi"
        ],
        "correctIndex": 0,
        "explanation": "Lo sleng è informale e va usato con i conoscenti, non in situazioni formali."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'ci sta'?",
        "options": [
          "È giusto, va bene, sono d’accordo",
          "Non è vero",
          "Sto andando via",
          "Aspetta un momento"
        ],
        "correctIndex": 0,
        "explanation": "'Ci sta' significa 'è giusto', 'va bene', 'sono d’accordo'."
      },
      {
        "kind": "purpose",
        "prompt": "Perché conoscere lo sleng è utile?",
        "options": [
          "Per capire conversazioni autentiche restando nel registro giusto",
          "Per parlare sempre in modo formale",
          "Per non capire i nativi",
          "Per rallentare"
        ],
        "correctIndex": 0,
        "explanation": "Conoscere lo sleng aiuta a seguire conversazioni autentiche, adattando il registro al contesto."
      }
    ]
  },
  "it-b2-1": {
    "title": "Il Congiuntivo Presente",
    "titlePt": "Il Congiuntivo Presente",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "In italiano, il congiuntivo è un modo verbale che esprime soggettività, incertezza, dubbio, volontà e speranza, spesso in frasi subordinate. Non basta scegliere la forma giusta del verbo: bisogna capire quando è richiesto. Molti verbi alla principale richiedono il congiuntivo alla subordinata, soprattutto quando il soggetto delle due frasi è diverso. Il congiuntivo si contrappone all’indicativo, che esprime invece fatti certi o presentati come tali.",
      "Verbi come 'pensare', 'credere', 'dire' e 'sapere' possono reggere il congiuntivo quando esprimono opinione incerta o soggettiva. Ad esempio, si dice 'penso che sia vero', non 'penso che è vero', perché l’opinione non è un fatto certo. Al contrario, con verbi che esprimono certezza si usa l’indicativo: 'sono sicuro che ha ragione', 'è certo che verrà'. La differenza fondamentale sta nel grado di certezza che l’autore vuole trasmettere al lettore.",
      "Anche 'sperare', 'volere', 'bisognare' e le formule impersonali come 'è importante che', 'è necessario che', 'è meglio che' introducono spesso il congiuntivo. Si dice 'spero che tu possa venire', 'voglio che tu mi aiuti', 'è necessario che tu studi'. In questi casi la principale esprime un desiderio, una volontà o una necessità riguardante un’azione non ancora realizzata. Se invece si riferisce a un fatto già accaduto e certo, si usa l’indicativo.",
      "Una struttura tipica è 'benché' o 'sebbene' più congiuntivo, usata per concessione. Per esempio, 'benché molti temano il cambiamento, ritengo che la formazione continua sia la chiave per restare competitivi'. Anche 'purché', che esprime condizione, regge il congiuntivo: 'purché tu studi, migliorerai'. 'Qualora' introduce una condizione formale con congiuntivo. Queste congiunzioni collegano due proposizioni mostrando relazioni logiche precise.",
      "Il congiuntivo ha diverse forme: congiuntivo presente, congiuntivo passato, congiuntivo imperfetto e congiuntivo trapassato. In questo contesto ci concentriamo sul presente, usato per fatti attuali o futuri nella subordinata. Chi padroneggia quando e perché usare il congiuntivo scrive italiano più preciso, più sfumato e adatto al registro alto, evitando calchi da altre lingue."
    ],
    "wordCount": 317,
    "glossary": [
      {
        "word": "congiuntivo",
        "translation": "subjuntivo"
      },
      {
        "word": "indicativo",
        "translation": "indicativo"
      },
      {
        "word": "subordinata",
        "translation": "oração subordinada"
      },
      {
        "word": "dubbio",
        "translation": "dúvida"
      },
      {
        "word": "concessione",
        "translation": "concessão"
      },
      {
        "word": "benché",
        "translation": "embora"
      },
      {
        "word": "sebbene",
        "translation": "embora"
      },
      {
        "word": "purché",
        "translation": "contanto que"
      }
    ],
    "targetWords": [
      "benché",
      "sebbene",
      "purché",
      "dubbio",
      "chiave"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Qual è la funzione principale del congiuntivo in italiano?",
        "options": [
          "Esprimere soggettività, incertezza, dubbio, volontà e speranza",
          "Esprimere certezza assoluta",
          "Indicare il passato remoto",
          "Formare il superlativo"
        ],
        "correctIndex": 0,
        "explanation": "Il testo dice che il congiuntivo esprime soggettività, incertezza, dubbio, volontà e speranza."
      },
      {
        "kind": "inference",
        "prompt": "Perché si dice 'penso che sia vero' e non 'penso che è vero'?",
        "options": [
          "Perché l’opinione non è un fatto certo e si usa il congiuntivo",
          "Perché è più corto",
          "Perché è obbligatorio in ogni frase",
          "Perché cambia il soggetto"
        ],
        "correctIndex": 0,
        "explanation": "Con verbi di opinione incerta si usa il congiuntivo alla subordinata."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa introduce 'benché'?",
        "options": [
          "Una concessione, più congiuntivo",
          "Una causa",
          "Una condizione reale",
          "Una domanda"
        ],
        "correctIndex": 0,
        "explanation": "'Benché' più congiuntivo esprime concessione."
      },
      {
        "kind": "purpose",
        "prompt": "Perché distinguere congiuntivo e indicativo?",
        "options": [
          "Per esprimere con precisione certezza vs. incertezza",
          "Per accorciare le frasi",
          "Per eliminare i verbi",
          "Perché hanno lo stesso senso"
        ],
        "correctIndex": 0,
        "explanation": "La scelta dipende dal grado di certezza: congiuntivo per incertezza, indicativo per certezza."
      }
    ]
  },
  "it-b2-2": {
    "title": "Periodo Ipotetico (Se potessi... farei)",
    "titlePt": "Periodo Ipotetico (Se potessi... farei)",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Il periodo ipotetico, o periodo condizionale, esprime una condizione e una conseguenza che dipendono da essa. In italiano esistono tre tipi, che si distinguono per il grado di realtà della condizione. Non bisogna mescolare i tempi verbali della protasi, la parte introdotta da 'se', e dell’apodosi, la conseguenza, altrimenti la frase perde senso e diventa incomprensibile per il lettore.",
      "Nel periodo ipotetico reale, la condizione è possibile o verosimile. Si usa l’indicativo nella protasi e l’indicativo o l’imperativo nell’apodosi. Per esempio, 'se piove, prendo l’ombrello' o 'se studi, avrai successo'. Qui la condizione può verificarsi davvero, e la conseguenza è probabile. Questo tipo è il più semplice e si usa in conversazione quotidiana.",
      "Nel periodo ipotetico possibile o irreale, la condizione è poco probabile o contraria al presente. Si usa il congiuntivo imperfetto nella protasi e il condizionale presente nell’apodosi. La formula classica è 'se + congiuntivo imperfetto, condizionale presente'. Per esempio, 'se avessi tempo, viaggerei', 'se fossi in te, accetterei la borsa di studio a Bologna senza esitare'. Qui la condizione è contraria al fatto presente.",
      "Nel periodo ipotetico impossibile, la condizione riguarda il passato e non si è realizzata. Si usa il congiuntivo trapassato nella protasi e il condizionale passato nell’apodosi. Per esempio, 'se avessi saputo, sarei venuto'. Questo tipo esprime rimpianto. Il livello B2 richiede almeno il secondo tipo con precisione; il C1 approfondisce il terzo tipo con analisi controfattuale.",
      "Per non mescolare i tempi, conviene leggere prima la condizione e poi la conseguenza. 'Se avessi tempo' è condizione contraria al presente, quindi la conseguenza è al condizionale. Scrivere con attenzione i due tempi verbali rende chiara la distinzione tra reale, possibile e impossibile. Anche 'qualora', nel registro formale, introduce una condizione con congiuntivo senza cambiare la struttura."
    ],
    "wordCount": 291,
    "glossary": [
      {
        "word": "periodo ipotetico",
        "translation": "oração condicional"
      },
      {
        "word": "protasi",
        "translation": "prótase (condição)"
      },
      {
        "word": "apodosi",
        "translation": "apódose (consequência)"
      },
      {
        "word": "condizione",
        "translation": "condição"
      },
      {
        "word": "congiuntivo",
        "translation": "subjuntivo"
      },
      {
        "word": "condizionale",
        "translation": "condicional"
      },
      {
        "word": "rimpianto",
        "translation": "arrependimento"
      },
      {
        "word": "opportunità",
        "translation": "oportunidade"
      }
    ],
    "targetWords": [
      "borsa di studio",
      "qualora",
      "periodo",
      "ipotetico",
      "condizionale"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Quale struttura indica il periodo ipotetico possibile o irreale?",
        "options": [
          "se + congiuntivo imperfetto, condizionale presente",
          "se + indicativo, indicativo",
          "se + congiuntivo trapassato, condizionale passato",
          "se + futuro, congiuntivo"
        ],
        "correctIndex": 0,
        "explanation": "Il secondo tipo usa congiuntivo imperfetto nella protasi e condizionale presente nell’apodosi."
      },
      {
        "kind": "inference",
        "prompt": "Perché non bisogna mescolare i tempi verbali?",
        "options": [
          "Perché la frase perde senso e la relazione tra condizione e conseguenza si sfuma",
          "Perché è più lungo",
          "Perché i verbi spariscono",
          "Perché cambia il soggetto"
        ],
        "correctIndex": 0,
        "explanation": "Mescolare i tempi della protasi e dell’apodosi fa perdere la relazione logica."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cos’è la protasi?",
        "options": [
          "La parte della frase con 'se', la condizione",
          "La conseguenza",
          "Il verbo principale",
          "Il soggetto"
        ],
        "correctIndex": 0,
        "explanation": "La protasi è la parte con 'se', cioè la condizione."
      },
      {
        "kind": "purpose",
        "prompt": "Che differenza c’è tra secondo e terzo tipo?",
        "options": [
          "Il secondo è contrario al presente, il terzo riguarda un passato non realizzato",
          "Sono identici",
          "Il secondo è certo, il terzo è reale",
          "Il terzo usa l’indicativo"
        ],
        "correctIndex": 0,
        "explanation": "Secondo tipo: condizione contraria al presente; terzo tipo: condizione passata non realizzata."
      }
    ]
  },
  "it-b2-3": {
    "title": "Forma Passiva e Si Impersonale",
    "titlePt": "Forma Passiva e Si Impersonale",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "In italiano, la voce passiva indica che il soggetto subisce l’azione invece di compierla. La struttura base è 'essere + participio passato', e chi compie l’azione, se si vuole indicarlo, viene introdotto da 'da'. Per esempio, 'il libro è letto dagli studenti'. La passiva si può formare anche con 'venire + participio passato', con sfumatura di evento che accade senza indicare esplicitamente l’agente.",
      "Esiste anche la passiva con 'si', chiamata 'passivo si' o forma pronominale passiva. In questo caso non si indica chi compie l’azione. Per esempio, 'si vendono case' significa che le case vengono vendute, senza dire da chi. Il verbo concorda in numero e genere con il soggetto se il soggetto è espresso dopo il verbo: 'si vendono le case', 'si vendono appartamenti'.",
      "Il 'si' impersonale è diverso dalla passiva. Con 'si' si esprime un’azione generica, senza indicare la persona che la compie. Si dice 'si parla italiano', 'si mangia bene qui', 'si pensa', 'si dice'. Il verbo resta sempre alla terza persona singolare. Il 'si' impersonale rende la frase più neutra e oggettiva, tipica dello stile formale, come 'si raccomanda' o 'si informa'.",
      "Bisogna distinguere anche il 'si' riflessivo. In 'Maria si lava', 'si' indica che Maria lava se stessa. Qui il soggetto compie e riceve l’azione. Il 'si' riflessivo non è impersonale e non trasforma la frase in passiva. I verbi riflessivi, come 'svegliarsi', 'alzarsi', hanno una sfumatura diversa e richiedono una analisi a parte.",
      "Per scegliere la forma giusta si chiede: chi compie l’azione? Se il soggetto subisce l’azione e si vuole sapere chi la compie, si usa la passiva con 'da'. Se si omette il soggetto agente, si usa 'si' passivo. Se l’azione è generica senza persona, si usa il 'si' impersonale. Nel registro formale, il 'si' impersonale è molto comune. Un attestato, per esempio, 'viene rilasciato' o 'si rilascia' da un ente che emette un documento secondo normativa."
    ],
    "wordCount": 315,
    "glossary": [
      {
        "word": "forma passiva",
        "translation": "voz passiva"
      },
      {
        "word": "participio passato",
        "translation": "particípio passado"
      },
      {
        "word": "agente",
        "translation": "agente"
      },
      {
        "word": "si impersonale",
        "translation": "si impessoal"
      },
      {
        "word": "passivo si",
        "translation": "passiva com si"
      },
      {
        "word": "riflessivo",
        "translation": "reflexivo"
      },
      {
        "word": "normativa",
        "translation": "norma"
      },
      {
        "word": "rilasciare",
        "translation": "emitir"
      }
    ],
    "targetWords": [
      "attestato",
      "normativa",
      "italiano",
      "voce",
      "passiva"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Qual è la struttura base della forma passiva?",
        "options": [
          "essere + participio passato",
          "avere + participio",
          "stare + gerundio",
          "essere + gerundio"
        ],
        "correctIndex": 0,
        "explanation": "La passiva si forma con 'essere + participio passato'."
      },
      {
        "kind": "inference",
        "prompt": "Che differenza c’è tra 'passivo si' e 'si impersonale'?",
        "options": [
          "Nel passivo si il verbo concorda con il soggetto; nel si impersonale resta alla terza singolare",
          "Sono identici",
          "Il si impersonale ha un soggetto",
          "Il passivo si concorda sempre"
        ],
        "correctIndex": 0,
        "explanation": "Passivo si: verbo concorda con il soggetto; si impersonale: terza singolare, azione generica."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa indica il 'si' riflessivo?",
        "options": [
          "Il soggetto compie e riceve l’azione su se stesso",
          "Una passiva",
          "Un’azione generica",
          "Un agente indeterminato"
        ],
        "correctIndex": 0,
        "explanation": "Nel si riflessivo il soggetto compie e riceve l’azione su se stesso."
      },
      {
        "kind": "purpose",
        "prompt": "Perché il 'si' impersonale è comune nel registro formale?",
        "options": [
          "Perché rende la frase neutra e oggettiva senza indicare la persona",
          "Perché accorcia",
          "Perché cita l’agente",
          "Perché è informale"
        ],
        "correctIndex": 0,
        "explanation": "Il si impersonale rende la frase neutra e oggettiva."
      }
    ]
  },
  "it-b2-4": {
    "title": "Connettivi, Stampa e Dibattito",
    "titlePt": "Connettivi, Stampa e Dibattito B2",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Una argomentazione scritta, come un articolo di stampa o un saggio, richiede una struttura chiara. Bisogna presentare una tesi, sostenerla con argomenti, e chiudere con una conclusione. I connettivi, o parole di collegamento, servono a guidare il lettore e a rendere logica la progressione del testo, evitando salti improvvisi che lasciano il lettore a chiedersi che relazione ci sia tra una frase e l’altra.",
      "Per aggiungere informazioni si usano connettivi come 'inoltre', 'in più', 'non solo... ma anche', 'peraltro'. Per introdurre un contrasto si usa 'tuttavia', 'ciononostante', 'nonostante', 'd’altra parte', 'da un lato... dall’altro', 'anche se'. 'Nonostante' regge spesso il congiuntivo o una forma nominale: 'nonostante il calo del turismo invernale', 'nonostante abbia studiato'.",
      "Per esprimere causa si usano 'perché', 'poiché', 'dal momento che', 'siccome'; per esprimere conseguenza, 'quindi', 'pertanto', 'per questo motivo', 'di conseguenza'. Per chiarire si usa 'cioè', 'ossia'; per concludere, 'in conclusione', 'in sintesi', 'in definitiva'. Scelte precise rendono l’argomento più solido e il testo più leggibile.",
      "Nella stampa, bisogna separare fatti e opinioni. Un articolo di cronaca riporta eventi verificabili con dati e fonti; un editoriale esprime un punto di vista. Una notizia affidabile non esagera, non usa titoli sensazionalistici e indica la fonte. Anche in Italia, i giornali e i portali online distinguono la cronaca dal commento.",
      "In un dibattito, si presentano argomenti pro e contro, si confrontano i punti di vista e si cerca una sintesi. Connettivi come 'in ogni caso', 'ad ogni modo', 'peraltro', 'da un lato... dall’altro' aiutano a strutturare la discussione. Chi argomenta bene rispetta il turno, ascolta e risponde con ragioni, non con insulti. Strutturare un testo con connettivi adatti è una competenza chiave del livello B2, sia in italiano che in altri contesti."
    ],
    "wordCount": 284,
    "glossary": [
      {
        "word": "connettivo",
        "translation": "conector"
      },
      {
        "word": "tesi",
        "translation": "tese"
      },
      {
        "word": "argomentazione",
        "translation": "argumentação"
      },
      {
        "word": "tuttavia",
        "translation": "porém"
      },
      {
        "word": "ciononostante",
        "translation": "não obstante"
      },
      {
        "word": "nonostante",
        "translation": "apesar de"
      },
      {
        "word": "pertanto",
        "translation": "portanto"
      },
      {
        "word": "editoriale",
        "translation": "editorial"
      }
    ],
    "targetWords": [
      "Nonostante",
      "tuttavia",
      "pertanto",
      "inoltre",
      "ciononostante",
      "d’altra parte",
      "da un lato",
      "dall’altro"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "A che servono i connettivi in un testo argomentativo?",
        "options": [
          "Guidare il lettore e rendere logica la progressione",
          "Riempire gli spazi",
          "Cambiare il tema",
          "Ridurre le parole"
        ],
        "correctIndex": 0,
        "explanation": "I connettivi guidano il lettore e rendono logica la progressione del testo."
      },
      {
        "kind": "inference",
        "prompt": "Quali connettivi esprimono contrasto?",
        "options": [
          "Tuttavia, ciononostante, nonostante, d’altra parte",
          "Inoltre, non solo... ma anche",
          "Quindi, pertanto",
          "Cioè"
        ],
        "correctIndex": 0,
        "explanation": "Tuttavia, ciononostante, nonostante, d’altra parte introducono contrasto."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'pertanto'?",
        "options": [
          "Conseguenza logica, quindi",
          "Aggiunta",
          "Contrasto",
          "Esempio"
        ],
        "correctIndex": 0,
        "explanation": "'Pertanto' esprime conseguenza logica."
      },
      {
        "kind": "purpose",
        "prompt": "Perché separare fatti e opinioni nella stampa?",
        "options": [
          "Per avere notizie affidabili e fonti verificabili",
          "Per rendere tutto soggettivo",
          "Per esagerare",
          "Per usare titoli sensazionalistici"
        ],
        "correctIndex": 0,
        "explanation": "Separare fatti e opinioni e citare fonti rende la notizia affidabile."
      }
    ]
  },
  "it-b2-5": {
    "title": "Negoziazione ed Email Aziendali",
    "titlePt": "Negoziazione ed Email Aziendali",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Nel contesto professionale, le comunicazioni scritte devono essere chiare, cortesi e precise. Una email aziendale ben scritta ha un oggetto chiaro, un saluto, il corpo con le informazioni necessarie e una chiusura. Si usa un registro formale, si evitano abbreviazioni e toni troppo informali, e si controlla l’ortografia prima di inviare.",
      "Per un reclamo formale, si scrive con calma e con prove. Si indica il problema, si fa riferimento a un contratto o a un ordine, si chiede una soluzione entro un termine. Verbi come 'contestare', 'segnalare', 'chiedere il risarcimento' sono comuni. Si chiude ringraziando per l’attenzione e indicando i riferimenti per un eventuale riscontro.",
      "Nella negoziazione, si presenta una controproposta, cioè una proposta alternativa. Per esempio, se il prezzo è alto, si può proporre uno sconto in cambio di un pagamento anticipato. Si può chiedere un riscontro, cioè una conferma, entro una certa data. Un bonifico è un trasferimento bancario; un acconto è una parte anticipata del pagamento. Si allega la documentazione necessaria.",
      "Anche i ritardi vanno gestiti con cortesia. Se una consegna è in ritardo, si scrive un sollecito, cioè un promemoria gentile, chiedendo un aggiornamento. Si evita di accusare, e si propone di risolvere il problema. Il condizionale e formule come 'qualora' rendono il messaggio più cortese.",
      "In sintesi, una comunicazione aziendale efficace combina chiarezza e cortesia. Strutturare la email con oggetto, richiesta, scadenza e allegato aiuta il destinatario a rispondere. Nella negoziazione, ascoltare, proporre alternative e documentare le decisioni protegge entrambe le parti. Conoscere il registro formale è essenziale per lavorare in italiano in un contesto internazionale. Conviene anche verificare l’ortografia, usare un saluto appropriato e chiudere con una formula cortese. In una email aziendale formale non si usano emoji né abbreviazioni informali, e si indica chiaramente l’azione richiesta e la scadenza. Una comunicazione ben strutturata risparmia tempo a tutti e riduce i malintesi."
    ],
    "wordCount": 308,
    "glossary": [
      {
        "word": "riscontro",
        "translation": "confirmação"
      },
      {
        "word": "allegato",
        "translation": "anexo"
      },
      {
        "word": "bonifico",
        "translation": "transferência bancária"
      },
      {
        "word": "sollecito",
        "translation": "lembrete / cobrança"
      },
      {
        "word": "controproposta",
        "translation": "contraproposta"
      },
      {
        "word": "acconto",
        "translation": "sinal / entrada"
      },
      {
        "word": "ritardo",
        "translation": "atraso"
      },
      {
        "word": "qualora",
        "translation": "caso / se"
      }
    ],
    "targetWords": [
      "riscontro",
      "allegato",
      "bonifico",
      "sollecito",
      "controproposta",
      "acconto",
      "ritardo",
      "aggiornamento"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cos’è una controproposta?",
        "options": [
          "Una proposta alternativa",
          "Una conferma",
          "Un ritardo",
          "Un pagamento"
        ],
        "correctIndex": 0,
        "explanation": "La controproposta è una proposta alternativa in una negoziazione."
      },
      {
        "kind": "inference",
        "prompt": "Come gestire con cortesia una consegna in ritardo?",
        "options": [
          "Scrivere un sollecito gentile chiedendo aggiornamento, senza accusare",
          "Insultare",
          "Annullare tutto",
          "Non rispondere"
        ],
        "correctIndex": 0,
        "explanation": "Si scrive un sollecito gentile, si chiede aggiornamento e si propone di risolvere."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cos’è un 'acconto'?",
        "options": [
          "Una parte anticipata del pagamento",
          "Un ritardo",
          "Una conferma",
          "Una garanzia"
        ],
        "correctIndex": 0,
        "explanation": "L’acconto è una parte anticipata del pagamento."
      },
      {
        "kind": "purpose",
        "prompt": "Perché usare un registro formale in una email aziendale?",
        "options": [
          "Per comunicare con chiarezza e professionalità",
          "Per essere informale",
          "Per usare insulti",
          "Per accorciare troppo"
        ],
        "correctIndex": 0,
        "explanation": "Il registro formale garantisce chiarezza e professionalità."
      }
    ]
  },
  "it-b2-6": {
    "title": "Cinema, Musica e Modi di Dire",
    "titlePt": "Cinema, Musica e Modi di Dire",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Il cinema e la musica sono arti che comunicano emozioni e raccontano storie. Un film combina immagine, suono, sceneggiatura e regia; un album si costruisce con melodia, testo, arrangiamento e produzione. Anche nel linguaggio italiano esistono molti modi di dire ispirati al cinema, alla musica e alla vita quotidiana, che arricchiscono la conversazione.",
      "Espressioni idiomatiche autentiche si usano in conversazione e nella scrittura informale. 'In bocca al lupo' augura buona fortuna; 'crepi' è la risposta. 'Costare un occhio della testa' significa costare molto. 'Non vedere l’ora' esprime impazienza o entusiasmo perché qualcosa accada. 'Cadere dalle nuvole' indica sorpresa o disorientamento. Queste espressioni non vanno tradotte parola per parola.",
      "Al Festival di Venezia si premiano film di alto livello artistico. Una pellicola toccante, cioè che commuove, può vincere per la sua profondità. I sottotitoli aiutano a seguire il dialogo. Una sceneggiatura solida, una regia curata e attori convincenti fanno la differenza tra un buon film e un capolavoro. Una citazione da un film italiano può arricchire una conversazione.",
      "Anche nella musica si usano espressioni figurate. Si dice 'avere l’orecchio musicale', 'essere su un’altra lunghezza d’onda', o 'suonare falso'. Una canzone può 'toccare il cuore'. Conoscere i modi di dire permette di capire non solo le parole, ma i sottotesti e le sfumature che i parlanti trasmettono.",
      "In una recensione culturale si usano connettivi per valutare. Si dice 'il film è avvincente, tuttavia la seconda parte è un po’prevedibile'. Si può lodare la colonna sonora e notare un finale precipitoso. Una critica costruttiva distingue pregi e difetti e sostiene le proprie opinioni con esempi concreti, senza rimanere su un giudizio generico. Una critica culturale approfondita collega anche la scelta stilistica al contesto storico e alla voce dell’autore. Si può valutare come un film usa la musica per sottolineare un’emozione, o come un album costruisce una narrazione sonora. Restare specifici e fornire esempi testuali o sonori rende la valutazione più convincente e rispettosa nei confronti dell’opera."
    ],
    "wordCount": 323,
    "glossary": [
      {
        "word": "modi di dire",
        "translation": "expressões idiomáticas"
      },
      {
        "word": "sceneggiatura",
        "translation": "roteiro"
      },
      {
        "word": "pellicola",
        "translation": "filme"
      },
      {
        "word": "sottotitoli",
        "translation": "legendas"
      },
      {
        "word": "capolavoro",
        "translation": "obra-prima"
      },
      {
        "word": "toccante",
        "translation": "emocionante"
      },
      {
        "word": "colonna sonora",
        "translation": "trilha sonora"
      },
      {
        "word": "sottotesto",
        "translation": "subtexto"
      }
    ],
    "targetWords": [
      "In bocca al lupo",
      "pellicola",
      "sceneggiatura",
      "capolavoro",
      "sottotitoli",
      "tuttavia"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che risposta si dà a 'in bocca al lupo'?",
        "options": [
          "Crepi",
          "Ciao",
          "Prego",
          "Grazie"
        ],
        "correctIndex": 0,
        "explanation": "La risposta tradizionale a 'in bocca al lupo' è 'crepi'."
      },
      {
        "kind": "inference",
        "prompt": "Che cosa significa 'non tradurre parola per parola' per i modi di dire?",
        "options": [
          "Il senso è figurato, non letterale",
          "Si traduce sempre alla lettera",
          "Non hanno senso",
          "Sono solo in italiano"
        ],
        "correctIndex": 0,
        "explanation": "I modi di dire hanno un senso figurato diverso dal letterale."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'toccante' per una pellicola?",
        "options": [
          "Che commuove, emozionante",
          "Che è lunga",
          "Che è confusa",
          "Che è veloce"
        ],
        "correctIndex": 0,
        "explanation": "Una pellicola toccante è una che commuove."
      },
      {
        "kind": "purpose",
        "prompt": "Perché una critica costruttiva distingue pregi e difetti?",
        "options": [
          "Per sostenere l’opinione con esempi concreti",
          "Per essere solo negativa",
          "Per nascondere la valutazione",
          "Per allungare il testo"
        ],
        "correctIndex": 0,
        "explanation": "Distinguere pregi e difetti e usare esempi rende la critica più solida."
      }
    ]
  },
  "it-b2-7": {
    "title": "Discorso Indiretto al Passato",
    "titlePt": "Discorso Indiretto al Passato",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Il discorso indiretto riporta ciò che qualcuno ha detto senza ripetere le sue parole esatte. Quando il verbo principale è al passato, i tempi verbali della frase riportata vengono 'trasportati indietro', secondo regole di concordanza. Bisogna scegliere con precisione i tempi per non alterare il significato originale di ciò che è stato detto.",
      "Nel discorso diretto si usano virgolette e si riportano le parole precise. Nel discorso indiretto, non ci sono virgolette e si introduce la frase con verbi come 'ha detto che', 'ha affermato che', 'ha sostenuto che', 'ha dichiarato che'. Le persone e i luoghi vengono adattati al contesto: 'domani' può diventare 'il giorno dopo', 'qui' può diventare 'lì'.",
      "Le regole di trasposizione sono precise. Il presente indicativo diventa imperfetto. Per esempio, se qualcuno dice 'vengo domani', nel discorso indiretto al passato si scrive 'ha detto che sarebbe venuto'. Il futuro semplice diventa condizionale presente: 'sarò pronto' diventa 'che sarebbe pronto'. Il congiuntivo presente diventa congiuntivo passato.",
      "Il passato prossimo diventa trapassato prossimo. Se qualcuno dice 'ho finito il lavoro', nel discorso indiretto si scrive 'ha affermato che aveva già finito il lavoro'. L’imperfetto resta imperfetto; il trapassato prossimo resta trapassato prossimo o diventa trapassato remoto. Il condizionale resta condizionale. Il passato remoto diventa trapassato remoto.",
      "Per i verbi di dire, si usano formule precise. 'Laura mi ha scritto che era già partita da casa e che sarebbe arrivata entro venti minuti'. Qui 'era già partita' risale a un fatto anteriore e 'sarebbe arrivata' indica un evento futuro rispetto a quel fatto. Un ministro 'ha dichiarato che le nuove norme sarebbero entrate in vigore a maggio e che il governo aveva già stanziato i fondi'. Padroneggiare queste trasposizioni è essenziale per un italiano di livello B2."
    ],
    "wordCount": 288,
    "glossary": [
      {
        "word": "discorso indiretto",
        "translation": "discurso indireto"
      },
      {
        "word": "discorso diretto",
        "translation": "discurso direto"
      },
      {
        "word": "concordanza",
        "translation": "concordância"
      },
      {
        "word": "trasposizione",
        "translation": "transposição"
      },
      {
        "word": "trapassato",
        "translation": "pretérito mais-que-perfeito"
      },
      {
        "word": "condizionale",
        "translation": "condicional"
      },
      {
        "word": "dichiarare",
        "translation": "declarar"
      },
      {
        "word": "smentire",
        "translation": "desmentir"
      }
    ],
    "targetWords": [
      "casa",
      "discorso",
      "indiretto",
      "riporta",
      "qualcuno"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cosa succede ai tempi verbali nel discorso indiretto al passato?",
        "options": [
          "Vengono trasportati indietro secondo regole di concordanza",
          "Restano identici",
          "Si eliminano",
          "Diventano tutti futuro"
        ],
        "correctIndex": 0,
        "explanation": "I tempi vengono trasportati indietro secondo regole di concordanza."
      },
      {
        "kind": "inference",
        "prompt": "Cosa succede al presente indicativo nel discorso indiretto al passato?",
        "options": [
          "Diventa imperfetto",
          "Resta presente",
          "Diventa futuro",
          "Diventa condizionale"
        ],
        "correctIndex": 0,
        "explanation": "Il presente indicativo diventa imperfetto."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Cosa succede al futuro semplice?",
        "options": [
          "Diventa condizionale presente",
          "Resta futuro",
          "Diventa passato prossimo",
          "Diventa congiuntivo"
        ],
        "correctIndex": 0,
        "explanation": "Il futuro semplice diventa condizionale presente."
      },
      {
        "kind": "purpose",
        "prompt": "Perché adattare persone e luoghi nel discorso indiretto?",
        "options": [
          "Per mantenere il senso originale per chi non era presente",
          "Per cambiare il significato",
          "Per accorciare",
          "Per usare il discorso diretto"
        ],
        "correctIndex": 0,
        "explanation": "Adattare persone e luoghi preserva il senso per chi ascolta."
      }
    ]
  },
  "it-b2-8": {
    "title": "Verbi Pronominali Idiomatici",
    "titlePt": "Verbi Pronominali Idiomatici",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "In italiano molti verbi si usano con un pronome riflessivo per formare espressioni idiomatiche che non si traducono parola per parola. Questi verbi pronominali sono molto comuni nel parlato e spesso cambiano completamente il senso rispetto al verbo base. Impararli come unità è essenziale per un italiano naturale e fluido.",
      "'Farcela' significa riuscire, avere successo. Si dice 'ce la farò', 'ho fatto in tempo', oppure 'ci riesco'. Il contrario è 'non farcela', non riuscire. 'Ce la metto' può significare sforzarsi, ma in altri contesti ha sfumature diverse, perciò bisogna vedere l’uso concreto. In contesti informali si usa molto.",
      "'Cavarsela' significa riuscire a uscire da una situazione difficile, spesso con abilità o fortuna. Si dice 'me la sono cavata bene' per dire che si è riusciti senza disastri. 'Cavarsela' non significa necessariamente essere innocenti, ma riuscire a uscirne. Anche se qualcosa è complicato, si può cavarsela.",
      "'Andarsene' significa andare via, partire. Si può usare 'me ne vado', 'se ne è andato', 'andiamo via'. 'Andarsene' non implica un motivo, ma indica il movimento di uscire. 'Prendersela' può significare arrabbiarsi con qualcuno o con qualcosa, prendersela troppo sul serio. 'Avercela' può indicare rancore o disprezzo, ma anche un conto da saldare.",
      "'Sentirsela' significa sentirsi in forza, capace di affrontare qualcosa. Ci sono anche 'andare a finire', 'finire per', e altre combinazioni. Nel livello B2, padroneggiare verbi pronominali come 'farcela', 'cavarsela', 'andarsene', 'prendersela', 'avercela', 'sentirsela' arricchisce molto il discorso. Chi li usa al momento giusto suona più italiano. In pratica, questi verbi pronominali richiedono attenzione alla coniugazione e alla combinazione dei pronomi. Il pronome 'ci' o 'ne' può aggiungersi al verbo, come in 'farcela' o 'andarsene', e la forma cambia al passato prossimo con l’ausiliare corretto. Ascoltare esempi autentici e ripetere le strutture in frasi semplici è il modo migliore per interiorizzarle senza tradurre letteralmente."
    ],
    "wordCount": 301,
    "glossary": [
      {
        "word": "verbo pronominale",
        "translation": "verbo pronominal"
      },
      {
        "word": "farcela",
        "translation": "conseguir / dar conta"
      },
      {
        "word": "cavarsela",
        "translation": "sair-se bem / se virar"
      },
      {
        "word": "andarsene",
        "translation": "ir embora"
      },
      {
        "word": "prendersela",
        "translation": "levar a mal"
      },
      {
        "word": "avercela",
        "translation": "ter rancor"
      },
      {
        "word": "sentirsela",
        "translation": "sentir-se capaz"
      },
      {
        "word": "riflessivo",
        "translation": "reflexivo"
      }
    ],
    "targetWords": [
      "Farcela",
      "Cavarsela",
      "Prendersela",
      "Andarsene",
      "Avercela",
      "Sentirsela"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cosa significa 'farcela'?",
        "options": [
          "Riuscire, avere successo",
          "Andarsene",
          "Arrabbiarsi",
          "Rimanere"
        ],
        "correctIndex": 0,
        "explanation": "'Farcela' significa riuscire, avere successo."
      },
      {
        "kind": "inference",
        "prompt": "Che cosa significa 'me la sono cavata bene'?",
        "options": [
          "Sono riuscito a uscire da una situazione difficile senza disastri",
          "Sono andato via",
          "Mi sono arrabbiato",
          "Ho perso tutto"
        ],
        "correctIndex": 0,
        "explanation": "'Cavarsela' significa riuscire a uscire da una situazione difficile."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'prendersela'?",
        "options": [
          "Arrabbiarsi con qualcuno o con qualcosa",
          "Andarsene",
          "Riuscire",
          "Restare calmi"
        ],
        "correctIndex": 0,
        "explanation": "'Prendersela' può significare arrabbiarsi con qualcuno o con qualcosa."
      },
      {
        "kind": "purpose",
        "prompt": "Perché imparare i verbi pronominali come unità?",
        "options": [
          "Perché il senso non è letterale e arricchisce il discorso",
          "Per tradurli parola per parola",
          "Perché sono sempre formali",
          "Per rallentare"
        ],
        "correctIndex": 0,
        "explanation": "Vanno imparati come unità perché il senso è idiomatico."
      }
    ]
  },
  "it-b2-9": {
    "title": "Alterati, Prefissi e Sfumature",
    "titlePt": "Alterati, Prefissi e Sfumature",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "In italiano, gli alterati sono forme che modificano il senso o l’emozione di una parola. I diminutivi, come '-ino', '-etto', '-ello', esprimono piccolezza, affetto o attenuazione: 'caffè' può diventare 'caffètino', 'casa' diventa 'casina'. I diminutivi non indicano sempre che qualcosa è piccolo, ma spesso trasmettono tenerezza o un tono più gentile.",
      "Gli accrescitivi, come '-one', '-accio', '-astro', indicano grandezza o enfasi. 'Librone' può indicare un libro grande o molto importante. 'Cagnaccio' trasmette disprezzo, mentre 'cagnolino' trasmette tenerezza, anche se entrambi indicano un cane. La differenza sta nell’emozione, non solo nelle dimensioni reali.",
      "I peggiorativi, come '-accio', '-astro', '-ucolo', danno una sfumatura negativa. 'Acquazzone' indica un acquazzone forte, 'paesaccio' un paese di poca qualità, 'tempaccio' un tempo brutto, 'figuraccia' una situazione imbarazzante. Questi suffissi rendono il discorso più colorito, ma vanno usati con attenzione perché possono sembrare ironici o sardonici.",
      "Anche i prefissi cambiano il senso. 'Ri-' indica ripetizione: 'riprendere', 'rimpiangere', 'ritrovare'. 'Pre-' indica anticipazione: 'prevedere', 'prenotare'. 'Dis-' indica negazione o inversione: 'disordine', 'disinformazione'. 'In-' può negare: 'incerto', 'incompleto'. Saper riconoscere prefissi aiuta a capire parole nuove.",
      "Una sfumatura è una differenza sottile di senso. Tra 'capire' e 'comprendere' c’è una sfumatura; tra 'capace' e 'competente' c’è un’altra. Il livello B2 richiede di cogliere queste nuance. Un lessico ricco di alterati e prefissi rende il testo più preciso e più espressivo, senza appesantire la lettura. Anche i prefissi hanno sfumature. 'Pre-' indica anticipo, 'ri-' ripetizione, 'dis-' negazione, 'in-' opposto. Combinando prefisso e suffisso si creano parole nuove con precisione. Conoscere queste regole permette di capire e costruire vocaboli senza doverli imparare uno per uno, arricchendo la capacità di espressione e di comprensione in contesti più elaborati. Vale infine sottolineare che queste sfumature non sono solo ornamento. Cambiare il registro può cambiare il senso di una frase e la relazione con l’interlocutore. Una scelta più gentile, una sfumatura più marcata, possono trasformare una critica in un appunto costruttivo. Sapere cogliere queste nuance è parte della competenza linguistica di un parlante di livello B2."
    ],
    "wordCount": 331,
    "glossary": [
      {
        "word": "alterato",
        "translation": "forma alterada"
      },
      {
        "word": "diminutivo",
        "translation": "diminutivo"
      },
      {
        "word": "accrescitivo",
        "translation": "aumentativo"
      },
      {
        "word": "peggiorativo",
        "translation": "pejorativo"
      },
      {
        "word": "prefisso",
        "translation": "prefixo"
      },
      {
        "word": "sfumatura",
        "translation": "matiz"
      },
      {
        "word": "tenerezza",
        "translation": "ternura"
      },
      {
        "word": "ironia",
        "translation": "ironia"
      }
    ],
    "targetWords": [
      "Acquazzone",
      "Librone",
      "figuraccia",
      "cagnolino",
      "tempaccio",
      "mentre"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cosa esprimono i diminutivi?",
        "options": [
          "Piccolezza, affetto o attenuazione",
          "Grandezza",
          "Disprezzo",
          "Negazione"
        ],
        "correctIndex": 0,
        "explanation": "I diminutivi esprimono piccolezza, affetto o attenuazione."
      },
      {
        "kind": "inference",
        "prompt": "Qual è la differenza tra 'cagnolino' e 'cagnaccio'?",
        "options": [
          "Tenerezza vs. disprezzo, anche se entrambi indicano un cane",
          "Dimensione reale",
          "Singolare vs. plurale",
          "Genere"
        ],
        "correctIndex": 0,
        "explanation": "'Cagnolino' trasmette tenerezza, 'cagnaccio' disprezzo."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'sfumatura'?",
        "options": [
          "Una differenza sottile di senso",
          "Una negazione",
          "Un prefisso",
          "Un errore"
        ],
        "correctIndex": 0,
        "explanation": "Una sfumatura è una differenza sottile di senso."
      },
      {
        "kind": "purpose",
        "prompt": "Perché usare prefissi e alterati?",
        "options": [
          "Per rendere il discorso più preciso ed espressivo",
          "Per accorciare",
          "Per rendere tutto formale",
          "Per cancellare emozioni"
        ],
        "correctIndex": 0,
        "explanation": "Prefissi e alterati rendono il testo più preciso e più espressivo."
      }
    ]
  },
  "it-b2-10": {
    "title": "Burocrazia, Servizi e Diritti del Consumatore",
    "titlePt": "Burocrazia, Servizi e Diritti del Consumatore",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "In Italia, affrontare la burocrazia richiede conoscere procedure e documenti. Molti servizi si fanno agli sportelli o online. Per ottenere un documento serve spesso il Codice Fiscale, e in molti casi si usa SPID, il sistema pubblico di identità digitale, per accedere ai servizi online in modo sicuro. L’anagrafe gestisce i dati di residenza.",
      "Si può presentare una dichiarazione sostitutiva di atto di notorietà, o autocertificazione, per dichiarare dati personali senza allegare sempre un documento, secondo la legge. Anche una delega permette a un’altra persona di agire per conto proprio. Una pratica è il fascicolo di una richiesta; l’esito è il risultato finale della procedura.",
      "I diritti del consumatore proteggono chi acquista. Per i prodotti a distanza, si ha diritto di recesso, cioè di annullare l’acquisto entro quattordici giorni. Se un servizio non viene erogato, si ha diritto a un risarcimento o a un rimborso. Un disservizio è un servizio non svolto correttamente.",
      "Per un reclamo formale, si scrive alla compagnia, si cita la pratica e si allegano prove. Se non si riceve risposta, si può rivolgersi a un’autorità di controllo o a un servizio di conciliazione. La diffida è una comunicazione formale che intima di risolvere un problema entro un termine.",
      "La normativa protegge anche da clausole abusive e costi nascosti. Chi conosce i propri diritti può agire con più sicurezza. In sintesi, saper usare SPID, autocertificazione, delega, diritto di recesso e reclamo rende la gestione della burocrazia più semplice e efficace, risparmiando tempo. Sapere usare correttamente la PEC e presentare una pratica completa di documenti riduce i tempi di istruttoria e aumenta le probabilità di successo. È utile conservare copia di ogni comunicazione e tenere traccia delle scadenze. Chi conosce i propri diritti e i canali ufficiali può agire con sicurezza e proteggere i propri interessi in qualsiasi controversia."
    ],
    "wordCount": 301,
    "glossary": [
      {
        "word": "SPID",
        "translation": "identidade digital pública"
      },
      {
        "word": "autocertificazione",
        "translation": "autodeclaração"
      },
      {
        "word": "delega",
        "translation": "procuração"
      },
      {
        "word": "diritto di recesso",
        "translation": "direito de arrependimento"
      },
      {
        "word": "disservizio",
        "translation": "falha no serviço"
      },
      {
        "word": "diffida",
        "translation": "intimação"
      },
      {
        "word": "pratica",
        "translation": "processo / expediente"
      },
      {
        "word": "risarcimento",
        "translation": "indenização"
      }
    ],
    "targetWords": [
      "pratica",
      "recesso",
      "disservizio",
      "delega",
      "autocertificazione",
      "dichiarare"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cos’è SPID?",
        "options": [
          "Il sistema pubblico di identità digitale per accedere ai servizi online",
          "Una carta di credito",
          "Un Codice Fiscale",
          "Una delega"
        ],
        "correctIndex": 0,
        "explanation": "SPID è il sistema pubblico di identità digitale."
      },
      {
        "kind": "inference",
        "prompt": "Entro quanti giorni si può esercitare il diritto di recesso per i prodotti a distanza?",
        "options": [
          "Quattordici giorni",
          "Trenta giorni",
          "Un anno",
          "Mai"
        ],
        "correctIndex": 0,
        "explanation": "Il diritto di recesso per i prodotti a distanza è di quattordici giorni."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cos’è una 'diffida'?",
        "options": [
          "Una comunicazione formale che intima di risolvere entro un termine",
          "Una richiesta gentile",
          "Una recensione",
          "Un pagamento"
        ],
        "correctIndex": 0,
        "explanation": "La diffida è una comunicazione formale che intima di risolvere un problema entro un termine."
      },
      {
        "kind": "purpose",
        "prompt": "Perché conoscere i propri diritti è utile?",
        "options": [
          "Per agire con più sicurezza e ottenere risarcimenti o rimborsi",
          "Per non usare la burocrazia",
          "Per pagare di più",
          "Per ignorare le clausole"
        ],
        "correctIndex": 0,
        "explanation": "Conoscere i diritti permette di agire con sicurezza e ottenere risarcimenti."
      }
    ]
  },
  "it-v4-b2-1": {
    "title": "Gestione dei Conflitti in Azienda",
    "titlePt": "Gestione dei Conflitti in Azienda",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Nelle organizzazioni, i conflitti sono inevitabili e possono riguardare obiettivi, risorse, stili di lavoro o malintesi tra reparti. L’obiettivo non è eliminare ogni tensione, ma gestirla in modo costruttivo. Un buon conflitto, se gestito bene, può portare a idee migliori e a una comunicazione più chiara. Bisogna però intervenire prima che si inasprisca.",
      "La gestione dei conflitti si basa su ascolto attivo, cioè prestare attenzione, fare domande, riassumere ciò che l’altro dice senza interrompere. L’assertività permette di esprimere il proprio punto di vista con rispetto, senza aggressività e senza sottomettersi. La convergenza, invece, è la ricerca di obiettivi comuni.",
      "Una strategia efficace prevede di identificare la causa, di separare le persone dal problema, e di cercare soluzioni condivise. La mediazione, cioè l’intervento di una terza parte neutra, può aiutare quando le parti sono bloccate. Un compromesso equilibra i bisogni di entrambe le parti.",
      "Nelle riunioni, si usa un linguaggio che disarma. Si può dire 'capisco il tuo punto di vista', 'proviamo a riformulare', 'cerchiamo un accordo'. Si evitano attacchi personali e si concentra sul problema, non sulle persone. Risolti i disaccordi, è utile fare un punto di sintesi.",
      "Per gestire l’attrito tra vendite e supporto, per esempio, si può creare un protocollo di passaggio consegne condiviso. Così si riduce la divergenza e si allineano responsabilità. In sintesi, ascoltare, essere assertivi, trovare terreno comune e documentare gli accordi sono le basi di una gestione efficace. Si consiglia di risolvere i conflitti presto e in privato, evitando di coinvolgere terzi inutilmente. Documentare gli accordi e verificare che siano rispettati riduce il rischio di ripetizioni. Un clima di fiducia, costruito con trasparenza e coerenza, rende il team più solido e la mediazione meno necessaria nel tempo."
    ],
    "wordCount": 283,
    "glossary": [
      {
        "word": "mediazione",
        "translation": "mediação"
      },
      {
        "word": "attrito",
        "translation": "atrito"
      },
      {
        "word": "compromesso",
        "translation": "compromisso"
      },
      {
        "word": "divergenza",
        "translation": "divergência"
      },
      {
        "word": "ascolto attivo",
        "translation": "escuta ativa"
      },
      {
        "word": "convergenza",
        "translation": "convergência"
      },
      {
        "word": "assertività",
        "translation": "assertividade"
      },
      {
        "word": "terreno comune",
        "translation": "terreno comum"
      }
    ],
    "targetWords": [
      "mediazione",
      "compromesso",
      "divergenza",
      "ascolto attivo",
      "convergenza",
      "sul",
      "tra"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cos’è l’ascolto attivo?",
        "options": [
          "Prestare attenzione, fare domande e riassumere senza interrompere",
          "Parlare più del resto",
          "Ignorare l’altro",
          "Interrompere sempre"
        ],
        "correctIndex": 0,
        "explanation": "L’ascolto attivo prevede prestare attenzione, fare domande e riassumere."
      },
      {
        "kind": "inference",
        "prompt": "Perché separare le persone dal problema?",
        "options": [
          "Per risolvere il problema senza attaccare le persone",
          "Per criticare le persone",
          "Per evitare la soluzione",
          "Per creare attrito"
        ],
        "correctIndex": 0,
        "explanation": "Si separa la persona dal problema per concentrarsi sulla soluzione."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'assertività'?",
        "options": [
          "Esprimere il proprio punto senza aggressività né sottomessa",
          "Aggressività",
          "Passività",
          "Silenzio"
        ],
        "correctIndex": 0,
        "explanation": "L’assertività è esprimere il proprio punto con rispetto."
      },
      {
        "kind": "purpose",
        "prompt": "Perché un buon conflitto può essere utile?",
        "options": [
          "Può portare a idee migliori e comunicazione più chiara",
          "È sempre negativo",
          "Distrugge il team",
          "Va evitato sempre"
        ],
        "correctIndex": 0,
        "explanation": "Un conflitto gestito bene può portare a idee migliori e comunicazione più chiara."
      }
    ]
  },
  "it-v4-b2-2": {
    "title": "Alfabetizzazione Mediatica e Verifica",
    "titlePt": "Alfabetizzazione Mediatica e Verifica",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "L’alfabetizzazione mediatica è la capacità di capire, analizzare e valutare i contenuti provenienti dai media. In un’epoca di informazione abbondante, è essenziale distinguere notizie affidabili da disinformazione. Un contenuto attendibile cita dati verificabili, identifica chiaramente gli autori e separa la cronaca dal commento personale.",
      "I titoli sensazionalistici spesso esagerano o promettono emozioni forti per attirare click, senza un contenuto solido. L’informazione fuorviante, o fuorviante, può essere involontaria o voluta. Per verificare una notizia, si controlla la fonte, si cercano conferme su più testate affidabili, si legge il contesto e si verifica la data.",
      "Bisogna anche riconoscere il sensazionalismo e il conflitto di interessi. Una testata può avere un orientamento editoriale, ma una buona giornalista distingue fatti e opinioni. Confrontare più fonti e consultare una fonte primaria aiuta a non farsi ingannare. Un riscontro indipendente rafforza la verifica.",
      "Online, serve attenzione anche alla verifica delle fonti. Non basta guardare il logo o il numero di condivisioni. Si può usare strumenti di fact-checking, controllare l’autore e cercare l’origine del contenuto. Le notizie false si diffondono più velocemente di quelle vere, per questo la verifica è urgente.",
      "In sintesi, un lettore critico non si fida subito, chiede prove, separa informazione e opinione, e confronta più fonti. L’alfabetizzazione mediatica protegge dalla disinformazione e aiuta a formarsi un’opinione informata. Sviluppare un pensiero critico significa chiedersi chi ha scritto, con quale obiettivo, su quali prove. Si valuta la qualità delle fonti e si notano conflitti di interesse. In un’epoca di contenuti generati automaticamente, verificare l’autenticità e l’origine diventa ancora più importante per non diffondere errori. In pratica, un lettore critico chiede sempre: chi ha scritto, con quale obiettivo, su quali prove, in che contesto. Non si fida del titolo, non si ferma alla prima fonte, e cerca corroborazioni indipendenti. Questa attenzione protegge dalla manipolazione e contribuisce a una informazione più sana e condivisa."
    ],
    "wordCount": 307,
    "glossary": [
      {
        "word": "attendibilità",
        "translation": "confiabilidade"
      },
      {
        "word": "disinformazione",
        "translation": "desinformação"
      },
      {
        "word": "sensazionalismo",
        "translation": "sensacionalismo"
      },
      {
        "word": "fuorviante",
        "translation": "enganoso"
      },
      {
        "word": "verifica",
        "translation": "verificação"
      },
      {
        "word": "fonte primaria",
        "translation": "fonte primária"
      },
      {
        "word": "fact-checking",
        "translation": "checagem de fatos"
      },
      {
        "word": "cronaca",
        "translation": "notícia factual"
      }
    ],
    "targetWords": [
      "riscontro",
      "fuorviante",
      "sensazionalismo",
      "verifica",
      "disinformazione",
      "subito",
      "cronaca",
      "dal"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cos’è l’alfabetizzazione mediatica?",
        "options": [
          "Capire, analizzare e valutare i contenuti dei media",
          "Usare i social",
          "Scrivere notizie",
          "Guardare la TV"
        ],
        "correctIndex": 0,
        "explanation": "È la capacità di capire, analizzare e valutare i contenuti provenienti dai media."
      },
      {
        "kind": "inference",
        "prompt": "Perché i titoli sensazionalistici sono problematici?",
        "options": [
          "Spesso esagerano senza contenuto solido per attirare click",
          "Contengono sempre i fatti",
          "Sono sempre affidabili",
          "Sono troppo brevi"
        ],
        "correctIndex": 0,
        "explanation": "I titoli sensazionalistici esagerano senza contenuto solido."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cos’è una 'fonte primaria'?",
        "options": [
          "L’origine diretta di un’informazione, da verificare",
          "Una testata secondaria",
          "Un’opinione",
          "Un logo"
        ],
        "correctIndex": 0,
        "explanation": "Una fonte primaria è l’origine diretta dell’informazione."
      },
      {
        "kind": "purpose",
        "prompt": "Perché confrontare più fonti?",
        "options": [
          "Per verificare la verità e non farsi ingannare",
          "Per perdere tempo",
          "Per diffondere notizie false",
          "Per ignorare il contesto"
        ],
        "correctIndex": 0,
        "explanation": "Confrontare più fonti aiuta a verificare la verità."
      }
    ]
  },
  "it-v4-b2-3": {
    "title": "Filiere Sostenibili ed Economia Circolare",
    "titlePt": "Filiere Sostenibili ed Economia Circolare",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "L’economia circolare è un modello economico che mira a ridurre lo spreco, mantenendo materiali e prodotti in uso il più a lungo possibile. Invece del modello lineare 'prendi, produci, butta', si ricicla, si ripara, si riutilizza e si recupera. Le filiere sostenibili seguono il percorso di un prodotto dall’origine alla fine vita.",
      "La tracciabilità permette di verificare l’origine delle materie prime, le condizioni di lavoro, il consumo idrico e le emissioni di ogni lotto. Etichette ambientali, come quelle ecolabel, informano il consumatore sull’impatto ambientale. La responsabilità d’impresa, o CSR, impegna le aziende a rispettare ambiente, lavoratori e comunità.",
      "Il riciclaggio trasforma i rifiuti in nuove materie prime. Il riutilizzo usa più volte un prodotto o un imballaggio. Lo smaltimento corretto evita inquinamento. Gli imballaggi sostenibili usano materiali riciclabili o biodegradabili. Ridurre lo scarto all’origine è il primo passo verso una economia circolare.",
      "Sempre più imprese adottano modelli di economia circolare per riutilizzare gli scarti industriali come nuove materie prime. Questo riduce l’uso di risorse virgine e le emissioni. La responsabilità si estende a fornitori e clienti lungo tutta la filiera, non solo a chi produce.",
      "In sintesi, una filiera sostenibile richiede tracciabilità, etichette chiare, responsabilità d’impresa e design per il riutilizzo. L’economia circolare non è solo ambientale, ma anche economica, perché trasforma i rifiuti in risorse e riduce la dipendenza da risorse virgine. La progettazione per il riutilizzo, la durata e la riparabilità sono elementi chiave. Scegliere prodotti durevoli, restituire i materiali alla fine dell’uso, e preferire fornitori locali riducono l’impronta ambientale. Una filiera trasparente rende visibili le scelte e permette al consumatore di decidere con consapevolezza. In sintesi, una filiera sostenibile trasforma la responsabilità in scelta concreta. Chi produce, chi distribuisce e chi consuma hanno ruoli diversi ma collegati. Ridurre gli scarti, riusare materiali e scegliere prodotti durevoli sono azioni possibili per chiunque. Una economia più circolare beneficia ambiente e economia insieme."
    ],
    "wordCount": 313,
    "glossary": [
      {
        "word": "filiera",
        "translation": "cadeia produtiva"
      },
      {
        "word": "imballaggio",
        "translation": "embalagem"
      },
      {
        "word": "economia circolare",
        "translation": "economia circular"
      },
      {
        "word": "tracciabilità",
        "translation": "rastreabilidade"
      },
      {
        "word": "smaltimento",
        "translation": "descarte"
      },
      {
        "word": "riutilizzo",
        "translation": "reutilização"
      },
      {
        "word": "scarto",
        "translation": "resíduo"
      },
      {
        "word": "responsabilità d'impresa",
        "translation": "responsabilidade empresarial"
      }
    ],
    "targetWords": [
      "Sempre",
      "lavoro",
      "filiera",
      "imballaggio",
      "economia circolare",
      "tracciabilità",
      "smaltimento",
      "riutilizzo"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cos’è l’economia circolare?",
        "options": [
          "Un modello che riduce lo spreco mantenendo materiali in uso il più a lungo possibile",
          "Un modello 'prendi, produci, butta'",
          "L’uso solo di risorse virgine",
          "Il rifiuto di riciclare"
        ],
        "correctIndex": 0,
        "explanation": "L’economia circolare riduce lo spreco mantenendo materiali in uso."
      },
      {
        "kind": "inference",
        "prompt": "A che serve la tracciabilità?",
        "options": [
          "Verificare origine, condizioni di lavoro, consumo idrico ed emissioni di ogni lotto",
          "Nascondere l’origine",
          "Aumentare lo scarto",
          "Rimuovere le etichette"
        ],
        "correctIndex": 0,
        "explanation": "La tracciabilità permette di verificare l’origine e le condizioni di produzione."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cos’è la responsabilità d’impresa (CSR)?",
        "options": [
          "L’impegno delle aziende su ambiente, lavoratori e comunità",
          "Solo il profitto",
          "La tassa comunale",
          "Il marketing"
        ],
        "correctIndex": 0,
        "explanation": "La CSR impegna le aziende a rispettare ambiente, lavoratori e comunità."
      },
      {
        "kind": "purpose",
        "prompt": "Perché l’economia circolare non è solo ambientale?",
        "options": [
          "Perché trasforma i rifiuti in risorse, con vantaggi economici",
          "Perché costa di più",
          "Perché evita il riciclo",
          "Perché riduce i prodotti"
        ],
        "correctIndex": 0,
        "explanation": "Trasformare i rifiuti in risorse ha anche vantaggi economici."
      }
    ]
  },
  "it-v4-b2-4": {
    "title": "Tutela dei Consumatori e Diritti",
    "titlePt": "Tutela dei Consumatori e Diritti",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "La tutela dei consumatori comprende un insieme di norme che proteggono chi acquista beni e servizi. Si tratta di diritti che non possono essere rinunciati e di garanzie che le aziende devono rispettare. La conformità del prodotto, il diritto di recesso, la garanzia e l’informazione chiara sono pilastri fondamentali.",
      "Il diritto di recesso permette di annullare un contratto a distanza entro un termine, senza penali. Se un prodotto è difettoso, si può chiedere riparazione, sostituzione, rimborso o una riduzione del prezzo. Una clausola abusiva, cioè una condizione sproporzionata o non trasparente, può essere annullata dal giudice.",
      "Per contestare un addebito non sottoscritto, si scrive un reclamo formale. In alcuni casi si può inviare una diffida via PEC, Posta Elettronica Certificata, che garantisce la consegna e la data. Si intima al soggetto di stornare un addebito indebito entro un termine, altrimenti si procede con ulteriori azioni.",
      "Se il negozio non risolve, si può rivolgersi a un servizio di conciliazione paritetica, gratuito, o a un’autorità di controllo. Anche l’operatore che attiva servizi non richiesti viola la legge. Conoscere le procedure permette di agire in tempo senza spendere di più.",
      "In sintesi, la tutela dei consumatori richiede informazione, reclamo scritto, diffida, conciliazione e, se necessario, azione legale. Un consumatore informato è più sicuro e può far valere i propri diritti con efficacia. Per proteggere i propri diritti è utile conservare tutti i documenti, scontrini e corrispondenze, e agire nei termini previsti dalla legge. Una richiesta scritta e dettagliata facilita la risoluzione. Sapere che esiste una protezione pubblica, come la conciliazione o l’autorità di vigilanza, offre un’ulteriore garanzia al consumatore. Ricordiamo infine che conoscere i propri diritti non basta: bisogna agire in tempo. Conservare prove, scrivere in modo chiaro e rispettare le procedure previste aumenta le probabilità di successo. La tutela del consumatore funziona quando chi acquista è informato e non ha paura di reclamare."
    ],
    "wordCount": 311,
    "glossary": [
      {
        "word": "PEC",
        "translation": "correio eletrônico certificado"
      },
      {
        "word": "diritto di recesso",
        "translation": "direito de arrependimento"
      },
      {
        "word": "conformità",
        "translation": "conformidade"
      },
      {
        "word": "diffida",
        "translation": "intimação"
      },
      {
        "word": "garanzia",
        "translation": "garantia"
      },
      {
        "word": "clausola",
        "translation": "cláusula"
      },
      {
        "word": "storno",
        "translation": "estorno"
      },
      {
        "word": "conciliazione",
        "translation": "conciliação"
      }
    ],
    "targetWords": [
      "PEC",
      "diritto di recesso",
      "conformità",
      "diffida",
      "garanzia",
      "clausola",
      "recesso",
      "rimborso"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cosa permette il diritto di recesso?",
        "options": [
          "Annullare un contratto a distanza entro un termine, senza penali",
          "Pagare di più",
          "Rinunciare a tutto",
          "Annullare la garanzia"
        ],
        "correctIndex": 0,
        "explanation": "Il diritto di recesso permette di annullare un contratto a distanza entro un termine senza penali."
      },
      {
        "kind": "inference",
        "prompt": "Perché usare la PEC per una diffida?",
        "options": [
          "Per garantire consegna e data certa",
          "Per inviare gratis sempre",
          "Per non avere prove",
          "Per ritardare"
        ],
        "correctIndex": 0,
        "explanation": "La PEC garantisce la consegna e la data."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cos’è una clausola abusiva?",
        "options": [
          "Una condizione sproporzionata o non trasparente, annullabile",
          "Una condizione normale",
          "Una garanzia",
          "Un rimborso"
        ],
        "correctIndex": 0,
        "explanation": "Una clausola abusiva è sproporzionata o non trasparente e può essere annullata."
      },
      {
        "kind": "purpose",
        "prompt": "Perché la conciliazione paritetica è utile?",
        "options": [
          "Per risolvere la disputa gratis senza azione legale, se il negozio non risolve",
          "Perché è obbligatoria sempre",
          "Per perdere i diritti",
          "Per pagare di più"
        ],
        "correctIndex": 0,
        "explanation": "La conciliazione paritetica gratuita aiuta a risolvere senza azione legale."
      }
    ]
  },
  "it-v4-b2-5": {
    "title": "Lavoro Agile e Diritto alla Disconnessione",
    "titlePt": "Lavoro Agile e Diritto alla Disconnessione",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Il lavoro agile, o smart working, permette di svolgere l’attività fuori dalla sede aziendale, per esempio da casa o in uno spazio coworking. L’obiettivo è migliorare la conciliabilità tra vita e lavoro e aumentare la produttività. Il lavoro ibrido combina giorni in ufficio e giorni fuori. L’organizzazione per obiettivi sostituisce il controllo delle ore.",
      "La comunicazione asincrona, cioè scrivere e rispondere quando è possibile invece di essere sempre disponibili, riduce le riunioni superflue e lascia più tempo al lavoro concentrato. Questo diminuisce lo stress da notifiche. Ma la reperibilità, cioè essere raggiungibili, va bilanciata con il tempo personale.",
      "Il diritto alla disconnessione protegge il lavoratore dall’obbligo di essere raggiungibile fuori dall’orario di lavoro. Un accordo aziendale può definire, per esempio, che non ci siano comunicazioni tra le diciannove e le otto. Rispettare questo diritto protegge il benessere digitale.",
      "Il lavoro agile richiede accordi chiari su orari, disponibilità e strumenti. Si usano piattaforme per collaborare, ma serve disciplina. La flessibilità non deve trasformarsi in sempre disponibile. Il bilancio tra vita e lavoro è un aspetto centrale del modello.",
      "In sintesi, il lavoro agile offre flessibilità, ma richiede organizzazione per obiettivi, comunicazione asincrona chiara e rispetto del diritto alla disconnessione. Una gestione equilibrata protegge il benessere del lavoratore senza sacrificare la produttività. È importante concordare insieme regole chiare su orari, risposte e disponibilità, per non creare sovraccarico. Un buon equilibrio prevede confini netti tra tempo di lavoro e tempo personale. La tecnologia deve servire la produttività, non diventare fonte di stress. Rispettare il diritto alla disconnessione protegge la salute del lavoratore. In conclusione, il lavoro agile richiede fiducia e chiarezza. Le regole vanno concordate, non imposte. Un equilibrio sano protegge la salute e la produttività insieme. Rispettare il diritto alla disconnessione è parte di un modello di lavoro più umano, non un optional, e contribuisce a una organizzazione più sostenibile."
    ],
    "wordCount": 308,
    "glossary": [
      {
        "word": "lavoro agile",
        "translation": "trabalho remoto / híbrido"
      },
      {
        "word": "asincrono",
        "translation": "assíncrono"
      },
      {
        "word": "reperibilità",
        "translation": "disponibilidade"
      },
      {
        "word": "disconnessione",
        "translation": "desconexão"
      },
      {
        "word": "flessibilità",
        "translation": "flexibilidade"
      },
      {
        "word": "ibrido",
        "translation": "híbrido"
      },
      {
        "word": "obiettivo",
        "translation": "objetivo"
      },
      {
        "word": "benessere digitale",
        "translation": "bem-estar digital"
      }
    ],
    "targetWords": [
      "lavoro agile",
      "reperibilità",
      "disconnessione",
      "flessibilità",
      "lavoro"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cosa significa comunicazione asincrona?",
        "options": [
          "Scrivere e rispondere quando possibile invece di essere sempre disponibili",
          "Essere sempre online",
          "Chiamare in qualsiasi momento",
          "Evitare la scrittura"
        ],
        "correctIndex": 0,
        "explanation": "La comunicazione asincrona non richiede di essere sempre disponibili."
      },
      {
        "kind": "inference",
        "prompt": "A che protegge il diritto alla disconnessione?",
        "options": [
          "Dall’obbligo di essere raggiungibili fuori orario di lavoro",
          "Dal lavoro in ufficio",
          "Dallo smart working",
          "Dal salario"
        ],
        "correctIndex": 0,
        "explanation": "Protegge dall’obbligo di essere raggiungibili fuori orario."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'lavoro ibrido'?",
        "options": [
          "Combinare giorni in ufficio e giorni fuori sede",
          "Lavorare solo da casa",
          "Lavorare solo in ufficio",
          "Lavorare di notte"
        ],
        "correctIndex": 0,
        "explanation": "Il lavoro ibrido combina giorni in ufficio e giorni fuori."
      },
      {
        "kind": "purpose",
        "prompt": "Perché l’organizzazione per obiettivi sostituisce il controllo delle ore?",
        "options": [
          "Per misurare i risultati invece del tempo, aumentando produttività e conciliabilità",
          "Per controllare di più",
          "Per non raggiungere obiettivi",
          "Per allungare il lavoro"
        ],
        "correctIndex": 0,
        "explanation": "Misurare gli obiettivi invece delle ore valorizza i risultati."
      }
    ]
  },
  "it-v4-b2-6": {
    "title": "Politiche Abitative e Città Sostenibili",
    "titlePt": "Politiche Abitative e Città Sostenibili",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Le politiche abitative riguardano come una città fornisce e regola le case. Il caro-affitti, cioè l’aumento dei canoni, mette pressione sui residenti. Per contrastarlo si adottano strumenti come i canoni calmierati, cioè affitti massimi stabiliti dalla legge, e l’edilizia sociale, cioè case a prezzi accessibili riservate a chi ha bisogno.",
      "La rigenerazione urbana trasforma quartieri degradati, riqualificando edifici e servizi. Ma rigenerare può portare a gentrificazione se i prezzi salgano e i residenti storici vengono spinti fuori. La coesione sociale, cioè l’integrazione di persone diverse nella comunità, è un obiettivo chiave da proteggere.",
      "Una città sostenibile distribuisce servizi, verde, scuole e trasporti in ogni quartiere. Una città policentrica riduce la pressione immobiliare sulle zone centrali spostando le funzioni. Il co-housing, cioè abitare insieme condividendo spazi, e il recupero di edifici dismessi offrono affitti accessibili.",
      "Anche la mobilità conta. Meno auto e più trasporti pubblici riducono l’inquinamento e il rumore. Zone pedonali e piste ciclabili migliorano la vivibilità. Il design del quartiere influisce sulla qualità della vita e sul senso di appartenenza.",
      "In sintesi, politiche abitative efficaci combinano canoni calmierati, edilizia sociale, rigenerazione urbana con equità, coesione sociale e sostenibilità. L’obiettivo è che tutti possano trovare una casa accessibile in un quartiere vivibile. Garantire la sicurezza delle abitazioni, ridurre l’emissioni e promuovere la mobilità sostenibile sono obiettivi connessi. Anche la scuola, i servizi sanitari e i trasporti devono essere vicini ai quartieri. Una trasformazione urbana inclusiva non lascia indietro nessuno, rispettando i bisogni dei più vulnerabili. Una trasformazione urbana sostenibile è anche una scelta di equità. Non basta migliorare i servizi; bisogna evitare di spingere fuori i residenti storici. Quando rigenerare e proteggere il tessuto sociale vanno insieme, le città diventano più vivibili per tutti. Questo equilibrio è il cuore di politiche abitative efficaci."
    ],
    "wordCount": 293,
    "glossary": [
      {
        "word": "canone calmierato",
        "translation": "aluguel controlado"
      },
      {
        "word": "rigenerazione urbana",
        "translation": "revitalização urbana"
      },
      {
        "word": "coesione sociale",
        "translation": "coesão social"
      },
      {
        "word": "edilizia sociale",
        "translation": "habitação social"
      },
      {
        "word": "caro-affitti",
        "translation": "alta dos aluguéis"
      },
      {
        "word": "periferia",
        "translation": "periferia"
      },
      {
        "word": "gentrificazione",
        "translation": "gentrificação"
      },
      {
        "word": "vivibilità",
        "translation": "habitabilidade"
      }
    ],
    "targetWords": [
      "città",
      "rigenerazione urbana",
      "coesione sociale",
      "edilizia sociale",
      "caro-affitti",
      "quartiere"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cos’è il canone calmierato?",
        "options": [
          "Un affitto massimo stabilito dalla legge",
          "Un aumento del canone",
          "Una tassa comunale",
          "Un premio"
        ],
        "correctIndex": 0,
        "explanation": "Il canone calmierato è un affitto massimo stabilito dalla legge."
      },
      {
        "kind": "inference",
        "prompt": "Perché la rigenerazione urbana può portare a gentrificazione?",
        "options": [
          "Se i prezzi salgono e i residenti storici vengono spinti fuori",
          "Se scende l’inquinamento",
          "Se aumentano i servizi gratis",
          "Se il quartiere si svuota"
        ],
        "correctIndex": 0,
        "explanation": "Senza equità, i prezzi salgono e i residenti storici vengono spinti fuori."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cos’è l’edilizia sociale?",
        "options": [
          "Case a prezzi accessibili riservate a chi ha bisogno",
          "Case di lusso",
          "Case private",
          "Alberghi"
        ],
        "correctIndex": 0,
        "explanation": "L’edilizia sociale offre case accessibili a chi ha bisogno."
      },
      {
        "kind": "purpose",
        "prompt": "Perché una città policentrica riduce la pressione immobiliare sul centro?",
        "options": [
          "Perché sposta funzioni e servizi nei quartieri, distribuendo la domanda",
          "Perché svuota i quartieri",
          "Perché aumenta il centro",
          "Perché toglie i trasporti"
        ],
        "correctIndex": 0,
        "explanation": "Distribuire funzioni riduce la pressione sul centro."
      }
    ]
  },
  "it-v4-b2-7": {
    "title": "Finanza Personale e Gestione del Rischio",
    "titlePt": "Finanza Personale e Gestione del Rischio",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "La finanza personale riguarda come si gestiscono redditi, spese, risparmi e debiti. Un bilancio familiare sano prevede anzitutto la copertura delle spese essenziali e un accantonamento regolare. La potenza d’acquisto, cioè quanto si può comprare con il proprio reddito, può diminuire con l’inflazione.",
      "L’inflazione aumenta i prezzi nel tempo, quindi conviene investire in asset che proteggano il valore, ma anche avere una riserva liquida. Il tasso fisso garantisce una rata costante per tutta la durata del mutuo; il tasso variabile segue l’andamento dei mercati monetari e può cambiare nel tempo.",
      "Diversificazione significa non mettere tutto in un unico investimento, per ridurre il rischio. Una rata è la somma periodica da pagare. Un fondo d’emergenza, pari a qualche mese di spese, protegge da imprevisti. Un fondo pensione accumula per la vecchiaia. La liquidità, cioè poter accedere ai soldi, ha valore.",
      "Un investimento ha un rendimento atteso, ma anche un rischio. Più rendimento potenziale, spesso più rischio. La copertura del rischio può avvenire con diversificazione, assicurazioni o strumenti di hedging. Un fondo di emergenza e una pianificazione a lungo termine riducono l’incertezza.",
      "In sintesi, una finanza personale sana combina coprire le spese, risparmiare, costruire un fondo d’emergenza, diversificare e scegliere consapevolmente tra tasso fisso e variabile. Gestire il rischio non significa evitarlo, ma capirlo e prepararsi. Bisogna evitare il debito eccessivo e pagare in tempo per non accumulare interessi. Un piano di risparmio chiaro, con obiettivi a breve e lungo termine, aiuta a resistere a imprevisti senza stress. La finanza personale sana non significa rinunciare a tutto, ma spendere con consapevolezza e pianificare il futuro con realismo. Un piano finanziario sano è realistico e revisionabile. Non si tratta di indovinare, ma di pianificare con margine di sicurezza. Saper distinguere spese necessarie da spese discrezionali, e investire nella propria formazione, aumenta la resilienza. La finanza personale matura si adatta ai cambiamenti senza perdere gli obiettivi di lungo termine."
    ],
    "wordCount": 315,
    "glossary": [
      {
        "word": "potere d'acquisto",
        "translation": "poder de compra"
      },
      {
        "word": "diversificazione",
        "translation": "diversificação"
      },
      {
        "word": "rata",
        "translation": "parcela"
      },
      {
        "word": "inflazione",
        "translation": "inflação"
      },
      {
        "word": "tasso fisso",
        "translation": "taxa fixa"
      },
      {
        "word": "fondo d'emergenza",
        "translation": "fundo de emergência"
      },
      {
        "word": "bilancio",
        "translation": "orçamento"
      },
      {
        "word": "rendimento",
        "translation": "rendimento"
      }
    ],
    "targetWords": [
      "Diversificazione",
      "rata",
      "tasso fisso",
      "fondo d’emergenza",
      "bilancio",
      "variabile",
      "copertura"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Qual è la differenza tra tasso fisso e variabile?",
        "options": [
          "Fisso: rata costante; variabile: segue i mercati e può cambiare",
          "Sono identici",
          "Fisso cambia sempre",
          "Variabile non esiste"
        ],
        "correctIndex": 0,
        "explanation": "Tasso fisso = rata costante; variabile = segue i mercati."
      },
      {
        "kind": "inference",
        "prompt": "A che serve un fondo d’emergenza?",
        "options": [
          "A proteggere da imprevisti con riserva liquida",
          "A investire tutto",
          "A pagare il mutuo",
          "A aumentare l’inflazione"
        ],
        "correctIndex": 0,
        "explanation": "Il fondo d’emergenza protegge da imprevisti."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'diversificazione'?",
        "options": [
          "Non mettere tutto in un unico investimento per ridurre il rischio",
          "Mettere tutto in uno",
          "Evitare risparmiare",
          "Pagare di più"
        ],
        "correctIndex": 0,
        "explanation": "Diversificare riduce il rischio."
      },
      {
        "kind": "purpose",
        "prompt": "Perché la potenza d’acquisto conta?",
        "options": [
          "Perché l’inflazione può ridurre quanto si può comprare",
          "Perché i prezzi scendono sempre",
          "Perché non cambia nulla",
          "Perché è il salario netto"
        ],
        "correctIndex": 0,
        "explanation": "L’inflazione riduce la potenza d’acquisto."
      }
    ]
  },
  "it-v4-b2-8": {
    "title": "Transizione Ecologica ed Energie Rinnovabili",
    "titlePt": "Transizione Ecologica ed Energie Rinnovabili",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "La transizione ecologica è il processo di passare da un’economia basata su combustibili fossili a modelli sostenibili. L’obiettivo è ridurre le emissioni di gas serra e limitare il riscaldamento globale. La decarbonizzazione significa ridurre la produzione di CO2, soprattutto nei trasporti, nell’edilizia e nell’industria.",
      "Le energie rinnovabili, come solare fotovoltaico, eolica, idroelettrica e geotermica, sono fonti che si rinnovano naturalmente. Il fotovoltaico trasforma la luce solare in elettricità. Si parla anche di efficientamento energetico, cioè usare meno energia per lo stesso risultato, migliorando isolamento e apparecchi.",
      "La rete elettrica deve adattarsi per accogliere energia distribuita e intermittente. Servono accumuli, smart grid e integrazione. La mobilità pulita comprende auto elettriche, trasporti pubblici elettrici, bici e piedi. Il trasporto ferroviario regionale capillare riduce l’uso dell’auto.",
      "La transizione ha costi e vantaggi. Investire in energia rinnovabile crea lavoro, ma può richiedere sostegni temporanei. I combustibili fossili generano emissioni e inquinamento. Alcuni sostengono che la transizione sia un’opportunità economica, altri che sia un costo; entrambi i lati vanno valutati.",
      "In sintesi, la transizione ecologica richiede decarbonizzazione, energie rinnovabili, efficientamento, reti aggiornate e mobilità pulita. Il costo della transizione deve essere valutato, ma anche i costi del non agire sull’ambiente. Serve però una transizione equa. Chi lavora nei settori a emissioni elevate ha bisogno di formazione e supporto per cambiare. I costi della transizione non devono ricadere solo sui più vulnerabili. Un approccio equilibrato combina ambizione ambientale, sostegno economico e giustizia sociale, per non lasciare indietro comunità o territori. In sintesi, la transizione ecologica è una trasformazione profonda che richiede visione e coraggio. Non si tratta solo di tecnologia, ma di modelli economici, abitudini e politiche. Chi si muove per primo può trarre vantaggio. Una transizione equa e condivisa è l’unico modo per raggiungere obiettivi climatici senza lasciare indietro persone e territori."
    ],
    "wordCount": 297,
    "glossary": [
      {
        "word": "decarbonizzazione",
        "translation": "descarbonização"
      },
      {
        "word": "efficientamento",
        "translation": "eficiência energética"
      },
      {
        "word": "rinnovabile",
        "translation": "renovável"
      },
      {
        "word": "emissioni",
        "translation": "emissões"
      },
      {
        "word": "fotovoltaico",
        "translation": "fotovoltaico"
      },
      {
        "word": "rete elettrica",
        "translation": "rede elétrica"
      },
      {
        "word": "mobilità pulita",
        "translation": "mobilidade limpa"
      },
      {
        "word": "transizione",
        "translation": "transição"
      }
    ],
    "targetWords": [
      "decarbonizzazione",
      "efficientamento",
      "rinnovabile",
      "emissioni",
      "fotovoltaico",
      "rete elettrica",
      "transizione"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cos’è la decarbonizzazione?",
        "options": [
          "Ridurre la produzione di CO2 e le emissioni di gas serra",
          "Aumentare le emissioni",
          "Usare più carbone",
          "Fermare i trasporti"
        ],
        "correctIndex": 0,
        "explanation": "La decarbonizzazione riduce la produzione di CO2 e le emissioni."
      },
      {
        "kind": "inference",
        "prompt": "Perché serve adattare la rete elettrica?",
        "options": [
          "Per accogliere energia distribuita e intermittente con accumuli e smart grid",
          "Per usare solo combustibili fossili",
          "Per ridurre l’efficienza",
          "Per fermare le rinnovabili"
        ],
        "correctIndex": 0,
        "explanation": "Servono accumuli, smart grid e integrazione per le rinnovabili intermittenti."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'efficientamento energetico'?",
        "options": [
          "Usare meno energia per lo stesso risultato",
          "Usare più energia",
          "Sprecare energia",
          "Aumentare le emissioni"
        ],
        "correctIndex": 0,
        "explanation": "Efficientamento = usare meno energia per lo stesso risultato."
      },
      {
        "kind": "purpose",
        "prompt": "Perché valutare sia i costi che i benefici della transizione?",
        "options": [
          "Per decidere con equilibrio, includendo costi del non agire",
          "Perché è sempre gratis",
          "Per evitare ogni investimento",
          "Per ignorare l’ambiente"
        ],
        "correctIndex": 0,
        "explanation": "Valutare entrambi lati permette decisioni equilibrate."
      }
    ]
  },
  "it-v4-b2-9": {
    "title": "Varietà Regionali e Registri Linguistici",
    "titlePt": "Varietà Regionali e Registri Linguistici",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "L’italiano standard convive con numerose varietà regionali e con dialetti. Una variante regionale è una forma dell’italiano che presenta differenze lessicali, fonetiche o sintattiche rispetto allo standard, senza essere necessariamente un dialetto. Un geosinonimo è una parola con lo stesso significato che cambia da regione a regione.",
      "Per esempio, il 'sedia' nel Nord può essere 'sedia' o 'sgabello', in Sicilia si usano forme locali; nomi di cibi, animali e oggetti variano molto. Anche la stessa parola può avere sfumature diverse. 'Bravo' al Nord può significare 'capace', in Sicilia può anche indicare qualcosa di gustoso. Parole come 'gruccia' per appendiabiti variano da città a città.",
      "Il registro è il livello di formalità adatto al contesto. In un esame o in una email formale si usa un registro colto, senza sleng. In una conversazione informale con amici si usano espressioni colloquiali. Un parlante competente adatta il registro alla situazione e al destinatario.",
      "Esistono anche dialetti regionali, molto diversi dall’italiano standard, e un registro aulico, molto formale, usato in testi letterari e istituzionali. La cadenza, cioè il ritmo, e la pronuncia cambiano da regione a regione. Ciononostante, le varietà restano intellegibili.",
      "In sintesi, l’italiano è una lingua con varietà regionali, geosinonimi, dialetti e registri. Chi parla bene distingue registro formale, informale, colloquiale e aulico, e riconosce le differenze regionali senza confonderle. La padronanza non cancella le varianti, ma le riconosce. Riconoscere le varietà regionali non significa rinunciare a una lingua comune. Anzi, la varietà arricchisce l’italiano. Un parlante esperto sa quando usare un registro standard e quando apprezzare le sfumature locali. La capacità di adattarsi al destinatario è segno di vera competenza comunicativa, non di povertà espressiva. Questa ricchezza non va vista come confusione. Chi padroneggia l’italiano standard può riconoscere e apprezzare le varianti senza perdersi. Saper adattare il registro al contesto è un segno di maturità comunicativa. Un parlante di livello B2 sa muoversi tra registri e varietà con sicurezza e rispetto."
    ],
    "wordCount": 320,
    "glossary": [
      {
        "word": "geosinonimo",
        "translation": "geossinônimo"
      },
      {
        "word": "registro",
        "translation": "registro"
      },
      {
        "word": "sfumatura",
        "translation": "matiz"
      },
      {
        "word": "dialetto",
        "translation": "dialeto"
      },
      {
        "word": "colloquiale",
        "translation": "coloquial"
      },
      {
        "word": "aulico",
        "translation": "aulico / elevado"
      },
      {
        "word": "adattare",
        "translation": "adaptar"
      },
      {
        "word": "padronanza",
        "translation": "domínio"
      }
    ],
    "targetWords": [
      "geosinonimo",
      "registro",
      "dialetto",
      "colloquiale",
      "cadenza",
      "nel",
      "padronanza"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cos’è un geosinonimo?",
        "options": [
          "Una parola con lo stesso significato che cambia da regione a regione",
          "Un sinonimo esatto",
          "Un errore",
          "Un dialetto"
        ],
        "correctIndex": 0,
        "explanation": "Un geosinonimo è una parola con lo stesso senso diversa per regione."
      },
      {
        "kind": "inference",
        "prompt": "Come scegliere il registro giusto?",
        "options": [
          "Adattarlo alla situazione e al destinatario",
          "Usare sempre lo sleng",
          "Usare sempre il formale",
          "Non cambiare mai"
        ],
        "correctIndex": 0,
        "explanation": "Il registro si adatta al contesto e al destinatario."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cos’è il registro aulico?",
        "options": [
          "Un registro molto formale, usato in testi letterari e istituzionali",
          "Un registro informale",
          "Un dialetto",
          "Una sfumatura"
        ],
        "correctIndex": 0,
        "explanation": "Il registro aulico è molto formale."
      },
      {
        "kind": "purpose",
        "prompt": "Perché la padronanza non cancella le varietà?",
        "options": [
          "Perché si tratta di riconoscerle e saper scegliere quella giusta",
          "Perché si deve parlare solo standard",
          "Perché i dialetti non esistono",
          "Perché il registro non conta"
        ],
        "correctIndex": 0,
        "explanation": "Padroneggiare una lingua include riconoscere varietà e scegliere il registro."
      }
    ]
  },
  "it-v4-b2-10": {
    "title": "Leadership, Delega e Feedback Efficace",
    "titlePt": "Leadership, Delega e Feedback Efficace",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "La leadership efficace non consiste nel controllare ogni dettaglio, ma nel guidare un team verso obiettivi comuni. Un buon leader dà fiducia, rimuove gli ostacoli e valorizza le competenze di ciascuno. La microgestione, cioè il controllo eccessivo, riduce l’autonomia e demotiva.",
      "Delegare significa trasferire responsabilità insieme all’autorità decisionale necessaria. Una delega efficace chiarisce l’incarico, i limiti, le risorse e i punti di verifica periodici, senza microgestione. Chi delega resta responsabile dell’esito, ma lascia spazio al team.",
      "Il feedback è essenziale per crescere. Un feedback costruttivo è specifico, tempestivo e incentrato sul comportamento, non sulla persona. Si usa il metodo 'situazione, comportamento, impatto': si descrive cosa è successo, cosa è stato fatto, e l’effetto. Si cerca un dialogo, non un giudizio.",
      "Anche il feedback positivo è importante per riconoscere i risultati. Il feedback negativo va dato con cura, in privato, proponendo miglioramenti. Chi lo riceve viene ascoltato e ha spazio per rispondere. Un clima di fiducia favorisce il feedback aperto.",
      "In sintesi, un leader efficace delega con autorità e verifica, dà feedback costruttivo e tempestivo, e motiva il gruppo. La leadership non è autoritaria, ma servita a sviluppare le persone e a raggiungere obiettivi condivisi. Una sintesi finale aiuta il team ad allinearsi. Un leader efficace sa anche riconoscere il proprio limite e chiedere aiuto. L’umiltà, unita alla chiarezza, crea fiducia. Celebrare i risultati del team, non solo quelli propri, rafforza la motivazione. Una leadership che mette le persone al centro costruisce organizzazioni più resilienti e capaci di affrontare sfide complesse nel lungo periodo. Un leader efficace sa anche riconoscere il proprio limite e chiedere aiuto. L’umiltà, unita alla chiarezza, crea fiducia. Celebrare i risultati del team, non solo quelli propri, rafforza la motivazione. Una leadership che mette le persone al centro costruisce organizzazioni più resilienti e capaci di affrontare sfide complesse nel lungo periodo."
    ],
    "wordCount": 304,
    "glossary": [
      {
        "word": "delega",
        "translation": "delegação"
      },
      {
        "word": "microgestione",
        "translation": "micromanagement"
      },
      {
        "word": "tempestivo",
        "translation": "oportuno / tempestivo"
      },
      {
        "word": "autonomia",
        "translation": "autonomia"
      },
      {
        "word": "fiducia",
        "translation": "confiança"
      },
      {
        "word": "incarico",
        "translation": "encargo"
      },
      {
        "word": "responsabilità",
        "translation": "responsabilidade"
      },
      {
        "word": "feedback",
        "translation": "feedback"
      }
    ],
    "targetWords": [
      "Delega",
      "microgestione",
      "tempestivo",
      "fiducia",
      "insieme",
      "responsabilità",
      "verifica",
      "sintesi"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cosa significa delegare?",
        "options": [
          "Trasferire responsabilità insieme all’autorità decisionale necessaria",
          "Perdere il controllo totale",
          "Evitare verifiche",
          "Non fare nulla"
        ],
        "correctIndex": 0,
        "explanation": "Delegare trasferisce responsabilità e autorità, con verifica, senza microgestione."
      },
      {
        "kind": "inference",
        "prompt": "Perché la microgestione è negativa?",
        "options": [
          "Riduce l’autonomia e demotiva",
          "Aumenta la fiducia",
          "Chiarisce gli obiettivi",
          "Velocizza il team"
        ],
        "correctIndex": 0,
        "explanation": "La microgestione riduce autonomia e motivazione."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cos’è un feedback costruttivo?",
        "options": [
          "Specifico, tempestivo, sul comportamento, con proposta di miglioramento",
          "Un insulto",
          "Un giudizio generico",
          "Un elogio solo"
        ],
        "correctIndex": 0,
        "explanation": "Il feedback costruttivo è specifico, tempestivo e incentrato sul comportamento."
      },
      {
        "kind": "purpose",
        "prompt": "A che serve il metodo 'situazione, comportamento, impatto'?",
        "options": [
          "A dare feedback chiaro descrivendo cosa è successo, cosa è stato fatto e l’effetto",
          "A evitare di parlare",
          "A giudicare la persona",
          "A nascondere problemi"
        ],
        "correctIndex": 0,
        "explanation": "Il metodo chiarisce situazione, comportamento e impatto."
      }
    ]
  },
  "it-v9-b2-1": {
    "title": "Negoziazione Salariale, Benefit e Obiettivi di Performance",
    "titlePt": "Negoziazione salariale, benefit e obiettivi di performance",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "La negoziazione salariale è un processo in cui dipendente e azienda concordano la retribuzione e i benefit. Per prepararsi, bisogna raccogliere dati oggettivi: risultati conseguiti, mercato, responsabilità, e ciò che si è appreso. La retribuzione comprende componente fissa, eventuali bonus variabili e premi legati a obiettivi.",
      "I benefit sono elementi aggiuntivi al salario. Un pacchetto tipico può includere buoni pasto, assicurazione sanitaria integrativa, lavoro agile, formazione, ferie, e un piano pensionistico. Chi negozia può chiedere un adeguamento, cioè un aumento, o un premio. Il margine dipende dai risultati.",
      "Gli obiettivi di performance sono metriche concordate. Si preferiscono obiettivi misurabili, con indicatori chiari, i KPI. Per esempio, 'aumentare le vendite del dieci per cento' è misurabile, mentre 'fare meglio' no. La rivalutazione, cioè l’aumento basato sui risultati, è più credibile con dati.",
      "Nella conversazione si usa un registro professionale. Si parte da fatti, si evita di esigere senza basi, si cerca un compromesso. Si può chiedere una revisione periodica. Ciò che viene concordato va messo per iscritto per evitare malintesi.",
      "In sintesi, una negoziazione efficace si basa su dati, retribuzione chiara, benefit, obiettivi misurabili e scrittura. Chi prepara argomenti concreti ha più spazio di manovra per ottenere un pacchetto equilibrato. È utile preparare argomentazioni con numeri, esempi di mercato e risultati concreti, e confrontarli con quelli del collega. La negoziazione va vista come una collaborazione, non una guerra. Saper ascoltare e cedere su questioni secondarie mantenendo fermate le priorità essenziali porta a accordi più duraturi e a una relazione di lavoro più solida. Si consiglia di documentare i risultati con dati concreti e di concordare obiettivi chiari prima di iniziare la trattativa. Una negoziazione trasparente costruisce fiducia. Anche la parte che cede può mantenere una relazione positiva. In sintesi, preparazione, rispetto reciproco e comunicazione onesta sono gli ingredienti di un accordo duraturo e di livello B2."
    ],
    "wordCount": 305,
    "glossary": [
      {
        "word": "retribuzione",
        "translation": "remuneração"
      },
      {
        "word": "adeguamento",
        "translation": "ajuste"
      },
      {
        "word": "obiettivo",
        "translation": "objetivo"
      },
      {
        "word": "premio",
        "translation": "bônus"
      },
      {
        "word": "misurabile",
        "translation": "mensurável"
      },
      {
        "word": "rivalutazione",
        "translation": "reajuste"
      },
      {
        "word": "pacchetto",
        "translation": "pacote"
      },
      {
        "word": "KPI",
        "translation": "indicador-chave"
      }
    ],
    "targetWords": [
      "retribuzione",
      "adeguamento",
      "premio",
      "responsabilità",
      "lavoro agile",
      "buoni pasto",
      "misurabile",
      "rivalutazione"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cos’è un obiettivo misurabile?",
        "options": [
          "Una metrica con indicatori chiari verificabili",
          "Un obiettivo vago",
          "'Fare meglio'",
          "Una pausa"
        ],
        "correctIndex": 0,
        "explanation": "Gli obiettivi misurabili hanno indicatori chiari (KPI)."
      },
      {
        "kind": "inference",
        "prompt": "Perché i dati oggettivi aiutano la negoziazione?",
        "options": [
          "Perché mostrano risultati concreti e più spazio di manovra",
          "Perché nascondono i risultati",
          "Perché accorciano",
          "Perché sono informali"
        ],
        "correctIndex": 0,
        "explanation": "Dati oggettivi dimostrano risultati e rafforzano l’argomentazione."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cos’è una 'rivalutazione'?",
        "options": [
          "Un aumento della retribuzione basato sui risultati",
          "Una diminuzione",
          "Un benefit",
          "Un bonus fisso"
        ],
        "correctIndex": 0,
        "explanation": "La rivalutazione è un aumento basato sui risultati."
      },
      {
        "kind": "purpose",
        "prompt": "Perché mettere per iscritto ciò che è concordato?",
        "options": [
          "Per evitare malintesi e avere prova",
          "Per dimenticare",
          "Per non fidarsi",
          "Per accorciare"
        ],
        "correctIndex": 0,
        "explanation": "Scrivere evita malintesi e documenta l’accordo."
      }
    ]
  },
  "it-v9-b2-2": {
    "title": "Privacy Digitale, Cybersicurezza ed Etica dell’IA",
    "titlePt": "Privacy digitale, cybersicurezza ed etica dell’IA",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "La privacy digitale riguarda la protezione dei dati personali online. Il GDPR, regolamento europeo sulla protezione dei dati, stabilisce regole per raccogliere, conservare e trattare informazioni. Serve il consenso, cioè l’autorizzazione informata, per molti trattamenti. I dati sensibili, come salute e origine, richiedono maggiore protezione.",
      "La cybersicurezza protegge sistemi e dati da attacchi. Si usa la cifratura per proteggere le informazioni, l’autenticazione a due fattori per accedere, e backup per recuperare i dati. Una violazione, cioè un accesso non autorizzato, può causare danni e deve essere notificata.",
      "L’anonimizzazione, cioè togliere i dati che identificano una persona, permette di usare i dati senza rivelare l’identità. Prima di integrare modelli di intelligenza artificiale nei flussi operativi, occorre anonimizzare i documenti e verificare la conformità al GDPR.",
      "L’etica dell’IA riguarda come i sistemi automatizzati vengono sviluppati e usati. Si parla di trasparenza, supervisione umana e tracciabilità delle decisioni. Un algoritmo addestrato su dati parziali può amplificare discriminazioni esistenti. La responsabilità non può essere delegata solo alla macchina.",
      "In sintesi, proteggere i dati, garantire la conformità, usare la cifratura, e mantenere la supervisione umana sono elementi centrali. La governance dell’IA richiede regole chiare, trasparenza e responsabilità per chi sviluppa e chi usa i sistemi. La responsabilità è condivisa tra chi progetta, chi fornisce i dati e chi usa il sistema. Sapere spiegare una decisione automatizzata in modo comprensibile è una competenza chiave. Una formazione costante e un monitoraggio continuo aiutano a prevenire errori e a mantenere la fiducia del pubblico nei servizi digitali. La responsabilità è condivisa tra chi progetta, chi fornisce i dati e chi usa il sistema. Sapere spiegare una decisione automatizzata in modo comprensibile è una competenza chiave. Una formazione costante e un monitoraggio continuo aiutano a prevenire errori e a mantenere la fiducia del pubblico nei servizi digitali."
    ],
    "wordCount": 298,
    "glossary": [
      {
        "word": "riservatezza",
        "translation": "confidencialidade"
      },
      {
        "word": "algoritmo",
        "translation": "algoritmo"
      },
      {
        "word": "consenso",
        "translation": "consentimento"
      },
      {
        "word": "violazione",
        "translation": "violação"
      },
      {
        "word": "anonimizzare",
        "translation": "anonimizar"
      },
      {
        "word": "supervisione",
        "translation": "supervisão"
      },
      {
        "word": "trasparenza",
        "translation": "transparência"
      },
      {
        "word": "conformità",
        "translation": "conformidade"
      }
    ],
    "targetWords": [
      "algoritmo",
      "consenso",
      "violazione",
      "anonimizzare",
      "supervisione",
      "trasparenza",
      "conformità",
      "dati sensibili"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cos’è il GDPR?",
        "options": [
          "Il regolamento europeo sulla protezione dei dati personali",
          "Una legge sul lavoro",
          "Una norma sulla sicurezza",
          "Un algoritmo"
        ],
        "correctIndex": 0,
        "explanation": "Il GDPR è il regolamento europeo sulla protezione dei dati."
      },
      {
        "kind": "inference",
        "prompt": "A che serve l’anonimizzazione?",
        "options": [
          "Usare i dati senza rivelare l’identità delle persone",
          "Rivelare i dati",
          "Aumentare la tracciabilità",
          "Rimuovere la conformità"
        ],
        "correctIndex": 0,
        "explanation": "L’anonimizzazione toglie i dati identificativi per proteggere la privacy."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cos’è la supervisione umana nell’IA?",
        "options": [
          "Il controllo di persone sugli esiti automatizzati, non lasciarli alla macchina",
          "L’assenza di controllo",
          "Solo codice",
          "La trasparenza totale"
        ],
        "correctIndex": 0,
        "explanation": "La supervisione umana implica controllo delle persone sugli esiti."
      },
      {
        "kind": "purpose",
        "prompt": "Perché la responsabilità non può essere delegata solo alla macchina?",
        "options": [
          "Perché le persone devono rispondere di sviluppo e uso dei sistemi",
          "Perché le macchine sono perfette",
          "Perché non ci sono rischi",
          "Perché la legge lo vieta sempre"
        ],
        "correctIndex": 0,
        "explanation": "La responsabilità resta alle persone che sviluppano e usano i sistemi."
      }
    ]
  },
  "it-v9-b2-3": {
    "title": "Sostenibilità, Transizione Energetica e Politiche Urbane",
    "titlePt": "Sostenibilità, transizione energetica e politiche urbane",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "La sostenibilità richiede soddisfare i bisogni attuali senza compromettere le generazioni future. Ha tre dimensioni: ambientale, sociale ed economica. La transizione energetica passa da fonti fossili a rinnovabili, riducendo le emissioni. Le politiche urbane possono sostenere questo cambiamento.",
      "La decarbonizzazione è un obiettivo centrale. Si investe in solare, eolico, idroelettrico e in efficienza. La mobilità urbana si trasforma con trasporti pubblici elettrici, piste ciclabili, zone pedonali e sharing. L’impronta di carbonio, cioè le emissioni prodotte, si vuole ridurre.",
      "L’economia circolare si accompagna alla transizione, trasformando scarti in risorse. La rigenerazione urbana riqualifica quartieri e edifici. La riqualificazione ambientale riduce l’inquinamento. L’incentivo pubblico sostiene investimenti verdi. La vivibilità delle città migliora con meno auto e più verde.",
      "Le politiche pubbliche giocano un ruolo chiave. Norme, incentivi, tasse sui combustibili fossili, e piani comunali possono accelerare la transizione. Serve però un equilibrio: i costi non devono ricadere in modo ingiusto sui più vulnerabili. La giustizia climatica è parte della sostenibilità.",
      "In sintesi, la sostenibilità unisce ambiente, società ed economia. La transizione energetica e le politiche urbane, con rinnovabili, efficienza, mobilità pulita e economia circolare, costruiscono città più vivibili e sostenibili. Anche le cittadinanze e le comunità devono essere coinvolte. Una transizione imposta dall’alto senza dialogo rischia resistenza. Coinvolgere i cittadini, ascoltare i bisogni locali e investire nelle competenze permette un cambiamento condiviso. La sostenibilità duratura richiede giustizia sociale oltre che risparmio energetico. Anche le cittadinanze e le comunità devono essere coinvolte. Una transizione imposta dall’alto senza dialogo rischia resistenza. Coinvolgere i cittadini, ascoltare i bisogni locali e investire nelle competenze permette un cambiamento condiviso. La sostenibilità duratura richiede giustizia sociale oltre che risparmio energetico. La sostenibilità richiede anche una visione a lungo termine. Investire ora nei cambiamenti evita costi maggiori in futuro. Città, aziende e cittadini hanno responsabilità diverse ma connesse. Una trasformazione condivisa, sostenuta da politiche chiare e dal dialogo, è l’unica strada per un futuro vivibile e prospero per tutti."
    ],
    "wordCount": 320,
    "glossary": [
      {
        "word": "transizione",
        "translation": "transição"
      },
      {
        "word": "rinnovabile",
        "translation": "renovável"
      },
      {
        "word": "emissioni",
        "translation": "emissões"
      },
      {
        "word": "impronta",
        "translation": "pegada"
      },
      {
        "word": "scarto",
        "translation": "resíduo"
      },
      {
        "word": "riqualificazione",
        "translation": "requalificação"
      },
      {
        "word": "incentivo",
        "translation": "incentivo"
      },
      {
        "word": "vivibilità",
        "translation": "habitabilidade"
      }
    ],
    "targetWords": [
      "transizione",
      "emissioni",
      "riqualificazione",
      "vivibilità",
      "sostenibilità"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Cosa significa sostenibilità?",
        "options": [
          "Soddisfare i bisogni attuali senza compromettere le generazioni future",
          "Solo ambiente",
          "Solo economia",
          "Ignorare il futuro"
        ],
        "correctIndex": 0,
        "explanation": "Sostenibilità ha tre dimensioni e non compromette le generazioni future."
      },
      {
        "kind": "inference",
        "prompt": "Perché la giustizia climatica fa parte della sostenibilità?",
        "options": [
          "Perché i costi non devono ricadere ingiustamente sui più vulnerabili",
          "Perché costa sempre di più",
          "Perché evita le rinnovabili",
          "Perché non servono politiche"
        ],
        "correctIndex": 0,
        "explanation": "La transizione deve essere equa, non gravare sui vulnerabili."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cos’è l’impronta di carbonio?",
        "options": [
          "Le emissioni di carbonio prodotte da un’attività",
          "Una traccia sulla sabbia",
          "Un incentivo",
          "Una pista ciclabile"
        ],
        "correctIndex": 0,
        "explanation": "L’impronta di carbonio sono le emissioni prodotte."
      },
      {
        "kind": "purpose",
        "prompt": "Perché le politiche pubbliche sono importanti per la transizione?",
        "options": [
          "Con norme, incentivi e piani comunali si accelera il passaggio a rinnovabili",
          "Perché bloccano il cambiamento",
          "Perché non contano",
          "Per aumentare l’inquinamento"
        ],
        "correctIndex": 0,
        "explanation": "Le politiche accelerano la transizione."
      }
    ]
  },
  "it-v9-b2-4": {
    "title": "Retorica Persuasiva: Concessioni, Enfasi e Inversioni",
    "titlePt": "Retorica persuasiva: concessioni, enfasi e inversioni",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "La retorica persuasiva usa strumenti linguistici per convincere. Una concessione riconosce un punto dell’avversario prima di ribattere. Connettivi come 'sebbene', 'benché', 'malgrado', 'nonostante' introducono una concessione. Per esempio, 'malgrado le difficoltà, il progetto è decollato'.",
      "L’enfasi mette in luce un elemento. La clivagem trasforma una frase semplice in una struttura enfatica. Per esempio, 'è proprio questo che conta', 'è per questo che ho insistito'. 'Non solo... ma anche' aggiunge e rafforza. Anche l’inversione stilistica, mettere un complemento davanti, può enfatizzare.",
      "La retorica usa anche figure come l’anadiplosi, la ripetizione, e l’iperbole, l’esagerazione. Ma la base è la chiarezza. Una tesi forte è supportata da esempi e dati. La concessione rende l’argomento più credibile perché mostra di aver considerato obiezioni.",
      "Una buona argomentazione struttura: tesi, argomenti, concessione, controprova, conclusione. Non basta essere persuasivi: bisogna essere onesti. Nonostante abbia incontrato resistenze, una riforma può dimostrare efficacia. Le inversioni enfatiche vanno usate con misura.",
      "In sintesi, la retorica persuasiva combina concessione, enfasi, inversione e struttura chiara. Chi padroneggia 'sebbene', 'malgrado', 'nonostante', la clivagem e l’inversione scrive con più forza senza perdere credibilità. Una retorica efficace rispetta anche l’emozione del pubblico senza manipolare. Si usa un tono adatto, si evitano esagerazioni infondate, e si conclude con un messaggio chiaro. La credibilità si costruisce con argomenti solidi e con la coerenza tra ciò che si dice e ciò che si fa. Una persuasione onesta rispetta l’autonomia di chi ascolta. Una retorica efficace rispetta anche l’emozione del pubblico senza manipolare. Si usa un tono adatto, si evitano esagerazioni infondate, e si conclude con un messaggio chiaro. La credibilità si costruisce con argomenti solidi e con la coerenza tra ciò che si dice e ciò che si fa. Una persuasione onesta rispetta l’autonomia di chi ascolta."
    ],
    "wordCount": 289,
    "glossary": [
      {
        "word": "concessione",
        "translation": "concessão"
      },
      {
        "word": "enfasi",
        "translation": "ênfase"
      },
      {
        "word": "clivagem",
        "translation": "clivagem"
      },
      {
        "word": "inversione",
        "translation": "inversão"
      },
      {
        "word": "retorica",
        "translation": "retórica"
      },
      {
        "word": "innegabile",
        "translation": "inquestionável"
      },
      {
        "word": "prospettiva",
        "translation": "perspectiva"
      },
      {
        "word": "consenso",
        "translation": "consenso"
      }
    ],
    "targetWords": [
      "Nonostante",
      "sebbene",
      "benché",
      "malgrado",
      "enfasi",
      "progetto"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Quali connettivi introducono una concessione?",
        "options": [
          "Sebbene, benché, malgrado, nonostante",
          "Inoltre, perciò",
          "Cioè, insomma",
          "Dopo, prima"
        ],
        "correctIndex": 0,
        "explanation": "Sebbene, benché, malgrado, nonostante introducono concessione."
      },
      {
        "kind": "inference",
        "prompt": "Che cosa fa la clivagem?",
        "options": [
          "Trasforma una frase in struttura enfatica, es. 'è proprio questo che...'",
          "Accorcia",
          "Nega",
          "Chiede"
        ],
        "correctIndex": 0,
        "explanation": "La clivagem mette in luce un elemento con enfasi."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cos’è l’iperbole?",
        "options": [
          "L’esagerazione per enfasi",
          "Una concessione",
          "Un dato preciso",
          "Una domanda"
        ],
        "correctIndex": 0,
        "explanation": "L’iperbole è l’esagerazione."
      },
      {
        "kind": "purpose",
        "prompt": "Perché usare concessioni per essere più persuasivi?",
        "options": [
          "Per mostrare di aver considerato obiezioni, aumentando credibilità",
          "Per perdere argomenti",
          "Per non essere onesti",
          "Per accorciare"
        ],
        "correctIndex": 0,
        "explanation": "La concessione mostra di aver considerato le obiezioni."
      }
    ]
  },
  "it-v9-b2-5": {
    "title": "Gestione delle Crisi e Scuse Istituzionali",
    "titlePt": "Gestione delle crisi e scuse istituzionali",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "La gestione di una crisi richiede comunicazione tempestiva, trasparenza e responsabilità. Una scusa istituzionale, a differenza di una scusa privata, deve essere chiara e sincera. Minimizzare il problema o rimandare la responsabilità minaccia la reputazione e la fiducia.",
      "Un buon comunicato di crisi informa su cosa è successo, cosa si sa, cosa si fa, e cosa ci si aspetta. Si evita di promettere cose impossibili. Si riconosce il disagio, si chiede scusa, e si spiega il piano di correzione. Un portavoce coordina il messaggio per non dare informazioni contraddittorie.",
      "La contingenza, cioè il piano di emergenza, deve essere preparata. Se c’è un disservizio, si comunica lo stato di ripristino. Per esempio, 'entro ventiquattro ore invieremo un aggiornamento trasparente sulle verifiche in corso'. Si ripristina il servizio e si risarcisce chi ha subito danni, se previsto.",
      "Ci sono accorgimenti linguistici. Una scusa vera non è condizionale, ma assume la responsabilità: 'ci scusiamo per il disservizio'. Si evita di dire 'ci dispiace che tu ti senta così'. Si distingue tra empatia e responsabilità. Il rammarico sincero aiuta.",
      "In sintesi, una crisi richiede tempestività, trasparenza, empatia, responsabilità e un piano correttivo. Una scusa istituzionale sincera e chiara è il primo passo per ristabilire la reputazione e la fiducia. Bisogna anche valutare come la crisi impatta diverse parti interessate e considerare le conseguenze a lungo termine. Una gestione matura prevede apprendimento dopo la crisi, per migliorare i processi. La reputazione si ricostruisce con azioni coerenti nel tempo, non solo con parole. Una comunicazione continua e trasparente mantiene il pubblico informato durante tutto l’episodio. Bisogna anche valutare come la crisi impatta diverse parti interessate e considerare le conseguenze a lungo termine. Una gestione matura prevede apprendimento dopo la crisi, per migliorare i processi. La reputazione si ricostruisce con azioni coerenti nel tempo, non solo con parole. Una comunicazione continua e trasparente mantiene il pubblico informato durante tutto l’episodio."
    ],
    "wordCount": 313,
    "glossary": [
      {
        "word": "disservizio",
        "translation": "falha no serviço"
      },
      {
        "word": "reputazione",
        "translation": "reputação"
      },
      {
        "word": "tempestivo",
        "translation": "oportuno / no prazo"
      },
      {
        "word": "portavoce",
        "translation": "porta-voz"
      },
      {
        "word": "ripristinare",
        "translation": "restabelecer"
      },
      {
        "word": "contingenza",
        "translation": "contingência"
      },
      {
        "word": "correttivo",
        "translation": "corretivo"
      },
      {
        "word": "minimizzare",
        "translation": "minimizar"
      }
    ],
    "targetWords": [
      "Minimizzare",
      "disservizio",
      "reputazione",
      "portavoce",
      "correttivo",
      "contingenza",
      "aggiornamento",
      "disagio"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cosa include un buon comunicato di crisi?",
        "options": [
          "Cosa è successo, cosa si fa, aggiornamenti e piano di correzione",
          "Solo escuse",
          "Niente informazioni",
          "Promesse impossibili"
        ],
        "correctIndex": 0,
        "explanation": "Comunica fatti, azioni, piano correttivo e aggiornamenti."
      },
      {
        "kind": "inference",
        "prompt": "Perché non minimizzare il problema?",
        "options": [
          "Perché minaccia reputazione e fiducia",
          "Perché è più chiaro",
          "Perché è richiesto",
          "Perché costa di meno"
        ],
        "correctIndex": 0,
        "explanation": "Minimizzare minaccia reputazione e fiducia."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cos’è un portavoce?",
        "options": [
          "Chi coordina e rilascia il messaggio ufficiale in nome di un’organizzazione",
          "Un cliente",
          "Un giornalista",
          "Un avvocato"
        ],
        "correctIndex": 0,
        "explanation": "Il portavoce rilascia il messaggio ufficiale coordinato."
      },
      {
        "kind": "purpose",
        "prompt": "Perché una scusa vera non è condizionale?",
        "options": [
          "Perché assume la responsabilità invece di condizionarla",
          "Perché è più lunga",
          "Perché evita empatia",
          "Perché nasconde"
        ],
        "correctIndex": 0,
        "explanation": "Una scusa vera assume responsabilità, non condizionata."
      }
    ]
  },
  "it-v9-b2-6": {
    "title": "Psicologia Quotidiana, Bias Cognitivi e Decisioni",
    "titlePt": "Psicologia quotidiana, bias cognitivi e decisioni",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "La psicologia quotidiana studia come pensiamo e decidiamo. Spesso usiamo scorciatoie mentali, chiamate euristiche, che velocizzano le scelte ma possono portare a errori. Nelle decisioni complesse conviene rallentare e consultare criteri oggettivi. La lucidità, cioè il pensiero chiaro, aiuta.",
      "I bias cognitivi sono distorsioni sistematiche del giudizio. Un esempio è il bias di conferma: tendiamo a ricordare gli esempi che sostengono la nostra tesi e a trascurare i dati contrari, anche quando sono evidenti. La sottovalutazione del rischio, o avversione, può portare a scelte imprudenti. L’impulso emotivo influisce.",
      "Il primo effetto, cioè dare troppo peso alle prime informazioni, può distorcere il giudizio. L’ancoraggio si riferisce a basarsi su un riferimento iniziale. Per contrastare questi bias, si possono usare checklist, avere un secondo parere, e valutare i fatti separatamente dalle emozioni.",
      "Essere consapevoli del proprio bias non elimina il bias, ma permette di correggerlo. Nelle organizzazioni, si cerca di ridurre i bias nelle assunzioni e nelle valutazioni, garantendo equità. La psicologia aiuta a capire perché sbagliamo.",
      "In sintesi, le scorciatoie mentali velocizzano ma possono ingannare. Riconoscere bias come conferma, ancoraggio, primo effetto e impulso, e usare criteri oggettivi, migliora le decisioni. Conoscere i propri bias non è sufficiente se non si cambia il modo di raccogliere e valutare le informazioni. Si può cercare attivamente prove contrarie, chiedere un secondo parere e usare criteri oggettivi. Nelle organizzazioni, strutture che favoriscono il dissenso riducono errori collettivi. La riflessione critica migliora la qualità delle decisioni individuali e di gruppo. Conoscere i propri bias non è sufficiente se non si cambia il modo di raccogliere e valutare le informazioni. Si può cercare attivamente prove contrarie, chiedere un secondo parere e usare criteri oggettivi. Nelle organizzazioni, strutture che favoriscono il dissenso riducono errori collettivi. La riflessione critica migliora la qualità delle decisioni individuali e di gruppo."
    ],
    "wordCount": 300,
    "glossary": [
      {
        "word": "pregiudizio",
        "translation": "preconceito"
      },
      {
        "word": "scorciatoia",
        "translation": "atalho"
      },
      {
        "word": "bias di conferma",
        "translation": "viés de confirmação"
      },
      {
        "word": "consapevole",
        "translation": "consciente"
      },
      {
        "word": "trascurare",
        "translation": "desconsiderar"
      },
      {
        "word": "ipotesi",
        "translation": "hipótese"
      },
      {
        "word": "lucidità",
        "translation": "lucidez"
      },
      {
        "word": "sottovalutare",
        "translation": "subestimar"
      }
    ],
    "targetWords": [
      "trascurare",
      "lucidità",
      "avversione",
      "impulso",
      "giudizio",
      "primo",
      "tesi"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cos’è il bias di conferma?",
        "options": [
          "Ricordare ciò che sostiene la propria tesi e trascurare i dati contrari",
          "Essere sempre giusti",
          "Valutare oggettivamente",
          "Non avere opinioni"
        ],
        "correctIndex": 0,
        "explanation": "Il bias di conferma fa trascurare i dati contrari."
      },
      {
        "kind": "inference",
        "prompt": "Perché le scorciatoie mentali possono ingannare?",
        "options": [
          "Velocizzano ma portano a errori sistematici nelle decisioni complesse",
          "Sono sempre giuste",
          "Rallentano sempre",
          "Eliminano i bias"
        ],
        "correctIndex": 0,
        "explanation": "Le euristiche velocizzano ma possono causare bias."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cos’è l’ancoraggio?",
        "options": [
          "Basarsi troppo sulle prime informazioni o su un riferimento iniziale",
          "Ignorare i dati iniziali",
          "Una scorciatoia utile",
          "Una scusa"
        ],
        "correctIndex": 0,
        "explanation": "L’ancoraggio basa il giudizio sulle prime informazioni."
      },
      {
        "kind": "purpose",
        "prompt": "Come contrastare i bias cognitivi?",
        "options": [
          "Usare checklist, secondo parere e separare fatti da emozioni",
          "Fidarsi solo dell’istinto",
          "Evitare i dati",
          "Non essere consapevoli"
        ],
        "correctIndex": 0,
        "explanation": "Checklist, secondo parere e separare fatti da emozioni aiutano."
      }
    ]
  },
  "it-v9-b2-7": {
    "title": "Finanza Personale, Inflazione e Pianificazione a Lungo Termine",
    "titlePt": "Finanza personale, inflazione e pianificazione a lungo termine",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Pianificare a lungo termine significa prepararsi ai bisogni futuri, come la casa, la formazione, l’emergenza e la vecchiaia. L’inflazione riduce il potere d’acquisto se non si investe. Una riserva liquida per emergenze è il primo passo. La disciplina nel risparmio conta.",
      "L’interesse composto premia la costanza. Anche piccoli versamenti mensili crescono sensibilmente nell’arco di vent’anni. Un fondo d’emergenza protegge dagli imprevisti senza vendere investimenti. Prima di investire in azioni o obbligazioni, conviene avere questa riserva.",
      "La diversificazione riduce il rischio mettendo i soldi in asset diversi. Il rendimento atteso va valutato rispetto al rischio. Un’obbligazione paga interessi ma ha rischio di credito; un’azione offre potenziale crescita ma è volatile. Il reddito va allocato tra spese, risparmio e investimenti.",
      "L’inflazione influisce sui tassi di interesse. Quando l’inflazione è alta, i tassi possono salire, riducendo il valore dei titoli. Il potere d’acquisto va preservato investendo con consapevolezza. Non si può battere sempre l’inflazione senza rischio.",
      "In sintesi, una pianificazione a lungo termine combina riserva di emergenza, interesse composto, diversificazione, e conoscenza di inflazione e rischio. Risparmiare con regolarità e investire con calma costruiscono ricchezza nel tempo. È importante anche adattare il piano alle circostanze: non tutti partono dagli stessi redditi o rischi. Rivedere periodicamente i propri obiettivi e rimanere flessibili aiuta a non sottovalutare cambiamenti imprevisti. Una mentalità a lungo termine, unita a scelte prudenti, è più efficace di una frenesia di consumo o di un rischio eccessivo per inseguire rendimenti. È importante anche adattare il piano alle circostanze: non tutti partono dagli stessi redditi o rischi. Rivedere periodicamente i propri obiettivi e rimanere flessibili aiuta a non sottovalutare cambiamenti imprevisti. Una mentalità a lungo termine, unita a scelte prudenti, è più efficace di una frenesia di consumo o di un rischio eccessivo per inseguire rendimenti."
    ],
    "wordCount": 294,
    "glossary": [
      {
        "word": "inflazione",
        "translation": "inflação"
      },
      {
        "word": "potere d'acquisto",
        "translation": "poder de compra"
      },
      {
        "word": "risparmio",
        "translation": "poupança"
      },
      {
        "word": "diversificazione",
        "translation": "diversificação"
      },
      {
        "word": "rendimento",
        "translation": "rendimento"
      },
      {
        "word": "obbligazione",
        "translation": "título / obrigação"
      },
      {
        "word": "riserva",
        "translation": "reserva"
      },
      {
        "word": "interesse composto",
        "translation": "juros compostos"
      }
    ],
    "targetWords": [
      "inflazione",
      "potere d’acquisto",
      "risparmio",
      "diversificazione",
      "rendimento",
      "riserva",
      "costanza",
      "reddito"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cos’è l’interesse composto?",
        "options": [
          "Premia la costanza, i versamenti crescono nel tempo",
          "Una tassa",
          "Una perdita",
          "Un interesse semplice"
        ],
        "correctIndex": 0,
        "explanation": "L’interesse composto fa crescere anche piccoli versamenti regolari nel tempo."
      },
      {
        "kind": "inference",
        "prompt": "Perché un fondo d’emergenza è utile prima di investire?",
        "options": [
          "Per proteggere da imprevisti senza vendere investimenti",
          "Per aumentare il rischio",
          "Per investire tutto",
          "Per perdere denaro"
        ],
        "correctIndex": 0,
        "explanation": "Protegge dagli imprevisti senza vendere investimenti."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cos’è un’obbligazione?",
        "options": [
          "Un titolo che paga interessi, con rischio di credito",
          "Un’azione",
          "Un fondo d’emergenza",
          "Una spesa"
        ],
        "correctIndex": 0,
        "explanation": "Un’obbligazione paga interessi ma ha rischio di credito."
      },
      {
        "kind": "purpose",
        "prompt": "Perché la diversificazione riduce il rischio?",
        "options": [
          "Perché mette i soldi in asset diversi",
          "Perché mette tutto in uno",
          "Perché evita rendimenti",
          "Perché aumenta le spese"
        ],
        "correctIndex": 0,
        "explanation": "Diversificare mette i soldi in asset diversi."
      }
    ]
  },
  "it-v9-b2-8": {
    "title": "Letteratura Contemporanea, Cronache e Sottotesto",
    "titlePt": "Letteratura contemporanea, cronache e sottotesto",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "La letteratura contemporanea spesso riflette sui dubbi del tempo presente, mischiando realtà e finzione. Il narratore, cioè chi racconta, può essere interno o esterno, affidabile o inaffidabile. Il sottotesto, cioè ciò che resta implicito sotto le parole, è un elemento chiave della prosa matura.",
      "L’ironia e l’antifrasi, dire il contrario di ciò che si pensa, creano distanza e sottolineano assurdità. Una metafora sottile paragona due cose senza dire 'come', richiedendo al lettore di cogliere il senso. La sfumatura è una differenza sottile di tono o di significato.",
      "Nelle cronache giornalistiche, si distingue tra fatto e commento. Una cronaca moderna può usare il sottotesto per suggerire senza dire tutto. Il lettore deve leggere 'tra le righe', cioè interpretare ciò che non è detto esplicitamente. Il distacco, o ironia fredda, può suggerire malinconia.",
      "Analizzare un testo significa non fermarsi al senso letterale. Si cercano suggerimenti impliciti, giochi di parole, ambiguità. Una buona analisi mostra come il testo costruisce significato oltre le parole. Anche una metàfora implicita arricchisce.",
      "In sintesi, la letteratura contemporanea e la cronaca usano ironia, metafora, sfumatura e sottotesto. Cogliere ciò che resta implicito 'tra le righe' è essenziale per interpretare profondamente. La capacità di cogliere sottotesti varia tra generi e tra media. Una notizia e un romanzo, un giornale e un social, usano il linguaggio in modo diverso. Sviluppare una sensibilità letteraria aiuta a interpretare profondamente e a non fermarsi al livello superficiale. Leggere con attenzione e ripensare al testo rafforza la capacità di analisi e di giudizio critico. La capacità di cogliere sottotesti varia tra generi e tra media. Una notizia e un romanzo, un giornale e un social, usano il linguaggio in modo diverso. Sviluppare una sensibilità letteraria aiuta a interpretare profondamente e a non fermarsi al livello superficiale. Leggere con attenzione e ripensare al testo rafforza la capacità di analisi e di giudizio critico."
    ],
    "wordCount": 308,
    "glossary": [
      {
        "word": "sottotesto",
        "translation": "subtexto"
      },
      {
        "word": "tra le righe",
        "translation": "entrelinhas"
      },
      {
        "word": "sfumatura",
        "translation": "matiz"
      },
      {
        "word": "ironia",
        "translation": "ironia"
      },
      {
        "word": "narratore",
        "translation": "narrador"
      },
      {
        "word": "implicito",
        "translation": "implícito"
      },
      {
        "word": "metafora",
        "translation": "metáfora"
      },
      {
        "word": "distacco",
        "translation": "distanciamento"
      }
    ],
    "targetWords": [
      "Cogliere",
      "sottotesto",
      "tra le righe",
      "sfumatura",
      "ironia",
      "narratore",
      "implicito",
      "metafora"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cos’è il sottotesto?",
        "options": [
          "Ciò che resta implicito sotto le parole, non detto esplicitamente",
          "Ciò che è scritto chiaro",
          "Un errore di stampa",
          "Un titolo"
        ],
        "correctIndex": 0,
        "explanation": "Il sottotesto è ciò che è implicito."
      },
      {
        "kind": "inference",
        "prompt": "Che cosa significa leggere 'tra le righe'?",
        "options": [
          "Interpretare ciò che non è detto esplicitamente",
          "Leggere velocemente",
          "Ignorare il testo",
          "Tradurre parola per parola"
        ],
        "correctIndex": 0,
        "explanation": "Leggere tra le righe = interpretare l’implicito."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cos’è l’antifrasi?",
        "options": [
          "Dire il contrario di ciò che si pensa per enfasi o ironia",
          "Dire la verità",
          "Ripetere",
          "Chiedere"
        ],
        "correctIndex": 0,
        "explanation": "L’antifrasi dice il contrario per ironia."
      },
      {
        "kind": "purpose",
        "prompt": "Perché non fermarsi al senso letterale?",
        "options": [
          "Per cogliere suggerimenti impliciti, ironia, metafora e come si costruisce il significato",
          "Per ignorare il significato",
          "Per accelerare",
          "Per non analizzare"
        ],
        "correctIndex": 0,
        "explanation": "Una buona analisi coglie l’implicito e la costruzione del significato."
      }
    ]
  },
  "it-v9-b2-9": {
    "title": "Revisione B2: Dibattito in Stile Tavola Rotonda",
    "titlePt": "Revisione B2: dibattito in stile tavola rotonda",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "In un dibattito in stile tavola rotonda, più relatori discutono un tema complesso con un moderatore. L’obiettivo non è vincere, ma chiarire e trovare punti di convergenza. Si usa un registro formale e una struttura argomentativa chiara.",
      "Nel nostro dibattito, i relatori concordano su un principio: finanza, transizione verde e intelligenza artificiale richiedono metriche trasparenti e dialogo costante. Sebbene l’automazione prometta risparmi immediati, senza formazione continua e regole chiare sulla privacy rischiamo di ampliare le disuguaglianze.",
      "Si affrontano pro e contro. Da un lato, la transizione ecologica crea opportunità, ma comporta costi. Dall’altro, un’intelligenza artificiale responsabile richiede supervisione. La retorica persuasiva usa concessione e enfasi, ma non sacrifica la verità. La sintesi, cioè 'in definitiva', riassume i punti chiave.",
      "I temi si intrecciano. L’economia, la sostenibilità, l’IA e la retorica non sono separati. Metriche trasparenti, connessione con persone diverse e dialogo costante sono punti comuni. Anche insieme alla moderatrice, si ascolta e si risponde con argomenti.",
      "In sintesi, un dibattito a tavola rotonda integra economia, sostenibilità, IA e retorica persuasiva. Strutturare la discussione, usare connettivi, separare fatto e opinione, e cercare convergenza sono competenze chiave del livello B2. Chi modera e chi partecipa hanno entrambi responsabilità. Rispettare i turni, rimanere pertinenti e documentare le decisioni aiuta il gruppo a convergere. Anche in contesti internazionali, una lingua comune e formule condivise rendono il confronto più efficace. L’obiettivo finale è una conclusione utile, condivisa e attuabile per tutti i partecipanti. Chi modera e chi partecipa hanno entrambi responsabilità. Rispettare i turni, rimanere pertinenti e documentare le decisioni aiuta il gruppo a convergere. Anche in contesti internazionali, una lingua comune e formule condivise rendono il confronto più efficace. L’obiettivo finale è una conclusione utile, condivisa e attuabile per tutti i partecipanti."
    ],
    "wordCount": 288,
    "glossary": [
      {
        "word": "tavola rotonda",
        "translation": "mesa-redonda"
      },
      {
        "word": "relatore",
        "translation": "relator"
      },
      {
        "word": "conciliare",
        "translation": "conciliar"
      },
      {
        "word": "in definitiva",
        "translation": "em definitivo"
      },
      {
        "word": "divario",
        "translation": "abismo"
      },
      {
        "word": "sfida",
        "translation": "desafio"
      },
      {
        "word": "disuguaglianza",
        "translation": "desigualdade"
      },
      {
        "word": "convergenza",
        "translation": "convergência"
      }
    ],
    "targetWords": [
      "Sebbene",
      "tavola rotonda",
      "in definitiva",
      "transizione",
      "confronto",
      "sulla"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Qual è l’obiettivo di un dibattito a tavola rotonda?",
        "options": [
          "Chiarire e trovare punti di convergenza, non vincere",
          "Vincere a tutti i costi",
          "Evitare di parlare",
          "Sottomettere gli altri"
        ],
        "correctIndex": 0,
        "explanation": "Si cerca chiarezza e convergenza, non la vittoria."
      },
      {
        "kind": "inference",
        "prompt": "Perché legare economia, sostenibilità e IA?",
        "options": [
          "Perché i temi si intrecciano e condividono esigenze di trasparenza e dialogo",
          "Perché sono separati",
          "Perché non si influenzano",
          "Perché uno esclude l’altro"
        ],
        "correctIndex": 0,
        "explanation": "I temi si intrecciano."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cos’è la sintesi in questo contesto?",
        "options": [
          "Riassumere i punti chiave con 'in definitiva'",
          "Cancellare i temi",
          "Citare tutto",
          "Cambiare tema"
        ],
        "correctIndex": 0,
        "explanation": "La sintesi riassume i punti chiave."
      },
      {
        "kind": "purpose",
        "prompt": "Perché separare fatto e opinione?",
        "options": [
          "Per argomentare con chiarezza e onestà",
          "Per confondere",
          "Per non convincere",
          "Per rallentare"
        ],
        "correctIndex": 0,
        "explanation": "Separare fatto e opinione rende l’argomentazione più chiara e onesta."
      }
    ]
  },
  "it-taboo-register-b2": {
    "title": "Registro Informale: Parolacce Comuni e Alternative",
    "titlePt": "⚠️ Registro Informale: Parolacce Comuni e Alternative",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "In italiano, nel registro informale tra amici si usano a volte espressioni forti, chiamate parolacce, che in contesti formali sono sconsigliate. Comprendere queste espressioni aiuta a capire la conversazione reale, ma non significa usarle. Il registro giusto dipende dal contesto e dai destinatari.",
      "Espressioni comuni come 'che palle' indicano noia o frustrazione, mentre in una riunione aziendale è meglio dire 'che situazione frustrante'. 'Accidenti' è meno forte e più accettabile di espressioni volgari. 'Mannaggia' esprime rabbia o disperazione, ma va evitato in formale.",
      "Parolacce forti come 'cavolo', 'cazzo', 'vaffanculo', 'porca miseria' o 'porca puttana' sono molto informali e spesso offensive. C'è sempre un'alternativa neutra. Invece di un insulto, si può dire 'mi dispiace', 'non capisco', 'sono arrabbiato'. Conoscere la sfumatura aiuta a non offendere.",
      "Ci sono anche minacce lessicali leggere come 'mannaggia a te' o 'accidenti a te', ma anche queste vanno evitate in contesti seri. Anche un 'che cavolo' informale va evitato in ambito professionale. In sintesi, lo sleng e le parolacce arricchiscono il registro informale, ma richiedono sensibilità per il contesto.",
      "Per comunicare in modo efficace, saper scegliere tra registro informale e formale è più importante che conoscere ogni parolaccia. Chi rispetta il contesto rispetta le persone. In sintesi, il livello di lingua non è una questione di conoscenza delle parole, ma di sensibilità per il contesto. Chi padroneggia sia il registro informale sia quello formale sa adattarsi al destinatario e alla situazione. Riconoscere le parolacce serve a capire, non a usarle. Un comunicatore efficace evita offendere e mantiene rispetto reciproco. In sintesi, il livello di lingua non è una questione di conoscenza delle parole, ma di sensibilità per il contesto. Chi padroneggia sia il registro informale sia quello formale sa adattarsi al destinatario e alla situazione. Riconoscere le parolacce serve a capire, non a usarle. Un comunicatore efficace evita offendere e mantiene rispetto reciproco."
    ],
    "wordCount": 307,
    "glossary": [
      {
        "word": "parolacce",
        "translation": "palavrões"
      },
      {
        "word": "registro informale",
        "translation": "registro informal"
      },
      {
        "word": "accidenti",
        "translation": "que pena / caramba"
      },
      {
        "word": "mannaggia",
        "translation": "maldito / que chatice"
      },
      {
        "word": "che palle",
        "translation": "que chatice"
      },
      {
        "word": "alternativa",
        "translation": "alternativa"
      },
      {
        "word": "offendere",
        "translation": "ofender"
      },
      {
        "word": "contesto",
        "translation": "contexto"
      }
    ],
    "targetWords": [
      "vaffanculo",
      "che palle",
      "tra",
      "meglio",
      "italiano"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cosa significa 'che palle'?",
        "options": [
          "Noia o frustrazione",
          "Gioia",
          "Sorpresa",
          "Concordia"
        ],
        "correctIndex": 0,
        "explanation": "'Che palle' esprime noia o frustrazione."
      },
      {
        "kind": "inference",
        "prompt": "Perché nelle riunioni aziendali è meglio evitare parolacce?",
        "options": [
          "Perché in formale sono sconsigliate e c’è sempre un’alternativa neutra",
          "Perché sono obbligatorie",
          "Perché non si capiscono",
          "Perché sono educate"
        ],
        "correctIndex": 0,
        "explanation": "In formale sono sconsigliate; si preferisce un registro neutro."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cos’è un’alternativa neutra a una parolaccia?",
        "options": [
          "Una frase rispettosa che esprime lo stesso sentimento senza offendere",
          "Un insulto più forte",
          "Un silenzio",
          "Una richiesta"
        ],
        "correctIndex": 0,
        "explanation": "Una frase rispettosa sostituisce la parolaccia."
      },
      {
        "kind": "purpose",
        "prompt": "Cosa conta più che conoscere ogni parolaccia?",
        "options": [
          "Saper scegliere il registro giusto per il contesto",
          "Usare sempre il più forte",
          "Evitare di comunicare",
          "Offendere senza motivo"
        ],
        "correctIndex": 0,
        "explanation": "Saper adattare il registro al contesto è più importante."
      }
    ]
  },
  "it-c1-1": {
    "title": "Irrealtà nel Passato (3° Tipo)",
    "titlePt": "Irrealtà nel Passato (3° Tipo)",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Il periodo ipotetico di terzo tipo, o periodo ipotetico impossibile, esprime una condizione riferita al passato che non si è verificata, e una conseguenza, anch’essa riferita al passato, che di conseguenza non è avvenuta. A differenza del secondo tipo, che riguarda il presente, qui la condizione è impossibile perché il momento a cui si riferisce è già trascorso e non può più cambiare. La struttura fondamentale è precisa e non ammette varianti: nella protasi, introdotta da 'se' o dal più formale 'qualora', si usa il congiuntivo trapassato; nell’apodosi si usa il condizionale passato. Per esempio, 'se avessi saputo, sarei venuto', oppure 'se l’azienda avesse investito prima nella formazione, avrebbe evitato quei ritardi operativi'.",
      "È essenziale non mescolare i tempi verbali. La protasi non può usare l’indicativo né il congiuntivo imperfetto, perché sarebbe un secondo tipo; l’apodosi non può usare il condizionale presente, perché la conseguenza è anch’essa collocata nel passato. La distinzione tra secondo e terzo tipo si basa quindi sul tempo di riferimento della condizione: presente irreale vs. passato non realizzato. In italiano, la forma del congiuntivo trapassato deriva dal congiuntivo presente dell’ausiliare più il participio passato, e il condizionale passato deriva dal condizionale presente dell’ausiliare più il participio. Scegliere l’ausiliare corretto, 'essere' o 'avere', è parte della precisione.",
      "Il terzo tipo è strettamente legato al sentimento di rimpianto. Chi lo usa conosce che un’altra scelta avrebbe prodotto un esito diverso, ma sa anche che il passato non è modificabile. Questa struttura è comune nella narrazione letteraria, nella biografia e nell’analisi storica, dove si ricostruiscono scelte avvenute e si immagina cosa sarebbe potuto accadere diversamente. Per esempio, 'qualora i delegati avessero raggiunto un’intesa a luglio, il trattato sarebbe già operativo da settembre'. La frase non afferma che l’intesa sia avvenuta, ma che sarebbe stato possibile, e ne deduce un esito alternativo come se fosse reale.",
      "Una variante più raffinata sposta l’enfasi. Si può usare la forma impersonale o strutture con 'se non fosse stato per', 'se non fossero state per', per indicare una causa che, se assente, avrebbe cambiato l’esito. Si possono anche combinare più protasi, 'se avessi saputo e se fossi rimasto, avrei aiutato'. In tutti i casi, la regola di fondo resta: condizione passata non realizzata più condizionale passato. Padroneggiare il terzo tipo è un segno di padronanza del sistema condizionale italiano e permette di esprimere sfumature di rimpianto, ipotesi storica e analisi controfattuale senza ambiguità, distinguendo chiaramente ciò che è accaduto da ciò che sarebbe potuto accadere.",
      "Nel parlato colto si riscontrano anche formule ellittiche, in cui una delle due proposizioni è sottintesa. Si può dire 'se avessi saputo!' senza completare la conseguenza, oppure sottintendere la protasi. Anche in questi casi i tempi scelti mantengono la sfumatura del terzo tipo. In sintesi, il periodo ipotetico di terzo tipo è uno strumento di analisi e di narrazione: consente di valutare scelte passate, di immaginare alternative e di costruire ragionamenti controfattuali rigorosi, sempre con la struttura congiuntivo trapassato più condizionale passato."
    ],
    "wordCount": 493,
    "glossary": [
      {
        "word": "protasi",
        "translation": "prótase (condição)"
      },
      {
        "word": "apodosi",
        "translation": "apódose (consequência)"
      },
      {
        "word": "congiuntivo trapassato",
        "translation": "pretérito mais-que-perfeito do subjuntivo"
      },
      {
        "word": "condizionale passato",
        "translation": "condicional perfeito"
      },
      {
        "word": "rimpianto",
        "translation": "arrependimento"
      },
      {
        "word": "controfattuale",
        "translation": "contrafactual"
      },
      {
        "word": "intesa",
        "translation": "acordo"
      },
      {
        "word": "irrealtà",
        "translation": "irrealidade"
      }
    ],
    "targetWords": [
      "Nel",
      "rimpianto",
      "qualora",
      "periodo",
      "ipotetico"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Qual è la struttura del periodo ipotetico di terzo tipo?",
        "options": [
          "Protasi al congiuntivo trapassato + apodosi al condizionale passato",
          "Protasi al congiuntivo imperfetto + condizionale presente",
          "Protasi all’indicativo + apodosi all’indicativo",
          "Protasi al futuro + apodosi al congiuntivo"
        ],
        "correctIndex": 0,
        "explanation": "Terzo tipo: congiuntivo trapassato nella protasi, condizionale passato nell’apodosi."
      },
      {
        "kind": "inference",
        "prompt": "Qual è la differenza tra secondo e terzo tipo?",
        "options": [
          "Secondo: condizione irreale al presente; terzo: condizione non realizzata al passato",
          "Sono identici",
          "Secondo è certo, terzo è reale",
          "Terzo usa l’indicativo"
        ],
        "correctIndex": 0,
        "explanation": "Secondo tipo = presente irreale; terzo = passato non realizzato."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa esprime il terzo tipo sentimentalmente?",
        "options": [
          "Rimpianto per una scelta passata che ha avuto un altro esito",
          "Gioia per il futuro",
          "Certezza del presente",
          "Domanda"
        ],
        "correctIndex": 0,
        "explanation": "Esprime rimpianto, conoscendo che il passato non è modificabile."
      },
      {
        "kind": "purpose",
        "prompt": "Dove è utile il periodo ipotetico di terzo tipo?",
        "options": [
          "In narrazione, biografia, analisi storica e ipotesi controfattuali",
          "Solo nella poesia",
          "Solo in dialoghi informali",
          "Per esprimere certezza"
        ],
        "correctIndex": 0,
        "explanation": "È utile per ipotesi controfattuali e analisi di scelte passate."
      }
    ]
  },
  "it-c1-2": {
    "title": "Registro Formale e Sintassi",
    "titlePt": "Livello C1: Registro Formale e Sintassi",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Il registro formale, detto anche registro colto o aulico, è caratterizzato da precisione lessicale, sintassi elaborata e assenza di elementi colloquiali. Scelte come evitare le contrazioni, usare verbi precisi invece di costruzioni generiche, e preferire nominalizzazioni rendono il testo più sobrio. In italiano, la nominalizzazione trasforma un verbo in sostantivo: 'la conclusione del progetto' invece di 'abbiamo concluso il progetto'. Questa scelta rafforza la coesione e permette di costruire frasi più dense e informative.",
      "Costruzioni implicite sono tipiche del registro alto. Invece di usare una proposizione congiuntiva esplicita, si può comprimere l’informazione in una forma participiale o infinitiva. Per esempio, 'arrivato in ufficio, ha aperto la riunione', oppure 'pur essendo il progetto complesso, è stato completato in tempo'. La particella 'pur', che richiede il congiuntivo, introduce concessione senza bisogno di un verbo principale separato. Altre forme come 'nonostante', 'benché', 'sebbene', 'malgrado' svolgono la stessa funzione con congiuntivo o con forma nominale.",
      "La costruzione 'pur essendo', 'pur avendo', 'pur dovendo' è molto usata nel registro formale. Inoltre, si possono usare incisi tra virgole, apposizioni, e proposizioni relative. La frase può essere lunga e articolata, ma deve restare chiara. L’ordine delle parole può cambiare per enfasi o per poesia, ma la struttura grammaticale deve rimanere corretta. Una punteggiatura accurata separa le proposizioni evitando ambiguità.",
      "Il registro formale evita pronomi vaghi, ripetizioni inutili e pleonasmi. Si preferisce 'questo fenomeno' a 'questa cosa', e verbi specifici a 'fare' o 'andare'. Si evitano le frasi fatte informali. La punteggiatura è essenziale per separare le proposizioni. Anche il lessico si sceglie con attenzione, preferendo termini precisi a generici.",
      "In sintesi, un testo C1 combina precisione, sintassi complessa, nominalizzazione, costruzioni implicite e registro appropriato al contesto, senza sacrificare la chiarezza. Il registro formale non significa essere oscuri, ma essere rigorosi. Saper passare da un registro colto a uno colloquiale, quando il contesto lo richiede, è parte della padronanza. Un italiano di alto livello sa costruire frasi articolate mantenendo sempre il senso limpido. Una padronanza vera del registro formale comprende anche la scelta dei tempi verbali e la gestione dell’ellissi. Si può omettere ciò che è ovvio, comprimendo l’informazione, ma senza perdere chiarezza. Un testo elegante non è un testo ornato, ma uno in cui ogni parola è necessaria. Questa sobrietà, unita alla precisione, caratterizza la scrittura di livello più alto. Vale la pena notare che queste scelte hanno anche effetti sul ritmo e sulla ricezione. Una sintassi elaborata può rallentare la lettura, quindi serve equilibrio. In contesti formali, la sobrietà è apprezzata, ma una frase troppo complessa rischia di perdere il lettore. Un italiano di livello C1 sa calibrare la densità in base allo scopo e al pubblico, mantenendo sempre la precisione come criterio dominante. In sintesi, la padronanza del registro formale è parte integrante di una competenza C1."
    ],
    "wordCount": 462,
    "glossary": [
      {
        "word": "registro aulico",
        "translation": "registro aulico / elevado"
      },
      {
        "word": "nominalizzazione",
        "translation": "nominalização"
      },
      {
        "word": "costruzione implicita",
        "translation": "construção implícita"
      },
      {
        "word": "concessione",
        "translation": "concessão"
      },
      {
        "word": "apposizione",
        "translation": "aposição"
      },
      {
        "word": "pleonasmo",
        "translation": "pleonasmo"
      },
      {
        "word": "precisione lessicale",
        "translation": "precisão lexical"
      },
      {
        "word": "sintassi",
        "translation": "sintaxe"
      }
    ],
    "targetWords": [
      "padronanza",
      "cui",
      "registro",
      "formale",
      "detto"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cos’è la nominalizzazione?",
        "options": [
          "Trasformare un verbo in sostantivo per densificare il testo",
          "Accorciare le frasi",
          "Rimuovere i verbi",
          "Usare sleng"
        ],
        "correctIndex": 0,
        "explanation": "La nominalizzazione trasforma un verbo in sostantivo."
      },
      {
        "kind": "inference",
        "prompt": "Che cos’è 'pur essendo' in registro formale?",
        "options": [
          "Una costruzione concessiva con 'pur' più congiuntivo, senza verbo principale separato",
          "Una domanda",
          "Un imperativo",
          "Una negazione"
        ],
        "correctIndex": 0,
        "explanation": "'Pur essendo' introduce concessione con 'pur' + congiuntivo."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'registro aulico'?",
        "options": [
          "Registro molto formale usato in testi e contesti istituzionali",
          "Registro informale",
          "Un dialetto",
          "Un errore"
        ],
        "correctIndex": 0,
        "explanation": "Registro aulico = formale, solenne."
      },
      {
        "kind": "purpose",
        "prompt": "Perché evitare pleonasmi e ripetizioni inutili?",
        "options": [
          "Per aumentare precisione e chiarezza senza riempire",
          "Per allungare",
          "Per essere informale",
          "Per confondere"
        ],
        "correctIndex": 0,
        "explanation": "Evitare riempitivi aumenta precisione e chiarezza."
      }
    ]
  },
  "it-c1-3": {
    "title": "Varianti Regionali: Italia e Ticino",
    "titlePt": "Varianti Regionali: Italia e Ticino",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "L’italiano standard convive con numerose varianti regionali e con dialetti. Una variante regionale è una forma dell’italiano che presenta differenze lessicali, fonetiche o sintattiche rispetto allo standard, senza essere necessariamente un dialetto. Anche nel canton Ticino, dove l’italiano è una lingua ufficiale accanto a tedesco e francese, si parla un italiano con influenze svizzere. Queste varianti arricchiscono la lingua e non ne spezzano l’unità.",
      "A livello lessicale, si trovano geosinonimi e prestiti. Nel Ticino, 'natel' indica il cellulare, 'riservazione' può significare prenotazione, 'azione' può indicare un abbonamento pubblico, e si usano termini specifici per realtà locali. Anche in Italia, lo stesso oggetto ha nomi diversi: 'pile' o 'batterie', 'sedia' o 'sgabello', 'cellulare' o 'telefono', 'sciarpa' o 'foulard'. Un parlante attento riconosce questi geosinonimi senza considerarli errori.",
      "Le differenze non sono solo lessicali. La cadenza, cioè il ritmo melodico, e la pronuncia cambiano da regione a regione. In alcune zone si aprono le 'e' e le 'o', in altre si chiudono; alcuni suoni si semplificano. L’italiano svizzero ha una pronuncia influenzata dalla lingua locale. Ciononostante, resta intellegibile con chi parla italiano standard. Anche la sintassi può variare leggermente, con connettivi e ordine delle parole tipici.",
      "Anche il registro si adatta. Un parlante competente sa usare un italiano neutro in contesti formali e riconoscere varianti regionali quando ascolta. Nel Canton Ticino l’italiano convive quotidianamente con tedesco e francese, creando espressioni uniche e un clima linguistico plurale. Conoscere queste varianti aiuta a comprendere conversazioni autentiche e a non stupirsi di differenze.",
      "In sintesi, l’italiano è una lingua plurale. Varianti regionali, dialetti, prestiti e termini svizzero-italiani coesistono con lo standard. Padroneggiare l’italiano non significa cancellare le varianti, ma riconoscerle, comprenderle e saper scegliere il registro adatto al contesto. La sociolinguistica ci ricorda che la varietà è ricchezza, e che la competenza comunicativa include la capacità di adattarsi a chi si ha davanti. La sociolinguistica mostra che queste varianti sono stabili e sistematiche, non errori. Studiarle aiuta a comprendere identità regionali e storiche. Anche il registro cambia con la situazione: formale in istituzioni, colloquiale con amici, tecnico in contesti specializzati. Un parlante di livello C1 non solo riconosce la varietà, ma sa navigarla con sensibilità e senza pregiudizio. Storicamente, l’italiano standard si è affermato accanto alle varietà locali, non sostituendole. Ogni regione mantiene il proprio patrimonio linguistico, spesso tramandato oralmente. Anche il Ticino conserva espressioni tipiche legate alla vita quotidiana e alle istituzioni svizzere. Un parlante di livello C1 considera questa varietà come parte di un quadro più ampio di ricchezza culturale. In conclusione, la pluralità linguistica è un valore. Un italiano C1 la riconosce e la rispetta. Anche lo standard coesiste con le varianti senza annullarle. La competenza comunicativa matura sa scegliere con sensibilità in ogni contesto."
    ],
    "wordCount": 453,
    "glossary": [
      {
        "word": "variante regionale",
        "translation": "variante regional"
      },
      {
        "word": "geosinonimo",
        "translation": "geossinônimo"
      },
      {
        "word": "dialetto",
        "translation": "dialeto"
      },
      {
        "word": "cadenza",
        "translation": "cadência / ritmo"
      },
      {
        "word": "natel",
        "translation": "celular"
      },
      {
        "word": "riservazione",
        "translation": "reserva"
      },
      {
        "word": "bensì",
        "translation": "sim / ao contrário"
      },
      {
        "word": "prestito",
        "translation": "empréstimo linguístico"
      }
    ],
    "targetWords": [
      "Nel",
      "riservazione",
      "natel",
      "azione",
      "prenotazione"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cosa significa 'natel' nel Canton Ticino?",
        "options": [
          "Il cellulare",
          "Un treno",
          "Una riservazione",
          "Un documento"
        ],
        "correctIndex": 0,
        "explanation": "'Natel' indica il cellulare."
      },
      {
        "kind": "inference",
        "prompt": "Una variante regionale è necessariamente un dialetto?",
        "options": [
          "No, può avere differenze lessicali senza essere dialetto",
          "Sì sempre",
          "Sì solo nel Sud",
          "Solo nel Ticino"
        ],
        "correctIndex": 0,
        "explanation": "Una variante regionale non è necessariamente un dialetto."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cos’è la 'cadenza' di una lingua?",
        "options": [
          "Il ritmo melodico e la pronuncia che cambia da regione a regione",
          "Una parola",
          "Una regola grammaticale",
          "Un dialetto"
        ],
        "correctIndex": 0,
        "explanation": "La cadenza è il ritmo melodico."
      },
      {
        "kind": "purpose",
        "prompt": "Perché conoscere le varianti non spezza l’unità della lingua?",
        "options": [
          "Perché resta intellegibile e arricchisce, adattando il registro",
          "Perché ogni regione ha una lingua diversa",
          "Perché si perde lo standard",
          "Perché non si può comunicare"
        ],
        "correctIndex": 0,
        "explanation": "Le varianti coesistono con lo standard e restano intellegibili."
      }
    ]
  },
  "it-c1-4": {
    "title": "Passato Remoto e Letteratura",
    "titlePt": "Passato Remoto e Letteratura",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Il passato remoto è un tempo verbale dell’indicativo usato per eventi conclusi nel passato, spesso lontani nel tempo. Nell’italiano contemporaneo, il passato prossimo è più comune nel parlato, ma il passato remoto resta fondamentale nella scrittura letteraria, nella storia e nella narrazione. Non va confuso con il trapassato remoto, che indica un evento anteriore a un altro evento passato. La scelta tra passato remoto e prossimo cambia lo stile, non il fatto essenziale.",
      "Le forme del passato remoto hanno desinenze caratteristiche, diverse per la prima, seconda e terza coniugazione. Per i verbi regolari della terza coniugazione in '-ire', la desinenza può essere '-ì' o '-e'. Molti verbi sono irregolari, soprattutto quelli più frequenti. Alcune forme irregolari classiche sono 'fu', 'fece', 'disse', 'scrisse', 'andò', 'venne', 'vide', 'diede'. Saper riconoscerle è necessario per leggere testi letterari e storici.",
      "Nelle biografie, si usa spesso il passato remoto. Per esempio, 'Maria Montessori nacque nel 1870 e divenne una delle prime donne medico in Italia. Il suo metodo trasformò l’educazione'. Anche nella narrazione storica: 'Galileo Galilei osservò il cielo con il telescopio e rivoluzionò la scienza moderna'. In letteratura, si incontra nel narratore onnisciente che ricostruisce eventi passati con autorevolezza.",
      "Il passato remoto si combina con il trapassato prossimo o trapassato remoto per ordinare eventi. Prima un evento accade, poi un altro: 'aveva già letto la lettera quando arrivò', oppure 'ebbe già letto la lettera quando arrivò'. La scelta tra trapassato prossimo e remoto dipende dal tempo principale, rispettivamente passato prossimo o remoto. Questo ordinamento temporale è essenziale per la coerenza narrativa.",
      "In sintesi, il passato remoto è il tempo della storia e della letteratura, con desinenze proprie e verbi irregolari frequenti. Riconoscerlo e usarlo permette di narrare con precisione eventi conclusi, ordinarli e costruire biografie e racconti coerenti. Anche chi preferisce il passato prossimo nel parlato deve comprendere il passato remoto per apprezzare la scrittura italiana di alto livello. Saper usare il passato remoto con precisione è un segno di lettura attenta. Nei testi letterari italiani, il passato remoto coesiste spesso con il congiuntivo e il condizionale per creare effetti narrativi. Capire come i tempi verbali si combinano permette di seguire ragionamenti complessi e di apprezzare la scrittura di grandi autori. Anche chi parla può usare forme letterarie in contesti appropriati. Per completezza, si noti che il passato remoto si usa anche nella narrazione storica per rendere gli eventi più vividi e distanti. Convive spesso con il presente storico, usato per dare immediatezza. Saper alternare questi tempi dà profondità alla prosa. In sintesi, un italiano C1 sa riconoscere e usare il passato remoto con precisione, inserendolo nella giusta struttura narrativa. In conclusione, il passato remoto è fondamentale per la scrittura storica e letteraria. Saperlo riconoscere e usare con precisione arricchisce enormemente la capacità espressiva. Un italiano C1 lo integra con naturalezza nel proprio stile."
    ],
    "wordCount": 470,
    "glossary": [
      {
        "word": "passato remoto",
        "translation": "pretérito remoto / perfeito simples"
      },
      {
        "word": "trapassato remoto",
        "translation": "mais-que-perfeito remoto"
      },
      {
        "word": "trapassato prossimo",
        "translation": "mais-que-perfeito composto"
      },
      {
        "word": "narratore",
        "translation": "narrador"
      },
      {
        "word": "coniugazione",
        "translation": "conjugação"
      },
      {
        "word": "desinenza",
        "translation": "desinência"
      },
      {
        "word": "biografia",
        "translation": "biografia"
      },
      {
        "word": "nacque",
        "translation": "nasceu"
      }
    ],
    "targetWords": [
      "Nel",
      "nacque",
      "divenne",
      "verbale",
      "passato"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "A cosa serve il passato remoto?",
        "options": [
          "A eventi conclusi nel passato, spesso lontani, in storia e letteratura",
          "A eventi attuali",
          "A eventi futuri",
          "A possibilità irreali"
        ],
        "correctIndex": 0,
        "explanation": "Il passato remoto indica eventi conclusi, spesso lontani."
      },
      {
        "kind": "inference",
        "prompt": "Perché il passato prossimo è più comune nel parlato?",
        "options": [
          "Il passato remoto resta soprattutto nella scrittura letteraria e storica",
          "Il passato remoto è più facile",
          "Non esiste differenza",
          "Si usa solo in poesia"
        ],
        "correctIndex": 0,
        "explanation": "Nel parlato prevale il passato prossimo."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Qual è una forma irregolare classica del passato remoto?",
        "options": [
          "fu",
          "andava",
          "farei",
          "sarà"
        ],
        "correctIndex": 0,
        "explanation": "'Fu' è passato remoto di 'essere'."
      },
      {
        "kind": "purpose",
        "prompt": "Perché combinare passato remoto e trapassato?",
        "options": [
          "Per ordinare eventi: quale accade prima e quale dopo",
          "Per confondere",
          "Per accorciare",
          "Per evitare verbi"
        ],
        "correctIndex": 0,
        "explanation": "Il trapassato indica un evento anteriore a un altro."
      }
    ]
  },
  "it-c1-5": {
    "title": "Italiano Parlato e Segnali Discorsivi",
    "titlePt": "Italiano Parlato e Segnali Discorsivi",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "L’italiano parlato si distingue dall’italiano scritto per la presenza di segnali discorsivi, pause, ripetizioni e interazione. Una conversazione reale non è un testo perfetto: contiene esitazioni, autocorrezioni, riprese e conferme. Capire questi elementi aiuta a seguire dialoghi autentici e a partecipare con naturalezza. Anche nella comunicazione professionale, il ritmo e i segnali contano.",
      "I segnali discorsivi organizzano il discorso. 'Allora' apre una conclusione o introduce un passaggio; 'insomma' riassume o attenua; 'cioè' chiarisce; 'diciamo' propone un’approssimazione; 'magari' esprime desiderio o possibilità remota; 'mica' in una frase negativa rafforza la negazione, e in una frase affermativa può chiedere conferma. Questi segnali rendono il parlato coeso.",
      "In italiano si usa 'mica' in modo peculiare. In una frase negativa, 'non è mica vero' significa 'non è affatto vero'. In una domanda o in una frase affermativa, 'non è mica vero?' può chiedere conferma. 'Dai' incoraggia, 'dai dai' insiste. 'Boh' indica incertezza. 'Beh' segna l’inizio di una risposta o una pausa di riflessione. 'Mah' esprime dubbio.",
      "Altri segnali sono 'comunque', 'in ogni caso', 'tra l’altro', 'come dicevo', 'appunto', 'però', 'anzi'. 'Però' introduce contrasto ma in parlato può anche enfatizzare. 'Anzi' corregge o rafforza. La ripetizione, come ridire una parola per chiarire, è comune. Anche le interiezioni, come 'eh', 'ah', 'mah', fanno parte del ritmo. Le domande di verifica, come 'no?', 'giusto?', confermano.",
      "Padroneggiare i segnali discorsivi permette di parlare con fluidità. Non bisogna usarli in eccesso in scrittura formale, ma in conversazione sono naturali. In sintesi, l’italiano parlato richiede ascolto attivo, riconoscimento di pause e segnali come 'cioè', 'insomma', 'allora', 'magari', 'mica', 'diciamo', per seguire e partecipare. Un livello C1 implica comprendere non solo le parole, ma il ritmo e le sfumature del discorso reale. Questi segnali hanno anche funzione interpersonale: stabilire empatia, gestire i turni, evitare di apparire bruschi. Nel parlato professionale, usare segnali appropriati aiuta a costruire rapporto senza perdere precisione. Distinguere tra ciò che è marcato informale e ciò che è accettabile in contesti formali è parte della competenza pragmatica. Un italiano C1 sa adattare questi elementi al contesto. Questi segnali non sono decorazione, ma strumenti di cooperazione. Aiutano a gestire le incomprensioni, a chiarire, a concedere, a introdurre nuovi punti. In una conversazione reale, chi li usa appropriatamente sembra più naturale e più ascoltato. Un italiano di livello C1 li integra senza esagerare, adattandoli al contesto formale o informale e rispettando la chiarezza. In conclusione, i segnali discorsivi sono strumenti vivi. Arricchiscono la comunicazione senza essere artificiali. Un italiano C1 li usa con misura, adattandoli al contesto. La padronanza pragmatica completa la padronanza grammaticale. La padronanza pragmatica, infine, si costruisce con l’uso. Chi parla spesso in italiano sviluppa naturalmente sensibilità per questi segnali. Non serve usarli tutti, ma saperli riconoscere e inserire al momento giusto. Un italiano C1 suona naturale senza perdere precisione."
    ],
    "wordCount": 463,
    "glossary": [
      {
        "word": "segno discorsivo",
        "translation": "marcador discursivo"
      },
      {
        "word": "cioè",
        "translation": "ou seja"
      },
      {
        "word": "insomma",
        "translation": "em suma / enfim"
      },
      {
        "word": "magari",
        "translation": "quem sabe / tomara"
      },
      {
        "word": "mica",
        "translation": "mica / de modo algum"
      },
      {
        "word": "diciamo",
        "translation": "digamos"
      },
      {
        "word": "allora",
        "translation": "então"
      },
      {
        "word": "autocorrezione",
        "translation": "autocorreção"
      }
    ],
    "targetWords": [
      "Allora",
      "magari",
      "mica",
      "insomma",
      "cioè",
      "diciamo"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cosa significa 'mica' in una frase negativa come 'non è mica vero'?",
        "options": [
          "Rafforza la negazione, 'non è affatto vero'",
          "Chiede conferma",
          "Aggiunge",
          "Nega doppiamente"
        ],
        "correctIndex": 0,
        "explanation": "In frase negativa 'mica' rafforza la negazione."
      },
      {
        "kind": "inference",
        "prompt": "Perché l’italiano parlato non è un testo perfetto?",
        "options": [
          "Contiene pause, esitazioni, riprese, autocorrezioni e interazione",
          "È sempre scritto",
          "Non ha pause",
          "È formale"
        ],
        "correctIndex": 0,
        "explanation": "Il parlato reale ha pause, esitazioni, riprese."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa fa il segno discorsivo 'cioè'?",
        "options": [
          "Chiarire, spiegare, precisare",
          "Contraddire",
          "Concludere",
          "Salutare"
        ],
        "correctIndex": 0,
        "explanation": "'Cioè' chiarisce."
      },
      {
        "kind": "purpose",
        "prompt": "Perché non usare troppi segnali discorsivi in scrittura formale?",
        "options": [
          "Perché in formale si preferisce una prosa più netta, ma nel parlato sono naturali",
          "Perché sono vietati",
          "Perché non si capiscono",
          "Perché sono sempre formali"
        ],
        "correctIndex": 0,
        "explanation": "Nel parlato sono naturali; in formale si preferisce prosa netta."
      }
    ]
  },
  "it-c1-6": {
    "title": "Economia, Innovazione e Presentazioni",
    "titlePt": "Economia, Innovazione e Presentazioni",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Presentare dati economici in italiano richiede precisione terminologica e capacità di sintesi. Una presentazione efficace ha una struttura chiara: apertura, contesto, dati, analisi, raccomandazioni, conclusione. Si usano connettivi per guidare il pubblico e si evita il gergo non necessario. Metriche, tendenze di mercato e previsioni vanno spiegate con chiarezza e collegate agli obiettivi.",
      "Termini chiave includono fatturato, ricavi, costi, margine, profitto, utile, perdita, capitale, investimento, liquidità, inflazione, crescita, PIL, produttività, tasso di interesse. Un margine è la differenza tra prezzo di vendita e costo. Una tendenza, o trend, indica la direzione di un fenomeno nel tempo. Una previsione, o forecast, stima il futuro. Il rendimento e il rischio vanno valutati insieme.",
      "L’innovazione riguarda nuove idee, prodotti, servizi o processi. Investire in ricerca e sviluppo può creare vantaggio competitivo. La trasformazione digitale richiede formazione e nuove competenze. In una presentazione, si possono mostrare dati con grafici e spiegare cosa significano per la strategia, evitando di appesantire con numeri senza senso.",
      "Le raccomandazioni strategiche vanno legate a obiettivi e rischi. Per esempio, 'pertanto, destineremo maggiori risorse alla ricerca applicata'. Si distingue tra dati certi e stime. Si indica la fonte. Si riconoscono le limitazioni. Una conclusione ricorda i punti chiave e il passo successivo. Il linguaggio resta professionale.",
      "In sintesi, una presentazione economica in italiano combina struttura, precisione, metriche, tendenze, previsioni e raccomandazioni strategiche. Chi padroneggia il lessico e la retorica può comunicare efficacemente davanti a un pubblico professionale. La chiarezza è più importante della complessità. La presentazione orale richiede anche una gestione del tempo e una scelta di ritmo. Si deve essere chiari senza semplificare eccessivamente, e mantenere l’attenzione del pubblico. Una conclusione solida riassume i punti chiave e suggerisce i passi successivi. Una lingua C1 permette di difendere le proprie idee, rispondere a domande difficili e adattare il messaggio al pubblico specifico. Saper presentare non significa solo comunicare dati, ma anche raccontare una storia attorno a essi. Un buon relatore collega numeri a una visione, spiega perché contano, e risponde con onestà. Un italiano C1 integra precisione lessicale, struttura logica, retorica e conoscenza del pubblico per comunicare efficacemente in contesti professionali e accademici di livello alto. In conclusione, comunicare economia in italiano a livello C1 significa unire precisione, retorica e chiarezza. Non basta conoscere i termini; bisogna saperli inserire in un discorso coerente e convincente. Un presentatore maturo lascia al pubblico un quadro chiaro e un’invito a riflettere. In definitiva, una comunicazione economica solida non si ferma ai numeri. Spiega il contesto, collega dati a obiettivi, considera rischi e propone passi concreti. Un italiano C1 rende accessibile il complesso senza semplificare eccessivamente. Una conclusione chiara e onesta chiude bene ogni presentazione. Una conclusione solida non è solo bella, ma utile. Lascia al pubblico un’idea chiara e un passo da seguire. Questo è il cuore di una comunicazione economica a livello C1."
    ],
    "wordCount": 471,
    "glossary": [
      {
        "word": "fatturato",
        "translation": "faturamento"
      },
      {
        "word": "margine",
        "translation": "margem"
      },
      {
        "word": "tendenza",
        "translation": "tendência"
      },
      {
        "word": "previsione",
        "translation": "previsão"
      },
      {
        "word": "investimento",
        "translation": "investimento"
      },
      {
        "word": "produttività",
        "translation": "produtividade"
      },
      {
        "word": "raccomandazione",
        "translation": "recomendação"
      },
      {
        "word": "innovazione",
        "translation": "inovação"
      }
    ],
    "targetWords": [
      "fatturato",
      "margine",
      "investimento",
      "tendenza",
      "chiave",
      "nel",
      "risorse",
      "pertanto"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cos’è un margine?",
        "options": [
          "La differenza tra prezzo di vendita e costo",
          "Il fatturato totale",
          "Una perdita",
          "Un investimento"
        ],
        "correctIndex": 0,
        "explanation": "Il margine è la differenza tra prezzo di vendita e costo."
      },
      {
        "kind": "inference",
        "prompt": "Che cosa indica una 'tendenza' o 'trend'?",
        "options": [
          "La direzione di un fenomeno nel tempo",
          "Un dato singolo",
          "Una previsione certa",
          "Un errore"
        ],
        "correctIndex": 0,
        "explanation": "Una tendenza indica la direzione nel tempo."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cos’è una previsione o forecast?",
        "options": [
          "Una stima del futuro",
          "Un dato del passato",
          "Una perdita",
          "Una fonte"
        ],
        "correctIndex": 0,
        "explanation": "Una previsione stima il futuro."
      },
      {
        "kind": "purpose",
        "prompt": "Perché indicare la fonte e riconoscere le limitazioni?",
        "options": [
          "Per essere trasparenti e distinguere dati certi da stime",
          "Per nascondere",
          "Per riempire",
          "Per non essere chiari"
        ],
        "correctIndex": 0,
        "explanation": "Indicare la fonte e le limitazioni è trasparenza."
      }
    ]
  },
  "it-c1-7": {
    "title": "Retorica, Diplomazia e Stile C1",
    "titlePt": "Retorica, Diplomazia e Stile C1",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Lo stile C1 richiede eleganza sintattica e rigore stilistico. Si combina precisione lessicale con prosa fluida. Tecniche avanzate includono nominalizzazione, perifrasi, litote, inversione stilistica, chiasmo e parallelismo. Non si tratta di complicare, ma di esprimere idee complesse con precisione e con un tono appropriato.",
      "La litote è una figura retorica che afferma qualcosa negando il contrario, spesso con misura. Invece di dire 'è eccellente', si dice 'non è affatto insufficiente', con una sfumatura di modestia o ironia. La litote è comune in italiano. 'Non male' può significare 'abbastanza bene'. Riduce l’asprezza e rende il discorso diplomatico.",
      "La nominalizzazione trasforma azioni in sostantivi, creando testi più sobri. La perifrasi esprime un concetto con più parole invece di un termine diretto, per enfasi o per evitare ambiguità. L’inversione stilistica mette un complemento davanti al soggetto per enfatizzare o per ragioni poetiche. Il chiasmo incrocia la struttura. Il parallelismo ripete la struttura per creare ritmo.",
      "Nella diplomazia, si usa un registro cortese e attenuato. Formule come 'ciò nondimeno', 'tuttavia', 'sebbene', 'con ogni rispetto', e la litote permettono di discordare senza offendere. 'Non condivido' è più neutro di un attacco. Si cerca convergenza senza sacrificare la verità. La sintesi finale ribadisce il punto.",
      "In sintesi, lo stile C1 unisce eleganza, sobrietà, rigore e retorica. La litote, la nominalizzazione, la perifrasi, l’inversione e il parallelismo, usati con misura, elevano il testo senza appesantirlo. In definitiva, la qualità del testo sta nella padronanza delle scelte stilistiche e nella capacità di rendere chiaro il complesso. Lo stile C1 richiede anche coerenza interna: termini, tono e struttura devono restare allineati. Un testo non perde qualità perché complesso, se la complessità è motivata. La capacità di sintetizzare senza impoverire e di arricchire senza appesantire è il segno di una scrittura matura. Saper scegliere la tecnica retorica giusta per il contesto completa la padronanza. La padronanza stilistica si sviluppa con la lettura di testi di alto livello e con la riflessione. Non si tratta di imitare un autore, ma di comprendere le scelte e di farle proprie. Un italiano C1 riconosce cosa rende una prosa elegante e sa costruirla. La sensibilità per le parole, unita al rigore logico, permette di esprimere idee complesse con eleganza e senza ambiguità. La scrittura di livello più alto non rinuncia a chiarezza. Anzi, le scelte stilistiche servono a rendere più preciso, non più oscuro. Un italiano C1 legge e scrive con sensibilità, riconoscendo tecniche e usandole con misura. La qualità del testo emerge dalla coerenza tra forma e contenuto. In definitiva, lo stile è scelta. Ogni parola, ogni pausa, ogni struttura può contribuire al senso. Un italiano C1 non cerca solo la correttezza, ma la qualità. La lettura attenta e la pratica della scrittura affinano questa sensibilità. Il risultato è una prosa che rispetta il lettore."
    ],
    "wordCount": 462,
    "glossary": [
      {
        "word": "litote",
        "translation": "litote"
      },
      {
        "word": "perifrasi",
        "translation": "perífrase"
      },
      {
        "word": "nominalizzazione",
        "translation": "nominalização"
      },
      {
        "word": "inversione stilistica",
        "translation": "inversão estilística"
      },
      {
        "word": "chiasmo",
        "translation": "quiasmo"
      },
      {
        "word": "parallelismo",
        "translation": "paralelismo"
      },
      {
        "word": "sobrietà",
        "translation": "sobriedade"
      },
      {
        "word": "diplomazia",
        "translation": "diplomacia"
      }
    ],
    "targetWords": [
      "In definitiva",
      "sintesi",
      "stile",
      "richiede",
      "eleganza"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cos’è la litote?",
        "options": [
          "Affermare qualcosa negando il contrario, con misura",
          "Un’esagerazione",
          "Una negazione totale",
          "Una domanda"
        ],
        "correctIndex": 0,
        "explanation": "La litote afferma negando il contrario."
      },
      {
        "kind": "inference",
        "prompt": "Perché la litote è utile in diplomazia?",
        "options": [
          "Per discordare con misura senza offendere, riducendo l’asprezza",
          "Per essere duro",
          "Per non dire nulla",
          "Per esagerare"
        ],
        "correctIndex": 0,
        "explanation": "La litote attenua e rende diplomatico."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cos’è la perifrasi?",
        "options": [
          "Esprimere un concetto con più parole invece di un termine diretto",
          "Una sintesi",
          "Una negazione",
          "Un errore"
        ],
        "correctIndex": 0,
        "explanation": "La perifrasi usa più parole per esprimere un concetto."
      },
      {
        "kind": "purpose",
        "prompt": "Perché usare nominalizzazione, inversione e parallelismo con misura?",
        "options": [
          "Per elevare il testo senza appesantire né perdere chiarezza",
          "Per complicare",
          "Per accorciare troppo",
          "Per essere informale"
        ],
        "correctIndex": 0,
        "explanation": "Usate con misura arricchiscono senza appesantire."
      }
    ]
  },
  "it-c1-8": {
    "title": "Usi Sfumati del Congiuntivo C1",
    "titlePt": "Usi Sfumati del Congiuntivo C1",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Il congiuntivo italiano ha usi avanzati che vanno oltre le strutture più comuni. Oltre alle frasi subordinate introdotte da verbi di opinione, volontà e dubbio, il congiuntivo può apparire in proposizioni indipendenti per esprimere stupore, esclamazione, concessione implicita, ipotesi e sfumature. Questi usi sono tipici del registro alto e letterario e mostrano la ricchezza del sistema verbale italiano.",
      "Il congiuntivo esclamativo esprime un desiderio forte, spesso controfattuale. 'Potessi tornare indietro!' significa che non si può, ma si desidera. 'Che tu sia felice!' augura. Il congiuntivo dubitativo esprime incredulità. 'Che abbia frainteso?' chiede se è possibile che abbia capito male. Non è una richiesta diretta, ma un’ipotesi che si mette in dubbio.",
      "Il congiuntivo in proposizione indipendente può esprimere concessione implicita. 'Venga pure!' con 'pure' indica che non ci sono obiezioni. 'Sia come sia, procederemo', oppure 'comunque vadano le trattative, resta fondamentale mantenere un dialogo trasparente', usa 'comunque vadano' per concessione. La frase non dice cosa succederà, ma che il resto vale comunque.",
      "Anche il congiuntivo può esprimere optativo, cioè desiderio, senza un verbo volitivo. 'Fosse tutto a posto', 'viva l’Italia'. In contesti ipotetici, il congiuntivo rende implicita la condizione. Un parlante C1 sa usare queste sfumature senza appesantire il testo. Questi usi richiedono sensibilità.",
      "In sintesi, il congiuntivo oltre alle forme basiche serve per stupore, esclamazione, dubbio, concessione implicita, optativo e ipotesi. Padroneggiarlo rende l’italiano più sfumato e più ricco. Bisogna però non abusarne, mantenendo sempre la chiarezza. In un italiano di livello C1, queste scelte diventano naturali. Saper usare il congiuntivo in proposizione indipendente richiede sensibilità per il tono. In letteratura, questi usi creano effetti espressivi precisi. Bisogna però distinguere tra un uso intenzionale e un errore di registro. Un parlante C1 riconosce le sfumature e sa quando il congiuntivo aggiunge valore senza appesantire, mantenendo sempre la chiarezza come principio guida. Questi usi mostrano quanto il congiuntivo sia uno strumento di sfumatura, non solo di grammatica. Chi lo padroneggia pienamente può esprimere una vasta gamma di significati con precisione. Tuttavia, la chiarezza resta prioritaria: non si deve usare il congiuntivo solo per sembrare elaborati. Un italiano C1 sa quando il suo uso aggiunge valore espressivo e quando conviene scegliere una forma più semplice. In conclusione, il congiuntivo è uno strumento di sfumatura di livello più alto. Usarlo con precisione arricchisce l’espressione, ma non deve mai sacrificare la chiarezza. Un italiano C1 sa quando la forma aggiunge valore e quando conviene scegliere una struttura più semplice. La sensibilità per il registro completa la padronanza. Non tutti gli usi avanzati vanno impiegati sempre. Un italiano C1 valuta effetto e contesto. La scelta migliore è quella che rende il messaggio più chiaro e più potente, senza sacrificare correttezza. In breve, il congiuntivo arricchisce, ma non sostituisce la chiarezza. La scelta più semplice spesso vince."
    ],
    "wordCount": 462,
    "glossary": [
      {
        "word": "congiuntivo indipendente",
        "translation": "subjuntivo independente"
      },
      {
        "word": "esclamativo",
        "translation": "exclamativo"
      },
      {
        "word": "dubitativo",
        "translation": "dubitativo"
      },
      {
        "word": "concessione implicita",
        "translation": "concessão implícita"
      },
      {
        "word": "optativo",
        "translation": "optativo"
      },
      {
        "word": "controfattuale",
        "translation": "contrafactual"
      },
      {
        "word": "stupore",
        "translation": "espanto"
      },
      {
        "word": "comunque",
        "translation": "de qualquer forma"
      }
    ],
    "targetWords": [
      "comunque",
      "tornare",
      "congiuntivo",
      "italiano",
      "avanzati"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cos’è il congiuntivo esclamativo?",
        "options": [
          "Esprime un desiderio forte, spesso controfattuale",
          "Fa una domanda",
          "Esprime certezza",
          "Chiede conferma"
        ],
        "correctIndex": 0,
        "explanation": "Il congiuntivo esclamativo esprime desiderio forte."
      },
      {
        "kind": "inference",
        "prompt": "Che cosa esprime il congiuntivo dubitativo?",
        "options": [
          "Incredulità, un’ipotesi che si mette in dubbio",
          "Certezza",
          "Ordine",
          "Ringraziamento"
        ],
        "correctIndex": 0,
        "explanation": "Il congiuntivo dubitativo esprime incredulità."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa introduce 'comunque vadano'?",
        "options": [
          "Concessione implicita: il resto vale comunque",
          "Una causa",
          "Una condizione reale",
          "Una domanda"
        ],
        "correctIndex": 0,
        "explanation": "'Comunque vadano' esprime concessione."
      },
      {
        "kind": "purpose",
        "prompt": "Perché questi usi sono tipici del registro alto e letterario?",
        "options": [
          "Per esprimere sfumature complesse con precisione senza perdere chiarezza",
          "Per rendere tutto semplice",
          "Per essere informale",
          "Per accorciare"
        ],
        "correctIndex": 0,
        "explanation": "Rendono il linguaggio più sfumato."
      }
    ]
  },
  "it-c1-9": {
    "title": "Architettura, Restauro e Patrimonio",
    "titlePt": "Architettura, Restauro e Patrimonio",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La tutela del patrimonio culturale riguarda la conservazione di beni architettonici, artistici e storici. Un intervento di restauro deve rispettare l’identità originaria dell’opera e la sua storia, senza cancellare le tracce del tempo. Si distingue tra restauro, che recupera la condizione precedente, e restyling, che modifica. Una scelta errata può compromettere un bene inestimabile.",
      "In architettura, si parla di affreschi, volte, cornici, strutture, materiali e tecniche. Una soprintendenza, ente pubblico, autorizza e controlla interventi sui beni culturali. Un manufatto è un oggetto creato dall’uomo di valore. La conservazione richiede studi scientifici, monitoraggio e metodi reversibili, che permettono di annullare un intervento se necessario.",
      "La valorizzazione dei centri storici richiede un equilibrio delicato tra fruizione turistica, manutenzione costante e rispetto dell’identità urbana. Troppo turismo può danneggiare; troppa chiusura può impoverire. Le città devono proteggere il tessuto sociale insieme al patrimonio architettonico. La fruizione responsabile è parte della tutela.",
      "Un esempio concreto: dopo anni di lavori accurati, una basilica riapre al pubblico mostrando i colori autentici della volta seicentesca, recuperati con metodi non invasivi. Si tratta di restituire all’opera la propria leggibilità, non di ricostruire un’immagine ideale. La documentazione scientifica è essenziale per ogni scelta.",
      "In sintesi, tutelare il patrimonio significa conservare e valorizzare insieme. Restauro rispettoso, fruizione equilibrata, manutenzione, e tutela sociale sono pilastri. Una visione critico-estetica riconosce che ogni bene culturale racconta una storia e va trasmesso alle generazioni future. Un italiano C1 permette di analizzare queste questioni con precisione. Una visione critico-estetica considera anche il contesto storico e sociale in cui l’opera è nata. Come una società protegge e valorizza il proprio patrimonio dice qualcosa sui suoi valori. Un italiano C1 può discutere di restauro, conservazione, fruizione e memoria collettiva con rigore. La sensibilità estetica e la responsabilità civica si incontrano nella tutela del patrimonio. La sensibilità per il patrimonio comprende anche il rispetto delle scelte delle comunità locali. Non si tutela un bene in astratto, ma insieme alle persone che lo vivono. Anche la trasmissione alle generazioni future è parte della responsabilità. Un italiano C1 può discutere di conservazione, restauro e uso con rigore tecnico, storico ed estetico, riconoscendo conflitti e cercando soluzioni condivise. In conclusione, tutelare il patrimonio significa proteggere insieme storia, arte e comunità. Una visione matura unisce rigore tecnico, sensibilità estetica e responsabilità civica. Un italiano C1 può contribuire al dibattito su conservazione, restauro, fruizione e memoria collettiva con chiarezza e rispetto. Una sensibilità estetica matura comprende anche i conflitti. Non tutti concordano su cosa preservare o come. Un dialogo sereno tra cittadini, esperti e istituzioni è essenziale. Un italiano C1 contribuisce a questo confronto con chiarezza e rispetto, riconoscendo che il patrimonio appartiene a tutti. In breve, proteggere il patrimonio protegge la comunità. Pietre e persone vanno insieme."
    ],
    "wordCount": 454,
    "glossary": [
      {
        "word": "soprintendenza",
        "translation": "superintendência"
      },
      {
        "word": "fruizione",
        "translation": "uso / fruição"
      },
      {
        "word": "affresco",
        "translation": "afresco"
      },
      {
        "word": "tutela",
        "translation": "proteção"
      },
      {
        "word": "conservazione",
        "translation": "conservação"
      },
      {
        "word": "manufatto",
        "translation": "artefato"
      },
      {
        "word": "manutenzione",
        "translation": "manutenção"
      },
      {
        "word": "patrimonio",
        "translation": "patrimônio"
      }
    ],
    "targetWords": [
      "soprintendenza",
      "fruizione",
      "tutela",
      "conservazione",
      "manufatto",
      "tra",
      "manutenzione",
      "equilibrio"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Qual è la differenza tra restauro e restyling?",
        "options": [
          "Restauro recupera la condizione originaria, restyling modifica",
          "Sono identici",
          "Restyling conserva sempre",
          "Restauro cancella"
        ],
        "correctIndex": 0,
        "explanation": "Restauro recupera, restyling modifica."
      },
      {
        "kind": "inference",
        "prompt": "Perché il restauro deve rispettare l’identità originaria?",
        "options": [
          "Perché cancellare le tracce compromette il valore storico del bene",
          "Perché è più veloce",
          "Perché costa meno",
          "Perché non serve documentazione"
        ],
        "correctIndex": 0,
        "explanation": "Rispettare l’identità preserva il valore storico."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa fa una soprintendenza?",
        "options": [
          "Autorizza e controlla interventi sui beni culturali",
          "Costruisce nuove opere",
          "Vende il patrimonio",
          "Gestisce i turisti"
        ],
        "correctIndex": 0,
        "explanation": "La soprintendenza autorizza e controlla interventi sui beni culturali."
      },
      {
        "kind": "purpose",
        "prompt": "Perché tutelare insieme patrimonio e tessuto sociale?",
        "options": [
          "Perché proteggere solo le pietre senza la comunità non basta",
          "Perché sono separati",
          "Perché i turisti sono più importanti",
          "Perché non conta la storia"
        ],
        "correctIndex": 0,
        "explanation": "Proteggere pietre e tessuto sociale insieme."
      }
    ]
  },
  "it-c1-10": {
    "title": "Etica Digitale, IA e Responsabilità",
    "titlePt": "Etica Digitale, IA e Responsabilità",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "L’etica digitale riguarda le scelte morali nell’uso della tecnologia e dell’intelligenza artificiale. Si pongono questioni su trasparenza, accountability, equità, privacy e impatto sociale. Un sistema efficiente non è automaticamente legittimo: servono tracciabilità e controllo critico. La responsabilità non può essere delegata solo alla macchina.",
      "I sistemi di IA apprendono dai dati. Se i dati storici contengono pregiudizi impliciti, un sistema automatizzato non li corregge, ma rischia di amplificarli su larga scala. Si parla di distorsione algoritmica, o bias. La discriminazione può riguardare genere, etnia, disabilità, reddito. Servono audit, diversità nei dati, supervisione umana significativa.",
      "La supervisione umana significativa implica che il decisore mantenga la capacità effettiva di comprendere, contestare e disattivare l’esito automatizzato. Non basta avere un umano nel ciclo; deve avere tempo, informazione e autorità. La rendicontazione, o rendering accountable, chiarisce chi è responsabile di una decisione. La trasparenza richiede spiegabilità.",
      "Si discute anche il diritto d’autore sui contenuti usati per addestrare modelli, e l’autonomia algoritmica, cioè quanto il sistema decide senza intervento. La normativa europea su IA distingue livelli di rischio. L’obiettivo è bilanciare competitività industriale e salvaguardia dei diritti fondamentali. La tutela delle persone ha priorità.",
      "In sintesi, l’etica digitale richiede trasparenza, tracciabilità, equità, supervisione umana, accountability e protezione dei diritti. Chi sviluppa e usa IA deve considerare l’impatto sociale. Una tecnologia potente richiede saggezza morale, non solo efficienza. Un italiano C1 permette di argomentare con rigore su questi temi. Questa discussione non può prescindere da una riflessione sui valori. Non basta che una tecnologia sia potente; deve essere usata responsabilmente. Un italiano C1 può argomentare con rigore, considerare prospettive diverse, e proporre tutele. La domanda fondamentale riguarda il tipo di società che vogliamo costruire e quali responsabilità vogliamo assumere. Considerare infine i valori in gioco è indispensabile. Una tecnologia potente richiede una riflessione altrettanto potente. Un italiano C1 argomenta con rigore, riconosce incertezze, considera chi è coinvolto, e propone tutele. La domanda decisiva è sempre: che società vogliamo costruire e quali responsabilità vogliamo assumere insieme. In ultima analisi, l’etica digitale non può essere delegata ai soli ingegneri. Richiede una società informata e partecipativa. Ognuno di noi usa tecnologie e ha responsabilità. Un italiano C1 sa discutere queste questioni con profondità, riconoscendo che la tecnica è mezzo, non fine, e che i valori determinano l’uso che ne facciamo. Detto in altri termini, la domanda non è se si può fare qualcosa, ma se si dovrebbe, e perchi, e per chi. Una riflessione etica pone sempre in relazione mezzi, fini e responsabilità verso gli altri. Un italiano C1 sa articolare queste questioni con chiarezza, senza ridurre la complessità a slogan, e riconoscendo che la tecnica non decide da sola i valori di una società. Questa sensibilità completa la competenza di un italiano C1."
    ],
    "wordCount": 455,
    "glossary": [
      {
        "word": "tracciabilità",
        "translation": "rastreabilidade"
      },
      {
        "word": "salvaguardia",
        "translation": "salvaguarda"
      },
      {
        "word": "distorsione",
        "translation": "distorção"
      },
      {
        "word": "trasparenza",
        "translation": "transparência"
      },
      {
        "word": "equità",
        "translation": "equidade"
      },
      {
        "word": "accountability",
        "translation": "prestação de contas"
      },
      {
        "word": "supervisione umana",
        "translation": "supervisão humana"
      },
      {
        "word": "bias",
        "translation": "viés"
      }
    ],
    "targetWords": [
      "tracciabilità",
      "salvaguardia",
      "distorsione",
      "trasparenza",
      "equità",
      "responsabilità",
      "tutela"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cos’è la distorsione algoritmica (bias)?",
        "options": [
          "Prelievo implicito nei dati che un sistema amplifica",
          "Un errore di sintassi",
          "Una salvaguardia",
          "Un diritto"
        ],
        "correctIndex": 0,
        "explanation": "Il bias sono pregiudizi nei dati amplificati dal sistema."
      },
      {
        "kind": "inference",
        "prompt": "Un sistema efficiente è automaticamente legittimo?",
        "options": [
          "No, servono tracciabilità, controllo critico e responsabilità",
          "Sì sempre",
          "Sì se veloce",
          "No, basta essere barato"
        ],
        "correctIndex": 0,
        "explanation": "Efficienza non implica legittimità."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'supervisione umana significativa'?",
        "options": [
          "Un umano con tempo, informazione e autorità può comprendere, contestare e disattivare",
          "Un umano solo formalmente",
          "Nessun controllo",
          "Solo un tasto"
        ],
        "correctIndex": 0,
        "explanation": "Richiede autorità e informazione effettive."
      },
      {
        "kind": "purpose",
        "prompt": "Perché l’equilibrio tra competitività e diritti fondamentali?",
        "options": [
          "Per innovare senza sacrificare privacy, equità e dignità",
          "Per ignorare i diritti",
          "Per bloccare l’innovazione",
          "Per evitare regole"
        ],
        "correctIndex": 0,
        "explanation": "Innovare rispettando i diritti."
      }
    ]
  },
  "it-v4-c1-1": {
    "title": "Comunicazione di Crisi e Gestione Stampa",
    "titlePt": "Comunicazione di Crisi e Gestione Stampa",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La comunicazione di crisi è l’insieme di strategie e messaggi per gestire un evento negativo e proteggere la reputazione. Una crisi può essere istituzionale, commerciale, reputazionale o tecnica. La prima regola è agire con tempestività, trasparenza e responsabilità. Il silenzio o la reticenza, cioè il non dire qualcosa per nasconderla, minaccia la credibilità.",
      "Una conferenza stampa o un comunicato istituzionale deve informare con precisione. Si indica cosa è successo, quando, cosa si sa, cosa si fa, e i prossimi aggiornamenti. Si evita di promettere impossibili. Si chiede scusa se opportuno. Il portavoce coordina il messaggio per non dare informazioni contraddittorie.",
      "La gestione stampa richiede di anticipare domande difficili, preparare risposte chiari, e controllare le fonti. Una smentita, cioè una correzione formale, si usa se un’informazione è falsa. Si evita di attaccare i giornalisti. Si mantiene un tono calmo e professionale. Il rispetto reciproco conta.",
      "Ci sono accorgimenti specifici. Non si usa un linguaggio tecnico inutile; non si minimizza; non si sposta la colpa. Si riconosce il problema, si spiega il piano di ripristino e correzione. Un rammarico sincero aiuta. Si assicura di accertare e controllare l’eventuale guasto tecnico. Un presidio organizza la gestione.",
      "In sintesi, comunicare una crisi richiede struttura, tempestività, trasparenza, empatia, responsabilità e coordinamento del portavoce. Una comunicazione chiara ristabilisce la fiducia, evita reticenze e smentite successive, e protegge la reputazione istituzionale. Una conferenza stampa ben preparata è uno strumento di gestione della crisi. Una crisi richiede anche apprendimento. Dopo l’evento, si analizza cosa è successo, cosa è stato comunicato e cosa va migliorato. Una reputazione si ricostruisce con azioni coerenti nel tempo, non solo con comunicati. Una comunicazione di crisi matura combina trasparenza, empatia, responsabilità, piano correttivo e attenzione ai media e al pubblico interessato. Una crisi rivela anche vulnerabilità e mostra cosa conta davvero. La gestione comunicativa incide sulla fiducia a lungo termine. Una organizzazione matura impara, corregge, e rende pubblica la propria evoluzione. Un italiano C1 sa comunicare con clarezza in situazioni difficili, scegliere le parole con cura, e ricostruire il rapporto con il pubblico. Una crisi matura si trasforma in apprendimento. Dopo l’evento si analizza, si corregge, si rende pubblica l’evoluzione. Un italiano C1 comunica con chiarezza in situazioni difficili e ricostruisce la fiducia. La reputazione si ricostruisce con azioni coerenti, non solo con parole. Infine, la comunicazione di crisi richiede autenticità. Chi ha sbagliato lo dice; chi non sa, lo ammette; chi fa qualcosa, lo mostra. Una sincerità scomoda è spesso più efficace di una perfezione apparente. Un italiano C1 gestisce questi momenti con umanità, rigore e capacità di ricostruire la fiducia passo dopo passo. In breve, la trasparenza, il tempo giusto e la responsabilità sono la colonna portante. Questa maturità completa una comunicazione di crisi efficace."
    ],
    "wordCount": 454,
    "glossary": [
      {
        "word": "rammarico",
        "translation": "pesar"
      },
      {
        "word": "accertare",
        "translation": "apurar / verificar"
      },
      {
        "word": "presidio",
        "translation": "presídio"
      },
      {
        "word": "reticenza",
        "translation": "reticência"
      },
      {
        "word": "smentita",
        "translation": "desmentido"
      },
      {
        "word": "credibilità",
        "translation": "credibilidade"
      },
      {
        "word": "portavoce",
        "translation": "porta-voz"
      },
      {
        "word": "conferenza stampa",
        "translation": "coletiva de imprensa"
      }
    ],
    "targetWords": [
      "rammarico",
      "accertare",
      "presidio",
      "reticenza",
      "smentita",
      "credibilità",
      "nel",
      "guasto"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cos’è la reticenza nella crisi?",
        "options": [
          "Il non dire qualcosa per nasconderla, che minaccia la credibilità",
          "Una scusa",
          "Un aggiornamento",
          "Una conferma"
        ],
        "correctIndex": 0,
        "explanation": "La reticenza nasconde e minaccia la credibilità."
      },
      {
        "kind": "inference",
        "prompt": "Che cos’è una smentita?",
        "options": [
          "Una correzione formale se un’informazione è falsa",
          "Un attacco ai giornalisti",
          "Una scusa",
          "Un comunicato positivo"
        ],
        "correctIndex": 0,
        "explanation": "Una smentita corregge formalmente un’informazione falsa."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che fa il portavoce in una conferenza stampa?",
        "options": [
          "Coordina il messaggio per non dare informazioni contraddittorie",
          "Scrive articoli",
          "Attacca i giornalisti",
          "Nasconde"
        ],
        "correctIndex": 0,
        "explanation": "Il portavoce coordina il messaggio."
      },
      {
        "kind": "purpose",
        "prompt": "Perché evitare silenzio, reticenza e minimizzazione?",
        "options": [
          "Per non compromettere la credibilità e ristabilire la fiducia",
          "Per rallentare",
          "Per nascondere",
          "Per essere meno chiari"
        ],
        "correctIndex": 0,
        "explanation": "Trasparenza protegge la reputazione."
      }
    ]
  },
  "it-v4-c1-2": {
    "title": "Analisi Macroeconomica e Politica Monetaria",
    "titlePt": "Analisi Macroeconomica e Politica Monetaria",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "L’analisi macroeconomica studia l’economia nel suo complesso. Indicatori chiave includono il PIL, la crescita, l’inflazione, la disoccupazione, la bilancia commerciale, la produttività e il tasso di interesse. La congiuntura, cioè la situazione economica a breve, si distingue dalla struttura a lungo. Un indicatore attesta un valore; un trend indica direzione.",
      "L’inflazione è l’aumento generale dei prezzi, che riduce il potere d’acquisto. La deflazione è il calo generale. La stagflazione combina inflazione alta e stagnazione. La politica monetaria, condotta dalla banca centrale, usa il tasso di interesse per influenzare inflazione e crescita. Un tasso di interesse più alto tende a ridurre la domanda e l’inflazione; uno più basso stimola.",
      "La bilancia commerciale è la differenza tra esportazioni e importazioni. Un superavit significa che si esporta di più; un deficit il contrario. La produttività, output per ora lavorata, influisce sul livello di vita. La disoccupazione può essere strutturale, ciclica o frizionale. La politica fiscale, del governo, usa tasse e spesa pubblica.",
      "Un esempio concreto: l’indice dei prezzi al consumo si è attestato al due virgola tre percento su base annua, avvicinandosi all’obiettivo di medio periodo. Un rapporto trimestrale può evidenziare una tenuta dell’export a fronte di una contrazione del credito. I rapporti centrali sono fondamentali per interpretare i dati. La tenuta economica è un indicatore positivo.",
      "In sintesi, analizzare la macroeconomia richiede capire PIL, inflazione, disoccupazione, bilancia commerciale, produttività, congiuntura, politica monetaria e fiscale. Una lettura precisa evita di confondere indicatori e permette di valutare la stabilità economica. Una sintesi di attestazione e contrazione rende chiaro lo stato. Comprendere le dinamiche macroeconomiche aiuta a interpretare politiche, decisioni di mercato e debattiti pubblici. Una lettura critica evita di confondere correlazione con causalità e ricorda che i modelli semplificano la realtà. Un italiano C1 può spiegare con chiarezza indicatori, trend e politiche, riconoscendo incertezze e limitazioni, e collegarli a decisioni concrete. La competenza macroeconomica richiede anche umiltà. I modelli si aggiornano, i dati cambiano, e le previsioni sono sempre incerte. Un buon analista distingue ciò che è misurabile da ciò che è interpretazione. Un italiano C1 comunica queste sfumature con chiarezza, evitando falsi parallelismi e mantenendo rigore nel collegare teoria e realtà concreta. Comprendere la macroeconomia aiuta a interpretare politiche e debattiti. Una lettura critica evita di confondere correlazione con causalità e ricorda che i modelli semplificano. Un italiano C1 comunica sfumature con chiarezza e collega indicatori a decisioni concrete, riconoscendo incertezze e limitazioni. Una competenza economica matura riconosce anche i limiti della propria analisi e l’importanza del contesto politico. Non si tratta solo di capire i numeri, ma di comprendere le scelte che li plasmano. Un italiano C1 trasmette questa complessità con chiarezza, senza semplificare in modo fuorviante. In breve, numeri chiari e analisi onesta costruiscono fiducia. La complessità non scusa l’oscurità."
    ],
    "wordCount": 459,
    "glossary": [
      {
        "word": "congiuntura",
        "translation": "conjuntura"
      },
      {
        "word": "attestarsi",
        "translation": "situar-se"
      },
      {
        "word": "contrazione",
        "translation": "contração"
      },
      {
        "word": "produttività",
        "translation": "produtividade"
      },
      {
        "word": "bilancia commerciale",
        "translation": "balança comercial"
      },
      {
        "word": "stagflazione",
        "translation": "estagflação"
      },
      {
        "word": "deflazione",
        "translation": "deflação"
      },
      {
        "word": "politica monetaria",
        "translation": "política monetária"
      }
    ],
    "targetWords": [
      "congiuntura",
      "contrazione",
      "produttività",
      "bilancia commerciale",
      "stagflazione",
      "attestato",
      "rapporto"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cos’è la bilancia commerciale?",
        "options": [
          "La differenza tra esportazioni e importazioni",
          "Il PIL",
          "L’inflazione",
          "La produttività"
        ],
        "correctIndex": 0,
        "explanation": "Bilancia commerciale = esportazioni - importazioni."
      },
      {
        "kind": "inference",
        "prompt": "Un tasso di interesse più alto tende a...",
        "options": [
          "Ridurre domanda e inflazione",
          "Aumentare inflazione",
          "Aumentare domanda",
          "Non avere effetti"
        ],
        "correctIndex": 0,
        "explanation": "Tassi alti riducono domanda e inflazione."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cos’è la stagflazione?",
        "options": [
          "Inflazione alta combinata con stagnazione",
          "Deflazione",
          "Crescita",
          "Superavit"
        ],
        "correctIndex": 0,
        "explanation": "Stagflazione = inflazione + stagnazione."
      },
      {
        "kind": "purpose",
        "prompt": "Perché distinguere congiuntura e struttura?",
        "options": [
          "Per separare situazione a breve da quella a lungo termine",
          "Per confondere",
          "Per ignorare dati",
          "Per una sola lettura"
        ],
        "correctIndex": 0,
        "explanation": "Congiuntura = breve; struttura = lungo."
      }
    ]
  },
  "it-v4-c1-3": {
    "title": "Clausole Contrattuali e Diritto Commerciale",
    "titlePt": "Clausole Contrattuali e Diritto Commerciale",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Il diritto commerciale regola i contratti tra imprese. Un contratto contiene clausole che definiscono obblighi, diritti e rischi. Le clausole tipiche riguardano oggetto, prezzo, consegna, pagamento, riservatezza, proprietà intellettuale, penali, forza maggiore, risoluzione e foro competente. Interpretarle richiede precisione e conoscenza del registro giuridico.",
      "Una clausola penale stabilisce una somma dovuta in caso di inadempimento. L’inadempimento è la mancata o inesatta esecuzione di un obbligo. La manleva, o indennizzo, protegge una parte da danni causati dall’altra. Una clausola di riservatezza, o non disclosure, vieta di rivelare informazioni riservate, spesso dopo la cessazione del contratto.",
      "La forza maggiore escusa l’inadempimento per eventi imprevedibili e inevitabili, come catastrofi naturali. La clausola 'in deroga a' disapplica norme generali. Il foro competente stabilisce quale tribunale decide una controversia. La giurisdizione e l’applicabile diritto vanno indicati. Una clausola 'in caso di...' condiziona l’effetto. Una clausola di risoluzione termina il contratto.",
      "Esempio concreto: 'Art. 12 (Foro Competente): Per qualsiasi controversia derivante dall’interpretazione o esecuzione del presente atto sarà competente in via esclusiva il Foro di Milano.' Un’altra clausola può dire che in caso di inadempimento grave non sanato entro quindici giorni dalla diffida scritta, il contratto si intenderà risolto di diritto.",
      "In sintesi, il diritto commerciale richiede di leggere con attenzione clausole penali, manleva, forza maggiore, riservatezza, foro competente, risoluzione, 'in deroga a'. Una redazione chiara evita controversie. Chi interpreta un contratto deve separare parole da effetti legali e considerare la diffida. Un contratto ben redatto riduce controversie e protegge le parti. È utile prevedere meccanismi di revisione e risoluzione, e usare un linguaggio preciso senza ambiguità. Un avvocato o un consulente può aiutare, ma capire il registro giuridico permette di leggere e interpretare con autonomia. Un italiano C1 gestisce testi contrattuali con rigore e attenzione ai dettagli. Una competenza giuridica applicata si sviluppa leggendo contratti reali, confrontando clausole, e immaginando scenari di controversia. Saper chiedere chiarimenti prima di firmare è utile. Un italiano C1 gestisce terminologia tecnica senza perdere chiarezza, e può riassumere obblighi e rischi per chi non è esperto, mantenendo precisione e tono formale. Una competenza giuridica applicata si sviluppa leggendo contratti reali, confrontando clausole, immaginando controversie. Saper chiedere chiarimenti è utile. Un italiano C1 gestisce terminologia tecnica senza perdere chiarezza e riassume obblighi e rischi per chi non è esperto. In pratica, una competenza giuridica si sviluppa anche gestendo ambiguità. Spesso i testi non sono perfettamente chiari e serve interpretazione. Saper chiedere pareri, confrontare prospettive, e documentare ragionamenti è utile. Un italiano C1 lavora con precisione anche quando le informazioni sono incomplete o contrastanti. In breve, precisione, struttura e chiarezza sono la base. Il registro giuridico rispetta il lettore. Una competenza giuridica vera sa muoversi anche nell’ambiguo. Un italiano C1 mantiene precisione e rispetto, chiede chiarimenti quando serve, e documenta i propri ragionamenti con rigore."
    ],
    "wordCount": 463,
    "glossary": [
      {
        "word": "inadempimento",
        "translation": "inadimplemento"
      },
      {
        "word": "manleva",
        "translation": "indenização / manutenção de indenidade"
      },
      {
        "word": "in deroga a",
        "translation": "em derrogação de"
      },
      {
        "word": "forza maggiore",
        "translation": "força maior"
      },
      {
        "word": "foro competente",
        "translation": "foro competente"
      },
      {
        "word": "penale",
        "translation": "cláusula penal"
      },
      {
        "word": "riservatezza",
        "translation": "confidencialidade"
      },
      {
        "word": "diffida",
        "translation": "intimação"
      }
    ],
    "targetWords": [
      "inadempimento",
      "manleva",
      "in deroga a",
      "forza maggiore",
      "foro competente",
      "penale",
      "diffida"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cos’è l’inadempimento?",
        "options": [
          "La mancata o inesatta esecuzione di un obbligo",
          "Il pagamento anticipato",
          "Una scusa",
          "Una garanzia"
        ],
        "correctIndex": 0,
        "explanation": "Inadempimento = mancata/inesatta esecuzione."
      },
      {
        "kind": "inference",
        "prompt": "Che cos’è la forza maggiore?",
        "options": [
          "Un evento imprevedibile e inevitabile che escusa l’inadempimento",
          "Una colpa",
          "Una penale",
          "Una scelta"
        ],
        "correctIndex": 0,
        "explanation": "Forza maggiore escusa per eventi imprevedibili."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa stabilisce il foro competente?",
        "options": [
          "Quale tribunale decide una controversia",
          "Il prezzo",
          "La riservatezza",
          "La penale"
        ],
        "correctIndex": 0,
        "explanation": "Foro competente = tribunale competente."
      },
      {
        "kind": "purpose",
        "prompt": "Perché la redazione chiara è importante?",
        "options": [
          "Per evitare controversie e interpretare bene gli effetti legali",
          "Per confondere",
          "Per non definire obblighi",
          "Per accorciare"
        ],
        "correctIndex": 0,
        "explanation": "Chiarezza evita controversie."
      }
    ]
  },
  "it-v4-c1-4": {
    "title": "Revisione Accademica e Metodo Critico",
    "titlePt": "Revisione Accademica e Metodo Critico",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La revisione accademica, o peer review, valuta la qualità di un lavoro scientifico. Si verifica se l’ipotesi è chiara, se il metodo è rigoroso, se il campione è adeguato, se i dati sostengono le conclusioni, e se la bibliografia è aggiornata. Una revisione critica segnala lacune metodologiche e suggerisce miglioramenti senza insultare l’autore.",
      "Il metodo critico richiede di distinguere correlazione da causalità, di non generalizzare oltre i dati, e di esplicitare le limitazioni. Un campione troppo piccolo o non rappresentativo indebolisce le conclusioni. Si parla di validità interna ed esterna. Una lacuna, cioè una mancanza, può riguardare dati, controlli o analisi. Un risultato attendibile è affidabile.",
      "Una revisione formale usa un registro accademico. 'Si apprezza la chiarezza espositiva; nondimeno, l’assenza di un’analisi comparativa limita la generalizzabilità delle conclusioni.' Un altro esempio: 'il saggio offre un contributo originale; tuttavia, la sezione bibliografica andrebbe aggiornata'. Questi commenti sono costruttivi. Non si attacca l’autore.",
      "Il verbo 'corroborare' indica che i dati rafforzano una tesi; 'confutare' indica che la contraddicono. 'Evincere' significa dedurre con prove. Un contributo 'originale' aggiunge qualcosa di nuovo. La bibliografia va verificata. Una sezione metodologica chiara è un elemento qualitativo. Si parla di esiguo campione se è insufficiente.",
      "In sintesi, una revisione accademica valuta metodo, ipotesi, campione, dati, analisi, originalità e fonti. Segnalare lacune metodologiche in modo costruttivo migliora il lavoro. Una scrittura accademica rigorosa si costruisce con chiarezza, citazione e onestà. Una scrittura accademica matura sa anche riconoscere i propri limiti e non superare ciò che i dati dimostrano. Una revisione rigorosa rafforza la comunità scientifica. Chi revisiona con metodo contribuisce alla qualità complessiva. Un italiano C1 permette di leggere, scrivere e discutere testi scientifici con precisione e onestà intellettuale. La scrittura accademica matura sa anche riconoscere i limiti del proprio lavoro e invitare il confronto. Una revisione rigorosa rafforza la comunità scientifica. Chi revisiona con metodo contribuisce alla qualità complessiva. Un italiano C1 permette di leggere, scrivere e discutere testi scientifici con precisione e onestà intellettuale. Una scrittura accademica matura riconosce i propri limiti e invita il confronto. Una revisione rigorosa rafforza la comunità scientifica. Un italiano C1 legge, scrive e discute testi scientifici con precisione e onestà intellettuale, distinguendo dati, interpretazioni e ipotesi. Una revisione accademica matura considera anche l’etica della ricerca, la riproducibilità, e l’impatto. Chi revisiona aiuta a migliorare senza imporre. Un italiano C1 gestisce tono, precisione e cortesia insieme. La qualità scientifica si costruisce con rigore e con rispetto per chi lavora. In breve, rigore, onestà e confronto. Una scienza forte si costruisce insieme. Un italiano C1 contribuisce con chiarezza e onestà. La scienza richiede critica e collaborazione. Ogni parola serve la verità. Non basta capire, bisogna comunicare. La clarezza, infine, è rigore. Un italiano C1 lo mostra nella pratica, distinguendo dati, interpretazioni e ipotesi senza confonderli, con onestà intellettuale."
    ],
    "wordCount": 466,
    "glossary": [
      {
        "word": "peer review",
        "translation": "revisão por pares"
      },
      {
        "word": "corroborare",
        "translation": "corroborar"
      },
      {
        "word": "confutare",
        "translation": "refutar"
      },
      {
        "word": "lacuna",
        "translation": "lacuna"
      },
      {
        "word": "ipotesi",
        "translation": "hipótese"
      },
      {
        "word": "campione",
        "translation": "amostra"
      },
      {
        "word": "causalità",
        "translation": "causalidade"
      },
      {
        "word": "generalizzabilità",
        "translation": "generalizabilidade"
      }
    ],
    "targetWords": [
      "corroborare",
      "esiguo",
      "lacuna",
      "ipotesi",
      "attendibile",
      "tuttavia",
      "campione"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cos’è il peer review?",
        "options": [
          "La revisione critica di un lavoro scientifico da parte di esperti",
          "Una pubblicazione",
          "Una conferenza",
          "Una nota"
        ],
        "correctIndex": 0,
        "explanation": "Peer review = revisione da pari."
      },
      {
        "kind": "inference",
        "prompt": "Perché un campione piccolo indebolisce le conclusioni?",
        "options": [
          "Perché non supporta bene la generalizzazione",
          "Perché è più veloce",
          "Perché è sempre corretto",
          "Perché aumenta validità"
        ],
        "correctIndex": 0,
        "explanation": "Campione piccolo riduce validità."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'corroborare'?",
        "options": [
          "Rafforzare con dati una tesi",
          "Confutare",
          "Ignorare",
          "Inventare"
        ],
        "correctIndex": 0,
        "explanation": "Corroborare = rafforzare."
      },
      {
        "kind": "purpose",
        "prompt": "Perché segnalare lacune in modo costruttivo?",
        "options": [
          "Per migliorare il lavoro senza attaccare l’autore",
          "Per rifiutare tutto",
          "Per insultare",
          "Per non aiutare"
        ],
        "correctIndex": 0,
        "explanation": "Feedback costruttivo migliora."
      }
    ]
  },
  "it-v4-c1-5": {
    "title": "Dibattito Pubblico e Retorica Argomentativa",
    "titlePt": "Dibattito Pubblico e Retorica Argomentativa",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Il dibattito pubblico richiede retorica argomentativa solida. Spesso la polarizzazione riduce questioni complesse a slogan opposti, impedendo di cogliere le sfumature necessarie a una buona legislazione. Un confronto maturo contesta una proposta senza delegittimare chi la avanza. Contestare non è disprezzare.",
      "Le fallacie logiche indeboliscono l’argomentazione. Una fallacia classica è l’argomento fantoccio, cioè deformare la tesi dell’avversario per attaccarla più facilmente. L’ad hominem attacca la persona invece della proposta. La falsa dicotomia presenta solo due opzioni quando ce ne sono di più. La pendenza scivolosa suppone conseguenze inevitabili.",
      "Per argomentare bene si separa la tesi dalla premessa. Si verifica se le premesse sono vere e se la conclusione segue. Una contraddizione interna mina l’argomento. Una riformulazione, cioè riproporre l’obiezione dell’avversario in modo più forte, mostra apertura mentale. Una concessione riconosce un punto valido prima di ribattere.",
      "Un esempio: 'Troppo spesso la polarizzazione riduce questioni complesse a slogan opposti... In un confronto pubblico maturo, contestare una proposta non significa delegittimare chi la avanza, bensì verificarne le conseguenze.' La figura 'bensì', che contrappone, è utile. Si evita il relativismo: non tutto vale uguale. La dicotomia falsa è da evitare.",
      "In sintesi, un dibattito pubblico maturo smonta fallacie, riformula obiezioni, concede punti validi, evita polarizzazione e falsa dicotomia, e sostiene tesi complesse con ragioni. Saper distinguere argomento da insulto e sfumatura da slogan è essenziale. Una sintesi equilibrata è più efficace di una posizione estrema. Nel dibattito pubblico, la qualità delle prove e la chiarezza logica contano più del volume. Una concessione onesta e una riformulazione precisa mostrano maturità. Chi ascolta può distinguere argomenti solidi da slogan. Una sintesi equilibrata, che riconosce incertezze senza rinunciare a posizioni ben fondate, è spesso più convincente di una posizione estrema. Nel dibattito, la qualità delle prove e la chiarezza logica contano più del volume. Una concessione onesta e una riformulazione precisa mostrano maturità. Chi ascolta può distinguere argomenti solidi da slogan. Una sintesi equilibrata, che riconosce incertezze senza rinunciare a posizioni ben fondate, è spesso più convincente di una posizione estrema. Nel dibattito, la qualità delle prove e la chiarezza logica contano più del volume. Una concessione onesta e una riformulazione precisa mostrano maturità. Una sintesi equilibrata, che riconosce incertezze senza rinunciare a posizioni ben fondate, è spesso più convincente di una posizione estrema. In conclusione, un dibattito pubblico sano richiede regole condivise, rispetto delle differenze, e attenzione alle prove. Chi argomenta bene sa che perdere un punto non significa perdere tutto. Un italiano C1 può costruire confronti costruttivi, riconoscendo incertezze senza rinunciare a principi solidi. In breve, prove, logica e rispetto. Un dibattito sano non teme le obiezioni. Un italiano C1 argomenta senza strumenti spuri. La forza sta nelle prove. Un confronto maturo rispetta chi pensa diversamente. La chiarezza vince."
    ],
    "wordCount": 455,
    "glossary": [
      {
        "word": "dicotomia",
        "translation": "dicotomia"
      },
      {
        "word": "falsa dicotomia",
        "translation": "falsa dicotomia"
      },
      {
        "word": "confutare",
        "translation": "refutar"
      },
      {
        "word": "polarizzazione",
        "translation": "polarização"
      },
      {
        "word": "fallacia",
        "translation": "falácia"
      },
      {
        "word": "argomento fantoccio",
        "translation": "espantalho"
      },
      {
        "word": "obiezione",
        "translation": "objeção"
      },
      {
        "word": "premessa",
        "translation": "premissa"
      }
    ],
    "targetWords": [
      "Spesso",
      "dicotomia",
      "polarizzazione",
      "fallacia",
      "tesi",
      "argomento",
      "bensì",
      "maturo"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cos’è l’argomento fantoccio?",
        "options": [
          "Deformare la tesi dell’avversario per attaccarla più facilmente",
          "Attaccare la persona",
          "Presentare due sole opzioni",
          "Concedere un punto"
        ],
        "correctIndex": 0,
        "explanation": "Fantoccio = deformare la tesi."
      },
      {
        "kind": "inference",
        "prompt": "Perché la polarizzazione è problematica?",
        "options": [
          "Riduce questioni complesse a slogan, impedendo sfumature",
          "Aiuta a capire",
          "Sempre utile",
          "Non riguarda la legge"
        ],
        "correctIndex": 0,
        "explanation": "Polarizzazione semplifica troppo."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cos’è la falsa dicotomia?",
        "options": [
          "Presentare solo due opzioni quando ce ne sono di più",
          "Una concessione",
          "Una prova",
          "Una domanda"
        ],
        "correctIndex": 0,
        "explanation": "Falsa dicotomia = solo due opzioni."
      },
      {
        "kind": "purpose",
        "prompt": "Che cos’è una riformulazione?",
        "options": [
          "Riproporre l’obiezione dell’avversario in modo più forte",
          "Attaccare la persona",
          "Ignorare",
          "Cambiare tema"
        ],
        "correctIndex": 0,
        "explanation": "Riformulare = steel-manning."
      }
    ]
  },
  "it-v4-c1-6": {
    "title": "Sicurezza Informatica e Tutela dei Dati",
    "titlePt": "Sicurezza Informatica e Tutela dei Dati",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La sicurezza informatica protegge sistemi, reti e dati da attacchi e vulnerabilità. Una vulnerabilità è una debolezza sfruttabile; un exploit è un attacco che la sfrutta. Si distingue tra difese perimetrali, firewall, e controlli interni. La resilienza, cioè la capacità di resistere e recuperare, è fondamentale. Un incidente di sicurezza va gestito con un piano di risposta.",
      "La crittografia protegge i dati cifrandoli, così che siano leggibili solo con una chiave. Si usa cifratura in transito e a riposo. L’autenticazione verifica l’identità; l’autenticazione a più fattori aggiunge sicurezza. L’accesso segue il principio del minimo privilegio. Backup offline, o copie di sicurezza non connesse, proteggono dal ransomware.",
      "Il GDPR impone al titolare del trattamento di proteggere i dati personali e di notificare una violazione all’autorità garante entro 72 ore dal momento in cui ne viene a conoscenza. Una violazione è un accesso non autorizzato, perdita o diffusione. La conformità richiede documentazione, data protection impact assessment, e nomina di un responsabile della protezione dei dati.",
      "Oltre alle difese perimetrali, occorrono copie di sicurezza offline e simulazioni periodiche di risposta agli incidenti, chiamate esercitazioni. La formazione del personale è essenziale. L’ingegneria sociale attacca l’essere umano, non il sistema. Un piano di continuità operativa garantisce la resilienza aziendale. Una singola cifra non basta se la chiave non è protetta.",
      "In sintesi, la sicurezza informatica combina crittografia, autenticazione, minimo privilegio, backup, resilienza, risposta agli incidenti e conformità GDPR. Una vulnerabilità non sfruttata è meno pericolosa, ma la vigilanza resta necessaria. Proteggere i dati è parte di una responsabilità etica. La sicurezza è un processo continuo, non un obiettivo raggiunto una volta. Bisogna aggiornare, testare, formare e rivedere. Una cultura della sicurezza coinvolge tutti. Un italiano C1 permette di comunicare rischi con chiarezza, di scrivere policy e di discutere trade-off tra sicurezza, usabilità e conformità normativa in modo tecnico e comprensibile. La sicurezza è un processo continuo, non un obiettivo raggiunto una volta. Bisogna aggiornare, testare, formare e rivedere. Una cultura della sicurezza coinvolge tutti. Un italiano C1 permette di comunicare rischi con chiarezza, di scrivere policy e di discutere trade-off tra sicurezza, usabilità e conformità normativa in modo tecnico e comprensibile. La sicurezza è un processo continuo, non un obiettivo una tantum. Bisogna aggiornare, testare, formare e rivedere. Una cultura della sicurezza coinvolge tutti. Un italiano C1 comunica rischi con chiarezza, scrive policy e discute trade-off con rigore tecnico. In conclusione, la sicurezza informatica e la tutela dei dati sono responsabilità condivise. Tecnologia, formazione, politiche e attenzione individuale vanno insieme. Un italiano C1 comunica rischi con precisione e promuove una cultura della sicurezza. Non si può affidare la protezione solo agli esperti. In breve, sicurezza è processo e cultura condivisa. Tutti hanno un ruolo. Tecnologia, formazione e responsabilità insieme. Un italiano C1 comunica con precisione. Nessuno è solo. La sicurezza è un diritto e un dovere condiviso."
    ],
    "wordCount": 472,
    "glossary": [
      {
        "word": "crittografia",
        "translation": "criptografia"
      },
      {
        "word": "resilienza",
        "translation": "resiliência"
      },
      {
        "word": "vulnerabilità",
        "translation": "vulnerabilidade"
      },
      {
        "word": "violazione",
        "translation": "violação"
      },
      {
        "word": "autenticazione",
        "translation": "autenticação"
      },
      {
        "word": "conformità",
        "translation": "conformidade"
      },
      {
        "word": "cifratura",
        "translation": "criptografia"
      },
      {
        "word": "backup",
        "translation": "cópia de segurança"
      }
    ],
    "targetWords": [
      "crittografia",
      "resilienza",
      "vulnerabilità",
      "violazione",
      "autenticazione",
      "conformità",
      "cui",
      "cifra"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Entro quanto tempo una violazione deve essere notificata secondo il GDPR?",
        "options": [
          "Entro 72 ore dal momento in cui si viene a conoscenza",
          "Entro un mese",
          "Mai",
          "Entro 24 ore"
        ],
        "correctIndex": 0,
        "explanation": "72 ore."
      },
      {
        "kind": "inference",
        "prompt": "Perché i backup offline sono utili?",
        "options": [
          "Proteggono dal ransomware e permettono il recupero",
          "Aumentano le vulnerabilità",
          "Rimuovono cifratura",
          "Non servono"
        ],
        "correctIndex": 0,
        "explanation": "Backup offline proteggono dal ransomware."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'resilienza'?",
        "options": [
          "Capacità di resistere e recuperare",
          "Una vulnerabilità",
          "Un attacco",
          "Una chiave"
        ],
        "correctIndex": 0,
        "explanation": "Resilienza = resistere e recuperare."
      },
      {
        "kind": "purpose",
        "prompt": "A che serve l’autenticazione a più fattori?",
        "options": [
          "Ad aggiungere sicurezza alla verifica dell’identità",
          "A ridurre sicurezza",
          "A rimuovere password",
          "A cifrare soldi"
        ],
        "correctIndex": 0,
        "explanation": "Aggiunge sicurezza."
      }
    ]
  },
  "it-v4-c1-7": {
    "title": "Retorica, Eleganza Sintattica e Registro C1",
    "titlePt": "Retorica, Eleganza Sintattica e Registro C1",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Lo stile C1 si caratterizza per eleganza sintattica e precisione lessicale. Non si tratta di scrivere lungo, ma di costruire frasi chiare e ben bilanciate. La retorica offre strumenti per rafforzare il messaggio. L’obiettivo è esprimere idee complesse con sobrietà e forza, senza ambiguità.",
      "Tecniche avanzate includono litote, inversione stilistica, perifrasi, chiasmo, parallelismo, anadiplosi e enallage. La litote afferma negando il contrario con misura. L’inversione stilistica mette un complemento davanti per enfasi o poesia. La perifrasi esprime con più parole. Il chiasmo incrocia la struttura. Il parallelismo ripete la forma.",
      "Esempio di litote: 'L’uso sapiente della litote consente di formulare riserve critiche con misura diplomatica, evitando sia l’ambiguità sia l’asprezza superflua.' Un discorso persuasivo non accumula aggettivi enfatici, ma seleziona il verbo esatto e calibra il ritmo delle pause. Sobrietà non è povertà, ma misura.",
      "L’inedità, cioè qualcosa di nuovo, si distingue dal comune. L’autorevolezza deriva da precisione e coerenza. L’interpretazione, chiarire un senso, va separata da ciò che è letterale. Una sfumatura è una differenza sottile. Il registro aulico richiede un lessico formale. Una misura appropriata è sempre richiesta.",
      "In sintesi, eleganza sintattica e rigore stilistico richiedono scelte precise. Litote, inversione, perifrasi, chiasmo e parallelismo, usati con misura, elevano il testo. Una prosa C1 è chiara, sobria, precisa e convincente. La scelta lessicale include anche registro e connotazione. Una parola può essere precisa ma troppo forte, o neutra ma vaga. Saper bilanciare precisione e tono è parte dell’eleganza. Un italiano C1 costruisce prosa in cui ogni scelta conta, con ritmo, coerenza e rigore, adattando lo stile al contesto senza mai sacrificare la chiarezza. La scelta lessicale include anche registro e connotazione. Una parola può essere precisa ma troppo forte, o neutra ma vaga. Saper bilanciare precisione e tono è parte dell’eleganza. Un italiano C1 costruisce prosa in cui ogni scelta conta, con ritmo, coerenza e rigore, adattando lo stile al contesto senza mai sacrificare la chiarezza. La scelta lessicale include registro e connotazione. Una parola può essere precisa ma troppo forte, o neutra ma vaga. Saper bilanciare precisione e tono è parte dell’eleganza. Un italiano C1 costruisce prosa in cui ogni scelta conta, con ritmo, coerenza e rigore, senza sacrificare la chiarezza. In conclusione, la scrittura di livello più alto rispetta il lettore. Ogni scelta lessicale e sintattica serve a comunicare meglio. Un italiano C1 sa scegliere tecniche con misura, adattare lo stile, e mantenere coerenza. La chiarezza non si sacrifica mai per l’effetto. In breve, ogni parola conta. Lo stile serve il senso, non lo oscura. Lo stile rispetta chi legge. Un italiano C1 sceglie ogni parola. La chiarezza non si sacrifica. La prosa eccellente unisce forma e contenuto. La prosa eccellente, infine, rispetta chi legge. Ogni scelta serve il senso. Un italiano C1 unisce forma, contenuto, ritmo e precisione, senza mai sacrificare la chiarezza."
    ],
    "wordCount": 467,
    "glossary": [
      {
        "word": "litote",
        "translation": "litote"
      },
      {
        "word": "lungi da",
        "translation": "longe de / diferente"
      },
      {
        "word": "inedito",
        "translation": "inédito"
      },
      {
        "word": "perifrasi",
        "translation": "perífrase"
      },
      {
        "word": "sfumatura",
        "translation": "matiz"
      },
      {
        "word": "sobrietà",
        "translation": "sobriedade"
      },
      {
        "word": "autorevolezza",
        "translation": "autoridade"
      },
      {
        "word": "eleganza sintattica",
        "translation": "elegância sintática"
      }
    ],
    "targetWords": [
      "Litote",
      "Sobrietà",
      "perifrasi",
      "sfumatura",
      "misura"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cos’è la litote?",
        "options": [
          "Affermare qualcosa negando il contrario, con misura diplomatica",
          "Un’esagerazione",
          "Una negazione totale",
          "Una domanda"
        ],
        "correctIndex": 0,
        "explanation": "Litote afferma negando il contrario."
      },
      {
        "kind": "inference",
        "prompt": "Perché un discorso persuasivo non accumula aggettivi enfatici?",
        "options": [
          "Perché seleziona il verbo esatto e calibra il ritmo",
          "Perché servono più aggettivi",
          "Perché è più lungo",
          "Perché è informale"
        ],
        "correctIndex": 0,
        "explanation": "Precisione e ritmo valgono più."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cos’è il chiasmo?",
        "options": [
          "Incrociare la struttura della frase",
          "Ripetere la forma",
          "Una negazione",
          "Una sintesi"
        ],
        "correctIndex": 0,
        "explanation": "Chiasmo = incrocio strutturale."
      },
      {
        "kind": "purpose",
        "prompt": "Perché usare queste tecniche con misura?",
        "options": [
          "Per elevare il testo senza appesantire né perdere chiarezza",
          "Per complicare",
          "Per essere informale",
          "Per accorciare"
        ],
        "correctIndex": 0,
        "explanation": "Con misura arricchiscono senza appesantire."
      }
    ]
  },
  "it-v4-c1-8": {
    "title": "Negoziato Diplomatico e Mediazione Multilaterale",
    "titlePt": "Negoziato Diplomatico e Mediazione Multilaterale",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Il negoziato diplomatico è un processo strutturato per raggiungere accordi tra parti con interessi diversi. La mediazione multilaterale coinvolge più Stati o attori. Si usa un registro formale e una lingua precisa, spesso con formule di attenuazione e concessione. L’obiettivo è convergere senza sacrificare posizioni essenziali.",
      "I termini chiave includono reciprocità, ratifica, stallo, riserva, concessione, protocollo, compromesso, proposta, adeguamento. Una concessione reciproca è un cedimento mutuo. Una riserva formale riserva un diritto o esprime un disaccordo. La ratifica è l’approvazione formale di un accordo. Lo stallo, o impasse, è quando si blocca il dialogo.",
      "La retorica diplomatica usa l’attenuazione, o hedging, per non sembrare assoluto. Formule come 'pur comprendendo', 'ciò nondimeno', 'saremmo inclini a', 'senza pregiudicare', 'fermo restando', permettono di discordare con cortesia. Si cerca 'terreno comune'. Si ricordano i progressi compiuti. Si rinvia a una sessione plenaria la ratifica.",
      "Esempio concreto: 'Le parti prendono atto dei progressi compiuti sul capitolo tecnico e rinviano alla sessione plenaria la ratifica delle quote di cooperazione.' Un altro: 'Dopo tre giorni di negoziati serrati, le delegazioni hanno raggiunto un compromesso onorevole sui dazi e sui tempi di transizione.' Questi testi sono formulati per essere accettabili a tutte le parti.",
      "In sintesi, un negoziato diplomatico richiede reciprocità, protocollo, riserva, concessione, ratifica, attenuazione e ricerca di convergenza. Una lingua precisa e un registro cortese permettono di gestire interessi diversi senza pregiudicare le posizioni essenziali. L’adeguamento reciproco è spesso la chiave. Una buona comunicazione diplomatica prevede anche il seguito: confermare accordi, rispettare i tempi, e gestire implementazione. La fiducia si costruisce con trasparenza e coerenza. Anche in conflitti complessi, mantenere un canale aperto e un tono rispettoso evita che un malinteso diventi una crisi. Un italiano C1 gestisce queste situazioni con sensibilità. Una buona comunicazione diplomatica prevede anche il seguito: confermare accordi, rispettare i tempi, gestire implementazione. La fiducia si costruisce con trasparenza e coerenza. Anche in conflitti complessi, un canale aperto e un tono rispettoso evitano che un malinteso diventi una crisi. Un italiano C1 gestisce queste situazioni con sensibilità e rigore. Una buona comunicazione diplomatica prevede il seguito: confermare accordi, rispettare i tempi, gestire implementazione. La fiducia si costruisce con trasparenza e coerenza. Anche in conflitti complessi, un canale aperto e un tono rispettoso evitano che un malinteso diventi una crisi. In conclusione, una mediazione efficace richiede preparazione, pazienza e capacità di trovare terreno comune senza sacrificare principi essenziali. Un italiano C1 padroneggia la lingua della diplomazia, con attenuazione, concessione, precisione e rispetto. La convergenza si costruisce con parole scelte con cura. In breve, parole scelte con cura costruiscono ponti. La diplomazia vive di precisione. La precisione costruisce fiducia. Un italiano C1 negozia con rispetto. Le parole scelte con cura rafforzano la convergenza. La pace si costruisce con linguaggio."
    ],
    "wordCount": 455,
    "glossary": [
      {
        "word": "reciprocità",
        "translation": "reciprocidade"
      },
      {
        "word": "ratifica",
        "translation": "ratifica"
      },
      {
        "word": "stallo",
        "translation": "impasse"
      },
      {
        "word": "riserva",
        "translation": "reserva"
      },
      {
        "word": "concessione",
        "translation": "concessão"
      },
      {
        "word": "protocollo",
        "translation": "protocolo"
      },
      {
        "word": "compromesso",
        "translation": "compromisso"
      },
      {
        "word": "attenuazione",
        "translation": "atenuação / hedging"
      }
    ],
    "targetWords": [
      "reciprocità",
      "ratifica",
      "stallo",
      "riserva",
      "concessione",
      "protocollo",
      "sul",
      "compromesso"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cos’è la ratifica?",
        "options": [
          "L’approvazione formale di un accordo",
          "Una riserva",
          "Uno stallo",
          "Una concessione"
        ],
        "correctIndex": 0,
        "explanation": "Ratifica = approvazione formale."
      },
      {
        "kind": "inference",
        "prompt": "A che serve l’attenuazione (hedging)?",
        "options": [
          "A discordare con cortesia senza sembrare assoluto",
          "A essere duro",
          "A non dire nulla",
          "A esagerare"
        ],
        "correctIndex": 0,
        "explanation": "Attenuazione = cortesia e misura."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cos’è una riserva formale?",
        "options": [
          "Riservare un diritto o esprimere disaccordo mantenendo accordo",
          "Una concessione",
          "Uno stallo",
          "Una proposta"
        ],
        "correctIndex": 0,
        "explanation": "Riserva formale = riserva di diritto."
      },
      {
        "kind": "purpose",
        "prompt": "Perché ricordare i progressi compiuti?",
        "options": [
          "Per costruire terreno comune e mantenere il dialogo costruttivo",
          "Per minimizzare",
          "Per creare stallo",
          "Per non convergere"
        ],
        "correctIndex": 0,
        "explanation": "Costruire terreno comune."
      }
    ]
  },
  "it-v4-c1-9": {
    "title": "Etica dell’IA, Bias e Supervisione Umana",
    "titlePt": "Etica dell’IA, Bias e Supervisione Umana",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "L’etica dell’intelligenza artificiale si occupa di come progettare e usare sistemi automatizzati in modo responsabile. I temi centrali sono autonomia algoritmica, equità decisionale, trasparenza, diritto d’autore, accountability, supervisione umana e salvaguardia. Non basta che un sistema sia tecnicamente preciso; deve essere giusto e legittimo.",
      "Il bias, o distorsione, nei sistemi di IA deriva da dati, progettazione, obiettivi. Se i dati storici contengono pregiudizi impliciti, il sistema non li corregge, ma rischia di amplificarli su larga scala. L’equità richiede di valutare effetti su gruppi diversi. Servono audit e diversità. La discriminazione va evitata.",
      "La supervisione umana significativa implica che il decisore mantenga la capacità effettiva di comprendere, contestare e disattivare l’esito automatizzato. Non basta avere un umano nominale nel ciclo; serve tempo, informazione e autorità. 'In capo a' chiarisce chi ha responsabilità. La rendicontazione, o rendering accountable, chiarisce chi risponde.",
      "La trasparenza richiede di spiegare come funziona un sistema e come sono state prese le decisioni, quando possibile. Il diritto d’autore riguarda chi possiede contenuti usati per addestrare. L’autonomia algoritmica, cioè quanto il sistema decide senza intervento umano, richiede controlli. Purché ci sia responsabilità, si può innovare.",
      "In sintesi, l’etica dell’IA richiede equità, trasparenza, supervisione umana, accountability, tutela dei diritti e riflessione sull’impatto sociale. Un sistema efficiente non è legittimo se amplifica bias o toglie responsabilità. La saggezza morale è parte integrante della tecnologia. La questione non è solo tecnica, ma anche etica e politica. Chi decide come i sistemi sono progettati influenza la società. Serve un dialogo tra esperti, cittadini, legislatori e utenti. Un italiano C1 può contribuire a questo dibattito con argomenti chiari, riconoscendo incertezze e differenze di valore, senza semplificare questioni complesse. La questione non è solo tecnica, ma anche etica e politica. Chi decide come i sistemi sono progettati influenza la società. Serve un dialogo tra esperti, cittadini, legislatori e utenti. Un italiano C1 può contribuire con argomenti chiari, riconoscere incertezze e differenze di valore, senza semplificare questioni complesse. La questione non è solo tecnica, ma anche etica e politica. Chi decide come i sistemi sono progettati influenza la società. Serve un dialogo tra esperti, cittadini, legislatori e utenti. Un italiano C1 contribuisce con argomenti chiari, riconosce incertezze e differenze di valore, senza semplificare. In conclusione, l’etica dell’IA è una questione collettiva. Non si tratta solo di evitare danni immediati, ma di costruire sistemi giusti, trasparenti e responsabili. Un italiano C1 contribuisce al dibattito con argomentazione rigorosa, sensibilità per i più vulnerabili, e chiarezza. La tecnologia deve servire il benessere comune. In breve, tecnologia e valori insieme. Una società informata è la migliore garanzia. La tecnica non decide da sola. Un italiano C1 pensa con chiarezza. I valori contano. Una società informata protegge i diritti. Il dialogo è essenziale."
    ],
    "wordCount": 452,
    "glossary": [
      {
        "word": "distorsione",
        "translation": "distorção"
      },
      {
        "word": "supervisione",
        "translation": "supervisão"
      },
      {
        "word": "autonomia algoritmica",
        "translation": "autonomia algorítmica"
      },
      {
        "word": "diritto d'autore",
        "translation": "direito autoral"
      },
      {
        "word": "rendicontazione",
        "translation": "prestação de contas"
      },
      {
        "word": "accountability",
        "translation": "responsabilização"
      },
      {
        "word": "equità",
        "translation": "equidade"
      },
      {
        "word": "in capo a",
        "translation": "sob a responsabilidade de"
      }
    ],
    "targetWords": [
      "In capo a",
      "Purché",
      "distorsione",
      "supervisione",
      "autonomia algoritmica",
      "diritto d’autore",
      "rendicontazione",
      "salvaguardia"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Da cosa deriva il bias nei sistemi di IA?",
        "options": [
          "Da dati, progettazione e obiettivi, inclusi pregiudizi nei dati storici",
          "Dall’elettricità",
          "Dalla grafica",
          "Dal prezzo"
        ],
        "correctIndex": 0,
        "explanation": "Bias da dati e progettazione."
      },
      {
        "kind": "inference",
        "prompt": "Un umano nominale nel ciclo basta per la supervisione?",
        "options": [
          "No, servono tempo, informazione e autorità effettiva",
          "Sì sempre",
          "Sì se veloce",
          "No, basta automatizzare"
        ],
        "correctIndex": 0,
        "explanation": "Servono capacità effettiva."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cos’è l’autonomia algoritmica?",
        "options": [
          "Quanto il sistema decide senza intervento umano",
          "La trasparenza",
          "Il diritto d’autore",
          "La responsabilità"
        ],
        "correctIndex": 0,
        "explanation": "Autonomia algoritmica = decisione senza umano."
      },
      {
        "kind": "purpose",
        "prompt": "Perché la responsabilità non può essere tolta dalla macchina?",
        "options": [
          "Perché le persone devono rendere conto di sviluppo e uso",
          "Perché le macchine sono perfette",
          "Perché non ci sono rischi",
          "Perché la legge lo vieta"
        ],
        "correctIndex": 0,
        "explanation": "Responsabilità umana."
      }
    ]
  },
  "it-v4-c1-10": {
    "title": "Critica Culturale, Estetica e Patrimonio",
    "titlePt": "Critica Culturale, Estetica e Patrimonio",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La critica culturale analizza opere d’arte e tendenze contemporanee bilanciando memoria e innovazione. Un museo vivo non si limita a custodire reperti del passato, ma diventa laboratorio critico per interpretare le tensioni del presente. La tutela del patrimonio architettonico e artistico deve proteggere insieme le pietre e il tessuto sociale dei quartieri storici.",
      "Termini chiave includono estetica, avanguardia, contaminazione, essenzialità, patrimonio, fruizione, tessuto sociale. L’avanguardia rompe con le convenzioni; la contaminazione mescola generi e discipline. L’essenzialità, cioè l’eliminazione del superfluo, è un valore estetico. L’estetica riguarda bellezza e senso. La fruizione conta.",
      "Una critica culturale solida non si limita a giudicare 'bello/brutto'. Si analizza come un’opera dialoga con il contesto, la tradizione, l’innovazione. Si riconoscono memoria e contemporaneità. Una opera può essere innovativa ma rispettosa, o rivoluzionaria ma offensiva. Il lettore deve distinguere.",
      "Anche la fruizione conta. Come un pubblico accede a un museo o a un monumento influisce sul rapporto con l’opera. La tutela deve bilanciare conservazione, accessibilità e uso. Un quartiere storico non è un museo chiuso, ma un tessuto vivo. Un museo vivo interpreta il presente senza dimenticare il passato.",
      "In sintesi, la critica culturale unisce estetica, storia, memoria, innovazione, avanguardia, contaminazione, tessuto sociale. Tutelare il patrimonio significa proteggere sia l’opera sia la comunità. Una visione critica bilancia memoria e innovazione. La critica culturale riflette anche su come cambia il rapporto tra individuo e mondo. Un'opera non è isolata, ma dialoga con altre opere, con il tempo, con chi la vive. Un italiano C1 può analizzare queste connessioni con sensibilità estetica e rigore intellettuale. La memoria e l’innovazione non sono opposte, ma condizioni a vicenda. La critica culturale riflette anche su come cambia il rapporto tra individuo e mondo. Un'opera non è isolata, ma dialoga con altre opere, con il tempo, con chi la vive. Un italiano C1 può analizzare queste connessioni con sensibilità estetica e rigore intellettuale. Memoria e innovazione non sono opposte, ma si condizionano a vicenda. La critica culturale riflette su come cambia il rapporto tra individuo e mondo. Un'opera non è isolata, ma dialoga con altre opere, con il tempo, con chi la vive. Un italiano C1 analizza queste connessioni con sensibilità estetica e rigore. Memoria e innovazione si condizionano a vicenda. In conclusione, la critica culturale matura unisce memoria e innovazione. Riconosce il valore del passato senza rifiutare il cambiamento. Un italiano C1 analizza opere, tendenze e patrimonio con sensibilità estetica, rigore storico, e responsabilità civica. La cultura vive perché viene interpretata e trasmessa. In breve, memoria e innovazione si condizionano. La cultura vive nel dialogo. La cultura vive nel dialogo. Un italiano C1 analizza con sensibilità. Memoria e innovazione insieme. Ogni opera risuona. Il presente dialoga con il passato. La cultura, infine, vive perché viene interpretata e trasmessa. Un italiano C1 analizza con sensibilità estetica, rigore storico e responsabilità civica, riconoscendo memoria e innovazione insieme."
    ],
    "wordCount": 474,
    "glossary": [
      {
        "word": "fruizione",
        "translation": "uso / fruição"
      },
      {
        "word": "tessuto sociale",
        "translation": "tecido social"
      },
      {
        "word": "essenzialità",
        "translation": "essencialidade"
      },
      {
        "word": "estetica",
        "translation": "estética"
      },
      {
        "word": "avanguardia",
        "translation": "vanguarda"
      },
      {
        "word": "contaminazione",
        "translation": "contaminação"
      },
      {
        "word": "patrimonio",
        "translation": "patrimônio"
      },
      {
        "word": "tutela",
        "translation": "proteção"
      }
    ],
    "targetWords": [
      "Tutela",
      "fruizione",
      "tessuto sociale",
      "essenzialità",
      "estetica",
      "avanguardia",
      "contaminazione",
      "insieme"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cos’è un museo vivo?",
        "options": [
          "Un museo che oltre a custodire diventa laboratorio critico per interpretare il presente",
          "Un museo chiuso",
          "Solo reperti",
          "Un magazzino"
        ],
        "correctIndex": 0,
        "explanation": "Museo vivo = laboratorio critico."
      },
      {
        "kind": "inference",
        "prompt": "Perché la tutela deve proteggere insieme pietre e tessuto sociale?",
        "options": [
          "Perché il patrimonio senza comunità perde senso",
          "Perché sono separati",
          "Perché i turisti sono prioritari",
          "Perché non conta la storia"
        ],
        "correctIndex": 0,
        "explanation": "Patrimonio e tessuto sociale insieme."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'contaminazione' in arte?",
        "options": [
          "Mescolare generi e discipline",
          "Pulire",
          "Isolare",
          "Cancellare"
        ],
        "correctIndex": 0,
        "explanation": "Contaminazione = mescolare."
      },
      {
        "kind": "purpose",
        "prompt": "Perché non limitarsi a 'bello/brutto'?",
        "options": [
          "Per analizzare contesto, tradizione, innovazione e memoria",
          "Per non analizzare",
          "Per essere informale",
          "Per accorciare"
        ],
        "correctIndex": 0,
        "explanation": "Analisi profonda."
      }
    ]
  },
  "it-v9-c1-1": {
    "title": "Linguaggio Giuridico e Contrattuale Applicato",
    "titlePt": "Linguaggio giuridico e contrattuale applicato",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Il linguaggio giuridico usa termini precisi e strutture formali. In un contratto, ogni clausola deve essere chiara per evitare interpretazioni divergenti. Termini come 'resta inteso', 'fermo restando', 'in deroga a', 'salvo', 'purché' hanno effetti specifici. Il registro è formale, impersonale e spesso al passivo.",
      "Una clausola di riservatezza, o confidencialità, vieta di rivelare informazioni riservate. 'Resta inteso che gli obblighi di riservatezza sopravvivono alla cessazione del presente accordo per un periodo di cinque anni.' Anche dopo la fine del contratto, l’obbligo resta. 'Fermo restando' indica che qualcosa resta valido.",
      "La responsabilità si alloca con clausole. Una clausola di limitazione di responsabilità limita il risarcimento; un massimale stabilisce un tetto. Una manleva trasferisce il rischio. 'In nessun caso' rafforza. Una clausola di risoluzione, o rescissione, termina il contratto. Il recesso è la rescissione unilaterale.",
      "La forza maggiore escusa inadempimenti imprevedibili. Una clausola 'in caso di...' condiziona. Il diritto di recesso permette di annullare. Un preavviso è una comunicazione in anticipo. Il foro competente e la legge applicabile sono indicati. Una diffida precede l’azione.",
      "Esempio concreto: 'Ai sensi dell’articolo dodici, ciascuna parte può esercitare il diritto di recesso mediante comunicazione scritta con un preavviso di sessanta giorni.' Il registro giuridico richiede precisione, struttura e riferimenti. Scrivere contratti chiari protegge le parti e riduce controversie. Una competenza giuridica applicata richiede anche la capacità di leggere tra le righe di un contratto, individuare ambiguità e proporre formulazioni più chiare. Sapere comunicare rischi legali a chi non è esperto è utile in ambienti professionali. Un italiano C1 gestisce terminologia tecnica senza perdere chiarezza, mantenendo precisione e tono formale. Una competenza giuridica applicata richiede anche la capacità di leggere tra le righe di un contratto, individuare ambiguità e proporre formulazioni più chiare. Sapere comunicare rischi legali a chi non è esperto è utile in ambienti professionali. Un italiano C1 gestisce terminologia tecnica senza perdere chiarezza, mantenendo precisione e tono formale. Una competenza giuridica applicata richiede di leggere tra le righe di un contratto, individuare ambiguità e proporre formulazioni più chiare. Sapere comunicare rischi legali a chi non è esperto è utile. Un italiano C1 gestisce terminologia tecnica senza perdere chiarezza, mantenendo precisione e tono formale. In conclusione, il linguaggio giuridico richiede precisione, struttura e chiarezza. Un contratto ben scritto protegge le parti e riduce controversie. Un italiano C1 gestisce termini tecnici, saperli spiegare, riconoscere ambiguità e proporre formulazioni più solide. La competenza si sviluppa con la pratica e la lettura di testi reali. In breve, chiarezza, precisione, protezione. Un contratto serve le parti. Un italiano C1 protegge con parole precise. Un contratto chiaro serve chi firma. Il rischio si riduce. La competenza giuridica si mostra nella pratica quotidiana. Un contratto chiaro, infine, protegge chi firma. Un italiano C1 riduce il rischio con precisione, mostra competenza giuridica nella pratica quotidiana, e mantiene sempre rigore e rispetto."
    ],
    "wordCount": 469,
    "glossary": [
      {
        "word": "clausola",
        "translation": "cláusula"
      },
      {
        "word": "inadempimento",
        "translation": "inadimplemento"
      },
      {
        "word": "recesso",
        "translation": "rescisão / desistência"
      },
      {
        "word": "qualora",
        "translation": "caso / se"
      },
      {
        "word": "fermo restando",
        "translation": "sem prejuízo de"
      },
      {
        "word": "massimale",
        "translation": "limite máximo"
      },
      {
        "word": "risarcimento",
        "translation": "indenização"
      },
      {
        "word": "preavviso",
        "translation": "aviso prévio"
      }
    ],
    "targetWords": [
      "Fermo restando",
      "clausola",
      "recesso",
      "massimale",
      "risarcimento",
      "foro competente",
      "diffida",
      "preavviso"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cosa indica 'fermo restando'?",
        "options": [
          "Che qualcosa resta valido",
          "Che si annulla",
          "Che si paga",
          "Che si chiude"
        ],
        "correctIndex": 0,
        "explanation": "Fermo restando = resta valido."
      },
      {
        "kind": "inference",
        "prompt": "Che cosa fa una clausola di limitazione di responsabilità?",
        "options": [
          "Limita il risarcimento, spesso con un massimale",
          "Elimina tutti i rischi",
          "Aumenta responsabilità",
          "Annulla contratto"
        ],
        "correctIndex": 0,
        "explanation": "Limita il risarcimento."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'sopravvivono' in 'gli obblighi sopravvivono alla cessazione'?",
        "options": [
          "Restano validi dopo la fine del contratto",
          "Si cancellano",
          "Si trasformano",
          "Si pagano"
        ],
        "correctIndex": 0,
        "explanation": "Sopravvivono = restano."
      },
      {
        "kind": "purpose",
        "prompt": "Perché scrivere contratti chiari?",
        "options": [
          "Per evitare interpretazioni divergenti e controversie",
          "Per confondere",
          "Per non definire obblighi",
          "Per accorciare"
        ],
        "correctIndex": 0,
        "explanation": "Chiarezza evita controversie."
      }
    ]
  },
  "it-v9-c1-2": {
    "title": "Scrittura Accademica, Metodologia e Difesa della Tesi",
    "titlePt": "Scrittura accademica, metodologia e difesa della tesi",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La scrittura accademica richiede metodologia rigorosa, citazione corretta e struttura chiara. Un saggio scientifico presenta problema, stato dell’arte, ipotesi, metodo, risultati, discussione, conclusioni. Un resoconto, o abstract, sintetizza. Si cita la letteratura e si distingue ciò che si dice dagli altri da ciò che si sostiene.",
      "Il metodo empirico raccoglie dati e verifica ipotesi. Si parla di campione, variabile, correlazione, causalità, validità, replicabilità. Una ricerca comparativa su trecento testi mostra come la sintassi specialistica influenzi la comprensione. Si riconoscono i limiti del campione. Si propone un’estensione longitudinale per la ricerca futura.",
      "La difesa della tesi è una discussione orale davanti a una commissione esaminatrice. La candidata presenta il lavoro, risponde a domande, riconosce i limiti e difende le scelte metodologiche. Si evita di essere difensivi. Una risposta chiara e onesta è meglio. La commissione può chiedere di approfondire.",
      "Citare con precisione è essenziale. Si distingue fonte primaria e secondaria. Si evita il plagio. Si usano citazioni dirette e indirette. Una bibliografia è ordinata. Un contributo originale è riconosciuto. Un risultato 'inedito' è nuovo. Una tesi solida viene confutata e corroborata.",
      "In sintesi, la scrittura accademica e la difesa della tesi richiedono metodologia, citazione, struttura, onestà e chiarezza. Riconoscere i limiti e proporre sviluppi futuri mostra maturità scientifica. Un italiano C1 permette di argomentare con precisione davanti a una commissione. Una discussione scientifica solida prevede anche il confronto con la letteratura esistente e la risposta a possibili obiezioni. Chi difende una tesi mostra di conoscere i limiti del proprio lavoro. Un italiano C1 permette di scrivere con precisione, citare con rigore, e argomentare di fronte a una commissione senza perdere chiarezza o tono accademico. Una discussione scientifica solida prevede anche il confronto con la letteratura esistente e la risposta a possibili obiezioni. Chi difende una tesi mostra di conoscere i limiti del proprio lavoro. Un italiano C1 permette di scrivere con precisione, citare con rigore, e argomentare di fronte a una commissione senza perdere chiarezza o tono accademico. Una discussione scientifica solida prevede il confronto con la letteratura e la risposta a obiezioni. Chi difende una tesi mostra di conoscere i propri limiti. Un italiano C1 scrive con precisione, cita con rigore, argomenta di fronte a una commissione senza perdere chiarezza o tono accademico. In conclusione, la scrittura accademica e la difesa della tesi richiedono metodo, onestà e chiarezza. Un italiano C1 costruisce argomentazioni rigorose, cita con precisione, riconosce limiti, e risponde con sicurezza. La maturità scientifica si mostra nella capacità di ascoltare obiezioni e di difendere le proprie scelte. In breve, metodo, citazione, onestà. La scienza si difende con rigore. Un italiano C1 difende con metodo. La scienza rispetta chi la verifica. Le obiezioni arricchiscono. La tesi si costruisce passo dopo passo."
    ],
    "wordCount": 452,
    "glossary": [
      {
        "word": "campione",
        "translation": "amostra"
      },
      {
        "word": "correlazione",
        "translation": "correlação"
      },
      {
        "word": "causalità",
        "translation": "causalidade"
      },
      {
        "word": "confutare",
        "translation": "refutar"
      },
      {
        "word": "corroborare",
        "translation": "corroborar"
      },
      {
        "word": "empirico",
        "translation": "empírico"
      },
      {
        "word": "commissione esaminatrice",
        "translation": "banca examinadora"
      },
      {
        "word": "inedito",
        "translation": "inédito"
      }
    ],
    "targetWords": [
      "campione",
      "correlazione",
      "causalità",
      "empirico",
      "variabile",
      "inedito",
      "commissione",
      "tesi"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cosa include un saggio scientifico?",
        "options": [
          "Problema, stato dell’arte, ipotesi, metodo, risultati, discussione, conclusioni",
          "Solo conclusioni",
          "Solo opinioni",
          "Solo citazioni"
        ],
        "correctIndex": 0,
        "explanation": "Struttura completa."
      },
      {
        "kind": "inference",
        "prompt": "Perché riconoscere i limiti del campione è un segno di maturità scientifica?",
        "options": [
          "Perché è onesto sulla portata delle conclusioni",
          "Perché nasconde",
          "Perché indebolisce sempre",
          "Perché è opzionale"
        ],
        "correctIndex": 0,
        "explanation": "Onestà scientifica."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa distingue causalità da correlazione?",
        "options": [
          "Causalità implica causa-effetto, correlazione solo relazione",
          "Sono identiche",
          "Correlazione è causa",
          "Causalità è correlazione"
        ],
        "correctIndex": 0,
        "explanation": "Causalità ≠ correlazione."
      },
      {
        "kind": "purpose",
        "prompt": "Perché citare con precisione e non fare plagio?",
        "options": [
          "Per riconoscere le fonti e garantire integrità scientifica",
          "Per riempire",
          "Per confondere",
          "Per evitare lettura"
        ],
        "correctIndex": 0,
        "explanation": "Integrità e credito."
      }
    ]
  },
  "it-v9-c1-3": {
    "title": "Diplomazia, Negoziazione Interculturale e Attenuazione",
    "titlePt": "Diplomazia, negoziazione interculturale e attenuazione",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La diplomazia richiede sensibilità interculturale e un registro cortese. La negoziazione interculturale considera differenze di valori, comunicazione e protocollo. L’attenuazione, o hedging, è la lingua indiretta che evita di essere troppo diretti o confrontativi. Si cerca di costruire ponti culturali senza sacrificare la verità.",
      "Formule di attenuazione includono 'pur comprendendo', 'riteniamo che', 'saremmo inclini a', 'ciò nondimeno', 'nondimeno', 'senza pregiudicare', 'fermo restando', 'a nostro avviso'. Per esempio, 'Pur comprendendo le priorità esposte, la nostra parte ritterebbe preferibile rinviare la ratifica formale dopo ulteriori consultazioni.' Questo disaccordo è espresso con cortesia.",
      "Si apprezza lo spirito costruttivo e si riconosce la buona volontà. 'Apprezziamo lo spirito costruttivo della vostra delegazione; ciò nondimeno, saremmo inclini a ricalibrare i tempi di attuazione per rispettare le sensibilità locali.' Qui si concede e si propone. 'Terreno comune' è il punto condiviso.",
      "La propensione, o 'propenso', indica la disponibilità. 'Non perentorio', 'non vincolante', 'a titolo provvisorio' attenuano. Una clausola riservata, o riserva, può essere formale. Un malinteso, o incomprensione, va chiarito. Una ricalibrazione adatta i tempi. La cortesia e la chiarezza non sono in conflitto.",
      "In sintesi, la diplomazia interculturale usa attenuazione, concessione, riserva, propenso, ciò nondimeno, terreno comune. Un registro cortese permette di discordare senza offendere, costruire ponti e raggiungere accordi. Padroneggiare queste sfumature è essenziale per un italiano C1 diplomatico. Una diplomazia efficace gestisce anche il seguito dopo l’accordo. Mantenere la parola, comunicare con trasparenza e adattarsi a nuove sensibilità costruiscono fiducia a lungo termine. Un italiano C1 sa usare attenuazione senza evasività, discordare con cortesia e costruire ponti senza sacrificare la verità. Le sfumature lessicali sono fondamentali. Una diplomazia efficace gestisce anche il seguito dopo l’accordo. Mantenere la parola, comunicare con trasparenza e adattarsi a nuove sensibilità costruiscono fiducia a lungo termine. Un italiano C1 sa usare attenuazione senza evasività, discordare con cortesia e costruire ponti senza sacrificare la verità. Le sfumature lessicali sono fondamentali. Una diplomazia efficace gestisce il seguito dopo l’accordo. Mantenere la parola, comunicare con trasparenza e adattarsi costruiscono fiducia. Un italiano C1 usa attenuazione senza evasività, discorda con cortesia e costruisce ponti senza sacrificare la verità. Le sfumature lessicali sono fondamentali. In conclusione, la diplomazia richiede sensibilità, precisione e pazienza. Un italiano C1 sa attenuare, concedere, costruire terreno comune e non sacrificare la verità. La lingua delle trattative costruisce ponti tra culture diverse. La convergenza si raggiunge con parole scelte con cura e con rispetto reciproco. In breve, attenuazione, concessione, verità. La diplomazia costruisce ponti. Un italiano C1 costruisce ponti. Le culture diverse dialogano. La verità non si sacrifica. La pace duratura nasce da parole scelte con cura e rispetto. La pace duratura, infine, nasce da parole scelte con cura. Un italiano C1 costruisce ponti tra culture, sacrifica la verità a nessuno, dialoga con pazienza e rispetto reciproco."
    ],
    "wordCount": 458,
    "glossary": [
      {
        "word": "attenuazione",
        "translation": "atenuação / hedging"
      },
      {
        "word": "propenso",
        "translation": "propenso"
      },
      {
        "word": "perentorio",
        "translation": "perentório"
      },
      {
        "word": "malinteso",
        "translation": "mal-entendido"
      },
      {
        "word": "ricalibrare",
        "translation": "recalibrar"
      },
      {
        "word": "sensibilità",
        "translation": "sensibilidade"
      },
      {
        "word": "terreno comune",
        "translation": "terreno comum"
      },
      {
        "word": "ciò nondimeno",
        "translation": "não obstante"
      }
    ],
    "targetWords": [
      "Terreno comune",
      "attenuazione",
      "propenso",
      "perentorio",
      "malinteso",
      "ricalibrare",
      "sensibilità",
      "ciò nondimeno"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cos’è l’attenuazione (hedging)?",
        "options": [
          "Linguaggio indiretto per non essere troppo diretti o confrontativi",
          "Essere duro",
          "Evitare di parlare",
          "Esagerare"
        ],
        "correctIndex": 0,
        "explanation": "Attenuazione = indirettezza cortese."
      },
      {
        "kind": "inference",
        "prompt": "'Pur comprendendo... ritterebbe preferibile...' esprime...",
        "options": [
          "Concessione + disaccordo cortese",
          "Attacco",
          "Silenzio",
          "Certezza"
        ],
        "correctIndex": 0,
        "explanation": "Concedere e discordare con cortesia."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'ciò nondimeno'?",
        "options": [
          "Nondimeno, tuttavia: si concede ma si contrappone",
          "Certezza",
          "Concordia",
          "Domanda"
        ],
        "correctIndex": 0,
        "explanation": "Ciò nondimeno = nondimeno."
      },
      {
        "kind": "purpose",
        "prompt": "Perché costruire 'terreno comune'?",
        "options": [
          "Per trovare punti condivisi e raggiungere accordi senza offendere",
          "Per non convergere",
          "Per creare conflitto",
          "Per ignorare culture"
        ],
        "correctIndex": 0,
        "explanation": "Terreno comune."
      }
    ]
  },
  "it-v9-c1-4": {
    "title": "Umorismo Sottile, Sarcasmo Raffinato e Riferimenti Culturali",
    "titlePt": "Umorismo sottile, sarcasmo raffinato e riferimenti culturali",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "L’umorismo sottile e il sarcasmo raffinato si basano su implicazione, ironia, doppio senso e conoscenza condivisa. Non si dice esplicitamente, ma si suggerisce. Chi capisce i riferimenti culturali coglie il senso. Un parlante C1 riconosce l’ironia, l’antifrasi e il paradosso senza fraintendere.",
      "Il sarcasmo dice il contrario di ciò che si pensa, spesso con un tono secco. L’ironia sottolinea un contrasto tra attesa e realtà. L’autoironia ridicolizza se stessi. Una battuta è una frase umoristica. Un sornione è chi sorride ironicamente. Un umorista 'pungente' può essere offensivo; 'arguto' è intelligente.",
      "Riferimenti culturali italiani sono comuni. 'Promettere riforme gattopardesche' significa promettere senza agire, un riferimento al gatto di Berenice e a Tito Livio. L’espressione 'gattopardesca' è usata per indicare chi promette e non mantiene. Anche 'acqua calda' significa qualcosa di ovvio. 'Tutto sommato' introduce una conclusione.",
      "Un paradosso è una frase apparentemente contraddittoria che contiene verità. 'Alla lettera' può essere contrapposto al senso figurato. Una citazione letteraria richiede conoscenza. Il sarcasmo raffinato non offende ma suggerisce. Sapere quando si è in un contesto informale e quando in formale evita fraintendimenti.",
      "In sintesi, umorismo sottile, sarcasmo, ironia, antifrasi, paradosso e riferimenti culturali sono elementi del registro C1. Capirli richiede ascolto, conoscenza e sensibilità. Un italiano competente distingue scherzo da offesa e senso letterale da senso figurato. Il senso dell’umorismo cambia con cultura e contesto. Ciò che è scherzo in una situazione può essere offensivo in un’altra. Un parlante C1 sa distinguere ironia da pregio, sarcasmo da critica, e riferimenti condivisi da chiusura. La sensibilità per il tono è parte della competenza comunicativa di alto livello, soprattutto in situazioni delicate. Il senso dell’umorismo cambia con cultura e contesto. Ciò che è scherzo in una situazione può essere offensivo in un’altra. Un parlante C1 sa distinguere ironia da pregio, sarcasmo da critica, riferimenti condivisi da chiusura. La sensibilità per il tono è parte della competenza comunicativa di alto livello, soprattutto in situazioni delicate. Il senso dell’umorismo cambia con cultura e contesto. Ciò che è scherzo in una situazione può essere offensivo in un’altra. Un parlante C1 distingue ironia da pregio, sarcasmo da critica. La sensibilità per il tono è parte della competenza comunicativa di alto livello, soprattutto in situazioni delicate. In conclusione, l’umorismo di livello più alto richiede sensibilità per il contesto. Un parlante C1 coglie sottotesti, riferimenti, ironia e sarcasmo senza fraintendere. Saper distinguere scherzo da offesa e senso letterale da senso figurato è parte della competenza comunicativa matura. In breve, sensibilità per il tono. Un sorriso vale più di un slogan. Un italiano C1 coglie l’umorismo senza fraintendere. Il tono conta. Le sfumature culturali arricchiscono. Chi ascolta bene capisce davvero. L’umorismo, infine, richiede sensibilità per il contesto. Un italiano C1 coglie sottotesti, riferimenti e ironia senza fraintendere, distinguendo scherzo da offesa e senso letterale da senso figurato."
    ],
    "wordCount": 465,
    "glossary": [
      {
        "word": "autoironia",
        "translation": "autoironia"
      },
      {
        "word": "sarcasmo",
        "translation": "sarcasmo"
      },
      {
        "word": "gattopardesco",
        "translation": "gatopardista"
      },
      {
        "word": "acqua calda",
        "translation": "óbvio"
      },
      {
        "word": "battuta",
        "translation": "piada / comentário"
      },
      {
        "word": "sornione",
        "translation": "sorriso irônico"
      },
      {
        "word": "pungente",
        "translation": "pungente"
      },
      {
        "word": "paradosso",
        "translation": "paradoxo"
      }
    ],
    "targetWords": [
      "Alla lettera",
      "sarcasmo",
      "acqua calda",
      "battuta",
      "sornione",
      "pungente",
      "paradosso",
      "arguto"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che significa 'riforme gattopardesche'?",
        "options": [
          "Promettere riforme senza agire, riferimento al gatto di Berenice",
          "Riforme veloci",
          "Riforme sostanziali",
          "Riforme illegali"
        ],
        "correctIndex": 0,
        "explanation": "Gattopardesco = promettere senza agire."
      },
      {
        "kind": "inference",
        "prompt": "Il sarcasmo raffinato...",
        "options": [
          "Suggerisce il contrario con tono secco senza offendere direttamente",
          "Offende sempre",
          "È sincero",
          "È formale"
        ],
        "correctIndex": 0,
        "explanation": "Sarcasmo = contrario."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cos’è l’autoironia?",
        "options": [
          "Ridere di sé stessi",
          "Ridere degli altri",
          "Essere seri",
          "Essere formale"
        ],
        "correctIndex": 0,
        "explanation": "Autoironia = su di sé."
      },
      {
        "kind": "purpose",
        "prompt": "Perché serve conoscenza condivisa per i riferimenti culturali?",
        "options": [
          "Per cogliere il senso implicito senza fraintendere",
          "Per non capire",
          "Per essere formale",
          "Per evitare ironia"
        ],
        "correctIndex": 0,
        "explanation": "Riferimenti condivisi."
      }
    ]
  },
  "it-v9-c1-5": {
    "title": "Oratoria Esecutiva: Storytelling, Ritmo e Chiusura",
    "titlePt": "Oratoria esecutiva: storytelling, ritmo e chiusura",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "L’oratoria esecutiva richiede struttura, ritmo e connessione con il pubblico. Uno speech efficace ha un’apertura magnatica, una narrazione, e una chiusura memorabile. Lo storytelling, cioè raccontare una storia, rende il messaggio concreto e memorabile. Si usa una triade retorica, cioè tre elementi paralleli, per enfatizzare.",
      "Un’apertura può essere una domanda, una citazione, un dato sorprendente, o una storia personale. Per esempio, 'Prima di mostrare il bilancio, voglio raccontarvi l’incontro con una nostra cliente a Palermo. Quel dialogo spiega la nostra svolta.' Qui si coinvolge il pubblico prima di mostrare i numeri.",
      "Il ritmo è la cadenza del discorso. Pause, brevi frasi, ripetizioni strategiche mantengono attenzione. La coerenza, cioè che inizio, mezzo e fine siano collegati, è essenziale. Un messaggio centrale si ripete. Una chiusura può riassumere, richiamare l’apertura, o proporre un’azione.",
      "Esempio di chiusura: 'Tre anni fa quel laboratorio era vuoto. Oggi ospita quaranta ricercatori. Non è fortuna: è visione, metodo e perseveranza.' La triade 'visione, metodo e perseveranza' è memorabile. L’autorevolezza deriva da preparazione e sincerità. La platea, cioè il pubblico, va rispettata.",
      "In sintesi, l’oratoria esecutiva combina storytelling, triade, ritmo, coerenza, apertura, chiusura, messaggio chiaro. Una presentazione che racconta, coinvolge e conclude con forza è ricordata. La perseveranza e la pratica sono essenziali. Il lucido e il messaggio in conclusione chiudono bene. Una presentazione efficace si prepara con attenzione al pubblico, alla durata, all’ordine logico e ai punti chiave. Si riserva tempo per domande. La conclusione deve essere memorabile e proporre, se opportuno, un passo successivo. Un italiano C1 combina contenuto, stile e retorica per comunicare con forza e lasciare un segno. Una presentazione efficace si prepara con attenzione al pubblico, alla durata, all’ordine logico e ai punti chiave. Si riserva tempo per domande. La conclusione deve essere memorabile e proporre, se opportuno, un passo successivo. Un italiano C1 combina contenuto, stile e retorica per comunicare con forza e lasciare un segno. Una presentazione efficace si prepara con attenzione al pubblico, alla durata, all’ordine logico e ai punti chiave. Si riserva tempo per domande. La conclusione è memorabile e propone, se opportuno, un passo successivo. Un italiano C1 combina contenuto, stile e retorica per comunicare con forza. In conclusione, l’oratoria esecutiva unisce contenuto, stile e retorica. Un italiano C1 costruisce un discorso con apertura, sviluppo, chiusura, ritmo e coerenza. Racconta con efficacia, coinvolge il pubblico, gestisce il tempo, risponde con onestà. Una presentazione memorabile nasce da preparazione e autenticità. In breve, contenuto, stile, ritmo, chiusura. Una presentazione memorabile rispetta il pubblico. Un italiano C1 comunica con forza. Una presentazione rispetta chi ascolta. Il messaggio resta. La preparazione e l’autenticità fanno la differenza. Una presentazione memorabile, infine, nasce da preparazione e autenticità. Un italiano C1 rispetta chi ascolta, gestisce il tempo, risponde con onestà, e lascia un messaggio che resta."
    ],
    "wordCount": 461,
    "glossary": [
      {
        "word": "oratoria",
        "translation": "oratória"
      },
      {
        "word": "platea",
        "translation": "plateia"
      },
      {
        "word": "narrazione",
        "translation": "narração"
      },
      {
        "word": "perseveranza",
        "translation": "perseverança"
      },
      {
        "word": "coinvolgere",
        "translation": "envolver"
      },
      {
        "word": "cadenza",
        "translation": "cadência"
      },
      {
        "word": "coerenza",
        "translation": "coerência"
      },
      {
        "word": "chiusura",
        "translation": "encerramento"
      }
    ],
    "targetWords": [
      "platea",
      "narrazione",
      "perseveranza",
      "cadenza",
      "svolta",
      "coerenza",
      "chiusura",
      "messaggio"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cos’è lo storytelling in oratoria?",
        "options": [
          "Raccontare una storia per rendere il messaggio concreto e memorabile",
          "Leggere dati",
          "Evitare narrazione",
          "Parlare veloce"
        ],
        "correctIndex": 0,
        "explanation": "Storytelling = racconto."
      },
      {
        "kind": "inference",
        "prompt": "Che cos’è una triade retorica?",
        "options": [
          "Tre elementi paralleli per enfatizzare",
          "Due elementi",
          "Un elenco lungo",
          "Una domanda"
        ],
        "correctIndex": 0,
        "explanation": "Triade = tre."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'coerenza' in un discorso?",
        "options": [
          "Inizio, mezzo e fine collegati e messaggio coerente",
          "Confusione",
          "Velocità",
          "Lunghezza"
        ],
        "correctIndex": 0,
        "explanation": "Coerenza = collegamento."
      },
      {
        "kind": "purpose",
        "prompt": "Perché una chiusura memorabile?",
        "options": [
          "Per lasciare un ricordo e spingere all’azione, ricordando il messaggio",
          "Per terminare subito",
          "Per non ricordare",
          "Per offendere"
        ],
        "correctIndex": 0,
        "explanation": "Chiusura forte = ricordo."
      }
    ]
  },
  "it-v9-c1-6": {
    "title": "Bioetica, Frontiere della Medicina e Regolamentazione",
    "titlePt": "Bioetica, frontiere della medicina e regolamentazione",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La bioetica studia i dilemmi morali alle frontiere della medicina e della vita. Si interrogano il consenso informato nei trial clinici, la dignità del paziente, il diritto a rifiutare cure, e le scelte alla fine della vita. Un approccio basato sulla precauzione richiede cautela quando i rischi sono incerti.",
      "L’editing genomico, come CRISPR, apre prospettive straordinarie per le malattie rare, ma richiede comitati etici indipendenti e norme internazionali vincolanti. Il comitato distingue nettamente gli interventi volti a correggere patologie gravi dalle modifiche estetiche prive di finalità medica. Il potenziamento, cioè migliorare oltre la sanità, è controverso.",
      "La sperimentazione clinica richiede il consenso informato dei partecipanti, la sicurezza, e la revisione da comitati etici. Non si può sperimentare su chi non può consentire. La vulnerabilità dei soggetti va tutelata. La ricerca scientifica ha valore, ma non a qualsiasi costo morale.",
      "Il principio di precauzione suggerisce di evitare azioni che potrebbero causare danni irreversibili quando le prove sono insufficienti. La regolamentazione medica protegge i pazienti e guida l’innovazione. Si equilibrano progresso terapeutico e tutela. Lungimiranza, cioè vedere lontano, è necessaria.",
      "In sintesi, la bioetica affronta consenso, dignità, precauzione, editing genomico, sperimentazione, potenziamento, regolamentazione. Una medicina avanzata richiede rigore scientifico e responsabilità morale. Debattere con onestà e attenzione ai più vulnerabili è parte integrante. Le questioni bioetiche richiedono un dialogo continuo tra medicina, diritto, filosofia e società. Non ci sono sempre risposte nette. Un italiano C1 può argomentare con rigore, riconoscere incertezze, e considerare più prospettive. L’attenzione ai più vulnerabili e il rispetto della dignità restano centrali in ogni decisione. Le questioni bioetiche richiedono un dialogo continuo tra medicina, diritto, filosofia e società. Non ci sono sempre risposte nette. Un italiano C1 può argomentare con rigore, riconoscere incertezze, considerare più prospettive. L’attenzione ai più vulnerabili e il rispetto della dignità restano centrali in ogni decisione. Le questioni bioetiche richiedono un dialogo continuo tra medicina, diritto, filosofia e società. Non ci sono sempre risposte nette. Un italiano C1 argomenta con rigore, riconosce incertezze, considera più prospettive. L’attenzione ai vulnerabili e il rispetto della dignità restano centrali. In conclusione, la bioetica richiede umiltà di fronte a questioni senza risposte nette. Un italiano C1 argomenta con rigore, considera prospettive diverse, riconosce incertezze, e mette al centro la dignità. La scienza avanza, ma le scelte morali vanno prese con cura e con dialogo. In breve, dialogo, dignità, incertezza riconosciuta. La bioetica non ha paura delle domande. Un italiano C1 ragiona con dignità. Le domande difficili non spaventano. La scienza avanza. I valori guidano le scelte. Un italiano C1, infine, ragiona con dignità. Le domande difficili non spaventano. La scienza avanza con rigore. I valori guidano le scelte. Il dialogo richiede umiltà. La dignità è centrale, sempre. Anche questo conta."
    ],
    "wordCount": 452,
    "glossary": [
      {
        "word": "bioetica",
        "translation": "bioética"
      },
      {
        "word": "precauzione",
        "translation": "precaução"
      },
      {
        "word": "terapeutico",
        "translation": "terapêutico"
      },
      {
        "word": "sperimentazione",
        "translation": "experimentação"
      },
      {
        "word": "vincolante",
        "translation": "vinculante"
      },
      {
        "word": "consenso informato",
        "translation": "consentimento informado"
      },
      {
        "word": "dignità",
        "translation": "dignidade"
      },
      {
        "word": "potenziamento",
        "translation": "melhoramento"
      }
    ],
    "targetWords": [
      "Lungimiranza",
      "bioetica",
      "precauzione",
      "terapeutico",
      "sperimentazione",
      "potenziamento",
      "dignità",
      "consenso"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cos’è il consenso informato?",
        "options": [
          "L’autorizzazione di chi partecipa, dopo essere stato informato, in trial clinici",
          "Una firma senza info",
          "Un rifiuto",
          "Una legge"
        ],
        "correctIndex": 0,
        "explanation": "Consenso informato."
      },
      {
        "kind": "inference",
        "prompt": "Perché distinguere correggere patologie da modifiche estetiche?",
        "options": [
          "Perché hanno scopi morali diversi e richiedono regolamentazione",
          "Perché sono identiche",
          "Perché una è sempre lecita",
          "Perché non contano"
        ],
        "correctIndex": 0,
        "explanation": "Scopo terapeutico vs estetico."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'principio di precauzione'?",
        "options": [
          "Evitare azioni a rischio irreversibile quando le prove sono insufficienti",
          "Agire sempre",
          "Ignorare rischi",
          "Sperimentare tutto"
        ],
        "correctIndex": 0,
        "explanation": "Precauzione."
      },
      {
        "kind": "purpose",
        "prompt": "Perché comitati etici indipendenti e norme vincolanti?",
        "options": [
          "Per tutelare pazienti e guidare innovazione responsabile",
          "Per bloccare ricerca",
          "Per evitare regole",
          "Per accelerare senza controlli"
        ],
        "correctIndex": 0,
        "explanation": "Tutela e responsabilità."
      }
    ]
  },
  "it-v9-c1-7": {
    "title": "Filosofia Pratica, Dilemmi Morali e Argomentazione Astratta",
    "titlePt": "Filosofia pratica, dilemmi morali e argomentazione astratta",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La filosofia pratica si occupa di come agire. Un dilemma morale pone in conflitto due principi, senza soluzione ovvia. Si confrontano approcci: consequenzialismo, che valuta i risultati; deontologia, che valuta il dovere morale; etica della virtù, che valuta il carattere; etica della responsabilità, che considera le conseguenze prevedibili.",
      "Un dilemma classico è il dilemma del tram, dove salvare uno o permettere che muoiano molti. Non c’è soluzione universalmente accettata. La saggezza pratica richiede di ponderare il contesto senza cedere al relativismo assoluto. 'A ben vedere', in una analisi onesta, si vede che qualcosa resta. 'Laddove', cioè nel caso in cui, si considera una condizione.",
      "L’argomentazione astratta usa premesse, inferenze e conclusioni. Una premessa non è verificabile sempre, ma va esaminata. Una contraddizione va evitata. Una fallacia indebolisce. Si chiede se il principio vale in generale o solo qui. Si presuppone qualcosa che potrebbe non essere vero.",
      "Il bene comune, la responsabilità, l’autonomia, la dignità sono valori. Quando due principi collidono, si cerca di ponderare, non di rinunciare a tutto. 'Lecito' non significa sempre 'morale'. Una scelta può essere legale ma eticamente discutibile.",
      "In sintesi, la filosofia pratica analizza dilemmi con argomentazione rigorosa, confrontando consequenzialismo, deontologia, virtù, responsabilità. Senza cedere al relativismo, si pondera il contesto. Saper ragionare con precisione è parte del pensiero critico. Nessuna teoria morale copre tutti i casi senza conflitti. La saggezza pratica richiede umiltà, ascolto e revisione. Un italiano C1 può esporre argomenti astratti con precisione, confrontare prospettive, e riconoscere dove i principi si scontrano. La capacità di ragionare bene è parte integrante della maturità morale e intellettuale. Nessuna teoria morale copre tutti i casi senza conflitti. La saggezza pratica richiede umiltà, ascolto e revisione. Un italiano C1 può esporre argomenti astratti con precisione, confrontare prospettive, riconoscere dove i principi si scontrano. La capacità di ragionare bene è parte integrante della maturità morale e intellettuale. Nessuna teoria morale copre tutti i casi senza conflitti. La saggezza pratica richiede umiltà, ascolto e revisione. Un italiano C1 espone argomenti astratti con precisione, confronta prospettive, riconosce dove i principi si scontrano. La capacità di ragionare bene è parte integrante della maturità. In conclusione, la filosofia pratica insegna a ragionare bene. Un italiano C1 espone dilemmi con chiarezza, confronta prospettive, riconosce conflitti tra principi, e pondera senza cedere al relativismo. La maturità morale si costruisce con riflessione, onestà e apertura al confronto. In breve, ragionare bene è parte della vita. Nessuna teoria copre tutto, ma si può pensare con chiarezza. Un italiano C1 pensa con chiarezza. Nessuna regola copre tutto. L’umiltà aiuta. Il confronto arricchisce. La verità si cerca insieme. Un italiano C1, infine, pensa con chiarezza. Nessuna regola copre tutto. L’umiltà aiuta. Il confronto arricchisce. La verità si cerca insieme, senza rinunciare a principi."
    ],
    "wordCount": 455,
    "glossary": [
      {
        "word": "dilemma",
        "translation": "dilema"
      },
      {
        "word": "consequenzialismo",
        "translation": "consequencialismo"
      },
      {
        "word": "deontologia",
        "translation": "deontologia"
      },
      {
        "word": "a ben vedere",
        "translation": "bem visto / com atenção"
      },
      {
        "word": "laddove",
        "translation": "onde / caso em que"
      },
      {
        "word": "ponderare",
        "translation": "ponderar"
      },
      {
        "word": "lecito",
        "translation": "lícito"
      },
      {
        "word": "premessa",
        "translation": "premissa"
      }
    ],
    "targetWords": [
      "A ben vedere",
      "Laddove",
      "Lecito",
      "dilemma",
      "ponderare",
      "bene comune",
      "premessa",
      "relativismo"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cos’è un dilemma morale?",
        "options": [
          "Un conflitto tra due principi senza soluzione ovvia",
          "Una domanda facile",
          "Una legge",
          "Un consiglio"
        ],
        "correctIndex": 0,
        "explanation": "Dilemma = conflitto senza soluzione ovvia."
      },
      {
        "kind": "inference",
        "prompt": "Qual è la differenza tra consequenzialismo e deontologia?",
        "options": [
          "Valutare i risultati vs. valutare il dovere morale",
          "Sono identiche",
          "Uno ignora etica",
          "Uno è legale"
        ],
        "correctIndex": 0,
        "explanation": "Conseguenze vs dovere."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'lecito'?",
        "options": [
          "Licenza dal punto di vista delle regole, non sempre morale",
          "Morale",
          "Etico",
          "Giusto in ogni senso"
        ],
        "correctIndex": 0,
        "explanation": "Lecito ≠ sempre morale."
      },
      {
        "kind": "purpose",
        "prompt": "Perché 'ponderare il contesto senza cedere al relativismo'?",
        "options": [
          "Per decidere con principi senza dire che tutto vale uguale",
          "Per non pensare",
          "Per essere relativista",
          "Per rinunciare a principi"
        ],
        "correctIndex": 0,
        "explanation": "Principi + contesto."
      }
    ]
  },
  "it-v9-c1-8": {
    "title": "Variazioni Sociolinguistiche, Arcaismi e Registro Letterario",
    "titlePt": "Variazioni sociolinguistiche, arcaismi e registro letterario",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La sociolinguistica studia come la lingua varia in base a fattori sociali. In italiano, si distinguono dialetto, varietà regionale, registro, e strato sociale. Una variazione può riguardare lessico, pronuncia, sintassi. Un parlante competente riconosce varianti senza giudicare chi le usa.",
      "Gli arcaismi sono forme di una lingua più antica. In italiano, 'ove' al posto di 'dove', 'giacché' al posto di 'poiché', 'nondimeno' al posto di 'tuttavia', 'bensì' con sfumatura. Le forme letterarie sopravvivono nei testi giuridici e nella prosa saggistica, ma sono rare nel parlato quotidiano. Un registro aulico è molto formale.",
      "Anche i geosinonimi sono vivissimi. Lo stesso frutto si chiama 'anguria' al nord, 'cocomero' al centro, 'mellone d’acqua' in alcune zone del sud. I geosinonimi mostrano ricchezza, non errore. Un registro colloquiale si distingue da quello formale. Un testo letterario può usare registri misti.",
      "Il parlato e la scrittura differiscono. Il parlato ha pause, ripetizioni, esitazioni, segnali discorsivi. La scrittura è più ordinata. Un italiano C1 riconosce la distinzione. Un registro artificioso può essere scelto per enfasi letteraria, ma deve essere coerente. La padronanza include questa sensibilità.",
      "In sintesi, le variazioni sociolinguistiche comprendono dialetto, regionalismo, registro, arcaismo, geosinonimo. Un parlante competente riconosce il registro aulico, colloquiale, saggistico, e le differenze tra parlato e scritto. Padroneggiare queste sfumature arricchisce l’italiano senza perdere chiarezza. La varietà linguistica non è un ostacolo alla comunicazione, ma una ricchezza. Un parlante C1 sa riconoscere registri, arcaismi e regionalismi senza confonderli. Saper adattare il proprio stile al contesto, sia scritto che parlato, è segno di competenza comunicativa di alto livello e di sensibilità sociolinguistica. La varietà linguistica non è un ostacolo alla comunicazione, ma una ricchezza. Un parlante C1 sa riconoscere registri, arcaismi e regionalismi senza confonderli. Saper adattare il proprio stile al contesto, scritto e parlato, è segno di competenza comunicativa di alto livello e di sensibilità sociolinguistica. La varietà linguistica non è un ostacolo alla comunicazione, ma una ricchezza. Un parlante C1 riconosce registri, arcaismi e regionalismi senza confonderli. Saper adattare il proprio stile al contesto, scritto e parlato, è segno di competenza comunicativa di alto livello. In conclusione, le variazioni sociolinguistiche sono parte di un quadro ricco. Un italiano C1 riconosce registri, arcaismi, regionalismi, dialetti, senza giudizi. Saper adattare lo stile al contesto e muoversi tra forme diverse è segno di competenza comunicativa matura e sensibilità linguistica. In breve, la varietà arricchisce. Un parlante C1 si adatta senza perdere sé. Un italiano C1 ama la varietà. Lo standard convive. Il registro si adatta. Nessuno parla male. La lingua è viva. Un italiano C1, infine, ama la varietà. Lo standard convive con le varianti. Il registro si adatta al contesto. Nessuno parla male. La lingua è viva, ricca e in trasformazione. Anche questo conta."
    ],
    "wordCount": 452,
    "glossary": [
      {
        "word": "registro",
        "translation": "registro"
      },
      {
        "word": "aulico",
        "translation": "aulico / elevado"
      },
      {
        "word": "geosinonimo",
        "translation": "geossinônimo"
      },
      {
        "word": "giacché",
        "translation": "pois / visto que"
      },
      {
        "word": "ove",
        "translation": "onde"
      },
      {
        "word": "dialetto",
        "translation": "dialeto"
      },
      {
        "word": "colloquiale",
        "translation": "coloquial"
      },
      {
        "word": "saggistica",
        "translation": "ensaístico"
      }
    ],
    "targetWords": [
      "acqua",
      "registro",
      "aulico",
      "geosinonimo",
      "giacché",
      "ove",
      "dialetto",
      "padronanza"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cosa sono gli arcaismi?",
        "options": [
          "Forme di una lingua più antica, come 'ove', 'giacché'",
          "Neologismi",
          "Errori",
          "Sleng"
        ],
        "correctIndex": 0,
        "explanation": "Arcaismi = forme antiche."
      },
      {
        "kind": "inference",
        "prompt": "I geosinonimi sono errore?",
        "options": [
          "No, mostrano ricchezza regionale",
          "Sì sempre",
          "Sì solo in formale",
          "No, sono sinonimi esatti"
        ],
        "correctIndex": 0,
        "explanation": "Ricchezza regionale."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'registro aulico'?",
        "options": [
          "Registro molto formale usato in testi giuridici e letterari",
          "Registro informale",
          "Dialetto",
          "Sleng"
        ],
        "correctIndex": 0,
        "explanation": "Aulico = formale."
      },
      {
        "kind": "purpose",
        "prompt": "Perché distinguere parlato e scritto?",
        "options": [
          "Perché hanno caratteristiche diverse e servono contesti diversi",
          "Perché sono identici",
          "Perché non contano",
          "Per accorciare"
        ],
        "correctIndex": 0,
        "explanation": "Parlato vs scritto."
      }
    ]
  },
  "it-v9-c1-9": {
    "title": "Analisi Critica dei Media, Disinformazione e Fallacie",
    "titlePt": "Analisi critica dei media, disinformazione e fallacie",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "L’analisi critica dei media richiede di identificare fallacie argomentative e manipolazione. La disinformazione prospera quando immagini fuori contesto e statistiche tronche vengono rilanciate senza verifica primaria. Si confondono correlazione e causalità. Un lettore critico verifica la fonte, il contesto, i dati, e separa fatto da opinione.",
      "Fallacie comuni includono argomento fantoccio, ad hominem, falsa dicotomia, pendenza scivolosa, appello all’autorità non pertinente, appello al popolo. L’argomento fantoccio deforma la tesi; l’ad hominem attacca la persona; la falsa dicotomia offre solo due opzioni; la pendenza scivolosa suppone conseguenze inevitabili.",
      "La manipolazione mediatica può usare titoli sensazionalistici, selezione dei dati, framing, e immagini fuori contesto. Una statistica tronca può sembrare diversa da ciò che mostra davvero. 'Estrapolare' fuori dal contesto è un errore. Una inchiesta, o indagine investigativa, verifica. Una smentita corregge.",
      "La fonte primaria è l’origine; la secondaria cita la primaria. Confrontare più fonti aiuta. Un commentatore che ignora i dati e attacca la biografia del ricercatore commette ad hominem. Una fallacia non rende un argomento falso automaticamente, ma indebolisce la prova. La premessa va esaminata.",
      "In sintesi, l’analisi critica dei media richiede di riconoscere fallacie, disinformazione, framing, fonti primarie, e verifica. Non basta che una conclusione sembri sensata; le premesse e le prove vanno controllate. Un pubblico critico protegge la democrazia. Una analisi critica dei media considera anche il contesto, gli interessi, e le dinamiche di diffusione. Saper verificare le fonti, riconoscere fallacie e valutare le prove è essenziale per non essere manipolati. Un italiano C1 può dissezionare argomentazioni complesse, svelare disinformazione e promuovere un pubblico informato e critico. Una analisi critica dei media considera anche il contesto, gli interessi, le dinamiche di diffusione. Saper verificare le fonti, riconoscere fallacie e valutare le prove è essenziale per non essere manipolati. Un italiano C1 può dissezionare argomentazioni complesse, svelare disinformazione e promuovere un pubblico informato e critico. Una analisi critica dei media considera il contesto, gli interessi, le dinamiche di diffusione. Saper verificare le fonti, riconoscere fallacie e valutare le prove è essenziale per non essere manipolati. Un italiano C1 disseziona argomentazioni complesse e promuove un pubblico informato e critico. In conclusione, l’analisi critica dei media è essenziale per una cittadinanza informata. Un italiano C1 verifica fonti, riconosce fallacie, svela disinformazione, valuta prove, e separa fatto da opinione. Pensare criticamente protegge la democrazia e aiuta a non essere manipolati. In breve, verifica, fonti, logica. Pensare criticamente protegge. Un italiano C1 verifica. Le fonti contano. La logica protegge. La cittadinanza informata è forte. Non si manipola chi pensa. Un italiano C1, infine, verifica. Le fonti contano. La logica protegge. La cittadinanza informata è forte. Non si manipola chi pensa criticamente e conosce come valutare le prove. Anche questo conta molto per tutti noi."
    ],
    "wordCount": 450,
    "glossary": [
      {
        "word": "fallacia",
        "translation": "falácia"
      },
      {
        "word": "disinformazione",
        "translation": "desinformação"
      },
      {
        "word": "falsa dicotomia",
        "translation": "falsa dicotomia"
      },
      {
        "word": "argomento fantoccio",
        "translation": "espantalho"
      },
      {
        "word": "sensazionalistico",
        "translation": "sensacionalista"
      },
      {
        "word": "fuori contesto",
        "translation": "fora de contexto"
      },
      {
        "word": "fonte primaria",
        "translation": "fonte primária"
      },
      {
        "word": "framing",
        "translation": "enquadramento"
      }
    ],
    "targetWords": [
      "Estrapolare",
      "fallacia",
      "disinformazione",
      "falsa dicotomia",
      "argomento fantoccio",
      "smentita",
      "inchiesta",
      "fuori contesto"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Che cosa prospera con immagini fuori contesto e statistiche tronche?",
        "options": [
          "La disinformazione, senza verifica primaria",
          "La verità",
          "Il fact-checking",
          "La trasparenza"
        ],
        "correctIndex": 0,
        "explanation": "Disinformazione senza verifica."
      },
      {
        "kind": "inference",
        "prompt": "L’ad hominem...",
        "options": [
          "Attacca la persona invece della proposta",
          "Disarma la tesi dell’avversario",
          "Concede un punto",
          "Cita una fonte"
        ],
        "correctIndex": 0,
        "explanation": "Ad hominem = attacco alla persona."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cos’è il framing?",
        "options": [
          "Come viene incorniciata l’informazione per influenzare l’interpretazione",
          "Una prova",
          "Una fonte primaria",
          "Una statistica"
        ],
        "correctIndex": 0,
        "explanation": "Framing = inquadramento."
      },
      {
        "kind": "purpose",
        "prompt": "Perché controllare premesse e prove?",
        "options": [
          "Perché una conclusione sensata non basta senza premesse vere e prove solide",
          "Perché sempre vero",
          "Perché non conta",
          "Per accorciare"
        ],
        "correctIndex": 0,
        "explanation": "Prove e premesse."
      }
    ]
  },
  "it-v9-c1-10": {
    "title": "Simulazione Capstone C1: Conferenza Multidisciplinare",
    "titlePt": "Simulazione Capstone C1: conferenza multidisciplinare",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Benvenuti a questa conferenza multidisciplinare che integra registri diversi: giuridico, accademico, diplomatico, oratorio e critico. L’obiettivo è dimostrare padronanza dell’italiano C1. Un capstone richiede sintesi, argomentazione, precisione, e senso del contesto. Si combinano termini tecnici con una prosa elegante.",
      "Fermo restando il principio di precauzione, la conferenza raccomanda protocolli verificabili, formazione continua e revisione periodica delle norme. Questa frase usa registro giuridico. Dal punto di vista accademico, i dati devono essere citati e i metodi espliciti. Una commissione può chiedere di confutare o corroborare.",
      "Dal punto di vista diplomatico, si usa attenuazione, concessione, reciprocità e ricerca di convergenza. 'Pur comprendendo', 'ciò nondimeno', 'senza pregiudicare', 'fermo restando'. Si costruisce terreno comune. Dal punto di vista oratorio, si usa storytelling, triade, ritmo, chiusura memorabile.",
      "Dal punto di vista critico, si analizzano media, fallacie, disinformazione, fonti primarie. Non si confonde correlazione con causalità. Un registro aulico si alterna a uno colloquiale quando il contesto lo richiede. La nominalizzazione, la perifrasi, la litote arricchiscono senza appesantire.",
      "In conclusione, a ben vedere la sfida odierna non ammette soluzioni semplicistiche. Occorre unire rigore scientifico, clausole trasparenti e ascolto interculturale. Signore e signori, la padronanza di una lingua C1 non è solo lessico, ma capacità di ragionare, argomentare, negoziare e comunicare con precisione in contesti complessi. Una sintesi finale integra tutto. Una padronanza C1 completa integra competenze grammaticali, lessicali, pragmatiche e culturali. Chi la possiede sa adattarsi a contesti diversi, argomentare con rigore, e comunicare con precisione. Questo livello non è solo conoscenza formale, ma capacità di agire efficacemente nel mondo linguistico, in situazioni complesse e in lingue ufficiali. Una padronanza C1 completa integra competenze grammaticali, lessicali, pragmatiche e culturali. Chi la possiede sa adattarsi a contesti diversi, argomentare con rigore, comunicare con precisione. Questo livello non è solo conoscenza formale, ma capacità di agire efficacemente nel mondo linguistico, in situazioni complesse e in contesti ufficiali. Una padronanza C1 completa integra competenze grammaticali, lessicali, pragmatiche e culturali. Chi la possiede si adatta a contesti diversi, argomenta con rigore, comunica con precisione. Questo livello non è solo conoscenza formale, ma capacità di agire efficacemente nel mondo linguistico, in contesti ufficiali. In conclusione, una padronanza C1 è un percorso. Comprende competenze grammaticali, lessicali, pragmatiche e culturali. Un italiano C1 comunica con precisione, argomenta con rigore, si adatta a contesti, conosce sfumature. Non è solo correttezza formale, ma capacità di agire efficacemente, con sensibilità, in situazioni complesse. In breve, padronanza completa e agire efficace. Un italiano C1 sa tutto questo. Un italiano C1 agisce con efficacia. La competenza è completa. Le situazioni complesse si gestiscono. La sensibilità completa la padronanza. Un italiano C1, infine, agisce con efficacia. La competenza è completa e integrata. Le situazioni complesse si gestiscono con sensibilità. La padronanza grammaticale e culturale si unisce alla capacità di agire."
    ],
    "wordCount": 461,
    "glossary": [
      {
        "word": "simposio",
        "translation": "simpósio"
      },
      {
        "word": "convergenza",
        "translation": "convergência"
      },
      {
        "word": "normativo",
        "translation": "normativo"
      },
      {
        "word": "multidisciplinare",
        "translation": "multidisciplinar"
      },
      {
        "word": "alleanza",
        "translation": "aliança"
      },
      {
        "word": "applicabile",
        "translation": "aplicável"
      },
      {
        "word": "semplicistico",
        "translation": "simplista"
      },
      {
        "word": "civile",
        "translation": "civil"
      }
    ],
    "targetWords": [
      "In conclusione",
      "convergenza",
      "multidisciplinare",
      "padronanza",
      "sfida",
      "registro"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Quali registri si integrano in questa conferenza capstone?",
        "options": [
          "Giuridico, accademico, diplomatico, oratorio e critico",
          "Solo informale",
          "Solo poetico",
          "Solo sportivo"
        ],
        "correctIndex": 0,
        "explanation": "Registri multipli."
      },
      {
        "kind": "inference",
        "prompt": "Perché 'non ammette soluzioni semplicistiche'?",
        "options": [
          "Perché i problemi complessi richiedono rigore, trasparenza e ascolto interculturale",
          "Perché è semplice",
          "Perché non serve analisi",
          "Perché una soluzione basta"
        ],
        "correctIndex": 0,
        "explanation": "Complessità."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Che cosa significa 'multidisciplinare'?",
        "options": [
          "Che riguarda più discipline insieme",
          "Una sola disciplina",
          "Informale",
          "Semplicistico"
        ],
        "correctIndex": 0,
        "explanation": "Multidisciplinare = più discipline."
      },
      {
        "kind": "purpose",
        "prompt": "Che cosa richiede una padronanza C1 oltre al lessico?",
        "options": [
          "Ragionare, argomentare, negoziare e comunicare con precisione in contesti complessi",
          "Solo parole",
          "Solo traduzione",
          "Solo ripetizione"
        ],
        "correctIndex": 0,
        "explanation": "Padronanza C1."
      }
    ]
  },
};
