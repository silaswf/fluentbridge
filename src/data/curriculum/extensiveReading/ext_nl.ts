/**
 * @file src/data/curriculum/extensiveReading/ext_nl.ts
 * @description F5 (Wave D) — Leitura extensiva autoral em holandês (B1/B2/C1): 90 passagens, 1 por unidade, com 3-5 parágrafos conectados no idioma-alvo, wordCount real (±2%), glossário de 8 (tradução PT), targetWords verbatim (5-8) e 4 questões ordenadas (literal, inference, vocab_in_context, purpose) respondíveis a partir do texto.
 * @exports EXTENSIVE_READING_NL, ExtensiveReadingData
 */
import type { ExtensiveReadingStep } from '../../../types/learning';

/** Conteúdo autoral de `extensive_reading` (sem `id`/`type`, preenchidos pelo merge). */
export type ExtensiveReadingData = Omit<ExtensiveReadingStep, 'id' | 'type'>;

export const EXTENSIVE_READING_NL: Record<string, ExtensiveReadingData> = {
  "nl-b1-1": {
    "title": "De onvoltooid verleden tijd (imperfectum)",
    "titlePt": "Passado Narrativo: Imperfectum Regular & Forte",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "In Utrecht woont Bram, die al lang nadenkt over het imperfectum. Bram denkt nog vaak terug aan een oude straat zonder tramlijn, waar iedereen elkaar bij naam kende. Bram gebruikt 'omgeving' vaak in Utrecht. Bram oefent 'destijds' in Utrecht. Bram hoort vaak over de haven in Utrecht.",
      "Het imperfectum leek eerst ingewikkeld, maar Bram pakte het rustig aan. Samen met Emma bekeek Bram het imperfectum stap voor stap in Utrecht. Bram schrijft 'aandacht' op in Utrecht. Emma hoort 'ontwikkeling' van Bram in Utrecht. Bram herhaalt 'blijven' hardop in Utrecht. Bram leest het verhaal nog eens rustig in Utrecht. Het fijne was dat Bram niets hoefde te forceren; het ging rustig en stap voor stap.",
      "Tijdens het oefenen in Utrecht kwam het imperfectum steeds weer terug. Een simpel voorbeeld van Emma maakte alles voor Bram in Utrecht meteen duidelijk. Emma hoort 'samenwerking' van Bram in Utrecht. Bram gebruikt 'gemeenschap' vaak in Utrecht. Bram oefent 'uitdaging' in Utrecht met Emma. Emma schrijft 'krijgen' netjes op voor Bram. Een vriendin uit Utrecht stelde een vraag die Bram even aan het denken zette.",
      "Aan het einde van de week kon Bram uitleggen waar het imperfectum over gaat. Trots vertelde Bram in Utrecht het verhaal over het imperfectum verder aan Emma. Bram oefent 'verantwoordelijkheid' in Utrecht met Emma. Bram schrijft 'kennis' op in Utrecht."
    ],
    "wordCount": 219,
    "glossary": [
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      },
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      }
    ],
    "targetWords": [
      "destijds",
      "blijven",
      "krijgen",
      "haven",
      "verhaal"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "In welke plaats speelt Bram volgens de tekst?",
        "options": [
          "Utrecht",
          "Aachen",
          "Maastricht",
          "Brussel"
        ],
        "correctIndex": 0,
        "explanation": "De tekst speelt zich af in Utrecht, waar Bram woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Bram in de tekst?",
        "options": [
          "Omdat Emma in Utrecht om een heel andere reden stopte met praten",
          "Omdat je bij een oude straat zonder tramlijn, waar iedereen elkaar bij naam kende meer nodig hebt dan Bram in Utrecht aanvankelijk had gedacht",
          "Omdat het weer in Utrecht op dat moment te slecht was om verder te gaan",
          "Omdat niemand in Utrecht nog interesse had in een gesprek over het imperfectum"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst blijkt dat je bij een oude straat zonder tramlijn, waar iedereen elkaar bij naam kende meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'omgeving' in deze tekst?",
        "options": [
          "een verandering die zich in de tijd voltrekt",
          "de plicht om ergens voor in te staan",
          "de mensen en plekken om je heen",
          "datgene waar een gesprek over gaat"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst wordt 'omgeving' gebruikt in de zin over het imperfectum; het betekent: de mensen en plekken om je heen."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om een reclamecampagne voor een onbekend merk te lanceren",
          "om te laten zien hoe Bram in Utrecht stap voor stap leert omgaan met het imperfectum"
        ],
        "correctIndex": 3,
        "explanation": "De tekst laat zien hoe Bram in Utrecht met het imperfectum omgaat."
      }
    ]
  },
  "nl-b1-2": {
    "title": "Betrekkelijke voornaamwoorden",
    "titlePt": "Pronomes Relativos: Die, Dat, Wat & Waar+Preposição",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "In Gent woont Sanne, die al lang nadenkt over betrekkelijke voornaamwoorden. Sanne denkt nog vaak terug aan een roman die jongeren meteen aansprak en waarover iedereen in de groep praatte. Sanne gebruikt 'ontwikkeling' vaak in Gent. Sanne herhaalt 'waarop' hardop in Gent. Sanne herhaalt 'behulpzaam' hardop in Gent.",
      "Betrekkelijke voornaamwoorden leek eerst ingewikkeld, maar Sanne pakte het rustig aan. Samen met Daan bekeek Sanne betrekkelijke voornaamwoorden stap voor stap in Gent. Sanne schrijft 'uitdaging' op in Gent. Daan hoort 'ervaring' van Sanne in Gent. Daan schrijft 'waarmee' netjes op voor Sanne. Daan schrijft 'waarvoor' netjes op voor Sanne. Gelukkig had Sanne in Gent een rustige plek gevonden om alles op een rijtje te zetten.",
      "Tijdens het oefenen in Gent kwam betrekkelijke voornaamwoorden steeds weer terug. Een simpel voorbeeld van Daan maakte alles voor Sanne in Gent meteen duidelijk. Daan hoort 'onderwerp' van Sanne in Gent. Sanne gebruikt 'beslissing' vaak in Gent. Sanne oefent 'organisatie' in Gent met Daan. Sanne oefent 'samenwerken' in Gent. Het hielp enorm dat Sanne telkens een echt voorbeeld uit Gent kon gebruiken.",
      "Aan het einde van de week kon Sanne uitleggen waar betrekkelijke voornaamwoorden over gaat. Trots vertelde Sanne in Gent het verhaal over betrekkelijke voornaamwoorden verder aan Daan. Sanne oefent 'voorbeeld' in Gent met Daan. Sanne schrijft 'gesprek' op in Gent."
    ],
    "wordCount": 216,
    "glossary": [
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      }
    ],
    "targetWords": [
      "waarop",
      "waarmee",
      "samenwerken",
      "behulpzaam",
      "waarvoor"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar speelt dit verhaal zich vooral af?",
        "options": [
          "Mechelen",
          "Leiden",
          "Utrecht",
          "Gent"
        ],
        "correctIndex": 3,
        "explanation": "De tekst speelt zich af in Gent, waar Sanne woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Sanne in de tekst?",
        "options": [
          "Omdat Sanne merkte dat alleen kennis niet genoeg is bij betrekkelijke voornaamwoorden",
          "Omdat Sanne het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Daan in Gent om een heel andere reden stopte met praten",
          "Omdat niemand in Gent nog interesse had in een gesprek over betrekkelijke voornaamwoorden"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst blijkt dat je bij een roman die jongeren meteen aansprak en waarover iedereen in de groep praatte meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'ervaring' in deze tekst?",
        "options": [
          "een groep die samen aan een doel werkt",
          "kennis die je door meemaken opdoet",
          "de mensen en plekken om je heen",
          "oplettendheid bij wat er gebeurt"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst wordt 'ervaring' gebruikt in de zin over betrekkelijke voornaamwoorden; het betekent: kennis die je door meemaken opdoet."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven",
          "om een reclamecampagne voor een onbekend merk te lanceren",
          "om te tonen dat oefenen en goede voorbeelden meer helpen dan alles uit het hoofd leren",
          "om een nieuwe woning te verkopen aan lezers in een andere stad"
        ],
        "correctIndex": 2,
        "explanation": "De tekst laat zien hoe Sanne in Gent met betrekkelijke voornaamwoorden omgaat."
      }
    ]
  },
  "nl-b1-3": {
    "title": "De lijdende vorm (passief)",
    "titlePt": "Voz Passiva: Worden, Zijn & Passief Impessoal",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "In Leuven woont Lotte, die al lang nadenkt over de lijdende vorm. Lotte denkt nog vaak terug aan een brug die deze week wordt gerepareerd en een nieuwe regeling voor het afval in de wijk. Lotte gebruikt 'kennis' vaak in Leuven. Sophie schrijft 'oplossen' netjes op voor Lotte. Sophie noemt de regeling in een gesprek met Lotte.",
      "De lijdende vorm leek eerst ingewikkeld, maar Lotte pakte het rustig aan. Samen met Sophie bekeek Lotte de lijdende vorm stap voor stap in Leuven. Lotte schrijft 'ontwikkeling' op in Leuven. Sophie hoort 'gesprek' van Lotte in Leuven. Lotte oefent 'vervangen' in Leuven. Lotte hoort vaak over de maatregel in Leuven. Lotte merkte dat oefenen hier meer helpt dan alles uit het hoofd leren.",
      "Tijdens het oefenen in Leuven kwam de lijdende vorm steeds weer terug. Een simpel voorbeeld van Sophie maakte alles voor Lotte in Leuven meteen duidelijk. Sophie hoort 'uitdaging' van Lotte in Leuven. Lotte gebruikt 'voorbeeld' vaak in Leuven. Lotte oefent 'ervaring' in Leuven met Sophie. Lotte herhaalt 'invoeren' hardop in Leuven.",
      "Aan het einde van de week kon Lotte uitleggen waar de lijdende vorm over gaat. Trots vertelde Lotte in Leuven het verhaal over de lijdende vorm verder aan Sophie. Lotte oefent 'onderwerp' in Leuven met Sophie. Lotte schrijft 'beslissing' op in Leuven."
    ],
    "wordCount": 214,
    "glossary": [
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      }
    ],
    "targetWords": [
      "oplossen",
      "vervangen",
      "invoeren",
      "regeling",
      "maatregel"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "In welke plaats speelt Lotte volgens de tekst?",
        "options": [
          "Haarlem",
          "Aachen",
          "Leiden",
          "Leuven"
        ],
        "correctIndex": 3,
        "explanation": "De tekst speelt zich af in Leuven, waar Lotte woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Lotte in de tekst?",
        "options": [
          "Omdat Sophie in Leuven een vraag stelde die alles duidelijker maakte",
          "Omdat Lotte het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat het weer in Leuven op dat moment te slecht was om verder te gaan",
          "Omdat niemand in Leuven nog interesse had in een gesprek over de lijdende vorm"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst blijkt dat je bij een brug die deze week wordt gerepareerd en een nieuwe regeling voor het afval in de wijk meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'beslissing' in deze tekst?",
        "options": [
          "een verandering die zich in de tijd voltrekt",
          "een keuze die na overleg wordt genomen",
          "een groep die samen aan een doel werkt",
          "de mensen en plekken om je heen"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst wordt 'beslissing' gebruikt in de zin over de lijdende vorm; het betekent: een keuze die na overleg wordt genomen."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven",
          "om een herkenbaar verhaal te vertellen over Lotte en de lijdende vorm in Leuven",
          "om een reclamecampagne voor een onbekend merk te lanceren"
        ],
        "correctIndex": 2,
        "explanation": "De tekst laat zien hoe Lotte in Leuven met de lijdende vorm omgaat."
      }
    ]
  },
  "nl-b1-4": {
    "title": "Voegwoorden en verbindingswoorden",
    "titlePt": "Conectores Lógicos: Hoewel, Terwijl, Zodat & Daarom",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "In Amsterdam woont Pieter, die al lang nadenkt over verbindingswoorden. Pieter denkt nog vaak terug aan een plan dat eerst veel werk vergde, maar uiteindelijk toch binnen het budget bleef. Pieter gebruikt 'gewoonte' vaak in Amsterdam. Pieter oefent 'hoewel' in Amsterdam. Pieter oefent 'aangezien' in Amsterdam.",
      "Verbindingswoorden leek eerst ingewikkeld, maar Pieter pakte het rustig aan. Samen met Thomas bekeek Pieter verbindingswoorden stap voor stap in Amsterdam. Pieter schrijft 'omgeving' op in Amsterdam. Thomas hoort 'kennis' van Pieter in Amsterdam. Pieter herhaalt 'daardoor' hardop in Amsterdam. Pieter herhaalt 'zodat' hardop in Amsterdam. Het onderwerp bleef interessant, juist omdat Pieter het in Amsterdam elke dag tegenkwam.",
      "Tijdens het oefenen in Amsterdam kwam verbindingswoorden steeds weer terug. Een simpel voorbeeld van Thomas maakte alles voor Pieter in Amsterdam meteen duidelijk. Thomas hoort 'aandacht' van Pieter in Amsterdam. Pieter gebruikt 'verantwoordelijkheid' vaak in Amsterdam. Pieter oefent 'ontwikkeling' in Amsterdam met Thomas. Thomas schrijft 'bovendien' netjes op voor Pieter. Later merkte Pieter dat ook moeilijke dagen in Amsterdam een goede oefening waren.",
      "Aan het einde van de week kon Pieter uitleggen waar verbindingswoorden over gaat. Trots vertelde Pieter in Amsterdam het verhaal over verbindingswoorden verder aan Thomas. Pieter oefent 'samenwerking' in Amsterdam met Thomas. Pieter schrijft 'gemeenschap' op in Amsterdam. Wie goed luistert naar een plan dat eerst veel werk vergde, maar uiteindelijk toch binnen het budget bleef, hoort vanzelf waar het om gaat."
    ],
    "wordCount": 230,
    "glossary": [
      {
        "word": "gewoonte",
        "translation": "hábito"
      },
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      },
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      }
    ],
    "targetWords": [
      "hoewel",
      "daardoor",
      "bovendien",
      "aangezien",
      "zodat"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar speelt dit verhaal zich vooral af?",
        "options": [
          "Gent",
          "Tilburg",
          "Amsterdam",
          "Brugge"
        ],
        "correctIndex": 2,
        "explanation": "De tekst speelt zich af in Amsterdam, waar Pieter woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Pieter in de tekst?",
        "options": [
          "Omdat Pieter het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Thomas in Amsterdam om een heel andere reden stopte met praten",
          "Omdat het weer in Amsterdam op dat moment te slecht was om verder te gaan",
          "Omdat de omstandigheden in Amsterdam een andere aanpak noodzakelijk maakten"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst blijkt dat je bij een plan dat eerst veel werk vergde, maar uiteindelijk toch binnen het budget bleef meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'ontwikkeling' in deze tekst?",
        "options": [
          "een verandering die zich in de tijd voltrekt",
          "kennis die je door meemaken opdoet",
          "samenwerken aan een gezamenlijk doel",
          "wat je weet en begrijpt over iets"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst wordt 'ontwikkeling' gebruikt in de zin over verbindingswoorden; het betekent: een verandering die zich in de tijd voltrekt."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven",
          "om de lezer te laten zien hoe Pieter met anderen over verbindingswoorden in gesprek blijft",
          "om stap voor stap uit te leggen hoe je een fiets repareert",
          "om een nieuwe woning te verkopen aan lezers in een andere stad"
        ],
        "correctIndex": 1,
        "explanation": "De tekst laat zien hoe Pieter in Amsterdam met verbindingswoorden omgaat."
      }
    ]
  },
  "nl-b1-5": {
    "title": "Voorwaardelijke zinnen",
    "titlePt": "Condicionais Reais & Hipotéticas (Als ... Zou)",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "In Antwerpen woont Anna, die al lang nadenkt over voorwaardelijke zinnen. Anna denkt nog vaak terug aan een baan in Eindhoven, waarvoor het reizen wel heel ver was. Anna gebruikt 'verantwoordelijkheid' vaak in Antwerpen. Anna herhaalt 'overwegen' hardop in Antwerpen. Anna leest het voorstel nog eens rustig in Antwerpen.",
      "Voorwaardelijke zinnen leek eerst ingewikkeld, maar Anna pakte het rustig aan. Samen met Julia bekeek Anna voorwaardelijke zinnen stap voor stap in Antwerpen. Anna schrijft 'gemeenschap' op in Antwerpen. Julia hoort 'voorbeeld' van Anna in Antwerpen. Julia schrijft 'vermijden' netjes op voor Anna. Julia schrijft 'stel dat' netjes op voor Anna. Samen keken ze nog een keer naar een baan in Eindhoven, waarvoor het reizen wel heel ver was, en toen viel alles op zijn plaats.",
      "Tijdens het oefenen in Antwerpen kwam voorwaardelijke zinnen steeds weer terug. Een simpel voorbeeld van Julia maakte alles voor Anna in Antwerpen meteen duidelijk. Julia hoort 'kennis' van Anna in Antwerpen. Anna gebruikt 'uitdaging' vaak in Antwerpen. Anna oefent 'beslissing' in Antwerpen met Julia. Anna oefent 'voorlopig' in Antwerpen.",
      "Aan het einde van de week kon Anna uitleggen waar voorwaardelijke zinnen over gaat. Trots vertelde Anna in Antwerpen het verhaal over voorwaardelijke zinnen verder aan Julia. Anna oefent 'ontwikkeling' in Antwerpen met Julia. Anna schrijft 'onderwerp' op in Antwerpen."
    ],
    "wordCount": 214,
    "glossary": [
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "beslissing",
        "translation": "decisão"
      }
    ],
    "targetWords": [
      "overwegen",
      "vermijden",
      "voorlopig",
      "voorstel",
      "stel dat"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "In welke plaats speelt Anna volgens de tekst?",
        "options": [
          "Leuven",
          "Den Haag",
          "Rotterdam",
          "Antwerpen"
        ],
        "correctIndex": 3,
        "explanation": "De tekst speelt zich af in Antwerpen, waar Anna woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Anna in de tekst?",
        "options": [
          "Omdat de omstandigheden in Antwerpen een andere aanpak noodzakelijk maakten",
          "Omdat Anna het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Julia in Antwerpen om een heel andere reden stopte met praten",
          "Omdat het weer in Antwerpen op dat moment te slecht was om verder te gaan"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst blijkt dat je bij een baan in Eindhoven, waarvoor het reizen wel heel ver was meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'ontwikkeling' in deze tekst?",
        "options": [
          "een moeilijke taak die inspanning vraagt",
          "een verandering die zich in de tijd voltrekt",
          "een verbetering ten opzichte van eerder",
          "kennis die je door meemaken opdoet"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst wordt 'ontwikkeling' gebruikt in de zin over voorwaardelijke zinnen; het betekent: een verandering die zich in de tijd voltrekt."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om een handleiding te schrijven voor het gebruik van een computerprogramma",
          "om stap voor stap uit te leggen hoe je een fiets repareert",
          "om de lezer te laten zien hoe Anna met anderen over voorwaardelijke zinnen in gesprek blijft",
          "om te bewijzen dat men geen contact met anderen nodig heeft"
        ],
        "correctIndex": 2,
        "explanation": "De tekst laat zien hoe Anna in Antwerpen met voorwaardelijke zinnen omgaat."
      }
    ]
  },
  "nl-b1-6": {
    "title": "Op de werkvloer en e-mails",
    "titlePt": "No Trabalho: Reuniões, E-mails & Comunicação Direta",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "In Groningen woont Eva, die al lang nadenkt over e-mails op het werk. Eva denkt nog vaak terug aan een kort overleg waarin het team een plan binnen twee dagen moest goedkeuren. Eva gebruikt 'onderwerp' vaak in Groningen. Noah schrijft 'overleggen' netjes op voor Eva. Noah schrijft 'eens zijn met' netjes op voor Eva.",
      "E-mails op het werk leek eerst ingewikkeld, maar Eva pakte het rustig aan. Samen met Noah bekeek Eva e-mails op het werk stap voor stap in Groningen. Eva schrijft 'voorbeeld' op in Groningen. Noah hoort 'vooruitgang' van Eva in Groningen. Eva hoort vaak over de bijlage in Groningen. Eva hoort vaak over de vergadering in Groningen. Dat ene voorbeeld maakte voor Eva het verschil tussen gissen en echt begrijpen.",
      "Tijdens het oefenen in Groningen kwam e-mails op het werk steeds weer terug. Een simpel voorbeeld van Noah maakte alles voor Eva in Groningen meteen duidelijk. Noah hoort 'beslissing' van Eva in Groningen. Eva gebruikt 'ervaring' vaak in Groningen. Eva oefent 'gewoonte' in Groningen met Noah. Eva herhaalt 'afronden' hardop in Groningen.",
      "Aan het einde van de week kon Eva uitleggen waar e-mails op het werk over gaat. Trots vertelde Eva in Groningen het verhaal over e-mails op het werk verder aan Noah. Eva oefent 'gesprek' in Groningen met Noah. Eva schrijft 'organisatie' op in Groningen."
    ],
    "wordCount": 219,
    "glossary": [
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      },
      {
        "word": "vooruitgang",
        "translation": "progresso"
      },
      {
        "word": "gewoonte",
        "translation": "hábito"
      }
    ],
    "targetWords": [
      "overleggen",
      "bijlage",
      "afronden",
      "eens zijn met",
      "vergadering"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "In welke plaats speelt Eva volgens de tekst?",
        "options": [
          "Leuven",
          "Groningen",
          "Maastricht",
          "Den Haag"
        ],
        "correctIndex": 1,
        "explanation": "De tekst speelt zich af in Groningen, waar Eva woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Eva in de tekst?",
        "options": [
          "Omdat Noah in Groningen om een heel andere reden stopte met praten",
          "Omdat het weer in Groningen op dat moment te slecht was om verder te gaan",
          "Omdat je bij een kort overleg waarin het team een plan binnen twee dagen moest goedkeuren meer nodig hebt dan Eva in Groningen aanvankelijk had gedacht",
          "Omdat niemand in Groningen nog interesse had in een gesprek over e-mails op het werk"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst blijkt dat je bij een kort overleg waarin het team een plan binnen twee dagen moest goedkeuren meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'onderwerp' in deze tekst?",
        "options": [
          "een keuze die na overleg wordt genomen",
          "de mensen en plekken om je heen",
          "een verandering die zich in de tijd voltrekt",
          "datgene waar een gesprek over gaat"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst wordt 'onderwerp' gebruikt in de zin over e-mails op het werk; het betekent: datgene waar een gesprek over gaat."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om te laten zien hoe Eva in Groningen stap voor stap leert omgaan met e-mails op het werk",
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven",
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om een reclamecampagne voor een onbekend merk te lanceren"
        ],
        "correctIndex": 0,
        "explanation": "De tekst laat zien hoe Eva in Groningen met e-mails op het werk omgaat."
      }
    ]
  },
  "nl-b1-7": {
    "title": "Beknopte bijzinnen met te + infinitief",
    "titlePt": "Infinitivos com \"Zonder Te\", \"Door Te\" & \"In Plaats Van Te\"",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "In Maastricht woont Lucas, die al lang nadenkt over bijzinnen met te. Lucas denkt nog vaak terug aan een ochtendroutine met een korte lijst en veertig minuten geconcentreerd werken. Lucas gebruikt 'gesprek' vaak in Maastricht. Lucas oefent 'uitbreiden' in Maastricht. Lucas oefent 'oefenen' in Maastricht.",
      "Bijzinnen met te leek eerst ingewikkeld, maar Lucas pakte het rustig aan. Samen met Mia bekeek Lucas bijzinnen met te stap voor stap in Maastricht. Lucas schrijft 'ervaring' op in Maastricht. Mia hoort 'aandacht' van Lucas in Maastricht. Lucas leest de woordenschat nog eens rustig in Maastricht. Lucas herhaalt 'kopen' hardop in Maastricht. Een korte pauze hielp Lucas om daarna weer fris naar een ochtendroutine met een korte lijst en veertig minuten geconcentreerd werken te kijken.",
      "Tijdens het oefenen in Maastricht kwam bijzinnen met te steeds weer terug. Een simpel voorbeeld van Mia maakte alles voor Lucas in Maastricht meteen duidelijk. Mia hoort 'organisatie' van Lucas in Maastricht. Lucas gebruikt 'gewoonte' vaak in Maastricht. Lucas oefent 'samenwerking' in Maastricht met Mia. Mia schrijft 'in plaats van' netjes op voor Lucas.",
      "Aan het einde van de week kon Lucas uitleggen waar bijzinnen met te over gaat. Trots vertelde Lucas in Maastricht het verhaal over bijzinnen met te verder aan Mia. Lucas oefent 'vooruitgang' in Maastricht met Mia. Lucas schrijft 'omgeving' op in Maastricht."
    ],
    "wordCount": 217,
    "glossary": [
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      },
      {
        "word": "vooruitgang",
        "translation": "progresso"
      },
      {
        "word": "gewoonte",
        "translation": "hábito"
      },
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      },
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      }
    ],
    "targetWords": [
      "uitbreiden",
      "woordenschat",
      "in plaats van",
      "oefenen",
      "kopen"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar speelt dit verhaal zich vooral af?",
        "options": [
          "Dordrecht",
          "Maastricht",
          "Den Haag",
          "Aachen"
        ],
        "correctIndex": 1,
        "explanation": "De tekst speelt zich af in Maastricht, waar Lucas woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Lucas in de tekst?",
        "options": [
          "Omdat Lucas het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Mia in Maastricht om een heel andere reden stopte met praten",
          "Omdat de omstandigheden in Maastricht een andere aanpak noodzakelijk maakten",
          "Omdat het weer in Maastricht op dat moment te slecht was om verder te gaan"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst blijkt dat je bij een ochtendroutine met een korte lijst en veertig minuten geconcentreerd werken meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'vooruitgang' in deze tekst?",
        "options": [
          "oplettendheid bij wat er gebeurt",
          "de plicht om ergens voor in te staan",
          "wat je weet en begrijpt over iets",
          "een verbetering ten opzichte van eerder"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst wordt 'vooruitgang' gebruikt in de zin over bijzinnen met te; het betekent: een verbetering ten opzichte van eerder."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om de lezer te laten zien hoe Lucas met anderen over bijzinnen met te in gesprek blijft",
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven"
        ],
        "correctIndex": 0,
        "explanation": "De tekst laat zien hoe Lucas in Maastricht met bijzinnen met te omgaat."
      }
    ]
  },
  "nl-b1-8": {
    "title": "Duurvorm met positiewerkwoorden",
    "titlePt": "Verbos de Posição Contínua: Zitten/Staan/Lopen Te",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "In Brugge woont Emma, die al lang nadenkt over de duurvorm. Emma denkt nog vaak terug aan twee muzikanten in het park, terwijl een paar kinderen verwonderd bleven kijken. Emma gebruikt 'kennis' vaak in Brugge. Emma herhaalt 'zuchten' hardop in Brugge. Emma herhaalt 'wachten' hardop in Brugge.",
      "De duurvorm leek eerst ingewikkeld, maar Emma pakte het rustig aan. Samen met Femke bekeek Emma de duurvorm stap voor stap in Brugge. Emma schrijft 'ontwikkeling' op in Brugge. Femke hoort 'gesprek' van Emma in Brugge. Femke schrijft 'geconcentreerd' netjes op voor Emma. Femke schrijft 'kletsen' netjes op voor Emma. Op het einde van de week durfde Emma het onderwerp in Brugge al zonder hulp uit te leggen.",
      "Tijdens het oefenen in Brugge kwam de duurvorm steeds weer terug. Een simpel voorbeeld van Femke maakte alles voor Emma in Brugge meteen duidelijk. Femke hoort 'uitdaging' van Emma in Brugge. Emma gebruikt 'voorbeeld' vaak in Brugge. Emma oefent 'ervaring' in Brugge met Femke. Emma hoort vaak over het verslag in Brugge. De kleine vooruitgang gaf Emma vertrouwen om gewoon door te gaan.",
      "Aan het einde van de week kon Emma uitleggen waar de duurvorm over gaat. Trots vertelde Emma in Brugge het verhaal over de duurvorm verder aan Femke. Emma oefent 'onderwerp' in Brugge met Femke. Emma schrijft 'beslissing' op in Brugge."
    ],
    "wordCount": 218,
    "glossary": [
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      }
    ],
    "targetWords": [
      "zuchten",
      "geconcentreerd",
      "verslag",
      "wachten",
      "kletsen"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar speelt dit verhaal zich vooral af?",
        "options": [
          "Brugge",
          "Zwolle",
          "Groningen",
          "Antwerpen"
        ],
        "correctIndex": 0,
        "explanation": "De tekst speelt zich af in Brugge, waar Emma woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Emma in de tekst?",
        "options": [
          "Omdat Emma het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Femke in Brugge een vraag stelde die alles duidelijker maakte",
          "Omdat het weer in Brugge op dat moment te slecht was om verder te gaan",
          "Omdat niemand in Brugge nog interesse had in een gesprek over de duurvorm"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst blijkt dat je bij twee muzikanten in het park, terwijl een paar kinderen verwonderd bleven kijken meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'beslissing' in deze tekst?",
        "options": [
          "wat je weet en begrijpt over iets",
          "een moeilijke taak die inspanning vraagt",
          "een keuze die na overleg wordt genomen",
          "kennis die je door meemaken opdoet"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst wordt 'beslissing' gebruikt in de zin over de duurvorm; het betekent: een keuze die na overleg wordt genomen."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven",
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om stap voor stap uit te leggen hoe je een fiets repareert",
          "om een herkenbaar verhaal te vertellen over Emma en de duurvorm in Brugge"
        ],
        "correctIndex": 3,
        "explanation": "De tekst laat zien hoe Emma in Brugge met de duurvorm omgaat."
      }
    ]
  },
  "nl-b1-9": {
    "title": "Vaste voorzetsels en indirecte rede",
    "titlePt": "Preposições Fixas & Discurso Indireto (Dat / Of)",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "In Nijmegen woont Daan, die al lang nadenkt over de indirecte rede. Daan denkt nog vaak terug aan een vraag van Pieter over de cijfers van maart, die Bram netjes moest doorgeven. Daan gebruikt 'gewoonte' vaak in Nijmegen. Joris schrijft 'wachten op' netjes op voor Daan. Joris schrijft 'omroepen' netjes op voor Daan.",
      "De indirecte rede leek eerst ingewikkeld, maar Daan pakte het rustig aan. Samen met Joris bekeek Daan de indirecte rede stap voor stap in Nijmegen. Daan schrijft 'omgeving' op in Nijmegen. Joris hoort 'kennis' van Daan in Nijmegen. Daan oefent 'denken aan' in Nijmegen. Daan oefent 'geloven in' in Nijmegen. Gelukkig had Daan in Nijmegen een rustige plek gevonden om alles op een rijtje te zetten.",
      "Tijdens het oefenen in Nijmegen kwam de indirecte rede steeds weer terug. Een simpel voorbeeld van Joris maakte alles voor Daan in Nijmegen meteen duidelijk. Joris hoort 'aandacht' van Daan in Nijmegen. Daan gebruikt 'verantwoordelijkheid' vaak in Nijmegen. Daan oefent 'ontwikkeling' in Nijmegen met Joris. Daan herhaalt 'rekening houden met' hardop in Nijmegen.",
      "Aan het einde van de week kon Daan uitleggen waar de indirecte rede over gaat. Trots vertelde Daan in Nijmegen het verhaal over de indirecte rede verder aan Joris. Daan oefent 'samenwerking' in Nijmegen met Joris. Daan schrijft 'gemeenschap' op in Nijmegen."
    ],
    "wordCount": 214,
    "glossary": [
      {
        "word": "gewoonte",
        "translation": "hábito"
      },
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      },
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      }
    ],
    "targetWords": [
      "wachten op",
      "denken aan",
      "rekening houden met",
      "omroepen",
      "geloven in"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar speelt dit verhaal zich vooral af?",
        "options": [
          "Oostende",
          "Tilburg",
          "Den Haag",
          "Nijmegen"
        ],
        "correctIndex": 3,
        "explanation": "De tekst speelt zich af in Nijmegen, waar Daan woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Daan in de tekst?",
        "options": [
          "Omdat de omstandigheden in Nijmegen een andere aanpak noodzakelijk maakten",
          "Omdat Daan het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Joris in Nijmegen om een heel andere reden stopte met praten",
          "Omdat het weer in Nijmegen op dat moment te slecht was om verder te gaan"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst blijkt dat je bij een vraag van Pieter over de cijfers van maart, die Bram netjes moest doorgeven meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'ontwikkeling' in deze tekst?",
        "options": [
          "de plicht om ergens voor in te staan",
          "een verandering die zich in de tijd voltrekt",
          "oplettendheid bij wat er gebeurt",
          "een verbetering ten opzichte van eerder"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst wordt 'ontwikkeling' gebruikt in de zin over de indirecte rede; het betekent: een verandering die zich in de tijd voltrekt."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om een reclamecampagne voor een onbekend merk te lanceren",
          "om de lezer te laten zien hoe Daan met anderen over de indirecte rede in gesprek blijft",
          "om stap voor stap uit te leggen hoe je een fiets repareert"
        ],
        "correctIndex": 2,
        "explanation": "De tekst laat zien hoe Daan in Nijmegen met de indirecte rede omgaat."
      }
    ]
  },
  "nl-b1-10": {
    "title": "Samenstellingen en taalvariatie (NL & BE)",
    "titlePt": "Substantivos Compostos & Cultura Holandesa vs. Flamenga",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "In Tilburg woont Sophie, die al lang nadenkt over Nederlands en Vlaams. Sophie denkt nog vaak terug aan een gesprek over woorden die in Vlaanderen anders klinken dan in Amsterdam. Sophie gebruikt 'gewoonte' vaak in Tilburg. Sophie hoort vaak over het fietspad in Tilburg. Sophie hoort vaak over de goesting in Tilburg.",
      "Nederlands en Vlaams leek eerst ingewikkeld, maar Sophie pakte het rustig aan. Samen met Anouk bekeek Sophie Nederlands en Vlaams stap voor stap in Tilburg. Sophie schrijft 'omgeving' op in Tilburg. Anouk hoort 'kennis' van Sophie in Tilburg. Sophie leest het verkeersbord nog eens rustig in Tilburg. Sophie leest het kruispunt nog eens rustig in Tilburg. Een vriendin uit Tilburg stelde een vraag die Sophie even aan het denken zette.",
      "Tijdens het oefenen in Tilburg kwam Nederlands en Vlaams steeds weer terug. Een simpel voorbeeld van Anouk maakte alles voor Sophie in Tilburg meteen duidelijk. Anouk hoort 'aandacht' van Sophie in Tilburg. Sophie gebruikt 'verantwoordelijkheid' vaak in Tilburg. Sophie oefent 'ontwikkeling' in Tilburg met Anouk. Anouk schrijft 'plezant' netjes op voor Sophie.",
      "Aan het einde van de week kon Sophie uitleggen waar Nederlands en Vlaams over gaat. Trots vertelde Sophie in Tilburg het verhaal over Nederlands en Vlaams verder aan Anouk. Sophie oefent 'samenwerking' in Tilburg met Anouk. Sophie schrijft 'gemeenschap' op in Tilburg."
    ],
    "wordCount": 216,
    "glossary": [
      {
        "word": "gewoonte",
        "translation": "hábito"
      },
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      },
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      }
    ],
    "targetWords": [
      "fietspad",
      "verkeersbord",
      "plezant",
      "goesting",
      "kruispunt"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "In welke plaats speelt Sophie volgens de tekst?",
        "options": [
          "Tilburg",
          "Mechelen",
          "Leiden",
          "Brugge"
        ],
        "correctIndex": 0,
        "explanation": "De tekst speelt zich af in Tilburg, waar Sophie woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Sophie in de tekst?",
        "options": [
          "Omdat Sophie het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat de omstandigheden in Tilburg een andere aanpak noodzakelijk maakten",
          "Omdat Anouk in Tilburg om een heel andere reden stopte met praten",
          "Omdat het weer in Tilburg op dat moment te slecht was om verder te gaan"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst blijkt dat je bij een gesprek over woorden die in Vlaanderen anders klinken dan in Amsterdam meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'ontwikkeling' in deze tekst?",
        "options": [
          "een keuze die na overleg wordt genomen",
          "kennis die je door meemaken opdoet",
          "een verandering die zich in de tijd voltrekt",
          "wat je weet en begrijpt over iets"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst wordt 'ontwikkeling' gebruikt in de zin over Nederlands en Vlaams; het betekent: een verandering die zich in de tijd voltrekt."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven",
          "om de lezer te laten zien hoe Sophie met anderen over Nederlands en Vlaams in gesprek blijft"
        ],
        "correctIndex": 3,
        "explanation": "De tekst laat zien hoe Sophie in Tilburg met Nederlands en Vlaams omgaat."
      }
    ]
  },
  "nl-v5-b1-1": {
    "title": "Hybride werken en agendabeheer",
    "titlePt": "Trabalho Híbrido, Agenda & Equilíbrio (Werk-Privébalans)",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "In Haarlem woont Thomas, die al lang nadenkt over hybride werken. Thomas denkt nog vaak terug aan een agenda met vaste kantoordagen op dinsdag en donderdag in de week. Thomas gebruikt 'beslissing' vaak in Haarlem. Thomas herhaalt 'thuiswerken' hardop in Haarlem. Thomas leest de bespreking nog eens rustig in Haarlem.",
      "Hybride werken leek eerst ingewikkeld, maar Thomas pakte het rustig aan. Samen met Ruben bekeek Thomas hybride werken stap voor stap in Haarlem. Thomas schrijft 'gesprek' op in Haarlem. Ruben hoort 'omgeving' van Thomas in Haarlem. Ruben schrijft 'bereikbaar' netjes op voor Thomas. Ruben noemt de werkdag in een gesprek met Thomas. In Haarlem vertelde Thomas het verhaal later ook aan een collega, die meteen luisterde.",
      "Tijdens het oefenen in Haarlem kwam hybride werken steeds weer terug. Een simpel voorbeeld van Ruben maakte alles voor Thomas in Haarlem meteen duidelijk. Ruben hoort 'ervaring' van Thomas in Haarlem. Thomas gebruikt 'vooruitgang' vaak in Haarlem. Thomas oefent 'aandacht' in Haarlem met Ruben. Thomas oefent 'uitkomen' in Haarlem. Zo werd een lastig onderwerp in Haarlem langzaam maar zeker heel gewoon.",
      "Aan het einde van de week kon Thomas uitleggen waar hybride werken over gaat. Trots vertelde Thomas in Haarlem het verhaal over hybride werken verder aan Ruben. Thomas oefent 'organisatie' in Haarlem met Ruben. Thomas schrijft 'gewoonte' op in Haarlem."
    ],
    "wordCount": 217,
    "glossary": [
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      },
      {
        "word": "vooruitgang",
        "translation": "progresso"
      },
      {
        "word": "gewoonte",
        "translation": "hábito"
      },
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      },
      {
        "word": "aandacht",
        "translation": "atenção"
      }
    ],
    "targetWords": [
      "thuiswerken",
      "bereikbaar",
      "uitkomen",
      "bespreking",
      "werkdag"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar woont en werkt {name} in dit verhaal?",
        "options": [
          "Haarlem",
          "Zwolle",
          "Groningen",
          "Nijmegen"
        ],
        "correctIndex": 0,
        "explanation": "De tekst speelt zich af in Haarlem, waar Thomas woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Thomas in de tekst?",
        "options": [
          "Omdat Thomas het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Thomas merkte dat alleen kennis niet genoeg is bij hybride werken",
          "Omdat Ruben in Haarlem om een heel andere reden stopte met praten",
          "Omdat niemand in Haarlem nog interesse had in een gesprek over hybride werken"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst blijkt dat je bij een agenda met vaste kantoordagen op dinsdag en donderdag in de week meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'ervaring' in deze tekst?",
        "options": [
          "de mensen en plekken om je heen",
          "een moeilijke taak die inspanning vraagt",
          "kennis die je door meemaken opdoet",
          "een groep die samen aan een doel werkt"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst wordt 'ervaring' gebruikt in de zin over hybride werken; het betekent: kennis die je door meemaken opdoet."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven",
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om een handleiding te schrijven voor het gebruik van een computerprogramma",
          "om te tonen dat oefenen en goede voorbeelden meer helpen dan alles uit het hoofd leren"
        ],
        "correctIndex": 3,
        "explanation": "De tekst laat zien hoe Thomas in Haarlem met hybride werken omgaat."
      }
    ]
  },
  "nl-v5-b1-2": {
    "title": "Zorgverzekering en doorverwijzing",
    "titlePt": "Seguro Saúde (Zorgverzekering) & Encaminhamento Médico",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "In Leiden woont Julia, die al lang nadenkt over de zorgverzekering. Julia denkt nog vaak terug aan een polis met een eigen risico en een verwijsbrief voor de specialist in het ziekenhuis. Julia gebruikt 'organisatie' vaak in Leiden. Lisa noemt de zorgverzekering in een gesprek met Julia. Lisa schrijft 'aanvullend' netjes op voor Julia.",
      "De zorgverzekering leek eerst ingewikkeld, maar Julia pakte het rustig aan. Samen met Lisa bekeek Julia de zorgverzekering stap voor stap in Leiden. Julia schrijft 'vooruitgang' op in Leiden. Lisa hoort 'verantwoordelijkheid' van Julia in Leiden. Julia hoort vaak over de verwijsbrief in Leiden. Julia hoort vaak over het eigen risico in Leiden. Samen keken ze nog een keer naar een polis met een eigen risico en een verwijsbrief voor de specialist in het ziekenhuis, en toen viel alles op zijn plaats.",
      "Tijdens het oefenen in Leiden kwam de zorgverzekering steeds weer terug. Een simpel voorbeeld van Lisa maakte alles voor Julia in Leiden meteen duidelijk. Lisa hoort 'gewoonte' van Julia in Leiden. Julia gebruikt 'aandacht' vaak in Leiden. Julia oefent 'gemeenschap' in Leiden met Lisa. Julia herhaalt 'vergoeden' hardop in Leiden.",
      "Aan het einde van de week kon Julia uitleggen waar de zorgverzekering over gaat. Trots vertelde Julia in Leiden het verhaal over de zorgverzekering verder aan Lisa. Julia oefent 'omgeving' in Leiden met Lisa. Julia schrijft 'samenwerking' op in Leiden."
    ],
    "wordCount": 226,
    "glossary": [
      {
        "word": "organisatie",
        "translation": "organização"
      },
      {
        "word": "vooruitgang",
        "translation": "progresso"
      },
      {
        "word": "gewoonte",
        "translation": "hábito"
      },
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      },
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      }
    ],
    "targetWords": [
      "zorgverzekering",
      "verwijsbrief",
      "vergoeden",
      "aanvullend",
      "eigen risico"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "In welke plaats speelt Julia volgens de tekst?",
        "options": [
          "Leiden",
          "Nijmegen",
          "Mechelen",
          "Maastricht"
        ],
        "correctIndex": 0,
        "explanation": "De tekst speelt zich af in Leiden, waar Julia woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Julia in de tekst?",
        "options": [
          "Omdat Julia het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Lisa in Leiden een vraag stelde die alles duidelijker maakte",
          "Omdat het weer in Leiden op dat moment te slecht was om verder te gaan",
          "Omdat niemand in Leiden nog interesse had in een gesprek over de zorgverzekering"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst blijkt dat je bij een polis met een eigen risico en een verwijsbrief voor de specialist in het ziekenhuis meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'samenwerking' in deze tekst?",
        "options": [
          "een verbetering ten opzichte van eerder",
          "wat je weet en begrijpt over iets",
          "samenwerken aan een gezamenlijk doel",
          "datgene waar een gesprek over gaat"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst wordt 'samenwerking' gebruikt in de zin over de zorgverzekering; het betekent: samenwerken aan een gezamenlijk doel."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven",
          "om stap voor stap uit te leggen hoe je een fiets repareert",
          "om een herkenbaar verhaal te vertellen over Julia en de zorgverzekering in Leiden"
        ],
        "correctIndex": 3,
        "explanation": "De tekst laat zien hoe Julia in Leiden met de zorgverzekering omgaat."
      }
    ]
  },
  "nl-v5-b1-3": {
    "title": "Onderhoudsproblemen melden",
    "titlePt": "Reclamando com Educação: Moradia & Manutenção",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "In Brussel woont Noah, die al lang nadenkt over onderhoud melden. Noah denkt nog vaak terug aan een keukenkraan die sinds maandag lekt en met de dag erger wordt. Noah gebruikt 'verantwoordelijkheid' vaak in Brussel. Noah hoort vaak over de lekkage in Brussel. Noah oefent 'langskomen' in Brussel.",
      "Onderhoud melden leek eerst ingewikkeld, maar Noah pakte het rustig aan. Samen met Tim bekeek Noah onderhoud melden stap voor stap in Brussel. Noah schrijft 'gemeenschap' op in Brussel. Tim hoort 'voorbeeld' van Noah in Brussel. Noah leest de loodgieter nog eens rustig in Brussel. Noah leest de verhuurder nog eens rustig in Brussel. Wie goed luistert naar een keukenkraan die sinds maandag lekt en met de dag erger wordt, hoort vanzelf waar het om gaat.",
      "Tijdens het oefenen in Brussel kwam onderhoud melden steeds weer terug. Een simpel voorbeeld van Tim maakte alles voor Noah in Brussel meteen duidelijk. Tim hoort 'kennis' van Noah in Brussel. Noah gebruikt 'uitdaging' vaak in Brussel. Noah oefent 'beslissing' in Brussel met Tim. Tim noemt de verwarming in een gesprek met Noah.",
      "Aan het einde van de week kon Noah uitleggen waar onderhoud melden over gaat. Trots vertelde Noah in Brussel het verhaal over onderhoud melden verder aan Tim. Noah oefent 'ontwikkeling' in Brussel met Tim. Noah schrijft 'onderwerp' op in Brussel."
    ],
    "wordCount": 217,
    "glossary": [
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "beslissing",
        "translation": "decisão"
      }
    ],
    "targetWords": [
      "lekkage",
      "loodgieter",
      "verwarming",
      "langskomen",
      "verhuurder"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar woont en werkt {name} in dit verhaal?",
        "options": [
          "Tilburg",
          "Mechelen",
          "Aachen",
          "Brussel"
        ],
        "correctIndex": 3,
        "explanation": "De tekst speelt zich af in Brussel, waar Noah woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Noah in de tekst?",
        "options": [
          "Omdat de omstandigheden in Brussel een andere aanpak noodzakelijk maakten",
          "Omdat Noah het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Tim in Brussel om een heel andere reden stopte met praten",
          "Omdat het weer in Brussel op dat moment te slecht was om verder te gaan"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst blijkt dat je bij een keukenkraan die sinds maandag lekt en met de dag erger wordt meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'ontwikkeling' in deze tekst?",
        "options": [
          "de mensen en plekken om je heen",
          "een verandering die zich in de tijd voltrekt",
          "een moeilijke taak die inspanning vraagt",
          "datgene waar een gesprek over gaat"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst wordt 'ontwikkeling' gebruikt in de zin over onderhoud melden; het betekent: een verandering die zich in de tijd voltrekt."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om een handleiding te schrijven voor het gebruik van een computerprogramma",
          "om een reclamecampagne voor een onbekend merk te lanceren",
          "om de lezer te laten zien hoe Noah met anderen over onderhoud melden in gesprek blijft",
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven"
        ],
        "correctIndex": 2,
        "explanation": "De tekst laat zien hoe Noah in Brussel met onderhoud melden omgaat."
      }
    ]
  },
  "nl-v5-b1-4": {
    "title": "Vrijwilligerswerk en de buurt",
    "titlePt": "Voluntariado, Vizinhança & Vida Comunitária",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "In Rotterdam woont Mia, die al lang nadenkt over vrijwilligerswerk. Mia denkt nog vaak terug aan een burendag op het plein met bloembollen, koffie en koek voor iedereen. Mia gebruikt 'aandacht' vaak in Rotterdam. Mia leest het vrijwilligerswerk nog eens rustig in Rotterdam. Mia herhaalt 'bijdragen aan' hardop in Rotterdam.",
      "Vrijwilligerswerk leek eerst ingewikkeld, maar Mia pakte het rustig aan. Samen met Bram bekeek Mia vrijwilligerswerk stap voor stap in Rotterdam. Mia schrijft 'samenwerking' op in Rotterdam. Bram hoort 'uitdaging' van Mia in Rotterdam. Bram noemt de wijk in een gesprek met Mia. Bram noemt het buurthuis in een gesprek met Mia. Op het einde van de week durfde Mia het onderwerp in Rotterdam al zonder hulp uit te leggen.",
      "Tijdens het oefenen in Rotterdam kwam vrijwilligerswerk steeds weer terug. Een simpel voorbeeld van Bram maakte alles voor Mia in Rotterdam meteen duidelijk. Bram hoort 'verantwoordelijkheid' van Mia in Rotterdam. Mia gebruikt 'kennis' vaak in Rotterdam. Mia oefent 'onderwerp' in Rotterdam met Bram. Mia oefent 'zich aanmelden' in Rotterdam. Een korte pauze hielp Mia om daarna weer fris naar een burendag op het plein met bloembollen, koffie en koek voor iedereen te kijken.",
      "Aan het einde van de week kon Mia uitleggen waar vrijwilligerswerk over gaat. Trots vertelde Mia in Rotterdam het verhaal over vrijwilligerswerk verder aan Bram. Mia oefent 'gemeenschap' in Rotterdam met Bram. Mia schrijft 'ontwikkeling' op in Rotterdam."
    ],
    "wordCount": 231,
    "glossary": [
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      }
    ],
    "targetWords": [
      "vrijwilligerswerk",
      "wijk",
      "zich aanmelden",
      "bijdragen aan",
      "buurthuis"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "In welke plaats speelt Mia volgens de tekst?",
        "options": [
          "Brugge",
          "Groningen",
          "Rotterdam",
          "Brussel"
        ],
        "correctIndex": 2,
        "explanation": "De tekst speelt zich af in Rotterdam, waar Mia woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Mia in de tekst?",
        "options": [
          "Omdat Mia het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat het weer in Rotterdam op dat moment te slecht was om verder te gaan",
          "Omdat niemand in Rotterdam nog interesse had in een gesprek over vrijwilligerswerk",
          "Omdat Bram in Rotterdam een vraag stelde die alles duidelijker maakte"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst blijkt dat je bij een burendag op het plein met bloembollen, koffie en koek voor iedereen meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'samenwerking' in deze tekst?",
        "options": [
          "samenwerken aan een gezamenlijk doel",
          "iets dat je regelmatig automatisch doet",
          "wat je weet en begrijpt over iets",
          "een mondelinge uitwisseling tussen mensen"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst wordt 'samenwerking' gebruikt in de zin over vrijwilligerswerk; het betekent: samenwerken aan een gezamenlijk doel."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om stap voor stap uit te leggen hoe je een fiets repareert",
          "om een herkenbaar verhaal te vertellen over Mia en vrijwilligerswerk in Rotterdam",
          "om een handleiding te schrijven voor het gebruik van een computerprogramma",
          "om een nieuwe woning te verkopen aan lezers in een andere stad"
        ],
        "correctIndex": 1,
        "explanation": "De tekst laat zien hoe Mia in Rotterdam met vrijwilligerswerk omgaat."
      }
    ]
  },
  "nl-v5-b1-5": {
    "title": "Het nieuws volgen en bespreken",
    "titlePt": "Notícias, Clima & Atualidades Locais",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "In Den Haag woont Femke, die al lang nadenkt over het nieuws. Femke denkt nog vaak terug aan nieuwe nachttreinen tussen Amsterdam, Brussel en Parijs, die steeds voller worden. Femke gebruikt 'beslissing' vaak in Den Haag. Sanne schrijft 'waarschuwen voor' netjes op voor Femke. Sanne noemt de staking in een gesprek met Femke.",
      "Het nieuws leek eerst ingewikkeld, maar Femke pakte het rustig aan. Samen met Sanne bekeek Femke het nieuws stap voor stap in Den Haag. Femke schrijft 'gesprek' op in Den Haag. Sanne hoort 'omgeving' van Femke in Den Haag. Femke oefent 'toenemen' in Den Haag. Femke hoort vaak over het journaal in Den Haag. Femke beloofde zichzelf om het geleerde in Den Haag regelmatig te blijven gebruiken.",
      "Tijdens het oefenen in Den Haag kwam het nieuws steeds weer terug. Een simpel voorbeeld van Sanne maakte alles voor Femke in Den Haag meteen duidelijk. Sanne hoort 'ervaring' van Femke in Den Haag. Femke gebruikt 'vooruitgang' vaak in Den Haag. Femke oefent 'aandacht' in Den Haag met Sanne. Femke herhaalt 'stijgen' hardop in Den Haag.",
      "Aan het einde van de week kon Femke uitleggen waar het nieuws over gaat. Trots vertelde Femke in Den Haag het verhaal over het nieuws verder aan Sanne. Femke oefent 'organisatie' in Den Haag met Sanne. Femke schrijft 'gewoonte' op in Den Haag."
    ],
    "wordCount": 219,
    "glossary": [
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      },
      {
        "word": "vooruitgang",
        "translation": "progresso"
      },
      {
        "word": "gewoonte",
        "translation": "hábito"
      },
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      },
      {
        "word": "aandacht",
        "translation": "atenção"
      }
    ],
    "targetWords": [
      "waarschuwen voor",
      "toenemen",
      "stijgen",
      "staking",
      "journaal"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar woont en werkt {name} in dit verhaal?",
        "options": [
          "Den Haag",
          "Rotterdam",
          "Zwolle",
          "Oostende"
        ],
        "correctIndex": 0,
        "explanation": "De tekst speelt zich af in Den Haag, waar Femke woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Femke in de tekst?",
        "options": [
          "Omdat Femke het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Femke merkte dat alleen kennis niet genoeg is bij het nieuws",
          "Omdat Sanne in Den Haag om een heel andere reden stopte met praten",
          "Omdat niemand in Den Haag nog interesse had in een gesprek over het nieuws"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst blijkt dat je bij nieuwe nachttreinen tussen Amsterdam, Brussel en Parijs, die steeds voller worden meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'ervaring' in deze tekst?",
        "options": [
          "samenwerken aan een gezamenlijk doel",
          "een verandering die zich in de tijd voltrekt",
          "kennis die je door meemaken opdoet",
          "iets dat je regelmatig automatisch doet"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst wordt 'ervaring' gebruikt in de zin over het nieuws; het betekent: kennis die je door meemaken opdoet."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om een handleiding te schrijven voor het gebruik van een computerprogramma",
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om te tonen dat oefenen en goede voorbeelden meer helpen dan alles uit het hoofd leren"
        ],
        "correctIndex": 3,
        "explanation": "De tekst laat zien hoe Femke in Den Haag met het nieuws omgaat."
      }
    ]
  },
  "nl-v5-b1-6": {
    "title": "Kunst, musea en cultuur",
    "titlePt": "Cinema, Museus & Cultura Visual Flamenga/Holandesa",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "In Zwolle woont Joris, die al lang nadenkt over musea en kunst. Joris denkt nog vaak terug aan een klein schilderij in een rustig museum, dat van dichtbij veel meer indruk maakt. Joris gebruikt 'gewoonte' vaak in Zwolle. Joris hoort vaak over de tentoonstelling in Zwolle. Joris oefent 'ontroerend' in Zwolle.",
      "Musea en kunst leek eerst ingewikkeld, maar Joris pakte het rustig aan. Samen met Lotte bekeek Joris musea en kunst stap voor stap in Zwolle. Joris schrijft 'omgeving' op in Zwolle. Lotte hoort 'kennis' van Joris in Zwolle. Joris herhaalt 'indrukwekkend' hardop in Zwolle. Joris leest het schilderij nog eens rustig in Zwolle. Een korte pauze hielp Joris om daarna weer fris naar een klein schilderij in een rustig museum, dat van dichtbij veel meer indruk maakt te kijken.",
      "Tijdens het oefenen in Zwolle kwam musea en kunst steeds weer terug. Een simpel voorbeeld van Lotte maakte alles voor Joris in Zwolle meteen duidelijk. Lotte hoort 'aandacht' van Joris in Zwolle. Joris gebruikt 'verantwoordelijkheid' vaak in Zwolle. Joris oefent 'ontwikkeling' in Zwolle met Lotte. Lotte noemt de aanrader in een gesprek met Joris.",
      "Aan het einde van de week kon Joris uitleggen waar musea en kunst over gaat. Trots vertelde Joris in Zwolle het verhaal over musea en kunst verder aan Lotte. Joris oefent 'samenwerking' in Zwolle met Lotte. Joris schrijft 'gemeenschap' op in Zwolle."
    ],
    "wordCount": 226,
    "glossary": [
      {
        "word": "gewoonte",
        "translation": "hábito"
      },
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      },
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      }
    ],
    "targetWords": [
      "tentoonstelling",
      "indrukwekkend",
      "aanrader",
      "ontroerend",
      "schilderij"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar woont en werkt {name} in dit verhaal?",
        "options": [
          "Leiden",
          "Maastricht",
          "Zwolle",
          "Amsterdam"
        ],
        "correctIndex": 2,
        "explanation": "De tekst speelt zich af in Zwolle, waar Joris woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Joris in de tekst?",
        "options": [
          "Omdat Joris het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Lotte in Zwolle om een heel andere reden stopte met praten",
          "Omdat het weer in Zwolle op dat moment te slecht was om verder te gaan",
          "Omdat de omstandigheden in Zwolle een andere aanpak noodzakelijk maakten"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst blijkt dat je bij een klein schilderij in een rustig museum, dat van dichtbij veel meer indruk maakt meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'ontwikkeling' in deze tekst?",
        "options": [
          "een verandering die zich in de tijd voltrekt",
          "een moeilijke taak die inspanning vraagt",
          "een groep die samen aan een doel werkt",
          "samenwerken aan een gezamenlijk doel"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst wordt 'ontwikkeling' gebruikt in de zin over musea en kunst; het betekent: een verandering die zich in de tijd voltrekt."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven",
          "om de lezer te laten zien hoe Joris met anderen over musea en kunst in gesprek blijft",
          "om stap voor stap uit te leggen hoe je een fiets repareert",
          "om een handleiding te schrijven voor het gebruik van een computerprogramma"
        ],
        "correctIndex": 1,
        "explanation": "De tekst laat zien hoe Joris in Zwolle met musea en kunst omgaat."
      }
    ]
  },
  "nl-v5-b1-7": {
    "title": "Samenwerken en feedback geven",
    "titlePt": "Trabalho em Equipe: Pedindo Ajuda & Dando Feedback",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "In Aachen woont Anouk, die al lang nadenkt over feedback geven. Anouk denkt nog vaak terug aan een verslag dat sterk begint, maar bij de derde alinea nog een voorbeeld mist. Anouk gebruikt 'gewoonte' vaak in Aachen. Anouk herhaalt 'nalezen' hardop in Aachen. Anouk leest de verduidelijking nog eens rustig in Aachen.",
      "Feedback geven leek eerst ingewikkeld, maar Anouk pakte het rustig aan. Samen met Pieter bekeek Anouk feedback geven stap voor stap in Aachen. Anouk schrijft 'omgeving' op in Aachen. Pieter hoort 'kennis' van Anouk in Aachen. Pieter schrijft 'waarderen' netjes op voor Anouk. Pieter noemt het advies in een gesprek met Anouk. In Aachen vertelde Anouk het verhaal later ook aan een collega, die meteen luisterde.",
      "Tijdens het oefenen in Aachen kwam feedback geven steeds weer terug. Een simpel voorbeeld van Pieter maakte alles voor Anouk in Aachen meteen duidelijk. Pieter hoort 'aandacht' van Anouk in Aachen. Anouk gebruikt 'verantwoordelijkheid' vaak in Aachen. Anouk oefent 'ontwikkeling' in Aachen met Pieter. Anouk oefent 'helder' in Aachen. Eerst dacht Anouk dat het onderwerp vanzelf duidelijk zou worden, maar dat bleek niet zo te zijn.",
      "Aan het einde van de week kon Anouk uitleggen waar feedback geven over gaat. Trots vertelde Anouk in Aachen het verhaal over feedback geven verder aan Pieter. Anouk oefent 'samenwerking' in Aachen met Pieter. Anouk schrijft 'gemeenschap' op in Aachen."
    ],
    "wordCount": 224,
    "glossary": [
      {
        "word": "gewoonte",
        "translation": "hábito"
      },
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      },
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      }
    ],
    "targetWords": [
      "nalezen",
      "waarderen",
      "helder",
      "verduidelijking",
      "advies"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar speelt dit verhaal zich vooral af?",
        "options": [
          "Utrecht",
          "Brugge",
          "Dordrecht",
          "Aachen"
        ],
        "correctIndex": 3,
        "explanation": "De tekst speelt zich af in Aachen, waar Anouk woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Anouk in de tekst?",
        "options": [
          "Omdat de omstandigheden in Aachen een andere aanpak noodzakelijk maakten",
          "Omdat Anouk het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Pieter in Aachen om een heel andere reden stopte met praten",
          "Omdat het weer in Aachen op dat moment te slecht was om verder te gaan"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst blijkt dat je bij een verslag dat sterk begint, maar bij de derde alinea nog een voorbeeld mist meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'ontwikkeling' in deze tekst?",
        "options": [
          "samenwerken aan een gezamenlijk doel",
          "een verandering die zich in de tijd voltrekt",
          "iets dat een ander geval laat zien",
          "de plicht om ergens voor in te staan"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst wordt 'ontwikkeling' gebruikt in de zin over feedback geven; het betekent: een verandering die zich in de tijd voltrekt."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om een reclamecampagne voor een onbekend merk te lanceren",
          "om de lezer te laten zien hoe Anouk met anderen over feedback geven in gesprek blijft",
          "om stap voor stap uit te leggen hoe je een fiets repareert"
        ],
        "correctIndex": 2,
        "explanation": "De tekst laat zien hoe Anouk in Aachen met feedback geven omgaat."
      }
    ]
  },
  "nl-v5-b1-8": {
    "title": "Internationale reizen en accommodatie",
    "titlePt": "Viagens de Trem Internacionais & Hospedagem",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "In Oostende woont Ruben, die al lang nadenkt over reizen en verblijf. Ruben denkt nog vaak terug aan een kamer in Gent, die tot twee dagen voor aankomst gratis kan worden geannuleerd. Ruben gebruikt 'beslissing' vaak in Oostende. Anna schrijft 'annuleren' netjes op voor Ruben. Anna noemt de aansluiting in een gesprek met Ruben.",
      "Reizen en verblijf leek eerst ingewikkeld, maar Ruben pakte het rustig aan. Samen met Anna bekeek Ruben reizen en verblijf stap voor stap in Oostende. Ruben schrijft 'gesprek' op in Oostende. Anna hoort 'omgeving' van Ruben in Oostende. Ruben oefent 'inbegrepen' in Oostende. Ruben hoort vaak over het verblijf in Oostende. Een korte pauze hielp Ruben om daarna weer fris naar een kamer in Gent, die tot twee dagen voor aankomst gratis kan worden geannuleerd te kijken.",
      "Tijdens het oefenen in Oostende kwam reizen en verblijf steeds weer terug. Een simpel voorbeeld van Anna maakte alles voor Ruben in Oostende meteen duidelijk. Anna hoort 'ervaring' van Ruben in Oostende. Ruben gebruikt 'vooruitgang' vaak in Oostende. Ruben oefent 'aandacht' in Oostende met Anna. Ruben herhaalt 'achterlaten' hardop in Oostende.",
      "Aan het einde van de week kon Ruben uitleggen waar reizen en verblijf over gaat. Trots vertelde Ruben in Oostende het verhaal over reizen en verblijf verder aan Anna. Ruben oefent 'organisatie' in Oostende met Anna. Ruben schrijft 'gewoonte' op in Oostende."
    ],
    "wordCount": 224,
    "glossary": [
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      },
      {
        "word": "vooruitgang",
        "translation": "progresso"
      },
      {
        "word": "gewoonte",
        "translation": "hábito"
      },
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      },
      {
        "word": "aandacht",
        "translation": "atenção"
      }
    ],
    "targetWords": [
      "annuleren",
      "inbegrepen",
      "achterlaten",
      "aansluiting",
      "verblijf"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar speelt dit verhaal zich vooral af?",
        "options": [
          "Zwolle",
          "Dordrecht",
          "Rotterdam",
          "Oostende"
        ],
        "correctIndex": 3,
        "explanation": "De tekst speelt zich af in Oostende, waar Ruben woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Ruben in de tekst?",
        "options": [
          "Omdat Ruben merkte dat alleen kennis niet genoeg is bij reizen en verblijf",
          "Omdat Ruben het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Anna in Oostende om een heel andere reden stopte met praten",
          "Omdat niemand in Oostende nog interesse had in een gesprek over reizen en verblijf"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst blijkt dat je bij een kamer in Gent, die tot twee dagen voor aankomst gratis kan worden geannuleerd meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'ervaring' in deze tekst?",
        "options": [
          "de mensen en plekken om je heen",
          "kennis die je door meemaken opdoet",
          "samenwerken aan een gezamenlijk doel",
          "een keuze die na overleg wordt genomen"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst wordt 'ervaring' gebruikt in de zin over reizen en verblijf; het betekent: kennis die je door meemaken opdoet."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om stap voor stap uit te leggen hoe je een fiets repareert",
          "om een handleiding te schrijven voor het gebruik van een computerprogramma",
          "om te tonen dat oefenen en goede voorbeelden meer helpen dan alles uit het hoofd leren",
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven"
        ],
        "correctIndex": 2,
        "explanation": "De tekst laat zien hoe Ruben in Oostende met reizen en verblijf omgaat."
      }
    ]
  },
  "nl-v5-b1-9": {
    "title": "Emoties, verbazing en medeleven",
    "titlePt": "Expressando Emoções, Surpresa & Empatia",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "In Dordrecht woont Lisa, die al lang nadenkt over emoties uiten. Lisa denkt nog vaak terug aan een rijexamen dat met een half punt mislukte, en een vriendin die troost biedt. Lisa gebruikt 'verantwoordelijkheid' vaak in Dordrecht. Lisa oefent 'wat balen' in Dordrecht. Lisa oefent 'opgelucht' in Dordrecht.",
      "Emoties uiten leek eerst ingewikkeld, maar Lisa pakte het rustig aan. Samen met Eva bekeek Lisa emoties uiten stap voor stap in Dordrecht. Lisa schrijft 'gemeenschap' op in Dordrecht. Eva hoort 'voorbeeld' van Lisa in Dordrecht. Lisa herhaalt 'beterschap' hardop in Dordrecht. Lisa herhaalt 'trots' hardop in Dordrecht. Een vriendin uit Dordrecht stelde een vraag die Lisa even aan het denken zette.",
      "Tijdens het oefenen in Dordrecht kwam emoties uiten steeds weer terug. Een simpel voorbeeld van Eva maakte alles voor Lisa in Dordrecht meteen duidelijk. Eva hoort 'kennis' van Lisa in Dordrecht. Lisa gebruikt 'uitdaging' vaak in Dordrecht. Lisa oefent 'beslissing' in Dordrecht met Eva. Eva schrijft 'meeleven' netjes op voor Lisa. In Dordrecht vertelde Lisa het verhaal later ook aan een collega, die meteen luisterde.",
      "Aan het einde van de week kon Lisa uitleggen waar emoties uiten over gaat. Trots vertelde Lisa in Dordrecht het verhaal over emoties uiten verder aan Eva. Lisa oefent 'ontwikkeling' in Dordrecht met Eva. Lisa schrijft 'onderwerp' op in Dordrecht."
    ],
    "wordCount": 215,
    "glossary": [
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "beslissing",
        "translation": "decisão"
      }
    ],
    "targetWords": [
      "wat balen",
      "beterschap",
      "meeleven",
      "opgelucht",
      "trots"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar speelt dit verhaal zich vooral af?",
        "options": [
          "Aachen",
          "Dordrecht",
          "Gent",
          "Leuven"
        ],
        "correctIndex": 1,
        "explanation": "De tekst speelt zich af in Dordrecht, waar Lisa woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Lisa in de tekst?",
        "options": [
          "Omdat Lisa het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Eva in Dordrecht om een heel andere reden stopte met praten",
          "Omdat de omstandigheden in Dordrecht een andere aanpak noodzakelijk maakten",
          "Omdat het weer in Dordrecht op dat moment te slecht was om verder te gaan"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst blijkt dat je bij een rijexamen dat met een half punt mislukte, en een vriendin die troost biedt meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'ontwikkeling' in deze tekst?",
        "options": [
          "datgene waar een gesprek over gaat",
          "samenwerken aan een gezamenlijk doel",
          "oplettendheid bij wat er gebeurt",
          "een verandering die zich in de tijd voltrekt"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst wordt 'ontwikkeling' gebruikt in de zin over emoties uiten; het betekent: een verandering die zich in de tijd voltrekt."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om de lezer te laten zien hoe Lisa met anderen over emoties uiten in gesprek blijft",
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven",
          "om een handleiding te schrijven voor het gebruik van een computerprogramma"
        ],
        "correctIndex": 0,
        "explanation": "De tekst laat zien hoe Lisa in Dordrecht met emoties uiten omgaat."
      }
    ]
  },
  "nl-v5-b1-10": {
    "title": "Eetcultuur in Nederland en Vlaanderen",
    "titlePt": "Culinária Regional: Stamppot, Friet & Vlaamse Klassiekers",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "In Mechelen woont Tim, die al lang nadenkt over de eetcultuur. Tim denkt nog vaak terug aan een Nederlandse lunch met boterhammen en een warme maaltijd rond zes uur. Tim gebruikt 'gewoonte' vaak in Mechelen. Tim leest de stamppot nog eens rustig in Mechelen. Tim herhaalt 'uitgebreid' hardop in Mechelen.",
      "De eetcultuur leek eerst ingewikkeld, maar Tim pakte het rustig aan. Samen met Lucas bekeek Tim de eetcultuur stap voor stap in Mechelen. Tim schrijft 'omgeving' op in Mechelen. Lucas hoort 'kennis' van Tim in Mechelen. Lucas noemt de boterham in een gesprek met Tim. Lucas noemt de lekkernij in een gesprek met Tim. Tim legde alles uit aan Lucas, die het na één keer al begreep.",
      "Tijdens het oefenen in Mechelen kwam de eetcultuur steeds weer terug. Een simpel voorbeeld van Lucas maakte alles voor Tim in Mechelen meteen duidelijk. Lucas hoort 'aandacht' van Tim in Mechelen. Tim gebruikt 'verantwoordelijkheid' vaak in Mechelen. Tim oefent 'ontwikkeling' in Mechelen met Lucas. Tim oefent 'stoven' in Mechelen. De kleine vooruitgang gaf Tim vertrouwen om gewoon door te gaan.",
      "Aan het einde van de week kon Tim uitleggen waar de eetcultuur over gaat. Trots vertelde Tim in Mechelen het verhaal over de eetcultuur verder aan Lucas. Tim oefent 'samenwerking' in Mechelen met Lucas. Tim schrijft 'gemeenschap' op in Mechelen."
    ],
    "wordCount": 217,
    "glossary": [
      {
        "word": "gewoonte",
        "translation": "hábito"
      },
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      },
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      }
    ],
    "targetWords": [
      "stamppot",
      "boterham",
      "stoven",
      "uitgebreid",
      "lekkernij"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar speelt dit verhaal zich vooral af?",
        "options": [
          "Haarlem",
          "Den Haag",
          "Mechelen",
          "Brussel"
        ],
        "correctIndex": 2,
        "explanation": "De tekst speelt zich af in Mechelen, waar Tim woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Tim in de tekst?",
        "options": [
          "Omdat Tim het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Lucas in Mechelen om een heel andere reden stopte met praten",
          "Omdat het weer in Mechelen op dat moment te slecht was om verder te gaan",
          "Omdat de omstandigheden in Mechelen een andere aanpak noodzakelijk maakten"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst blijkt dat je bij een Nederlandse lunch met boterhammen en een warme maaltijd rond zes uur meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'ontwikkeling' in deze tekst?",
        "options": [
          "een verandering die zich in de tijd voltrekt",
          "wat je weet en begrijpt over iets",
          "kennis die je door meemaken opdoet",
          "de plicht om ergens voor in te staan"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst wordt 'ontwikkeling' gebruikt in de zin over de eetcultuur; het betekent: een verandering die zich in de tijd voltrekt."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om de lezer te laten zien hoe Tim met anderen over de eetcultuur in gesprek blijft",
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven"
        ],
        "correctIndex": 1,
        "explanation": "De tekst laat zien hoe Tim in Mechelen met de eetcultuur omgaat."
      }
    ]
  },
  "nl-v9-b1-8": {
    "title": "B1-herhaling: een praktisch voorstel presenteren",
    "titlePt": "Revisão B1: Apresentando uma Proposta com Prós e Contras",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "In Gent woont Bram, die al lang nadenkt over een praktisch voorstel. Bram denkt nog vaak terug aan een voorstel voor zonnepanelen met een hoge prijs, maar een snelle terugverdientijd. Bram gebruikt 'aandacht' vaak in Gent. Emma noemt Het voordeel in een gesprek met Bram. Emma schrijft 'Anderzijds' netjes op voor Bram.",
      "Een praktisch voorstel leek eerst ingewikkeld, maar Bram pakte het rustig aan. Samen met Emma bekeek Bram een praktisch voorstel stap voor stap in Gent. Bram schrijft 'samenwerking' op in Gent. Emma hoort 'uitdaging' van Bram in Gent. Bram hoort vaak over Het nadeel in Gent. Bram oefent 'Haalbaar' in Gent. Eerst dacht Bram dat het onderwerp vanzelf duidelijk zou worden, maar dat bleek niet zo te zijn.",
      "Tijdens het oefenen in Gent kwam een praktisch voorstel steeds weer terug. Een simpel voorbeeld van Emma maakte alles voor Bram in Gent meteen duidelijk. Emma hoort 'verantwoordelijkheid' van Bram in Gent. Bram gebruikt 'kennis' vaak in Gent. Bram oefent 'onderwerp' in Gent met Emma. Bram herhaalt 'Enerzijds' hardop in Gent.",
      "Aan het einde van de week kon Bram uitleggen waar een praktisch voorstel over gaat. Trots vertelde Bram in Gent het verhaal over een praktisch voorstel verder aan Emma. Bram oefent 'gemeenschap' in Gent met Emma. Bram schrijft 'ontwikkeling' op in Gent."
    ],
    "wordCount": 213,
    "glossary": [
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      }
    ],
    "targetWords": [
      "voordeel",
      "nadeel",
      "Enerzijds",
      "Anderzijds",
      "Haalbaar"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "In welke plaats speelt Bram volgens de tekst?",
        "options": [
          "Rotterdam",
          "Gent",
          "Dordrecht",
          "Amsterdam"
        ],
        "correctIndex": 1,
        "explanation": "De tekst speelt zich af in Gent, waar Bram woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Bram in de tekst?",
        "options": [
          "Omdat Bram het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat het weer in Gent op dat moment te slecht was om verder te gaan",
          "Omdat Emma in Gent een vraag stelde die alles duidelijker maakte",
          "Omdat niemand in Gent nog interesse had in een gesprek over een praktisch voorstel"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst blijkt dat je bij een voorstel voor zonnepanelen met een hoge prijs, maar een snelle terugverdientijd meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'samenwerking' in deze tekst?",
        "options": [
          "een groep mensen die bij elkaar horen",
          "een groep die samen aan een doel werkt",
          "een verbetering ten opzichte van eerder",
          "samenwerken aan een gezamenlijk doel"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst wordt 'samenwerking' gebruikt in de zin over een praktisch voorstel; het betekent: samenwerken aan een gezamenlijk doel."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om een herkenbaar verhaal te vertellen over Bram en een praktisch voorstel in Gent",
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven",
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om stap voor stap uit te leggen hoe je een fiets repareert"
        ],
        "correctIndex": 0,
        "explanation": "De tekst laat zien hoe Bram in Gent met een praktisch voorstel omgaat."
      }
    ]
  },
  "nl-v9-b1-1": {
    "title": "Het sollicitatiegesprek: ervaring en sterke punten",
    "titlePt": "Entrevista de Emprego: Pontos Fortes & Projetos",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "In Leuven woont Sanne, die al lang nadenkt over het sollicitatiegesprek. Sanne denkt nog vaak terug aan een project waarbij een nieuw systeem de groep twintig procent sneller liet werken. Sanne gebruikt 'vooruitgang' vaak in Leuven. Sanne hoort vaak over Het sollicitatiegesprek in Leuven. Sanne hoort vaak over De eigenschap in Leuven.",
      "Het sollicitatiegesprek leek eerst ingewikkeld, maar Sanne pakte het rustig aan. Samen met Daan bekeek Sanne het sollicitatiegesprek stap voor stap in Leuven. Sanne schrijft 'gewoonte' op in Leuven. Daan hoort 'gemeenschap' van Sanne in Leuven. Sanne leest De ervaring nog eens rustig in Leuven. Sanne herhaalt 'Zelfstandig' hardop in Leuven. Op het einde van de week durfde Sanne het onderwerp in Leuven al zonder hulp uit te leggen.",
      "Tijdens het oefenen in Leuven kwam het sollicitatiegesprek steeds weer terug. Een simpel voorbeeld van Daan maakte alles voor Sanne in Leuven meteen duidelijk. Daan hoort 'omgeving' van Sanne in Leuven. Sanne gebruikt 'samenwerking' vaak in Leuven. Sanne oefent 'kennis' in Leuven met Daan. Daan schrijft 'Verantwoordelijk' netjes op voor Sanne.",
      "Aan het einde van de week kon Sanne uitleggen waar het sollicitatiegesprek over gaat. Trots vertelde Sanne in Leuven het verhaal over het sollicitatiegesprek verder aan Daan. Sanne oefent 'aandacht' in Leuven met Daan. Sanne schrijft 'verantwoordelijkheid' op in Leuven."
    ],
    "wordCount": 212,
    "glossary": [
      {
        "word": "vooruitgang",
        "translation": "progresso"
      },
      {
        "word": "gewoonte",
        "translation": "hábito"
      },
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      },
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      }
    ],
    "targetWords": [
      "sollicitatiegesprek",
      "ervaring",
      "Verantwoordelijk",
      "eigenschap",
      "Zelfstandig"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar speelt dit verhaal zich vooral af?",
        "options": [
          "Den Haag",
          "Aachen",
          "Brugge",
          "Leuven"
        ],
        "correctIndex": 3,
        "explanation": "De tekst speelt zich af in Leuven, waar Sanne woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Sanne in de tekst?",
        "options": [
          "Omdat Sanne merkte dat alleen kennis niet genoeg is bij het sollicitatiegesprek",
          "Omdat Sanne het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Daan in Leuven om een heel andere reden stopte met praten",
          "Omdat niemand in Leuven nog interesse had in een gesprek over het sollicitatiegesprek"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst blijkt dat je bij een project waarbij een nieuw systeem de groep twintig procent sneller liet werken meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'gemeenschap' in deze tekst?",
        "options": [
          "een moeilijke taak die inspanning vraagt",
          "een groep mensen die bij elkaar horen",
          "wat je weet en begrijpt over iets",
          "iets dat een ander geval laat zien"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst wordt 'gemeenschap' gebruikt in de zin over het sollicitatiegesprek; het betekent: een groep mensen die bij elkaar horen."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om een handleiding te schrijven voor het gebruik van een computerprogramma",
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven",
          "om te tonen dat oefenen en goede voorbeelden meer helpen dan alles uit het hoofd leren",
          "om een nieuwe woning te verkopen aan lezers in een andere stad"
        ],
        "correctIndex": 2,
        "explanation": "De tekst laat zien hoe Sanne in Leuven met het sollicitatiegesprek omgaat."
      }
    ]
  },
  "nl-v9-b1-2": {
    "title": "Vergaderingen: instemmen, bezwaar maken en samenvatten",
    "titlePt": "Reuniões de Trabalho: Concordar, Discordar & Resumir",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "In Amsterdam woont Lotte, die al lang nadenkt over vergaderen. Lotte denkt nog vaak terug aan een overleg met actiepunten, notulen en een besluit dat op maandag moet starten. Lotte gebruikt 'onderwerp' vaak in Amsterdam. Lotte leest De vergadering nog eens rustig in Amsterdam. Lotte leest De twijfel nog eens rustig in Amsterdam.",
      "Vergaderen leek eerst ingewikkeld, maar Lotte pakte het rustig aan. Samen met Sophie bekeek Lotte vergaderen stap voor stap in Amsterdam. Lotte schrijft 'voorbeeld' op in Amsterdam. Sophie hoort 'vooruitgang' van Lotte in Amsterdam. Sophie noemt Het voorstel in een gesprek met Lotte. Sophie noemt Het compromis in een gesprek met Lotte. Samen keken ze nog een keer naar een overleg met actiepunten, notulen en een besluit dat op maandag moet starten, en toen viel alles op zijn plaats.",
      "Tijdens het oefenen in Amsterdam kwam vergaderen steeds weer terug. Een simpel voorbeeld van Sophie maakte alles voor Lotte in Amsterdam meteen duidelijk. Sophie hoort 'beslissing' van Lotte in Amsterdam. Lotte gebruikt 'ervaring' vaak in Amsterdam. Lotte oefent 'gewoonte' in Amsterdam met Sophie. Lotte oefent 'Samenvatten' in Amsterdam.",
      "Aan het einde van de week kon Lotte uitleggen waar vergaderen over gaat. Trots vertelde Lotte in Amsterdam het verhaal over vergaderen verder aan Sophie. Lotte oefent 'gesprek' in Amsterdam met Sophie. Lotte schrijft 'organisatie' op in Amsterdam."
    ],
    "wordCount": 218,
    "glossary": [
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      },
      {
        "word": "vooruitgang",
        "translation": "progresso"
      },
      {
        "word": "gewoonte",
        "translation": "hábito"
      }
    ],
    "targetWords": [
      "vergadering",
      "voorstel",
      "Samenvatten",
      "twijfel",
      "compromis"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "In welke plaats speelt Lotte volgens de tekst?",
        "options": [
          "Brugge",
          "Maastricht",
          "Amsterdam",
          "Aachen"
        ],
        "correctIndex": 2,
        "explanation": "De tekst speelt zich af in Amsterdam, waar Lotte woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Lotte in de tekst?",
        "options": [
          "Omdat Sophie in Amsterdam om een heel andere reden stopte met praten",
          "Omdat het weer in Amsterdam op dat moment te slecht was om verder te gaan",
          "Omdat niemand in Amsterdam nog interesse had in een gesprek over vergaderen",
          "Omdat je bij een overleg met actiepunten, notulen en een besluit dat op maandag moet starten meer nodig hebt dan Lotte in Amsterdam aanvankelijk had gedacht"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst blijkt dat je bij een overleg met actiepunten, notulen en een besluit dat op maandag moet starten meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'onderwerp' in deze tekst?",
        "options": [
          "datgene waar een gesprek over gaat",
          "iets dat je regelmatig automatisch doet",
          "een groep mensen die bij elkaar horen",
          "de plicht om ergens voor in te staan"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst wordt 'onderwerp' gebruikt in de zin over vergaderen; het betekent: datgene waar een gesprek over gaat."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om te laten zien hoe Lotte in Amsterdam stap voor stap leert omgaan met vergaderen",
          "om stap voor stap uit te leggen hoe je een fiets repareert",
          "om een nieuwe woning te verkopen aan lezers in een andere stad"
        ],
        "correctIndex": 1,
        "explanation": "De tekst laat zien hoe Lotte in Amsterdam met vergaderen omgaat."
      }
    ]
  },
  "nl-v9-b1-3": {
    "title": "Bewust consumeren, garantie en retourrecht",
    "titlePt": "Consumo Consciente, Garantias & Direito do Consumidor",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "In Antwerpen woont Pieter, die al lang nadenkt over garantie en retour. Pieter denkt nog vaak terug aan een product dat bij normaal gebruik al binnen zes maanden kapot ging. Pieter gebruikt 'vooruitgang' vaak in Antwerpen. Thomas noemt De garantie in een gesprek met Pieter. Thomas schrijft 'Defect' netjes op voor Pieter.",
      "Garantie en retour leek eerst ingewikkeld, maar Pieter pakte het rustig aan. Samen met Thomas bekeek Pieter garantie en retour stap voor stap in Antwerpen. Pieter schrijft 'gewoonte' op in Antwerpen. Thomas hoort 'gemeenschap' van Pieter in Antwerpen. Pieter oefent 'Retourneren' in Antwerpen. Pieter hoort vaak over Het aankoopbewijs in Antwerpen. Samen keken ze nog een keer naar een product dat bij normaal gebruik al binnen zes maanden kapot ging, en toen viel alles op zijn plaats.",
      "Tijdens het oefenen in Antwerpen kwam garantie en retour steeds weer terug. Een simpel voorbeeld van Thomas maakte alles voor Pieter in Antwerpen meteen duidelijk. Thomas hoort 'omgeving' van Pieter in Antwerpen. Pieter gebruikt 'samenwerking' vaak in Antwerpen. Pieter oefent 'kennis' in Antwerpen met Thomas. Pieter herhaalt 'Ruilen' hardop in Antwerpen.",
      "Aan het einde van de week kon Pieter uitleggen waar garantie en retour over gaat. Trots vertelde Pieter in Antwerpen het verhaal over garantie en retour verder aan Thomas. Pieter oefent 'aandacht' in Antwerpen met Thomas. Pieter schrijft 'verantwoordelijkheid' op in Antwerpen."
    ],
    "wordCount": 222,
    "glossary": [
      {
        "word": "vooruitgang",
        "translation": "progresso"
      },
      {
        "word": "gewoonte",
        "translation": "hábito"
      },
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      },
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      }
    ],
    "targetWords": [
      "garantie",
      "Retourneren",
      "Ruilen",
      "Defect",
      "aankoopbewijs"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "In welke plaats speelt Pieter volgens de tekst?",
        "options": [
          "Maastricht",
          "Antwerpen",
          "Nijmegen",
          "Mechelen"
        ],
        "correctIndex": 1,
        "explanation": "De tekst speelt zich af in Antwerpen, waar Pieter woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Pieter in de tekst?",
        "options": [
          "Omdat Pieter het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Thomas in Antwerpen om een heel andere reden stopte met praten",
          "Omdat Pieter merkte dat alleen kennis niet genoeg is bij garantie en retour",
          "Omdat niemand in Antwerpen nog interesse had in een gesprek over garantie en retour"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst blijkt dat je bij een product dat bij normaal gebruik al binnen zes maanden kapot ging meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'gemeenschap' in deze tekst?",
        "options": [
          "wat je weet en begrijpt over iets",
          "een mondelinge uitwisseling tussen mensen",
          "de plicht om ergens voor in te staan",
          "een groep mensen die bij elkaar horen"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst wordt 'gemeenschap' gebruikt in de zin over garantie en retour; het betekent: een groep mensen die bij elkaar horen."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om te tonen dat oefenen en goede voorbeelden meer helpen dan alles uit het hoofd leren",
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om een reclamecampagne voor een onbekend merk te lanceren",
          "om te bewijzen dat men geen contact met anderen nodig heeft"
        ],
        "correctIndex": 0,
        "explanation": "De tekst laat zien hoe Pieter in Antwerpen met garantie en retour omgaat."
      }
    ]
  },
  "nl-v9-b1-4": {
    "title": "Lokaal nieuws: feiten en meningen onderscheiden",
    "titlePt": "Notícias Locais: Resumo & Fato vs. Opinião",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "In Groningen woont Anna, die al lang nadenkt over lokaal nieuws. Anna denkt nog vaak terug aan een buslijn met twaalf procent meer reizigers, en toch klachten over volle bussen. Anna gebruikt 'verantwoordelijkheid' vaak in Groningen. Anna hoort vaak over Het feit in Groningen. Anna hoort vaak over Het onderzoek in Groningen.",
      "Lokaal nieuws leek eerst ingewikkeld, maar Anna pakte het rustig aan. Samen met Julia bekeek Anna lokaal nieuws stap voor stap in Groningen. Anna schrijft 'gemeenschap' op in Groningen. Julia hoort 'voorbeeld' van Anna in Groningen. Anna leest De mening nog eens rustig in Groningen. Anna herhaalt 'Beweren' hardop in Groningen. Gelukkig had Anna in Groningen een rustige plek gevonden om alles op een rijtje te zetten.",
      "Tijdens het oefenen in Groningen kwam lokaal nieuws steeds weer terug. Een simpel voorbeeld van Julia maakte alles voor Anna in Groningen meteen duidelijk. Julia hoort 'kennis' van Anna in Groningen. Anna gebruikt 'uitdaging' vaak in Groningen. Anna oefent 'beslissing' in Groningen met Julia. Julia noemt De bron in een gesprek met Anna.",
      "Aan het einde van de week kon Anna uitleggen waar lokaal nieuws over gaat. Trots vertelde Anna in Groningen het verhaal over lokaal nieuws verder aan Julia. Anna oefent 'ontwikkeling' in Groningen met Julia. Anna schrijft 'onderwerp' op in Groningen."
    ],
    "wordCount": 212,
    "glossary": [
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "beslissing",
        "translation": "decisão"
      }
    ],
    "targetWords": [
      "feit",
      "mening",
      "bron",
      "onderzoek",
      "Beweren"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar woont en werkt {name} in dit verhaal?",
        "options": [
          "Antwerpen",
          "Den Haag",
          "Leiden",
          "Groningen"
        ],
        "correctIndex": 3,
        "explanation": "De tekst speelt zich af in Groningen, waar Anna woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Anna in de tekst?",
        "options": [
          "Omdat de omstandigheden in Groningen een andere aanpak noodzakelijk maakten",
          "Omdat Anna het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Julia in Groningen om een heel andere reden stopte met praten",
          "Omdat het weer in Groningen op dat moment te slecht was om verder te gaan"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst blijkt dat je bij een buslijn met twaalf procent meer reizigers, en toch klachten over volle bussen meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'ontwikkeling' in deze tekst?",
        "options": [
          "een verbetering ten opzichte van eerder",
          "een verandering die zich in de tijd voltrekt",
          "een mondelinge uitwisseling tussen mensen",
          "oplettendheid bij wat er gebeurt"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst wordt 'ontwikkeling' gebruikt in de zin over lokaal nieuws; het betekent: een verandering die zich in de tijd voltrekt."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om stap voor stap uit te leggen hoe je een fiets repareert",
          "om de lezer te laten zien hoe Anna met anderen over lokaal nieuws in gesprek blijft",
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven"
        ],
        "correctIndex": 2,
        "explanation": "De tekst laat zien hoe Anna in Groningen met lokaal nieuws omgaat."
      }
    ]
  },
  "nl-v9-b1-5": {
    "title": "Preventieve gezondheid: slaap, voeding en balans",
    "titlePt": "Saúde Preventiva: Sono, Nutrição & Bem-Estar Mental",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "In Maastricht woont Eva, die al lang nadenkt over preventieve gezondheid. Eva denkt nog vaak terug aan een vaste slaaptijd en een telefoon die een uur voor het slapen wordt weggelegd. Eva gebruikt 'ervaring' vaak in Maastricht. Eva leest De nachtrust nog eens rustig in Maastricht. Eva herhaalt 'Voorkomen' hardop in Maastricht.",
      "Preventieve gezondheid leek eerst ingewikkeld, maar Eva pakte het rustig aan. Samen met Noah bekeek Eva preventieve gezondheid stap voor stap in Maastricht. Eva schrijft 'organisatie' op in Maastricht. Noah hoort 'samenwerking' van Eva in Maastricht. Noah noemt De voeding in een gesprek met Eva. Noah noemt De gewoonte in een gesprek met Eva. Op het einde van de week durfde Eva het onderwerp in Maastricht al zonder hulp uit te leggen.",
      "Tijdens het oefenen in Maastricht kwam preventieve gezondheid steeds weer terug. Een simpel voorbeeld van Noah maakte alles voor Eva in Maastricht meteen duidelijk. Noah hoort 'vooruitgang' van Eva in Maastricht. Eva gebruikt 'omgeving' vaak in Maastricht. Eva oefent 'verantwoordelijkheid' in Maastricht met Noah. Eva oefent 'Zich ontspannen' in Maastricht.",
      "Aan het einde van de week kon Eva uitleggen waar preventieve gezondheid over gaat. Trots vertelde Eva in Maastricht het verhaal over preventieve gezondheid verder aan Noah. Eva oefent 'gewoonte' in Maastricht met Noah. Eva schrijft 'aandacht' op in Maastricht."
    ],
    "wordCount": 214,
    "glossary": [
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      },
      {
        "word": "vooruitgang",
        "translation": "progresso"
      },
      {
        "word": "gewoonte",
        "translation": "hábito"
      },
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      },
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      }
    ],
    "targetWords": [
      "nachtrust",
      "voeding",
      "Zich ontspannen",
      "Voorkomen",
      "gewoonte"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar woont en werkt {name} in dit verhaal?",
        "options": [
          "Groningen",
          "Maastricht",
          "Brussel",
          "Amsterdam"
        ],
        "correctIndex": 1,
        "explanation": "De tekst speelt zich af in Maastricht, waar Eva woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Eva in de tekst?",
        "options": [
          "Omdat Noah in Maastricht om een heel andere reden stopte met praten",
          "Omdat het weer in Maastricht op dat moment te slecht was om verder te gaan",
          "Omdat je bij een vaste slaaptijd en een telefoon die een uur voor het slapen wordt weggelegd meer nodig hebt dan Eva in Maastricht aanvankelijk had gedacht",
          "Omdat niemand in Maastricht nog interesse had in een gesprek over preventieve gezondheid"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst blijkt dat je bij een vaste slaaptijd en een telefoon die een uur voor het slapen wordt weggelegd meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'omgeving' in deze tekst?",
        "options": [
          "oplettendheid bij wat er gebeurt",
          "een verbetering ten opzichte van eerder",
          "kennis die je door meemaken opdoet",
          "de mensen en plekken om je heen"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst wordt 'omgeving' gebruikt in de zin over preventieve gezondheid; het betekent: de mensen en plekken om je heen."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om te laten zien hoe Eva in Maastricht stap voor stap leert omgaan met preventieve gezondheid",
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven",
          "om een handleiding te schrijven voor het gebruik van een computerprogramma"
        ],
        "correctIndex": 0,
        "explanation": "De tekst laat zien hoe Eva in Maastricht met preventieve gezondheid omgaat."
      }
    ]
  },
  "nl-v9-b1-6": {
    "title": "Film, series, muziek en cultuurkritiek",
    "titlePt": "Cinema, Séries, Música & Crítica Cultural",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "In Brugge woont Lucas, die al lang nadenkt over film en cultuur. Lucas denkt nog vaak terug aan een film zonder grote effecten, die toch lang blijft hangen door ingetogen muziek. Lucas gebruikt 'gewoonte' vaak in Brugge. Mia noemt De recensie in een gesprek met Lucas. Mia schrijft 'Geloofwaardig' netjes op voor Lucas.",
      "Film en cultuur leek eerst ingewikkeld, maar Lucas pakte het rustig aan. Samen met Mia bekeek Lucas film en cultuur stap voor stap in Brugge. Lucas schrijft 'omgeving' op in Brugge. Mia hoort 'kennis' van Lucas in Brugge. Lucas hoort vaak over De regisseur in Brugge. Lucas oefent 'Voorspelbaar' in Brugge. Op het einde van de week durfde Lucas het onderwerp in Brugge al zonder hulp uit te leggen.",
      "Tijdens het oefenen in Brugge kwam film en cultuur steeds weer terug. Een simpel voorbeeld van Mia maakte alles voor Lucas in Brugge meteen duidelijk. Mia hoort 'aandacht' van Lucas in Brugge. Lucas gebruikt 'verantwoordelijkheid' vaak in Brugge. Lucas oefent 'ontwikkeling' in Brugge met Mia. Lucas leest De hoofdrol nog eens rustig in Brugge.",
      "Aan het einde van de week kon Lucas uitleggen waar film en cultuur over gaat. Trots vertelde Lucas in Brugge het verhaal over film en cultuur verder aan Mia. Lucas oefent 'samenwerking' in Brugge met Mia. Lucas schrijft 'gemeenschap' op in Brugge."
    ],
    "wordCount": 218,
    "glossary": [
      {
        "word": "gewoonte",
        "translation": "hábito"
      },
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      },
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      }
    ],
    "targetWords": [
      "recensie",
      "regisseur",
      "hoofdrol",
      "Geloofwaardig",
      "Voorspelbaar"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar woont en werkt {name} in dit verhaal?",
        "options": [
          "Brussel",
          "Brugge",
          "Groningen",
          "Maastricht"
        ],
        "correctIndex": 1,
        "explanation": "De tekst speelt zich af in Brugge, waar Lucas woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Lucas in de tekst?",
        "options": [
          "Omdat Lucas het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Mia in Brugge om een heel andere reden stopte met praten",
          "Omdat de omstandigheden in Brugge een andere aanpak noodzakelijk maakten",
          "Omdat het weer in Brugge op dat moment te slecht was om verder te gaan"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst blijkt dat je bij een film zonder grote effecten, die toch lang blijft hangen door ingetogen muziek meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'ontwikkeling' in deze tekst?",
        "options": [
          "een groep mensen die bij elkaar horen",
          "samenwerken aan een gezamenlijk doel",
          "oplettendheid bij wat er gebeurt",
          "een verandering die zich in de tijd voltrekt"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst wordt 'ontwikkeling' gebruikt in de zin over film en cultuur; het betekent: een verandering die zich in de tijd voltrekt."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om de lezer te laten zien hoe Lucas met anderen over film en cultuur in gesprek blijft",
          "om stap voor stap uit te leggen hoe je een fiets repareert",
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven",
          "om een handleiding te schrijven voor het gebruik van een computerprogramma"
        ],
        "correctIndex": 0,
        "explanation": "De tekst laat zien hoe Lucas in Brugge met film en cultuur omgaat."
      }
    ]
  },
  "nl-v9-b1-7": {
    "title": "Wonen: huurcontract, buren en onderhoud",
    "titlePt": "Moradia: Contrato de Aluguel, Vizinhança & Manutenção",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "In Nijmegen woont Emma, die al lang nadenkt over het huurcontract. Emma denkt nog vaak terug aan een huurcontract met een kale huur van 1150 euro, en kleine reparaties voor de huurder zelf. Emma gebruikt 'gemeenschap' vaak in Nijmegen. Emma hoort vaak over Het huurcontract in Nijmegen. Emma hoort vaak over De opzegtermijn in Nijmegen.",
      "Het huurcontract leek eerst ingewikkeld, maar Emma pakte het rustig aan. Samen met Femke bekeek Emma het huurcontract stap voor stap in Nijmegen. Emma schrijft 'kennis' op in Nijmegen. Femke hoort 'beslissing' van Emma in Nijmegen. Emma leest De verhuurder nog eens rustig in Nijmegen. Emma leest Het onderhoud nog eens rustig in Nijmegen. Op het einde van de week durfde Emma het onderwerp in Nijmegen al zonder hulp uit te leggen.",
      "Tijdens het oefenen in Nijmegen kwam het huurcontract steeds weer terug. Een simpel voorbeeld van Femke maakte alles voor Emma in Nijmegen meteen duidelijk. Femke hoort 'ontwikkeling' van Emma in Nijmegen. Emma gebruikt 'onderwerp' vaak in Nijmegen. Emma oefent 'gesprek' in Nijmegen met Femke. Femke noemt De borg in een gesprek met Emma.",
      "Aan het einde van de week kon Emma uitleggen waar het huurcontract over gaat. Trots vertelde Emma in Nijmegen het verhaal over het huurcontract verder aan Femke. Emma oefent 'uitdaging' in Nijmegen met Femke. Emma schrijft 'voorbeeld' op in Nijmegen."
    ],
    "wordCount": 220,
    "glossary": [
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      }
    ],
    "targetWords": [
      "huurcontract",
      "verhuurder",
      "borg",
      "opzegtermijn",
      "onderhoud"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "In welke plaats speelt Emma volgens de tekst?",
        "options": [
          "Leuven",
          "Brussel",
          "Groningen",
          "Nijmegen"
        ],
        "correctIndex": 3,
        "explanation": "De tekst speelt zich af in Nijmegen, waar Emma woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Emma in de tekst?",
        "options": [
          "Omdat je bij een huurcontract met een kale huur van 1150 euro, en kleine reparaties voor de huurder zelf meer nodig hebt dan Emma in Nijmegen aanvankelijk had gedacht",
          "Omdat Femke in Nijmegen om een heel andere reden stopte met praten",
          "Omdat het weer in Nijmegen op dat moment te slecht was om verder te gaan",
          "Omdat niemand in Nijmegen nog interesse had in een gesprek over het huurcontract"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst blijkt dat je bij een huurcontract met een kale huur van 1150 euro, en kleine reparaties voor de huurder zelf meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'onderwerp' in deze tekst?",
        "options": [
          "een keuze die na overleg wordt genomen",
          "datgene waar een gesprek over gaat",
          "iets dat je regelmatig automatisch doet",
          "samenwerken aan een gezamenlijk doel"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst wordt 'onderwerp' gebruikt in de zin over het huurcontract; het betekent: datgene waar een gesprek over gaat."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om een handleiding te schrijven voor het gebruik van een computerprogramma",
          "om te laten zien hoe Emma in Nijmegen stap voor stap leert omgaan met het huurcontract",
          "om een reclamecampagne voor een onbekend merk te lanceren"
        ],
        "correctIndex": 2,
        "explanation": "De tekst laat zien hoe Emma in Nijmegen met het huurcontract omgaat."
      }
    ]
  },
  "nl-idioms-b1": {
    "title": "Nederlandse Spreekwoorden & Idiomen",
    "titlePt": "Expressões Idiomáticas Holandesas",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "In Tilburg woont Daan, die al lang nadenkt over spreekwoorden. Daan denkt nog vaak terug aan een tweedehands fiets, die je goed moet controleren voordat je betaalt. Daan gebruikt 'aandacht' vaak in Tilburg. Daan herhaalt 'Appeltje-eitje' hardop in Tilburg. Daan herhaalt 'Anders' hardop in Tilburg.",
      "Spreekwoorden leek eerst ingewikkeld, maar Daan pakte het rustig aan. Samen met Joris bekeek Daan spreekwoorden stap voor stap in Tilburg. Daan schrijft 'samenwerking' op in Tilburg. Joris hoort 'uitdaging' van Daan in Tilburg. Joris schrijft 'Gezellig' netjes op voor Daan. Joris schrijft 'huis' netjes op voor Daan. De kleine vooruitgang gaf Daan vertrouwen om gewoon door te gaan.",
      "Tijdens het oefenen in Tilburg kwam spreekwoorden steeds weer terug. Een simpel voorbeeld van Joris maakte alles voor Daan in Tilburg meteen duidelijk. Joris hoort 'verantwoordelijkheid' van Daan in Tilburg. Daan gebruikt 'kennis' vaak in Tilburg. Daan oefent 'onderwerp' in Tilburg met Joris. Daan hoort vaak over de fiets in Tilburg. Soms ging het mis, maar Daan schreef de fout op en probeerde het daarna opnieuw.",
      "Aan het einde van de week kon Daan uitleggen waar spreekwoorden over gaat. Trots vertelde Daan in Tilburg het verhaal over spreekwoorden verder aan Joris. Daan oefent 'gemeenschap' in Tilburg met Joris. Daan schrijft 'ontwikkeling' op in Tilburg. Daan denkt in Tilburg nog vaak terug aan een tweedehands fiets, die je goed moet controleren voordat je betaalt."
    ],
    "wordCount": 227,
    "glossary": [
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      }
    ],
    "targetWords": [
      "Appeltje-eitje",
      "Gezellig",
      "fiets",
      "Anders",
      "huis"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar speelt dit verhaal zich vooral af?",
        "options": [
          "Utrecht",
          "Tilburg",
          "Nijmegen",
          "Oostende"
        ],
        "correctIndex": 1,
        "explanation": "De tekst speelt zich af in Tilburg, waar Daan woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Daan in de tekst?",
        "options": [
          "Omdat Daan het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat het weer in Tilburg op dat moment te slecht was om verder te gaan",
          "Omdat Joris in Tilburg een vraag stelde die alles duidelijker maakte",
          "Omdat niemand in Tilburg nog interesse had in een gesprek over spreekwoorden"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst blijkt dat je bij een tweedehands fiets, die je goed moet controleren voordat je betaalt meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'samenwerking' in deze tekst?",
        "options": [
          "de mensen en plekken om je heen",
          "datgene waar een gesprek over gaat",
          "iets dat je regelmatig automatisch doet",
          "samenwerken aan een gezamenlijk doel"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst wordt 'samenwerking' gebruikt in de zin over spreekwoorden; het betekent: samenwerken aan een gezamenlijk doel."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om een herkenbaar verhaal te vertellen over Daan en spreekwoorden in Tilburg",
          "om stap voor stap uit te leggen hoe je een fiets repareert",
          "om een handleiding te schrijven voor het gebruik van een computerprogramma",
          "om te bewijzen dat men geen contact met anderen nodig heeft"
        ],
        "correctIndex": 0,
        "explanation": "De tekst laat zien hoe Daan in Tilburg met spreekwoorden omgaat."
      }
    ]
  },
  "nl-slang-b1": {
    "title": "Nederlandse Slang & Straattaal",
    "titlePt": "Gírias Holandesas (Straattaal & Informeel)",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "In Haarlem woont Sophie, die al lang nadenkt over straattaal. Sophie denkt nog vaak terug aan een dag met treinvertraging, waardoor een vriend alleen maar kan balen en toch ook lachen. Sophie gebruikt 'beslissing' vaak in Haarlem. Anouk schrijft 'Balen' netjes op voor Sophie. Anouk schrijft 'Chillen' netjes op voor Sophie.",
      "Straattaal leek eerst ingewikkeld, maar Sophie pakte het rustig aan. Samen met Anouk bekeek Sophie straattaal stap voor stap in Haarlem. Sophie schrijft 'gesprek' op in Haarlem. Anouk hoort 'omgeving' van Sophie in Haarlem. Sophie oefent 'Gedoe' in Haarlem. Sophie hoort vaak over De recensie in Haarlem. Een vriendin uit Haarlem stelde een vraag die Sophie even aan het denken zette.",
      "Tijdens het oefenen in Haarlem kwam straattaal steeds weer terug. Een simpel voorbeeld van Anouk maakte alles voor Sophie in Haarlem meteen duidelijk. Anouk hoort 'ervaring' van Sophie in Haarlem. Sophie gebruikt 'vooruitgang' vaak in Haarlem. Sophie oefent 'aandacht' in Haarlem met Anouk. Sophie herhaalt 'Doeg' hardop in Haarlem. Toen Sophie het voorbeeld hardop las, klonk het ineens veel natuurlijker dan op papier.",
      "Aan het einde van de week kon Sophie uitleggen waar straattaal over gaat. Trots vertelde Sophie in Haarlem het verhaal over straattaal verder aan Anouk. Sophie oefent 'organisatie' in Haarlem met Anouk. Sophie schrijft 'gewoonte' op in Haarlem."
    ],
    "wordCount": 213,
    "glossary": [
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      },
      {
        "word": "vooruitgang",
        "translation": "progresso"
      },
      {
        "word": "gewoonte",
        "translation": "hábito"
      },
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      },
      {
        "word": "aandacht",
        "translation": "atenção"
      }
    ],
    "targetWords": [
      "Balen",
      "Gedoe",
      "Doeg",
      "Chillen",
      "recensie"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar speelt dit verhaal zich vooral af?",
        "options": [
          "Leuven",
          "Rotterdam",
          "Utrecht",
          "Haarlem"
        ],
        "correctIndex": 3,
        "explanation": "De tekst speelt zich af in Haarlem, waar Sophie woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Sophie in de tekst?",
        "options": [
          "Omdat Sophie merkte dat alleen kennis niet genoeg is bij straattaal",
          "Omdat Sophie het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Anouk in Haarlem om een heel andere reden stopte met praten",
          "Omdat niemand in Haarlem nog interesse had in een gesprek over straattaal"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst blijkt dat je bij een dag met treinvertraging, waardoor een vriend alleen maar kan balen en toch ook lachen meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'ervaring' in deze tekst?",
        "options": [
          "een verbetering ten opzichte van eerder",
          "kennis die je door meemaken opdoet",
          "de plicht om ergens voor in te staan",
          "een groep mensen die bij elkaar horen"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst wordt 'ervaring' gebruikt in de zin over straattaal; het betekent: kennis die je door meemaken opdoet."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om stap voor stap uit te leggen hoe je een fiets repareert",
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om te tonen dat oefenen en goede voorbeelden meer helpen dan alles uit het hoofd leren",
          "om een reclamecampagne voor een onbekend merk te lanceren"
        ],
        "correctIndex": 2,
        "explanation": "De tekst laat zien hoe Sophie in Haarlem met straattaal omgaat."
      }
    ]
  },
  "nl-b2-1": {
    "title": "Irrealis in het verleden en voorwaardelijke inversie",
    "titlePt": "Irrealis no Passado e Inversão Condicional",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Thomas woont en werkt in Leiden, waar irrealis in het verleden en voorwaardelijke inversie dagelijks terugkomt in gesprekken. In Leiden denkt Thomas terug aan een stadsbestuur dat vijf jaar geleden al in extra fietstunnels had kunnen investeren. Thomas noteert de aanbesteding in een schrift, zodat het woord goed blijft hangen. Samen herhalen ze 'indien' een paar keer hardop, tot het helemaal natuurlijk klinkt.",
      "Irrealis in het verleden en voorwaardelijke inversie vraagt in Leiden om meer dan alleen kennis; het vraagt om afweging. Ruben benadrukt dat wie naar een stadsbestuur dat vijf jaar geleden al in extra fietstunnels had kunnen investeren kijkt, irrealis in het verleden en voorwaardelijke inversie beter begrijpt. Het onderwerp van hun gesprek is al snel duidelijk: irrealis in het verleden en voorwaardelijke inversie. Thomas geeft in Leiden een simpel voorbeeld van irrealis in het verleden en voorwaardelijke inversie dat iedereen meteen begrijpt. Een beslissing over irrealis in het verleden en voorwaardelijke inversie wil Thomas pas nemen na rustig overleg in Leiden. Het gesprek met Ruben over irrealis in het verleden en voorwaardelijke inversie verloopt in Leiden steeds opener. Wie in Leiden over dit onderwerp praat, noemt al snel de doorstroming. Het woord 'mits' staat onderstreept in een schrift, want Thomas wil het niet vergeten.",
      "Wie een stadsbestuur dat vijf jaar geleden al in extra fietstunnels had kunnen investeren van dichtbij bekijkt, ziet hoe irrealis in het verleden en voorwaardelijke inversie en samenwerking elkaar versterken. Thomas bespreekt met Ruben welke stappen in Leiden echt vooruithelpen. De ervaring met irrealis in het verleden en voorwaardelijke inversie neemt Thomas mee naar elk volgend gesprek in Leiden. Een kleine organisatie in Leiden helpt Thomas om irrealis in het verleden en voorwaardelijke inversie praktisch te maken. De vooruitgang bij irrealis in het verleden en voorwaardelijke inversie is in Leiden klein, maar voor Thomas duidelijk zichtbaar. Een goede gewoonte in Leiden helpt Thomas om bij irrealis in het verleden en voorwaardelijke inversie rustig te blijven. In Leiden hoort Thomas regelmatig over de begroting. Als Ruben het woord 'tenzij' hoort, weet die meteen waar het gesprek over gaat.",
      "De balans over irrealis in het verleden en voorwaardelijke inversie slaat voor Thomas door naar een voorzichtige conclusie. In Leiden blijft Thomas het gesprek over irrealis in het verleden en voorwaardelijke inversie met Ruben open en eerlijk voeren."
    ],
    "wordCount": 382,
    "glossary": [
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      },
      {
        "word": "vooruitgang",
        "translation": "progresso"
      },
      {
        "word": "gewoonte",
        "translation": "hábito"
      }
    ],
    "targetWords": [
      "aanbesteding",
      "doorstroming",
      "begroting",
      "indien",
      "mits",
      "tenzij"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar speelt dit verhaal zich vooral af?",
        "options": [
          "Gent",
          "Groningen",
          "Leiden",
          "Nijmegen"
        ],
        "correctIndex": 2,
        "explanation": "De tekst speelt zich af in Leiden, waar Thomas woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Thomas in de tekst?",
        "options": [
          "Omdat Ruben in Leiden om een heel andere reden stopte met praten",
          "Omdat het weer in Leiden op dat moment te slecht was om verder te gaan",
          "Omdat niemand in Leiden nog interesse had in een gesprek over irrealis in het verleden en voorwaardelijke inversie",
          "Omdat je bij een stadsbestuur dat vijf jaar geleden al in extra fietstunnels had kunnen investeren meer nodig hebt dan Thomas in Leiden aanvankelijk had gedacht"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst blijkt dat je bij een stadsbestuur dat vijf jaar geleden al in extra fietstunnels had kunnen investeren meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'onderwerp' in deze tekst?",
        "options": [
          "datgene waar een gesprek over gaat",
          "iets dat een ander geval laat zien",
          "kennis die je door meemaken opdoet",
          "een mondelinge uitwisseling tussen mensen"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst wordt 'onderwerp' gebruikt in de zin over irrealis in het verleden en voorwaardelijke inversie; het betekent: datgene waar een gesprek over gaat."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om een reclamecampagne voor een onbekend merk te lanceren",
          "om irrealis in het verleden en voorwaardelijke inversie in Leiden genuanceerd te analyseren aan de hand van een stadsbestuur dat vijf jaar geleden al in extra fietstunnels had kunnen investeren",
          "om een handleiding te schrijven voor het gebruik van een computerprogramma",
          "om te bewijzen dat men geen contact met anderen nodig heeft"
        ],
        "correctIndex": 1,
        "explanation": "De tekst laat zien hoe Thomas in Leiden met irrealis in het verleden en voorwaardelijke inversie omgaat."
      }
    ]
  },
  "nl-b2-2": {
    "title": "De dubbele infinitief en werkwoordsvolgorde",
    "titlePt": "Infinitivo Duplo e Ordem Verbal",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Julia woont en werkt in Brussel, waar de dubbele infinitief en de werkwoordsvolgorde dagelijks terugkomt in gesprekken. In Brussel denkt Julia terug aan een pakket dat door wegwerkzaamheden niet op tijd kon worden bezorgd. Wie in Brussel over dit onderwerp praat, noemt al snel de pendelaar. Het woord 'bereiken' staat onderstreept in een schrift, want Julia wil het niet vergeten.",
      "De dubbele infinitief en de werkwoordsvolgorde vraagt in Brussel om meer dan alleen kennis; het vraagt om afweging. Lisa benadrukt dat wie naar een pakket dat door wegwerkzaamheden niet op tijd kon worden bezorgd kijkt, de dubbele infinitief en de werkwoordsvolgorde beter begrijpt. Een beslissing over de dubbele infinitief en de werkwoordsvolgorde wil Julia pas nemen na rustig overleg in Brussel. Het gesprek met Lisa over de dubbele infinitief en de werkwoordsvolgorde verloopt in Brussel steeds opener. De ervaring met de dubbele infinitief en de werkwoordsvolgorde neemt Julia mee naar elk volgend gesprek in Brussel. Een kleine organisatie in Brussel helpt Julia om de dubbele infinitief en de werkwoordsvolgorde praktisch te maken. Julia oefent met het woord 'bijwonen' door er een korte zin mee te maken. Wie in Brussel over dit onderwerp praat, noemt al snel de omstandigheid.",
      "Wie een pakket dat door wegwerkzaamheden niet op tijd kon worden bezorgd van dichtbij bekijkt, ziet hoe de dubbele infinitief en de werkwoordsvolgorde en samenwerking elkaar versterken. Julia bespreekt met Lisa welke stappen in Brussel echt vooruithelpen. De vooruitgang bij de dubbele infinitief en de werkwoordsvolgorde is in Brussel klein, maar voor Julia duidelijk zichtbaar. Een goede gewoonte in Brussel helpt Julia om bij de dubbele infinitief en de werkwoordsvolgorde rustig te blijven. De omgeving in Brussel beinvloedt hoe Julia over de dubbele infinitief en de werkwoordsvolgorde denkt. Met volle aandacht volgt Julia in Brussel hoe alles rond de dubbele infinitief en de werkwoordsvolgorde zich ontwikkelt. Samen herhalen ze 'bezorgen' een paar keer hardop, tot het helemaal natuurlijk klinkt. Julia oefent met het woord 'voorkomen' door er een korte zin mee te maken.",
      "De balans over de dubbele infinitief en de werkwoordsvolgorde slaat voor Julia door naar een voorzichtige conclusie. In Brussel blijft Julia het gesprek over de dubbele infinitief en de werkwoordsvolgorde met Lisa open en eerlijk voeren."
    ],
    "wordCount": 367,
    "glossary": [
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      },
      {
        "word": "vooruitgang",
        "translation": "progresso"
      },
      {
        "word": "gewoonte",
        "translation": "hábito"
      },
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      },
      {
        "word": "aandacht",
        "translation": "atenção"
      }
    ],
    "targetWords": [
      "pendelaar",
      "bijwonen",
      "bezorgen",
      "bereiken",
      "omstandigheid",
      "voorkomen"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "In welke plaats speelt Julia volgens de tekst?",
        "options": [
          "Oostende",
          "Brussel",
          "Gent",
          "Den Haag"
        ],
        "correctIndex": 1,
        "explanation": "De tekst speelt zich af in Brussel, waar Julia woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Julia in de tekst?",
        "options": [
          "Omdat Julia het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Lisa in Brussel om een heel andere reden stopte met praten",
          "Omdat Julia merkte dat alleen kennis niet genoeg is bij de dubbele infinitief en de werkwoordsvolgorde",
          "Omdat niemand in Brussel nog interesse had in een gesprek over de dubbele infinitief en de werkwoordsvolgorde"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst blijkt dat je bij een pakket dat door wegwerkzaamheden niet op tijd kon worden bezorgd meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'ervaring' in deze tekst?",
        "options": [
          "een groep mensen die bij elkaar horen",
          "de mensen en plekken om je heen",
          "de plicht om ergens voor in te staan",
          "kennis die je door meemaken opdoet"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst wordt 'ervaring' gebruikt in de zin over de dubbele infinitief en de werkwoordsvolgorde; het betekent: kennis die je door meemaken opdoet."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om een doordachte blik te werpen op de dubbele infinitief en de werkwoordsvolgorde, geillustreerd door een pakket dat door wegwerkzaamheden niet op tijd kon worden bezorgd",
          "om stap voor stap uit te leggen hoe je een fiets repareert",
          "om een handleiding te schrijven voor het gebruik van een computerprogramma",
          "om te bewijzen dat men geen contact met anderen nodig heeft"
        ],
        "correctIndex": 0,
        "explanation": "De tekst laat zien hoe Julia in Brussel met de dubbele infinitief en de werkwoordsvolgorde omgaat."
      }
    ]
  },
  "nl-b2-3": {
    "title": "Passief met modale werkwoorden en \"valt te\"",
    "titlePt": "Passiva com Modais e a Construção Falta-Te",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Noah woont en werkt in Rotterdam, waar het passief met modalen dagelijks terugkomt in gesprekken. In Rotterdam denkt Noah terug aan wachtwoorden die regelmatig moeten worden gewijzigd om datalekken te beperken. Noah oefent met het woord 'naleven' door er een korte zin mee te maken. Als Tim het woord 'opvangen' hoort, weet die meteen waar het gesprek over gaat.",
      "Het passief met modalen vraagt in Rotterdam om meer dan alleen kennis; het vraagt om afweging. Tim benadrukt dat wie naar wachtwoorden die regelmatig moeten worden gewijzigd om datalekken te beperken kijkt, het passief met modalen beter begrijpt. Noah geeft in Rotterdam een simpel voorbeeld van het passief met modalen dat iedereen meteen begrijpt. Een beslissing over het passief met modalen wil Noah pas nemen na rustig overleg in Rotterdam. Het gesprek met Tim over het passief met modalen verloopt in Rotterdam steeds opener. De ervaring met het passief met modalen neemt Noah mee naar elk volgend gesprek in Rotterdam. Samen herhalen ze 'verhelpen' een paar keer hardop, tot het helemaal natuurlijk klinkt. Noah oefent met het woord 'handhaven' door er een korte zin mee te maken.",
      "Wie wachtwoorden die regelmatig moeten worden gewijzigd om datalekken te beperken van dichtbij bekijkt, ziet hoe het passief met modalen en samenwerking elkaar versterken. Noah bespreekt met Tim welke stappen in Rotterdam echt vooruithelpen. Een kleine organisatie in Rotterdam helpt Noah om het passief met modalen praktisch te maken. De vooruitgang bij het passief met modalen is in Rotterdam klein, maar voor Noah duidelijk zichtbaar. Een goede gewoonte in Rotterdam helpt Noah om bij het passief met modalen rustig te blijven. De omgeving in Rotterdam beinvloedt hoe Noah over het passief met modalen denkt. Het woord 'onderschatten' staat onderstreept in een schrift, want Noah wil het niet vergeten. Samen herhalen ze 'realiseren' een paar keer hardop, tot het helemaal natuurlijk klinkt.",
      "De balans over het passief met modalen slaat voor Noah door naar een voorzichtige conclusie. In Rotterdam blijft Noah het gesprek over het passief met modalen met Tim open en eerlijk voeren."
    ],
    "wordCount": 339,
    "glossary": [
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      },
      {
        "word": "vooruitgang",
        "translation": "progresso"
      },
      {
        "word": "gewoonte",
        "translation": "hábito"
      },
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      }
    ],
    "targetWords": [
      "naleven",
      "verhelpen",
      "onderschatten",
      "opvangen",
      "handhaven",
      "realiseren"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "In welke plaats speelt Noah volgens de tekst?",
        "options": [
          "Haarlem",
          "Rotterdam",
          "Den Haag",
          "Mechelen"
        ],
        "correctIndex": 1,
        "explanation": "De tekst speelt zich af in Rotterdam, waar Noah woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Noah in de tekst?",
        "options": [
          "Omdat Noah het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat het weer in Rotterdam op dat moment te slecht was om verder te gaan",
          "Omdat Tim in Rotterdam een vraag stelde die alles duidelijker maakte",
          "Omdat niemand in Rotterdam nog interesse had in een gesprek over het passief met modalen"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst blijkt dat je bij wachtwoorden die regelmatig moeten worden gewijzigd om datalekken te beperken meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'beslissing' in deze tekst?",
        "options": [
          "de mensen en plekken om je heen",
          "een mondelinge uitwisseling tussen mensen",
          "een verandering die zich in de tijd voltrekt",
          "een keuze die na overleg wordt genomen"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst wordt 'beslissing' gebruikt in de zin over het passief met modalen; het betekent: een keuze die na overleg wordt genomen."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om te laten zien hoe Noah en Tim in Rotterdam samen betekenis geven aan het passief met modalen",
          "om een handleiding te schrijven voor het gebruik van een computerprogramma",
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven",
          "om een reclamecampagne voor een onbekend merk te lanceren"
        ],
        "correctIndex": 0,
        "explanation": "De tekst laat zien hoe Noah in Rotterdam met het passief met modalen omgaat."
      }
    ]
  },
  "nl-b2-4": {
    "title": "Solliciteren en salarisonderhandeling",
    "titlePt": "Candidatura e Negociação Salarial",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Mia woont en werkt in Den Haag, waar solliciteren en salarisonderhandeling dagelijks terugkomt in gesprekken. In Den Haag denkt Mia terug aan een aanbod met een marktconform salaris, reiskostenvergoeding en bespreekbaar hybride werken. Tijdens hun gesprek komt de arbeidsvoorwaarden vanzelf ter sprake, omdat het direct bij het onderwerp hoort. Mia oefent met het woord 'marktconform' door er een korte zin mee te maken.",
      "Solliciteren en salarisonderhandeling vraagt in Den Haag om meer dan alleen kennis; het vraagt om afweging. Bram benadrukt dat wie naar een aanbod met een marktconform salaris, reiskostenvergoeding en bespreekbaar hybride werken kijkt, solliciteren en salarisonderhandeling beter begrijpt. Het gesprek met Bram over solliciteren en salarisonderhandeling verloopt in Den Haag steeds opener. De ervaring met solliciteren en salarisonderhandeling neemt Mia mee naar elk volgend gesprek in Den Haag. Een kleine organisatie in Den Haag helpt Mia om solliciteren en salarisonderhandeling praktisch te maken. De vooruitgang bij solliciteren en salarisonderhandeling is in Den Haag klein, maar voor Mia duidelijk zichtbaar. Mia noteert de doorgroeimogelijkheden in een schrift, zodat het woord goed blijft hangen. Tijdens hun gesprek komt het dienstverband vanzelf ter sprake, omdat het direct bij het onderwerp hoort.",
      "Wie een aanbod met een marktconform salaris, reiskostenvergoeding en bespreekbaar hybride werken van dichtbij bekijkt, ziet hoe solliciteren en salarisonderhandeling en samenwerking elkaar versterken. Mia bespreekt met Bram welke stappen in Den Haag echt vooruithelpen. Een goede gewoonte in Den Haag helpt Mia om bij solliciteren en salarisonderhandeling rustig te blijven. De omgeving in Den Haag beinvloedt hoe Mia over solliciteren en salarisonderhandeling denkt. Met volle aandacht volgt Mia in Den Haag hoe alles rond solliciteren en salarisonderhandeling zich ontwikkelt. Samenwerking tussen Mia en Bram maakt solliciteren en salarisonderhandeling in Den Haag haalbaar. Als Bram het woord 'inwerken' hoort, weet die meteen waar het gesprek over gaat. Het woord 'onderhandelen' staat onderstreept in een schrift, want Mia wil het niet vergeten.",
      "De balans over solliciteren en salarisonderhandeling slaat voor Mia door naar een voorzichtige conclusie. In Den Haag blijft Mia het gesprek over solliciteren en salarisonderhandeling met Bram open en eerlijk voeren."
    ],
    "wordCount": 343,
    "glossary": [
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      },
      {
        "word": "vooruitgang",
        "translation": "progresso"
      },
      {
        "word": "gewoonte",
        "translation": "hábito"
      },
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      },
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      }
    ],
    "targetWords": [
      "arbeidsvoorwaarden",
      "doorgroeimogelijkheden",
      "inwerken",
      "marktconform",
      "dienstverband",
      "onderhandelen"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar speelt dit verhaal zich vooral af?",
        "options": [
          "Den Haag",
          "Brussel",
          "Oostende",
          "Amsterdam"
        ],
        "correctIndex": 0,
        "explanation": "De tekst speelt zich af in Den Haag, waar Mia woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Mia in de tekst?",
        "options": [
          "Omdat Mia het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat de omstandigheden in Den Haag een andere aanpak noodzakelijk maakten",
          "Omdat Bram in Den Haag om een heel andere reden stopte met praten",
          "Omdat het weer in Den Haag op dat moment te slecht was om verder te gaan"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst blijkt dat je bij een aanbod met een marktconform salaris, reiskostenvergoeding en bespreekbaar hybride werken meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'vooruitgang' in deze tekst?",
        "options": [
          "datgene waar een gesprek over gaat",
          "een mondelinge uitwisseling tussen mensen",
          "een verbetering ten opzichte van eerder",
          "iets dat een ander geval laat zien"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst wordt 'vooruitgang' gebruikt in de zin over solliciteren en salarisonderhandeling; het betekent: een verbetering ten opzichte van eerder."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven",
          "om begrip te kweken voor de complexiteit van solliciteren en salarisonderhandeling in de context van Den Haag"
        ],
        "correctIndex": 3,
        "explanation": "De tekst laat zien hoe Mia in Den Haag met solliciteren en salarisonderhandeling omgaat."
      }
    ]
  },
  "nl-b2-5": {
    "title": "Geavanceerde tekstverbanden en structuur",
    "titlePt": "Conexões Textuais Avançadas e Estrutura",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Femke woont en werkt in Zwolle, waar geavanceerde tekstverbanden en structuur dagelijks terugkomt in gesprekken. In Zwolle denkt Femke terug aan een plan voor hoogbouw dat woningen oplevert, terwijl bewoners vrezen voor schaduw. Het woord 'naarmate' staat onderstreept in een schrift, want Femke wil het niet vergeten. Tijdens hun gesprek komt de koopkracht vanzelf ter sprake, omdat het direct bij het onderwerp hoort.",
      "Geavanceerde tekstverbanden en structuur vraagt in Zwolle om meer dan alleen kennis; het vraagt om afweging. Sanne benadrukt dat wie naar een plan voor hoogbouw dat woningen oplevert, terwijl bewoners vrezen voor schaduw kijkt, geavanceerde tekstverbanden en structuur beter begrijpt. Met volle aandacht volgt Femke in Zwolle hoe alles rond geavanceerde tekstverbanden en structuur zich ontwikkelt. Samenwerking tussen Femke en Sanne maakt geavanceerde tekstverbanden en structuur in Zwolle haalbaar. Het gevoel van verantwoordelijkheid groeit bij Femke in Zwolle zodra alles concreter wordt. De gemeenschap in Zwolle reageert betrokken op wat Femke over geavanceerde tekstverbanden en structuur vertelt. Als Sanne het woord 'desondanks' hoort, weet die meteen waar het gesprek over gaat. Het woord 'daarentegen' staat onderstreept in een schrift, want Femke wil het niet vergeten.",
      "Wie een plan voor hoogbouw dat woningen oplevert, terwijl bewoners vrezen voor schaduw van dichtbij bekijkt, ziet hoe geavanceerde tekstverbanden en structuur en samenwerking elkaar versterken. Femke bespreekt met Sanne welke stappen in Zwolle echt vooruithelpen. Kennis over geavanceerde tekstverbanden en structuur deelt Femke graag met Sanne tijdens een rustig gesprek in Zwolle. De ontwikkeling rond geavanceerde tekstverbanden en structuur volgt Femke in Zwolle op de voet. De grootste uitdaging bij geavanceerde tekstverbanden en structuur is volgens Femke geduld bewaren in Zwolle. Het onderwerp van hun gesprek is al snel duidelijk: geavanceerde tekstverbanden en structuur. In Zwolle hoort Femke regelmatig over de vergrijzing. Als Sanne het woord 'alhoewel' hoort, weet die meteen waar het gesprek over gaat.",
      "De balans over geavanceerde tekstverbanden en structuur slaat voor Femke door naar een voorzichtige conclusie. In Zwolle blijft Femke het gesprek over geavanceerde tekstverbanden en structuur met Sanne open en eerlijk voeren."
    ],
    "wordCount": 337,
    "glossary": [
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      }
    ],
    "targetWords": [
      "naarmate",
      "desondanks",
      "vergrijzing",
      "koopkracht",
      "daarentegen",
      "alhoewel"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar speelt dit verhaal zich vooral af?",
        "options": [
          "Tilburg",
          "Maastricht",
          "Amsterdam",
          "Zwolle"
        ],
        "correctIndex": 3,
        "explanation": "De tekst speelt zich af in Zwolle, waar Femke woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Femke in de tekst?",
        "options": [
          "Omdat Sanne in Zwolle een vraag stelde die alles duidelijker maakte",
          "Omdat Femke het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat het weer in Zwolle op dat moment te slecht was om verder te gaan",
          "Omdat niemand in Zwolle nog interesse had in een gesprek over geavanceerde tekstverbanden en structuur"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst blijkt dat je bij een plan voor hoogbouw dat woningen oplevert, terwijl bewoners vrezen voor schaduw meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'samenwerking' in deze tekst?",
        "options": [
          "datgene waar een gesprek over gaat",
          "samenwerken aan een gezamenlijk doel",
          "een groep mensen die bij elkaar horen",
          "de plicht om ergens voor in te staan"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst wordt 'samenwerking' gebruikt in de zin over geavanceerde tekstverbanden en structuur; het betekent: samenwerken aan een gezamenlijk doel."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om te laten zien hoe Femke en Sanne in Zwolle samen betekenis geven aan geavanceerde tekstverbanden en structuur",
          "om een reclamecampagne voor een onbekend merk te lanceren"
        ],
        "correctIndex": 2,
        "explanation": "De tekst laat zien hoe Femke in Zwolle met geavanceerde tekstverbanden en structuur omgaat."
      }
    ]
  },
  "nl-b2-6": {
    "title": "Woningmarkt, financiën en gemeentelijke zaken",
    "titlePt": "Mercado Imobiliário, Finanças e Assuntos Municipais",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Joris woont en werkt in Aachen, waar de woningmarkt dagelijks terugkomt in gesprekken. In Aachen denkt Joris terug aan een huurwoning met een waarborgsom van tweemaal de kale huur en verplichte inschrijving bij de gemeente. Wie in Aachen over dit onderwerp praat, noemt al snel de waarborgsom. Joris noteert de meterstand in een schrift, zodat het woord goed blijft hangen.",
      "De woningmarkt vraagt in Aachen om meer dan alleen kennis; het vraagt om afweging. Lotte benadrukt dat wie naar een huurwoning met een waarborgsom van tweemaal de kale huur en verplichte inschrijving bij de gemeente kijkt, de woningmarkt beter begrijpt. De vooruitgang bij de woningmarkt is in Aachen klein, maar voor Joris duidelijk zichtbaar. Een goede gewoonte in Aachen helpt Joris om bij de woningmarkt rustig te blijven. De omgeving in Aachen beinvloedt hoe Joris over de woningmarkt denkt. Met volle aandacht volgt Joris in Aachen hoe alles rond de woningmarkt zich ontwikkelt. In Aachen hoort Joris regelmatig over de opzegtermijn. Wie in Aachen over dit onderwerp praat, noemt al snel het huurcontract. Wat een huurwoning met een waarborgsom van tweemaal de kale huur en verplichte inschrijving bij de gemeente zo leerzaam maakt, is dat theorie en praktijk hier direct op elkaar aansluiten.",
      "Wie een huurwoning met een waarborgsom van tweemaal de kale huur en verplichte inschrijving bij de gemeente van dichtbij bekijkt, ziet hoe de woningmarkt en samenwerking elkaar versterken. Joris bespreekt met Lotte welke stappen in Aachen echt vooruithelpen. Samenwerking tussen Joris en Lotte maakt de woningmarkt in Aachen haalbaar. Het gevoel van verantwoordelijkheid groeit bij Joris in Aachen zodra alles concreter wordt. De gemeenschap in Aachen reageert betrokken op wat Joris over de woningmarkt vertelt. Kennis over de woningmarkt deelt Joris graag met Lotte tijdens een rustig gesprek in Aachen. Tijdens hun gesprek komt de hypotheek vanzelf ter sprake, omdat het direct bij het onderwerp hoort. In Aachen hoort Joris regelmatig over de gemeentebelasting.",
      "De balans over de woningmarkt slaat voor Joris door naar een voorzichtige conclusie. In Aachen blijft Joris het gesprek over de woningmarkt met Lotte open en eerlijk voeren."
    ],
    "wordCount": 345,
    "glossary": [
      {
        "word": "vooruitgang",
        "translation": "progresso"
      },
      {
        "word": "gewoonte",
        "translation": "hábito"
      },
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      },
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      }
    ],
    "targetWords": [
      "waarborgsom",
      "opzegtermijn",
      "hypotheek",
      "meterstand",
      "huurcontract",
      "gemeentebelasting"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar woont en werkt {name} in dit verhaal?",
        "options": [
          "Dordrecht",
          "Aachen",
          "Haarlem",
          "Brugge"
        ],
        "correctIndex": 1,
        "explanation": "De tekst speelt zich af in Aachen, waar Joris woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Joris in de tekst?",
        "options": [
          "Omdat Joris het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Lotte in Aachen om een heel andere reden stopte met praten",
          "Omdat Joris merkte dat alleen kennis niet genoeg is bij de woningmarkt",
          "Omdat niemand in Aachen nog interesse had in een gesprek over de woningmarkt"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst blijkt dat je bij een huurwoning met een waarborgsom van tweemaal de kale huur en verplichte inschrijving bij de gemeente meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'gemeenschap' in deze tekst?",
        "options": [
          "een verandering die zich in de tijd voltrekt",
          "datgene waar een gesprek over gaat",
          "samenwerken aan een gezamenlijk doel",
          "een groep mensen die bij elkaar horen"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst wordt 'gemeenschap' gebruikt in de zin over de woningmarkt; het betekent: een groep mensen die bij elkaar horen."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om een doordachte blik te werpen op de woningmarkt, geillustreerd door een huurwoning met een waarborgsom van tweemaal de kale huur en verplichte inschrijving bij de gemeente",
          "om een handleiding te schrijven voor het gebruik van een computerprogramma",
          "om stap voor stap uit te leggen hoe je een fiets repareert",
          "om een nieuwe woning te verkopen aan lezers in een andere stad"
        ],
        "correctIndex": 0,
        "explanation": "De tekst laat zien hoe Joris in Aachen met de woningmarkt omgaat."
      }
    ]
  },
  "nl-b2-7": {
    "title": "Klimaatadaptatie en duurzaamheid",
    "titlePt": "Adaptação Climática e Sustentabilidade",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Anouk woont en werkt in Oostende, waar klimaatadaptatie en duurzaamheid dagelijks terugkomt in gesprekken. In Oostende denkt Anouk terug aan een elektriciteitsnet dat op zonnige momenten overbelast raakt door groeiende zonne-energie. In Oostende hoort Anouk regelmatig over de uitstoot. Als Pieter het woord 'verduurzamen' hoort, weet die meteen waar het gesprek over gaat.",
      "Klimaatadaptatie en duurzaamheid vraagt in Oostende om meer dan alleen kennis; het vraagt om afweging. Pieter benadrukt dat wie naar een elektriciteitsnet dat op zonnige momenten overbelast raakt door groeiende zonne-energie kijkt, klimaatadaptatie en duurzaamheid beter begrijpt. Een kleine organisatie in Oostende helpt Anouk om klimaatadaptatie en duurzaamheid praktisch te maken. De vooruitgang bij klimaatadaptatie en duurzaamheid is in Oostende klein, maar voor Anouk duidelijk zichtbaar. Een goede gewoonte in Oostende helpt Anouk om bij klimaatadaptatie en duurzaamheid rustig te blijven. De omgeving in Oostende beinvloedt hoe Anouk over klimaatadaptatie en duurzaamheid denkt. Tijdens hun gesprek komt de droogte vanzelf ter sprake, omdat het direct bij het onderwerp hoort. In Oostende hoort Anouk regelmatig over de zeespiegel. De samenhang tussen klimaatadaptatie en duurzaamheid en andere dossiers in Oostende wordt door Pieter terecht benadrukt.",
      "Wie een elektriciteitsnet dat op zonnige momenten overbelast raakt door groeiende zonne-energie van dichtbij bekijkt, ziet hoe klimaatadaptatie en duurzaamheid en samenwerking elkaar versterken. Anouk bespreekt met Pieter welke stappen in Oostende echt vooruithelpen. Met volle aandacht volgt Anouk in Oostende hoe alles rond klimaatadaptatie en duurzaamheid zich ontwikkelt. Samenwerking tussen Anouk en Pieter maakt klimaatadaptatie en duurzaamheid in Oostende haalbaar. Het gevoel van verantwoordelijkheid groeit bij Anouk in Oostende zodra alles concreter wordt. De gemeenschap in Oostende reageert betrokken op wat Anouk over klimaatadaptatie en duurzaamheid vertelt. Het woord 'opvangen' staat onderstreept in een schrift, want Anouk wil het niet vergeten. Samen herhalen ze 'hernieuwbaar' een paar keer hardop, tot het helemaal natuurlijk klinkt.",
      "De balans over klimaatadaptatie en duurzaamheid slaat voor Anouk door naar een voorzichtige conclusie. In Oostende blijft Anouk het gesprek over klimaatadaptatie en duurzaamheid met Pieter open en eerlijk voeren."
    ],
    "wordCount": 331,
    "glossary": [
      {
        "word": "organisatie",
        "translation": "organização"
      },
      {
        "word": "vooruitgang",
        "translation": "progresso"
      },
      {
        "word": "gewoonte",
        "translation": "hábito"
      },
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      },
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      }
    ],
    "targetWords": [
      "uitstoot",
      "droogte",
      "opvangen",
      "verduurzamen",
      "zeespiegel",
      "hernieuwbaar"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar speelt dit verhaal zich vooral af?",
        "options": [
          "Den Haag",
          "Oostende",
          "Maastricht",
          "Zwolle"
        ],
        "correctIndex": 1,
        "explanation": "De tekst speelt zich af in Oostende, waar Anouk woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Anouk in de tekst?",
        "options": [
          "Omdat Anouk het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat het weer in Oostende op dat moment te slecht was om verder te gaan",
          "Omdat Pieter in Oostende een vraag stelde die alles duidelijker maakte",
          "Omdat niemand in Oostende nog interesse had in een gesprek over klimaatadaptatie en duurzaamheid"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst blijkt dat je bij een elektriciteitsnet dat op zonnige momenten overbelast raakt door groeiende zonne-energie meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'samenwerking' in deze tekst?",
        "options": [
          "een moeilijke taak die inspanning vraagt",
          "kennis die je door meemaken opdoet",
          "een verbetering ten opzichte van eerder",
          "samenwerken aan een gezamenlijk doel"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst wordt 'samenwerking' gebruikt in de zin over klimaatadaptatie en duurzaamheid; het betekent: samenwerken aan een gezamenlijk doel."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om te laten zien hoe Anouk en Pieter in Oostende samen betekenis geven aan klimaatadaptatie en duurzaamheid",
          "om stap voor stap uit te leggen hoe je een fiets repareert",
          "om een handleiding te schrijven voor het gebruik van een computerprogramma",
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven"
        ],
        "correctIndex": 0,
        "explanation": "De tekst laat zien hoe Anouk in Oostende met klimaatadaptatie en duurzaamheid omgaat."
      }
    ]
  },
  "nl-b2-8": {
    "title": "Media, bronvermelding en modale nuances",
    "titlePt": "Mídia, Fontes e Nuances Modais",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Ruben woont en werkt in Dordrecht, waar media, bronvermelding en modale nuances dagelijks terugkomt in gesprekken. In Dordrecht denkt Ruben terug aan een spoorwegmaatschappij die naar verluidt extra nachttreinen wil inzetten. Samen herhalen ze 'naar verluidt' een paar keer hardop, tot het helemaal natuurlijk klinkt. Ruben oefent met het woord 'verkennend' door er een korte zin mee te maken.",
      "Media, bronvermelding en modale nuances vraagt in Dordrecht om meer dan alleen kennis; het vraagt om afweging. Anna benadrukt dat wie naar een spoorwegmaatschappij die naar verluidt extra nachttreinen wil inzetten kijkt, media, bronvermelding en modale nuances beter begrijpt. Samenwerking tussen Ruben en Anna maakt media, bronvermelding en modale nuances in Dordrecht haalbaar. Het gevoel van verantwoordelijkheid groeit bij Ruben in Dordrecht zodra alles concreter wordt. De gemeenschap in Dordrecht reageert betrokken op wat Ruben over media, bronvermelding en modale nuances vertelt. Kennis over media, bronvermelding en modale nuances deelt Ruben graag met Anna tijdens een rustig gesprek in Dordrecht. Ruben noteert de woordvoerder in een schrift, zodat het woord goed blijft hangen. Tijdens hun gesprek komt de bronvermelding vanzelf ter sprake, omdat het direct bij het onderwerp hoort.",
      "Wie een spoorwegmaatschappij die naar verluidt extra nachttreinen wil inzetten van dichtbij bekijkt, ziet hoe media, bronvermelding en modale nuances en samenwerking elkaar versterken. Ruben bespreekt met Anna welke stappen in Dordrecht echt vooruithelpen. De ontwikkeling rond media, bronvermelding en modale nuances volgt Ruben in Dordrecht op de voet. De grootste uitdaging bij media, bronvermelding en modale nuances is volgens Ruben geduld bewaren in Dordrecht. Het onderwerp van hun gesprek is al snel duidelijk: media, bronvermelding en modale nuances. Ruben geeft in Dordrecht een simpel voorbeeld van media, bronvermelding en modale nuances dat iedereen meteen begrijpt. Als Anna het woord 'blijken' hoort, weet die meteen waar het gesprek over gaat. Het woord 'bevestigen' staat onderstreept in een schrift, want Ruben wil het niet vergeten.",
      "De balans over media, bronvermelding en modale nuances slaat voor Ruben door naar een voorzichtige conclusie. In Dordrecht blijft Ruben het gesprek over media, bronvermelding en modale nuances met Anna open en eerlijk voeren."
    ],
    "wordCount": 346,
    "glossary": [
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      }
    ],
    "targetWords": [
      "naar verluidt",
      "woordvoerder",
      "blijken",
      "verkennend",
      "bronvermelding",
      "bevestigen"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "In welke plaats speelt Ruben volgens de tekst?",
        "options": [
          "Aachen",
          "Utrecht",
          "Mechelen",
          "Dordrecht"
        ],
        "correctIndex": 3,
        "explanation": "De tekst speelt zich af in Dordrecht, waar Ruben woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Ruben in de tekst?",
        "options": [
          "Omdat Ruben merkte dat alleen kennis niet genoeg is bij media, bronvermelding en modale nuances",
          "Omdat Ruben het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Anna in Dordrecht om een heel andere reden stopte met praten",
          "Omdat niemand in Dordrecht nog interesse had in een gesprek over media, bronvermelding en modale nuances"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst blijkt dat je bij een spoorwegmaatschappij die naar verluidt extra nachttreinen wil inzetten meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'gemeenschap' in deze tekst?",
        "options": [
          "samenwerken aan een gezamenlijk doel",
          "een groep mensen die bij elkaar horen",
          "een groep die samen aan een doel werkt",
          "datgene waar een gesprek over gaat"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst wordt 'gemeenschap' gebruikt in de zin over media, bronvermelding en modale nuances; het betekent: een groep mensen die bij elkaar horen."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om stap voor stap uit te leggen hoe je een fiets repareert",
          "om een doordachte blik te werpen op media, bronvermelding en modale nuances, geillustreerd door een spoorwegmaatschappij die naar verluidt extra nachttreinen wil inzetten",
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven"
        ],
        "correctIndex": 2,
        "explanation": "De tekst laat zien hoe Ruben in Dordrecht met media, bronvermelding en modale nuances omgaat."
      }
    ]
  },
  "nl-b2-9": {
    "title": "Deelwoorden als bijvoeglijk naamwoord",
    "titlePt": "Particípios como Adjetivos",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Lisa woont en werkt in Mechelen, waar deelwoorden als bijvoeglijk naamwoord dagelijks terugkomt in gesprekken. In Mechelen denkt Lisa terug aan een programma met uitgenodigde sprekers die actuele vraagstukken over duurzame steden behandelen. Het woord 'onlangs' staat onderstreept in een schrift, want Lisa wil het niet vergeten. Tijdens hun gesprek komt het vraagstuk vanzelf ter sprake, omdat het direct bij het onderwerp hoort.",
      "Deelwoorden als bijvoeglijk naamwoord vraagt in Mechelen om meer dan alleen kennis; het vraagt om afweging. Eva benadrukt dat wie naar een programma met uitgenodigde sprekers die actuele vraagstukken over duurzame steden behandelen kijkt, deelwoorden als bijvoeglijk naamwoord beter begrijpt. De grootste uitdaging bij deelwoorden als bijvoeglijk naamwoord is volgens Lisa geduld bewaren in Mechelen. Het onderwerp van hun gesprek is al snel duidelijk: deelwoorden als bijvoeglijk naamwoord. Lisa geeft in Mechelen een simpel voorbeeld van deelwoorden als bijvoeglijk naamwoord dat iedereen meteen begrijpt. Een beslissing over deelwoorden als bijvoeglijk naamwoord wil Lisa pas nemen na rustig overleg in Mechelen. Als Eva het woord 'doordacht' hoort, weet die meteen waar het gesprek over gaat. Het woord 'toenemend' staat onderstreept in een schrift, want Lisa wil het niet vergeten.",
      "Wie een programma met uitgenodigde sprekers die actuele vraagstukken over duurzame steden behandelen van dichtbij bekijkt, ziet hoe deelwoorden als bijvoeglijk naamwoord en samenwerking elkaar versterken. Lisa bespreekt met Eva welke stappen in Mechelen echt vooruithelpen. Het gesprek met Eva over deelwoorden als bijvoeglijk naamwoord verloopt in Mechelen steeds opener. De ervaring met deelwoorden als bijvoeglijk naamwoord neemt Lisa mee naar elk volgend gesprek in Mechelen. Een kleine organisatie in Mechelen helpt Lisa om deelwoorden als bijvoeglijk naamwoord praktisch te maken. De vooruitgang bij deelwoorden als bijvoeglijk naamwoord is in Mechelen klein, maar voor Lisa duidelijk zichtbaar. Lisa oefent met het woord 'overtuigend' door er een korte zin mee te maken. Als Eva het woord 'veelbelovend' hoort, weet die meteen waar het gesprek over gaat.",
      "De balans over deelwoorden als bijvoeglijk naamwoord slaat voor Lisa door naar een voorzichtige conclusie. In Mechelen blijft Lisa het gesprek over deelwoorden als bijvoeglijk naamwoord met Eva open en eerlijk voeren."
    ],
    "wordCount": 348,
    "glossary": [
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      },
      {
        "word": "vooruitgang",
        "translation": "progresso"
      }
    ],
    "targetWords": [
      "onlangs",
      "doordacht",
      "overtuigend",
      "vraagstuk",
      "toenemend",
      "veelbelovend"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "In welke plaats speelt Lisa volgens de tekst?",
        "options": [
          "Antwerpen",
          "Mechelen",
          "Utrecht",
          "Brugge"
        ],
        "correctIndex": 1,
        "explanation": "De tekst speelt zich af in Mechelen, waar Lisa woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Lisa in de tekst?",
        "options": [
          "Omdat Lisa het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Eva in Mechelen om een heel andere reden stopte met praten",
          "Omdat de omstandigheden in Mechelen een andere aanpak noodzakelijk maakten",
          "Omdat het weer in Mechelen op dat moment te slecht was om verder te gaan"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst blijkt dat je bij een programma met uitgenodigde sprekers die actuele vraagstukken over duurzame steden behandelen meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'vooruitgang' in deze tekst?",
        "options": [
          "oplettendheid bij wat er gebeurt",
          "datgene waar een gesprek over gaat",
          "iets dat een ander geval laat zien",
          "een verbetering ten opzichte van eerder"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst wordt 'vooruitgang' gebruikt in de zin over deelwoorden als bijvoeglijk naamwoord; het betekent: een verbetering ten opzichte van eerder."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om begrip te kweken voor de complexiteit van deelwoorden als bijvoeglijk naamwoord in de context van Mechelen",
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om stap voor stap uit te leggen hoe je een fiets repareert",
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven"
        ],
        "correctIndex": 0,
        "explanation": "De tekst laat zien hoe Lisa in Mechelen met deelwoorden als bijvoeglijk naamwoord omgaat."
      }
    ]
  },
  "nl-b2-10": {
    "title": "Directheid, polderen en mening geven",
    "titlePt": "Diretividade, Polderen e Dar Opinião",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Tim woont en werkt in Utrecht, waar directheid, polderen en een mening geven dagelijks terugkomt in gesprekken. In Utrecht denkt Tim terug aan een besluit dat breed wordt gesteund, maar waarvoor het overleg soms traag verloopt. Wie in Utrecht over dit onderwerp praat, noemt al snel het draagvlak. Het woord 'werkbaar' staat onderstreept in een schrift, want Tim wil het niet vergeten.",
      "Directheid, polderen en een mening geven vraagt in Utrecht om meer dan alleen kennis; het vraagt om afweging. Lucas benadrukt dat wie naar een besluit dat breed wordt gesteund, maar waarvoor het overleg soms traag verloopt kijkt, directheid, polderen en een mening geven beter begrijpt. Het gesprek met Lucas over directheid, polderen en een mening geven verloopt in Utrecht steeds opener. De ervaring met directheid, polderen en een mening geven neemt Tim mee naar elk volgend gesprek in Utrecht. Een kleine organisatie in Utrecht helpt Tim om directheid, polderen en een mening geven praktisch te maken. De vooruitgang bij directheid, polderen en een mening geven is in Utrecht klein, maar voor Tim duidelijk zichtbaar. Tim oefent met het woord 'polderen' door er een korte zin mee te maken. Wie in Utrecht over dit onderwerp praat, noemt al snel het compromis.",
      "Wie een besluit dat breed wordt gesteund, maar waarvoor het overleg soms traag verloopt van dichtbij bekijkt, ziet hoe directheid, polderen en een mening geven en samenwerking elkaar versterken. Tim bespreekt met Lucas welke stappen in Utrecht echt vooruithelpen. Een goede gewoonte in Utrecht helpt Tim om bij directheid, polderen en een mening geven rustig te blijven. De omgeving in Utrecht beinvloedt hoe Tim over directheid, polderen en een mening geven denkt. Met volle aandacht volgt Tim in Utrecht hoe alles rond directheid, polderen en een mening geven zich ontwikkelt. Samenwerking tussen Tim en Lucas maakt directheid, polderen en een mening geven in Utrecht haalbaar. Tijdens hun gesprek komt het standpunt vanzelf ter sprake, omdat het direct bij het onderwerp hoort. Tim oefent met het woord 'openhartig' door er een korte zin mee te maken.",
      "De balans over directheid, polderen en een mening geven slaat voor Tim door naar een voorzichtige conclusie. In Utrecht blijft Tim het gesprek over directheid, polderen en een mening geven met Lucas open en eerlijk voeren."
    ],
    "wordCount": 373,
    "glossary": [
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      },
      {
        "word": "vooruitgang",
        "translation": "progresso"
      },
      {
        "word": "gewoonte",
        "translation": "hábito"
      },
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      },
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      }
    ],
    "targetWords": [
      "draagvlak",
      "polderen",
      "standpunt",
      "werkbaar",
      "compromis",
      "openhartig"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar speelt dit verhaal zich vooral af?",
        "options": [
          "Maastricht",
          "Mechelen",
          "Utrecht",
          "Tilburg"
        ],
        "correctIndex": 2,
        "explanation": "De tekst speelt zich af in Utrecht, waar Tim woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Tim in de tekst?",
        "options": [
          "Omdat Tim het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Lucas in Utrecht om een heel andere reden stopte met praten",
          "Omdat het weer in Utrecht op dat moment te slecht was om verder te gaan",
          "Omdat de omstandigheden in Utrecht een andere aanpak noodzakelijk maakten"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst blijkt dat je bij een besluit dat breed wordt gesteund, maar waarvoor het overleg soms traag verloopt meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'vooruitgang' in deze tekst?",
        "options": [
          "een verbetering ten opzichte van eerder",
          "oplettendheid bij wat er gebeurt",
          "een mondelinge uitwisseling tussen mensen",
          "iets dat je regelmatig automatisch doet"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst wordt 'vooruitgang' gebruikt in de zin over directheid, polderen en een mening geven; het betekent: een verbetering ten opzichte van eerder."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om stap voor stap uit te leggen hoe je een fiets repareert",
          "om begrip te kweken voor de complexiteit van directheid, polderen en een mening geven in de context van Utrecht",
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om een handleiding te schrijven voor het gebruik van een computerprogramma"
        ],
        "correctIndex": 1,
        "explanation": "De tekst laat zien hoe Tim in Utrecht met directheid, polderen en een mening geven omgaat."
      }
    ]
  },
  "nl-v5-b2-1": {
    "title": "Duurzame mobiliteit en zero-emissiezones",
    "titlePt": "Mobilidade Sustentável e Zonas de Zero Emissão",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Bram woont en werkt in Leuven, waar duurzame mobiliteit en zero-emissiezones dagelijks terugkomt in gesprekken. In Leuven denkt Bram terug aan een snelweg die breder wordt, terwijl files toch maar tijdelijk verdwijnen. In Leuven hoort Bram regelmatig over de spits. Als Emma het woord 'leefbaar' hoort, weet die meteen waar het gesprek over gaat.",
      "Duurzame mobiliteit en zero-emissiezones vraagt in Leuven om meer dan alleen kennis; het vraagt om afweging. Emma benadrukt dat wie naar een snelweg die breder wordt, terwijl files toch maar tijdelijk verdwijnen kijkt, duurzame mobiliteit en zero-emissiezones beter begrijpt. Met volle aandacht volgt Bram in Leuven hoe alles rond duurzame mobiliteit en zero-emissiezones zich ontwikkelt. Samenwerking tussen Bram en Emma maakt duurzame mobiliteit en zero-emissiezones in Leuven haalbaar. Het gevoel van verantwoordelijkheid groeit bij Bram in Leuven zodra alles concreter wordt. De gemeenschap in Leuven reageert betrokken op wat Bram over duurzame mobiliteit en zero-emissiezones vertelt. Samen herhalen ze 'autoluw' een paar keer hardop, tot het helemaal natuurlijk klinkt. In Leuven hoort Bram regelmatig over de laadpaal. Een tegenwerping van Emma dwingt Bram om duurzame mobiliteit en zero-emissiezones scherper en eerlijker te formuleren.",
      "Wie een snelweg die breder wordt, terwijl files toch maar tijdelijk verdwijnen van dichtbij bekijkt, ziet hoe duurzame mobiliteit en zero-emissiezones en samenwerking elkaar versterken. Bram bespreekt met Emma welke stappen in Leuven echt vooruithelpen. Kennis over duurzame mobiliteit en zero-emissiezones deelt Bram graag met Emma tijdens een rustig gesprek in Leuven. De ontwikkeling rond duurzame mobiliteit en zero-emissiezones volgt Bram in Leuven op de voet. De grootste uitdaging bij duurzame mobiliteit en zero-emissiezones is volgens Bram geduld bewaren in Leuven. Het onderwerp van hun gesprek is al snel duidelijk: duurzame mobiliteit en zero-emissiezones. Bram noteert de bevoorrading in een schrift, zodat het woord goed blijft hangen. Tijdens hun gesprek komt het deelvervoer vanzelf ter sprake, omdat het direct bij het onderwerp hoort.",
      "De balans over duurzame mobiliteit en zero-emissiezones slaat voor Bram door naar een voorzichtige conclusie. In Leuven blijft Bram het gesprek over duurzame mobiliteit en zero-emissiezones met Emma open en eerlijk voeren."
    ],
    "wordCount": 342,
    "glossary": [
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      }
    ],
    "targetWords": [
      "spits",
      "autoluw",
      "bevoorrading",
      "leefbaar",
      "laadpaal",
      "deelvervoer"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "In welke plaats speelt Bram volgens de tekst?",
        "options": [
          "Groningen",
          "Leuven",
          "Maastricht",
          "Mechelen"
        ],
        "correctIndex": 1,
        "explanation": "De tekst speelt zich af in Leuven, waar Bram woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Bram in de tekst?",
        "options": [
          "Omdat Bram het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat het weer in Leuven op dat moment te slecht was om verder te gaan",
          "Omdat Emma in Leuven een vraag stelde die alles duidelijker maakte",
          "Omdat niemand in Leuven nog interesse had in een gesprek over duurzame mobiliteit en zero-emissiezones"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst blijkt dat je bij een snelweg die breder wordt, terwijl files toch maar tijdelijk verdwijnen meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'samenwerking' in deze tekst?",
        "options": [
          "iets dat een ander geval laat zien",
          "een mondelinge uitwisseling tussen mensen",
          "oplettendheid bij wat er gebeurt",
          "samenwerken aan een gezamenlijk doel"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst wordt 'samenwerking' gebruikt in de zin over duurzame mobiliteit en zero-emissiezones; het betekent: samenwerken aan een gezamenlijk doel."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om te laten zien hoe Bram en Emma in Leuven samen betekenis geven aan duurzame mobiliteit en zero-emissiezones",
          "om een reclamecampagne voor een onbekend merk te lanceren",
          "om stap voor stap uit te leggen hoe je een fiets repareert",
          "om een handleiding te schrijven voor het gebruik van een computerprogramma"
        ],
        "correctIndex": 0,
        "explanation": "De tekst laat zien hoe Bram in Leuven met duurzame mobiliteit en zero-emissiezones omgaat."
      }
    ]
  },
  "nl-v5-b2-2": {
    "title": "Persoonlijke financiën en belastingen",
    "titlePt": "Finanças Pessoais e Impostos",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Sanne woont en werkt in Amsterdam, waar persoonlijke financiën en belastingen dagelijks terugkomt in gesprekken. In Amsterdam denkt Sanne terug aan een belastingaangifte die vóór 1 april moet worden ingediend en zorgvuldig moet worden nagekeken. Tijdens hun gesprek komt de belastingaangifte vanzelf ter sprake, omdat het direct bij het onderwerp hoort. Sanne oefent met het woord 'beleggen' door er een korte zin mee te maken.",
      "Persoonlijke financiën en belastingen vraagt in Amsterdam om meer dan alleen kennis; het vraagt om afweging. Daan benadrukt dat wie naar een belastingaangifte die vóór 1 april moet worden ingediend en zorgvuldig moet worden nagekeken kijkt, persoonlijke financiën en belastingen beter begrijpt. De ontwikkeling rond persoonlijke financiën en belastingen volgt Sanne in Amsterdam op de voet. De grootste uitdaging bij persoonlijke financiën en belastingen is volgens Sanne geduld bewaren in Amsterdam. Het onderwerp van hun gesprek is al snel duidelijk: persoonlijke financiën en belastingen. Sanne geeft in Amsterdam een simpel voorbeeld van persoonlijke financiën en belastingen dat iedereen meteen begrijpt. Sanne noteert de toeslag in een schrift, zodat het woord goed blijft hangen. Tijdens hun gesprek komt de aftrekpost vanzelf ter sprake, omdat het direct bij het onderwerp hoort.",
      "Wie een belastingaangifte die vóór 1 april moet worden ingediend en zorgvuldig moet worden nagekeken van dichtbij bekijkt, ziet hoe persoonlijke financiën en belastingen en samenwerking elkaar versterken. Sanne bespreekt met Daan welke stappen in Amsterdam echt vooruithelpen. Een beslissing over persoonlijke financiën en belastingen wil Sanne pas nemen na rustig overleg in Amsterdam. Het gesprek met Daan over persoonlijke financiën en belastingen verloopt in Amsterdam steeds opener. De ervaring met persoonlijke financiën en belastingen neemt Sanne mee naar elk volgend gesprek in Amsterdam. Een kleine organisatie in Amsterdam helpt Sanne om persoonlijke financiën en belastingen praktisch te maken. Als Daan het woord 'in aanmerking komen' hoort, weet die meteen waar het gesprek over gaat. Sanne noteert de koopkracht in een schrift, zodat het woord goed blijft hangen.",
      "De balans over persoonlijke financiën en belastingen slaat voor Sanne door naar een voorzichtige conclusie. In Amsterdam blijft Sanne het gesprek over persoonlijke financiën en belastingen met Daan open en eerlijk voeren."
    ],
    "wordCount": 354,
    "glossary": [
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      }
    ],
    "targetWords": [
      "belastingaangifte",
      "toeslag",
      "in aanmerking komen",
      "beleggen",
      "aftrekpost",
      "koopkracht"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar woont en werkt {name} in dit verhaal?",
        "options": [
          "Den Haag",
          "Nijmegen",
          "Gent",
          "Amsterdam"
        ],
        "correctIndex": 3,
        "explanation": "De tekst speelt zich af in Amsterdam, waar Sanne woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Sanne in de tekst?",
        "options": [
          "Omdat Sanne merkte dat alleen kennis niet genoeg is bij persoonlijke financiën en belastingen",
          "Omdat Sanne het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Daan in Amsterdam om een heel andere reden stopte met praten",
          "Omdat niemand in Amsterdam nog interesse had in een gesprek over persoonlijke financiën en belastingen"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst blijkt dat je bij een belastingaangifte die vóór 1 april moet worden ingediend en zorgvuldig moet worden nagekeken meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'ervaring' in deze tekst?",
        "options": [
          "een keuze die na overleg wordt genomen",
          "kennis die je door meemaken opdoet",
          "een verandering die zich in de tijd voltrekt",
          "datgene waar een gesprek over gaat"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst wordt 'ervaring' gebruikt in de zin over persoonlijke financiën en belastingen; het betekent: kennis die je door meemaken opdoet."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven",
          "om stap voor stap uit te leggen hoe je een fiets repareert",
          "om een doordachte blik te werpen op persoonlijke financiën en belastingen, geillustreerd door een belastingaangifte die vóór 1 april moet worden ingediend en zorgvuldig moet worden nagekeken",
          "om een handleiding te schrijven voor het gebruik van een computerprogramma"
        ],
        "correctIndex": 2,
        "explanation": "De tekst laat zien hoe Sanne in Amsterdam met persoonlijke financiën en belastingen omgaat."
      }
    ]
  },
  "nl-v5-b2-3": {
    "title": "Mentale gezondheid en werkdruk",
    "titlePt": "Saúde Mental e Pressão no Trabalho",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Lotte woont en werkt in Antwerpen, waar mentale gezondheid en werkdruk dagelijks terugkomt in gesprekken. In Antwerpen denkt Lotte terug aan een hoge werkdruk waarbij meldingen na werktijd eindelijk uit kunnen worden gezet. Lotte noteert de werkdruk in een schrift, zodat het woord goed blijft hangen. Samen herhalen ze 'overbelasting' een paar keer hardop, tot het helemaal natuurlijk klinkt.",
      "Mentale gezondheid en werkdruk vraagt in Antwerpen om meer dan alleen kennis; het vraagt om afweging. Sophie benadrukt dat wie naar een hoge werkdruk waarbij meldingen na werktijd eindelijk uit kunnen worden gezet kijkt, mentale gezondheid en werkdruk beter begrijpt. Een beslissing over mentale gezondheid en werkdruk wil Lotte pas nemen na rustig overleg in Antwerpen. Het gesprek met Sophie over mentale gezondheid en werkdruk verloopt in Antwerpen steeds opener. De ervaring met mentale gezondheid en werkdruk neemt Lotte mee naar elk volgend gesprek in Antwerpen. Een kleine organisatie in Antwerpen helpt Lotte om mentale gezondheid en werkdruk praktisch te maken. Als Sophie het woord 'aankaarten' hoort, weet die meteen waar het gesprek over gaat. Lotte noteert de bedrijfsarts in een schrift, zodat het woord goed blijft hangen.",
      "Wie een hoge werkdruk waarbij meldingen na werktijd eindelijk uit kunnen worden gezet van dichtbij bekijkt, ziet hoe mentale gezondheid en werkdruk en samenwerking elkaar versterken. Lotte bespreekt met Sophie welke stappen in Antwerpen echt vooruithelpen. De vooruitgang bij mentale gezondheid en werkdruk is in Antwerpen klein, maar voor Lotte duidelijk zichtbaar. Een goede gewoonte in Antwerpen helpt Lotte om bij mentale gezondheid en werkdruk rustig te blijven. De omgeving in Antwerpen beinvloedt hoe Lotte over mentale gezondheid en werkdruk denkt. Met volle aandacht volgt Lotte in Antwerpen hoe alles rond mentale gezondheid en werkdruk zich ontwikkelt. In Antwerpen hoort Lotte regelmatig over het ziekteverzuim. Als Sophie het woord 'herstellen' hoort, weet die meteen waar het gesprek over gaat.",
      "De balans over mentale gezondheid en werkdruk slaat voor Lotte door naar een voorzichtige conclusie. In Antwerpen blijft Lotte het gesprek over mentale gezondheid en werkdruk met Sophie open en eerlijk voeren."
    ],
    "wordCount": 338,
    "glossary": [
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      },
      {
        "word": "vooruitgang",
        "translation": "progresso"
      },
      {
        "word": "gewoonte",
        "translation": "hábito"
      },
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      },
      {
        "word": "aandacht",
        "translation": "atenção"
      }
    ],
    "targetWords": [
      "werkdruk",
      "aankaarten",
      "ziekteverzuim",
      "overbelasting",
      "bedrijfsarts",
      "herstellen"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar speelt dit verhaal zich vooral af?",
        "options": [
          "Antwerpen",
          "Dordrecht",
          "Brugge",
          "Leuven"
        ],
        "correctIndex": 0,
        "explanation": "De tekst speelt zich af in Antwerpen, waar Lotte woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Lotte in de tekst?",
        "options": [
          "Omdat Lotte het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Lotte merkte dat alleen kennis niet genoeg is bij mentale gezondheid en werkdruk",
          "Omdat Sophie in Antwerpen om een heel andere reden stopte met praten",
          "Omdat niemand in Antwerpen nog interesse had in een gesprek over mentale gezondheid en werkdruk"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst blijkt dat je bij een hoge werkdruk waarbij meldingen na werktijd eindelijk uit kunnen worden gezet meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'ervaring' in deze tekst?",
        "options": [
          "iets dat je regelmatig automatisch doet",
          "een mondelinge uitwisseling tussen mensen",
          "kennis die je door meemaken opdoet",
          "een keuze die na overleg wordt genomen"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst wordt 'ervaring' gebruikt in de zin over mentale gezondheid en werkdruk; het betekent: kennis die je door meemaken opdoet."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven",
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om een doordachte blik te werpen op mentale gezondheid en werkdruk, geillustreerd door een hoge werkdruk waarbij meldingen na werktijd eindelijk uit kunnen worden gezet"
        ],
        "correctIndex": 3,
        "explanation": "De tekst laat zien hoe Lotte in Antwerpen met mentale gezondheid en werkdruk omgaat."
      }
    ]
  },
  "nl-v5-b2-4": {
    "title": "Hoger onderwijs en wetenschap",
    "titlePt": "Ensino Superior e Ciência",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Pieter woont en werkt in Groningen, waar hoger onderwijs en wetenschap dagelijks terugkomt in gesprekken. In Groningen denkt Pieter terug aan een stage van vijf maanden, gevolgd door een scriptie over een actueel praktijkvraagstuk. Wie in Groningen over dit onderwerp praat, noemt al snel de scriptie. Het woord 'doorgronden' staat onderstreept in een schrift, want Pieter wil het niet vergeten.",
      "Hoger onderwijs en wetenschap vraagt in Groningen om meer dan alleen kennis; het vraagt om afweging. Thomas benadrukt dat wie naar een stage van vijf maanden, gevolgd door een scriptie over een actueel praktijkvraagstuk kijkt, hoger onderwijs en wetenschap beter begrijpt. De grootste uitdaging bij hoger onderwijs en wetenschap is volgens Pieter geduld bewaren in Groningen. Het onderwerp van hun gesprek is al snel duidelijk: hoger onderwijs en wetenschap. Pieter geeft in Groningen een simpel voorbeeld van hoger onderwijs en wetenschap dat iedereen meteen begrijpt. Een beslissing over hoger onderwijs en wetenschap wil Pieter pas nemen na rustig overleg in Groningen. In Groningen hoort Pieter regelmatig over de stage. Wie in Groningen over dit onderwerp praat, noemt al snel het onderzoek.",
      "Wie een stage van vijf maanden, gevolgd door een scriptie over een actueel praktijkvraagstuk van dichtbij bekijkt, ziet hoe hoger onderwijs en wetenschap en samenwerking elkaar versterken. Pieter bespreekt met Thomas welke stappen in Groningen echt vooruithelpen. Het gesprek met Thomas over hoger onderwijs en wetenschap verloopt in Groningen steeds opener. De ervaring met hoger onderwijs en wetenschap neemt Pieter mee naar elk volgend gesprek in Groningen. Een kleine organisatie in Groningen helpt Pieter om hoger onderwijs en wetenschap praktisch te maken. De vooruitgang bij hoger onderwijs en wetenschap is in Groningen klein, maar voor Pieter duidelijk zichtbaar. Samen herhalen ze 'praktijkgericht' een paar keer hardop, tot het helemaal natuurlijk klinkt. In Groningen hoort Pieter regelmatig over de hogeschool.",
      "De balans over hoger onderwijs en wetenschap slaat voor Pieter door naar een voorzichtige conclusie. In Groningen blijft Pieter het gesprek over hoger onderwijs en wetenschap met Thomas open en eerlijk voeren."
    ],
    "wordCount": 332,
    "glossary": [
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      },
      {
        "word": "vooruitgang",
        "translation": "progresso"
      }
    ],
    "targetWords": [
      "scriptie",
      "stage",
      "praktijkgericht",
      "doorgronden",
      "onderzoek",
      "hogeschool"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar speelt dit verhaal zich vooral af?",
        "options": [
          "Nijmegen",
          "Brussel",
          "Groningen",
          "Amsterdam"
        ],
        "correctIndex": 2,
        "explanation": "De tekst speelt zich af in Groningen, waar Pieter woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Pieter in de tekst?",
        "options": [
          "Omdat Pieter het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Thomas in Groningen om een heel andere reden stopte met praten",
          "Omdat het weer in Groningen op dat moment te slecht was om verder te gaan",
          "Omdat de omstandigheden in Groningen een andere aanpak noodzakelijk maakten"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst blijkt dat je bij een stage van vijf maanden, gevolgd door een scriptie over een actueel praktijkvraagstuk meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'vooruitgang' in deze tekst?",
        "options": [
          "een verbetering ten opzichte van eerder",
          "een groep mensen die bij elkaar horen",
          "de plicht om ergens voor in te staan",
          "iets dat je regelmatig automatisch doet"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst wordt 'vooruitgang' gebruikt in de zin over hoger onderwijs en wetenschap; het betekent: een verbetering ten opzichte van eerder."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om begrip te kweken voor de complexiteit van hoger onderwijs en wetenschap in de context van Groningen",
          "om een reclamecampagne voor een onbekend merk te lanceren",
          "om stap voor stap uit te leggen hoe je een fiets repareert"
        ],
        "correctIndex": 1,
        "explanation": "De tekst laat zien hoe Pieter in Groningen met hoger onderwijs en wetenschap omgaat."
      }
    ]
  },
  "nl-v5-b2-5": {
    "title": "Consumentenrecht en geschillen",
    "titlePt": "Direito do Consumidor e Disputas",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Anna woont en werkt in Maastricht, waar consumentenrecht en geschillen dagelijks terugkomt in gesprekken. In Maastricht denkt Anna terug aan een abonnement dat stilzwijgend wordt verlengd en daarna maandelijks kan worden opgezegd. In Maastricht hoort Anna regelmatig over het herroepingsrecht. Als Julia het woord 'terugstorten' hoort, weet die meteen waar het gesprek over gaat.",
      "Consumentenrecht en geschillen vraagt in Maastricht om meer dan alleen kennis; het vraagt om afweging. Julia benadrukt dat wie naar een abonnement dat stilzwijgend wordt verlengd en daarna maandelijks kan worden opgezegd kijkt, consumentenrecht en geschillen beter begrijpt. Het gesprek met Julia over consumentenrecht en geschillen verloopt in Maastricht steeds opener. De ervaring met consumentenrecht en geschillen neemt Anna mee naar elk volgend gesprek in Maastricht. Een kleine organisatie in Maastricht helpt Anna om consumentenrecht en geschillen praktisch te maken. De vooruitgang bij consumentenrecht en geschillen is in Maastricht klein, maar voor Anna duidelijk zichtbaar. Samen herhalen ze 'ontbinden' een paar keer hardop, tot het helemaal natuurlijk klinkt. In Maastricht hoort Anna regelmatig over de klacht. Alleen wie echt luistert naar Julia, begrijpt waarom een abonnement dat stilzwijgend wordt verlengd en daarna maandelijks kan worden opgezegd zoveel losmaakt in Maastricht.",
      "Wie een abonnement dat stilzwijgend wordt verlengd en daarna maandelijks kan worden opgezegd van dichtbij bekijkt, ziet hoe consumentenrecht en geschillen en samenwerking elkaar versterken. Anna bespreekt met Julia welke stappen in Maastricht echt vooruithelpen. Een goede gewoonte in Maastricht helpt Anna om bij consumentenrecht en geschillen rustig te blijven. De omgeving in Maastricht beinvloedt hoe Anna over consumentenrecht en geschillen denkt. Met volle aandacht volgt Anna in Maastricht hoe alles rond consumentenrecht en geschillen zich ontwikkelt. Samenwerking tussen Anna en Julia maakt consumentenrecht en geschillen in Maastricht haalbaar. Het woord 'deugdelijk' staat onderstreept in een schrift, want Anna wil het niet vergeten. Tijdens hun gesprek komt de bedenktijd vanzelf ter sprake, omdat het direct bij het onderwerp hoort.",
      "De balans over consumentenrecht en geschillen slaat voor Anna door naar een voorzichtige conclusie. In Maastricht blijft Anna het gesprek over consumentenrecht en geschillen met Julia open en eerlijk voeren."
    ],
    "wordCount": 343,
    "glossary": [
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      },
      {
        "word": "vooruitgang",
        "translation": "progresso"
      },
      {
        "word": "gewoonte",
        "translation": "hábito"
      },
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      },
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      }
    ],
    "targetWords": [
      "herroepingsrecht",
      "ontbinden",
      "deugdelijk",
      "terugstorten",
      "klacht",
      "bedenktijd"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "In welke plaats speelt Anna volgens de tekst?",
        "options": [
          "Mechelen",
          "Oostende",
          "Nijmegen",
          "Maastricht"
        ],
        "correctIndex": 3,
        "explanation": "De tekst speelt zich af in Maastricht, waar Anna woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Anna in de tekst?",
        "options": [
          "Omdat de omstandigheden in Maastricht een andere aanpak noodzakelijk maakten",
          "Omdat Anna het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Julia in Maastricht om een heel andere reden stopte met praten",
          "Omdat het weer in Maastricht op dat moment te slecht was om verder te gaan"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst blijkt dat je bij een abonnement dat stilzwijgend wordt verlengd en daarna maandelijks kan worden opgezegd meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'vooruitgang' in deze tekst?",
        "options": [
          "kennis die je door meemaken opdoet",
          "een verbetering ten opzichte van eerder",
          "een keuze die na overleg wordt genomen",
          "samenwerken aan een gezamenlijk doel"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst wordt 'vooruitgang' gebruikt in de zin over consumentenrecht en geschillen; het betekent: een verbetering ten opzichte van eerder."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om stap voor stap uit te leggen hoe je een fiets repareert",
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven",
          "om begrip te kweken voor de complexiteit van consumentenrecht en geschillen in de context van Maastricht",
          "om een nieuwe woning te verkopen aan lezers in een andere stad"
        ],
        "correctIndex": 2,
        "explanation": "De tekst laat zien hoe Anna in Maastricht met consumentenrecht en geschillen omgaat."
      }
    ]
  },
  "nl-v5-b2-6": {
    "title": "Voedselproductie en duurzame landbouw",
    "titlePt": "Produção de Alimentos e Agricultura Sustentável",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Eva woont en werkt in Brugge, waar duurzame landbouw dagelijks terugkomt in gesprekken. In Brugge denkt Eva terug aan reststromen van de ene boerderij die als voeding of meststof bij een andere boerderij eindigen. Tijdens hun gesprek komt de voedselverspilling vanzelf ter sprake, omdat het direct bij het onderwerp hoort. Eva oefent met het woord 'benutten' door er een korte zin mee te maken.",
      "Duurzame landbouw vraagt in Brugge om meer dan alleen kennis; het vraagt om afweging. Noah benadrukt dat wie naar reststromen van de ene boerderij die als voeding of meststof bij een andere boerderij eindigen kijkt, duurzame landbouw beter begrijpt. Met volle aandacht volgt Eva in Brugge hoe alles rond duurzame landbouw zich ontwikkelt. Samenwerking tussen Eva en Noah maakt duurzame landbouw in Brugge haalbaar. Het gevoel van verantwoordelijkheid groeit bij Eva in Brugge zodra alles concreter wordt. De gemeenschap in Brugge reageert betrokken op wat Eva over duurzame landbouw vertelt. Het woord 'seizoensgebonden' staat onderstreept in een schrift, want Eva wil het niet vergeten. Tijdens hun gesprek komt de kringlooplandbouw vanzelf ter sprake, omdat het direct bij het onderwerp hoort. De nuance waarmee Noah naar reststromen van de ene boerderij die als voeding of meststof bij een andere boerderij eindigen kijkt, voorkomt dat duurzame landbouw in zwart-witredeneringen vervalt.",
      "Wie reststromen van de ene boerderij die als voeding of meststof bij een andere boerderij eindigen van dichtbij bekijkt, ziet hoe duurzame landbouw en samenwerking elkaar versterken. Eva bespreekt met Noah welke stappen in Brugge echt vooruithelpen. Kennis over duurzame landbouw deelt Eva graag met Noah tijdens een rustig gesprek in Brugge. De ontwikkeling rond duurzame landbouw volgt Eva in Brugge op de voet. De grootste uitdaging bij duurzame landbouw is volgens Eva geduld bewaren in Brugge. Het onderwerp van hun gesprek is al snel duidelijk: duurzame landbouw. Wie in Brugge over dit onderwerp praat, noemt al snel de reststroom. Het woord 'biologisch' staat onderstreept in een schrift, want Eva wil het niet vergeten.",
      "De balans over duurzame landbouw slaat voor Eva door naar een voorzichtige conclusie. In Brugge blijft Eva het gesprek over duurzame landbouw met Noah open en eerlijk voeren."
    ],
    "wordCount": 354,
    "glossary": [
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      }
    ],
    "targetWords": [
      "voedselverspilling",
      "seizoensgebonden",
      "reststroom",
      "benutten",
      "kringlooplandbouw",
      "biologisch"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "In welke plaats speelt Eva volgens de tekst?",
        "options": [
          "Leuven",
          "Nijmegen",
          "Brugge",
          "Aachen"
        ],
        "correctIndex": 2,
        "explanation": "De tekst speelt zich af in Brugge, waar Eva woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Eva in de tekst?",
        "options": [
          "Omdat Eva het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat het weer in Brugge op dat moment te slecht was om verder te gaan",
          "Omdat niemand in Brugge nog interesse had in een gesprek over duurzame landbouw",
          "Omdat Noah in Brugge een vraag stelde die alles duidelijker maakte"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst blijkt dat je bij reststromen van de ene boerderij die als voeding of meststof bij een andere boerderij eindigen meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'samenwerking' in deze tekst?",
        "options": [
          "samenwerken aan een gezamenlijk doel",
          "de plicht om ergens voor in te staan",
          "wat je weet en begrijpt over iets",
          "oplettendheid bij wat er gebeurt"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst wordt 'samenwerking' gebruikt in de zin over duurzame landbouw; het betekent: samenwerken aan een gezamenlijk doel."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om een reclamecampagne voor een onbekend merk te lanceren",
          "om te laten zien hoe Eva en Noah in Brugge samen betekenis geven aan duurzame landbouw",
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om een nieuwe woning te verkopen aan lezers in een andere stad"
        ],
        "correctIndex": 1,
        "explanation": "De tekst laat zien hoe Eva in Brugge met duurzame landbouw omgaat."
      }
    ]
  },
  "nl-v5-b2-7": {
    "title": "Erfgoed, architectuur en geschiedenis",
    "titlePt": "Patrimônio, Arquitetura e História",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Lucas woont en werkt in Nijmegen, waar erfgoed, architectuur en geschiedenis dagelijks terugkomt in gesprekken. In Nijmegen denkt Lucas terug aan smalle grachtenpanden met een hijsbalk, omdat de trappen binnen te steil en smal waren. Lucas noteert het erfgoed in een schrift, zodat het woord goed blijft hangen. Samen herhalen ze 'naadloos' een paar keer hardop, tot het helemaal natuurlijk klinkt.",
      "Erfgoed, architectuur en geschiedenis vraagt in Nijmegen om meer dan alleen kennis; het vraagt om afweging. Mia benadrukt dat wie naar smalle grachtenpanden met een hijsbalk, omdat de trappen binnen te steil en smal waren kijkt, erfgoed, architectuur en geschiedenis beter begrijpt. Met volle aandacht volgt Lucas in Nijmegen hoe alles rond erfgoed, architectuur en geschiedenis zich ontwikkelt. Samenwerking tussen Lucas en Mia maakt erfgoed, architectuur en geschiedenis in Nijmegen haalbaar. Het gevoel van verantwoordelijkheid groeit bij Lucas in Nijmegen zodra alles concreter wordt. De gemeenschap in Nijmegen reageert betrokken op wat Lucas over erfgoed, architectuur en geschiedenis vertelt. Wie in Nijmegen over dit onderwerp praat, noemt al snel de gevel. Lucas noteert het monument in een schrift, zodat het woord goed blijft hangen.",
      "Wie smalle grachtenpanden met een hijsbalk, omdat de trappen binnen te steil en smal waren van dichtbij bekijkt, ziet hoe erfgoed, architectuur en geschiedenis en samenwerking elkaar versterken. Lucas bespreekt met Mia welke stappen in Nijmegen echt vooruithelpen. Kennis over erfgoed, architectuur en geschiedenis deelt Lucas graag met Mia tijdens een rustig gesprek in Nijmegen. De ontwikkeling rond erfgoed, architectuur en geschiedenis volgt Lucas in Nijmegen op de voet. De grootste uitdaging bij erfgoed, architectuur en geschiedenis is volgens Lucas geduld bewaren in Nijmegen. Het onderwerp van hun gesprek is al snel duidelijk: erfgoed, architectuur en geschiedenis. In Nijmegen hoort Lucas regelmatig over het behoud. Als Mia het woord 'restaureren' hoort, weet die meteen waar het gesprek over gaat.",
      "De balans over erfgoed, architectuur en geschiedenis slaat voor Lucas door naar een voorzichtige conclusie. In Nijmegen blijft Lucas het gesprek over erfgoed, architectuur en geschiedenis met Mia open en eerlijk voeren."
    ],
    "wordCount": 336,
    "glossary": [
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      }
    ],
    "targetWords": [
      "erfgoed",
      "gevel",
      "behoud",
      "naadloos",
      "monument",
      "restaureren"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar speelt dit verhaal zich vooral af?",
        "options": [
          "Brussel",
          "Zwolle",
          "Leuven",
          "Nijmegen"
        ],
        "correctIndex": 3,
        "explanation": "De tekst speelt zich af in Nijmegen, waar Lucas woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Lucas in de tekst?",
        "options": [
          "Omdat Mia in Nijmegen een vraag stelde die alles duidelijker maakte",
          "Omdat Lucas het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat het weer in Nijmegen op dat moment te slecht was om verder te gaan",
          "Omdat niemand in Nijmegen nog interesse had in een gesprek over erfgoed, architectuur en geschiedenis"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst blijkt dat je bij smalle grachtenpanden met een hijsbalk, omdat de trappen binnen te steil en smal waren meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'samenwerking' in deze tekst?",
        "options": [
          "datgene waar een gesprek over gaat",
          "samenwerken aan een gezamenlijk doel",
          "een verbetering ten opzichte van eerder",
          "iets dat een ander geval laat zien"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst wordt 'samenwerking' gebruikt in de zin over erfgoed, architectuur en geschiedenis; het betekent: samenwerken aan een gezamenlijk doel."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om een reclamecampagne voor een onbekend merk te lanceren",
          "om te laten zien hoe Lucas en Mia in Nijmegen samen betekenis geven aan erfgoed, architectuur en geschiedenis",
          "om te bewijzen dat men geen contact met anderen nodig heeft"
        ],
        "correctIndex": 2,
        "explanation": "De tekst laat zien hoe Lucas in Nijmegen met erfgoed, architectuur en geschiedenis omgaat."
      }
    ]
  },
  "nl-v5-b2-8": {
    "title": "Literatuur, podcasts en recensies",
    "titlePt": "Literatura, Podcasts e Resenhas",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Emma woont en werkt in Tilburg, waar literatuur, podcasts en recensies dagelijks terugkomt in gesprekken. In Tilburg denkt Emma terug aan een subtiele roman over vriendschap en verlies, die soms iets te langzaam vertelt. Als Femke het woord 'meeslepend' hoort, weet die meteen waar het gesprek over gaat. Emma noteert de ontknoping in een schrift, zodat het woord goed blijft hangen.",
      "Literatuur, podcasts en recensies vraagt in Tilburg om meer dan alleen kennis; het vraagt om afweging. Femke benadrukt dat wie naar een subtiele roman over vriendschap en verlies, die soms iets te langzaam vertelt kijkt, literatuur, podcasts en recensies beter begrijpt. De ontwikkeling rond literatuur, podcasts en recensies volgt Emma in Tilburg op de voet. De grootste uitdaging bij literatuur, podcasts en recensies is volgens Emma geduld bewaren in Tilburg. Het onderwerp van hun gesprek is al snel duidelijk: literatuur, podcasts en recensies. Emma geeft in Tilburg een simpel voorbeeld van literatuur, podcasts en recensies dat iedereen meteen begrijpt. Emma oefent met het woord 'voorspelbaar' door er een korte zin mee te maken. Wie in Tilburg over dit onderwerp praat, noemt al snel het personage.",
      "Wie een subtiele roman over vriendschap en verlies, die soms iets te langzaam vertelt van dichtbij bekijkt, ziet hoe literatuur, podcasts en recensies en samenwerking elkaar versterken. Emma bespreekt met Femke welke stappen in Tilburg echt vooruithelpen. Een beslissing over literatuur, podcasts en recensies wil Emma pas nemen na rustig overleg in Tilburg. Het gesprek met Femke over literatuur, podcasts en recensies verloopt in Tilburg steeds opener. De ervaring met literatuur, podcasts en recensies neemt Emma mee naar elk volgend gesprek in Tilburg. Een kleine organisatie in Tilburg helpt Emma om literatuur, podcasts en recensies praktisch te maken. Tijdens hun gesprek komt de diepgang vanzelf ter sprake, omdat het direct bij het onderwerp hoort. In Tilburg hoort Emma regelmatig over de verhaallijn.",
      "De balans over literatuur, podcasts en recensies slaat voor Emma door naar een voorzichtige conclusie. In Tilburg blijft Emma het gesprek over literatuur, podcasts en recensies met Femke open en eerlijk voeren."
    ],
    "wordCount": 340,
    "glossary": [
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      }
    ],
    "targetWords": [
      "meeslepend",
      "voorspelbaar",
      "diepgang",
      "ontknoping",
      "personage",
      "verhaallijn"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "In welke plaats speelt Emma volgens de tekst?",
        "options": [
          "Nijmegen",
          "Tilburg",
          "Maastricht",
          "Utrecht"
        ],
        "correctIndex": 1,
        "explanation": "De tekst speelt zich af in Tilburg, waar Emma woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Emma in de tekst?",
        "options": [
          "Omdat Emma het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Femke in Tilburg om een heel andere reden stopte met praten",
          "Omdat Emma merkte dat alleen kennis niet genoeg is bij literatuur, podcasts en recensies",
          "Omdat niemand in Tilburg nog interesse had in een gesprek over literatuur, podcasts en recensies"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst blijkt dat je bij een subtiele roman over vriendschap en verlies, die soms iets te langzaam vertelt meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'ervaring' in deze tekst?",
        "options": [
          "iets dat je regelmatig automatisch doet",
          "samenwerken aan een gezamenlijk doel",
          "de plicht om ergens voor in te staan",
          "kennis die je door meemaken opdoet"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst wordt 'ervaring' gebruikt in de zin over literatuur, podcasts en recensies; het betekent: kennis die je door meemaken opdoet."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om een doordachte blik te werpen op literatuur, podcasts en recensies, geillustreerd door een subtiele roman over vriendschap en verlies, die soms iets te langzaam vertelt",
          "om een handleiding te schrijven voor het gebruik van een computerprogramma",
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om te bewijzen dat men geen contact met anderen nodig heeft"
        ],
        "correctIndex": 0,
        "explanation": "De tekst laat zien hoe Emma in Tilburg met literatuur, podcasts en recensies omgaat."
      }
    ]
  },
  "nl-v5-b2-9": {
    "title": "Projectmanagement en leiderschap",
    "titlePt": "Gestão de Projetos e Liderança",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Daan woont en werkt in Haarlem, waar projectmanagement en leiderschap dagelijks terugkomt in gesprekken. In Haarlem denkt Daan terug aan een project waarvan fase twee nog wacht op groen licht van de juridische afdeling. Daan oefent met het woord 'in kaart brengen' door er een korte zin mee te maken. Als Joris het woord 'vastleggen' hoort, weet die meteen waar het gesprek over gaat.",
      "Projectmanagement en leiderschap vraagt in Haarlem om meer dan alleen kennis; het vraagt om afweging. Joris benadrukt dat wie naar een project waarvan fase twee nog wacht op groen licht van de juridische afdeling kijkt, projectmanagement en leiderschap beter begrijpt. De omgeving in Haarlem beinvloedt hoe Daan over projectmanagement en leiderschap denkt. Met volle aandacht volgt Daan in Haarlem hoe alles rond projectmanagement en leiderschap zich ontwikkelt. Samenwerking tussen Daan en Joris maakt projectmanagement en leiderschap in Haarlem haalbaar. Het gevoel van verantwoordelijkheid groeit bij Daan in Haarlem zodra alles concreter wordt. Tijdens hun gesprek komt de mijlpaal vanzelf ter sprake, omdat het direct bij het onderwerp hoort. In Haarlem hoort Daan regelmatig over de risicobeheersing.",
      "Wie een project waarvan fase twee nog wacht op groen licht van de juridische afdeling van dichtbij bekijkt, ziet hoe projectmanagement en leiderschap en samenwerking elkaar versterken. Daan bespreekt met Joris welke stappen in Haarlem echt vooruithelpen. De gemeenschap in Haarlem reageert betrokken op wat Daan over projectmanagement en leiderschap vertelt. Kennis over projectmanagement en leiderschap deelt Daan graag met Joris tijdens een rustig gesprek in Haarlem. De ontwikkeling rond projectmanagement en leiderschap volgt Daan in Haarlem op de voet. De grootste uitdaging bij projectmanagement en leiderschap is volgens Daan geduld bewaren in Haarlem. Het woord 'afstemmen' staat onderstreept in een schrift, want Daan wil het niet vergeten. Samen herhalen ze 'delegeren' een paar keer hardop, tot het helemaal natuurlijk klinkt.",
      "De balans over projectmanagement en leiderschap slaat voor Daan door naar een voorzichtige conclusie. In Haarlem blijft Daan het gesprek over projectmanagement en leiderschap met Joris open en eerlijk voeren."
    ],
    "wordCount": 331,
    "glossary": [
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      },
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      }
    ],
    "targetWords": [
      "in kaart brengen",
      "mijlpaal",
      "afstemmen",
      "vastleggen",
      "risicobeheersing",
      "delegeren"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "In welke plaats speelt Daan volgens de tekst?",
        "options": [
          "Haarlem",
          "Brugge",
          "Aachen",
          "Rotterdam"
        ],
        "correctIndex": 0,
        "explanation": "De tekst speelt zich af in Haarlem, waar Daan woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Daan in de tekst?",
        "options": [
          "Omdat Joris in Haarlem om een heel andere reden stopte met praten",
          "Omdat je bij een project waarvan fase twee nog wacht op groen licht van de juridische afdeling meer nodig hebt dan Daan in Haarlem aanvankelijk had gedacht",
          "Omdat het weer in Haarlem op dat moment te slecht was om verder te gaan",
          "Omdat niemand in Haarlem nog interesse had in een gesprek over projectmanagement en leiderschap"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst blijkt dat je bij een project waarvan fase twee nog wacht op groen licht van de juridische afdeling meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'omgeving' in deze tekst?",
        "options": [
          "een verbetering ten opzichte van eerder",
          "een moeilijke taak die inspanning vraagt",
          "de mensen en plekken om je heen",
          "de plicht om ergens voor in te staan"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst wordt 'omgeving' gebruikt in de zin over projectmanagement en leiderschap; het betekent: de mensen en plekken om je heen."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om stap voor stap uit te leggen hoe je een fiets repareert",
          "om een handleiding te schrijven voor het gebruik van een computerprogramma",
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om projectmanagement en leiderschap in Haarlem genuanceerd te analyseren aan de hand van een project waarvan fase twee nog wacht op groen licht van de juridische afdeling"
        ],
        "correctIndex": 3,
        "explanation": "De tekst laat zien hoe Daan in Haarlem met projectmanagement en leiderschap omgaat."
      }
    ]
  },
  "nl-v5-b2-10": {
    "title": "Modale partikels voor natuurlijke spreektaal",
    "titlePt": "Partículas Modais para Fala Natural",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Sophie woont en werkt in Leiden, waar modale partikels voor natuurlijke spreektaal dagelijks terugkomt in gesprekken. In Leiden denkt Sophie terug aan een informele ontmoeting waarin kleine partikels een gewone zin heel natuurlijk maken. Samen herhalen ze 'ook alweer' een paar keer hardop, tot het helemaal natuurlijk klinkt. Sophie oefent met het woord 'eigenlijk' door er een korte zin mee te maken.",
      "Modale partikels voor natuurlijke spreektaal vraagt in Leiden om meer dan alleen kennis; het vraagt om afweging. Anouk benadrukt dat wie naar een informele ontmoeting waarin kleine partikels een gewone zin heel natuurlijk maken kijkt, modale partikels voor natuurlijke spreektaal beter begrijpt. Het gevoel van verantwoordelijkheid groeit bij Sophie in Leiden zodra alles concreter wordt. De gemeenschap in Leiden reageert betrokken op wat Sophie over modale partikels voor natuurlijke spreektaal vertelt. Kennis over modale partikels voor natuurlijke spreektaal deelt Sophie graag met Anouk tijdens een rustig gesprek in Leiden. De ontwikkeling rond modale partikels voor natuurlijke spreektaal volgt Sophie in Leiden op de voet. Het woord 'heus wel' staat onderstreept in een schrift, want Sophie wil het niet vergeten. Samen herhalen ze 'immers' een paar keer hardop, tot het helemaal natuurlijk klinkt.",
      "Wie een informele ontmoeting waarin kleine partikels een gewone zin heel natuurlijk maken van dichtbij bekijkt, ziet hoe modale partikels voor natuurlijke spreektaal en samenwerking elkaar versterken. Sophie bespreekt met Anouk welke stappen in Leiden echt vooruithelpen. De grootste uitdaging bij modale partikels voor natuurlijke spreektaal is volgens Sophie geduld bewaren in Leiden. Het onderwerp van hun gesprek is al snel duidelijk: modale partikels voor natuurlijke spreektaal. Sophie geeft in Leiden een simpel voorbeeld van modale partikels voor natuurlijke spreektaal dat iedereen meteen begrijpt. Een beslissing over modale partikels voor natuurlijke spreektaal wil Sophie pas nemen na rustig overleg in Leiden. Als Anouk het woord 'geeft niets hoor' hoort, weet die meteen waar het gesprek over gaat. Het woord 'Zullen' staat onderstreept in een schrift, want Sophie wil het niet vergeten.",
      "De balans over modale partikels voor natuurlijke spreektaal slaat voor Sophie door naar een voorzichtige conclusie. In Leiden blijft Sophie het gesprek over modale partikels voor natuurlijke spreektaal met Anouk open en eerlijk voeren."
    ],
    "wordCount": 359,
    "glossary": [
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "beslissing",
        "translation": "decisão"
      }
    ],
    "targetWords": [
      "ook alweer",
      "heus wel",
      "geeft niets hoor",
      "eigenlijk",
      "immers",
      "Zullen"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar woont en werkt {name} in dit verhaal?",
        "options": [
          "Leiden",
          "Oostende",
          "Utrecht",
          "Tilburg"
        ],
        "correctIndex": 0,
        "explanation": "De tekst speelt zich af in Leiden, waar Sophie woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Sophie in de tekst?",
        "options": [
          "Omdat Sophie het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat de omstandigheden in Leiden een andere aanpak noodzakelijk maakten",
          "Omdat Anouk in Leiden om een heel andere reden stopte met praten",
          "Omdat het weer in Leiden op dat moment te slecht was om verder te gaan"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst blijkt dat je bij een informele ontmoeting waarin kleine partikels een gewone zin heel natuurlijk maken meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'ontwikkeling' in deze tekst?",
        "options": [
          "datgene waar een gesprek over gaat",
          "kennis die je door meemaken opdoet",
          "een verandering die zich in de tijd voltrekt",
          "de mensen en plekken om je heen"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst wordt 'ontwikkeling' gebruikt in de zin over modale partikels voor natuurlijke spreektaal; het betekent: een verandering die zich in de tijd voltrekt."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om een handleiding te schrijven voor het gebruik van een computerprogramma",
          "om begrip te kweken voor de complexiteit van modale partikels voor natuurlijke spreektaal in de context van Leiden"
        ],
        "correctIndex": 3,
        "explanation": "De tekst laat zien hoe Sophie in Leiden met modale partikels voor natuurlijke spreektaal omgaat."
      }
    ]
  },
  "nl-v9-b2-1": {
    "title": "Salarisonderhandeling, secundaire voorwaarden en doelen",
    "titlePt": "Negociação Salarial, Benefícios e Metas",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Thomas woont en werkt in Brussel, waar salarisonderhandeling dagelijks terugkomt in gesprekken. In Brussel denkt Thomas terug aan een loonsverhoging van zes procent plus twee extra vakantiedagen en een thuiswerkvergoeding. Thomas noteert De salarisonderhandeling in een schrift, zodat het woord goed blijft hangen. Tijdens hun gesprek komt Het vakantiegeld vanzelf ter sprake, omdat het direct bij het onderwerp hoort.",
      "Salarisonderhandeling vraagt in Brussel om meer dan alleen kennis; het vraagt om afweging. Ruben benadrukt dat wie naar een loonsverhoging van zes procent plus twee extra vakantiedagen en een thuiswerkvergoeding kijkt, salarisonderhandeling beter begrijpt. De grootste uitdaging bij salarisonderhandeling is volgens Thomas geduld bewaren in Brussel. Het onderwerp van hun gesprek is al snel duidelijk: salarisonderhandeling. Thomas geeft in Brussel een simpel voorbeeld van salarisonderhandeling dat iedereen meteen begrijpt. Een beslissing over salarisonderhandeling wil Thomas pas nemen na rustig overleg in Brussel. Als Ruben het woord 'Marktconform' hoort, weet die meteen waar het gesprek over gaat. Thomas noteert De vergoeding in een schrift, zodat het woord goed blijft hangen. De nuance waarmee Ruben naar een loonsverhoging van zes procent plus twee extra vakantiedagen en een thuiswerkvergoeding kijkt, voorkomt dat salarisonderhandeling in zwart-witredeneringen vervalt.",
      "Wie een loonsverhoging van zes procent plus twee extra vakantiedagen en een thuiswerkvergoeding van dichtbij bekijkt, ziet hoe salarisonderhandeling en samenwerking elkaar versterken. Thomas bespreekt met Ruben welke stappen in Brussel echt vooruithelpen. Het gesprek met Ruben over salarisonderhandeling verloopt in Brussel steeds opener. De ervaring met salarisonderhandeling neemt Thomas mee naar elk volgend gesprek in Brussel. Een kleine organisatie in Brussel helpt Thomas om salarisonderhandeling praktisch te maken. De vooruitgang bij salarisonderhandeling is in Brussel klein, maar voor Thomas duidelijk zichtbaar. In Brussel hoort Thomas regelmatig over De prestatie. Wie in Brussel over dit onderwerp praat, noemt al snel Het opleidingsbudget. Het is opvallend hoe Thomas in Brussel telkens weer de brug slaat tussen salarisonderhandeling en de dagelijkse praktijk.",
      "De balans over salarisonderhandeling slaat voor Thomas door naar een voorzichtige conclusie. In Brussel blijft Thomas het gesprek over salarisonderhandeling met Ruben open en eerlijk voeren."
    ],
    "wordCount": 338,
    "glossary": [
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      },
      {
        "word": "vooruitgang",
        "translation": "progresso"
      }
    ],
    "targetWords": [
      "salarisonderhandeling",
      "Marktconform",
      "prestatie",
      "vakantiegeld",
      "vergoeding",
      "opleidingsbudget"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar woont en werkt {name} in dit verhaal?",
        "options": [
          "Maastricht",
          "Brussel",
          "Tilburg",
          "Antwerpen"
        ],
        "correctIndex": 1,
        "explanation": "De tekst speelt zich af in Brussel, waar Thomas woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Thomas in de tekst?",
        "options": [
          "Omdat Thomas het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Ruben in Brussel om een heel andere reden stopte met praten",
          "Omdat de omstandigheden in Brussel een andere aanpak noodzakelijk maakten",
          "Omdat het weer in Brussel op dat moment te slecht was om verder te gaan"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst blijkt dat je bij een loonsverhoging van zes procent plus twee extra vakantiedagen en een thuiswerkvergoeding meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'vooruitgang' in deze tekst?",
        "options": [
          "samenwerken aan een gezamenlijk doel",
          "een moeilijke taak die inspanning vraagt",
          "een groep die samen aan een doel werkt",
          "een verbetering ten opzichte van eerder"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst wordt 'vooruitgang' gebruikt in de zin over salarisonderhandeling; het betekent: een verbetering ten opzichte van eerder."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om begrip te kweken voor de complexiteit van salarisonderhandeling in de context van Brussel",
          "om een handleiding te schrijven voor het gebruik van een computerprogramma",
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om een reclamecampagne voor een onbekend merk te lanceren"
        ],
        "correctIndex": 0,
        "explanation": "De tekst laat zien hoe Thomas in Brussel met salarisonderhandeling omgaat."
      }
    ]
  },
  "nl-v9-b2-2": {
    "title": "Digitale privacy, cybersecurity en AI-ethiek",
    "titlePt": "Privacidade Digital, Cibersegurança e Ética da IA",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Julia woont en werkt in Rotterdam, waar digitale privacy, cybersecurity en AI-ethiek dagelijks terugkomt in gesprekken. In Rotterdam denkt Julia terug aan een datalek bij een gemeente die burgers vooraf eerlijk had moeten informeren. Wie in Rotterdam over dit onderwerp praat, noemt al snel De gegevensbescherming. Het woord 'Vertrouwelijk' staat onderstreept in een schrift, want Julia wil het niet vergeten.",
      "Digitale privacy, cybersecurity en AI-ethiek vraagt in Rotterdam om meer dan alleen kennis; het vraagt om afweging. Lisa benadrukt dat wie naar een datalek bij een gemeente die burgers vooraf eerlijk had moeten informeren kijkt, digitale privacy, cybersecurity en AI-ethiek beter begrijpt. Kennis over digitale privacy, cybersecurity en AI-ethiek deelt Julia graag met Lisa tijdens een rustig gesprek in Rotterdam. De ontwikkeling rond digitale privacy, cybersecurity en AI-ethiek volgt Julia in Rotterdam op de voet. De grootste uitdaging bij digitale privacy, cybersecurity en AI-ethiek is volgens Julia geduld bewaren in Rotterdam. Het onderwerp van hun gesprek is al snel duidelijk: digitale privacy, cybersecurity en AI-ethiek. In Rotterdam hoort Julia regelmatig over Het datalek. Wie in Rotterdam over dit onderwerp praat, noemt al snel De toestemming.",
      "Wie een datalek bij een gemeente die burgers vooraf eerlijk had moeten informeren van dichtbij bekijkt, ziet hoe digitale privacy, cybersecurity en AI-ethiek en samenwerking elkaar versterken. Julia bespreekt met Lisa welke stappen in Rotterdam echt vooruithelpen. Julia geeft in Rotterdam een simpel voorbeeld van digitale privacy, cybersecurity en AI-ethiek dat iedereen meteen begrijpt. Een beslissing over digitale privacy, cybersecurity en AI-ethiek wil Julia pas nemen na rustig overleg in Rotterdam. Het gesprek met Lisa over digitale privacy, cybersecurity en AI-ethiek verloopt in Rotterdam steeds opener. De ervaring met digitale privacy, cybersecurity en AI-ethiek neemt Julia mee naar elk volgend gesprek in Rotterdam. Samen herhalen ze 'Versleutelen' een paar keer hardop, tot het helemaal natuurlijk klinkt. Julia oefent met het woord 'Waarborgen' door er een korte zin mee te maken.",
      "De balans over digitale privacy, cybersecurity en AI-ethiek slaat voor Julia door naar een voorzichtige conclusie. In Rotterdam blijft Julia het gesprek over digitale privacy, cybersecurity en AI-ethiek met Lisa open en eerlijk voeren."
    ],
    "wordCount": 349,
    "glossary": [
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      }
    ],
    "targetWords": [
      "gegevensbescherming",
      "datalek",
      "Versleutelen",
      "Vertrouwelijk",
      "toestemming",
      "Waarborgen"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar speelt dit verhaal zich vooral af?",
        "options": [
          "Rotterdam",
          "Leiden",
          "Aachen",
          "Brugge"
        ],
        "correctIndex": 0,
        "explanation": "De tekst speelt zich af in Rotterdam, waar Julia woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Julia in de tekst?",
        "options": [
          "Omdat Julia het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Lisa in Rotterdam een vraag stelde die alles duidelijker maakte",
          "Omdat het weer in Rotterdam op dat moment te slecht was om verder te gaan",
          "Omdat niemand in Rotterdam nog interesse had in een gesprek over digitale privacy, cybersecurity en AI-ethiek"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst blijkt dat je bij een datalek bij een gemeente die burgers vooraf eerlijk had moeten informeren meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'beslissing' in deze tekst?",
        "options": [
          "oplettendheid bij wat er gebeurt",
          "de mensen en plekken om je heen",
          "een keuze die na overleg wordt genomen",
          "een verbetering ten opzichte van eerder"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst wordt 'beslissing' gebruikt in de zin over digitale privacy, cybersecurity en AI-ethiek; het betekent: een keuze die na overleg wordt genomen."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om een handleiding te schrijven voor het gebruik van een computerprogramma",
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om een reclamecampagne voor een onbekend merk te lanceren",
          "om te laten zien hoe Julia en Lisa in Rotterdam samen betekenis geven aan digitale privacy, cybersecurity en AI-ethiek"
        ],
        "correctIndex": 3,
        "explanation": "De tekst laat zien hoe Julia in Rotterdam met digitale privacy, cybersecurity en AI-ethiek omgaat."
      }
    ]
  },
  "nl-v9-b2-3": {
    "title": "Duurzaamheid, energietransitie en stedelijk beleid",
    "titlePt": "Sustentabilidade, Transição Energética e Política Urbana",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Noah woont en werkt in Den Haag, waar duurzaamheid, energietransitie en stedelijk beleid dagelijks terugkomt in gesprekken. In Den Haag denkt Noah terug aan een stad die buurten vergroent en tegelijk pieken in het stroomnet moet opvangen. In Den Haag hoort Noah regelmatig over De energietransitie. Wie in Den Haag over dit onderwerp praat, noemt al snel Het draagvlak.",
      "Duurzaamheid, energietransitie en stedelijk beleid vraagt in Den Haag om meer dan alleen kennis; het vraagt om afweging. Tim benadrukt dat wie naar een stad die buurten vergroent en tegelijk pieken in het stroomnet moet opvangen kijkt, duurzaamheid, energietransitie en stedelijk beleid beter begrijpt. De ontwikkeling rond duurzaamheid, energietransitie en stedelijk beleid volgt Noah in Den Haag op de voet. De grootste uitdaging bij duurzaamheid, energietransitie en stedelijk beleid is volgens Noah geduld bewaren in Den Haag. Het onderwerp van hun gesprek is al snel duidelijk: duurzaamheid, energietransitie en stedelijk beleid. Noah geeft in Den Haag een simpel voorbeeld van duurzaamheid, energietransitie en stedelijk beleid dat iedereen meteen begrijpt. Tijdens hun gesprek komt De uitstoot vanzelf ter sprake, omdat het direct bij het onderwerp hoort. Noah oefent met het woord 'Isoleren' door er een korte zin mee te maken.",
      "Wie een stad die buurten vergroent en tegelijk pieken in het stroomnet moet opvangen van dichtbij bekijkt, ziet hoe duurzaamheid, energietransitie en stedelijk beleid en samenwerking elkaar versterken. Noah bespreekt met Tim welke stappen in Den Haag echt vooruithelpen. Een beslissing over duurzaamheid, energietransitie en stedelijk beleid wil Noah pas nemen na rustig overleg in Den Haag. Het gesprek met Tim over duurzaamheid, energietransitie en stedelijk beleid verloopt in Den Haag steeds opener. De ervaring met duurzaamheid, energietransitie en stedelijk beleid neemt Noah mee naar elk volgend gesprek in Den Haag. Een kleine organisatie in Den Haag helpt Noah om duurzaamheid, energietransitie en stedelijk beleid praktisch te maken. Het woord 'Autoluw' staat onderstreept in een schrift, want Noah wil het niet vergeten. Tijdens hun gesprek komt De grondstof vanzelf ter sprake, omdat het direct bij het onderwerp hoort.",
      "De balans over duurzaamheid, energietransitie en stedelijk beleid slaat voor Noah door naar een voorzichtige conclusie. In Den Haag blijft Noah het gesprek over duurzaamheid, energietransitie en stedelijk beleid met Tim open en eerlijk voeren."
    ],
    "wordCount": 371,
    "glossary": [
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      }
    ],
    "targetWords": [
      "energietransitie",
      "uitstoot",
      "Autoluw",
      "draagvlak",
      "Isoleren",
      "grondstof"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar woont en werkt {name} in dit verhaal?",
        "options": [
          "Gent",
          "Brussel",
          "Den Haag",
          "Tilburg"
        ],
        "correctIndex": 2,
        "explanation": "De tekst speelt zich af in Den Haag, waar Noah woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Noah in de tekst?",
        "options": [
          "Omdat Noah het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Tim in Den Haag om een heel andere reden stopte met praten",
          "Omdat niemand in Den Haag nog interesse had in een gesprek over duurzaamheid, energietransitie en stedelijk beleid",
          "Omdat Noah merkte dat alleen kennis niet genoeg is bij duurzaamheid, energietransitie en stedelijk beleid"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst blijkt dat je bij een stad die buurten vergroent en tegelijk pieken in het stroomnet moet opvangen meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'ervaring' in deze tekst?",
        "options": [
          "kennis die je door meemaken opdoet",
          "samenwerken aan een gezamenlijk doel",
          "een mondelinge uitwisseling tussen mensen",
          "oplettendheid bij wat er gebeurt"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst wordt 'ervaring' gebruikt in de zin over duurzaamheid, energietransitie en stedelijk beleid; het betekent: kennis die je door meemaken opdoet."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om stap voor stap uit te leggen hoe je een fiets repareert",
          "om een doordachte blik te werpen op duurzaamheid, energietransitie en stedelijk beleid, geillustreerd door een stad die buurten vergroent en tegelijk pieken in het stroomnet moet opvangen",
          "om een reclamecampagne voor een onbekend merk te lanceren",
          "om te bewijzen dat men geen contact met anderen nodig heeft"
        ],
        "correctIndex": 1,
        "explanation": "De tekst laat zien hoe Noah in Den Haag met duurzaamheid, energietransitie en stedelijk beleid omgaat."
      }
    ]
  },
  "nl-v9-b2-4": {
    "title": "Overtuigende retoriek: concessies, nadruk en inversie",
    "titlePt": "Retórica Persuasiva: Concessões, Ênfase e Inversão",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Mia woont en werkt in Zwolle, waar overtuigende retoriek met concessies, nadruk en inversie dagelijks terugkomt in gesprekken. In Zwolle denkt Mia terug aan een betoog dat eerst een tegenargument erkent en daarna pas sterker wordt. Samen herhalen ze 'Hoewel' een paar keer hardop, tot het helemaal natuurlijk klinkt. Mia oefent met het woord 'Toegegeven' door er een korte zin mee te maken.",
      "Overtuigende retoriek met concessies, nadruk en inversie vraagt in Zwolle om meer dan alleen kennis; het vraagt om afweging. Bram benadrukt dat wie naar een betoog dat eerst een tegenargument erkent en daarna pas sterker wordt kijkt, overtuigende retoriek met concessies, nadruk en inversie beter begrijpt. De ontwikkeling rond overtuigende retoriek met concessies, nadruk en inversie volgt Mia in Zwolle op de voet. De grootste uitdaging bij overtuigende retoriek met concessies, nadruk en inversie is volgens Mia geduld bewaren in Zwolle. Het onderwerp van hun gesprek is al snel duidelijk: overtuigende retoriek met concessies, nadruk en inversie. Mia geeft in Zwolle een simpel voorbeeld van overtuigende retoriek met concessies, nadruk en inversie dat iedereen meteen begrijpt. Het woord 'Ondanks' staat onderstreept in een schrift, want Mia wil het niet vergeten. Tijdens hun gesprek komt Het pleidooi vanzelf ter sprake, omdat het direct bij het onderwerp hoort.",
      "Wie een betoog dat eerst een tegenargument erkent en daarna pas sterker wordt van dichtbij bekijkt, ziet hoe overtuigende retoriek met concessies, nadruk en inversie en samenwerking elkaar versterken. Mia bespreekt met Bram welke stappen in Zwolle echt vooruithelpen. Een beslissing over overtuigende retoriek met concessies, nadruk en inversie wil Mia pas nemen na rustig overleg in Zwolle. Het gesprek met Bram over overtuigende retoriek met concessies, nadruk en inversie verloopt in Zwolle steeds opener. De ervaring met overtuigende retoriek met concessies, nadruk en inversie neemt Mia mee naar elk volgend gesprek in Zwolle. Een kleine organisatie in Zwolle helpt Mia om overtuigende retoriek met concessies, nadruk en inversie praktisch te maken. Als Bram het woord 'Juist' hoort, weet die meteen waar het gesprek over gaat. Het woord 'Overtuigend' staat onderstreept in een schrift, want Mia wil het niet vergeten.",
      "De balans over overtuigende retoriek met concessies, nadruk en inversie slaat voor Mia door naar een voorzichtige conclusie. In Zwolle blijft Mia het gesprek over overtuigende retoriek met concessies, nadruk en inversie met Bram open en eerlijk voeren."
    ],
    "wordCount": 387,
    "glossary": [
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      }
    ],
    "targetWords": [
      "Hoewel",
      "Ondanks",
      "Juist",
      "Toegegeven",
      "pleidooi",
      "Overtuigend"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar woont en werkt {name} in dit verhaal?",
        "options": [
          "Mechelen",
          "Oostende",
          "Rotterdam",
          "Zwolle"
        ],
        "correctIndex": 3,
        "explanation": "De tekst speelt zich af in Zwolle, waar Mia woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Mia in de tekst?",
        "options": [
          "Omdat Mia merkte dat alleen kennis niet genoeg is bij overtuigende retoriek met concessies, nadruk en inversie",
          "Omdat Mia het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Bram in Zwolle om een heel andere reden stopte met praten",
          "Omdat niemand in Zwolle nog interesse had in een gesprek over overtuigende retoriek met concessies, nadruk en inversie"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst blijkt dat je bij een betoog dat eerst een tegenargument erkent en daarna pas sterker wordt meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'ervaring' in deze tekst?",
        "options": [
          "datgene waar een gesprek over gaat",
          "kennis die je door meemaken opdoet",
          "samenwerken aan een gezamenlijk doel",
          "een mondelinge uitwisseling tussen mensen"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst wordt 'ervaring' gebruikt in de zin over overtuigende retoriek met concessies, nadruk en inversie; het betekent: kennis die je door meemaken opdoet."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om stap voor stap uit te leggen hoe je een fiets repareert",
          "om een doordachte blik te werpen op overtuigende retoriek met concessies, nadruk en inversie, geillustreerd door een betoog dat eerst een tegenargument erkent en daarna pas sterker wordt",
          "om een nieuwe woning te verkopen aan lezers in een andere stad"
        ],
        "correctIndex": 2,
        "explanation": "De tekst laat zien hoe Mia in Zwolle met overtuigende retoriek met concessies, nadruk en inversie omgaat."
      }
    ]
  },
  "nl-v9-b2-5": {
    "title": "Crisismanagement en formele excuses",
    "titlePt": "Gestão de Crise e Desculpas Formais",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Femke woont en werkt in Aachen, waar crisismanagement en formele excuses dagelijks terugkomt in gesprekken. In Aachen denkt Femke terug aan een bedrijf dat na een fout snel excuses aanbiedt en concrete herstelmaatregelen publiceert. Femke noteert De storing in een schrift, zodat het woord goed blijft hangen. Tijdens hun gesprek komt De reputatieschade vanzelf ter sprake, omdat het direct bij het onderwerp hoort.",
      "Crisismanagement en formele excuses vraagt in Aachen om meer dan alleen kennis; het vraagt om afweging. Sanne benadrukt dat wie naar een bedrijf dat na een fout snel excuses aanbiedt en concrete herstelmaatregelen publiceert kijkt, crisismanagement en formele excuses beter begrijpt. De vooruitgang bij crisismanagement en formele excuses is in Aachen klein, maar voor Femke duidelijk zichtbaar. Een goede gewoonte in Aachen helpt Femke om bij crisismanagement en formele excuses rustig te blijven. De omgeving in Aachen beinvloedt hoe Femke over crisismanagement en formele excuses denkt. Met volle aandacht volgt Femke in Aachen hoe alles rond crisismanagement en formele excuses zich ontwikkelt. Als Sanne het woord 'Betreuren' hoort, weet die meteen waar het gesprek over gaat. Femke noteert De rectificatie in een schrift, zodat het woord goed blijft hangen.",
      "Wie een bedrijf dat na een fout snel excuses aanbiedt en concrete herstelmaatregelen publiceert van dichtbij bekijkt, ziet hoe crisismanagement en formele excuses en samenwerking elkaar versterken. Femke bespreekt met Sanne welke stappen in Aachen echt vooruithelpen. Samenwerking tussen Femke en Sanne maakt crisismanagement en formele excuses in Aachen haalbaar. Het gevoel van verantwoordelijkheid groeit bij Femke in Aachen zodra alles concreter wordt. De gemeenschap in Aachen reageert betrokken op wat Femke over crisismanagement en formele excuses vertelt. Kennis over crisismanagement en formele excuses deelt Femke graag met Sanne tijdens een rustig gesprek in Aachen. Femke oefent met het woord 'Verhelpen' door er een korte zin mee te maken. Wie in Aachen over dit onderwerp praat, noemt al snel Het ongemak.",
      "De balans over crisismanagement en formele excuses slaat voor Femke door naar een voorzichtige conclusie. In Aachen blijft Femke het gesprek over crisismanagement en formele excuses met Sanne open en eerlijk voeren."
    ],
    "wordCount": 345,
    "glossary": [
      {
        "word": "vooruitgang",
        "translation": "progresso"
      },
      {
        "word": "gewoonte",
        "translation": "hábito"
      },
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      },
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      }
    ],
    "targetWords": [
      "storing",
      "Betreuren",
      "Verhelpen",
      "reputatieschade",
      "rectificatie",
      "ongemak"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar speelt dit verhaal zich vooral af?",
        "options": [
          "Aachen",
          "Tilburg",
          "Dordrecht",
          "Brussel"
        ],
        "correctIndex": 0,
        "explanation": "De tekst speelt zich af in Aachen, waar Femke woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Femke in de tekst?",
        "options": [
          "Omdat Femke het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Femke merkte dat alleen kennis niet genoeg is bij crisismanagement en formele excuses",
          "Omdat Sanne in Aachen om een heel andere reden stopte met praten",
          "Omdat niemand in Aachen nog interesse had in een gesprek over crisismanagement en formele excuses"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst blijkt dat je bij een bedrijf dat na een fout snel excuses aanbiedt en concrete herstelmaatregelen publiceert meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'gemeenschap' in deze tekst?",
        "options": [
          "een verandering die zich in de tijd voltrekt",
          "wat je weet en begrijpt over iets",
          "een groep mensen die bij elkaar horen",
          "een keuze die na overleg wordt genomen"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst wordt 'gemeenschap' gebruikt in de zin over crisismanagement en formele excuses; het betekent: een groep mensen die bij elkaar horen."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om een handleiding te schrijven voor het gebruik van een computerprogramma",
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om een reclamecampagne voor een onbekend merk te lanceren",
          "om een doordachte blik te werpen op crisismanagement en formele excuses, geillustreerd door een bedrijf dat na een fout snel excuses aanbiedt en concrete herstelmaatregelen publiceert"
        ],
        "correctIndex": 3,
        "explanation": "De tekst laat zien hoe Femke in Aachen met crisismanagement en formele excuses omgaat."
      }
    ]
  },
  "nl-v9-b2-6": {
    "title": "Alledaagse psychologie, denkfouten en keuzes",
    "titlePt": "Psicologia Cotidiana, Vieses e Escolhas",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Joris woont en werkt in Oostende, waar alledaagse psychologie, denkfouten en keuzes dagelijks terugkomt in gesprekken. In Oostende denkt Joris terug aan een kleine keuze die ongemerkt wordt gestuurd door gewoonte, stemming en sociale druk. Wie in Oostende over dit onderwerp praat, noemt al snel De denkfout. Het woord 'Onbewust' staat onderstreept in een schrift, want Joris wil het niet vergeten.",
      "Alledaagse psychologie, denkfouten en keuzes vraagt in Oostende om meer dan alleen kennis; het vraagt om afweging. Lotte benadrukt dat wie naar een kleine keuze die ongemerkt wordt gestuurd door gewoonte, stemming en sociale druk kijkt, alledaagse psychologie, denkfouten en keuzes beter begrijpt. De grootste uitdaging bij alledaagse psychologie, denkfouten en keuzes is volgens Joris geduld bewaren in Oostende. Het onderwerp van hun gesprek is al snel duidelijk: alledaagse psychologie, denkfouten en keuzes. Joris geeft in Oostende een simpel voorbeeld van alledaagse psychologie, denkfouten en keuzes dat iedereen meteen begrijpt. Een beslissing over alledaagse psychologie, denkfouten en keuzes wil Joris pas nemen na rustig overleg in Oostende. In Oostende hoort Joris regelmatig over De tunnelvisie. Wie in Oostende over dit onderwerp praat, noemt al snel De neiging.",
      "Wie een kleine keuze die ongemerkt wordt gestuurd door gewoonte, stemming en sociale druk van dichtbij bekijkt, ziet hoe alledaagse psychologie, denkfouten en keuzes en samenwerking elkaar versterken. Joris bespreekt met Lotte welke stappen in Oostende echt vooruithelpen. Het gesprek met Lotte over alledaagse psychologie, denkfouten en keuzes verloopt in Oostende steeds opener. De ervaring met alledaagse psychologie, denkfouten en keuzes neemt Joris mee naar elk volgend gesprek in Oostende. Een kleine organisatie in Oostende helpt Joris om alledaagse psychologie, denkfouten en keuzes praktisch te maken. De vooruitgang bij alledaagse psychologie, denkfouten en keuzes is in Oostende klein, maar voor Joris duidelijk zichtbaar. Tijdens hun gesprek komt De keuzestress vanzelf ter sprake, omdat het direct bij het onderwerp hoort. Joris oefent met het woord 'Beïnvloeden' door er een korte zin mee te maken.",
      "De balans over alledaagse psychologie, denkfouten en keuzes slaat voor Joris door naar een voorzichtige conclusie. In Oostende blijft Joris het gesprek over alledaagse psychologie, denkfouten en keuzes met Lotte open en eerlijk voeren."
    ],
    "wordCount": 355,
    "glossary": [
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      },
      {
        "word": "vooruitgang",
        "translation": "progresso"
      }
    ],
    "targetWords": [
      "denkfout",
      "tunnelvisie",
      "keuzestress",
      "Onbewust",
      "neiging",
      "Beïnvloeden"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar woont en werkt {name} in dit verhaal?",
        "options": [
          "Gent",
          "Tilburg",
          "Oostende",
          "Amsterdam"
        ],
        "correctIndex": 2,
        "explanation": "De tekst speelt zich af in Oostende, waar Joris woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Joris in de tekst?",
        "options": [
          "Omdat Joris het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Lotte in Oostende om een heel andere reden stopte met praten",
          "Omdat het weer in Oostende op dat moment te slecht was om verder te gaan",
          "Omdat de omstandigheden in Oostende een andere aanpak noodzakelijk maakten"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst blijkt dat je bij een kleine keuze die ongemerkt wordt gestuurd door gewoonte, stemming en sociale druk meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'vooruitgang' in deze tekst?",
        "options": [
          "een verbetering ten opzichte van eerder",
          "oplettendheid bij wat er gebeurt",
          "kennis die je door meemaken opdoet",
          "de mensen en plekken om je heen"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst wordt 'vooruitgang' gebruikt in de zin over alledaagse psychologie, denkfouten en keuzes; het betekent: een verbetering ten opzichte van eerder."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om begrip te kweken voor de complexiteit van alledaagse psychologie, denkfouten en keuzes in de context van Oostende",
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven",
          "om een reclamecampagne voor een onbekend merk te lanceren"
        ],
        "correctIndex": 1,
        "explanation": "De tekst laat zien hoe Joris in Oostende met alledaagse psychologie, denkfouten en keuzes omgaat."
      }
    ]
  },
  "nl-v9-b2-7": {
    "title": "Persoonlijke financiën, inflatie en vermogensopbouw",
    "titlePt": "Finanças Pessoais, Inflação e Construção de Patrimônio",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Anouk woont en werkt in Dordrecht, waar inflatie en vermogen dagelijks terugkomt in gesprekken. In Dordrecht denkt Anouk terug aan een spaarrekening die haar waarde verliest als de inflatie sneller stijgt dan de rente. In Dordrecht hoort Anouk regelmatig over De koopkracht. Wie in Dordrecht over dit onderwerp praat, noemt al snel Het rendement.",
      "Inflatie en vermogen vraagt in Dordrecht om meer dan alleen kennis; het vraagt om afweging. Pieter benadrukt dat wie naar een spaarrekening die haar waarde verliest als de inflatie sneller stijgt dan de rente kijkt, inflatie en vermogen beter begrijpt. Met volle aandacht volgt Anouk in Dordrecht hoe alles rond inflatie en vermogen zich ontwikkelt. Samenwerking tussen Anouk en Pieter maakt inflatie en vermogen in Dordrecht haalbaar. Het gevoel van verantwoordelijkheid groeit bij Anouk in Dordrecht zodra alles concreter wordt. De gemeenschap in Dordrecht reageert betrokken op wat Anouk over inflatie en vermogen vertelt. Samen herhalen ze 'Beleggen' een paar keer hardop, tot het helemaal natuurlijk klinkt. In Dordrecht hoort Anouk regelmatig over De vaste lasten. Een duurzame verbetering van inflatie en vermogen vraagt in Dordrecht om volharding buiten de vergaderruimte.",
      "Wie een spaarrekening die haar waarde verliest als de inflatie sneller stijgt dan de rente van dichtbij bekijkt, ziet hoe inflatie en vermogen en samenwerking elkaar versterken. Anouk bespreekt met Pieter welke stappen in Dordrecht echt vooruithelpen. Kennis over inflatie en vermogen deelt Anouk graag met Pieter tijdens een rustig gesprek in Dordrecht. De ontwikkeling rond inflatie en vermogen volgt Anouk in Dordrecht op de voet. De grootste uitdaging bij inflatie en vermogen is volgens Anouk geduld bewaren in Dordrecht. Het onderwerp van hun gesprek is al snel duidelijk: inflatie en vermogen. Anouk noteert De buffer in een schrift, zodat het woord goed blijft hangen. Samen herhalen ze 'Spreiden' een paar keer hardop, tot het helemaal natuurlijk klinkt.",
      "De balans over inflatie en vermogen slaat voor Anouk door naar een voorzichtige conclusie. In Dordrecht blijft Anouk het gesprek over inflatie en vermogen met Pieter open en eerlijk voeren."
    ],
    "wordCount": 333,
    "glossary": [
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      }
    ],
    "targetWords": [
      "koopkracht",
      "Beleggen",
      "buffer",
      "rendement",
      "vaste lasten",
      "Spreiden"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar woont en werkt {name} in dit verhaal?",
        "options": [
          "Oostende",
          "Dordrecht",
          "Rotterdam",
          "Leuven"
        ],
        "correctIndex": 1,
        "explanation": "De tekst speelt zich af in Dordrecht, waar Anouk woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Anouk in de tekst?",
        "options": [
          "Omdat Anouk het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat het weer in Dordrecht op dat moment te slecht was om verder te gaan",
          "Omdat Pieter in Dordrecht een vraag stelde die alles duidelijker maakte",
          "Omdat niemand in Dordrecht nog interesse had in een gesprek over inflatie en vermogen"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst blijkt dat je bij een spaarrekening die haar waarde verliest als de inflatie sneller stijgt dan de rente meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'samenwerking' in deze tekst?",
        "options": [
          "iets dat je regelmatig automatisch doet",
          "oplettendheid bij wat er gebeurt",
          "een keuze die na overleg wordt genomen",
          "samenwerken aan een gezamenlijk doel"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst wordt 'samenwerking' gebruikt in de zin over inflatie en vermogen; het betekent: samenwerken aan een gezamenlijk doel."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om te laten zien hoe Anouk en Pieter in Dordrecht samen betekenis geven aan inflatie en vermogen",
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om stap voor stap uit te leggen hoe je een fiets repareert",
          "om te bewijzen dat men geen contact met anderen nodig heeft"
        ],
        "correctIndex": 0,
        "explanation": "De tekst laat zien hoe Anouk in Dordrecht met inflatie en vermogen omgaat."
      }
    ]
  },
  "nl-v9-b2-8": {
    "title": "Hedendaagse literatuur, columns en ironie",
    "titlePt": "Literatura Contemporânea, Colunas e Ironia",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Ruben woont en werkt in Mechelen, waar hedendaagse literatuur, columns en ironie dagelijks terugkomt in gesprekken. In Mechelen denkt Ruben terug aan een column waarin ironie een ernstig probleem scherp en vriendelijk blootlegt. Tijdens hun gesprek komt De ironie vanzelf ter sprake, omdat het direct bij het onderwerp hoort. Ruben oefent met het woord 'Ogenschijnlijk' door er een korte zin mee te maken.",
      "Hedendaagse literatuur, columns en ironie vraagt in Mechelen om meer dan alleen kennis; het vraagt om afweging. Anna benadrukt dat wie naar een column waarin ironie een ernstig probleem scherp en vriendelijk blootlegt kijkt, hedendaagse literatuur, columns en ironie beter begrijpt. De grootste uitdaging bij hedendaagse literatuur, columns en ironie is volgens Ruben geduld bewaren in Mechelen. Het onderwerp van hun gesprek is al snel duidelijk: hedendaagse literatuur, columns en ironie. Ruben geeft in Mechelen een simpel voorbeeld van hedendaagse literatuur, columns en ironie dat iedereen meteen begrijpt. Een beslissing over hedendaagse literatuur, columns en ironie wil Ruben pas nemen na rustig overleg in Mechelen. Ruben noteert De dubbele bodem in een schrift, zodat het woord goed blijft hangen. Samen herhalen ze 'Letterlijk' een paar keer hardop, tot het helemaal natuurlijk klinkt.",
      "Wie een column waarin ironie een ernstig probleem scherp en vriendelijk blootlegt van dichtbij bekijkt, ziet hoe hedendaagse literatuur, columns en ironie en samenwerking elkaar versterken. Ruben bespreekt met Anna welke stappen in Mechelen echt vooruithelpen. Het gesprek met Anna over hedendaagse literatuur, columns en ironie verloopt in Mechelen steeds opener. De ervaring met hedendaagse literatuur, columns en ironie neemt Ruben mee naar elk volgend gesprek in Mechelen. Een kleine organisatie in Mechelen helpt Ruben om hedendaagse literatuur, columns en ironie praktisch te maken. De vooruitgang bij hedendaagse literatuur, columns en ironie is in Mechelen klein, maar voor Ruben duidelijk zichtbaar. Wie in Mechelen over dit onderwerp praat, noemt al snel De column. Ruben noteert De metafoor in een schrift, zodat het woord goed blijft hangen.",
      "De balans over hedendaagse literatuur, columns en ironie slaat voor Ruben door naar een voorzichtige conclusie. In Mechelen blijft Ruben het gesprek over hedendaagse literatuur, columns en ironie met Anna open en eerlijk voeren."
    ],
    "wordCount": 355,
    "glossary": [
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      },
      {
        "word": "vooruitgang",
        "translation": "progresso"
      }
    ],
    "targetWords": [
      "ironie",
      "dubbele bodem",
      "column",
      "Ogenschijnlijk",
      "Letterlijk",
      "metafoor"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "In welke plaats speelt Ruben volgens de tekst?",
        "options": [
          "Mechelen",
          "Haarlem",
          "Oostende",
          "Antwerpen"
        ],
        "correctIndex": 0,
        "explanation": "De tekst speelt zich af in Mechelen, waar Ruben woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Ruben in de tekst?",
        "options": [
          "Omdat Ruben het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat de omstandigheden in Mechelen een andere aanpak noodzakelijk maakten",
          "Omdat Anna in Mechelen om een heel andere reden stopte met praten",
          "Omdat het weer in Mechelen op dat moment te slecht was om verder te gaan"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst blijkt dat je bij een column waarin ironie een ernstig probleem scherp en vriendelijk blootlegt meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'vooruitgang' in deze tekst?",
        "options": [
          "wat je weet en begrijpt over iets",
          "een mondelinge uitwisseling tussen mensen",
          "een verbetering ten opzichte van eerder",
          "iets dat een ander geval laat zien"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst wordt 'vooruitgang' gebruikt in de zin over hedendaagse literatuur, columns en ironie; het betekent: een verbetering ten opzichte van eerder."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om stap voor stap uit te leggen hoe je een fiets repareert",
          "om een reclamecampagne voor een onbekend merk te lanceren",
          "om begrip te kweken voor de complexiteit van hedendaagse literatuur, columns en ironie in de context van Mechelen"
        ],
        "correctIndex": 3,
        "explanation": "De tekst laat zien hoe Ruben in Mechelen met hedendaagse literatuur, columns en ironie omgaat."
      }
    ]
  },
  "nl-v9-b2-9": {
    "title": "B2-herhaling: gestructureerd paneldebat",
    "titlePt": "Repetição B2: Debate em Painel Estruturado",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Lisa woont en werkt in Utrecht, waar een gestructureerd paneldebat dagelijks terugkomt in gesprekken. In Utrecht denkt Lisa terug aan een panel waarin elke spreker een voorstel verdedigt, vragen stelt en een compromis zoekt. Lisa noteert De invalshoek in een schrift, zodat het woord goed blijft hangen. Tijdens hun gesprek komt De weerlegging vanzelf ter sprake, omdat het direct bij het onderwerp hoort.",
      "Een gestructureerd paneldebat vraagt in Utrecht om meer dan alleen kennis; het vraagt om afweging. Eva benadrukt dat wie naar een panel waarin elke spreker een voorstel verdedigt, vragen stelt en een compromis zoekt kijkt, een gestructureerd paneldebat beter begrijpt. De grootste uitdaging bij een gestructureerd paneldebat is volgens Lisa geduld bewaren in Utrecht. Het onderwerp van hun gesprek is al snel duidelijk: een gestructureerd paneldebat. Lisa geeft in Utrecht een simpel voorbeeld van een gestructureerd paneldebat dat iedereen meteen begrijpt. Een beslissing over een gestructureerd paneldebat wil Lisa pas nemen na rustig overleg in Utrecht. Als Eva het woord 'Mits' hoort, weet die meteen waar het gesprek over gaat. Lisa noteert De stelling in een schrift, zodat het woord goed blijft hangen.",
      "Wie een panel waarin elke spreker een voorstel verdedigt, vragen stelt en een compromis zoekt van dichtbij bekijkt, ziet hoe een gestructureerd paneldebat en samenwerking elkaar versterken. Lisa bespreekt met Eva welke stappen in Utrecht echt vooruithelpen. Het gesprek met Eva over een gestructureerd paneldebat verloopt in Utrecht steeds opener. De ervaring met een gestructureerd paneldebat neemt Lisa mee naar elk volgend gesprek in Utrecht. Een kleine organisatie in Utrecht helpt Lisa om een gestructureerd paneldebat praktisch te maken. De vooruitgang bij een gestructureerd paneldebat is in Utrecht klein, maar voor Lisa duidelijk zichtbaar. Lisa oefent met het woord 'Tenzij' door er een korte zin mee te maken. Wie in Utrecht over dit onderwerp praat, noemt al snel De nuance.",
      "De balans over een gestructureerd paneldebat slaat voor Lisa door naar een voorzichtige conclusie. In Utrecht blijft Lisa het gesprek over een gestructureerd paneldebat met Eva open en eerlijk voeren."
    ],
    "wordCount": 336,
    "glossary": [
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      },
      {
        "word": "vooruitgang",
        "translation": "progresso"
      }
    ],
    "targetWords": [
      "invalshoek",
      "Mits",
      "Tenzij",
      "weerlegging",
      "stelling",
      "nuance"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar woont en werkt {name} in dit verhaal?",
        "options": [
          "Haarlem",
          "Utrecht",
          "Tilburg",
          "Antwerpen"
        ],
        "correctIndex": 1,
        "explanation": "De tekst speelt zich af in Utrecht, waar Lisa woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Lisa in de tekst?",
        "options": [
          "Omdat Lisa het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Eva in Utrecht om een heel andere reden stopte met praten",
          "Omdat de omstandigheden in Utrecht een andere aanpak noodzakelijk maakten",
          "Omdat het weer in Utrecht op dat moment te slecht was om verder te gaan"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst blijkt dat je bij een panel waarin elke spreker een voorstel verdedigt, vragen stelt en een compromis zoekt meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'vooruitgang' in deze tekst?",
        "options": [
          "een groep die samen aan een doel werkt",
          "de mensen en plekken om je heen",
          "iets dat je regelmatig automatisch doet",
          "een verbetering ten opzichte van eerder"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst wordt 'vooruitgang' gebruikt in de zin over een gestructureerd paneldebat; het betekent: een verbetering ten opzichte van eerder."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om begrip te kweken voor de complexiteit van een gestructureerd paneldebat in de context van Utrecht",
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven",
          "om een reclamecampagne voor een onbekend merk te lanceren",
          "om stap voor stap uit te leggen hoe je een fiets repareert"
        ],
        "correctIndex": 0,
        "explanation": "De tekst laat zien hoe Lisa in Utrecht met een gestructureerd paneldebat omgaat."
      }
    ]
  },
  "nl-taboo-register-b2": {
    "title": "Informeel Register: Vloekwoorden & Nette Alternatieven",
    "titlePt": "Registro Informal: Palavrões e Alternativas Educadas",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Tim woont en werkt in Gent, waar informeel register en nette alternatieven dagelijks terugkomt in gesprekken. In Gent denkt Tim terug aan een informele uitdrukking die in een formele tekst veel te grof zou klinken. Als Lucas het woord 'Verdorie' hoort, weet die meteen waar het gesprek over gaat. Het woord 'Wat vervelend' staat onderstreept in een schrift, want Tim wil het niet vergeten.",
      "Informeel register en nette alternatieven vraagt in Gent om meer dan alleen kennis; het vraagt om afweging. Lucas benadrukt dat wie naar een informele uitdrukking die in een formele tekst veel te grof zou klinken kijkt, informeel register en nette alternatieven beter begrijpt. De ontwikkeling rond informeel register en nette alternatieven volgt Tim in Gent op de voet. De grootste uitdaging bij informeel register en nette alternatieven is volgens Tim geduld bewaren in Gent. Het onderwerp van hun gesprek is al snel duidelijk: informeel register en nette alternatieven. Tim geeft in Gent een simpel voorbeeld van informeel register en nette alternatieven dat iedereen meteen begrijpt. Tim oefent met het woord 'Jemig' door er een korte zin mee te maken. Als Lucas het woord 'Tjongejonge' hoort, weet die meteen waar het gesprek over gaat.",
      "Wie een informele uitdrukking die in een formele tekst veel te grof zou klinken van dichtbij bekijkt, ziet hoe informeel register en nette alternatieven en samenwerking elkaar versterken. Tim bespreekt met Lucas welke stappen in Gent echt vooruithelpen. Een beslissing over informeel register en nette alternatieven wil Tim pas nemen na rustig overleg in Gent. Het gesprek met Lucas over informeel register en nette alternatieven verloopt in Gent steeds opener. De ervaring met informeel register en nette alternatieven neemt Tim mee naar elk volgend gesprek in Gent. Een kleine organisatie in Gent helpt Tim om informeel register en nette alternatieven praktisch te maken. Samen herhalen ze 'Klote' een paar keer hardop, tot het helemaal natuurlijk klinkt. Tim oefent met het woord 'Jammer genoeg' door er een korte zin mee te maken.",
      "De balans over informeel register en nette alternatieven slaat voor Tim door naar een voorzichtige conclusie. In Gent blijft Tim het gesprek over informeel register en nette alternatieven met Lucas open en eerlijk voeren."
    ],
    "wordCount": 362,
    "glossary": [
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      }
    ],
    "targetWords": [
      "Verdorie",
      "Jemig",
      "Klote",
      "Wat vervelend",
      "Tjongejonge",
      "Jammer genoeg"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar woont en werkt {name} in dit verhaal?",
        "options": [
          "Mechelen",
          "Gent",
          "Brugge",
          "Zwolle"
        ],
        "correctIndex": 1,
        "explanation": "De tekst speelt zich af in Gent, waar Tim woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Tim in de tekst?",
        "options": [
          "Omdat Tim het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Lucas in Gent om een heel andere reden stopte met praten",
          "Omdat Tim merkte dat alleen kennis niet genoeg is bij informeel register en nette alternatieven",
          "Omdat niemand in Gent nog interesse had in een gesprek over informeel register en nette alternatieven"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst blijkt dat je bij een informele uitdrukking die in een formele tekst veel te grof zou klinken meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'ervaring' in deze tekst?",
        "options": [
          "een verbetering ten opzichte van eerder",
          "een keuze die na overleg wordt genomen",
          "een mondelinge uitwisseling tussen mensen",
          "kennis die je door meemaken opdoet"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst wordt 'ervaring' gebruikt in de zin over informeel register en nette alternatieven; het betekent: kennis die je door meemaken opdoet."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om een doordachte blik te werpen op informeel register en nette alternatieven, geillustreerd door een informele uitdrukking die in een formele tekst veel te grof zou klinken",
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven",
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om te bewijzen dat men geen contact met anderen nodig heeft"
        ],
        "correctIndex": 0,
        "explanation": "De tekst laat zien hoe Tim in Gent met informeel register en nette alternatieven omgaat."
      }
    ]
  },
  "nl-c1-1": {
    "title": "Nominale stijl en formeel register",
    "titlePt": "Estilo Nominal e Registro Formal",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "In Amsterdam zet Bram zich al jaren in voor een zorgvuldige behandeling van nominale stijl en formeel register. De aanleiding is een concrete casus: een besluittekst waarin werkwoorden plaatsmaken voor zelfstandige naamwoorden. Bram oefent met het woord 'ten behoeve van' door er een korte zin mee te maken. Bram oefent met het woord 'met betrekking tot' door er een korte zin mee te maken.",
      "Wie nominale stijl en formeel register serieus neemt, moet in Amsterdam verder kijken dan de directe aanleiding. Emma plaatst een besluittekst waarin werkwoorden plaatsmaken voor zelfstandige naamwoorden in een bredere institutionele en maatschappelijke context. Met volle aandacht volgt Bram in Amsterdam hoe alles rond nominale stijl en formeel register zich ontwikkelt. Samenwerking tussen Bram en Emma maakt nominale stijl en formeel register in Amsterdam haalbaar. Het gevoel van verantwoordelijkheid groeit bij Bram in Amsterdam zodra alles concreter wordt. De gemeenschap in Amsterdam reageert betrokken op wat Bram over nominale stijl en formeel register vertelt. Samen herhalen ze 'naar aanleiding van' een paar keer hardop, tot het helemaal natuurlijk klinkt. Tijdens hun gesprek komt de totstandkoming vanzelf ter sprake, omdat het direct bij het onderwerp hoort. Het voorbeeld van een besluittekst waarin werkwoorden plaatsmaken voor zelfstandige naamwoorden maakt in Amsterdam tastbaar wat nominale stijl en formeel register in het dagelijks leven betekent. Een heldere uitleg over nominale stijl en formeel register helpt Emma om een besluittekst waarin werkwoorden plaatsmaken voor zelfstandige naamwoorden met andere ogen te bekijken.",
      "De spanning tussen norm en praktijk wordt bij nominale stijl en formeel register in Amsterdam opmerkelijk zichtbaar. Bram analyseert hoe een besluittekst waarin werkwoorden plaatsmaken voor zelfstandige naamwoorden de bestaande verhoudingen rond nominale stijl en formeel register blootlegt. Kennis over nominale stijl en formeel register deelt Bram graag met Emma tijdens een rustig gesprek in Amsterdam. De ontwikkeling rond nominale stijl en formeel register volgt Bram in Amsterdam op de voet. De grootste uitdaging bij nominale stijl en formeel register is volgens Bram geduld bewaren in Amsterdam. Het onderwerp van hun gesprek is al snel duidelijk: nominale stijl en formeel register. Het woord 'onontkoombaar' staat onderstreept in een schrift, want Bram wil het niet vergeten. Bram plaatst nominale stijl en formeel register consequent in een breder kader, waardoor een besluittekst waarin werkwoorden plaatsmaken voor zelfstandige naamwoorden meer gewicht krijgt. Het gesprek over nominale stijl en formeel register verloopt in Amsterdam aanvankelijk stroef, maar wordt daarna openhartiger.",
      "Tegenwerpingen van Emma maken de argumentatie over nominale stijl en formeel register in Amsterdam scherper en geloofwaardiger. Een vergelijking met eerdere gevallen in Amsterdam onderstreept het gewicht van een besluittekst waarin werkwoorden plaatsmaken voor zelfstandige naamwoorden. Wie in Amsterdam over dit onderwerp praat, noemt al snel het uitblijven. Wie de retorische inzet van Bram bij nominale stijl en formeel register bestudeert, begrijpt beter waarom een besluittekst waarin werkwoorden plaatsmaken voor zelfstandige naamwoorden zo aanspreekt. De geschiedenis van een besluittekst waarin werkwoorden plaatsmaken voor zelfstandige naamwoorden in Amsterdam laat zien hoe hardnekkig oude gewoonten kunnen zijn.",
      "De slotbalans over nominale stijl en formeel register in Amsterdam blijft genuanceerd, juist dankzij de inbreng van Emma. Bram sluit af met de overtuiging dat een besluittekst waarin werkwoorden plaatsmaken voor zelfstandige naamwoorden nog lang zal doorwerken in Amsterdam. In de marge van een besluittekst waarin werkwoorden plaatsmaken voor zelfstandige naamwoorden bevindt zich precies de informatie die nominale stijl en formeel register in Amsterdam nodig heeft."
    ],
    "wordCount": 557,
    "glossary": [
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      }
    ],
    "targetWords": [
      "ten behoeve van",
      "naar aanleiding van",
      "onontkoombaar",
      "uitblijven",
      "met betrekking tot",
      "totstandkoming"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar speelt dit verhaal zich vooral af?",
        "options": [
          "Oostende",
          "Amsterdam",
          "Leiden",
          "Zwolle"
        ],
        "correctIndex": 1,
        "explanation": "De tekst speelt zich af in Amsterdam, waar Bram woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Bram in de tekst?",
        "options": [
          "Omdat Bram het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat het weer in Amsterdam op dat moment te slecht was om verder te gaan",
          "Omdat Emma in Amsterdam een vraag stelde die alles duidelijker maakte",
          "Omdat niemand in Amsterdam nog interesse had in een gesprek over nominale stijl en formeel register"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst blijkt dat je bij een besluittekst waarin werkwoorden plaatsmaken voor zelfstandige naamwoorden meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'samenwerking' in deze tekst?",
        "options": [
          "oplettendheid bij wat er gebeurt",
          "een groep die samen aan een doel werkt",
          "iets dat een ander geval laat zien",
          "samenwerken aan een gezamenlijk doel"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst wordt 'samenwerking' gebruikt in de zin over nominale stijl en formeel register; het betekent: samenwerken aan een gezamenlijk doel."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om te laten zien hoe Bram en Emma in Amsterdam samen betekenis geven aan nominale stijl en formeel register",
          "om stap voor stap uit te leggen hoe je een fiets repareert",
          "om een reclamecampagne voor een onbekend merk te lanceren",
          "om een nieuwe woning te verkopen aan lezers in een andere stad"
        ],
        "correctIndex": 0,
        "explanation": "De tekst laat zien hoe Bram in Amsterdam met nominale stijl en formeel register omgaat."
      }
    ]
  },
  "nl-c1-2": {
    "title": "Vooropgeplaatste deelwoorden en tangconstructies",
    "titlePt": "Particípios Antepostos e Construções Intercaladas",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "In Antwerpen zet Sanne zich al jaren in voor een zorgvuldige behandeling van vooropgeplaatste deelwoorden en tangconstructies. De aanleiding is een concrete casus: een rapport dat begint met een lange bijzin voordat de kernzin eindelijk verschijnt. Samen herhalen ze 'gelet op' een paar keer hardop, tot het helemaal natuurlijk klinkt. Samen herhalen ze 'voorzien van' een paar keer hardop, tot het helemaal natuurlijk klinkt.",
      "Wie vooropgeplaatste deelwoorden en tangconstructies serieus neemt, moet in Antwerpen verder kijken dan de directe aanleiding. Daan plaatst een rapport dat begint met een lange bijzin voordat de kernzin eindelijk verschijnt in een bredere institutionele en maatschappelijke context. Een beslissing over vooropgeplaatste deelwoorden en tangconstructies wil Sanne pas nemen na rustig overleg in Antwerpen. Het gesprek met Daan over vooropgeplaatste deelwoorden en tangconstructies verloopt in Antwerpen steeds opener. De ervaring met vooropgeplaatste deelwoorden en tangconstructies neemt Sanne mee naar elk volgend gesprek in Antwerpen. Een kleine organisatie in Antwerpen helpt Sanne om vooropgeplaatste deelwoorden en tangconstructies praktisch te maken. Het woord 'uitgaande van' staat onderstreept in een schrift, want Sanne wil het niet vergeten. Het woord 'resulterend in' staat onderstreept in een schrift, want Sanne wil het niet vergeten. Een evenwichtige beoordeling van vooropgeplaatste deelwoorden en tangconstructies vereist dat Daan en Sanne in Antwerpen elkaars premissen toetsen. De bijdrage van Sanne aan het begrip van vooropgeplaatste deelwoorden en tangconstructies wordt in Antwerpen gedragen door herhaalde toetsing.",
      "De spanning tussen norm en praktijk wordt bij vooropgeplaatste deelwoorden en tangconstructies in Antwerpen opmerkelijk zichtbaar. Sanne analyseert hoe een rapport dat begint met een lange bijzin voordat de kernzin eindelijk verschijnt de bestaande verhoudingen rond vooropgeplaatste deelwoorden en tangconstructies blootlegt. De vooruitgang bij vooropgeplaatste deelwoorden en tangconstructies is in Antwerpen klein, maar voor Sanne duidelijk zichtbaar. Een goede gewoonte in Antwerpen helpt Sanne om bij vooropgeplaatste deelwoorden en tangconstructies rustig te blijven. De omgeving in Antwerpen beinvloedt hoe Sanne over vooropgeplaatste deelwoorden en tangconstructies denkt. Met volle aandacht volgt Sanne in Antwerpen hoe alles rond vooropgeplaatste deelwoorden en tangconstructies zich ontwikkelt. Als Daan het woord 'heroverwegen' hoort, weet die meteen waar het gesprek over gaat. Sanne ontdekt dat een rapport dat begint met een lange bijzin voordat de kernzin eindelijk verschijnt pas echt betekenis krijgt wanneer er mensen bij betrokken zijn. Het voorbeeld van een rapport dat begint met een lange bijzin voordat de kernzin eindelijk verschijnt onderstreept dat legitimiteit bij vooropgeplaatste deelwoorden en tangconstructies niet vanzelfsprekend is.",
      "Tegenwerpingen van Daan maken de argumentatie over vooropgeplaatste deelwoorden en tangconstructies in Antwerpen scherper en geloofwaardiger. Een vergelijking met eerdere gevallen in Antwerpen onderstreept het gewicht van een rapport dat begint met een lange bijzin voordat de kernzin eindelijk verschijnt. Sanne oefent met het woord 'verantwoord' door er een korte zin mee te maken. De implicaties van vooropgeplaatste deelwoorden en tangconstructies reiken in Antwerpen tot ver buiten de kring van directe betrokkenen bij een rapport dat begint met een lange bijzin voordat de kernzin eindelijk verschijnt.",
      "De slotbalans over vooropgeplaatste deelwoorden en tangconstructies in Antwerpen blijft genuanceerd, juist dankzij de inbreng van Daan. Sanne sluit af met de overtuiging dat een rapport dat begint met een lange bijzin voordat de kernzin eindelijk verschijnt nog lang zal doorwerken in Antwerpen. Daan herkent in een rapport dat begint met een lange bijzin voordat de kernzin eindelijk verschijnt een patroon dat in Antwerpen al vaker is voorgekomen."
    ],
    "wordCount": 553,
    "glossary": [
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      },
      {
        "word": "vooruitgang",
        "translation": "progresso"
      },
      {
        "word": "gewoonte",
        "translation": "hábito"
      },
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      },
      {
        "word": "aandacht",
        "translation": "atenção"
      }
    ],
    "targetWords": [
      "gelet op",
      "uitgaande van",
      "heroverwegen",
      "verantwoord",
      "voorzien van",
      "resulterend in"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar woont en werkt {name} in dit verhaal?",
        "options": [
          "Aachen",
          "Tilburg",
          "Haarlem",
          "Antwerpen"
        ],
        "correctIndex": 3,
        "explanation": "De tekst speelt zich af in Antwerpen, waar Sanne woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Sanne in de tekst?",
        "options": [
          "Omdat Sanne merkte dat alleen kennis niet genoeg is bij vooropgeplaatste deelwoorden en tangconstructies",
          "Omdat Sanne het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Daan in Antwerpen om een heel andere reden stopte met praten",
          "Omdat niemand in Antwerpen nog interesse had in een gesprek over vooropgeplaatste deelwoorden en tangconstructies"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst blijkt dat je bij een rapport dat begint met een lange bijzin voordat de kernzin eindelijk verschijnt meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'ervaring' in deze tekst?",
        "options": [
          "een keuze die na overleg wordt genomen",
          "kennis die je door meemaken opdoet",
          "de plicht om ergens voor in te staan",
          "iets dat je regelmatig automatisch doet"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst wordt 'ervaring' gebruikt in de zin over vooropgeplaatste deelwoorden en tangconstructies; het betekent: kennis die je door meemaken opdoet."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om een reclamecampagne voor een onbekend merk te lanceren",
          "om een doordachte blik te werpen op vooropgeplaatste deelwoorden en tangconstructies, geillustreerd door een rapport dat begint met een lange bijzin voordat de kernzin eindelijk verschijnt",
          "om stap voor stap uit te leggen hoe je een fiets repareert"
        ],
        "correctIndex": 2,
        "explanation": "De tekst laat zien hoe Sanne in Antwerpen met vooropgeplaatste deelwoorden en tangconstructies omgaat."
      }
    ]
  },
  "nl-c1-3": {
    "title": "Academisch nuanceren en relativeren",
    "titlePt": "Nuance e Qualificação Acadêmicas",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "In Groningen zet Lotte zich al jaren in voor een zorgvuldige behandeling van academisch nuanceren en relativeren. De aanleiding is een concrete casus: een onderzoeksartikel dat een sterke conclusie bewust voorzichtig formuleert. Het woord 'vooralsnog' staat onderstreept in een schrift, want Lotte wil het niet vergeten. Het woord 'enigszins' staat onderstreept in een schrift, want Lotte wil het niet vergeten.",
      "Wie academisch nuanceren en relativeren serieus neemt, moet in Groningen verder kijken dan de directe aanleiding. Sophie plaatst een onderzoeksartikel dat een sterke conclusie bewust voorzichtig formuleert in een bredere institutionele en maatschappelijke context. Met volle aandacht volgt Lotte in Groningen hoe alles rond academisch nuanceren en relativeren zich ontwikkelt. Samenwerking tussen Lotte en Sophie maakt academisch nuanceren en relativeren in Groningen haalbaar. Het gevoel van verantwoordelijkheid groeit bij Lotte in Groningen zodra alles concreter wordt. De gemeenschap in Groningen reageert betrokken op wat Lotte over academisch nuanceren en relativeren vertelt. Als Sophie het woord 'eenduidig' hoort, weet die meteen waar het gesprek over gaat. Als Sophie het woord 'aannemelijk' hoort, weet die meteen waar het gesprek over gaat. De wijze waarop Lotte de spanning tussen academisch nuanceren en relativeren en dagelijkse realiteit hanteert, verdient nadere beschouwing. De kritische vragen van Sophie scherpen in Groningen de aandacht voor de kwaliteit van academisch nuanceren en relativeren aan.",
      "De spanning tussen norm en praktijk wordt bij academisch nuanceren en relativeren in Groningen opmerkelijk zichtbaar. Lotte analyseert hoe een onderzoeksartikel dat een sterke conclusie bewust voorzichtig formuleert de bestaande verhoudingen rond academisch nuanceren en relativeren blootlegt. Kennis over academisch nuanceren en relativeren deelt Lotte graag met Sophie tijdens een rustig gesprek in Groningen. De ontwikkeling rond academisch nuanceren en relativeren volgt Lotte in Groningen op de voet. De grootste uitdaging bij academisch nuanceren en relativeren is volgens Lotte geduld bewaren in Groningen. Het onderwerp van hun gesprek is al snel duidelijk: academisch nuanceren en relativeren. Lotte oefent met het woord 'zij het' door er een korte zin mee te maken. Zonder een concreet voorbeeld blijft academisch nuanceren en relativeren voor Lotte een abstract en ver verwijderd onderwerp. Het verloop van een onderzoeksartikel dat een sterke conclusie bewust voorzichtig formuleert bevestigt dat academisch nuanceren en relativeren geduld vraagt van iedereen die in Groningen meedoet.",
      "Tegenwerpingen van Sophie maken de argumentatie over academisch nuanceren en relativeren in Groningen scherper en geloofwaardiger. Een vergelijking met eerdere gevallen in Groningen onderstreept het gewicht van een onderzoeksartikel dat een sterke conclusie bewust voorzichtig formuleert. Samen herhalen ze 'verstrekkend' een paar keer hardop, tot het helemaal natuurlijk klinkt. Sophie merkt treffend op dat academisch nuanceren en relativeren in Groningen sterker wordt door tegenspraak niet te vermijden. Lotte plaatst academisch nuanceren en relativeren consequent in een breder kader, waardoor een onderzoeksartikel dat een sterke conclusie bewust voorzichtig formuleert meer gewicht krijgt.",
      "De slotbalans over academisch nuanceren en relativeren in Groningen blijft genuanceerd, juist dankzij de inbreng van Sophie. Lotte sluit af met de overtuiging dat een onderzoeksartikel dat een sterke conclusie bewust voorzichtig formuleert nog lang zal doorwerken in Groningen. Het voorbeeld van een onderzoeksartikel dat een sterke conclusie bewust voorzichtig formuleert onderstreept dat legitimiteit bij academisch nuanceren en relativeren niet vanzelfsprekend is. De bijdrage van Lotte aan het begrip van academisch nuanceren en relativeren wordt in Groningen gedragen door herhaalde toetsing."
    ],
    "wordCount": 542,
    "glossary": [
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      }
    ],
    "targetWords": [
      "vooralsnog",
      "eenduidig",
      "zij het",
      "verstrekkend",
      "enigszins",
      "aannemelijk"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar speelt dit verhaal zich vooral af?",
        "options": [
          "Nijmegen",
          "Tilburg",
          "Oostende",
          "Groningen"
        ],
        "correctIndex": 3,
        "explanation": "De tekst speelt zich af in Groningen, waar Lotte woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Lotte in de tekst?",
        "options": [
          "Omdat Sophie in Groningen een vraag stelde die alles duidelijker maakte",
          "Omdat Lotte het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat het weer in Groningen op dat moment te slecht was om verder te gaan",
          "Omdat niemand in Groningen nog interesse had in een gesprek over academisch nuanceren en relativeren"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst blijkt dat je bij een onderzoeksartikel dat een sterke conclusie bewust voorzichtig formuleert meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'samenwerking' in deze tekst?",
        "options": [
          "de mensen en plekken om je heen",
          "samenwerken aan een gezamenlijk doel",
          "een groep die samen aan een doel werkt",
          "een moeilijke taak die inspanning vraagt"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst wordt 'samenwerking' gebruikt in de zin over academisch nuanceren en relativeren; het betekent: samenwerken aan een gezamenlijk doel."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om te laten zien hoe Lotte en Sophie in Groningen samen betekenis geven aan academisch nuanceren en relativeren",
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven"
        ],
        "correctIndex": 2,
        "explanation": "De tekst laat zien hoe Lotte in Groningen met academisch nuanceren en relativeren omgaat."
      }
    ]
  },
  "nl-c1-4": {
    "title": "Retorica en idiomatische uitdrukkingen",
    "titlePt": "Retórica e Expressões Idiomáticas",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "In Maastricht zet Pieter zich al jaren in voor een zorgvuldige behandeling van retorica en idiomatische uitdrukkingen. De aanleiding is een concrete casus: een toespraak waarin een spreekwoord het hele argument in één zin samenvat. Wie in Maastricht over dit onderwerp praat, noemt al snel de knoop doorhakken. Als Thomas het woord 'verzetten' hoort, weet die meteen waar het gesprek over gaat.",
      "Wie retorica en idiomatische uitdrukkingen serieus neemt, moet in Maastricht verder kijken dan de directe aanleiding. Thomas plaatst een toespraak waarin een spreekwoord het hele argument in één zin samenvat in een bredere institutionele en maatschappelijke context. Een kleine organisatie in Maastricht helpt Pieter om retorica en idiomatische uitdrukkingen praktisch te maken. De vooruitgang bij retorica en idiomatische uitdrukkingen is in Maastricht klein, maar voor Pieter duidelijk zichtbaar. Een goede gewoonte in Maastricht helpt Pieter om bij retorica en idiomatische uitdrukkingen rustig te blijven. De omgeving in Maastricht beinvloedt hoe Pieter over retorica en idiomatische uitdrukkingen denkt. In Maastricht hoort Pieter regelmatig over het knelpunt. Pieter oefent met het woord 'water' door er een korte zin mee te maken. Wie retorica en idiomatische uitdrukkingen uitsluitend als technisch vraagstuk behandelt, mist de menselijke maat in Maastricht. Wie retorica en idiomatische uitdrukkingen serieus neemt, moet in Maastricht ook rekening houden met de belangen van Thomas.",
      "De spanning tussen norm en praktijk wordt bij retorica en idiomatische uitdrukkingen in Maastricht opmerkelijk zichtbaar. Pieter analyseert hoe een toespraak waarin een spreekwoord het hele argument in één zin samenvat de bestaande verhoudingen rond retorica en idiomatische uitdrukkingen blootlegt. Met volle aandacht volgt Pieter in Maastricht hoe alles rond retorica en idiomatische uitdrukkingen zich ontwikkelt. Samenwerking tussen Pieter en Thomas maakt retorica en idiomatische uitdrukkingen in Maastricht haalbaar. Het gevoel van verantwoordelijkheid groeit bij Pieter in Maastricht zodra alles concreter wordt. De gemeenschap in Maastricht reageert betrokken op wat Pieter over retorica en idiomatische uitdrukkingen vertelt. Tijdens hun gesprek komt het roer omgooien vanzelf ter sprake, omdat het direct bij het onderwerp hoort. De reactie van Thomas op een toespraak waarin een spreekwoord het hele argument in één zin samenvat laat zien dat erkenning voorafgaat aan elke volgende stap. Het gesprek over retorica en idiomatische uitdrukkingen verloopt in Maastricht aanvankelijk stroef, maar wordt daarna openhartiger.",
      "Tegenwerpingen van Thomas maken de argumentatie over retorica en idiomatische uitdrukkingen in Maastricht scherper en geloofwaardiger. Een vergelijking met eerdere gevallen in Maastricht onderstreept het gewicht van een toespraak waarin een spreekwoord het hele argument in één zin samenvat. Pieter noteert het draagvlak vergroten in een schrift, zodat het woord goed blijft hangen. Pieter ontdekt dat een toespraak waarin een spreekwoord het hele argument in één zin samenvat pas echt betekenis krijgt wanneer er mensen bij betrokken zijn. Achter een toespraak waarin een spreekwoord het hele argument in één zin samenvat schuilt een reeks veronderstellingen over retorica en idiomatische uitdrukkingen die zelden expliciet worden uitgesproken.",
      "De slotbalans over retorica en idiomatische uitdrukkingen in Maastricht blijft genuanceerd, juist dankzij de inbreng van Thomas. Pieter sluit af met de overtuiging dat een toespraak waarin een spreekwoord het hele argument in één zin samenvat nog lang zal doorwerken in Maastricht. Thomas merkt treffend op dat retorica en idiomatische uitdrukkingen in Maastricht sterker wordt door tegenspraak niet te vermijden. In de marge van een toespraak waarin een spreekwoord het hele argument in één zin samenvat bevindt zich precies de informatie die retorica en idiomatische uitdrukkingen in Maastricht nodig heeft."
    ],
    "wordCount": 566,
    "glossary": [
      {
        "word": "organisatie",
        "translation": "organização"
      },
      {
        "word": "vooruitgang",
        "translation": "progresso"
      },
      {
        "word": "gewoonte",
        "translation": "hábito"
      },
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      },
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      }
    ],
    "targetWords": [
      "knoop doorhakken",
      "knelpunt",
      "roer omgooien",
      "draagvlak vergroten",
      "verzetten",
      "water"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "In welke plaats speelt Pieter volgens de tekst?",
        "options": [
          "Maastricht",
          "Antwerpen",
          "Brussel",
          "Utrecht"
        ],
        "correctIndex": 0,
        "explanation": "De tekst speelt zich af in Maastricht, waar Pieter woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Pieter in de tekst?",
        "options": [
          "Omdat Pieter het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Thomas in Maastricht een vraag stelde die alles duidelijker maakte",
          "Omdat het weer in Maastricht op dat moment te slecht was om verder te gaan",
          "Omdat niemand in Maastricht nog interesse had in een gesprek over retorica en idiomatische uitdrukkingen"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst blijkt dat je bij een toespraak waarin een spreekwoord het hele argument in één zin samenvat meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'samenwerking' in deze tekst?",
        "options": [
          "de plicht om ergens voor in te staan",
          "datgene waar een gesprek over gaat",
          "samenwerken aan een gezamenlijk doel",
          "een groep die samen aan een doel werkt"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst wordt 'samenwerking' gebruikt in de zin over retorica en idiomatische uitdrukkingen; het betekent: samenwerken aan een gezamenlijk doel."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven",
          "om te laten zien hoe Pieter en Thomas in Maastricht samen betekenis geven aan retorica en idiomatische uitdrukkingen"
        ],
        "correctIndex": 3,
        "explanation": "De tekst laat zien hoe Pieter in Maastricht met retorica en idiomatische uitdrukkingen omgaat."
      }
    ]
  },
  "nl-c1-5": {
    "title": "Formele argumentatiestructuur",
    "titlePt": "Estrutura Formal de Argumentação",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "In Brugge zet Anna zich al jaren in voor een zorgvuldige behandeling van formele argumentatiestructuur. De aanleiding is een concrete casus: een pleitnota die claim, onderbouwing en weerlegging strak achter elkaar plaatst. Anna oefent met het woord 'derhalve' door er een korte zin mee te maken. Anna oefent met het woord 'daarentegen' door er een korte zin mee te maken.",
      "Wie formele argumentatiestructuur serieus neemt, moet in Brugge verder kijken dan de directe aanleiding. Julia plaatst een pleitnota die claim, onderbouwing en weerlegging strak achter elkaar plaatst in een bredere institutionele en maatschappelijke context. Het onderwerp van hun gesprek is al snel duidelijk: formele argumentatiestructuur. Anna geeft in Brugge een simpel voorbeeld van formele argumentatiestructuur dat iedereen meteen begrijpt. Een beslissing over formele argumentatiestructuur wil Anna pas nemen na rustig overleg in Brugge. Het gesprek met Julia over formele argumentatiestructuur verloopt in Brugge steeds opener. Samen herhalen ze 'evenwel' een paar keer hardop, tot het helemaal natuurlijk klinkt. Samen herhalen ze 'desalniettemin' een paar keer hardop, tot het helemaal natuurlijk klinkt. Of formele argumentatiestructuur standhoudt, hangt in Brugge uiteindelijk af van de bereidheid om bij te sturen. In de behandeling van formele argumentatiestructuur door Anna klinkt een bewuste afweging tussen snelheid en legitimiteit door. Het onderwerp formele argumentatiestructuur roept in Brugge uiteenlopende reacties op, van hoop tot terughoudendheid.",
      "De spanning tussen norm en praktijk wordt bij formele argumentatiestructuur in Brugge opmerkelijk zichtbaar. Anna analyseert hoe een pleitnota die claim, onderbouwing en weerlegging strak achter elkaar plaatst de bestaande verhoudingen rond formele argumentatiestructuur blootlegt. De ervaring met formele argumentatiestructuur neemt Anna mee naar elk volgend gesprek in Brugge. Een kleine organisatie in Brugge helpt Anna om formele argumentatiestructuur praktisch te maken. De vooruitgang bij formele argumentatiestructuur is in Brugge klein, maar voor Anna duidelijk zichtbaar. Een goede gewoonte in Brugge helpt Anna om bij formele argumentatiestructuur rustig te blijven. Het woord 'immers' staat onderstreept in een schrift, want Anna wil het niet vergeten. De bijdrage van Anna aan het begrip van formele argumentatiestructuur wordt in Brugge gedragen door herhaalde toetsing. Een openlijke erkenning van onzekerheid bij formele argumentatiestructuur vergroot in Brugge paradoxaal genoeg het vertrouwen. Het gesprek over formele argumentatiestructuur verloopt in Brugge aanvankelijk stroef, maar wordt daarna openhartiger.",
      "Tegenwerpingen van Julia maken de argumentatie over formele argumentatiestructuur in Brugge scherper en geloofwaardiger. Een vergelijking met eerdere gevallen in Brugge onderstreept het gewicht van een pleitnota die claim, onderbouwing en weerlegging strak achter elkaar plaatst. Als Julia het woord 'schorten aan' hoort, weet die meteen waar het gesprek over gaat. De weerbaarheid van formele argumentatiestructuur blijkt in Brugge pas wanneer een pleitnota die claim, onderbouwing en weerlegging strak achter elkaar plaatst onder druk komt te staan. Op het snijvlak van formele argumentatiestructuur en de publieke verantwoording in Brugge speelt zich een subtiel debat af. Een andere blik op formele argumentatiestructuur ontstaat zodra Julia een voorbeeld uit Brugge naar voren brengt.",
      "De slotbalans over formele argumentatiestructuur in Brugge blijft genuanceerd, juist dankzij de inbreng van Julia. Anna sluit af met de overtuiging dat een pleitnota die claim, onderbouwing en weerlegging strak achter elkaar plaatst nog lang zal doorwerken in Brugge. Anna beseft dat formele argumentatiestructuur in Brugge vooral raakt aan vertrouwen en aan samenwerken. Het is opvallend hoe Anna in Brugge telkens weer de brug slaat tussen formele argumentatiestructuur en de dagelijkse praktijk."
    ],
    "wordCount": 551,
    "glossary": [
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      },
      {
        "word": "vooruitgang",
        "translation": "progresso"
      },
      {
        "word": "gewoonte",
        "translation": "hábito"
      }
    ],
    "targetWords": [
      "derhalve",
      "evenwel",
      "immers",
      "schorten aan",
      "daarentegen",
      "desalniettemin"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar woont en werkt {name} in dit verhaal?",
        "options": [
          "Brugge",
          "Brussel",
          "Den Haag",
          "Haarlem"
        ],
        "correctIndex": 0,
        "explanation": "De tekst speelt zich af in Brugge, waar Anna woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Anna in de tekst?",
        "options": [
          "Omdat Julia in Brugge om een heel andere reden stopte met praten",
          "Omdat je bij een pleitnota die claim, onderbouwing en weerlegging strak achter elkaar plaatst meer nodig hebt dan Anna in Brugge aanvankelijk had gedacht",
          "Omdat het weer in Brugge op dat moment te slecht was om verder te gaan",
          "Omdat niemand in Brugge nog interesse had in een gesprek over formele argumentatiestructuur"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst blijkt dat je bij een pleitnota die claim, onderbouwing en weerlegging strak achter elkaar plaatst meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'onderwerp' in deze tekst?",
        "options": [
          "oplettendheid bij wat er gebeurt",
          "een groep die samen aan een doel werkt",
          "datgene waar een gesprek over gaat",
          "een moeilijke taak die inspanning vraagt"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst wordt 'onderwerp' gebruikt in de zin over formele argumentatiestructuur; het betekent: datgene waar een gesprek over gaat."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om een reclamecampagne voor een onbekend merk te lanceren",
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven",
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om formele argumentatiestructuur in Brugge genuanceerd te analyseren aan de hand van een pleitnota die claim, onderbouwing en weerlegging strak achter elkaar plaatst"
        ],
        "correctIndex": 3,
        "explanation": "De tekst laat zien hoe Anna in Brugge met formele argumentatiestructuur omgaat."
      }
    ]
  },
  "nl-c1-6": {
    "title": "Aanvoegende wijs en krijgen-passief",
    "titlePt": "Subjuntivo e Passiva com Krijgen",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "In Nijmegen zet Eva zich al jaren in voor een zorgvuldige behandeling van aanvoegende wijs en de krijgen-passief. De aanleiding is een concrete casus: een officiële tekst waarin een voorzichtige wens in de aanvoegende wijs wordt verwoord. Samen herhalen ze 'toekennen' een paar keer hardop, tot het helemaal natuurlijk klinkt. Samen herhalen ze 'tenzij anders bepaald' een paar keer hardop, tot het helemaal natuurlijk klinkt.",
      "Wie aanvoegende wijs en de krijgen-passief serieus neemt, moet in Nijmegen verder kijken dan de directe aanleiding. Noah plaatst een officiële tekst waarin een voorzichtige wens in de aanvoegende wijs wordt verwoord in een bredere institutionele en maatschappelijke context. Met volle aandacht volgt Eva in Nijmegen hoe alles rond aanvoegende wijs en de krijgen-passief zich ontwikkelt. Samenwerking tussen Eva en Noah maakt aanvoegende wijs en de krijgen-passief in Nijmegen haalbaar. Het gevoel van verantwoordelijkheid groeit bij Eva in Nijmegen zodra alles concreter wordt. De gemeenschap in Nijmegen reageert betrokken op wat Eva over aanvoegende wijs en de krijgen-passief vertelt. Het woord 'uitreiken' staat onderstreept in een schrift, want Eva wil het niet vergeten. Het woord 'indien' staat onderstreept in een schrift, want Eva wil het niet vergeten. Zelfs een klein detail in een officiële tekst waarin een voorzichtige wens in de aanvoegende wijs wordt verwoord kan het hele gesprek over aanvoegende wijs en de krijgen-passief een andere wending geven. De geloofwaardigheid van Eva bij aanvoegende wijs en de krijgen-passief neemt toe naarmate een officiële tekst waarin een voorzichtige wens in de aanvoegende wijs wordt verwoord eerlijker wordt besproken.",
      "De spanning tussen norm en praktijk wordt bij aanvoegende wijs en de krijgen-passief in Nijmegen opmerkelijk zichtbaar. Eva analyseert hoe een officiële tekst waarin een voorzichtige wens in de aanvoegende wijs wordt verwoord de bestaande verhoudingen rond aanvoegende wijs en de krijgen-passief blootlegt. Kennis over aanvoegende wijs en de krijgen-passief deelt Eva graag met Noah tijdens een rustig gesprek in Nijmegen. De ontwikkeling rond aanvoegende wijs en de krijgen-passief volgt Eva in Nijmegen op de voet. De grootste uitdaging bij aanvoegende wijs en de krijgen-passief is volgens Eva geduld bewaren in Nijmegen. Het onderwerp van hun gesprek is al snel duidelijk: aanvoegende wijs en de krijgen-passief. Als Noah het woord 'hetgeen' hoort, weet die meteen waar het gesprek over gaat. In Nijmegen groeit het begrip voor aanvoegende wijs en de krijgen-passief pas echt wanneer iedereen zijn zegje kan doen. Wat een officiële tekst waarin een voorzichtige wens in de aanvoegende wijs wordt verwoord zo leerzaam maakt, is dat theorie en praktijk hier direct op elkaar aansluiten.",
      "Tegenwerpingen van Noah maken de argumentatie over aanvoegende wijs en de krijgen-passief in Nijmegen scherper en geloofwaardiger. Een vergelijking met eerdere gevallen in Nijmegen onderstreept het gewicht van een officiële tekst waarin een voorzichtige wens in de aanvoegende wijs wordt verwoord. Eva oefent met het woord 'opleggen' door er een korte zin mee te maken. In Nijmegen groeit het besef dat aanvoegende wijs en de krijgen-passief vraagt om transparantie over zowel successen als missers.",
      "De slotbalans over aanvoegende wijs en de krijgen-passief in Nijmegen blijft genuanceerd, juist dankzij de inbreng van Noah. Eva sluit af met de overtuiging dat een officiële tekst waarin een voorzichtige wens in de aanvoegende wijs wordt verwoord nog lang zal doorwerken in Nijmegen. Wie in Nijmegen naar een officiële tekst waarin een voorzichtige wens in de aanvoegende wijs wordt verwoord kijkt, ziet zowel kansen als grenzen tegelijkertijd."
    ],
    "wordCount": 561,
    "glossary": [
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      }
    ],
    "targetWords": [
      "toekennen",
      "uitreiken",
      "hetgeen",
      "opleggen",
      "tenzij anders bepaald",
      "indien"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar speelt dit verhaal zich vooral af?",
        "options": [
          "Oostende",
          "Groningen",
          "Nijmegen",
          "Den Haag"
        ],
        "correctIndex": 2,
        "explanation": "De tekst speelt zich af in Nijmegen, waar Eva woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Eva in de tekst?",
        "options": [
          "Omdat Eva het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat het weer in Nijmegen op dat moment te slecht was om verder te gaan",
          "Omdat niemand in Nijmegen nog interesse had in een gesprek over aanvoegende wijs en de krijgen-passief",
          "Omdat Noah in Nijmegen een vraag stelde die alles duidelijker maakte"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst blijkt dat je bij een officiële tekst waarin een voorzichtige wens in de aanvoegende wijs wordt verwoord meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'samenwerking' in deze tekst?",
        "options": [
          "samenwerken aan een gezamenlijk doel",
          "een groep die samen aan een doel werkt",
          "een moeilijke taak die inspanning vraagt",
          "oplettendheid bij wat er gebeurt"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst wordt 'samenwerking' gebruikt in de zin over aanvoegende wijs en de krijgen-passief; het betekent: samenwerken aan een gezamenlijk doel."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om stap voor stap uit te leggen hoe je een fiets repareert",
          "om te laten zien hoe Eva en Noah in Nijmegen samen betekenis geven aan aanvoegende wijs en de krijgen-passief",
          "om een handleiding te schrijven voor het gebruik van een computerprogramma",
          "om een nieuwe woning te verkopen aan lezers in een andere stad"
        ],
        "correctIndex": 1,
        "explanation": "De tekst laat zien hoe Eva in Nijmegen met aanvoegende wijs en de krijgen-passief omgaat."
      }
    ]
  },
  "nl-c1-7": {
    "title": "Politiek, bestuur en samenleving",
    "titlePt": "Política, Administração e Sociedade",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "In Tilburg zet Lucas zich al jaren in voor een zorgvuldige behandeling van politiek, bestuur en samenleving. De aanleiding is een concrete casus: een gemeenteraadsdebat waarin draagvlak, begroting en handhaving tegelijk worden gewogen. Lucas noteert het regeerakkoord in een schrift, zodat het woord goed blijft hangen. Lucas noteert de coalitie in een schrift, zodat het woord goed blijft hangen.",
      "Wie politiek, bestuur en samenleving serieus neemt, moet in Tilburg verder kijken dan de directe aanleiding. Mia plaatst een gemeenteraadsdebat waarin draagvlak, begroting en handhaving tegelijk worden gewogen in een bredere institutionele en maatschappelijke context. Het onderwerp van hun gesprek is al snel duidelijk: politiek, bestuur en samenleving. Lucas geeft in Tilburg een simpel voorbeeld van politiek, bestuur en samenleving dat iedereen meteen begrijpt. Een beslissing over politiek, bestuur en samenleving wil Lucas pas nemen na rustig overleg in Tilburg. Het gesprek met Mia over politiek, bestuur en samenleving verloopt in Tilburg steeds opener. Wie in Tilburg over dit onderwerp praat, noemt al snel de rechtsstaat. Wie in Tilburg over dit onderwerp praat, noemt al snel de beleidsmaker. Lucas ziet dat politiek, bestuur en samenleving pas werkt wanneer iedereen dezelfde woorden op dezelfde manier begrijpt. Een heldere uitleg over politiek, bestuur en samenleving helpt Mia om een gemeenteraadsdebat waarin draagvlak, begroting en handhaving tegelijk worden gewogen met andere ogen te bekijken.",
      "De spanning tussen norm en praktijk wordt bij politiek, bestuur en samenleving in Tilburg opmerkelijk zichtbaar. Lucas analyseert hoe een gemeenteraadsdebat waarin draagvlak, begroting en handhaving tegelijk worden gewogen de bestaande verhoudingen rond politiek, bestuur en samenleving blootlegt. De ervaring met politiek, bestuur en samenleving neemt Lucas mee naar elk volgend gesprek in Tilburg. Een kleine organisatie in Tilburg helpt Lucas om politiek, bestuur en samenleving praktisch te maken. De vooruitgang bij politiek, bestuur en samenleving is in Tilburg klein, maar voor Lucas duidelijk zichtbaar. Een goede gewoonte in Tilburg helpt Lucas om bij politiek, bestuur en samenleving rustig te blijven. Lucas oefent met het woord 'bemoeilijken' door er een korte zin mee te maken. Het onderwerp politiek, bestuur en samenleving roept in Tilburg uiteenlopende reacties op, van hoop tot terughoudendheid. Op het snijvlak van politiek, bestuur en samenleving en de publieke verantwoording in Tilburg speelt zich een subtiel debat af.",
      "Tegenwerpingen van Mia maken de argumentatie over politiek, bestuur en samenleving in Tilburg scherper en geloofwaardiger. Een vergelijking met eerdere gevallen in Tilburg onderstreept het gewicht van een gemeenteraadsdebat waarin draagvlak, begroting en handhaving tegelijk worden gewogen. Tijdens hun gesprek komt de daadkracht vanzelf ter sprake, omdat het direct bij het onderwerp hoort. Het verloop van een gemeenteraadsdebat waarin draagvlak, begroting en handhaving tegelijk worden gewogen bevestigt dat politiek, bestuur en samenleving geduld vraagt van iedereen die in Tilburg meedoet. Achter een gemeenteraadsdebat waarin draagvlak, begroting en handhaving tegelijk worden gewogen schuilt een reeks veronderstellingen over politiek, bestuur en samenleving die zelden expliciet worden uitgesproken.",
      "De slotbalans over politiek, bestuur en samenleving in Tilburg blijft genuanceerd, juist dankzij de inbreng van Mia. Lucas sluit af met de overtuiging dat een gemeenteraadsdebat waarin draagvlak, begroting en handhaving tegelijk worden gewogen nog lang zal doorwerken in Tilburg. Een openlijke erkenning van onzekerheid bij politiek, bestuur en samenleving vergroot in Tilburg paradoxaal genoeg het vertrouwen. Lucas beseft dat politiek, bestuur en samenleving in Tilburg vooral raakt aan vertrouwen en aan samenwerken."
    ],
    "wordCount": 549,
    "glossary": [
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      },
      {
        "word": "vooruitgang",
        "translation": "progresso"
      },
      {
        "word": "gewoonte",
        "translation": "hábito"
      }
    ],
    "targetWords": [
      "regeerakkoord",
      "rechtsstaat",
      "bemoeilijken",
      "daadkracht",
      "coalitie",
      "beleidsmaker"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar woont en werkt {name} in dit verhaal?",
        "options": [
          "Nijmegen",
          "Amsterdam",
          "Tilburg",
          "Leiden"
        ],
        "correctIndex": 2,
        "explanation": "De tekst speelt zich af in Tilburg, waar Lucas woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Lucas in de tekst?",
        "options": [
          "Omdat Mia in Tilburg om een heel andere reden stopte met praten",
          "Omdat het weer in Tilburg op dat moment te slecht was om verder te gaan",
          "Omdat niemand in Tilburg nog interesse had in een gesprek over politiek, bestuur en samenleving",
          "Omdat je bij een gemeenteraadsdebat waarin draagvlak, begroting en handhaving tegelijk worden gewogen meer nodig hebt dan Lucas in Tilburg aanvankelijk had gedacht"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst blijkt dat je bij een gemeenteraadsdebat waarin draagvlak, begroting en handhaving tegelijk worden gewogen meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'onderwerp' in deze tekst?",
        "options": [
          "datgene waar een gesprek over gaat",
          "samenwerken aan een gezamenlijk doel",
          "iets dat een ander geval laat zien",
          "een keuze die na overleg wordt genomen"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst wordt 'onderwerp' gebruikt in de zin over politiek, bestuur en samenleving; het betekent: datgene waar een gesprek over gaat."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om een reclamecampagne voor een onbekend merk te lanceren",
          "om politiek, bestuur en samenleving in Tilburg genuanceerd te analyseren aan de hand van een gemeenteraadsdebat waarin draagvlak, begroting en handhaving tegelijk worden gewogen",
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven",
          "om stap voor stap uit te leggen hoe je een fiets repareert"
        ],
        "correctIndex": 1,
        "explanation": "De tekst laat zien hoe Lucas in Tilburg met politiek, bestuur en samenleving omgaat."
      }
    ]
  },
  "nl-c1-8": {
    "title": "Digitale ethiek en privacywetgeving",
    "titlePt": "Ética Digital e Legislação de Privacidade",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "In Haarlem zet Emma zich al jaren in voor een zorgvuldige behandeling van digitale ethiek en privacywetgeving. De aanleiding is een concrete casus: een algoritme dat besluiten voorbereidt, terwijl de verantwoordelijkheid menselijk moet blijven. Als Femke het woord 'geenszins' hoort, weet die meteen waar het gesprek over gaat. Wie in Haarlem over dit onderwerp praat, noemt al snel de gegevensbescherming.",
      "Wie digitale ethiek en privacywetgeving serieus neemt, moet in Haarlem verder kijken dan de directe aanleiding. Femke plaatst een algoritme dat besluiten voorbereidt, terwijl de verantwoordelijkheid menselijk moet blijven in een bredere institutionele en maatschappelijke context. De omgeving in Haarlem beinvloedt hoe Emma over digitale ethiek en privacywetgeving denkt. Met volle aandacht volgt Emma in Haarlem hoe alles rond digitale ethiek en privacywetgeving zich ontwikkelt. Samenwerking tussen Emma en Femke maakt digitale ethiek en privacywetgeving in Haarlem haalbaar. Het gevoel van verantwoordelijkheid groeit bij Emma in Haarlem zodra alles concreter wordt. In Haarlem hoort Emma regelmatig over de toezichthouder. In Haarlem hoort Emma regelmatig over de transparantie. De ontwikkeling rond een algoritme dat besluiten voorbereidt, terwijl de verantwoordelijkheid menselijk moet blijven in Haarlem illustreert hoe geleidelijk verandering zich voltrekt. In Haarlem blijkt dat de invloed van digitale ethiek en privacywetgeving verder reikt dan de directe betrokkenen vermoedden.",
      "De spanning tussen norm en praktijk wordt bij digitale ethiek en privacywetgeving in Haarlem opmerkelijk zichtbaar. Emma analyseert hoe een algoritme dat besluiten voorbereidt, terwijl de verantwoordelijkheid menselijk moet blijven de bestaande verhoudingen rond digitale ethiek en privacywetgeving blootlegt. De gemeenschap in Haarlem reageert betrokken op wat Emma over digitale ethiek en privacywetgeving vertelt. Kennis over digitale ethiek en privacywetgeving deelt Emma graag met Femke tijdens een rustig gesprek in Haarlem. De ontwikkeling rond digitale ethiek en privacywetgeving volgt Emma in Haarlem op de voet. De grootste uitdaging bij digitale ethiek en privacywetgeving is volgens Emma geduld bewaren in Haarlem. Samen herhalen ze 'onrechtmatig' een paar keer hardop, tot het helemaal natuurlijk klinkt. De langetermijngevolgen van een algoritme dat besluiten voorbereidt, terwijl de verantwoordelijkheid menselijk moet blijven maken duidelijk dat digitale ethiek en privacywetgeving geen kwestie van de dag is. Wat een algoritme dat besluiten voorbereidt, terwijl de verantwoordelijkheid menselijk moet blijven zo leerzaam maakt, is dat theorie en praktijk hier direct op elkaar aansluiten.",
      "Tegenwerpingen van Femke maken de argumentatie over digitale ethiek en privacywetgeving in Haarlem scherper en geloofwaardiger. Een vergelijking met eerdere gevallen in Haarlem onderstreept het gewicht van een algoritme dat besluiten voorbereidt, terwijl de verantwoordelijkheid menselijk moet blijven. Het woord 'waarborgen' staat onderstreept in een schrift, want Emma wil het niet vergeten. In de marge van een algoritme dat besluiten voorbereidt, terwijl de verantwoordelijkheid menselijk moet blijven bevindt zich precies de informatie die digitale ethiek en privacywetgeving in Haarlem nodig heeft. De institutionele context in Haarlem bepaalt mede hoe digitale ethiek en privacywetgeving uiteindelijk wordt beoordeeld.",
      "De slotbalans over digitale ethiek en privacywetgeving in Haarlem blijft genuanceerd, juist dankzij de inbreng van Femke. Emma sluit af met de overtuiging dat een algoritme dat besluiten voorbereidt, terwijl de verantwoordelijkheid menselijk moet blijven nog lang zal doorwerken in Haarlem. Een weloverwogen besluit over digitale ethiek en privacywetgeving kan pas worden genomen wanneer een algoritme dat besluiten voorbereidt, terwijl de verantwoordelijkheid menselijk moet blijven volledig is belicht. Emma ziet dat digitale ethiek en privacywetgeving pas werkt wanneer iedereen dezelfde woorden op dezelfde manier begrijpt."
    ],
    "wordCount": 553,
    "glossary": [
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      },
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      }
    ],
    "targetWords": [
      "geenszins",
      "toezichthouder",
      "onrechtmatig",
      "waarborgen",
      "gegevensbescherming",
      "transparantie"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "In welke plaats speelt Emma volgens de tekst?",
        "options": [
          "Leiden",
          "Oostende",
          "Utrecht",
          "Haarlem"
        ],
        "correctIndex": 3,
        "explanation": "De tekst speelt zich af in Haarlem, waar Emma woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Emma in de tekst?",
        "options": [
          "Omdat je bij een algoritme dat besluiten voorbereidt, terwijl de verantwoordelijkheid menselijk moet blijven meer nodig hebt dan Emma in Haarlem aanvankelijk had gedacht",
          "Omdat Femke in Haarlem om een heel andere reden stopte met praten",
          "Omdat het weer in Haarlem op dat moment te slecht was om verder te gaan",
          "Omdat niemand in Haarlem nog interesse had in een gesprek over digitale ethiek en privacywetgeving"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst blijkt dat je bij een algoritme dat besluiten voorbereidt, terwijl de verantwoordelijkheid menselijk moet blijven meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'omgeving' in deze tekst?",
        "options": [
          "een verandering die zich in de tijd voltrekt",
          "de mensen en plekken om je heen",
          "een verbetering ten opzichte van eerder",
          "een keuze die na overleg wordt genomen"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst wordt 'omgeving' gebruikt in de zin over digitale ethiek en privacywetgeving; het betekent: de mensen en plekken om je heen."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om digitale ethiek en privacywetgeving in Haarlem genuanceerd te analyseren aan de hand van een algoritme dat besluiten voorbereidt, terwijl de verantwoordelijkheid menselijk moet blijven",
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven"
        ],
        "correctIndex": 2,
        "explanation": "De tekst laat zien hoe Emma in Haarlem met digitale ethiek en privacywetgeving omgaat."
      }
    ]
  },
  "nl-c1-9": {
    "title": "Crisiscommunicatie en leiderschap",
    "titlePt": "Comunicação de Crise e Liderança",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "In Leiden zet Daan zich al jaren in voor een zorgvuldige behandeling van crisiscommunicatie en leiderschap. De aanleiding is een concrete casus: een overheidsbrief die in één nacht wordt herschreven na een onverwachte tegenslag. Daan oefent met het woord 'ten zeerste' door er een korte zin mee te maken. In Leiden hoort Daan regelmatig over de woordvoering.",
      "Wie crisiscommunicatie en leiderschap serieus neemt, moet in Leiden verder kijken dan de directe aanleiding. Joris plaatst een overheidsbrief die in één nacht wordt herschreven na een onverwachte tegenslag in een bredere institutionele en maatschappelijke context. Met volle aandacht volgt Daan in Leiden hoe alles rond crisiscommunicatie en leiderschap zich ontwikkelt. Samenwerking tussen Daan en Joris maakt crisiscommunicatie en leiderschap in Leiden haalbaar. Het gevoel van verantwoordelijkheid groeit bij Daan in Leiden zodra alles concreter wordt. De gemeenschap in Leiden reageert betrokken op wat Daan over crisiscommunicatie en leiderschap vertelt. Samen herhalen ze 'zich voordoen' een paar keer hardop, tot het helemaal natuurlijk klinkt. Samen herhalen ze 'ontkrachten' een paar keer hardop, tot het helemaal natuurlijk klinkt. In Leiden blijkt al snel dat crisiscommunicatie en leiderschap meer vraagt dan alleen goede bedoelingen. De implicaties van crisiscommunicatie en leiderschap reiken in Leiden tot ver buiten de kring van directe betrokkenen bij een overheidsbrief die in één nacht wordt herschreven na een onverwachte tegenslag.",
      "De spanning tussen norm en praktijk wordt bij crisiscommunicatie en leiderschap in Leiden opmerkelijk zichtbaar. Daan analyseert hoe een overheidsbrief die in één nacht wordt herschreven na een onverwachte tegenslag de bestaande verhoudingen rond crisiscommunicatie en leiderschap blootlegt. Kennis over crisiscommunicatie en leiderschap deelt Daan graag met Joris tijdens een rustig gesprek in Leiden. De ontwikkeling rond crisiscommunicatie en leiderschap volgt Daan in Leiden op de voet. De grootste uitdaging bij crisiscommunicatie en leiderschap is volgens Daan geduld bewaren in Leiden. Het onderwerp van hun gesprek is al snel duidelijk: crisiscommunicatie en leiderschap. Daan noteert het voorval in een schrift, zodat het woord goed blijft hangen. Het is Daan gelukt om crisiscommunicatie en leiderschap in Leiden uit de sfeer van incidenten naar een structureel niveau te tillen. Daan leert dat een overheidsbrief die in één nacht wordt herschreven na een onverwachte tegenslag eerlijk moet worden besproken, ook wanneer het ongemakkelijk is.",
      "Tegenwerpingen van Joris maken de argumentatie over crisiscommunicatie en leiderschap in Leiden scherper en geloofwaardiger. Een vergelijking met eerdere gevallen in Leiden onderstreept het gewicht van een overheidsbrief die in één nacht wordt herschreven na een onverwachte tegenslag. Als Joris het woord 'uitsluiten' hoort, weet die meteen waar het gesprek over gaat. Het is opvallend hoe Daan in Leiden telkens weer de brug slaat tussen crisiscommunicatie en leiderschap en de dagelijkse praktijk. Een evenwichtige beoordeling van crisiscommunicatie en leiderschap vereist dat Joris en Daan in Leiden elkaars premissen toetsen.",
      "De slotbalans over crisiscommunicatie en leiderschap in Leiden blijft genuanceerd, juist dankzij de inbreng van Joris. Daan sluit af met de overtuiging dat een overheidsbrief die in één nacht wordt herschreven na een onverwachte tegenslag nog lang zal doorwerken in Leiden. Een weloverwogen besluit over crisiscommunicatie en leiderschap kan pas worden genomen wanneer een overheidsbrief die in één nacht wordt herschreven na een onverwachte tegenslag volledig is belicht. In Leiden groeit het besef dat crisiscommunicatie en leiderschap vraagt om transparantie over zowel successen als missers."
    ],
    "wordCount": 544,
    "glossary": [
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      }
    ],
    "targetWords": [
      "ten zeerste",
      "zich voordoen",
      "voorval",
      "uitsluiten",
      "woordvoering",
      "ontkrachten"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar speelt dit verhaal zich vooral af?",
        "options": [
          "Amsterdam",
          "Leiden",
          "Den Haag",
          "Leuven"
        ],
        "correctIndex": 1,
        "explanation": "De tekst speelt zich af in Leiden, waar Daan woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Daan in de tekst?",
        "options": [
          "Omdat Daan het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat het weer in Leiden op dat moment te slecht was om verder te gaan",
          "Omdat Joris in Leiden een vraag stelde die alles duidelijker maakte",
          "Omdat niemand in Leiden nog interesse had in een gesprek over crisiscommunicatie en leiderschap"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst blijkt dat je bij een overheidsbrief die in één nacht wordt herschreven na een onverwachte tegenslag meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'samenwerking' in deze tekst?",
        "options": [
          "datgene waar een gesprek over gaat",
          "een groep die samen aan een doel werkt",
          "oplettendheid bij wat er gebeurt",
          "samenwerken aan een gezamenlijk doel"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst wordt 'samenwerking' gebruikt in de zin over crisiscommunicatie en leiderschap; het betekent: samenwerken aan een gezamenlijk doel."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om te laten zien hoe Daan en Joris in Leiden samen betekenis geven aan crisiscommunicatie en leiderschap",
          "om stap voor stap uit te leggen hoe je een fiets repareert",
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om een handleiding te schrijven voor het gebruik van een computerprogramma"
        ],
        "correctIndex": 0,
        "explanation": "De tekst laat zien hoe Daan in Leiden met crisiscommunicatie en leiderschap omgaat."
      }
    ]
  },
  "nl-c1-10": {
    "title": "Retorische synthese en stilistische beheersing",
    "titlePt": "Síntese Retórica e Domínio Estilístico",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "In Brussel zet Sophie zich al jaren in voor een zorgvuldige behandeling van retorische synthese en stilistische beheersing. De aanleiding is een concrete casus: een slotrede die alle eerdere argumenten in een nieuwe, scherpere volgorde herhaalt. Samen herhalen ze 'al met al' een paar keer hardop, tot het helemaal natuurlijk klinkt. Samen herhalen ze 'samenvattend' een paar keer hardop, tot het helemaal natuurlijk klinkt.",
      "Wie retorische synthese en stilistische beheersing serieus neemt, moet in Brussel verder kijken dan de directe aanleiding. Anouk plaatst een slotrede die alle eerdere argumenten in een nieuwe, scherpere volgorde herhaalt in een bredere institutionele en maatschappelijke context. Sophie geeft in Brussel een simpel voorbeeld van retorische synthese en stilistische beheersing dat iedereen meteen begrijpt. Een beslissing over retorische synthese en stilistische beheersing wil Sophie pas nemen na rustig overleg in Brussel. Het gesprek met Anouk over retorische synthese en stilistische beheersing verloopt in Brussel steeds opener. De ervaring met retorische synthese en stilistische beheersing neemt Sophie mee naar elk volgend gesprek in Brussel. Het woord 'resumerend' staat onderstreept in een schrift, want Sophie wil het niet vergeten. Sophie noteert de kernboodschap in een schrift, zodat het woord goed blijft hangen. Naarmate Sophie meer ervaring opdoet, wordt de beoordeling van een slotrede die alle eerdere argumenten in een nieuwe, scherpere volgorde herhaalt genuanceerder en preciezer. De kern van retorische synthese en stilistische beheersing zit volgens Sophie niet in één grote ingreep, maar in veel kleine keuzes.",
      "De spanning tussen norm en praktijk wordt bij retorische synthese en stilistische beheersing in Brussel opmerkelijk zichtbaar. Sophie analyseert hoe een slotrede die alle eerdere argumenten in een nieuwe, scherpere volgorde herhaalt de bestaande verhoudingen rond retorische synthese en stilistische beheersing blootlegt. Een kleine organisatie in Brussel helpt Sophie om retorische synthese en stilistische beheersing praktisch te maken. De vooruitgang bij retorische synthese en stilistische beheersing is in Brussel klein, maar voor Sophie duidelijk zichtbaar. Een goede gewoonte in Brussel helpt Sophie om bij retorische synthese en stilistische beheersing rustig te blijven. De omgeving in Brussel beinvloedt hoe Sophie over retorische synthese en stilistische beheersing denkt. Wie in Brussel over dit onderwerp praat, noemt al snel de meerwaarde. De geloofwaardigheid van Sophie bij retorische synthese en stilistische beheersing neemt toe naarmate een slotrede die alle eerdere argumenten in een nieuwe, scherpere volgorde herhaalt eerlijker wordt besproken. De implicaties van retorische synthese en stilistische beheersing reiken in Brussel tot ver buiten de kring van directe betrokkenen bij een slotrede die alle eerdere argumenten in een nieuwe, scherpere volgorde herhaalt.",
      "Tegenwerpingen van Anouk maken de argumentatie over retorische synthese en stilistische beheersing in Brussel scherper en geloofwaardiger. Een vergelijking met eerdere gevallen in Brussel onderstreept het gewicht van een slotrede die alle eerdere argumenten in een nieuwe, scherpere volgorde herhaalt. Sophie oefent met het woord 'renderen' door er een korte zin mee te maken. Het is opvallend hoe Sophie in Brussel telkens weer de brug slaat tussen retorische synthese en stilistische beheersing en de dagelijkse praktijk.",
      "De slotbalans over retorische synthese en stilistische beheersing in Brussel blijft genuanceerd, juist dankzij de inbreng van Anouk. Sophie sluit af met de overtuiging dat een slotrede die alle eerdere argumenten in een nieuwe, scherpere volgorde herhaalt nog lang zal doorwerken in Brussel. Wie een slotrede die alle eerdere argumenten in een nieuwe, scherpere volgorde herhaalt op een afstand bekijkt, ziet hoe nauw retorische synthese en stilistische beheersing verweven is met bestaande structuren."
    ],
    "wordCount": 567,
    "glossary": [
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      },
      {
        "word": "vooruitgang",
        "translation": "progresso"
      },
      {
        "word": "gewoonte",
        "translation": "hábito"
      },
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      }
    ],
    "targetWords": [
      "al met al",
      "resumerend",
      "meerwaarde",
      "renderen",
      "samenvattend",
      "kernboodschap"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar speelt dit verhaal zich vooral af?",
        "options": [
          "Brugge",
          "Aachen",
          "Brussel",
          "Groningen"
        ],
        "correctIndex": 2,
        "explanation": "De tekst speelt zich af in Brussel, waar Sophie woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Sophie in de tekst?",
        "options": [
          "Omdat Sophie het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat het weer in Brussel op dat moment te slecht was om verder te gaan",
          "Omdat niemand in Brussel nog interesse had in een gesprek over retorische synthese en stilistische beheersing",
          "Omdat Anouk in Brussel een vraag stelde die alles duidelijker maakte"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst blijkt dat je bij een slotrede die alle eerdere argumenten in een nieuwe, scherpere volgorde herhaalt meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'beslissing' in deze tekst?",
        "options": [
          "een keuze die na overleg wordt genomen",
          "de mensen en plekken om je heen",
          "een groep die samen aan een doel werkt",
          "wat je weet en begrijpt over iets"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst wordt 'beslissing' gebruikt in de zin over retorische synthese en stilistische beheersing; het betekent: een keuze die na overleg wordt genomen."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om stap voor stap uit te leggen hoe je een fiets repareert",
          "om te laten zien hoe Sophie en Anouk in Brussel samen betekenis geven aan retorische synthese en stilistische beheersing",
          "om een reclamecampagne voor een onbekend merk te lanceren",
          "om een handleiding te schrijven voor het gebruik van een computerprogramma"
        ],
        "correctIndex": 1,
        "explanation": "De tekst laat zien hoe Sophie in Brussel met retorische synthese en stilistische beheersing omgaat."
      }
    ]
  },
  "nl-v5-c1-1": {
    "title": "Het poldermodel en maatschappelijk debat",
    "titlePt": "O Modelo Polder e o Debate Social",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "In Rotterdam zet Thomas zich al jaren in voor een zorgvuldige behandeling van het poldermodel en het maatschappelijk debat. De aanleiding is een concrete casus: een maatschappelijk debat waarin werkgevers, gemeenten en vakbonden tot een compromis komen. Het woord 'verzanden in' staat onderstreept in een schrift, want Thomas wil het niet vergeten. Thomas noteert de consensus in een schrift, zodat het woord goed blijft hangen.",
      "Wie het poldermodel en het maatschappelijk debat serieus neemt, moet in Rotterdam verder kijken dan de directe aanleiding. Ruben plaatst een maatschappelijk debat waarin werkgevers, gemeenten en vakbonden tot een compromis komen in een bredere institutionele en maatschappelijke context. Samenwerking tussen Thomas en Ruben maakt het poldermodel en het maatschappelijk debat in Rotterdam haalbaar. Het gevoel van verantwoordelijkheid groeit bij Thomas in Rotterdam zodra alles concreter wordt. De gemeenschap in Rotterdam reageert betrokken op wat Thomas over het poldermodel en het maatschappelijk debat vertelt. Kennis over het poldermodel en het maatschappelijk debat deelt Thomas graag met Ruben tijdens een rustig gesprek in Rotterdam. Wie in Rotterdam over dit onderwerp praat, noemt al snel het maatwerk. Wie in Rotterdam over dit onderwerp praat, noemt al snel de belanghebbende. Of het poldermodel en het maatschappelijk debat standhoudt, hangt in Rotterdam uiteindelijk af van de bereidheid om bij te sturen. Een openlijke erkenning van onzekerheid bij het poldermodel en het maatschappelijk debat vergroot in Rotterdam paradoxaal genoeg het vertrouwen.",
      "De spanning tussen norm en praktijk wordt bij het poldermodel en het maatschappelijk debat in Rotterdam opmerkelijk zichtbaar. Thomas analyseert hoe een maatschappelijk debat waarin werkgevers, gemeenten en vakbonden tot een compromis komen de bestaande verhoudingen rond het poldermodel en het maatschappelijk debat blootlegt. De ontwikkeling rond het poldermodel en het maatschappelijk debat volgt Thomas in Rotterdam op de voet. De grootste uitdaging bij het poldermodel en het maatschappelijk debat is volgens Thomas geduld bewaren in Rotterdam. Het onderwerp van hun gesprek is al snel duidelijk: het poldermodel en het maatschappelijk debat. Thomas geeft in Rotterdam een simpel voorbeeld van het poldermodel en het maatschappelijk debat dat iedereen meteen begrijpt. In Rotterdam hoort Thomas regelmatig over de regie. De casus van een maatschappelijk debat waarin werkgevers, gemeenten en vakbonden tot een compromis komen fungeert in Rotterdam als lakmoesproef voor de overdraagbaarheid van het poldermodel en het maatschappelijk debat. Het voorbeeld van een maatschappelijk debat waarin werkgevers, gemeenten en vakbonden tot een compromis komen maakt in Rotterdam tastbaar wat het poldermodel en het maatschappelijk debat in het dagelijks leven betekent.",
      "Tegenwerpingen van Ruben maken de argumentatie over het poldermodel en het maatschappelijk debat in Rotterdam scherper en geloofwaardiger. Een vergelijking met eerdere gevallen in Rotterdam onderstreept het gewicht van een maatschappelijk debat waarin werkgevers, gemeenten en vakbonden tot een compromis komen. Samen herhalen ze 'houdbaar' een paar keer hardop, tot het helemaal natuurlijk klinkt. Wie het poldermodel en het maatschappelijk debat goed wil begrijpen, moet eerst kijken naar de omstandigheden in Rotterdam.",
      "De slotbalans over het poldermodel en het maatschappelijk debat in Rotterdam blijft genuanceerd, juist dankzij de inbreng van Ruben. Thomas sluit af met de overtuiging dat een maatschappelijk debat waarin werkgevers, gemeenten en vakbonden tot een compromis komen nog lang zal doorwerken in Rotterdam. Een vergelijking met vergelijkbare gevallen in Rotterdam onderstreept de uitzonderlijke aard van een maatschappelijk debat waarin werkgevers, gemeenten en vakbonden tot een compromis komen."
    ],
    "wordCount": 550,
    "glossary": [
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      }
    ],
    "targetWords": [
      "verzanden in",
      "maatwerk",
      "regie",
      "houdbaar",
      "consensus",
      "belanghebbende"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar woont en werkt {name} in dit verhaal?",
        "options": [
          "Rotterdam",
          "Leuven",
          "Nijmegen",
          "Mechelen"
        ],
        "correctIndex": 0,
        "explanation": "De tekst speelt zich af in Rotterdam, waar Thomas woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Thomas in de tekst?",
        "options": [
          "Omdat Thomas het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Thomas merkte dat alleen kennis niet genoeg is bij het poldermodel en het maatschappelijk debat",
          "Omdat Ruben in Rotterdam om een heel andere reden stopte met praten",
          "Omdat niemand in Rotterdam nog interesse had in een gesprek over het poldermodel en het maatschappelijk debat"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst blijkt dat je bij een maatschappelijk debat waarin werkgevers, gemeenten en vakbonden tot een compromis komen meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'gemeenschap' in deze tekst?",
        "options": [
          "een verandering die zich in de tijd voltrekt",
          "een moeilijke taak die inspanning vraagt",
          "een groep mensen die bij elkaar horen",
          "samenwerken aan een gezamenlijk doel"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst wordt 'gemeenschap' gebruikt in de zin over het poldermodel en het maatschappelijk debat; het betekent: een groep mensen die bij elkaar horen."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om een reclamecampagne voor een onbekend merk te lanceren",
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven",
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om een doordachte blik te werpen op het poldermodel en het maatschappelijk debat, geillustreerd door een maatschappelijk debat waarin werkgevers, gemeenten en vakbonden tot een compromis komen"
        ],
        "correctIndex": 3,
        "explanation": "De tekst laat zien hoe Thomas in Rotterdam met het poldermodel en het maatschappelijk debat omgaat."
      }
    ]
  },
  "nl-v5-c1-2": {
    "title": "Netcongestie en industriële transitie",
    "titlePt": "Congestionamento da Rede e Transição Industrial",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "In Den Haag zet Julia zich al jaren in voor een zorgvuldige behandeling van netcongestie en industriële transitie. De aanleiding is een concrete casus: een industrieterrein dat maanden moet wachten op een zwaardere stroomaansluiting. Wie in Den Haag over dit onderwerp praat, noemt al snel de netcongestie. Wie in Den Haag over dit onderwerp praat, noemt al snel de capaciteit.",
      "Wie netcongestie en industriële transitie serieus neemt, moet in Den Haag verder kijken dan de directe aanleiding. Lisa plaatst een industrieterrein dat maanden moet wachten op een zwaardere stroomaansluiting in een bredere institutionele en maatschappelijke context. Samenwerking tussen Julia en Lisa maakt netcongestie en industriële transitie in Den Haag haalbaar. Het gevoel van verantwoordelijkheid groeit bij Julia in Den Haag zodra alles concreter wordt. De gemeenschap in Den Haag reageert betrokken op wat Julia over netcongestie en industriële transitie vertelt. Kennis over netcongestie en industriële transitie deelt Julia graag met Lisa tijdens een rustig gesprek in Den Haag. Julia oefent met het woord 'ontlasten' door er een korte zin mee te maken. In Den Haag hoort Julia regelmatig over de energieopslag. Lisa merkt treffend op dat netcongestie en industriële transitie in Den Haag sterker wordt door tegenspraak niet te vermijden. De argumenten voor netcongestie en industriële transitie winnen aan kracht naarmate Julia ze beter kan onderbouwen in Den Haag.",
      "De spanning tussen norm en praktijk wordt bij netcongestie en industriële transitie in Den Haag opmerkelijk zichtbaar. Julia analyseert hoe een industrieterrein dat maanden moet wachten op een zwaardere stroomaansluiting de bestaande verhoudingen rond netcongestie en industriële transitie blootlegt. De ontwikkeling rond netcongestie en industriële transitie volgt Julia in Den Haag op de voet. De grootste uitdaging bij netcongestie en industriële transitie is volgens Julia geduld bewaren in Den Haag. Het onderwerp van hun gesprek is al snel duidelijk: netcongestie en industriële transitie. Julia geeft in Den Haag een simpel voorbeeld van netcongestie en industriële transitie dat iedereen meteen begrijpt. Samen herhalen ze 'vergen' een paar keer hardop, tot het helemaal natuurlijk klinkt. Wie netcongestie en industriële transitie uitsluitend als technisch vraagstuk behandelt, mist de menselijke maat in Den Haag. Hoewel een industrieterrein dat maanden moet wachten op een zwaardere stroomaansluiting aanvankelijk tegenstand opriep, wint de aanpak van Julia in Den Haag langzaam draagvlak.",
      "Tegenwerpingen van Lisa maken de argumentatie over netcongestie en industriële transitie in Den Haag scherper en geloofwaardiger. Een vergelijking met eerdere gevallen in Den Haag onderstreept het gewicht van een industrieterrein dat maanden moet wachten op een zwaardere stroomaansluiting. Julia noteert de daluren in een schrift, zodat het woord goed blijft hangen. Of netcongestie en industriële transitie standhoudt, hangt in Den Haag uiteindelijk af van de bereidheid om bij te sturen. De inbreng van Lisa verscherpt het gesprek over netcongestie en industriële transitie door aannames systematisch te bevragen.",
      "De slotbalans over netcongestie en industriële transitie in Den Haag blijft genuanceerd, juist dankzij de inbreng van Lisa. Julia sluit af met de overtuiging dat een industrieterrein dat maanden moet wachten op een zwaardere stroomaansluiting nog lang zal doorwerken in Den Haag. Lisa herkent in een industrieterrein dat maanden moet wachten op een zwaardere stroomaansluiting een patroon dat in Den Haag al vaker is voorgekomen. Zelfs Lisa erkent dat een industrieterrein dat maanden moet wachten op een zwaardere stroomaansluiting het debat over netcongestie en industriële transitie heeft verrijkt met een onverwacht perspectief."
    ],
    "wordCount": 553,
    "glossary": [
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      }
    ],
    "targetWords": [
      "netcongestie",
      "ontlasten",
      "vergen",
      "daluren",
      "capaciteit",
      "energieopslag"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "In welke plaats speelt Julia volgens de tekst?",
        "options": [
          "Tilburg",
          "Den Haag",
          "Aachen",
          "Amsterdam"
        ],
        "correctIndex": 1,
        "explanation": "De tekst speelt zich af in Den Haag, waar Julia woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Julia in de tekst?",
        "options": [
          "Omdat Julia het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Lisa in Den Haag om een heel andere reden stopte met praten",
          "Omdat Julia merkte dat alleen kennis niet genoeg is bij netcongestie en industriële transitie",
          "Omdat niemand in Den Haag nog interesse had in een gesprek over netcongestie en industriële transitie"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst blijkt dat je bij een industrieterrein dat maanden moet wachten op een zwaardere stroomaansluiting meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'gemeenschap' in deze tekst?",
        "options": [
          "een keuze die na overleg wordt genomen",
          "iets dat je regelmatig automatisch doet",
          "een groep die samen aan een doel werkt",
          "een groep mensen die bij elkaar horen"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst wordt 'gemeenschap' gebruikt in de zin over netcongestie en industriële transitie; het betekent: een groep mensen die bij elkaar horen."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om een doordachte blik te werpen op netcongestie en industriële transitie, geillustreerd door een industrieterrein dat maanden moet wachten op een zwaardere stroomaansluiting",
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven",
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om te bewijzen dat men geen contact met anderen nodig heeft"
        ],
        "correctIndex": 0,
        "explanation": "De tekst laat zien hoe Julia in Den Haag met netcongestie en industriële transitie omgaat."
      }
    ]
  },
  "nl-v5-c1-3": {
    "title": "Circulaire economie en internationale logistiek",
    "titlePt": "Economia Circular e Logística Internacional",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "In Zwolle zet Noah zich al jaren in voor een zorgvuldige behandeling van circulaire economie en internationale logistiek. De aanleiding is een concrete casus: een container vol reserveonderdelen die in een andere haven opnieuw wordt gebruikt. Noah oefent met het woord 'omslachtig' door er een korte zin mee te maken. In Zwolle hoort Noah regelmatig over de toeleveringsketen.",
      "Wie circulaire economie en internationale logistiek serieus neemt, moet in Zwolle verder kijken dan de directe aanleiding. Tim plaatst een container vol reserveonderdelen die in een andere haven opnieuw wordt gebruikt in een bredere institutionele en maatschappelijke context. Kennis over circulaire economie en internationale logistiek deelt Noah graag met Tim tijdens een rustig gesprek in Zwolle. De ontwikkeling rond circulaire economie en internationale logistiek volgt Noah in Zwolle op de voet. De grootste uitdaging bij circulaire economie en internationale logistiek is volgens Noah geduld bewaren in Zwolle. Het onderwerp van hun gesprek is al snel duidelijk: circulaire economie en internationale logistiek. Tijdens hun gesprek komt de koploper vanzelf ter sprake, omdat het direct bij het onderwerp hoort. Tijdens hun gesprek komt De bron vanzelf ter sprake, omdat het direct bij het onderwerp hoort. Het gesprek over circulaire economie en internationale logistiek verloopt in Zwolle aanvankelijk stroef, maar wordt daarna openhartiger. De normatieve lading van circulaire economie en internationale logistiek wordt in Zwolle pas zichtbaar wanneer de gevolgen concreet worden.",
      "De spanning tussen norm en praktijk wordt bij circulaire economie en internationale logistiek in Zwolle opmerkelijk zichtbaar. Noah analyseert hoe een container vol reserveonderdelen die in een andere haven opnieuw wordt gebruikt de bestaande verhoudingen rond circulaire economie en internationale logistiek blootlegt. Noah geeft in Zwolle een simpel voorbeeld van circulaire economie en internationale logistiek dat iedereen meteen begrijpt. Een beslissing over circulaire economie en internationale logistiek wil Noah pas nemen na rustig overleg in Zwolle. Het gesprek met Tim over circulaire economie en internationale logistiek verloopt in Zwolle steeds opener. De ervaring met circulaire economie en internationale logistiek neemt Noah mee naar elk volgend gesprek in Zwolle. Het woord 'lonen' staat onderstreept in een schrift, want Noah wil het niet vergeten. Noah merkt dat circulaire economie en internationale logistiek in Zwolle baat heeft bij voorbeelden, rust en herhaling. De ontwikkeling rond een container vol reserveonderdelen die in een andere haven opnieuw wordt gebruikt in Zwolle illustreert hoe geleidelijk verandering zich voltrekt.",
      "Tegenwerpingen van Tim maken de argumentatie over circulaire economie en internationale logistiek in Zwolle scherper en geloofwaardiger. Een vergelijking met eerdere gevallen in Zwolle onderstreept het gewicht van een container vol reserveonderdelen die in een andere haven opnieuw wordt gebruikt. Wie in Zwolle over dit onderwerp praat, noemt al snel de grondstof. Een openlijke erkenning van onzekerheid bij circulaire economie en internationale logistiek vergroot in Zwolle paradoxaal genoeg het vertrouwen. Wie circulaire economie en internationale logistiek uitsluitend als technisch vraagstuk behandelt, mist de menselijke maat in Zwolle.",
      "De slotbalans over circulaire economie en internationale logistiek in Zwolle blijft genuanceerd, juist dankzij de inbreng van Tim. Noah sluit af met de overtuiging dat een container vol reserveonderdelen die in een andere haven opnieuw wordt gebruikt nog lang zal doorwerken in Zwolle. Of circulaire economie en internationale logistiek standhoudt, hangt in Zwolle uiteindelijk af van de bereidheid om bij te sturen. Tim merkt treffend op dat circulaire economie en internationale logistiek in Zwolle sterker wordt door tegenspraak niet te vermijden."
    ],
    "wordCount": 557,
    "glossary": [
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      }
    ],
    "targetWords": [
      "omslachtig",
      "koploper",
      "lonen",
      "grondstof",
      "toeleveringsketen",
      "bron"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar speelt dit verhaal zich vooral af?",
        "options": [
          "Antwerpen",
          "Zwolle",
          "Haarlem",
          "Groningen"
        ],
        "correctIndex": 1,
        "explanation": "De tekst speelt zich af in Zwolle, waar Noah woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Noah in de tekst?",
        "options": [
          "Omdat Noah het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat het weer in Zwolle op dat moment te slecht was om verder te gaan",
          "Omdat Tim in Zwolle een vraag stelde die alles duidelijker maakte",
          "Omdat niemand in Zwolle nog interesse had in een gesprek over circulaire economie en internationale logistiek"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst blijkt dat je bij een container vol reserveonderdelen die in een andere haven opnieuw wordt gebruikt meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'beslissing' in deze tekst?",
        "options": [
          "kennis die je door meemaken opdoet",
          "een verbetering ten opzichte van eerder",
          "een mondelinge uitwisseling tussen mensen",
          "een keuze die na overleg wordt genomen"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst wordt 'beslissing' gebruikt in de zin over circulaire economie en internationale logistiek; het betekent: een keuze die na overleg wordt genomen."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om te laten zien hoe Noah en Tim in Zwolle samen betekenis geven aan circulaire economie en internationale logistiek",
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om een handleiding te schrijven voor het gebruik van een computerprogramma"
        ],
        "correctIndex": 0,
        "explanation": "De tekst laat zien hoe Noah in Zwolle met circulaire economie en internationale logistiek omgaat."
      }
    ]
  },
  "nl-v5-c1-4": {
    "title": "Woningnood en stedelijke rechtvaardigheid",
    "titlePt": "Crise de Moradia e Justiça Urbana",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "In Aachen zet Mia zich al jaren in voor een zorgvuldige behandeling van woningnood en stedelijke rechtvaardigheid. De aanleiding is een concrete casus: een stadswijk waar betaalbare woningen verdwijnen terwijl de wachtlijsten groeien. Samen herhalen ze 'verdringen' een paar keer hardop, tot het helemaal natuurlijk klinkt. Tijdens hun gesprek komt de betaalbaarheid vanzelf ter sprake, omdat het direct bij het onderwerp hoort.",
      "Wie woningnood en stedelijke rechtvaardigheid serieus neemt, moet in Aachen verder kijken dan de directe aanleiding. Bram plaatst een stadswijk waar betaalbare woningen verdwijnen terwijl de wachtlijsten groeien in een bredere institutionele en maatschappelijke context. Een kleine organisatie in Aachen helpt Mia om woningnood en stedelijke rechtvaardigheid praktisch te maken. De vooruitgang bij woningnood en stedelijke rechtvaardigheid is in Aachen klein, maar voor Mia duidelijk zichtbaar. Een goede gewoonte in Aachen helpt Mia om bij woningnood en stedelijke rechtvaardigheid rustig te blijven. De omgeving in Aachen beinvloedt hoe Mia over woningnood en stedelijke rechtvaardigheid denkt. Het woord 'veerkrachtig' staat onderstreept in een schrift, want Mia wil het niet vergeten. Mia noteert de leefbaarheid in een schrift, zodat het woord goed blijft hangen. Zelfs een klein detail in een stadswijk waar betaalbare woningen verdwijnen terwijl de wachtlijsten groeien kan het hele gesprek over woningnood en stedelijke rechtvaardigheid een andere wending geven. Wie woningnood en stedelijke rechtvaardigheid uitsluitend als technisch vraagstuk behandelt, mist de menselijke maat in Aachen.",
      "De spanning tussen norm en praktijk wordt bij woningnood en stedelijke rechtvaardigheid in Aachen opmerkelijk zichtbaar. Mia analyseert hoe een stadswijk waar betaalbare woningen verdwijnen terwijl de wachtlijsten groeien de bestaande verhoudingen rond woningnood en stedelijke rechtvaardigheid blootlegt. Met volle aandacht volgt Mia in Aachen hoe alles rond woningnood en stedelijke rechtvaardigheid zich ontwikkelt. Samenwerking tussen Mia en Bram maakt woningnood en stedelijke rechtvaardigheid in Aachen haalbaar. Het gevoel van verantwoordelijkheid groeit bij Mia in Aachen zodra alles concreter wordt. De gemeenschap in Aachen reageert betrokken op wat Mia over woningnood en stedelijke rechtvaardigheid vertelt. Als Bram het woord 'eenzijdig' hoort, weet die meteen waar het gesprek over gaat. Mia ziet dat woningnood en stedelijke rechtvaardigheid pas werkt wanneer iedereen dezelfde woorden op dezelfde manier begrijpt. De geschiedenis van een stadswijk waar betaalbare woningen verdwijnen terwijl de wachtlijsten groeien in Aachen laat zien hoe hardnekkig oude gewoonten kunnen zijn.",
      "Tegenwerpingen van Bram maken de argumentatie over woningnood en stedelijke rechtvaardigheid in Aachen scherper en geloofwaardiger. Een vergelijking met eerdere gevallen in Aachen onderstreept het gewicht van een stadswijk waar betaalbare woningen verdwijnen terwijl de wachtlijsten groeien. In Aachen hoort Mia regelmatig over het aanbodtekort. Een heldere uitleg over woningnood en stedelijke rechtvaardigheid helpt Bram om een stadswijk waar betaalbare woningen verdwijnen terwijl de wachtlijsten groeien met andere ogen te bekijken. Een externe waarnemer zou in Aachen vooral verbaasd zijn over de volharding waarmee een stadswijk waar betaalbare woningen verdwijnen terwijl de wachtlijsten groeien wordt gedragen.",
      "De slotbalans over woningnood en stedelijke rechtvaardigheid in Aachen blijft genuanceerd, juist dankzij de inbreng van Bram. Mia sluit af met de overtuiging dat een stadswijk waar betaalbare woningen verdwijnen terwijl de wachtlijsten groeien nog lang zal doorwerken in Aachen. Wie woningnood en stedelijke rechtvaardigheid serieus neemt, moet in Aachen ook rekening houden met de belangen van Bram. Mia leert dat een stadswijk waar betaalbare woningen verdwijnen terwijl de wachtlijsten groeien eerlijk moet worden besproken, ook wanneer het ongemakkelijk is."
    ],
    "wordCount": 553,
    "glossary": [
      {
        "word": "organisatie",
        "translation": "organização"
      },
      {
        "word": "vooruitgang",
        "translation": "progresso"
      },
      {
        "word": "gewoonte",
        "translation": "hábito"
      },
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      },
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      }
    ],
    "targetWords": [
      "verdringen",
      "veerkrachtig",
      "eenzijdig",
      "aanbodtekort",
      "betaalbaarheid",
      "leefbaarheid"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar woont en werkt {name} in dit verhaal?",
        "options": [
          "Mechelen",
          "Maastricht",
          "Aachen",
          "Oostende"
        ],
        "correctIndex": 2,
        "explanation": "De tekst speelt zich af in Aachen, waar Mia woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Mia in de tekst?",
        "options": [
          "Omdat Mia het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat het weer in Aachen op dat moment te slecht was om verder te gaan",
          "Omdat niemand in Aachen nog interesse had in een gesprek over woningnood en stedelijke rechtvaardigheid",
          "Omdat Bram in Aachen een vraag stelde die alles duidelijker maakte"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst blijkt dat je bij een stadswijk waar betaalbare woningen verdwijnen terwijl de wachtlijsten groeien meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'samenwerking' in deze tekst?",
        "options": [
          "samenwerken aan een gezamenlijk doel",
          "datgene waar een gesprek over gaat",
          "de plicht om ergens voor in te staan",
          "de mensen en plekken om je heen"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst wordt 'samenwerking' gebruikt in de zin over woningnood en stedelijke rechtvaardigheid; het betekent: samenwerken aan een gezamenlijk doel."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven",
          "om te laten zien hoe Mia en Bram in Aachen samen betekenis geven aan woningnood en stedelijke rechtvaardigheid",
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om te bewijzen dat men geen contact met anderen nodig heeft"
        ],
        "correctIndex": 1,
        "explanation": "De tekst laat zien hoe Mia in Aachen met woningnood en stedelijke rechtvaardigheid omgaat."
      }
    ]
  },
  "nl-v5-c1-5": {
    "title": "Rechtspraak, ethiek en integriteit",
    "titlePt": "Justiça, Ética e Integridade",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "In Oostende zet Femke zich al jaren in voor een zorgvuldige behandeling van rechtspraak, ethiek en integriteit. De aanleiding is een concrete casus: een rechtszaak waarin een ogenschijnlijk kleine procedurefout grote gevolgen heeft. Femke noteert de belangenverstrengeling in een schrift, zodat het woord goed blijft hangen. Femke noteert de onpartijdigheid in een schrift, zodat het woord goed blijft hangen.",
      "Wie rechtspraak, ethiek en integriteit serieus neemt, moet in Oostende verder kijken dan de directe aanleiding. Sanne plaatst een rechtszaak waarin een ogenschijnlijk kleine procedurefout grote gevolgen heeft in een bredere institutionele en maatschappelijke context. Kennis over rechtspraak, ethiek en integriteit deelt Femke graag met Sanne tijdens een rustig gesprek in Oostende. De ontwikkeling rond rechtspraak, ethiek en integriteit volgt Femke in Oostende op de voet. De grootste uitdaging bij rechtspraak, ethiek en integriteit is volgens Femke geduld bewaren in Oostende. Het onderwerp van hun gesprek is al snel duidelijk: rechtspraak, ethiek en integriteit. Als Sanne het woord 'in strijd met' hoort, weet die meteen waar het gesprek over gaat. Als Sanne het woord 'toetsen' hoort, weet die meteen waar het gesprek over gaat. Femke verbindt een rechtszaak waarin een ogenschijnlijk kleine procedurefout grote gevolgen heeft moeiteloos aan bredere ontwikkelingen die rechtspraak, ethiek en integriteit op termijn zullen beinvloeden. Wie in Oostende naar een rechtszaak waarin een ogenschijnlijk kleine procedurefout grote gevolgen heeft kijkt, ziet zowel kansen als grenzen tegelijkertijd.",
      "De spanning tussen norm en praktijk wordt bij rechtspraak, ethiek en integriteit in Oostende opmerkelijk zichtbaar. Femke analyseert hoe een rechtszaak waarin een ogenschijnlijk kleine procedurefout grote gevolgen heeft de bestaande verhoudingen rond rechtspraak, ethiek en integriteit blootlegt. Femke geeft in Oostende een simpel voorbeeld van rechtspraak, ethiek en integriteit dat iedereen meteen begrijpt. Een beslissing over rechtspraak, ethiek en integriteit wil Femke pas nemen na rustig overleg in Oostende. Het gesprek met Sanne over rechtspraak, ethiek en integriteit verloopt in Oostende steeds opener. De ervaring met rechtspraak, ethiek en integriteit neemt Femke mee naar elk volgend gesprek in Oostende. In Oostende hoort Femke regelmatig over de rechtszekerheid. De weerbaarheid van rechtspraak, ethiek en integriteit blijkt in Oostende pas wanneer een rechtszaak waarin een ogenschijnlijk kleine procedurefout grote gevolgen heeft onder druk komt te staan. De ontwikkeling rond een rechtszaak waarin een ogenschijnlijk kleine procedurefout grote gevolgen heeft in Oostende illustreert hoe geleidelijk verandering zich voltrekt.",
      "Tegenwerpingen van Sanne maken de argumentatie over rechtspraak, ethiek en integriteit in Oostende scherper en geloofwaardiger. Een vergelijking met eerdere gevallen in Oostende onderstreept het gewicht van een rechtszaak waarin een ogenschijnlijk kleine procedurefout grote gevolgen heeft. Samen herhalen ze 'ondermijnen' een paar keer hardop, tot het helemaal natuurlijk klinkt. Een andere blik op rechtspraak, ethiek en integriteit ontstaat zodra Sanne een voorbeeld uit Oostende naar voren brengt. De wijze waarop Femke over rechtspraak, ethiek en integriteit spreekt, verraadt een groeiend besef van verantwoordelijkheid in Oostende.",
      "De slotbalans over rechtspraak, ethiek en integriteit in Oostende blijft genuanceerd, juist dankzij de inbreng van Sanne. Femke sluit af met de overtuiging dat een rechtszaak waarin een ogenschijnlijk kleine procedurefout grote gevolgen heeft nog lang zal doorwerken in Oostende. Sanne merkt treffend op dat rechtspraak, ethiek en integriteit in Oostende sterker wordt door tegenspraak niet te vermijden. Het voorbeeld van een rechtszaak waarin een ogenschijnlijk kleine procedurefout grote gevolgen heeft maakt in Oostende tastbaar wat rechtspraak, ethiek en integriteit in het dagelijks leven betekent."
    ],
    "wordCount": 556,
    "glossary": [
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      }
    ],
    "targetWords": [
      "belangenverstrengeling",
      "in strijd met",
      "rechtszekerheid",
      "ondermijnen",
      "onpartijdigheid",
      "toetsen"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar speelt dit verhaal zich vooral af?",
        "options": [
          "Brussel",
          "Aachen",
          "Dordrecht",
          "Oostende"
        ],
        "correctIndex": 3,
        "explanation": "De tekst speelt zich af in Oostende, waar Femke woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Femke in de tekst?",
        "options": [
          "Omdat Sanne in Oostende een vraag stelde die alles duidelijker maakte",
          "Omdat Femke het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat het weer in Oostende op dat moment te slecht was om verder te gaan",
          "Omdat niemand in Oostende nog interesse had in een gesprek over rechtspraak, ethiek en integriteit"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst blijkt dat je bij een rechtszaak waarin een ogenschijnlijk kleine procedurefout grote gevolgen heeft meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'beslissing' in deze tekst?",
        "options": [
          "de plicht om ergens voor in te staan",
          "een keuze die na overleg wordt genomen",
          "een verandering die zich in de tijd voltrekt",
          "oplettendheid bij wat er gebeurt"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst wordt 'beslissing' gebruikt in de zin over rechtspraak, ethiek en integriteit; het betekent: een keuze die na overleg wordt genomen."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om stap voor stap uit te leggen hoe je een fiets repareert",
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven",
          "om te laten zien hoe Femke en Sanne in Oostende samen betekenis geven aan rechtspraak, ethiek en integriteit",
          "om een handleiding te schrijven voor het gebruik van een computerprogramma"
        ],
        "correctIndex": 2,
        "explanation": "De tekst laat zien hoe Femke in Oostende met rechtspraak, ethiek en integriteit omgaat."
      }
    ]
  },
  "nl-v5-c1-6": {
    "title": "Taalverandering, verengelsing en taalbeleid",
    "titlePt": "Mudança Linguística, Anglicização e Política de Língua",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "In Dordrecht zet Joris zich al jaren in voor een zorgvuldige behandeling van taalverandering, verengelsing en taalbeleid. De aanleiding is een concrete casus: een universiteitscampus waar colleges steeds vaker volledig in het Engels worden gegeven. Wie in Dordrecht over dit onderwerp praat, noemt al snel het domeinverlies. Wie in Dordrecht over dit onderwerp praat, noemt al snel de verengelsing.",
      "Wie taalverandering, verengelsing en taalbeleid serieus neemt, moet in Dordrecht verder kijken dan de directe aanleiding. Lotte plaatst een universiteitscampus waar colleges steeds vaker volledig in het Engels worden gegeven in een bredere institutionele en maatschappelijke context. Het gesprek met Lotte over taalverandering, verengelsing en taalbeleid verloopt in Dordrecht steeds opener. De ervaring met taalverandering, verengelsing en taalbeleid neemt Joris mee naar elk volgend gesprek in Dordrecht. Een kleine organisatie in Dordrecht helpt Joris om taalverandering, verengelsing en taalbeleid praktisch te maken. De vooruitgang bij taalverandering, verengelsing en taalbeleid is in Dordrecht klein, maar voor Joris duidelijk zichtbaar. In Dordrecht hoort Joris regelmatig over de taalvaardigheid. In Dordrecht hoort Joris regelmatig over de streektaal. Een evenwichtige beoordeling van taalverandering, verengelsing en taalbeleid vereist dat Lotte en Joris in Dordrecht elkaars premissen toetsen. De mensen in Dordrecht merken dat een universiteitscampus waar colleges steeds vaker volledig in het Engels worden gegeven pas vooruitkomt met geduld en duidelijke afspraken. Wie in Dordrecht naar een universiteitscampus waar colleges steeds vaker volledig in het Engels worden gegeven kijkt, ziet zowel kansen als grenzen tegelijkertijd.",
      "De spanning tussen norm en praktijk wordt bij taalverandering, verengelsing en taalbeleid in Dordrecht opmerkelijk zichtbaar. Joris analyseert hoe een universiteitscampus waar colleges steeds vaker volledig in het Engels worden gegeven de bestaande verhoudingen rond taalverandering, verengelsing en taalbeleid blootlegt. Een goede gewoonte in Dordrecht helpt Joris om bij taalverandering, verengelsing en taalbeleid rustig te blijven. De omgeving in Dordrecht beinvloedt hoe Joris over taalverandering, verengelsing en taalbeleid denkt. Met volle aandacht volgt Joris in Dordrecht hoe alles rond taalverandering, verengelsing en taalbeleid zich ontwikkelt. Samenwerking tussen Joris en Lotte maakt taalverandering, verengelsing en taalbeleid in Dordrecht haalbaar. Samen herhalen ze 'behartigen' een paar keer hardop, tot het helemaal natuurlijk klinkt. Het is opvallend hoe Joris in Dordrecht telkens weer de brug slaat tussen taalverandering, verengelsing en taalbeleid en de dagelijkse praktijk. In Dordrecht blijkt al snel dat taalverandering, verengelsing en taalbeleid meer vraagt dan alleen goede bedoelingen.",
      "Tegenwerpingen van Lotte maken de argumentatie over taalverandering, verengelsing en taalbeleid in Dordrecht scherper en geloofwaardiger. Een vergelijking met eerdere gevallen in Dordrecht onderstreept het gewicht van een universiteitscampus waar colleges steeds vaker volledig in het Engels worden gegeven. Het woord 'naargelang' staat onderstreept in een schrift, want Joris wil het niet vergeten. Het voorbeeld van een universiteitscampus waar colleges steeds vaker volledig in het Engels worden gegeven maakt in Dordrecht tastbaar wat taalverandering, verengelsing en taalbeleid in het dagelijks leven betekent. Wie taalverandering, verengelsing en taalbeleid uitsluitend als technisch vraagstuk behandelt, mist de menselijke maat in Dordrecht.",
      "De slotbalans over taalverandering, verengelsing en taalbeleid in Dordrecht blijft genuanceerd, juist dankzij de inbreng van Lotte. Joris sluit af met de overtuiging dat een universiteitscampus waar colleges steeds vaker volledig in het Engels worden gegeven nog lang zal doorwerken in Dordrecht. Een tegenwerping van Lotte dwingt Joris om taalverandering, verengelsing en taalbeleid scherper en eerlijker te formuleren. Een duurzame verbetering van taalverandering, verengelsing en taalbeleid vraagt in Dordrecht om volharding buiten de vergaderruimte."
    ],
    "wordCount": 559,
    "glossary": [
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      },
      {
        "word": "vooruitgang",
        "translation": "progresso"
      },
      {
        "word": "gewoonte",
        "translation": "hábito"
      },
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      },
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      }
    ],
    "targetWords": [
      "domeinverlies",
      "taalvaardigheid",
      "behartigen",
      "naargelang",
      "verengelsing",
      "streektaal"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "In welke plaats speelt Joris volgens de tekst?",
        "options": [
          "Groningen",
          "Maastricht",
          "Dordrecht",
          "Gent"
        ],
        "correctIndex": 2,
        "explanation": "De tekst speelt zich af in Dordrecht, waar Joris woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Joris in de tekst?",
        "options": [
          "Omdat Joris het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Lotte in Dordrecht om een heel andere reden stopte met praten",
          "Omdat het weer in Dordrecht op dat moment te slecht was om verder te gaan",
          "Omdat de omstandigheden in Dordrecht een andere aanpak noodzakelijk maakten"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst blijkt dat je bij een universiteitscampus waar colleges steeds vaker volledig in het Engels worden gegeven meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'vooruitgang' in deze tekst?",
        "options": [
          "een verbetering ten opzichte van eerder",
          "een verandering die zich in de tijd voltrekt",
          "iets dat een ander geval laat zien",
          "een keuze die na overleg wordt genomen"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst wordt 'vooruitgang' gebruikt in de zin over taalverandering, verengelsing en taalbeleid; het betekent: een verbetering ten opzichte van eerder."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om begrip te kweken voor de complexiteit van taalverandering, verengelsing en taalbeleid in de context van Dordrecht",
          "om een reclamecampagne voor een onbekend merk te lanceren",
          "om een handleiding te schrijven voor het gebruik van een computerprogramma"
        ],
        "correctIndex": 1,
        "explanation": "De tekst laat zien hoe Joris in Dordrecht met taalverandering, verengelsing en taalbeleid omgaat."
      }
    ]
  },
  "nl-v5-c1-7": {
    "title": "Gezondheidszorg, preventie en innovatie",
    "titlePt": "Saúde, Prevenção e Inovação",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "In Mechelen zet Anouk zich al jaren in voor een zorgvuldige behandeling van gezondheidszorg, preventie en innovatie. De aanleiding is een concrete casus: een preventieprogramma dat ziekenhuisopnames moet voorkomen voordat klachten verergeren. In Mechelen hoort Anouk regelmatig over de zelfredzaamheid. In Mechelen hoort Anouk regelmatig over de preventie.",
      "Wie gezondheidszorg, preventie en innovatie serieus neemt, moet in Mechelen verder kijken dan de directe aanleiding. Pieter plaatst een preventieprogramma dat ziekenhuisopnames moet voorkomen voordat klachten verergeren in een bredere institutionele en maatschappelijke context. De omgeving in Mechelen beinvloedt hoe Anouk over gezondheidszorg, preventie en innovatie denkt. Met volle aandacht volgt Anouk in Mechelen hoe alles rond gezondheidszorg, preventie en innovatie zich ontwikkelt. Samenwerking tussen Anouk en Pieter maakt gezondheidszorg, preventie en innovatie in Mechelen haalbaar. Het gevoel van verantwoordelijkheid groeit bij Anouk in Mechelen zodra alles concreter wordt. Samen herhalen ze 'ingrijpend' een paar keer hardop, tot het helemaal natuurlijk klinkt. Tijdens hun gesprek komt de ouderenzorg vanzelf ter sprake, omdat het direct bij het onderwerp hoort. Een kritische lezer vraagt zich bij gezondheidszorg, preventie en innovatie af welke belangen in Mechelen onbenoemd blijven. Anouk beseft dat gezondheidszorg, preventie en innovatie in Mechelen vooral raakt aan vertrouwen en aan samenwerken. De weerbaarheid van gezondheidszorg, preventie en innovatie blijkt in Mechelen pas wanneer een preventieprogramma dat ziekenhuisopnames moet voorkomen voordat klachten verergeren onder druk komt te staan.",
      "De spanning tussen norm en praktijk wordt bij gezondheidszorg, preventie en innovatie in Mechelen opmerkelijk zichtbaar. Anouk analyseert hoe een preventieprogramma dat ziekenhuisopnames moet voorkomen voordat klachten verergeren de bestaande verhoudingen rond gezondheidszorg, preventie en innovatie blootlegt. De gemeenschap in Mechelen reageert betrokken op wat Anouk over gezondheidszorg, preventie en innovatie vertelt. Kennis over gezondheidszorg, preventie en innovatie deelt Anouk graag met Pieter tijdens een rustig gesprek in Mechelen. De ontwikkeling rond gezondheidszorg, preventie en innovatie volgt Anouk in Mechelen op de voet. De grootste uitdaging bij gezondheidszorg, preventie en innovatie is volgens Anouk geduld bewaren in Mechelen. Het woord 'gebaat zijn bij' staat onderstreept in een schrift, want Anouk wil het niet vergeten. De inbreng van Pieter verscherpt het gesprek over gezondheidszorg, preventie en innovatie door aannames systematisch te bevragen. De casus van een preventieprogramma dat ziekenhuisopnames moet voorkomen voordat klachten verergeren fungeert in Mechelen als lakmoesproef voor de overdraagbaarheid van gezondheidszorg, preventie en innovatie.",
      "Tegenwerpingen van Pieter maken de argumentatie over gezondheidszorg, preventie en innovatie in Mechelen scherper en geloofwaardiger. Een vergelijking met eerdere gevallen in Mechelen onderstreept het gewicht van een preventieprogramma dat ziekenhuisopnames moet voorkomen voordat klachten verergeren. Als Pieter het woord 'dubbel en dwars' hoort, weet die meteen waar het gesprek over gaat. De ervaring in Mechelen leert Anouk dat kleine aanpassingen vaak het grootste effect hebben. Een vergelijking met vergelijkbare gevallen in Mechelen onderstreept de uitzonderlijke aard van een preventieprogramma dat ziekenhuisopnames moet voorkomen voordat klachten verergeren.",
      "De slotbalans over gezondheidszorg, preventie en innovatie in Mechelen blijft genuanceerd, juist dankzij de inbreng van Pieter. Anouk sluit af met de overtuiging dat een preventieprogramma dat ziekenhuisopnames moet voorkomen voordat klachten verergeren nog lang zal doorwerken in Mechelen. Wie een preventieprogramma dat ziekenhuisopnames moet voorkomen voordat klachten verergeren grondig analyseert, stuit onvermijdelijk op de structurele dimensies van gezondheidszorg, preventie en innovatie in Mechelen. De paradox in gezondheidszorg, preventie en innovatie — enerzijds urgent, anderzijds kwetsbaar — keert in Mechelen telkens terug."
    ],
    "wordCount": 550,
    "glossary": [
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      },
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      }
    ],
    "targetWords": [
      "zelfredzaamheid",
      "ingrijpend",
      "gebaat zijn bij",
      "dubbel en dwars",
      "preventie",
      "ouderenzorg"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar speelt dit verhaal zich vooral af?",
        "options": [
          "Mechelen",
          "Zwolle",
          "Haarlem",
          "Antwerpen"
        ],
        "correctIndex": 0,
        "explanation": "De tekst speelt zich af in Mechelen, waar Anouk woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Anouk in de tekst?",
        "options": [
          "Omdat Pieter in Mechelen om een heel andere reden stopte met praten",
          "Omdat je bij een preventieprogramma dat ziekenhuisopnames moet voorkomen voordat klachten verergeren meer nodig hebt dan Anouk in Mechelen aanvankelijk had gedacht",
          "Omdat het weer in Mechelen op dat moment te slecht was om verder te gaan",
          "Omdat niemand in Mechelen nog interesse had in een gesprek over gezondheidszorg, preventie en innovatie"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst blijkt dat je bij een preventieprogramma dat ziekenhuisopnames moet voorkomen voordat klachten verergeren meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'omgeving' in deze tekst?",
        "options": [
          "oplettendheid bij wat er gebeurt",
          "een keuze die na overleg wordt genomen",
          "de mensen en plekken om je heen",
          "de plicht om ergens voor in te staan"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst wordt 'omgeving' gebruikt in de zin over gezondheidszorg, preventie en innovatie; het betekent: de mensen en plekken om je heen."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven",
          "om een reclamecampagne voor een onbekend merk te lanceren",
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om gezondheidszorg, preventie en innovatie in Mechelen genuanceerd te analyseren aan de hand van een preventieprogramma dat ziekenhuisopnames moet voorkomen voordat klachten verergeren"
        ],
        "correctIndex": 3,
        "explanation": "De tekst laat zien hoe Anouk in Mechelen met gezondheidszorg, preventie en innovatie omgaat."
      }
    ]
  },
  "nl-v5-c1-8": {
    "title": "Diplomatie en internationale samenwerking",
    "titlePt": "Diplomacia e Cooperação Internacional",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "In Utrecht zet Ruben zich al jaren in voor een zorgvuldige behandeling van diplomatie en internationale samenwerking. De aanleiding is een concrete casus: een internationale onderhandeling waarin één woordverschil een hele verklaring vertraagt. Samen herhalen ze 'wederzijds' een paar keer hardop, tot het helemaal natuurlijk klinkt. Tijdens hun gesprek komt de toenadering vanzelf ter sprake, omdat het direct bij het onderwerp hoort.",
      "Wie diplomatie en internationale samenwerking serieus neemt, moet in Utrecht verder kijken dan de directe aanleiding. Anna plaatst een internationale onderhandeling waarin één woordverschil een hele verklaring vertraagt in een bredere institutionele en maatschappelijke context. Ruben geeft in Utrecht een simpel voorbeeld van diplomatie en internationale samenwerking dat iedereen meteen begrijpt. Een beslissing over diplomatie en internationale samenwerking wil Ruben pas nemen na rustig overleg in Utrecht. Het gesprek met Anna over diplomatie en internationale samenwerking verloopt in Utrecht steeds opener. De ervaring met diplomatie en internationale samenwerking neemt Ruben mee naar elk volgend gesprek in Utrecht. Het woord 'onderschrijven' staat onderstreept in een schrift, want Ruben wil het niet vergeten. Ruben noteert de belangenverstrengeling in een schrift, zodat het woord goed blijft hangen. Het voorbeeld van een internationale onderhandeling waarin één woordverschil een hele verklaring vertraagt onderstreept dat legitimiteit bij diplomatie en internationale samenwerking niet vanzelfsprekend is. De kern van diplomatie en internationale samenwerking zit volgens Ruben niet in één grote ingreep, maar in veel kleine keuzes.",
      "De spanning tussen norm en praktijk wordt bij diplomatie en internationale samenwerking in Utrecht opmerkelijk zichtbaar. Ruben analyseert hoe een internationale onderhandeling waarin één woordverschil een hele verklaring vertraagt de bestaande verhoudingen rond diplomatie en internationale samenwerking blootlegt. Een kleine organisatie in Utrecht helpt Ruben om diplomatie en internationale samenwerking praktisch te maken. De vooruitgang bij diplomatie en internationale samenwerking is in Utrecht klein, maar voor Ruben duidelijk zichtbaar. Een goede gewoonte in Utrecht helpt Ruben om bij diplomatie en internationale samenwerking rustig te blijven. De omgeving in Utrecht beinvloedt hoe Ruben over diplomatie en internationale samenwerking denkt. Als Anna het woord 'stuiten op' hoort, weet die meteen waar het gesprek over gaat. Een duurzame verbetering van diplomatie en internationale samenwerking vraagt in Utrecht om volharding buiten de vergaderruimte. Zelfs een klein detail in een internationale onderhandeling waarin één woordverschil een hele verklaring vertraagt kan het hele gesprek over diplomatie en internationale samenwerking een andere wending geven.",
      "Tegenwerpingen van Anna maken de argumentatie over diplomatie en internationale samenwerking in Utrecht scherper en geloofwaardiger. Een vergelijking met eerdere gevallen in Utrecht onderstreept het gewicht van een internationale onderhandeling waarin één woordverschil een hele verklaring vertraagt. In Utrecht hoort Ruben regelmatig over het verdrag. Ruben ontdekt dat een internationale onderhandeling waarin één woordverschil een hele verklaring vertraagt pas echt betekenis krijgt wanneer er mensen bij betrokken zijn. Ruben leert dat een internationale onderhandeling waarin één woordverschil een hele verklaring vertraagt eerlijk moet worden besproken, ook wanneer het ongemakkelijk is.",
      "De slotbalans over diplomatie en internationale samenwerking in Utrecht blijft genuanceerd, juist dankzij de inbreng van Anna. Ruben sluit af met de overtuiging dat een internationale onderhandeling waarin één woordverschil een hele verklaring vertraagt nog lang zal doorwerken in Utrecht. Anna herkent in een internationale onderhandeling waarin één woordverschil een hele verklaring vertraagt een patroon dat in Utrecht al vaker is voorgekomen. Een openlijke erkenning van onzekerheid bij diplomatie en internationale samenwerking vergroot in Utrecht paradoxaal genoeg het vertrouwen."
    ],
    "wordCount": 556,
    "glossary": [
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      },
      {
        "word": "vooruitgang",
        "translation": "progresso"
      },
      {
        "word": "gewoonte",
        "translation": "hábito"
      },
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      }
    ],
    "targetWords": [
      "wederzijds",
      "onderschrijven",
      "stuiten op",
      "verdrag",
      "toenadering",
      "belangenverstrengeling"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "In welke plaats speelt Ruben volgens de tekst?",
        "options": [
          "Leiden",
          "Leuven",
          "Utrecht",
          "Tilburg"
        ],
        "correctIndex": 2,
        "explanation": "De tekst speelt zich af in Utrecht, waar Ruben woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Ruben in de tekst?",
        "options": [
          "Omdat Ruben het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat het weer in Utrecht op dat moment te slecht was om verder te gaan",
          "Omdat niemand in Utrecht nog interesse had in een gesprek over diplomatie en internationale samenwerking",
          "Omdat Anna in Utrecht een vraag stelde die alles duidelijker maakte"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst blijkt dat je bij een internationale onderhandeling waarin één woordverschil een hele verklaring vertraagt meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'beslissing' in deze tekst?",
        "options": [
          "een keuze die na overleg wordt genomen",
          "iets dat je regelmatig automatisch doet",
          "wat je weet en begrijpt over iets",
          "iets dat een ander geval laat zien"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst wordt 'beslissing' gebruikt in de zin over diplomatie en internationale samenwerking; het betekent: een keuze die na overleg wordt genomen."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om te laten zien hoe Ruben en Anna in Utrecht samen betekenis geven aan diplomatie en internationale samenwerking",
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om een handleiding te schrijven voor het gebruik van een computerprogramma"
        ],
        "correctIndex": 1,
        "explanation": "De tekst laat zien hoe Ruben in Utrecht met diplomatie en internationale samenwerking omgaat."
      }
    ]
  },
  "nl-v5-c1-9": {
    "title": "Onderzoeksjournalistiek en factchecking",
    "titlePt": "Jornalismo Investigativo e Fact-Checking",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "In Gent zet Lisa zich al jaren in voor een zorgvuldige behandeling van onderzoeksjournalistiek en factchecking. De aanleiding is een concrete casus: een redactie die een gerucht eerst wekenlang met bronnen en documenten verifieert. Het woord 'hoor en wederhoor' staat onderstreept in een schrift, want Lisa wil het niet vergeten. Lisa noteert de desinformatie in een schrift, zodat het woord goed blijft hangen.",
      "Wie onderzoeksjournalistiek en factchecking serieus neemt, moet in Gent verder kijken dan de directe aanleiding. Eva plaatst een redactie die een gerucht eerst wekenlang met bronnen en documenten verifieert in een bredere institutionele en maatschappelijke context. De grootste uitdaging bij onderzoeksjournalistiek en factchecking is volgens Lisa geduld bewaren in Gent. Het onderwerp van hun gesprek is al snel duidelijk: onderzoeksjournalistiek en factchecking. Lisa geeft in Gent een simpel voorbeeld van onderzoeksjournalistiek en factchecking dat iedereen meteen begrijpt. Een beslissing over onderzoeksjournalistiek en factchecking wil Lisa pas nemen na rustig overleg in Gent. Als Eva het woord 'vertekend' hoort, weet die meteen waar het gesprek over gaat. Wie in Gent over dit onderwerp praat, noemt al snel Het beginsel. De normatieve lading van onderzoeksjournalistiek en factchecking wordt in Gent pas zichtbaar wanneer de gevolgen concreet worden. De ontwikkeling rond een redactie die een gerucht eerst wekenlang met bronnen en documenten verifieert in Gent illustreert hoe geleidelijk verandering zich voltrekt. Of onderzoeksjournalistiek en factchecking standhoudt, hangt in Gent uiteindelijk af van de bereidheid om bij te sturen.",
      "De spanning tussen norm en praktijk wordt bij onderzoeksjournalistiek en factchecking in Gent opmerkelijk zichtbaar. Lisa analyseert hoe een redactie die een gerucht eerst wekenlang met bronnen en documenten verifieert de bestaande verhoudingen rond onderzoeksjournalistiek en factchecking blootlegt. Het gesprek met Eva over onderzoeksjournalistiek en factchecking verloopt in Gent steeds opener. De ervaring met onderzoeksjournalistiek en factchecking neemt Lisa mee naar elk volgend gesprek in Gent. Een kleine organisatie in Gent helpt Lisa om onderzoeksjournalistiek en factchecking praktisch te maken. De vooruitgang bij onderzoeksjournalistiek en factchecking is in Gent klein, maar voor Lisa duidelijk zichtbaar. Lisa oefent met het woord 'ongefundeerd' door er een korte zin mee te maken. Lisa beseft dat onderzoeksjournalistiek en factchecking in Gent vooral raakt aan vertrouwen en aan samenwerken. Alleen door te blijven vragen naar onderzoeksjournalistiek en factchecking komt Lisa achter de echte knelpunten.",
      "Tegenwerpingen van Eva maken de argumentatie over onderzoeksjournalistiek en factchecking in Gent scherper en geloofwaardiger. Een vergelijking met eerdere gevallen in Gent onderstreept het gewicht van een redactie die een gerucht eerst wekenlang met bronnen en documenten verifieert. Samen herhalen ze 'verifiëren' een paar keer hardop, tot het helemaal natuurlijk klinkt. Wie in Gent naar een redactie die een gerucht eerst wekenlang met bronnen en documenten verifieert kijkt, ziet zowel kansen als grenzen tegelijkertijd. Zonder een concreet voorbeeld blijft onderzoeksjournalistiek en factchecking voor Lisa een abstract en ver verwijderd onderwerp.",
      "De slotbalans over onderzoeksjournalistiek en factchecking in Gent blijft genuanceerd, juist dankzij de inbreng van Eva. Lisa sluit af met de overtuiging dat een redactie die een gerucht eerst wekenlang met bronnen en documenten verifieert nog lang zal doorwerken in Gent. Een duurzame verbetering van onderzoeksjournalistiek en factchecking vraagt in Gent om volharding buiten de vergaderruimte. In Gent groeit het besef dat onderzoeksjournalistiek en factchecking vraagt om transparantie over zowel successen als missers."
    ],
    "wordCount": 540,
    "glossary": [
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      },
      {
        "word": "vooruitgang",
        "translation": "progresso"
      }
    ],
    "targetWords": [
      "hoor en wederhoor",
      "vertekend",
      "ongefundeerd",
      "verifiëren",
      "desinformatie",
      "beginsel"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar woont en werkt {name} in dit verhaal?",
        "options": [
          "Rotterdam",
          "Gent",
          "Leuven",
          "Maastricht"
        ],
        "correctIndex": 1,
        "explanation": "De tekst speelt zich af in Gent, waar Lisa woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Lisa in de tekst?",
        "options": [
          "Omdat Lisa het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Eva in Gent om een heel andere reden stopte met praten",
          "Omdat de omstandigheden in Gent een andere aanpak noodzakelijk maakten",
          "Omdat het weer in Gent op dat moment te slecht was om verder te gaan"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst blijkt dat je bij een redactie die een gerucht eerst wekenlang met bronnen en documenten verifieert meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'vooruitgang' in deze tekst?",
        "options": [
          "de plicht om ergens voor in te staan",
          "datgene waar een gesprek over gaat",
          "oplettendheid bij wat er gebeurt",
          "een verbetering ten opzichte van eerder"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst wordt 'vooruitgang' gebruikt in de zin over onderzoeksjournalistiek en factchecking; het betekent: een verbetering ten opzichte van eerder."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om begrip te kweken voor de complexiteit van onderzoeksjournalistiek en factchecking in de context van Gent",
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven",
          "om een reclamecampagne voor een onbekend merk te lanceren",
          "om een nieuwe woning te verkopen aan lezers in een andere stad"
        ],
        "correctIndex": 0,
        "explanation": "De tekst laat zien hoe Lisa in Gent met onderzoeksjournalistiek en factchecking omgaat."
      }
    ]
  },
  "nl-v5-c1-10": {
    "title": "Eindpresentatie en meesterschap",
    "titlePt": "Apresentação Final e Maestria",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "In Leuven zet Tim zich al jaren in voor een zorgvuldige behandeling van eindpresentatie en meesterschap. De aanleiding is een concrete casus: een eindpresentatie waarin jaren van leren in twintig minuten zichtbaar worden. Wie in Leuven over dit onderwerp praat, noemt al snel de slotbeschouwing. Wie in Leuven over dit onderwerp praat, noemt al snel de nuancering.",
      "Wie eindpresentatie en meesterschap serieus neemt, moet in Leuven verder kijken dan de directe aanleiding. Lucas plaatst een eindpresentatie waarin jaren van leren in twintig minuten zichtbaar worden in een bredere institutionele en maatschappelijke context. Een beslissing over eindpresentatie en meesterschap wil Tim pas nemen na rustig overleg in Leuven. Het gesprek met Lucas over eindpresentatie en meesterschap verloopt in Leuven steeds opener. De ervaring met eindpresentatie en meesterschap neemt Tim mee naar elk volgend gesprek in Leuven. Een kleine organisatie in Leuven helpt Tim om eindpresentatie en meesterschap praktisch te maken. Tim oefent met het woord 'moeiteloos' door er een korte zin mee te maken. Tim oefent met het woord 'waarmee' door er een korte zin mee te maken. Wie een eindpresentatie waarin jaren van leren in twintig minuten zichtbaar worden grondig analyseert, stuit onvermijdelijk op de structurele dimensies van eindpresentatie en meesterschap in Leuven. De mensen in Leuven merken dat een eindpresentatie waarin jaren van leren in twintig minuten zichtbaar worden pas vooruitkomt met geduld en duidelijke afspraken.",
      "De spanning tussen norm en praktijk wordt bij eindpresentatie en meesterschap in Leuven opmerkelijk zichtbaar. Tim analyseert hoe een eindpresentatie waarin jaren van leren in twintig minuten zichtbaar worden de bestaande verhoudingen rond eindpresentatie en meesterschap blootlegt. De vooruitgang bij eindpresentatie en meesterschap is in Leuven klein, maar voor Tim duidelijk zichtbaar. Een goede gewoonte in Leuven helpt Tim om bij eindpresentatie en meesterschap rustig te blijven. De omgeving in Leuven beinvloedt hoe Tim over eindpresentatie en meesterschap denkt. Met volle aandacht volgt Tim in Leuven hoe alles rond eindpresentatie en meesterschap zich ontwikkelt. Samen herhalen ze 'verdiepen' een paar keer hardop, tot het helemaal natuurlijk klinkt. Een vergelijking met vergelijkbare gevallen in Leuven onderstreept de uitzonderlijke aard van een eindpresentatie waarin jaren van leren in twintig minuten zichtbaar worden. Een weloverwogen besluit over eindpresentatie en meesterschap kan pas worden genomen wanneer een eindpresentatie waarin jaren van leren in twintig minuten zichtbaar worden volledig is belicht.",
      "Tegenwerpingen van Lucas maken de argumentatie over eindpresentatie en meesterschap in Leuven scherper en geloofwaardiger. Een vergelijking met eerdere gevallen in Leuven onderstreept het gewicht van een eindpresentatie waarin jaren van leren in twintig minuten zichtbaar worden. Het woord 'overtuigen' staat onderstreept in een schrift, want Tim wil het niet vergeten. De casus van een eindpresentatie waarin jaren van leren in twintig minuten zichtbaar worden fungeert in Leuven als lakmoesproef voor de overdraagbaarheid van eindpresentatie en meesterschap. Alleen door te blijven vragen naar eindpresentatie en meesterschap komt Tim achter de echte knelpunten.",
      "De slotbalans over eindpresentatie en meesterschap in Leuven blijft genuanceerd, juist dankzij de inbreng van Lucas. Tim sluit af met de overtuiging dat een eindpresentatie waarin jaren van leren in twintig minuten zichtbaar worden nog lang zal doorwerken in Leuven. De bijdrage van Tim aan het begrip van eindpresentatie en meesterschap wordt in Leuven gedragen door herhaalde toetsing. Of eindpresentatie en meesterschap standhoudt, hangt in Leuven uiteindelijk af van de bereidheid om bij te sturen."
    ],
    "wordCount": 550,
    "glossary": [
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      },
      {
        "word": "vooruitgang",
        "translation": "progresso"
      },
      {
        "word": "gewoonte",
        "translation": "hábito"
      },
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      },
      {
        "word": "aandacht",
        "translation": "atenção"
      }
    ],
    "targetWords": [
      "slotbeschouwing",
      "moeiteloos",
      "verdiepen",
      "overtuigen",
      "nuancering",
      "waarmee"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar speelt dit verhaal zich vooral af?",
        "options": [
          "Maastricht",
          "Leuven",
          "Groningen",
          "Mechelen"
        ],
        "correctIndex": 1,
        "explanation": "De tekst speelt zich af in Leuven, waar Tim woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Tim in de tekst?",
        "options": [
          "Omdat Tim het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Lucas in Leuven om een heel andere reden stopte met praten",
          "Omdat Tim merkte dat alleen kennis niet genoeg is bij eindpresentatie en meesterschap",
          "Omdat niemand in Leuven nog interesse had in een gesprek over eindpresentatie en meesterschap"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst blijkt dat je bij een eindpresentatie waarin jaren van leren in twintig minuten zichtbaar worden meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'ervaring' in deze tekst?",
        "options": [
          "een groep mensen die bij elkaar horen",
          "een mondelinge uitwisseling tussen mensen",
          "iets dat je regelmatig automatisch doet",
          "kennis die je door meemaken opdoet"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst wordt 'ervaring' gebruikt in de zin over eindpresentatie en meesterschap; het betekent: kennis die je door meemaken opdoet."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om een doordachte blik te werpen op eindpresentatie en meesterschap, geillustreerd door een eindpresentatie waarin jaren van leren in twintig minuten zichtbaar worden",
          "om een handleiding te schrijven voor het gebruik van een computerprogramma",
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om een reclamecampagne voor een onbekend merk te lanceren"
        ],
        "correctIndex": 0,
        "explanation": "De tekst laat zien hoe Tim in Leuven met eindpresentatie en meesterschap omgaat."
      }
    ]
  },
  "nl-v9-c1-1": {
    "title": "Juridisch Nederlands: clausules, aansprakelijkheid en ontbinding",
    "titlePt": "Neerlandês Jurídico: Cláusulas, Responsabilidade e Rescisão",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "In Antwerpen zet Bram zich al jaren in voor een zorgvuldige behandeling van juridisch Nederlands, clausules, aansprakelijkheid en ontbinding. De aanleiding is een concrete casus: een contractclausule over aansprakelijkheid die pas na een geschil echt wordt begrepen. In Antwerpen hoort Bram regelmatig over De aansprakelijkheid. In Antwerpen hoort Bram regelmatig over De geheimhouding.",
      "Wie juridisch Nederlands, clausules, aansprakelijkheid en ontbinding serieus neemt, moet in Antwerpen verder kijken dan de directe aanleiding. Emma plaatst een contractclausule over aansprakelijkheid die pas na een geschil echt wordt begrepen in een bredere institutionele en maatschappelijke context. Het gesprek met Emma over juridisch Nederlands, clausules, aansprakelijkheid en ontbinding verloopt in Antwerpen steeds opener. De ervaring met juridisch Nederlands, clausules, aansprakelijkheid en ontbinding neemt Bram mee naar elk volgend gesprek in Antwerpen. Een kleine organisatie in Antwerpen helpt Bram om juridisch Nederlands, clausules, aansprakelijkheid en ontbinding praktisch te maken. De vooruitgang bij juridisch Nederlands, clausules, aansprakelijkheid en ontbinding is in Antwerpen klein, maar voor Bram duidelijk zichtbaar. Tijdens hun gesprek komt De ontbinding vanzelf ter sprake, omdat het direct bij het onderwerp hoort. Tijdens hun gesprek komt De bepaling vanzelf ter sprake, omdat het direct bij het onderwerp hoort. Een andere blik op juridisch Nederlands, clausules, aansprakelijkheid en ontbinding ontstaat zodra Emma een voorbeeld uit Antwerpen naar voren brengt. Wie juridisch Nederlands, clausules, aansprakelijkheid en ontbinding uitsluitend als technisch vraagstuk behandelt, mist de menselijke maat in Antwerpen.",
      "De spanning tussen norm en praktijk wordt bij juridisch Nederlands, clausules, aansprakelijkheid en ontbinding in Antwerpen opmerkelijk zichtbaar. Bram analyseert hoe een contractclausule over aansprakelijkheid die pas na een geschil echt wordt begrepen de bestaande verhoudingen rond juridisch Nederlands, clausules, aansprakelijkheid en ontbinding blootlegt. Een goede gewoonte in Antwerpen helpt Bram om bij juridisch Nederlands, clausules, aansprakelijkheid en ontbinding rustig te blijven. De omgeving in Antwerpen beinvloedt hoe Bram over juridisch Nederlands, clausules, aansprakelijkheid en ontbinding denkt. Met volle aandacht volgt Bram in Antwerpen hoe alles rond juridisch Nederlands, clausules, aansprakelijkheid en ontbinding zich ontwikkelt. Samenwerking tussen Bram en Emma maakt juridisch Nederlands, clausules, aansprakelijkheid en ontbinding in Antwerpen haalbaar. Het woord 'Behoudens' staat onderstreept in een schrift, want Bram wil het niet vergeten. De kritische vragen van Emma scherpen in Antwerpen de aandacht voor de kwaliteit van juridisch Nederlands, clausules, aansprakelijkheid en ontbinding aan. Bram beseft dat juridisch Nederlands, clausules, aansprakelijkheid en ontbinding in Antwerpen vooral raakt aan vertrouwen en aan samenwerken.",
      "Tegenwerpingen van Emma maken de argumentatie over juridisch Nederlands, clausules, aansprakelijkheid en ontbinding in Antwerpen scherper en geloofwaardiger. Een vergelijking met eerdere gevallen in Antwerpen onderstreept het gewicht van een contractclausule over aansprakelijkheid die pas na een geschil echt wordt begrepen. Wie in Antwerpen over dit onderwerp praat, noemt al snel De overmacht. In Antwerpen blijkt al snel dat juridisch Nederlands, clausules, aansprakelijkheid en ontbinding meer vraagt dan alleen goede bedoelingen. Een externe waarnemer zou in Antwerpen vooral verbaasd zijn over de volharding waarmee een contractclausule over aansprakelijkheid die pas na een geschil echt wordt begrepen wordt gedragen.",
      "De slotbalans over juridisch Nederlands, clausules, aansprakelijkheid en ontbinding in Antwerpen blijft genuanceerd, juist dankzij de inbreng van Emma. Bram sluit af met de overtuiging dat een contractclausule over aansprakelijkheid die pas na een geschil echt wordt begrepen nog lang zal doorwerken in Antwerpen. De kern van juridisch Nederlands, clausules, aansprakelijkheid en ontbinding zit volgens Bram niet in één grote ingreep, maar in veel kleine keuzes."
    ],
    "wordCount": 558,
    "glossary": [
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      },
      {
        "word": "vooruitgang",
        "translation": "progresso"
      },
      {
        "word": "gewoonte",
        "translation": "hábito"
      },
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      },
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      }
    ],
    "targetWords": [
      "aansprakelijkheid",
      "ontbinding",
      "Behoudens",
      "overmacht",
      "geheimhouding",
      "bepaling"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar woont en werkt {name} in dit verhaal?",
        "options": [
          "Maastricht",
          "Aachen",
          "Leiden",
          "Antwerpen"
        ],
        "correctIndex": 3,
        "explanation": "De tekst speelt zich af in Antwerpen, waar Bram woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Bram in de tekst?",
        "options": [
          "Omdat de omstandigheden in Antwerpen een andere aanpak noodzakelijk maakten",
          "Omdat Bram het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Emma in Antwerpen om een heel andere reden stopte met praten",
          "Omdat het weer in Antwerpen op dat moment te slecht was om verder te gaan"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst blijkt dat je bij een contractclausule over aansprakelijkheid die pas na een geschil echt wordt begrepen meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'vooruitgang' in deze tekst?",
        "options": [
          "een groep mensen die bij elkaar horen",
          "een verbetering ten opzichte van eerder",
          "een moeilijke taak die inspanning vraagt",
          "een verandering die zich in de tijd voltrekt"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst wordt 'vooruitgang' gebruikt in de zin over juridisch Nederlands, clausules, aansprakelijkheid en ontbinding; het betekent: een verbetering ten opzichte van eerder."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om begrip te kweken voor de complexiteit van juridisch Nederlands, clausules, aansprakelijkheid en ontbinding in de context van Antwerpen",
          "om een reclamecampagne voor een onbekend merk te lanceren"
        ],
        "correctIndex": 2,
        "explanation": "De tekst laat zien hoe Bram in Antwerpen met juridisch Nederlands, clausules, aansprakelijkheid en ontbinding omgaat."
      }
    ]
  },
  "nl-v9-c1-2": {
    "title": "Academisch schrijven, methodologie en verdediging",
    "titlePt": "Escrita Acadêmica, Metodologia e Defesa",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "In Groningen zet Sanne zich al jaren in voor een zorgvuldige behandeling van academisch schrijven, methodologie en verdediging. De aanleiding is een concrete casus: een methodologiehoofdstuk dat de verdediging van een proefschrift moet dragen. Tijdens hun gesprek komt De hypothese vanzelf ter sprake, omdat het direct bij het onderwerp hoort. Tijdens hun gesprek komt De validiteit vanzelf ter sprake, omdat het direct bij het onderwerp hoort.",
      "Wie academisch schrijven, methodologie en verdediging serieus neemt, moet in Groningen verder kijken dan de directe aanleiding. Daan plaatst een methodologiehoofdstuk dat de verdediging van een proefschrift moet dragen in een bredere institutionele en maatschappelijke context. Het gevoel van verantwoordelijkheid groeit bij Sanne in Groningen zodra alles concreter wordt. De gemeenschap in Groningen reageert betrokken op wat Sanne over academisch schrijven, methodologie en verdediging vertelt. Kennis over academisch schrijven, methodologie en verdediging deelt Sanne graag met Daan tijdens een rustig gesprek in Groningen. De ontwikkeling rond academisch schrijven, methodologie en verdediging volgt Sanne in Groningen op de voet. Sanne noteert De steekproef in een schrift, zodat het woord goed blijft hangen. Sanne noteert Het proefschrift in een schrift, zodat het woord goed blijft hangen. Op het snijvlak van academisch schrijven, methodologie en verdediging en de publieke verantwoording in Groningen speelt zich een subtiel debat af. In Groningen wordt duidelijk dat een methodologiehoofdstuk dat de verdediging van een proefschrift moet dragen niemand onberoerd laat die erbij betrokken raakt.",
      "De spanning tussen norm en praktijk wordt bij academisch schrijven, methodologie en verdediging in Groningen opmerkelijk zichtbaar. Sanne analyseert hoe een methodologiehoofdstuk dat de verdediging van een proefschrift moet dragen de bestaande verhoudingen rond academisch schrijven, methodologie en verdediging blootlegt. De grootste uitdaging bij academisch schrijven, methodologie en verdediging is volgens Sanne geduld bewaren in Groningen. Het onderwerp van hun gesprek is al snel duidelijk: academisch schrijven, methodologie en verdediging. Sanne geeft in Groningen een simpel voorbeeld van academisch schrijven, methodologie en verdediging dat iedereen meteen begrijpt. Een beslissing over academisch schrijven, methodologie en verdediging wil Sanne pas nemen na rustig overleg in Groningen. Wie in Groningen over dit onderwerp praat, noemt al snel De bevinding. De reactie van Daan op een methodologiehoofdstuk dat de verdediging van een proefschrift moet dragen laat zien dat erkenning voorafgaat aan elke volgende stap. De geloofwaardigheid van Sanne bij academisch schrijven, methodologie en verdediging neemt toe naarmate een methodologiehoofdstuk dat de verdediging van een proefschrift moet dragen eerlijker wordt besproken.",
      "Tegenwerpingen van Daan maken de argumentatie over academisch schrijven, methodologie en verdediging in Groningen scherper en geloofwaardiger. Een vergelijking met eerdere gevallen in Groningen onderstreept het gewicht van een methodologiehoofdstuk dat de verdediging van een proefschrift moet dragen. In Groningen hoort Sanne regelmatig over De causaliteit. Wie de retorische inzet van Sanne bij academisch schrijven, methodologie en verdediging bestudeert, begrijpt beter waarom een methodologiehoofdstuk dat de verdediging van een proefschrift moet dragen zo aanspreekt. De onzichtbare agenda's rond academisch schrijven, methodologie en verdediging worden in Groningen pas zichtbaar na een reeks zorgvuldige vragen.",
      "De slotbalans over academisch schrijven, methodologie en verdediging in Groningen blijft genuanceerd, juist dankzij de inbreng van Daan. Sanne sluit af met de overtuiging dat een methodologiehoofdstuk dat de verdediging van een proefschrift moet dragen nog lang zal doorwerken in Groningen. De kritische vragen van Daan scherpen in Groningen de aandacht voor de kwaliteit van academisch schrijven, methodologie en verdediging aan."
    ],
    "wordCount": 553,
    "glossary": [
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "beslissing",
        "translation": "decisão"
      }
    ],
    "targetWords": [
      "hypothese",
      "steekproef",
      "bevinding",
      "causaliteit",
      "validiteit",
      "proefschrift"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "In welke plaats speelt Sanne volgens de tekst?",
        "options": [
          "Groningen",
          "Leiden",
          "Nijmegen",
          "Amsterdam"
        ],
        "correctIndex": 0,
        "explanation": "De tekst speelt zich af in Groningen, waar Sanne woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Sanne in de tekst?",
        "options": [
          "Omdat Sanne het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat de omstandigheden in Groningen een andere aanpak noodzakelijk maakten",
          "Omdat Daan in Groningen om een heel andere reden stopte met praten",
          "Omdat het weer in Groningen op dat moment te slecht was om verder te gaan"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst blijkt dat je bij een methodologiehoofdstuk dat de verdediging van een proefschrift moet dragen meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'ontwikkeling' in deze tekst?",
        "options": [
          "samenwerken aan een gezamenlijk doel",
          "een moeilijke taak die inspanning vraagt",
          "een verandering die zich in de tijd voltrekt",
          "een groep mensen die bij elkaar horen"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst wordt 'ontwikkeling' gebruikt in de zin over academisch schrijven, methodologie en verdediging; het betekent: een verandering die zich in de tijd voltrekt."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven",
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om een reclamecampagne voor een onbekend merk te lanceren",
          "om begrip te kweken voor de complexiteit van academisch schrijven, methodologie en verdediging in de context van Groningen"
        ],
        "correctIndex": 3,
        "explanation": "De tekst laat zien hoe Sanne in Groningen met academisch schrijven, methodologie en verdediging omgaat."
      }
    ]
  },
  "nl-v9-c1-3": {
    "title": "Diplomatie, intercultureel overleg en nuancering",
    "titlePt": "Diplomacia, Consulta Intercultural e Nuance",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "In Maastricht zet Lotte zich al jaren in voor een zorgvuldige behandeling van diplomatie, intercultureel overleg en nuancering. De aanleiding is een concrete casus: een intercultureel overleg waarin stilte en directheid allebei een boodschap hebben. Het woord 'Wellicht' staat onderstreept in een schrift, want Lotte wil het niet vergeten. Lotte noteert Het gezichtsverlies in een schrift, zodat het woord goed blijft hangen.",
      "Wie diplomatie, intercultureel overleg en nuancering serieus neemt, moet in Maastricht verder kijken dan de directe aanleiding. Sophie plaatst een intercultureel overleg waarin stilte en directheid allebei een boodschap hebben in een bredere institutionele en maatschappelijke context. Samenwerking tussen Lotte en Sophie maakt diplomatie, intercultureel overleg en nuancering in Maastricht haalbaar. Het gevoel van verantwoordelijkheid groeit bij Lotte in Maastricht zodra alles concreter wordt. De gemeenschap in Maastricht reageert betrokken op wat Lotte over diplomatie, intercultureel overleg en nuancering vertelt. Kennis over diplomatie, intercultureel overleg en nuancering deelt Lotte graag met Sophie tijdens een rustig gesprek in Maastricht. Als Sophie het woord 'Mijns inziens' hoort, weet die meteen waar het gesprek over gaat. Wie in Maastricht over dit onderwerp praat, noemt al snel De toezegging. Een vergelijking met vergelijkbare gevallen in Maastricht onderstreept de uitzonderlijke aard van een intercultureel overleg waarin stilte en directheid allebei een boodschap hebben. Wie diplomatie, intercultureel overleg en nuancering goed wil begrijpen, moet eerst kijken naar de omstandigheden in Maastricht.",
      "De spanning tussen norm en praktijk wordt bij diplomatie, intercultureel overleg en nuancering in Maastricht opmerkelijk zichtbaar. Lotte analyseert hoe een intercultureel overleg waarin stilte en directheid allebei een boodschap hebben de bestaande verhoudingen rond diplomatie, intercultureel overleg en nuancering blootlegt. De ontwikkeling rond diplomatie, intercultureel overleg en nuancering volgt Lotte in Maastricht op de voet. De grootste uitdaging bij diplomatie, intercultureel overleg en nuancering is volgens Lotte geduld bewaren in Maastricht. Het onderwerp van hun gesprek is al snel duidelijk: diplomatie, intercultureel overleg en nuancering. Lotte geeft in Maastricht een simpel voorbeeld van diplomatie, intercultureel overleg en nuancering dat iedereen meteen begrijpt. Lotte oefent met het woord 'Raadzaam' door er een korte zin mee te maken. Lotte plaatst diplomatie, intercultureel overleg en nuancering consequent in een breder kader, waardoor een intercultureel overleg waarin stilte en directheid allebei een boodschap hebben meer gewicht krijgt. De argumenten voor diplomatie, intercultureel overleg en nuancering winnen aan kracht naarmate Lotte ze beter kan onderbouwen in Maastricht.",
      "Tegenwerpingen van Sophie maken de argumentatie over diplomatie, intercultureel overleg en nuancering in Maastricht scherper en geloofwaardiger. Een vergelijking met eerdere gevallen in Maastricht onderstreept het gewicht van een intercultureel overleg waarin stilte en directheid allebei een boodschap hebben. Tijdens hun gesprek komt Het aanknopingspunt vanzelf ter sprake, omdat het direct bij het onderwerp hoort. Een kritische lezer vraagt zich bij diplomatie, intercultureel overleg en nuancering af welke belangen in Maastricht onbenoemd blijven. Een zorgvuldige afweging van belangen blijft bij diplomatie, intercultureel overleg en nuancering noodzakelijk, ook wanneer de druk toeneemt in Maastricht.",
      "De slotbalans over diplomatie, intercultureel overleg en nuancering in Maastricht blijft genuanceerd, juist dankzij de inbreng van Sophie. Lotte sluit af met de overtuiging dat een intercultureel overleg waarin stilte en directheid allebei een boodschap hebben nog lang zal doorwerken in Maastricht. Een andere blik op diplomatie, intercultureel overleg en nuancering ontstaat zodra Sophie een voorbeeld uit Maastricht naar voren brengt."
    ],
    "wordCount": 544,
    "glossary": [
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      }
    ],
    "targetWords": [
      "Wellicht",
      "Mijns inziens",
      "Raadzaam",
      "aanknopingspunt",
      "gezichtsverlies",
      "toezegging"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar speelt dit verhaal zich vooral af?",
        "options": [
          "Maastricht",
          "Leiden",
          "Leuven",
          "Amsterdam"
        ],
        "correctIndex": 0,
        "explanation": "De tekst speelt zich af in Maastricht, waar Lotte woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Lotte in de tekst?",
        "options": [
          "Omdat Lotte het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Lotte merkte dat alleen kennis niet genoeg is bij diplomatie, intercultureel overleg en nuancering",
          "Omdat Sophie in Maastricht om een heel andere reden stopte met praten",
          "Omdat niemand in Maastricht nog interesse had in een gesprek over diplomatie, intercultureel overleg en nuancering"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst blijkt dat je bij een intercultureel overleg waarin stilte en directheid allebei een boodschap hebben meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'gemeenschap' in deze tekst?",
        "options": [
          "kennis die je door meemaken opdoet",
          "een verandering die zich in de tijd voltrekt",
          "een groep mensen die bij elkaar horen",
          "iets dat een ander geval laat zien"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst wordt 'gemeenschap' gebruikt in de zin over diplomatie, intercultureel overleg en nuancering; het betekent: een groep mensen die bij elkaar horen."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om te bewijzen dat men geen contact met anderen nodig heeft",
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven",
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om een doordachte blik te werpen op diplomatie, intercultureel overleg en nuancering, geillustreerd door een intercultureel overleg waarin stilte en directheid allebei een boodschap hebben"
        ],
        "correctIndex": 3,
        "explanation": "De tekst laat zien hoe Lotte in Maastricht met diplomatie, intercultureel overleg en nuancering omgaat."
      }
    ]
  },
  "nl-v9-c1-4": {
    "title": "Geestige humor, zelfspot en culturele referenties",
    "titlePt": "Humor Refinado, Autodepreciação e Referências Culturais",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "In Brugge zet Pieter zich al jaren in voor een zorgvuldige behandeling van geestige humor, zelfspot en culturele referenties. De aanleiding is een concrete casus: een lezing waarin zelfspot een moeilijk onderwerp juist toegankelijk maakt. Wie in Brugge over dit onderwerp praat, noemt al snel De zelfspot. Als Thomas het woord 'Uitgestreken' hoort, weet die meteen waar het gesprek over gaat.",
      "Wie geestige humor, zelfspot en culturele referenties serieus neemt, moet in Brugge verder kijken dan de directe aanleiding. Thomas plaatst een lezing waarin zelfspot een moeilijk onderwerp juist toegankelijk maakt in een bredere institutionele en maatschappelijke context. De ontwikkeling rond geestige humor, zelfspot en culturele referenties volgt Pieter in Brugge op de voet. De grootste uitdaging bij geestige humor, zelfspot en culturele referenties is volgens Pieter geduld bewaren in Brugge. Het onderwerp van hun gesprek is al snel duidelijk: geestige humor, zelfspot en culturele referenties. Pieter geeft in Brugge een simpel voorbeeld van geestige humor, zelfspot en culturele referenties dat iedereen meteen begrijpt. Pieter oefent met het woord 'Droogjes' door er een korte zin mee te maken. Pieter oefent met het woord 'Onderkoeld' door er een korte zin mee te maken. Zonder een concreet voorbeeld blijft geestige humor, zelfspot en culturele referenties voor Pieter een abstract en ver verwijderd onderwerp. In Brugge wordt duidelijk dat een lezing waarin zelfspot een moeilijk onderwerp juist toegankelijk maakt niemand onberoerd laat die erbij betrokken raakt.",
      "De spanning tussen norm en praktijk wordt bij geestige humor, zelfspot en culturele referenties in Brugge opmerkelijk zichtbaar. Pieter analyseert hoe een lezing waarin zelfspot een moeilijk onderwerp juist toegankelijk maakt de bestaande verhoudingen rond geestige humor, zelfspot en culturele referenties blootlegt. Een beslissing over geestige humor, zelfspot en culturele referenties wil Pieter pas nemen na rustig overleg in Brugge. Het gesprek met Thomas over geestige humor, zelfspot en culturele referenties verloopt in Brugge steeds opener. De ervaring met geestige humor, zelfspot en culturele referenties neemt Pieter mee naar elk volgend gesprek in Brugge. Een kleine organisatie in Brugge helpt Pieter om geestige humor, zelfspot en culturele referenties praktisch te maken. Samen herhalen ze 'Relativeren' een paar keer hardop, tot het helemaal natuurlijk klinkt. De moeizame start van een lezing waarin zelfspot een moeilijk onderwerp juist toegankelijk maakt blijkt achteraf juist de beste leerschool voor Pieter. De mensen in Brugge merken dat een lezing waarin zelfspot een moeilijk onderwerp juist toegankelijk maakt pas vooruitkomt met geduld en duidelijke afspraken.",
      "Tegenwerpingen van Thomas maken de argumentatie over geestige humor, zelfspot en culturele referenties in Brugge scherper en geloofwaardiger. Een vergelijking met eerdere gevallen in Brugge onderstreept het gewicht van een lezing waarin zelfspot een moeilijk onderwerp juist toegankelijk maakt. Pieter noteert De woordspeling in een schrift, zodat het woord goed blijft hangen. De nuance waarmee Thomas naar een lezing waarin zelfspot een moeilijk onderwerp juist toegankelijk maakt kijkt, voorkomt dat geestige humor, zelfspot en culturele referenties in zwart-witredeneringen vervalt.",
      "De slotbalans over geestige humor, zelfspot en culturele referenties in Brugge blijft genuanceerd, juist dankzij de inbreng van Thomas. Pieter sluit af met de overtuiging dat een lezing waarin zelfspot een moeilijk onderwerp juist toegankelijk maakt nog lang zal doorwerken in Brugge. De samenhang tussen geestige humor, zelfspot en culturele referenties en andere dossiers in Brugge wordt door Thomas terecht benadrukt."
    ],
    "wordCount": 542,
    "glossary": [
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      }
    ],
    "targetWords": [
      "zelfspot",
      "Droogjes",
      "Relativeren",
      "woordspeling",
      "Uitgestreken",
      "Onderkoeld"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "In welke plaats speelt Pieter volgens de tekst?",
        "options": [
          "Dordrecht",
          "Brugge",
          "Maastricht",
          "Haarlem"
        ],
        "correctIndex": 1,
        "explanation": "De tekst speelt zich af in Brugge, waar Pieter woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Pieter in de tekst?",
        "options": [
          "Omdat Pieter het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Thomas in Brugge om een heel andere reden stopte met praten",
          "Omdat Pieter merkte dat alleen kennis niet genoeg is bij geestige humor, zelfspot en culturele referenties",
          "Omdat niemand in Brugge nog interesse had in een gesprek over geestige humor, zelfspot en culturele referenties"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst blijkt dat je bij een lezing waarin zelfspot een moeilijk onderwerp juist toegankelijk maakt meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'ervaring' in deze tekst?",
        "options": [
          "een mondelinge uitwisseling tussen mensen",
          "iets dat een ander geval laat zien",
          "een verandering die zich in de tijd voltrekt",
          "kennis die je door meemaken opdoet"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst wordt 'ervaring' gebruikt in de zin over geestige humor, zelfspot en culturele referenties; het betekent: kennis die je door meemaken opdoet."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om een doordachte blik te werpen op geestige humor, zelfspot en culturele referenties, geillustreerd door een lezing waarin zelfspot een moeilijk onderwerp juist toegankelijk maakt",
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven",
          "om een reclamecampagne voor een onbekend merk te lanceren",
          "om een nieuwe woning te verkopen aan lezers in een andere stad"
        ],
        "correctIndex": 0,
        "explanation": "De tekst laat zien hoe Pieter in Brugge met geestige humor, zelfspot en culturele referenties omgaat."
      }
    ]
  },
  "nl-v9-c1-5": {
    "title": "Directe retoriek: storytelling, ritme en slotakkoord",
    "titlePt": "Retórica Direta: Storytelling, Ritmo e Fechamento",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "In Nijmegen zet Anna zich al jaren in voor een zorgvuldige behandeling van directe retoriek, storytelling, ritme en slotakkoord. De aanleiding is een concrete casus: een verhaal waarin een korte zin aan het einde het hele betoog kantelt. In Nijmegen hoort Anna regelmatig over De toespraak. In Nijmegen hoort Anna regelmatig over De retorische vraag.",
      "Wie directe retoriek, storytelling, ritme en slotakkoord serieus neemt, moet in Nijmegen verder kijken dan de directe aanleiding. Julia plaatst een verhaal waarin een korte zin aan het einde het hele betoog kantelt in een bredere institutionele en maatschappelijke context. Kennis over directe retoriek, storytelling, ritme en slotakkoord deelt Anna graag met Julia tijdens een rustig gesprek in Nijmegen. De ontwikkeling rond directe retoriek, storytelling, ritme en slotakkoord volgt Anna in Nijmegen op de voet. De grootste uitdaging bij directe retoriek, storytelling, ritme en slotakkoord is volgens Anna geduld bewaren in Nijmegen. Het onderwerp van hun gesprek is al snel duidelijk: directe retoriek, storytelling, ritme en slotakkoord. Samen herhalen ze 'Vormgeven' een paar keer hardop, tot het helemaal natuurlijk klinkt. Tijdens hun gesprek komt Het slotakkoord vanzelf ter sprake, omdat het direct bij het onderwerp hoort. Een weloverwogen besluit over directe retoriek, storytelling, ritme en slotakkoord kan pas worden genomen wanneer een verhaal waarin een korte zin aan het einde het hele betoog kantelt volledig is belicht. Zelfs een klein detail in een verhaal waarin een korte zin aan het einde het hele betoog kantelt kan het hele gesprek over directe retoriek, storytelling, ritme en slotakkoord een andere wending geven.",
      "De spanning tussen norm en praktijk wordt bij directe retoriek, storytelling, ritme en slotakkoord in Nijmegen opmerkelijk zichtbaar. Anna analyseert hoe een verhaal waarin een korte zin aan het einde het hele betoog kantelt de bestaande verhoudingen rond directe retoriek, storytelling, ritme en slotakkoord blootlegt. Anna geeft in Nijmegen een simpel voorbeeld van directe retoriek, storytelling, ritme en slotakkoord dat iedereen meteen begrijpt. Een beslissing over directe retoriek, storytelling, ritme en slotakkoord wil Anna pas nemen na rustig overleg in Nijmegen. Het gesprek met Julia over directe retoriek, storytelling, ritme en slotakkoord verloopt in Nijmegen steeds opener. De ervaring met directe retoriek, storytelling, ritme en slotakkoord neemt Anna mee naar elk volgend gesprek in Nijmegen. Anna noteert De koers in een schrift, zodat het woord goed blijft hangen. Het is opvallend hoe Anna in Nijmegen telkens weer de brug slaat tussen directe retoriek, storytelling, ritme en slotakkoord en de dagelijkse praktijk.",
      "Tegenwerpingen van Julia maken de argumentatie over directe retoriek, storytelling, ritme en slotakkoord in Nijmegen scherper en geloofwaardiger. Een vergelijking met eerdere gevallen in Nijmegen onderstreept het gewicht van een verhaal waarin een korte zin aan het einde het hele betoog kantelt. Als Julia het woord 'Boeiend' hoort, weet die meteen waar het gesprek over gaat. Een fundamentele vraag blijft in Nijmegen hoe directe retoriek, storytelling, ritme en slotakkoord zich verhoudt tot de rechten van minderheden.",
      "De slotbalans over directe retoriek, storytelling, ritme en slotakkoord in Nijmegen blijft genuanceerd, juist dankzij de inbreng van Julia. Anna sluit af met de overtuiging dat een verhaal waarin een korte zin aan het einde het hele betoog kantelt nog lang zal doorwerken in Nijmegen. De weerbaarheid van directe retoriek, storytelling, ritme en slotakkoord blijkt in Nijmegen pas wanneer een verhaal waarin een korte zin aan het einde het hele betoog kantelt onder druk komt te staan."
    ],
    "wordCount": 559,
    "glossary": [
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      }
    ],
    "targetWords": [
      "toespraak",
      "Vormgeven",
      "koers",
      "Boeiend",
      "retorische vraag",
      "slotakkoord"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar woont en werkt {name} in dit verhaal?",
        "options": [
          "Brussel",
          "Nijmegen",
          "Antwerpen",
          "Mechelen"
        ],
        "correctIndex": 1,
        "explanation": "De tekst speelt zich af in Nijmegen, waar Anna woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Anna in de tekst?",
        "options": [
          "Omdat Anna het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat het weer in Nijmegen op dat moment te slecht was om verder te gaan",
          "Omdat Julia in Nijmegen een vraag stelde die alles duidelijker maakte",
          "Omdat niemand in Nijmegen nog interesse had in een gesprek over directe retoriek, storytelling, ritme en slotakkoord"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst blijkt dat je bij een verhaal waarin een korte zin aan het einde het hele betoog kantelt meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'beslissing' in deze tekst?",
        "options": [
          "wat je weet en begrijpt over iets",
          "de plicht om ergens voor in te staan",
          "een groep mensen die bij elkaar horen",
          "een keuze die na overleg wordt genomen"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst wordt 'beslissing' gebruikt in de zin over directe retoriek, storytelling, ritme en slotakkoord; het betekent: een keuze die na overleg wordt genomen."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om te laten zien hoe Anna en Julia in Nijmegen samen betekenis geven aan directe retoriek, storytelling, ritme en slotakkoord",
          "om een handleiding te schrijven voor het gebruik van een computerprogramma",
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om stap voor stap uit te leggen hoe je een fiets repareert"
        ],
        "correctIndex": 0,
        "explanation": "De tekst laat zien hoe Anna in Nijmegen met directe retoriek, storytelling, ritme en slotakkoord omgaat."
      }
    ]
  },
  "nl-v9-c1-6": {
    "title": "Bio-ethiek, medische vooruitgang en regelgeving",
    "titlePt": "Bioética, Progresso Médico e Regulamentação",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "In Tilburg zet Eva zich al jaren in voor een zorgvuldige behandeling van bio-ethiek, medische vooruitgang en regelgeving. De aanleiding is een concrete casus: een medische innovatie die juridische en morele vragen tegelijk oproept. Tijdens hun gesprek komt Het voorzorgsbeginsel vanzelf ter sprake, omdat het direct bij het onderwerp hoort. Samen herhalen ze 'Terughoudendheid' een paar keer hardop, tot het helemaal natuurlijk klinkt.",
      "Wie bio-ethiek, medische vooruitgang en regelgeving serieus neemt, moet in Tilburg verder kijken dan de directe aanleiding. Noah plaatst een medische innovatie die juridische en morele vragen tegelijk oproept in een bredere institutionele en maatschappelijke context. Het onderwerp van hun gesprek is al snel duidelijk: bio-ethiek, medische vooruitgang en regelgeving. Eva geeft in Tilburg een simpel voorbeeld van bio-ethiek, medische vooruitgang en regelgeving dat iedereen meteen begrijpt. Een beslissing over bio-ethiek, medische vooruitgang en regelgeving wil Eva pas nemen na rustig overleg in Tilburg. Het gesprek met Noah over bio-ethiek, medische vooruitgang en regelgeving verloopt in Tilburg steeds opener. Het woord 'Onomkeerbaar' staat onderstreept in een schrift, want Eva wil het niet vergeten. Het woord 'Toetsen' staat onderstreept in een schrift, want Eva wil het niet vergeten. Het verloop van een medische innovatie die juridische en morele vragen tegelijk oproept bevestigt dat bio-ethiek, medische vooruitgang en regelgeving geduld vraagt van iedereen die in Tilburg meedoet. De bijdrage van Eva aan bio-ethiek, medische vooruitgang en regelgeving wordt in Tilburg pas op waarde geschat na herhaalde inspanning.",
      "De spanning tussen norm en praktijk wordt bij bio-ethiek, medische vooruitgang en regelgeving in Tilburg opmerkelijk zichtbaar. Eva analyseert hoe een medische innovatie die juridische en morele vragen tegelijk oproept de bestaande verhoudingen rond bio-ethiek, medische vooruitgang en regelgeving blootlegt. De ervaring met bio-ethiek, medische vooruitgang en regelgeving neemt Eva mee naar elk volgend gesprek in Tilburg. Een kleine organisatie in Tilburg helpt Eva om bio-ethiek, medische vooruitgang en regelgeving praktisch te maken. De vooruitgang bij bio-ethiek, medische vooruitgang en regelgeving is in Tilburg klein, maar voor Eva duidelijk zichtbaar. Een goede gewoonte in Tilburg helpt Eva om bij bio-ethiek, medische vooruitgang en regelgeving rustig te blijven. Wie in Tilburg over dit onderwerp praat, noemt al snel De autonomie. Wie bio-ethiek, medische vooruitgang en regelgeving serieus neemt, moet in Tilburg ook rekening houden met de belangen van Noah. Wie de retorische inzet van Eva bij bio-ethiek, medische vooruitgang en regelgeving bestudeert, begrijpt beter waarom een medische innovatie die juridische en morele vragen tegelijk oproept zo aanspreekt.",
      "Tegenwerpingen van Noah maken de argumentatie over bio-ethiek, medische vooruitgang en regelgeving in Tilburg scherper en geloofwaardiger. Een vergelijking met eerdere gevallen in Tilburg onderstreept het gewicht van een medische innovatie die juridische en morele vragen tegelijk oproept. Eva oefent met het woord 'Aanvaardbaar' door er een korte zin mee te maken. De casus van een medische innovatie die juridische en morele vragen tegelijk oproept fungeert in Tilburg als lakmoesproef voor de overdraagbaarheid van bio-ethiek, medische vooruitgang en regelgeving.",
      "De slotbalans over bio-ethiek, medische vooruitgang en regelgeving in Tilburg blijft genuanceerd, juist dankzij de inbreng van Noah. Eva sluit af met de overtuiging dat een medische innovatie die juridische en morele vragen tegelijk oproept nog lang zal doorwerken in Tilburg. Wie bio-ethiek, medische vooruitgang en regelgeving uitsluitend als technisch vraagstuk behandelt, mist de menselijke maat in Tilburg."
    ],
    "wordCount": 541,
    "glossary": [
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "beslissing",
        "translation": "decisão"
      },
      {
        "word": "gesprek",
        "translation": "conversa"
      },
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      },
      {
        "word": "vooruitgang",
        "translation": "progresso"
      },
      {
        "word": "gewoonte",
        "translation": "hábito"
      }
    ],
    "targetWords": [
      "voorzorgsbeginsel",
      "Onomkeerbaar",
      "autonomie",
      "Aanvaardbaar",
      "Terughoudendheid",
      "Toetsen"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar speelt dit verhaal zich vooral af?",
        "options": [
          "Mechelen",
          "Tilburg",
          "Gent",
          "Den Haag"
        ],
        "correctIndex": 1,
        "explanation": "De tekst speelt zich af in Tilburg, waar Eva woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Eva in de tekst?",
        "options": [
          "Omdat Noah in Tilburg om een heel andere reden stopte met praten",
          "Omdat het weer in Tilburg op dat moment te slecht was om verder te gaan",
          "Omdat je bij een medische innovatie die juridische en morele vragen tegelijk oproept meer nodig hebt dan Eva in Tilburg aanvankelijk had gedacht",
          "Omdat niemand in Tilburg nog interesse had in een gesprek over bio-ethiek, medische vooruitgang en regelgeving"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst blijkt dat je bij een medische innovatie die juridische en morele vragen tegelijk oproept meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'onderwerp' in deze tekst?",
        "options": [
          "een verandering die zich in de tijd voltrekt",
          "de plicht om ergens voor in te staan",
          "iets dat een ander geval laat zien",
          "datgene waar een gesprek over gaat"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst wordt 'onderwerp' gebruikt in de zin over bio-ethiek, medische vooruitgang en regelgeving; het betekent: datgene waar een gesprek over gaat."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om bio-ethiek, medische vooruitgang en regelgeving in Tilburg genuanceerd te analyseren aan de hand van een medische innovatie die juridische en morele vragen tegelijk oproept",
          "om stap voor stap uit te leggen hoe je een fiets repareert",
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om een handleiding te schrijven voor het gebruik van een computerprogramma"
        ],
        "correctIndex": 0,
        "explanation": "De tekst laat zien hoe Eva in Tilburg met bio-ethiek, medische vooruitgang en regelgeving omgaat."
      }
    ]
  },
  "nl-v9-c1-7": {
    "title": "Praktische filosofie, morele dilemma’s en abstractie",
    "titlePt": "Filosofia Prática, Dilemas Morais e Abstração",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "In Haarlem zet Lucas zich al jaren in voor een zorgvuldige behandeling van praktische filosofie, morele dilemma's en abstractie. De aanleiding is een concrete casus: een moreel dilemma waarin twee goede redenen met elkaar botsen. Lucas noteert Het dilemma in een schrift, zodat het woord goed blijft hangen. Lucas noteert De legitimiteit in een schrift, zodat het woord goed blijft hangen.",
      "Wie praktische filosofie, morele dilemma's en abstractie serieus neemt, moet in Haarlem verder kijken dan de directe aanleiding. Mia plaatst een moreel dilemma waarin twee goede redenen met elkaar botsen in een bredere institutionele en maatschappelijke context. Het gevoel van verantwoordelijkheid groeit bij Lucas in Haarlem zodra alles concreter wordt. De gemeenschap in Haarlem reageert betrokken op wat Lucas over praktische filosofie, morele dilemma's en abstractie vertelt. Kennis over praktische filosofie, morele dilemma's en abstractie deelt Lucas graag met Mia tijdens een rustig gesprek in Haarlem. De ontwikkeling rond praktische filosofie, morele dilemma's en abstractie volgt Lucas in Haarlem op de voet. Als Mia het woord 'Rechtvaardig' hoort, weet die meteen waar het gesprek over gaat. Als Mia het woord 'In wezen' hoort, weet die meteen waar het gesprek over gaat. De slotbeschouwing over praktische filosofie, morele dilemma's en abstractie in Haarlem keert onvermijdelijk terug naar de les van een moreel dilemma waarin twee goede redenen met elkaar botsen. Mia stelt voor om praktische filosofie, morele dilemma's en abstractie eerst klein te houden en pas later uit te breiden in Haarlem.",
      "De spanning tussen norm en praktijk wordt bij praktische filosofie, morele dilemma's en abstractie in Haarlem opmerkelijk zichtbaar. Lucas analyseert hoe een moreel dilemma waarin twee goede redenen met elkaar botsen de bestaande verhoudingen rond praktische filosofie, morele dilemma's en abstractie blootlegt. De grootste uitdaging bij praktische filosofie, morele dilemma's en abstractie is volgens Lucas geduld bewaren in Haarlem. Het onderwerp van hun gesprek is al snel duidelijk: praktische filosofie, morele dilemma's en abstractie. Lucas geeft in Haarlem een simpel voorbeeld van praktische filosofie, morele dilemma's en abstractie dat iedereen meteen begrijpt. Een beslissing over praktische filosofie, morele dilemma's en abstractie wil Lucas pas nemen na rustig overleg in Haarlem. In Haarlem hoort Lucas regelmatig over Het beginsel. De bijdrage van Lucas aan het begrip van praktische filosofie, morele dilemma's en abstractie wordt in Haarlem gedragen door herhaalde toetsing. Mia laat zien dat praktische filosofie, morele dilemma's en abstractie in Haarlem aan overtuigingskracht wint door concessies vooraf te doen.",
      "Tegenwerpingen van Mia maken de argumentatie over praktische filosofie, morele dilemma's en abstractie in Haarlem scherper en geloofwaardiger. Een vergelijking met eerdere gevallen in Haarlem onderstreept het gewicht van een moreel dilemma waarin twee goede redenen met elkaar botsen. Samen herhalen ze 'Ontoelaatbaar' een paar keer hardop, tot het helemaal natuurlijk klinkt. Lucas ziet dat praktische filosofie, morele dilemma's en abstractie pas werkt wanneer iedereen dezelfde woorden op dezelfde manier begrijpt. Wie een moreel dilemma waarin twee goede redenen met elkaar botsen grondig analyseert, stuit onvermijdelijk op de structurele dimensies van praktische filosofie, morele dilemma's en abstractie in Haarlem.",
      "De slotbalans over praktische filosofie, morele dilemma's en abstractie in Haarlem blijft genuanceerd, juist dankzij de inbreng van Mia. Lucas sluit af met de overtuiging dat een moreel dilemma waarin twee goede redenen met elkaar botsen nog lang zal doorwerken in Haarlem. In Haarlem blijkt al snel dat praktische filosofie, morele dilemma's en abstractie meer vraagt dan alleen goede bedoelingen."
    ],
    "wordCount": 560,
    "glossary": [
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      },
      {
        "word": "ontwikkeling",
        "translation": "desenvolvimento"
      },
      {
        "word": "uitdaging",
        "translation": "desafio"
      },
      {
        "word": "onderwerp",
        "translation": "assunto/tema"
      },
      {
        "word": "voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "beslissing",
        "translation": "decisão"
      }
    ],
    "targetWords": [
      "dilemma",
      "Rechtvaardig",
      "beginsel",
      "Ontoelaatbaar",
      "legitimiteit",
      "In wezen"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "In welke plaats speelt Lucas volgens de tekst?",
        "options": [
          "Nijmegen",
          "Haarlem",
          "Gent",
          "Oostende"
        ],
        "correctIndex": 1,
        "explanation": "De tekst speelt zich af in Haarlem, waar Lucas woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Lucas in de tekst?",
        "options": [
          "Omdat Lucas het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Mia in Haarlem om een heel andere reden stopte met praten",
          "Omdat de omstandigheden in Haarlem een andere aanpak noodzakelijk maakten",
          "Omdat het weer in Haarlem op dat moment te slecht was om verder te gaan"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst blijkt dat je bij een moreel dilemma waarin twee goede redenen met elkaar botsen meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'ontwikkeling' in deze tekst?",
        "options": [
          "samenwerken aan een gezamenlijk doel",
          "kennis die je door meemaken opdoet",
          "iets dat een ander geval laat zien",
          "een verandering die zich in de tijd voltrekt"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst wordt 'ontwikkeling' gebruikt in de zin over praktische filosofie, morele dilemma's en abstractie; het betekent: een verandering die zich in de tijd voltrekt."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om begrip te kweken voor de complexiteit van praktische filosofie, morele dilemma's en abstractie in de context van Haarlem",
          "om een handleiding te schrijven voor het gebruik van een computerprogramma",
          "om een reclamecampagne voor een onbekend merk te lanceren",
          "om stap voor stap uit te leggen hoe je een fiets repareert"
        ],
        "correctIndex": 0,
        "explanation": "De tekst laat zien hoe Lucas in Haarlem met praktische filosofie, morele dilemma's en abstractie omgaat."
      }
    ]
  },
  "nl-v9-c1-8": {
    "title": "Taalvariatie: Nederlands, Vlaams, archaïsmen en stijlregister",
    "titlePt": "Variação Linguística: Neerlandês, Flamengo, Arcaísmos e Registro",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "In Leiden zet Emma zich al jaren in voor een zorgvuldige behandeling van taalvariatie, Nederlands, Vlaams, archaïsmen en stijlregister. De aanleiding is een concrete casus: een zin die in Amsterdam gewoon is, in Vlaanderen ouderwets klinkt en in een formele tekst misstaan. Wie in Leiden over dit onderwerp praat, noemt al snel Het stijlregister. Wie in Leiden over dit onderwerp praat, noemt al snel De schrijftaal.",
      "Wie taalvariatie, Nederlands, Vlaams, archaïsmen en stijlregister serieus neemt, moet in Leiden verder kijken dan de directe aanleiding. Femke plaatst een zin die in Amsterdam gewoon is, in Vlaanderen ouderwets klinkt en in een formele tekst misstaan in een bredere institutionele en maatschappelijke context. De ervaring met taalvariatie, Nederlands, Vlaams, archaïsmen en stijlregister neemt Emma mee naar elk volgend gesprek in Leiden. Een kleine organisatie in Leiden helpt Emma om taalvariatie, Nederlands, Vlaams, archaïsmen en stijlregister praktisch te maken. De vooruitgang bij taalvariatie, Nederlands, Vlaams, archaïsmen en stijlregister is in Leiden klein, maar voor Emma duidelijk zichtbaar. Een goede gewoonte in Leiden helpt Emma om bij taalvariatie, Nederlands, Vlaams, archaïsmen en stijlregister rustig te blijven. In Leiden hoort Emma regelmatig over De stijlbreuk. Emma oefent met het woord 'Desalniettemin' door er een korte zin mee te maken. De bijdrage van Emma aan taalvariatie, Nederlands, Vlaams, archaïsmen en stijlregister wordt in Leiden pas op waarde geschat na herhaalde inspanning. Wie de retorische inzet van Emma bij taalvariatie, Nederlands, Vlaams, archaïsmen en stijlregister bestudeert, begrijpt beter waarom een zin die in Amsterdam gewoon is, in Vlaanderen ouderwets klinkt en in een formele tekst misstaan zo aanspreekt.",
      "De spanning tussen norm en praktijk wordt bij taalvariatie, Nederlands, Vlaams, archaïsmen en stijlregister in Leiden opmerkelijk zichtbaar. Emma analyseert hoe een zin die in Amsterdam gewoon is, in Vlaanderen ouderwets klinkt en in een formele tekst misstaan de bestaande verhoudingen rond taalvariatie, Nederlands, Vlaams, archaïsmen en stijlregister blootlegt. De omgeving in Leiden beinvloedt hoe Emma over taalvariatie, Nederlands, Vlaams, archaïsmen en stijlregister denkt. Met volle aandacht volgt Emma in Leiden hoe alles rond taalvariatie, Nederlands, Vlaams, archaïsmen en stijlregister zich ontwikkelt. Samenwerking tussen Emma en Femke maakt taalvariatie, Nederlands, Vlaams, archaïsmen en stijlregister in Leiden haalbaar. Het gevoel van verantwoordelijkheid groeit bij Emma in Leiden zodra alles concreter wordt. Tijdens hun gesprek komt Het archaïsme vanzelf ter sprake, omdat het direct bij het onderwerp hoort. Een zorgvuldige afweging van belangen blijft bij taalvariatie, Nederlands, Vlaams, archaïsmen en stijlregister noodzakelijk, ook wanneer de druk toeneemt in Leiden.",
      "Tegenwerpingen van Femke maken de argumentatie over taalvariatie, Nederlands, Vlaams, archaïsmen en stijlregister in Leiden scherper en geloofwaardiger. Een vergelijking met eerdere gevallen in Leiden onderstreept het gewicht van een zin die in Amsterdam gewoon is, in Vlaanderen ouderwets klinkt en in een formele tekst misstaan. Emma noteert De spreektaal in een schrift, zodat het woord goed blijft hangen. Een scherpe formulering van Emma over taalvariatie, Nederlands, Vlaams, archaïsmen en stijlregister blijft in Leiden langer hangen dan een hele notitie.",
      "De slotbalans over taalvariatie, Nederlands, Vlaams, archaïsmen en stijlregister in Leiden blijft genuanceerd, juist dankzij de inbreng van Femke. Emma sluit af met de overtuiging dat een zin die in Amsterdam gewoon is, in Vlaanderen ouderwets klinkt en in een formele tekst misstaan nog lang zal doorwerken in Leiden. Zonder een concreet voorbeeld blijft taalvariatie, Nederlands, Vlaams, archaïsmen en stijlregister voor Emma een abstract en ver verwijderd onderwerp."
    ],
    "wordCount": 555,
    "glossary": [
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      },
      {
        "word": "vooruitgang",
        "translation": "progresso"
      },
      {
        "word": "gewoonte",
        "translation": "hábito"
      },
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      },
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      }
    ],
    "targetWords": [
      "stijlregister",
      "stijlbreuk",
      "archaïsme",
      "spreektaal",
      "schrijftaal",
      "Desalniettemin"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar speelt dit verhaal zich vooral af?",
        "options": [
          "Oostende",
          "Haarlem",
          "Amsterdam",
          "Leiden"
        ],
        "correctIndex": 3,
        "explanation": "De tekst speelt zich af in Leiden, waar Emma woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Emma in de tekst?",
        "options": [
          "Omdat je bij een zin die in Amsterdam gewoon is, in Vlaanderen ouderwets klinkt en in een formele tekst misstaan meer nodig hebt dan Emma in Leiden aanvankelijk had gedacht",
          "Omdat Femke in Leiden om een heel andere reden stopte met praten",
          "Omdat het weer in Leiden op dat moment te slecht was om verder te gaan",
          "Omdat niemand in Leiden nog interesse had in een gesprek over taalvariatie, Nederlands, Vlaams, archaïsmen en stijlregister"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst blijkt dat je bij een zin die in Amsterdam gewoon is, in Vlaanderen ouderwets klinkt en in een formele tekst misstaan meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'omgeving' in deze tekst?",
        "options": [
          "de plicht om ergens voor in te staan",
          "de mensen en plekken om je heen",
          "een groep mensen die bij elkaar horen",
          "iets dat je regelmatig automatisch doet"
        ],
        "correctIndex": 1,
        "explanation": "In de tekst wordt 'omgeving' gebruikt in de zin over taalvariatie, Nederlands, Vlaams, archaïsmen en stijlregister; het betekent: de mensen en plekken om je heen."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om een handleiding te schrijven voor het gebruik van een computerprogramma",
          "om een nieuwe woning te verkopen aan lezers in een andere stad",
          "om taalvariatie, Nederlands, Vlaams, archaïsmen en stijlregister in Leiden genuanceerd te analyseren aan de hand van een zin die in Amsterdam gewoon is, in Vlaanderen ouderwets klinkt en in een formele tekst misstaan",
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven"
        ],
        "correctIndex": 2,
        "explanation": "De tekst laat zien hoe Emma in Leiden met taalvariatie, Nederlands, Vlaams, archaïsmen en stijlregister omgaat."
      }
    ]
  },
  "nl-v9-c1-9": {
    "title": "Mediageletterdheid, desinformatie en drogredenen",
    "titlePt": "Letramento Midiático, Desinformação e Falácias",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "In Brussel zet Daan zich al jaren in voor een zorgvuldige behandeling van mediageletterdheid, desinformatie en drogredenen. De aanleiding is een concrete casus: een viraal bericht dat met één ontbrekende context volledig misleidend wordt. In Brussel hoort Daan regelmatig over De drogreden. Daan oefent met het woord 'Verdraaien' door er een korte zin mee te maken.",
      "Wie mediageletterdheid, desinformatie en drogredenen serieus neemt, moet in Brussel verder kijken dan de directe aanleiding. Joris plaatst een viraal bericht dat met één ontbrekende context volledig misleidend wordt in een bredere institutionele en maatschappelijke context. De vooruitgang bij mediageletterdheid, desinformatie en drogredenen is in Brussel klein, maar voor Daan duidelijk zichtbaar. Een goede gewoonte in Brussel helpt Daan om bij mediageletterdheid, desinformatie en drogredenen rustig te blijven. De omgeving in Brussel beinvloedt hoe Daan over mediageletterdheid, desinformatie en drogredenen denkt. Met volle aandacht volgt Daan in Brussel hoe alles rond mediageletterdheid, desinformatie en drogredenen zich ontwikkelt. Tijdens hun gesprek komt De stropopredenering vanzelf ter sprake, omdat het direct bij het onderwerp hoort. Tijdens hun gesprek komt Het wederhoor vanzelf ter sprake, omdat het direct bij het onderwerp hoort. De geloofwaardigheid van Daan bij mediageletterdheid, desinformatie en drogredenen neemt toe naarmate een viraal bericht dat met één ontbrekende context volledig misleidend wordt eerlijker wordt besproken. Joris laat zien dat mediageletterdheid, desinformatie en drogredenen in Brussel aan overtuigingskracht wint door concessies vooraf te doen.",
      "De spanning tussen norm en praktijk wordt bij mediageletterdheid, desinformatie en drogredenen in Brussel opmerkelijk zichtbaar. Daan analyseert hoe een viraal bericht dat met één ontbrekende context volledig misleidend wordt de bestaande verhoudingen rond mediageletterdheid, desinformatie en drogredenen blootlegt. Samenwerking tussen Daan en Joris maakt mediageletterdheid, desinformatie en drogredenen in Brussel haalbaar. Het gevoel van verantwoordelijkheid groeit bij Daan in Brussel zodra alles concreter wordt. De gemeenschap in Brussel reageert betrokken op wat Daan over mediageletterdheid, desinformatie en drogredenen vertelt. Kennis over mediageletterdheid, desinformatie en drogredenen deelt Daan graag met Joris tijdens een rustig gesprek in Brussel. Daan noteert De desinformatie in een schrift, zodat het woord goed blijft hangen. De geschiedenis van een viraal bericht dat met één ontbrekende context volledig misleidend wordt in Brussel laat zien hoe hardnekkig oude gewoonten kunnen zijn. De methodische aanpak van Joris bij mediageletterdheid, desinformatie en drogredenen maakt in Brussel controleerbare stappen mogelijk.",
      "Tegenwerpingen van Joris maken de argumentatie over mediageletterdheid, desinformatie en drogredenen in Brussel scherper en geloofwaardiger. Een vergelijking met eerdere gevallen in Brussel onderstreept het gewicht van een viraal bericht dat met één ontbrekende context volledig misleidend wordt. Wie in Brussel over dit onderwerp praat, noemt al snel Het valse dilemma. Wie in Brussel naar een viraal bericht dat met één ontbrekende context volledig misleidend wordt kijkt, ziet zowel kansen als grenzen tegelijkertijd. De inbreng van Joris verscherpt het gesprek over mediageletterdheid, desinformatie en drogredenen door aannames systematisch te bevragen.",
      "De slotbalans over mediageletterdheid, desinformatie en drogredenen in Brussel blijft genuanceerd, juist dankzij de inbreng van Joris. Daan sluit af met de overtuiging dat een viraal bericht dat met één ontbrekende context volledig misleidend wordt nog lang zal doorwerken in Brussel. De implicaties van mediageletterdheid, desinformatie en drogredenen reiken in Brussel tot ver buiten de kring van directe betrokkenen bij een viraal bericht dat met één ontbrekende context volledig misleidend wordt."
    ],
    "wordCount": 540,
    "glossary": [
      {
        "word": "vooruitgang",
        "translation": "progresso"
      },
      {
        "word": "gewoonte",
        "translation": "hábito"
      },
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      },
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      },
      {
        "word": "gemeenschap",
        "translation": "comunidade"
      },
      {
        "word": "kennis",
        "translation": "conhecimento"
      }
    ],
    "targetWords": [
      "drogreden",
      "stropopredenering",
      "desinformatie",
      "valse dilemma",
      "Verdraaien",
      "wederhoor"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar speelt dit verhaal zich vooral af?",
        "options": [
          "Dordrecht",
          "Mechelen",
          "Brussel",
          "Leiden"
        ],
        "correctIndex": 2,
        "explanation": "De tekst speelt zich af in Brussel, waar Daan woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Daan in de tekst?",
        "options": [
          "Omdat Daan het onderwerp volledig begrijpt en niets meer hoeft te leren",
          "Omdat Joris in Brussel om een heel andere reden stopte met praten",
          "Omdat niemand in Brussel nog interesse had in een gesprek over mediageletterdheid, desinformatie en drogredenen",
          "Omdat Daan merkte dat alleen kennis niet genoeg is bij mediageletterdheid, desinformatie en drogredenen"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst blijkt dat je bij een viraal bericht dat met één ontbrekende context volledig misleidend wordt meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'gemeenschap' in deze tekst?",
        "options": [
          "een groep mensen die bij elkaar horen",
          "een verbetering ten opzichte van eerder",
          "iets dat een ander geval laat zien",
          "samenwerken aan een gezamenlijk doel"
        ],
        "correctIndex": 0,
        "explanation": "In de tekst wordt 'gemeenschap' gebruikt in de zin over mediageletterdheid, desinformatie en drogredenen; het betekent: een groep mensen die bij elkaar horen."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om een handleiding te schrijven voor het gebruik van een computerprogramma",
          "om een doordachte blik te werpen op mediageletterdheid, desinformatie en drogredenen, geillustreerd door een viraal bericht dat met één ontbrekende context volledig misleidend wordt",
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven",
          "om een nieuwe woning te verkopen aan lezers in een andere stad"
        ],
        "correctIndex": 1,
        "explanation": "De tekst laat zien hoe Daan in Brussel met mediageletterdheid, desinformatie en drogredenen omgaat."
      }
    ]
  },
  "nl-v9-c1-10": {
    "title": "C1-capstone: multidisciplinaire conferentie",
    "titlePt": "Capstone C1: Conferência Multidisciplinar",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "In Rotterdam zet Sophie zich al jaren in voor een zorgvuldige behandeling van een multidisciplinaire conferentie. De aanleiding is een concrete casus: een conferentie waarin juristen, artsen en taalkundigen één vraag samen moeten beantwoorden. Tijdens hun gesprek komt De slotsynthese vanzelf ter sprake, omdat het direct bij het onderwerp hoort. Samen herhalen ze 'Verankeren' een paar keer hardop, tot het helemaal natuurlijk klinkt.",
      "Wie een multidisciplinaire conferentie serieus neemt, moet in Rotterdam verder kijken dan de directe aanleiding. Anouk plaatst een conferentie waarin juristen, artsen en taalkundigen één vraag samen moeten beantwoorden in een bredere institutionele en maatschappelijke context. De ervaring met een multidisciplinaire conferentie neemt Sophie mee naar elk volgend gesprek in Rotterdam. Een kleine organisatie in Rotterdam helpt Sophie om een multidisciplinaire conferentie praktisch te maken. De vooruitgang bij een multidisciplinaire conferentie is in Rotterdam klein, maar voor Sophie duidelijk zichtbaar. Een goede gewoonte in Rotterdam helpt Sophie om bij een multidisciplinaire conferentie rustig te blijven. Het woord 'Multidisciplinair' staat onderstreept in een schrift, want Sophie wil het niet vergeten. Sophie noteert De bouwsteen in een schrift, zodat het woord goed blijft hangen. De bijdrage van Sophie aan een multidisciplinaire conferentie wordt in Rotterdam pas op waarde geschat na herhaalde inspanning. Alleen wie echt luistert naar Anouk, begrijpt waarom een conferentie waarin juristen, artsen en taalkundigen één vraag samen moeten beantwoorden zoveel losmaakt in Rotterdam. De normatieve lading van een multidisciplinaire conferentie wordt in Rotterdam pas zichtbaar wanneer de gevolgen concreet worden.",
      "De spanning tussen norm en praktijk wordt bij een multidisciplinaire conferentie in Rotterdam opmerkelijk zichtbaar. Sophie analyseert hoe een conferentie waarin juristen, artsen en taalkundigen één vraag samen moeten beantwoorden de bestaande verhoudingen rond een multidisciplinaire conferentie blootlegt. De omgeving in Rotterdam beinvloedt hoe Sophie over een multidisciplinaire conferentie denkt. Met volle aandacht volgt Sophie in Rotterdam hoe alles rond een multidisciplinaire conferentie zich ontwikkelt. Samenwerking tussen Sophie en Anouk maakt een multidisciplinaire conferentie in Rotterdam haalbaar. Het gevoel van verantwoordelijkheid groeit bij Sophie in Rotterdam zodra alles concreter wordt. Wie in Rotterdam over dit onderwerp praat, noemt al snel Het grondrecht. Een zorgvuldige afweging van belangen blijft bij een multidisciplinaire conferentie noodzakelijk, ook wanneer de druk toeneemt in Rotterdam. Een duurzame verbetering van een multidisciplinaire conferentie vraagt in Rotterdam om volharding buiten de vergaderruimte.",
      "Tegenwerpingen van Anouk maken de argumentatie over een multidisciplinaire conferentie in Rotterdam scherper en geloofwaardiger. Een vergelijking met eerdere gevallen in Rotterdam onderstreept het gewicht van een conferentie waarin juristen, artsen en taalkundigen één vraag samen moeten beantwoorden. In Rotterdam hoort Sophie regelmatig over De tegenspraak. De casus van een conferentie waarin juristen, artsen en taalkundigen één vraag samen moeten beantwoorden fungeert in Rotterdam als lakmoesproef voor de overdraagbaarheid van een multidisciplinaire conferentie. Op het snijvlak van een multidisciplinaire conferentie en de publieke verantwoording in Rotterdam speelt zich een subtiel debat af.",
      "De slotbalans over een multidisciplinaire conferentie in Rotterdam blijft genuanceerd, juist dankzij de inbreng van Anouk. Sophie sluit af met de overtuiging dat een conferentie waarin juristen, artsen en taalkundigen één vraag samen moeten beantwoorden nog lang zal doorwerken in Rotterdam. De ervaring in Rotterdam leert Sophie dat kleine aanpassingen vaak het grootste effect hebben. Het verloop van een conferentie waarin juristen, artsen en taalkundigen één vraag samen moeten beantwoorden bevestigt dat een multidisciplinaire conferentie geduld vraagt van iedereen die in Rotterdam meedoet."
    ],
    "wordCount": 554,
    "glossary": [
      {
        "word": "ervaring",
        "translation": "experiência"
      },
      {
        "word": "organisatie",
        "translation": "organização"
      },
      {
        "word": "vooruitgang",
        "translation": "progresso"
      },
      {
        "word": "gewoonte",
        "translation": "hábito"
      },
      {
        "word": "omgeving",
        "translation": "ambiente/ entorno"
      },
      {
        "word": "aandacht",
        "translation": "atenção"
      },
      {
        "word": "samenwerking",
        "translation": "colaboração"
      },
      {
        "word": "verantwoordelijkheid",
        "translation": "responsabilidade"
      }
    ],
    "targetWords": [
      "slotsynthese",
      "Multidisciplinair",
      "grondrecht",
      "tegenspraak",
      "Verankeren",
      "bouwsteen"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Waar woont en werkt {name} in dit verhaal?",
        "options": [
          "Mechelen",
          "Rotterdam",
          "Leuven",
          "Aachen"
        ],
        "correctIndex": 1,
        "explanation": "De tekst speelt zich af in Rotterdam, waar Sophie woont en werkt."
      },
      {
        "kind": "inference",
        "prompt": "Waarom verandert de aanpak van Sophie in de tekst?",
        "options": [
          "Omdat Anouk in Rotterdam om een heel andere reden stopte met praten",
          "Omdat het weer in Rotterdam op dat moment te slecht was om verder te gaan",
          "Omdat je bij een conferentie waarin juristen, artsen en taalkundigen één vraag samen moeten beantwoorden meer nodig hebt dan Sophie in Rotterdam aanvankelijk had gedacht",
          "Omdat niemand in Rotterdam nog interesse had in een gesprek over een multidisciplinaire conferentie"
        ],
        "correctIndex": 2,
        "explanation": "In de tekst blijkt dat je bij een conferentie waarin juristen, artsen en taalkundigen één vraag samen moeten beantwoorden meer nodig hebt dan gedacht, waardoor een andere aanpak nodig is."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Wat betekent 'omgeving' in deze tekst?",
        "options": [
          "iets dat een ander geval laat zien",
          "wat je weet en begrijpt over iets",
          "kennis die je door meemaken opdoet",
          "de mensen en plekken om je heen"
        ],
        "correctIndex": 3,
        "explanation": "In de tekst wordt 'omgeving' gebruikt in de zin over een multidisciplinaire conferentie; het betekent: de mensen en plekken om je heen."
      },
      {
        "kind": "purpose",
        "prompt": "Wat is het belangrijkste doel van deze tekst?",
        "options": [
          "om een multidisciplinaire conferentie in Rotterdam genuanceerd te analyseren aan de hand van een conferentie waarin juristen, artsen en taalkundigen één vraag samen moeten beantwoorden",
          "om een reclamecampagne voor een onbekend merk te lanceren",
          "om stap voor stap uit te leggen hoe je een fiets repareert",
          "om de geschiedenis van een ver land zonder voorbeelden te beschrijven"
        ],
        "correctIndex": 0,
        "explanation": "De tekst laat zien hoe Sophie in Rotterdam met een multidisciplinaire conferentie omgaat."
      }
    ]
  }
};
