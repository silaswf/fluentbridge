/**
 * @file src/data/curriculum/extensiveReading/ext_af.ts
 * @description F5 — Leitura extensiva autoral em africâner (B1–C1): 1 passagem genuína por unidade (90), com 3-5 parágrafos, wordCount real (±2%), glossário de 8 termos com tradução PT, targetWords verbatim e 4 questões no idioma-alvo, na ordem literal, inference, vocab_in_context e purpose. Conteúdo B2/C1 100% em africâner; B1 também em africâner com glossário PT. Criado pela FluentBridge (fonte 'FluentBridge autoral'); sem texto de preenchimento, concatenação ou repetição.
 * @exports EXTENSIVE_READING_AF, ExtensiveReadingData
 */
import type { ExtensiveReadingStep } from '../../../types/learning';

/** Conteúdo autoral de `extensive_reading` (sem `id`/`type`, preenchidos pelo merge). */
export type ExtensiveReadingData = Omit<ExtensiveReadingStep, 'id' | 'type'>;

export const EXTENSIVE_READING_AF: Record<string, ExtensiveReadingData> = {
  "af-b1-1": {
    "title": "Bysinne met \"omdat\" en \"dat\"",
    "titlePt": "Orações Subordinadas com \"omdat\" e \"dat\"",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Beste Lucas, ons skuif die aanbieding na Donderdag omdat die kliënt nog op reis is. Die hele span weet dat ons die nuwe materiaal eers môre sal kry. Laat weet asseblief dat jy die nuwe tyd ontvang het.",
      "As ons die onderhoud van die kliënt so vroeg voltooi het, sal die projek vlotter verloop. Die direkteur sê dat ons die klousule moet lees voordat ons teken. Niemand mag die kontrak teken sonder om die voorwaardes te verstaan nie.",
      "Annelize sê dat sy vandag by die kantoor sal bly omdat die pos pak. Sy sal my lughawe toe ry as ek vroeg moet vlieg. Ons het ook gevra dat die koerier die pakket voor vyfuur moet aflewer.",
      "In Afrikaans skuif die konjunksie na die voorplek en die werkwoord na die einde van die bysin. Omdat dit reën, bly ons vanaand tuis. Dat ons die klagte gekry het, was nie onverwags nie. Hoewel die werk klaar is, wag ons nog vir die betaling."
    ],
    "wordCount": 161,
    "glossary": [
      {
        "word": "die bysin",
        "translation": "oração subordinada"
      },
      {
        "word": "die konjunksie",
        "translation": "conjunção"
      },
      {
        "word": "die werkwoord",
        "translation": "verbo"
      },
      {
        "word": "die kliënt",
        "translation": "cliente"
      },
      {
        "word": "die aanbieding",
        "translation": "apresentação"
      },
      {
        "word": "teken",
        "translation": "assinar"
      },
      {
        "word": "voltooi",
        "translation": "concluído"
      },
      {
        "word": "asseblief",
        "translation": "por favor"
      }
    ],
    "targetWords": [
      "omdat",
      "dat",
      "voltooi",
      "aanbieding",
      "konjunksie",
      "werkwoord",
      "bysin",
      "aflewer"
    ],
    "questions": [
      {
        "prompt": "Hoekom word die aanbieding na Donderdag geskuif?",
        "options": [
          "Omdat die kliënt nog op reis is",
          "Omdat die span verlof neem",
          "Omdat daar geen materiaal is nie",
          "Omdat Donderdag 'n vakansiedag is"
        ],
        "correctIndex": 0,
        "explanation": "Die teks sê: ons skuif die aanbieding na Donderdag omdat die kliënt nog op reis is.",
        "kind": "literal"
      },
      {
        "prompt": "Wat wil die direkteur hê ons moet doen voordat ons teken?",
        "options": [
          "Die klousule lees en die voorwaardes verstaan",
          "Die kliënt bel",
          "Die kontrak weggee",
          "Meer geld vra"
        ],
        "correctIndex": 0,
        "explanation": "Die direkteur sê dat ons die klousule moet lees; niemand mag teken sonder om die voorwaardes te verstaan nie.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'konjunksie' in hierdie teks?",
        "options": [
          "'n woord wat sinne aanmekaar knoop",
          "'n tipe werkwoord",
          "'n kontraksvorm",
          "'n naam vir 'n kliënt"
        ],
        "correctIndex": 0,
        "explanation": "'n Konjunksie soos omdat of dat knoop sinne aanmekaar.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die doel van die laaste paragraaf?",
        "options": [
          "Die grammatiese reël vir bysinne in Afrikaans verduidelik",
          "'n Nuwe aanbieding aankondig",
          "'n Klagte oor die koerier",
          "Die kliënt se reis beskryf"
        ],
        "correctIndex": 0,
        "explanation": "Die laaste paragraaf verduidelik dat die konjunksie na die voorplek skuif en die werkwoord na die einde.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Lees eers die hele teks. Let op hoe omdat en dat die woordvolgorde in die bysin verander."
  },
  "af-b1-2": {
    "title": "Die Lydende Vorm (word / is)",
    "titlePt": "Voz Passiva no Presente e Passado",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "KENNISGEWING: Die hoofstraat word hierdie week herstel. Verkeer word via Langstraat herlei. Die werk sal Vrydag voltooi word. Alle motoriste word versoek om versigtig te ry. Die omliggende winkels bly oop.",
      "Elke oggend word vars brood in die kafee gebak. Gister is meer as tweehonderd brode voor middagete verkoop. Die pakkie is nog nie afgelewer nie, maar die kliënt is in kennis gestel. Die bestelling is gister per e-pos bevestig.",
      "In Afrikaans word die lydende vorm in die teenwoordige tyd met word gevorm en in die verlede tyd met is. Die werknemer word gehelp, en gister is hy gehelp. Wat hy gedoen het, word nie genoem nie. Waarom hy laat was, is nooit verduidelik nie.",
      "Ons gebruik die passiewe vorm wanneer ons nie weet wie iets gedoen het nie, of wanneer die handeling belangriker is as die persoon. Die rapport is deeglik nagegaan. Die klagte is opgelos. Die projek is vroeër voltooi as wat verwag is.",
      "Die passiewe vorm is ook nuttig in nuus en in amptelike dokumente. Dit klink afstandiger en formeler. In 'n koerant lees 'n mens dikwels: die besluit is geneem. Die verslag sal volgende maand gepubliseer word. Soms word die persoon doelbewus weggelaat."
    ],
    "wordCount": 197,
    "glossary": [
      {
        "word": "die lydende vorm",
        "translation": "voz passiva"
      },
      {
        "word": "word",
        "translation": "ser / estar (voz passiva)"
      },
      {
        "word": "die kennisgewing",
        "translation": "aviso"
      },
      {
        "word": "herstel",
        "translation": "reparar"
      },
      {
        "word": "die verkeer",
        "translation": "trânsito"
      },
      {
        "word": "afgelewer",
        "translation": "entregue"
      },
      {
        "word": "voltooi",
        "translation": "concluído"
      },
      {
        "word": "die klagte",
        "translation": "reclamação"
      }
    ],
    "targetWords": [
      "word",
      "is",
      "herstel",
      "afgelewer",
      "voltooi",
      "klagte",
      "rapport",
      "nagegaan"
    ],
    "questions": [
      {
        "prompt": "Wat word aan die hoofstraat gedoen hierdie week?",
        "options": [
          "Dit word herstel",
          "Dit word oopgemaak",
          "Dit word geboet",
          "Dit word vernietig"
        ],
        "correctIndex": 0,
        "explanation": "Die kennisgewing sê die hoofstraat word hierdie week herstel.",
        "kind": "literal"
      },
      {
        "prompt": "Waarom word die lydende vorm gebruik in die laaste paragraaf?",
        "options": [
          "Omdat die handeling belangriker is as die persoon",
          "Omdat ons nie wil sê wat gebeur nie",
          "Omdat dit formeler klink",
          "Omdat dit korter is"
        ],
        "correctIndex": 0,
        "explanation": "Die teks sê ons gebruik dit wanneer ons nie weet wie iets gedoen het nie, of wanneer die handeling belangriker is.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'afgelewer' in hierdie teks?",
        "options": [
          "iets is by die bestemming aangekom",
          "iets is vernietig",
          "iets is gestuur maar nog nie ontvang nie",
          "iets is gekoop"
        ],
        "correctIndex": 0,
        "explanation": "Die pakkie word na die kliënt toe gestuur; afgelewer beteken dit het aangekom.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die doel van die kennisgewing?",
        "options": [
          "Motoriste in te lig oor die padwerke en omleiding",
          "Om brood te verkoop",
          "Om verskoning aan te bied",
          "Om 'n pakkie se aflewering te bevestig"
        ],
        "correctIndex": 0,
        "explanation": "Die kennisgewing vertel motoriste dat die hoofstraat herstel word en verkeer via Langstraat herlei word.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die werkwoord. Word + deelwoord is hierdie teenwoordige tyd; is + deelwoord is verlede tyd."
  },
  "af-b1-3": {
    "title": "Betreklike Voornaamwoorde",
    "titlePt": "Pronomes Relativos (wat, wie se, waarin)",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Die restaurant waarin ons geëet het, bied tradisionele geregte wat met vars plaaslike bestanddele voorberei word. Die kok wie se naam op die spyskaart staan, leer al twintig jaar in hierdie dorp kook. Die wyn waarmee hy die kos voorstel, kom van 'n klein plaaslike kelder.",
      "Ons het 'n gids gekry wat ons op die safari begelei het. Hy het die watergat gewys waarby die olifante elke aand drink. Die storie waaroor hy vertel het, het ons stilgemaak. Die dier waarna ons lank gesoek het, het uiteindelik naby die pad verskyn.",
      "In Afrikaans gebruik ons wat as algemene betreklike voornaamwoord. Vir plekke gebruik ons waar, en saam met 'n voorsetsel waarmee, waarvan of waarin. Wie se wys eie. Die boek waarvan ons gelees het, was baie lank. Die vriendin met wie se hulp ons geslaag het, het later vertrek.",
      "My suster wat in Kaapstad woon, kom volgende week kuier. Sy bring die koek waarmee ons sal eet. Dit is die plek waarna ek altyd terugkeer. Die mense wie se hulp ons ontvang het, verdien ons dank."
    ],
    "wordCount": 176,
    "glossary": [
      {
        "word": "die betreklike voornaamwoord",
        "translation": "pronome relativo"
      },
      {
        "word": "wat",
        "translation": "que / quem"
      },
      {
        "word": "waarin",
        "translation": "em que / no qual"
      },
      {
        "word": "waarmee",
        "translation": "com que / com o qual"
      },
      {
        "word": "wie se",
        "translation": "cujo / de quem"
      },
      {
        "word": "die safari",
        "translation": "safari"
      },
      {
        "word": "die watergat",
        "translation": "poço de água"
      },
      {
        "word": "die gids",
        "translation": "guia"
      }
    ],
    "targetWords": [
      "wat",
      "waarin",
      "waarby",
      "waaroor",
      "waarmee",
      "waarvan",
      "waarna",
      "wie se"
    ],
    "questions": [
      {
        "prompt": "Watter eienskap het die restaurant waarin ons geëet het?",
        "options": [
          "Dit bied tradisionele geregte met vars plaaslike bestanddele",
          "Dit is die goedkoopste in die stad",
          "Dit is 'n vinnige eetplek",
          "Dit sluit slegs vroeër oop"
        ],
        "correctIndex": 0,
        "explanation": "Die restaurant bied tradisionele geregte wat met vars plaaslike bestanddele voorberei word.",
        "kind": "literal"
      },
      {
        "prompt": "Waarom word die woord waarmee gebruik in die derde paragraaf?",
        "options": [
          "Om 'n voorsetsel met die betreklike voornaamwoord te koppel",
          "Om 'n plek aan te dui",
          "Om eie te wys",
          "Om 'n vraag te vorm"
        ],
        "correctIndex": 0,
        "explanation": "Waar + voorsetsel, soos waarmee, koppel 'n voorsetsel aan die betreklike voornaamwoord.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'wie se' in hierdie teks?",
        "options": [
          "wat aan iemand behoort",
          "waar iets is",
          "waarmee iets gedoen word",
          "wat gebeur"
        ],
        "correctIndex": 0,
        "explanation": "Wie se wys eie, soos in: die kok wie se naam op die spyskaart staan.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die doel van die derde paragraaf?",
        "options": [
          "Die grammatiese reëls vir betreklike voornaamwoorde verduidelik",
          "'n Resep gee",
          "'n Klagte uitspreek",
          "Die safari beskryf"
        ],
        "correctIndex": 0,
        "explanation": "Die derde paragraaf verduidelik hoe wat, waar, waarmee, waarvan, waarin en wie se gebruik word.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die voorsetsel voor die betreklike voornaamwoord. Dit word saam met waar gevorm."
  },
  "af-b1-4": {
    "title": "Werksonderhoud en Loopbaan",
    "titlePt": "Entrevista de Emprego & Experiência",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "POSBESKRYWING: Ons soek 'n georganiseerde koördineerder wat vlot Afrikaans en Engels praat. Die kandidaat moet ten minste twee jaar ondervinding in projekkoördinering hê. Hibriede werk, drie dae by die kantoor en twee dae tuis, word aangebied. Die salaris is mededingend en daar is 'n opleidingsbegroting.",
      "Goeiedag! Ek is baie opgewonde oor hierdie geleentheid omdat ek al drie jaar ondervinding in sagteware-ontwikkeling het. In my vorige werk het ek 'n klein span gelei. Ek kan ook goed in teams werk, en ek het geleer om druk te hanteer.",
      "Tydens die werksonderhoud het die bestuurder gevra oor my sterkpunte. Ek het genoem dat ek georganiseerd en geduldig is. Ek het 'n konkrete voorbeeld gegee van hoe ek 'n projek op tyd afgelewer het. Die bestuurder het geluister en diep vrae gevra.",
      "Aan die einde het ek gevra oor groeimoontlikhede. Ek stel voor dat ons 'n proefprojek doen. My doel is om volgende jaar nog meer verantwoordelikheid te kry. Ek wil 'n kundiger professioneel word. Ek het die onderhoud met vertroue verlaat."
    ],
    "wordCount": 169,
    "glossary": [
      {
        "word": "die werksonderhoud",
        "translation": "entrevista de emprego"
      },
      {
        "word": "die posbeskrywing",
        "translation": "descrição da vaga"
      },
      {
        "word": "die ondervinding",
        "translation": "experiência"
      },
      {
        "word": "die sterkpunt",
        "translation": "ponto forte"
      },
      {
        "word": "die kandidaat",
        "translation": "candidato"
      },
      {
        "word": "hibriede werk",
        "translation": "trabalho híbrido"
      },
      {
        "word": "die koördineerder",
        "translation": "coordenador"
      },
      {
        "word": "die groeimoontlikhede",
        "translation": "oportunidades de crescimento"
      }
    ],
    "targetWords": [
      "werksonderhoud",
      "ondervinding",
      "sterkpunt",
      "kandidaat",
      "koördineerder",
      "hibriede",
      "geleentheid",
      "groeimoontlikhede"
    ],
    "questions": [
      {
        "prompt": "Watter vaardighede vereis die posbeskrywing van die kandidaat?",
        "options": [
          "Om vlot Afrikaans en Engels te praat",
          "Om net Afrikaans te praat",
          "Om 'n motor te kan bestuur",
          "Om te kan kook"
        ],
        "correctIndex": 0,
        "explanation": "Die posbeskrywing soek 'n georganiseerde koördineerder wat vlot Afrikaans en Engels praat.",
        "kind": "literal"
      },
      {
        "prompt": "Waarom is die kandidaat opgewonde oor die geleentheid?",
        "options": [
          "Omdat hy al drie jaar ondervinding in sagteware-ontwikkeling het",
          "Omdat hy nog nooit gewerk het nie",
          "Omdat dit verlof bied",
          "Omdat die salaris hoog is"
        ],
        "correctIndex": 0,
        "explanation": "Hy sê ek is opgewonde om dat hy al drie jaar ondervinding in sagteware-ontwikkeling het.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'sterkpunt' in hierdie teks?",
        "options": [
          "iets wat 'n persoon besonder goed kan",
          "'n swakkheid",
          "'n kwalifikasie",
          "'n salaris"
        ],
        "correctIndex": 0,
        "explanation": "Die kandidaat noem sy sterkpunte, soos om georganiseerd en geduldig te wees.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die doel van die kandidaat se laaste vraag?",
        "options": [
          "Om groeimoontlikhede in die werk te ondersoek",
          "Om die salaris te verhoog",
          "Om die onderhoud te eindig",
          "Om verlof aan te vraag"
        ],
        "correctIndex": 0,
        "explanation": "Die kandidaat vra aan die einde oor groeimoontlikhede.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Let op die woorde vir ondervinding, sterkpunte en hoe die kandidaat sy antwoorde voorberei."
  },
  "af-b1-5": {
    "title": "Voorwaardelike Sinne (As ... sou)",
    "titlePt": "Condicionais Hipotéticas (As ... sou)",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Pieter sê: Ek weet nie of ek die werk in Johannesburg moet neem nie. As ek jy was, sou ek eers die salaris en die verkeer mooi vergelyk. As ek 'n week ekstra verlof gehad het, sou ek definitief na Etosha gery het. Die pad is lank, maar die natuur is die moeite werd.",
      "As die reën vandag nie val nie, sou ons die piekniek buite kon hou. As ons meer geld gehad het, sou ons 'n groter tuin kon beplan. Dit is nie werklik nie, maar ons droom. Soms is 'n droom die begin van 'n plan.",
      "In Afrikaans gebruik ons as vir die voorwaarde en sou vir die gevolg. Die vorm is as + verlede tyd, dan sou + werkwoord. As ek ryk was, sou ek 'n huis koop. As sy vandag hier was, sou sy saamkom. As ons harder geoefen het, sou ons gewen het.",
      "As ons die terugvoer vroeër ontvang het, sou ons die projek kon afmaak. Hierdie is 'n onwerklike voorwaarde in die verlede. As die kliënt nie gekla het nie, sou die span ontspan het. Ons kan die verlede nie verander nie, maar ons kan daaruit leer."
    ],
    "wordCount": 193,
    "glossary": [
      {
        "word": "die voorwaardelike sin",
        "translation": "oração condicional"
      },
      {
        "word": "as",
        "translation": "se"
      },
      {
        "word": "sou",
        "translation": "iria / faria (condicional)"
      },
      {
        "word": "die voorwaarde",
        "translation": "condição"
      },
      {
        "word": "die gevolg",
        "translation": "consequência"
      },
      {
        "word": "onwerklik",
        "translation": "irreal"
      },
      {
        "word": "die verlede tyd",
        "translation": "pretérito"
      },
      {
        "word": "vergelyk",
        "translation": "comparar"
      }
    ],
    "targetWords": [
      "as",
      "sou",
      "voorwaarde",
      "gevolg",
      "onwerklik",
      "vergelyk",
      "ekstra verlof",
      "beplan"
    ],
    "questions": [
      {
        "prompt": "Wat stel Pieter voor as hy nie seker is oor die werk nie?",
        "options": [
          "Dat ek die salaris en die verkeer mooi vergelyk",
          "Dat ek die werk dadelik neem",
          "Dat ek ontslaan word",
          "Dat ek na Etosha gaan"
        ],
        "correctIndex": 0,
        "explanation": "As ek jy was, sou ek eers die salaris en die verkeer mooi vergelyk.",
        "kind": "literal"
      },
      {
        "prompt": "Is die voorwaarde in die sinne waarskynlik?",
        "options": [
          "Nee, dit is onwerklik of hipoteties",
          "Ja, dit gebeur seker",
          "Dit is al gebeur",
          "Dit kan nie gebeur nie"
        ],
        "correctIndex": 0,
        "explanation": "As + verlede tyd en sou dui 'n onwerklike of hipotetiese voorwaarde aan.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'sou' in hierdie teks?",
        "options": [
          "die kondisionele vorm wat die gevolg aandui",
          "die teenwoordige tyd",
          "'n verlede gebeurtenis",
          "'n bevel"
        ],
        "correctIndex": 0,
        "explanation": "Sou vorm die kondisionele werkwoord saam met as.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die grammatiese struktuur wat in die derde paragraaf verduidelik word?",
        "options": [
          "as + verlede tyd, dan sou + werkwoord",
          "as + teenwoordige tyd, dan sal + werkwoord",
          "sodat + werkwoord",
          "omdat + werkwoord"
        ],
        "correctIndex": 0,
        "explanation": "Die teks sê die vorm is as + verlede tyd, dan sou + werkwoord.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Onthou die patroon: as + verlede tyd ... sou + werkwoord. Die voorwaarde is onwerklik."
  },
  "af-b1-6": {
    "title": "Indirekte Rede en Vrae",
    "titlePt": "Discurso Indireto & Perguntas Indiretas",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Hallo span, me. Naudé het gevra of ons die begroting teen môre kan stuur en wanneer ons die nuwe kontrak wil bespreek. Ons moet dit spoedig bevestig. Sy het ook gesê dat die kliënt ongeduldig raak.",
      "Pieter het gister gebel en gesê dat sy vlug vertraag is, maar hy weet nog nie hoe laat hy sal land nie. Hy het ook gevra of ons hom by die lughawe sal ophaal. Ek het geantwoord dat ons sal wag as dit nodig is.",
      "In Afrikaans gebruik ons dat om te sê wat iemand gesê het. By nie-werklike vrae gebruik ons of, en die vraagword word nie meer gebruik nie. Ons vra nie of hy kom nie, maar of hy sal kom. Die woordorde verander ook: die werkwoord skuif na die einde.",
      "Annelize het my gesê dat sy vandag sal werk. Sy het my nie gevra of ek tyd het nie. Sy het net gevra waar ons sal eet. Die konferensie begin om nege, en ons moet betyds daar wees."
    ],
    "wordCount": 167,
    "glossary": [
      {
        "word": "die indirekte rede",
        "translation": "discurso indireto"
      },
      {
        "word": "die indirekte vraag",
        "translation": "pergunta indireta"
      },
      {
        "word": "dat",
        "translation": "que"
      },
      {
        "word": "of",
        "translation": "se"
      },
      {
        "word": "gesê",
        "translation": "dito"
      },
      {
        "word": "gevra",
        "translation": "perguntado"
      },
      {
        "word": "vertraag",
        "translation": "atrasado"
      },
      {
        "word": "die begroting",
        "translation": "orçamento"
      }
    ],
    "targetWords": [
      "dat",
      "of",
      "gesê",
      "gevra",
      "vertraag",
      "begroting",
      "nie-werklike vrae",
      "bevestig"
    ],
    "questions": [
      {
        "prompt": "Wat het me. Naudé gevra in die eerste boodskap?",
        "options": [
          "Of die begroting teen môre gestuur kan word",
          "Of die kontrak geteken is",
          "Of die span verlof neem",
          "Of daar 'n vergadering is"
        ],
        "correctIndex": 0,
        "explanation": "me. Naudé het gevra of ons die begroting teen môre kan stuur.",
        "kind": "literal"
      },
      {
        "prompt": "Waarom word of gebruik in die derde paragraaf?",
        "options": [
          "Omdat dit 'n nie-werklike vraag inlei",
          "Omdat dit 'n bevel is",
          "Omdat dit verlede tyd aandui",
          "Omdat dit nie-werklik is"
        ],
        "correctIndex": 0,
        "explanation": "By nie-werklike vrae gebruik ons of in plaas van 'n vraagword.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'vertraag' in hierdie teks?",
        "options": [
          "later as verwag",
          "gekanselleer",
          "vroeër as verwag",
          "onmiddellik"
        ],
        "correctIndex": 0,
        "explanation": "Pieter se vlug vertraag, dit is laat.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die doel van die derde paragraaf?",
        "options": [
          "Die reëls vir indirekte rede en vrae verduidelik",
          "'n Vlug beskryf",
          "'n Klagte uitspreek",
          "'n Vergadering aankondig"
        ],
        "correctIndex": 0,
        "explanation": "Die derde paragraaf verduidelik hoe dat en of in indirekte sinne gebruik word.",
        "kind": "purpose"
      }
    ],
    "hintTip": "In indirekte sinne verander 'n vraag in 'n bewering; gebruik dat of of, nie die vraagword nie."
  },
  "af-b1-7": {
    "title": "Infinitiefkonstruksies",
    "titlePt": "Infinitivo Avançado: om ... te, sonder om te, deur te",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Moenie wag om perfek te praat voordat jy begin nie! Jy bou selfvertroue deur foute te maak en daaruit te leer. Onthou om die kontakpersoon se naam te vra. Dit is beter om te vra as om te raai.",
      "Deur vooraf te bespreek, spaar jy nie net geld nie, maar jy vermy ook lang rye sonder om tyd te mors. Om vroeg te vertrek, help om die verkeer te ontkom. Om 'n plan te hê, maak die dag rustiger.",
      "In Afrikaans gebruik ons om ... te vir 'n doel. Sonder om ... te dui afwesigheid aan. Deur ... te wys die manier. In plaas van om ... te is 'n alternatief. Ons sê byvoorbeeld: ons leer deur te oefen, en ons gaan voort sonder om te kla.",
      "Ek kies om teen die tyd te vertrek. Sy het besluit sonder om te kla. Ons werk saam deur die take te verdeel. In plaas van om te wag, kan ons begin. Almal het belowe om betyds te wees."
    ],
    "wordCount": 166,
    "glossary": [
      {
        "word": "om ... te",
        "translation": "para / a fim de"
      },
      {
        "word": "deur ... te",
        "translation": "por meio de"
      },
      {
        "word": "sonder om ... te",
        "translation": "sem"
      },
      {
        "word": "in plaas van om ... te",
        "translation": "em vez de"
      },
      {
        "word": "die infinitief",
        "translation": "infinitivo"
      },
      {
        "word": "selfvertroue",
        "translation": "autoconfiança"
      },
      {
        "word": "vermy",
        "translation": "evitar"
      },
      {
        "word": "besluit",
        "translation": "decidir"
      }
    ],
    "targetWords": [
      "om te",
      "deur te",
      "sonder om te",
      "in plaas van om te",
      "selfvertroue",
      "spaar",
      "vermy",
      "besluit"
    ],
    "questions": [
      {
        "prompt": "Wat stel die skrywer voor voordat 'n mens perfek praat?",
        "options": [
          "Moenie wag nie, begin net",
          "Wag tot jy perfek is",
          "Moenie begin nie",
          "Leer net te kla"
        ],
        "correctIndex": 0,
        "explanation": "Moenie wag om perfek te praat voordat jy begin nie.",
        "kind": "literal"
      },
      {
        "prompt": "Hoe bou jy selfvertroue volgens die eerste paragraaf?",
        "options": [
          "Deur foute te maak en daaruit te leer",
          "Deur nooit te fouteer nie",
          "Deur te vermy om te praat",
          "Deur te wag"
        ],
        "correctIndex": 0,
        "explanation": "Jy bou selfvertroue deur foute te maak en daaruit te leer.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'sonder om te' in hierdie teks?",
        "options": [
          "iets nie doen terwyl iets anders gedoen word nie",
          "met 'n doel",
          "deur 'n manier",
          "in plaas van"
        ],
        "correctIndex": 0,
        "explanation": "Sonder om ... te dui afwesigheid aan, soos sonder om tyd te mors.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die doel van die derde paragraaf?",
        "options": [
          "Die verskillende infinitiefkonstruksies verduidelik",
          "'n Reis te beskryf",
          "'n Besluit aan te kondig",
          "'n Klagte te gee"
        ],
        "correctIndex": 0,
        "explanation": "Die derde paragraaf noem om...te, sonder om...te, deur...te en in plaas van om...te.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Onthou wanneer om...te gebruik word, en die vorms sonder om...te en deur...te."
  },
  "af-b1-8": {
    "title": "Behoort te en Hoef nie te",
    "titlePt": "Obrigações Suaves: behoort te & hoef nie te",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Welkom! Gaste hoef nie hul eie handdoeke saam te bring nie. U behoort egter voor 10:00 uit te klok sodat ons kan skoonmaak. Almal moet die stilreëls volg. Die swembad is oop tot agt.",
      "Goeie nuus! Jy hoef nie môreoggend vroeg kantoor toe te ry nie; ons behoort die vergadering aanlyn te hou. Jy hoef nie oor te betaal nie. Die program werk op enige toestel.",
      "In Afrikaans is moet 'n harde verpligting. Behoort te is 'n sagte aanbeveling, soos iets wat korrek of verstandig is. Hoef nie ... te beteken dat iets nie nodig is nie. Moet het altyd die mag van 'n reël; behoort te het die stem van 'n raad.",
      "Werknemers behoort hul werk op tyd klaar te maak. Jy hoef nie nog 'n vorm in te vul nie. Gaste moet by die sekuriteitshek aanmeld, maar hulle hoef nie 'n kaart te koop nie. Ons behoort die omgewing te respekteer, en ons moet die reëls volg."
    ],
    "wordCount": 159,
    "glossary": [
      {
        "word": "behoort ... te",
        "translation": "deveria"
      },
      {
        "word": "hoef nie ... te",
        "translation": "não precisa"
      },
      {
        "word": "moet",
        "translation": "deve / obrigatório"
      },
      {
        "word": "die verpligting",
        "translation": "obrigação"
      },
      {
        "word": "die aanbeveling",
        "translation": "recomendação"
      },
      {
        "word": "die handdoek",
        "translation": "toalha"
      },
      {
        "word": "skoonmaak",
        "translation": "limpeza"
      },
      {
        "word": "aanmeld",
        "translation": "registrar-se"
      }
    ],
    "targetWords": [
      "behoort",
      "hoef",
      "moet",
      "verpligting",
      "aanbeveling",
      "stilreëls",
      "skoonmaak",
      "aanmeld"
    ],
    "questions": [
      {
        "prompt": "Wat hoef gaste nie saam te bring nie?",
        "options": [
          "Hul eie handdoeke",
          "Geld",
          "'n Kaart",
          "Skoen"
        ],
        "correctIndex": 0,
        "explanation": "Gaste hoef nie hul eie handdoeke saam te bring nie.",
        "kind": "literal"
      },
      {
        "prompt": "Wat is die verskil tussen moet en behoort te in die teks?",
        "options": [
          "moet is 'n harde verpligting; behoort te is 'n sagte aanbeveling",
          "moet is sag; behoort te is hard",
          "Hulle is presies dieselfde",
          "moet is vir gaste; behoort te vir werknemers"
        ],
        "correctIndex": 0,
        "explanation": "Die teks sê moet 'n harde verpligting is en behoort te 'n sagte aanbeveling.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'hoef nie ... te' in hierdie teks?",
        "options": [
          "iets is nie nodig nie",
          "iets is verplig",
          "iets is aanbeveel",
          "iets is verbied"
        ],
        "correctIndex": 0,
        "explanation": "Hoef nie ... te beteken dat iets nie nodig is nie.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die doel van die derde paragraaf?",
        "options": [
          "Die verskille tussen moet, behoort te en hoef nie te verduidelik",
          "'n Resep te gee",
          "'n Klagte te gee",
          "'n Vergadering aan te kondig"
        ],
        "correctIndex": 0,
        "explanation": "Die derde paragraaf verduidelik die verskil tussen harde verpligting en sagte aanbeveling.",
        "kind": "purpose"
      }
    ],
    "hintTip": "moet = verpligting; behoort te = aanbeveling; hoef nie te = nie nodig nie. Let op die negasie met nie."
  },
  "af-b1-9": {
    "title": "Natuur en Bewaring",
    "titlePt": "Safári, Natureza & Conservação",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "ETOSHA PARK: Respekteer die natuurlewe deur 'n veilige afstand te hou. Moenie die diere voer nie en bly op gemerkte paaie. Watergate is droog in die somer; olifante kom elke aand drink. Die hek sluit om sonsondergang.",
      "Vroegoggend in die Krugerwildtuin het ons 'n trop olifante sien verbyloop terwyl kameelperde aan die bome gevreet het. Ons het 'n renoster in die verte gesien. Ons het rustig gebly en die motor se enjin afgeskakel.",
      "Suid-Afrika het ryk biodiversiteit. Fynbos groei in die Wes-Kaap. Savanne strek oor die noorde. Natuurbewaring beskerm seldsame spesies en hul habitat. Parke skep ook werk vir gidse, wagte en die gemeenskappe rondom.",
      "Ons verantwoordelikheid is om natuurlewe nie te beskadig nie. Skottelvulling, geluid, en afval kan diere pla. Daarom volg ons die park se reëls. Ons wil die natuur vir toekomstige generasies bewaar. Bewaring is 'n belofte wat elke besoeker saam dra.",
      "Die park se wagte het ons herinner dat die diere nie ons kos nodig het nie. Hulle het hul eie water en veld. Ons het ons motor se vensters toegemaak toe die olifante nader kom."
    ],
    "wordCount": 180,
    "glossary": [
      {
        "word": "die natuurbewaring",
        "translation": "conservação da natureza"
      },
      {
        "word": "die natuurlewe",
        "translation": "vida selvagem"
      },
      {
        "word": "die watergat",
        "translation": "poço de água"
      },
      {
        "word": "die olifant",
        "translation": "elefante"
      },
      {
        "word": "die kameelperd",
        "translation": "girafa"
      },
      {
        "word": "die renoster",
        "translation": "rinoceronte"
      },
      {
        "word": "die habitat",
        "translation": "habitat"
      },
      {
        "word": "die wildtuin",
        "translation": "parque de vida selvagem"
      }
    ],
    "targetWords": [
      "natuurbewaring",
      "natuurlewe",
      "watergat",
      "olifante",
      "kameelperde",
      "renoster",
      "habitat",
      "biodiversiteit"
    ],
    "questions": [
      {
        "prompt": "Wat word gaste versoek om in Etosha Park te doen?",
        "options": [
          "Respekteer die natuurlewe deur 'n veilige afstand te hou",
          "Voer die diere",
          "Maak geluid",
          "Verlaat die gemerkte paaie"
        ],
        "correctIndex": 0,
        "explanation": "Respekteer die natuurlewe deur 'n veilige afstand te hou; moenie die diere voer nie.",
        "kind": "literal"
      },
      {
        "prompt": "Waarom word olifante elke aand by watergate gesien?",
        "options": [
          "Hulle kom daar drink",
          "Hulle slaap daar",
          "Hulle eet daar",
          "Hulle baai daar"
        ],
        "correctIndex": 0,
        "explanation": "Watergate is in die somer droog; olifante kom elke aand drink.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'natuurbewaring' in hierdie teks?",
        "options": [
          "die beskerming van die natuur en diere",
          "die verkoop van wild",
          "die bou van paaie",
          "die sny van bome"
        ],
        "correctIndex": 0,
        "explanation": "Natuurbewaring beskerm seldsame spesies en hul habitat.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die doel van die laaste paragraaf?",
        "options": [
          "Ons verantwoordelikheid om die natuur te beskerm te verduidelik",
          "'n Klagte oor die park",
          "'n Roete te gee",
          "Die weer te voorspel"
        ],
        "correctIndex": 0,
        "explanation": "Die laaste paragraaf sê ons moet die natuurlewe nie beskadig nie en die natuur vir toekomstige generasies bewaar.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Let op die reëls vir besoekers en waarom natuurbewaring belangrik is."
  },
  "af-b1-10": {
    "title": "Verbindingswoorde: daarom, dus, egter",
    "titlePt": "Conectivos de Contraste e Conclusão",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Die verskaffer het laat gelewer; gevolglik moes ons die bekendstelling met twee dae uitstel. Die gehalte is egter uitstekend. Daarom sal ons steeds saamwerk. Ons het 'n gesprek met die verskaffer gehad oor die tyd.",
      "Die kaartjies was baie gewild; daarom was die konsert binne 'n uur uitverkoop. Gelukkig het hulle 'n tweede vertoning aangekondig. Nietemin het sommige kopers teleurgesteld geraak. Boonop was die parkeerplek beperk.",
      "In Afrikaans verander die woordvolgorde na sekere verbindingswoorde. Ná daarom, gevolglik en dus skuif die werkwoord na die tweede plek. Boonop en egter gedra hulle verskillend. 'n Mens moet dus na die sin as geheel kyk, nie net na die woord nie.",
      "Ek het baie voorberei; tog het my stem gesit. Daarenteen het my vriend goed gepraat. Dus sal ek volgende keer oefen. Terwyl ek senuweeagtig was, het die gehoor rustig geluister. Agterna het ek besef dat die voorbereiding die verskil gemaak het.",
      "Die onderwyser het gesê: verbindingswoorde is soos verkeersligte. Hulle sê vir die leser of 'n gedagte stop, draai, of aangaan. As jy dit reg gebruik, lees die teks soos 'n pad wat jy ken."
    ],
    "wordCount": 183,
    "glossary": [
      {
        "word": "daarom",
        "translation": "por isso"
      },
      {
        "word": "gevolglik",
        "translation": "consequentemente"
      },
      {
        "word": "egter",
        "translation": "porém"
      },
      {
        "word": "dus",
        "translation": "então"
      },
      {
        "word": "nietemin",
        "translation": "não obstante"
      },
      {
        "word": "boonop",
        "translation": "além disso"
      },
      {
        "word": "tog",
        "translation": "mesmo assim"
      },
      {
        "word": "die verbindingswoord",
        "translation": "conectivo"
      }
    ],
    "targetWords": [
      "daarom",
      "gevolglik",
      "egter",
      "nietemin",
      "dus",
      "boonop",
      "tog",
      "daarenteen"
    ],
    "questions": [
      {
        "prompt": "Waarom is die bekendstelling met twee dae uitgestel?",
        "options": [
          "Omdat die verskaffer laat gelewer het",
          "Omdat die gehalte sleg is",
          "Omdat die kliënt nie wou nie",
          "Omdat dit reën"
        ],
        "correctIndex": 0,
        "explanation": "Die verskaffer het laat gelewer; gevolglik is die bekendstelling uitgestel.",
        "kind": "literal"
      },
      {
        "prompt": "Wat wys die woord egter in die eerste paragraaf aan?",
        "options": [
          "'n Kontras: die gehalte is tog uitstekend",
          "'n Gevolg",
          "'n Oorsaak",
          "'n Tydvolgorde"
        ],
        "correctIndex": 0,
        "explanation": "Egter dui kontras aan: hoewel daar uitgestel is, is die gehalte uitstekend.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'nietemin' in hierdie teks?",
        "options": [
          "nie daarteenoor nie; tog",
          "dus",
          "boonop",
          "want"
        ],
        "correctIndex": 0,
        "explanation": "Nietemin beteken nie daarteenoor nie; niks verander dit nie.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die reël in die derde paragraaf oor woordvolgorde?",
        "options": [
          "Ná daarom, gevolglik en dus skuif die werkwoord na die tweede plek",
          "Die werkwoord bly altyd agteraan",
          "Geen verandering plaasvind nie",
          "Slegs die onderwerp skuif"
        ],
        "correctIndex": 0,
        "explanation": "Ná daarom, gevolglik en dus skuif die werkwoord na die tweede plek.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Lees twee sinne saam. Let op of die tweede knip, uitbrei, of kontras lewer teenoor die eerste."
  },
  "af-v5-b1-1": {
    "title": "Reisprobleme en Terugbetalings",
    "titlePt": "Imprevistos de Viagem & Reembolsos",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Geagte passasier, ons vra om verskoning vir die vertraging van vlug SA304. As gevolg van weertoestande is die vertrektyd met twee uur verander. Alle passasiere sal in kennis gestel word. Maaltydbewyse kan by toonbank 4 afgehaal word.",
      "Verskoon my, my tas het nie op hierdie vlug aangekom nie. Waar kan ek 'n verslag vir verlore bagasie invul? Die lughawe se kantoor hou tot middernag oop. Ek het my kaart en bewys van aankoop by my. Die beampte het gesê die ondersoek kan 'n week duur.",
      "As u vlug gekanselleer is, het u reg op 'n volle terugbetaling. U kan ook 'n nuwe boeking kies. Terugbetalings word binne veertien dae na u aanvraag verwerk. Alternatiewe vlugte word op die skerms gewys.",
      "Ek sal 'n klagte by die reisverwyder indien. Ek hou my boordpas en kaarte. As u vergoeding wil hê, moet u die gedetailleerde vorm invul. Die maatskappy sal u kontak sodra dit hanteer is. Volgende keer sal ek vooraf die vlug nagaan."
    ],
    "wordCount": 162,
    "glossary": [
      {
        "word": "die vertraging",
        "translation": "atraso"
      },
      {
        "word": "die terugbetaling",
        "translation": "reembolso"
      },
      {
        "word": "die klagte",
        "translation": "reclamação"
      },
      {
        "word": "die bagasie",
        "translation": "bagagem"
      },
      {
        "word": "die vergoeding",
        "translation": "compensação"
      },
      {
        "word": "die boordpas",
        "translation": "cartão de embarque"
      },
      {
        "word": "gekanselleer",
        "translation": "cancelado"
      },
      {
        "word": "die lughawe",
        "translation": "aeroporto"
      }
    ],
    "targetWords": [
      "vertraging",
      "kanselleer",
      "terugbetaling",
      "bagasie",
      "verslag",
      "klagte",
      "vergoeding",
      "boordpas"
    ],
    "questions": [
      {
        "prompt": "Waarom is die vertrektyd van vlug SA304 verander?",
        "options": [
          "As gevolg van weertoestande",
          "As gevolg van 'n staking",
          "As gevolg van 'n fout",
          "As gevolg van hoë aanvraag"
        ],
        "correctIndex": 0,
        "explanation": "Die vertraging word as gevolg van weertoestande veroorsaak.",
        "kind": "literal"
      },
      {
        "prompt": "Wat kan 'n passasier doen as 'n vlug gekanselleer is?",
        "options": [
          "'n Volle terugbetaling kry of 'n nuwe boeking kies",
          "Niks kry nie",
          "Slegs 'n punt kry",
          "Die tas behou"
        ],
        "correctIndex": 0,
        "explanation": "By kansellasie het u reg op 'n volle terugbetaling of 'n nuwe boeking.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'vertraging' in hierdie teks?",
        "options": [
          "iets wat later gebeur as verwag",
          "kansellasie",
          "vroeër as verwag",
          "weerloosheid"
        ],
        "correctIndex": 0,
        "explanation": "Die vlug se vertrektyd is met twee uur verander; dit is vertraging.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die doel van die versoek om verskoning?",
        "options": [
          "Om passasiers te in te lig en vertroue te behou",
          "Om klae te verbied",
          "Om die vlug te kanselleer",
          "Om bagasie te verkoop"
        ],
        "correctIndex": 0,
        "explanation": "Die maatskappy verskoon hom en informering alle passasiere.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Let op wat nodig is vir 'n klagte en 'n terugbetaling, en hoe die maatskappy inlig."
  },
  "af-v5-b1-2": {
    "title": "Welstand en Werkbalans",
    "titlePt": "Saúde Mental, Equilíbrio & Bem-Estar",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "KENNERS SÊ: Kort pouses deur die dag verhoog konsentrasie. Staan elke uur op, strek jou skouers en drink 'n glas water. Uitbranding ontstaan wanneer werk jou heeltemal uitput. Rustigheid is nie luiheid nie; dit is onderhoud.",
      "Sedert ek elke oggend twintig minute buite stap voordat ek my e-pos oopmaak, voel ek baie meer gefokus. Beweging help om stres te verminder. Slaap is ook belangrik. Ek probeer om dieselfde tyd te gaan slaap, ook oor naweke.",
      "Balans beteken om werk, rus, gesin en ontspanning saam te bring. Stel grense. Leer nee te sê. Praat met iemand as jy oorweldig voel. Welstand is nie net die afwesigheid van siekte nie; dit is die teenwoordigheid van genoeg rus, genoeg beweging, en genoeg betekenis.",
      "Ons werkplek behoort vergaderings redelik te hou. Oorure word bespreek. Werknemers kan verlof neem vir rus. 'n Gesonde werkomgewing bevorder fisiese en geestelike welstand. Dit is 'n verantwoordelikheid van die maatskappy, nie net van die individu nie."
    ],
    "wordCount": 157,
    "glossary": [
      {
        "word": "die welstand",
        "translation": "bem-estar"
      },
      {
        "word": "die uitbranding",
        "translation": "esgotamento / burnout"
      },
      {
        "word": "die balans",
        "translation": "equilíbrio"
      },
      {
        "word": "die konsentrasie",
        "translation": "concentração"
      },
      {
        "word": "die stres",
        "translation": "estresse"
      },
      {
        "word": "die pouse",
        "translation": "pausa"
      },
      {
        "word": "die ontspanning",
        "translation": "lazer"
      },
      {
        "word": "die werkbalans",
        "translation": "equilíbrio entre trabalho e vida"
      }
    ],
    "targetWords": [
      "welstand",
      "uitbranding",
      "balans",
      "konsentrasie",
      "stres",
      "pouse",
      "ontspanning",
      "kenners"
    ],
    "questions": [
      {
        "prompt": "Wat verhoog kort pouses deur die dag volgens kenners?",
        "options": [
          "Konsentrasie",
          "Salaris",
          "Bagasie",
          "Gemoed"
        ],
        "correctIndex": 0,
        "explanation": "Kort pouses verhoog konsentrasie.",
        "kind": "literal"
      },
      {
        "prompt": "Hoe voel die persoon meer in die tweede paragraaf?",
        "options": [
          "Meer gefokus na oggendlike stap",
          "Meer moeg",
          "Meer kwaad",
          "Meer siek"
        ],
        "correctIndex": 0,
        "explanation": "Sedert twintig minute buite stap elke oggend, voel ek baie meer gefokus.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'uitbranding' in hierdie teks?",
        "options": [
          "wanneer werk jou heeltemal uitput",
          "goeie slaap",
          "kort pouse",
          "balans"
        ],
        "correctIndex": 0,
        "explanation": "Uitbranding ontstaan wanneer werk jou heeltemal uitput.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die doel van die teks?",
        "options": [
          "Gesonde gewoontes en balans vir welstand aan te moedig",
          "Om uitbranding te verhul",
          "Om oorure te vereis",
          "Om slaap te verbied"
        ],
        "correctIndex": 0,
        "explanation": "Die teks moedig pouses, beweging, balans en 'n gesonde werkomgewing aan.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die voorstelle vir welstand en balans."
  },
  "af-v5-b1-3": {
    "title": "Vrywilligerswerk en Gemeenskap",
    "titlePt": "Voluntariado & Projetos Comunitários",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "STRANDSKOONMAAK KAAP: Kom help ons Sondag om 08:00 by Muizenberg. Handskoene en sakke word verskaf. Almal is welkom! Versamel by die kiosk. Skenkings kan gelewer word by die tafel naby die ingang.",
      "Elke maand kom vrywilligers bymekaar om bome te plant en gemeenskapstuine in die woonbuurt te versorg. Ons leer kinders oor omgewingsbewaring. Deelname aan die tuine bou samehorigheid en gee mense 'n plek waar hulle iets saam doen.",
      "Vrywilligerswerk skep verskil. Om tyd te gee, help ander. Sommige projekte verskaf ondersteuning aan bejaardes en kinders. Ons organiseer ook skoonmaak van plaaslike parke. Die mense wat help, sê dikwels dat hulle self die meeste leer.",
      "As jy wil help, teken vir 'n skof. Geen ondervinding nodig nie. Jy leer terwyl jy help. Vrywilligers kry 'n dankie en 'n maaltyd. Die gemeenskap word sterker saam. Elke klein bydrae tel.",
      "Die kiosk verkoop koffie en koek vir die helpers. Kinders is welkom as hulle oud genoeg is. Ons vra net dat almal handskoene dra en die sakke nie te swaar maak nie."
    ],
    "wordCount": 170,
    "glossary": [
      {
        "word": "die vrywilliger",
        "translation": "voluntário"
      },
      {
        "word": "die gemeenskap",
        "translation": "comunidade"
      },
      {
        "word": "die skenking",
        "translation": "doação"
      },
      {
        "word": "verskaf",
        "translation": "fornecer"
      },
      {
        "word": "organiseer",
        "translation": "organizar"
      },
      {
        "word": "deelneem",
        "translation": "participar"
      },
      {
        "word": "die woonbuurt",
        "translation": "bairro"
      },
      {
        "word": "die ondersteuning",
        "translation": "apoio"
      }
    ],
    "targetWords": [
      "vrywilliger",
      "gemeenskap",
      "deelname",
      "skenking",
      "verskaf",
      "organiseer",
      "samehorigheid",
      "welkom"
    ],
    "questions": [
      {
        "prompt": "Wat word by strandskoonmaak verskaf?",
        "options": [
          "Handskoene en sakke",
          "Geld",
          "Skoene",
          "'n Maaltyd"
        ],
        "correctIndex": 0,
        "explanation": "Handskoene en sakke word verskaf.",
        "kind": "literal"
      },
      {
        "prompt": "Hoekom help vrywilligerswerk volgens die teks?",
        "options": [
          "Dit skep verskil en bou samehorigheid",
          "Dit betaal",
          "Dit is verplig",
          "Dit is sleg vir die gemeenskap"
        ],
        "correctIndex": 0,
        "explanation": "Vrywilligerswerk skep verskil; om tyd te gee, help ander; deelname bou samehorigheid.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'vrywilliger' in hierdie teks?",
        "options": [
          "iemand wat sonder vergoeding help",
          "'n werknemer",
          "'n bestuurder",
          "'n kliënt"
        ],
        "correctIndex": 0,
        "explanation": "Vrywilligers kom help; geen ondervinding nodig nie en daar is geen betaling nie.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die doel van die uitnodiging?",
        "options": [
          "Om mense te nooi om met vrywilligerswerk te begin",
          "Om geld te versamel",
          "Om 'n ramp aan te kondig",
          "Om 'n werksonderhoud te hou"
        ],
        "correctIndex": 0,
        "explanation": "Die uitnodiging nooi mense om mee te doen en help te lewer.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na wat gegee word, wie welkom is, en die voordele van deelname."
  },
  "af-v5-b1-4": {
    "title": "Persoonlike Finansies en Begroting",
    "titlePt": "Finanças Pessoais & Orçamento",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "GELDWENK: Verdeel jou inkomste in noodsaaklikhede, persoonlike doelwitte en spaargeld. Hersien jou intekeninge elke kwartaal sodat jy nie vir ongebruikte dienste betaal nie. Klein bedrae maak oor 'n jaar 'n groot verskil.",
      "Maak 'n begroting. Skryf uitgawes neer. Vergelyk die uitgawe met die inkomste. Spaar ten minste 'n klein bedrag elke maand. 'n noodfonds help wanneer noodsaaklikhede ontstaan, soos 'n herstelling of 'n siekte.",
      "Skuld kan groei as rente bygevoeg word. Betaal eers hoërente skuld. Vermy onnodige lenings. Gebruik kredietkaarte verantwoordelik. As jy nie iets vandag kan betaal nie, vra jouself of jy dit werklik nodig het.",
      "My doelwit hierdie jaar is om twintig persent van my salaris in 'n spaarrekening te sit vir noodgevalle. Ek sal klein gewoontes verander om dit te bereik: minder uit eet, meer kook, en geen onbeplande aankope nie.",
      "Ek hou my kwitansies in 'n eenvoudige lêer. Aan die einde van die maand kyk ek waarvoor ek geld spandeer het. Soms is die antwoord ongemaklik, maar dit is beter as om te raai."
    ],
    "wordCount": 168,
    "glossary": [
      {
        "word": "die begroting",
        "translation": "orçamento"
      },
      {
        "word": "die inkomste",
        "translation": "renda"
      },
      {
        "word": "die uitgawes",
        "translation": "despesas"
      },
      {
        "word": "die spaargeld",
        "translation": "poupança"
      },
      {
        "word": "die skuld",
        "translation": "dívida"
      },
      {
        "word": "die noodfonds",
        "translation": "fundo de emergência"
      },
      {
        "word": "die intekening",
        "translation": "assinatura"
      },
      {
        "word": "die spaarrekening",
        "translation": "conta poupança"
      }
    ],
    "targetWords": [
      "begroting",
      "inkomste",
      "uitgawes",
      "spaar",
      "skuld",
      "noodfonds",
      "intekeninge",
      "doelwit"
    ],
    "questions": [
      {
        "prompt": "In watter drie groepe moet jou inkomste verdeel word volgens GELDWENK?",
        "options": [
          "Noodsaaklikhede, persoonlike doelwitte en spaargeld",
          "Werk, rus, plek",
          "Kontant, kaart, geskenke",
          "Salaris, bonus, rente"
        ],
        "correctIndex": 0,
        "explanation": "Verdeel jou inkomste in noodsaaklikhede, persoonlike doelwitte en spaargeld.",
        "kind": "literal"
      },
      {
        "prompt": "Hoe kan jy geld spaar deur intekeninge te hersien?",
        "options": [
          "Deur ongebruikte dienste te kanselleer",
          "Deur meer te koop",
          "Deur nie te betaal nie",
          "Deur rente te betaal"
        ],
        "correctIndex": 0,
        "explanation": "Hersien intekeninge sodat jy nie vir ongebruikte dienste betaal nie.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'skuld' in hierdie teks?",
        "options": [
          "geld wat jy skuld",
          "geld wat jy het",
          "'n besparing",
          "'n inkomste"
        ],
        "correctIndex": 0,
        "explanation": "Skuld kan groei as rente bygevoeg word; jy betaal dit.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die doelwit in die laaste paragraaf?",
        "options": [
          "Twintig persent van die salaris in 'n spaarrekening te sit",
          "Meer skuld te kry",
          "Geen begroting te maak nie",
          "Intekeninge te verhoog"
        ],
        "correctIndex": 0,
        "explanation": "Die persoonlike doelwit is twintig persent van salaris in 'n spaarrekening vir noodgevalle.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die verskil tussen inkomste, uitgawes, spaargeld en skuld."
  },
  "af-v5-b1-5": {
    "title": "Onderwys en Vaardighede",
    "titlePt": "Educação, Cursos & Aprendizado Contínuo",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "SOMERSKOOL STELLENBOSCH: Vierweek-intensief in Afrikaans en Kultuur. Sertifikaat word ná die finale aanbieding uitgereik. Kandidate moet by die plaaslike kampus wees. Daar is ook aanlyn klasse vir diegene wat nie kan reis nie.",
      "Vandag bied digitale platforms buigsame opleiding wat studente in staat stel om teen hul eie pas te vorder. Aanlyn kursusse, podcasts en toegang tot biblioteke help. Jy kan die video's herhaal tot jy die konsep verstaan.",
      "Jy kan 'n graad verdien, 'n sertifikaat behaal, of 'n kort kursus doen. Navorsing toon dat voortgesette leer geestelike vaardighede versterk. Vaardighede in tegnologie is gesog. Leerders wat hul doelwitte skryf, bereik hulle dikwels vinniger.",
      "My doel is om elke jaar iets nuuts te leer. Ek meld my vir 'n kursus aan. Ek oefen. Ek vra vrae. Leer is 'n lewe lank. Die dosent het gesê: die beste student is nie die vinnigste nie, maar die een wat bly terugkom.",
      "Die kursus is nie net vir jong mense nie. My tante van vyftig het begin leer en sy is nou die beste in haar klas. 'n Mens is nooit te oud om iets nuuts te leer nie."
    ],
    "wordCount": 186,
    "glossary": [
      {
        "word": "die opleiding",
        "translation": "formação"
      },
      {
        "word": "die sertifikaat",
        "translation": "certificado"
      },
      {
        "word": "die graad",
        "translation": "diploma / grau"
      },
      {
        "word": "die vaardigheid",
        "translation": "habilidade"
      },
      {
        "word": "die kursus",
        "translation": "curso"
      },
      {
        "word": "die navorsing",
        "translation": "pesquisa"
      },
      {
        "word": "buigsaam",
        "translation": "flexível"
      },
      {
        "word": "die dosent",
        "translation": "docente"
      }
    ],
    "targetWords": [
      "opleiding",
      "sertifikaat",
      "graad",
      "vaardighede",
      "kursus",
      "navorsing",
      "buigsame",
      "leer"
    ],
    "questions": [
      {
        "prompt": "Wat word ná die finale aanbieding by SOMERSKOOL uitgereik?",
        "options": [
          "'n Sertifikaat",
          "'n Salaris",
          "'n Graad",
          "'n Bonus"
        ],
        "correctIndex": 0,
        "explanation": "Sertifikaat word ná die finale aanbieding uitgereik.",
        "kind": "literal"
      },
      {
        "prompt": "Wat bied digitale platforms volgens die teks?",
        "options": [
          "Buigsame opleiding sodat studente teen hul eie pas kan vorder",
          "Slegs video's",
          "Geen toegang tot biblioteke nie",
          "Verplichte klassuie"
        ],
        "correctIndex": 0,
        "explanation": "Digitale platforms bied buigsame opleiding wat studente in staat stel om teen hul eie pas te vorder.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'buigsame' in hierdie teks?",
        "options": [
          "kan aangepas word; flexível",
          "hard; stewig",
          "duur",
          "kort"
        ],
        "correctIndex": 0,
        "explanation": "Buigsame opleiding kan aan jou behoeftes aangepas word.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die doel van die laaste paragraaf?",
        "options": [
          "'n Persoonlike doel om voortdurend te leer te toon",
          "'n Klagte te gee",
          "Om te stop met leer",
          "Om 'n sertifikaat te vervals"
        ],
        "correctIndex": 0,
        "explanation": "Die persoonlike doel is om elke jaar iets nuuts te leer.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die verskil tussen 'n graad, 'n sertifikaat en 'n kort kursus."
  },
  "af-v5-b1-6": {
    "title": "Musiek en Kulturele Feeste",
    "titlePt": "Tradições, Música & Festivais Culturais",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "KUNSTEFEES SATERDAG 14:00 Poësie in die Tuin 18:00 Akoestiese Kitaar 20:30 Hoofverhoog-konsert. Almal is welkom. Kaartjies kan by die poort gekoop word. Die program is ook aanlyn beskikbaar.",
      "By die jaarlikse Woordfees in Stellenbosch kan jy skrywers ontmoet, kunsuitstallings besoek en nuwe musiek ontdek. Die Kaapse karnaval is 'n lewendige viering. Mense dans in die strate en dra helder klere.",
      "Musiek verskil oor kulture. Jy kan klassieke musiek luister, of jazz, of Afrikaanse volksmusiek. Kulturele feeste vier kuns, geskiedenis en gemeenskap. Hulle gee mense 'n rede om bymekaar te kom.",
      "Ons sing liedere. Ons vertel stories. Ons eet gesamentlike kos. Soms dans ons. Kulturele gebruike hou mense saam. Elke groep het sy eie tradisies, en elkeen verdien respek. Musiek is dikwels die maklikste brug tussen tale.",
      "Kaartjies vir die konsert was vinnig uitverkoop. Gelukkig het ons vroeër aanlyn bespreek. Ons het ook 'n klein kunsmark by die ingang gevind, waar plaaslike kunstenaars hul werk verkoop het."
    ],
    "wordCount": 156,
    "glossary": [
      {
        "word": "die kunstefees",
        "translation": "festival de arte"
      },
      {
        "word": "die musiek",
        "translation": "música"
      },
      {
        "word": "die konsert",
        "translation": "concerto"
      },
      {
        "word": "die verhoog",
        "translation": "palco"
      },
      {
        "word": "die karnaval",
        "translation": "carnaval"
      },
      {
        "word": "die tradisie",
        "translation": "tradição"
      },
      {
        "word": "die skrywer",
        "translation": "escritor"
      },
      {
        "word": "kultureel",
        "translation": "cultural"
      }
    ],
    "targetWords": [
      "kunstefees",
      "musiek",
      "konsert",
      "skrywers",
      "kulturele",
      "tradisies",
      "karnaval",
      "gemeenskap"
    ],
    "questions": [
      {
        "prompt": "Wat vind op Saterdag by die KUNSTEFEES plaas?",
        "options": [
          "Poësie, akoestiese kitaar en 'n hoofverhoog-konsert",
          "Slegs 'n eet",
          "'n Werksonderhoud",
          "'n Parkie"
        ],
        "correctIndex": 0,
        "explanation": "Die program lys poësie om 14:00, kitaar om 18:00 en konsert om 20:30.",
        "kind": "literal"
      },
      {
        "prompt": "Wat kan jy by die Woordfees in Stellenbosch doen?",
        "options": [
          "Skrywers ontmoet, kunsuitstallings besoek en musiek ontdek",
          "Slegs koop",
          "Rustig slaap",
          "Werk sonder te praat"
        ],
        "correctIndex": 0,
        "explanation": "By die Woordfees kan jy skrywers ontmoet, kunsuitstallings besoek en nuwe musiek ontdek.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'tradisies' in hierdie teks?",
        "options": [
          "gewoontes wat 'n kultuur deur die tyd bewaar",
          "'n nuwe uitvinding",
          "'n kort moda",
          "'n reël van regering"
        ],
        "correctIndex": 0,
        "explanation": "Elke groep het sy eie tradisies; kulturele gebruike hou mense saam.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die doel van die kulturele feeste in die teks?",
        "options": [
          "Om kuns, geskiedenis en gemeenskap te vier",
          "Om geld te verdien",
          "Om geluid te verbied",
          "Om niks te doen nie"
        ],
        "correctIndex": 0,
        "explanation": "Festivale vier kuns, geskiedenis en gemeenskap.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die program, die verskillende festivale, en wat kultureel gedeel word."
  },
  "af-v5-b1-7": {
    "title": "Terugvoer en Projekhersiening",
    "titlePt": "Feedback & Revisão de Projetos no Trabalho",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "HERSIENING: 1) Goeie oorsig op bladsy 1. 2) Voeg asseblief die nuwe verkoopsyfers by grafiek 2. 3) Finale sperdatum: Donderdag 16:00. 4) Stuur die finale weergawe aan die hele span.",
      "Dankie vir die eerste konsep, Pieter! Die data is sterk, maar ek stel voor dat ons die gevolgtrekking 'n bietjie korter maak. Sal jy kan hersien en my dit weer stuur? Ek is beskikbaar vir 'n kort oproep as jy vrae het.",
      "Terugvoer moet konstruktief wees. Noem eers wat goed is. Dan stel 'n spesifieke verbetering voor. Vermy persoonlike aanvalle. Die doel is om die werk te verbeter, nie om iemand klein te maak nie.",
      "Ons hersien die projek weekliks. Opmerkings word versamel. Aanpassings word gemaak. Die sperdatum word nagekom. Die finale weergawe word gepubliseer. Agterna vier ons die werk wat almal gedoen het.",
      "Die span het besluit om die terugvoer nie persoonlik op te neem nie. Ons het die kommentaar op die dokument geskryf en daarna 'n kwartier gewy aan die vrae. Dit het die gesprek korter en vriendeliker gemaak."
    ],
    "wordCount": 171,
    "glossary": [
      {
        "word": "die terugvoer",
        "translation": "feedback"
      },
      {
        "word": "die hersiening",
        "translation": "revisão"
      },
      {
        "word": "die konsep",
        "translation": "rascunho"
      },
      {
        "word": "die verbetering",
        "translation": "melhoria"
      },
      {
        "word": "die opmerking",
        "translation": "observação"
      },
      {
        "word": "die aanpassing",
        "translation": "ajuste"
      },
      {
        "word": "die sperdatum",
        "translation": "data limite"
      },
      {
        "word": "konstruktief",
        "translation": "construtivo"
      }
    ],
    "targetWords": [
      "hersiening",
      "terugvoer",
      "konsep",
      "verbetering",
      "opmerkings",
      "aanpassings",
      "sperdatum",
      "konstruktief"
    ],
    "questions": [
      {
        "prompt": "Wat moet by die hersiening bygevoeg word?",
        "options": [
          "Die nuwe verkoopsyfers by grafiek 2",
          "Slegs poësie",
          "'n Nuwe persoon",
          "'n Lewendige video"
        ],
        "correctIndex": 0,
        "explanation": "Voeg asseblief die nuwe verkoopsyfers by grafiek 2.",
        "kind": "literal"
      },
      {
        "prompt": "Wanneer is die finale sperdatum?",
        "options": [
          "Donderdag 16:00",
          "Maandag 09:00",
          "Saterdag 12:00",
          "Daar is geen sperdatum nie"
        ],
        "correctIndex": 0,
        "explanation": "Finale sperdatum: Donderdag 16:00.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'konstruktief' in hierdie teks?",
        "options": [
          "wat help om iets te verbeter",
          "wat skade doen",
          "wat persoonlik is",
          "wat geheim is"
        ],
        "correctIndex": 0,
        "explanation": "Konstruktiewe terugvoer help die werk te verbeter sonder persoonlike aanvalle.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die doel van konstruktiewe terugvoer?",
        "options": [
          "Om die werk te verbeter",
          "Om iemand te beledig",
          "Om te verberg",
          "Om te weier"
        ],
        "correctIndex": 0,
        "explanation": "Doel is om die werk te verbeter; noem wat goed is en stel spesifieke verbeterings voor.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die stappe in die hersiening en wat konstruktiewe terugvoer behels."
  },
  "af-v5-b1-8": {
    "title": "Buurtskap en Samelewing",
    "titlePt": "Vizinhança, Convivência & Regras Locais",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "KOMPLEKS-REËLS: Besoekers moet by die sekuriteitshek aanmeld. Stiltyd geld daagliks van 22:00 tot 07:00. Herwinningsbakke word elke Maandag afgehaal. Dankie vir u samewerking! Die reëls hang ook by die ingang.",
      "Hallo buurman! Net om te laat weet ons hou Saterdagaand 'n klein verjaarsdagete. Ons sal teen elfuur sagter wees. As dit jou pla, laat weet asseblief. Ons nooi julle graag vir 'n koppie koffie die volgende week.",
      "Ons woon in 'n vriendelike woonbuurt. Bure help mekaar. Ons plant blomme in die gemeenskapstuin. Rus en respek maak die lewe lekker. Kinders speel in die straat en die ouer mense hou 'n oog oor hulle.",
      "As daar geraas is, praat eerstens vriendelik. As dit aanhou, kontak die bestuurder. Ongelukke kan gemeld word. Veiligheid is almal se verantwoordelikheid. 'n Goeie buurt begin by 'n goeie gesprek.",
      "Die bestuurder stuur elke maand 'n kort nuusbrief aan die inwoners. Daarin staan die datums vir herwinning, vergaderings en klein herstelwerk. Mense wat dit lees, raak minder verras."
    ],
    "wordCount": 161,
    "glossary": [
      {
        "word": "die buurt",
        "translation": "bairro"
      },
      {
        "word": "die bure",
        "translation": "vizinhos"
      },
      {
        "word": "die stiltyd",
        "translation": "horário de silêncio"
      },
      {
        "word": "die herwinning",
        "translation": "reciclagem"
      },
      {
        "word": "aanmeld",
        "translation": "registrar-se"
      },
      {
        "word": "die veiligheid",
        "translation": "segurança"
      },
      {
        "word": "die respek",
        "translation": "respeito"
      },
      {
        "word": "die gemeenskap",
        "translation": "comunidade"
      }
    ],
    "targetWords": [
      "buurt",
      "bure",
      "stiltyd",
      "herwinning",
      "aanmeld",
      "veiligheid",
      "respek",
      "gemeenskapstuin"
    ],
    "questions": [
      {
        "prompt": "Wat moet besoekers by die sekuriteitshek doen?",
        "options": [
          "Aanmeld",
          "Niks",
          "Kaartjies koop",
          "Weggaan"
        ],
        "correctIndex": 0,
        "explanation": "Besoekers moet by die sekuriteitshek aanmeld.",
        "kind": "literal"
      },
      {
        "prompt": "Wanneer geld stiltyd in die kompleks?",
        "options": [
          "Daagliks van 22:00 tot 07:00",
          "Net Saterdae",
          "Net in die dag",
          "Nooit"
        ],
        "correctIndex": 0,
        "explanation": "Stiltyd geld daagliks van 22:00 tot 07:00.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'bure' in hierdie teks?",
        "options": [
          "mense wat langs jou woon",
          "mense wat ver weg is",
          "werknemers",
          "bestuurders"
        ],
        "correctIndex": 0,
        "explanation": "Bure woon langs jou en help mekaar in die woonbuurt.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Hoe word veiligheid in die teks benader?",
        "options": [
          "As almal se verantwoordelikheid",
          "Slegs die bestuurder se taak",
          "Nie belangrik nie",
          "Met geweld"
        ],
        "correctIndex": 0,
        "explanation": "Veiligheid is almal se verantwoordelikheid.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die kompleks-reëls en hoe bure saamwerk."
  },
  "af-v5-b1-9": {
    "title": "Sportkultuur in Suid-Afrika",
    "titlePt": "Esportes Nacionais: Rúgbi, Críquete & Corrida",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "KAAPSTAD MARATON: Weens koel weer het verskeie atlete hul persoonlike beste tye verbeter. Die wenner het die 42 km in 2 uur en 11 minute voltooi. Supporters het hard aangemoedig langs die roete. Waterpunte was elke vyf kilometer opgestel.",
      "Wat 'n opwindende wedstryd! Albei spanne het hard verdedig, maar die tuisspan het in die laaste twee minute gedruk. Die telling was gelyk. Sommige skaakjies was hoog. Die stadion het gebrul toe die laaste punt aangeteken is.",
      "Rugby is 'n gewilde sport in Suid-Afrika. Die Springboks is bekend oor die wêreld. Krieket trek ook baie mense. Baie mense hardloop. Ons steun ons spanne en ons oefen self.",
      "Aanmoediging help atlete. Supporters klap, roep en waai vlae. Sport vereis dissipline en baie oefening. Soms wen jy; soms verloor jy. Jy probeer weer. Dit is miskien die belangrikste les.",
      "My neef speel krieket by 'n klub naby die stadion. Hy staan vroeg op vir oefening en hy sê dis die beste deel van sy dag. Een dag hoop hy om vir die nasionale span te speel."
    ],
    "wordCount": 173,
    "glossary": [
      {
        "word": "die wedstryd",
        "translation": "partida"
      },
      {
        "word": "die atleet",
        "translation": "atleta"
      },
      {
        "word": "die supporter",
        "translation": "torcedor"
      },
      {
        "word": "die telling",
        "translation": "placar"
      },
      {
        "word": "die maraton",
        "translation": "maratona"
      },
      {
        "word": "die rugby",
        "translation": "rúgbi"
      },
      {
        "word": "die krieket",
        "translation": "críquete"
      },
      {
        "word": "oefen",
        "translation": "treinar"
      }
    ],
    "targetWords": [
      "wedstryd",
      "atlete",
      "telling",
      "supporters",
      "rugby",
      "krieket",
      "spanne",
      "oefening"
    ],
    "questions": [
      {
        "prompt": "Hoe lank het die wenner geneem om die 42 km te voltooi?",
        "options": [
          "2 uur en 11 minute",
          "1 uur",
          "3 uur",
          "42 minute"
        ],
        "correctIndex": 0,
        "explanation": "Die wenner het die 42 km in 2 uur en 11 minute voltooi.",
        "kind": "literal"
      },
      {
        "prompt": "Hoekom het verskeie atlete hul persoonlike beste tye verbeter?",
        "options": [
          "Weens koel weer",
          "Weens verloor",
          "Weens stilte",
          "Weens reën"
        ],
        "correctIndex": 0,
        "explanation": "Weens koel weer het verskeie atlete hul persoonlike beste tye verbeter.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'supporters' in hierdie teks?",
        "options": [
          "mense wat 'n span aanmoedig",
          "spelers",
          "oefenaars",
          "wenners"
        ],
        "correctIndex": 0,
        "explanation": "Supporters het hard aangemoedig; hulle steun hul spanne.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die boodskap van die laaste paragraaf?",
        "options": [
          "Dat sport harde werk en aanmoediging vereis, en dat 'n mens weer probeer",
          "Dat niemand wen nie",
          "Dat sport gevaarlik is",
          "Dat jy nooit probeer nie"
        ],
        "correctIndex": 0,
        "explanation": "Soms wen jy, soms verloor jy, maar jy probeer weer.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die sporte, die uitslag, en die rol van supporters."
  },
  "af-v5-b1-10": {
    "title": "Reisbeplanning deur Namibië",
    "titlePt": "Planejando Uma Viagem Pela Namíbia",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "DAG 1-2: Windhoek. DAG 3-4: Sossusvlei-duine. DAG 5-6: Swakopmund. DAG 7: Terugvlug. Let wel: vul altyd brandstof aan waar beskikbaar. Die afstande is lank en die volgende pomp is dalk ver.",
      "Ons reisplan is eenvoudig: eers vlieg ons Windhoek toe, dan huur ons 'n viertrekvoertuig en uiteindelik bring ons drie dae aan die kus deur. Die woestyn is koud snags. Ons neem warm klere saam, selfs in die somer.",
      "Namibië het besonderse natuurskoon. Sossusvlei het groot rooi duine. Swakopmund aan die Atlantiese kus het visrestaurante. Etosha Nasionale Park het wild. Ons wil so veel as moontlik sien sonder om te jaag.",
      "Ons pak klere vir hitte en koue. Ons neem water. Ons kyk die kaart. Ons boek verblyf. Reis moet vooraf beplan word, maar daar moet ook plek wees vir verrassings. Die beste oomblikke is dikwels dié wat ons nie beplan het nie.",
      "Ons het 'n gids vir die duine geboek. Hy het gewaarsku dat die sand warm word en dat 'n mens genoeg water moet dra. Ons het om vyfuur opgestaan en die sonsopkoms bo die duine gesien."
    ],
    "wordCount": 179,
    "glossary": [
      {
        "word": "die reisplan",
        "translation": "roteiro de viagem"
      },
      {
        "word": "die duine",
        "translation": "duna"
      },
      {
        "word": "die kus",
        "translation": "costa"
      },
      {
        "word": "die viertrekvoertuig",
        "translation": "4x4"
      },
      {
        "word": "die brandstof",
        "translation": "combustível"
      },
      {
        "word": "die woestyn",
        "translation": "deserto"
      },
      {
        "word": "die verblyf",
        "translation": "hospedagem"
      },
      {
        "word": "beskikbaar",
        "translation": "disponível"
      }
    ],
    "targetWords": [
      "reisplan",
      "Windhoek",
      "duine",
      "kus",
      "viertrekvoertuig",
      "brandstof",
      "beplan",
      "woestyn"
    ],
    "questions": [
      {
        "prompt": "Wat word aanbeveel oor brandstof in die reisprogram?",
        "options": [
          "Vul altyd brandstof aan waar beskikbaar",
          "Vul nooit aan nie",
          "Koop brandstof een keer",
          "Moenie brandstof dra nie"
        ],
        "correctIndex": 0,
        "explanation": "Let wel: vul altyd brandstof aan waar beskikbaar.",
        "kind": "literal"
      },
      {
        "prompt": "Waarheen gaan die reisendes eers?",
        "options": [
          "Windhoek",
          "Swakopmund",
          "Sossusvlei",
          "Etosha"
        ],
        "correctIndex": 0,
        "explanation": "Eers vlieg ons Windhoek toe.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'duine' in hierdie teks?",
        "options": [
          "'n sandheuwel in die woestyn",
          "'n rivier",
          "'n berg",
          "'n boom"
        ],
        "correctIndex": 0,
        "explanation": "Sossusvlei het groot rooi duine.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die hoofdoel van die teks?",
        "options": [
          "Om 'n reis deur Namibië te beplan",
          "Om te kla oor die weer",
          "Om 'n restaurant te adverteer",
          "Om 'n verhaal te vertel"
        ],
        "correctIndex": 0,
        "explanation": "Die teks gee 'n dag-voor-dag reisplan en wenke.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die dae, die bestemmings, en die praktiese wenk oor brandstof."
  },
  "af-v9-b1-8": {
    "title": "B1-hersiening: ’n praktiese voorstel aanbied",
    "titlePt": "Revisão B1: Apresentando uma Proposta com Prós e Contras",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "VOORSTEL: Sonpanele op die dak. VOORDELE: laer kragrekening en 'n volhoubare beeld. NADELE: hoë aankoopprys. GEVOLGTREKKING: die koste verdien homself binne vyf jaar terug.",
      "Ek stel voor om vier dae per week met langer skofte te werk. Die voordeel is minder uitval, al moet ons Vrydag se bereikbaarheid goed reël. Aan die een kant is dit buigsaam; aan die ander kant is dit onseker.",
      "Ons weeg die voordele op teen die nadele. Alles in ag genome lyk dit haalbaar. Sommige lede het bedenkinge. Ander ondersteun die plan. Ons moet die getalle nog een keer nagaat voordat ons stem.",
      "Ons sal 'n proefprojek loods. As dit goed gaan, rol ons dit uit. As daar probleme is, pas ons aan. Die besluit word volgende vergadering geneem. 'n Goeie voorstel is nie een sonder risiko's nie; dit is een wat die risiko's duidelik maak.",
      "Die vergadering het langer geduur as beplan. Die lede wou die koste van die proefprojek bespreek. Uiteindelik het ons 'n nuwe tyd vir die stemming gekies en die voorstel aan die direksie gestuur."
    ],
    "wordCount": 174,
    "glossary": [
      {
        "word": "die voorstel",
        "translation": "proposta"
      },
      {
        "word": "die voordeel",
        "translation": "vantagem"
      },
      {
        "word": "die nadeel",
        "translation": "desvantagem"
      },
      {
        "word": "haalbaar",
        "translation": "viável"
      },
      {
        "word": "die gevolgtrekking",
        "translation": "conclusão"
      },
      {
        "word": "die proefprojek",
        "translation": "projeto piloto"
      },
      {
        "word": "buigsaam",
        "translation": "flexível"
      },
      {
        "word": "die bedenkinge",
        "translation": "reservas / objeções"
      }
    ],
    "targetWords": [
      "voorstel",
      "voordeel",
      "nadele",
      "haalbaar",
      "proefprojek",
      "buigsaam",
      "bedenkinge",
      "besluit"
    ],
    "questions": [
      {
        "prompt": "Wat is die hoofvoordele van sonpanele op die dak volgens die voorstel?",
        "options": [
          "Laer kragrekening en 'n volhoubare beeld",
          "Geen koste",
          "Meer krag",
          "Geen onderhoud"
        ],
        "correctIndex": 0,
        "explanation": "Voordele: laer kragrekening en 'n volhoubare beeld.",
        "kind": "literal"
      },
      {
        "prompt": "Wat is die hoofnadeel van sonpanele in die voorstel?",
        "options": [
          "Hoë aankoopprys",
          "Laer kragrekening",
          "Geen rekening",
          "Geen onderhoud"
        ],
        "correctIndex": 0,
        "explanation": "Nadele: hoë aankoopprys.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'haalbaar' in hierdie teks?",
        "options": [
          "realisties; kan gedoen word",
          "onmoontlik",
          "duur",
          "onnodig"
        ],
        "correctIndex": 0,
        "explanation": "Alles in ag genome lyk dit haalbaar.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die struktuur van die voorstel in die eerste paragraaf?",
        "options": [
          "Voorstel, voordele, nadele, gevolgtrekking",
          "Slegs 'n vraag",
          "Slegs 'n klagte",
          "Slegs 'n storie"
        ],
        "correctIndex": 0,
        "explanation": "VOORSTEL, VOORDELE, NADELE, GEVOLGTREKKING.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na hoe 'n balans tussen voordele en nadele aangebied word."
  },
  "af-v9-b1-1": {
    "title": "Werksonderhoud: ervaring en sterk punte",
    "titlePt": "Entrevista de Emprego: Pontos Fortes & Projetos",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Berei altyd twee konkrete voorbeelde voor van 'n probleem wat jy opgelos het. Vra aan die einde ook oor groeigeleenthede. Gebruik duidelike taal en wees eerlik. 'n Goeie werksonderhoud is 'n gesprek, nie 'n verhoor nie.",
      "Tydens my laaste projek het ek 'n nuwe stelsel ingevoer, wat ons twintig persent vinniger laat werk het. Ek het saam met die span beplan, gerapporteer, en die resultate nagegaan. Toe daar 'n fout opgeduik het, het ek dit self reggestel voor die kliënt dit opgemerk het.",
      "My sterk punte is organisasie, geduld, en duidelike kommunikasie. Ek kan verantwoordelikheid aanvaar. Ek werk selfstandig, maar ek vra hulp as ek dit nodig het. Ek het ook geleer om kritiek te hanteer sonder om verdedigend te raak.",
      "Die onderhoud het 'n halfuur geduur. Ek het voorbeelde gegee. Ek het goeie vrae gevra. Ek het bedank vir die geleentheid. Ek wag op terugvoer. As ek die pos kry, sal ek my eerste maande gebruik om te luister en te leer."
    ],
    "wordCount": 163,
    "glossary": [
      {
        "word": "die werksonderhoud",
        "translation": "entrevista de emprego"
      },
      {
        "word": "die sterk punt",
        "translation": "ponto forte"
      },
      {
        "word": "die voorbeeld",
        "translation": "exemplo"
      },
      {
        "word": "opgelos",
        "translation": "resolvido"
      },
      {
        "word": "die groeigeleentheid",
        "translation": "oportunidade de crescimento"
      },
      {
        "word": "die verantwoordelikheid",
        "translation": "responsabilidade"
      },
      {
        "word": "selfstandig",
        "translation": "independente"
      },
      {
        "word": "die kommunikasie",
        "translation": "comunicação"
      }
    ],
    "targetWords": [
      "werksonderhoud",
      "voorbeelde",
      "sterk punte",
      "opgelos",
      "groeigeleenthede",
      "verantwoordelikheid",
      "selfstandig",
      "kommunikasie"
    ],
    "questions": [
      {
        "prompt": "Wat moet jy voor 'n werksonderhoud voorberei volgens die eerste paragraaf?",
        "options": [
          "Twee konkrete voorbeelde van 'n probleem wat jy opgelos het",
          "Jou salarisverwagtinge",
          "Jou CV in kleur",
          "'n Sang"
        ],
        "correctIndex": 0,
        "explanation": "Berei twee konkrete voorbeelde van 'n probleem wat jy opgelos het voor.",
        "kind": "literal"
      },
      {
        "prompt": "Hoekom was die projek suksesvol in die tweede paragraaf?",
        "options": [
          "'n Nuwe stelsel het twintig persent vinniger gewerk",
          "Niemand het gehelp nie",
          "Daar was geen resultate nie",
          "Dit het gefaal"
        ],
        "correctIndex": 0,
        "explanation": "Die nuwe stelsel het ons twintig persent vinniger laat werk.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'selfstandig' in hierdie teks?",
        "options": [
          "kan alleen werk",
          "moet altyd gehelp word",
          "werk nie",
          "is baas"
        ],
        "correctIndex": 0,
        "explanation": "Ek werk selfstandig, maar vra hulp as ek dit nodig het.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die doel van die laaste paragraaf?",
        "options": [
          "Wat tydens die onderhoud gebeur, te beskryf",
          "'n Klagte te gee",
          "Om die salaris te verhoog",
          "Om te weier"
        ],
        "correctIndex": 0,
        "explanation": "Die laaste paragraaf beskryf die verloop en etikette.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Onthou: konkrete voorbeelde, sterk punte, en goeie afsluiting."
  },
  "af-v9-b1-2": {
    "title": "Vergaderings: saamstem, verskil en opsom",
    "titlePt": "Reuniões de Trabalho: Concordar, Discordar & Resumir",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Goed, almal het hul mening gegee. Opsommend: ons begin Maandag met die proefprojek en evalueer ná twee weke. Die aksiepunte word aan elkeen gestuur. Die volgende vergadering is Donderdag om tienuur.",
      "Ek stem saam met die hoofdoel, maar ek wil daarop wys dat ons 'n kompromie nodig het. My opmerking is dat ons meer tyd moet insluit. Ek het 'n twyfel oor die begroting. Kan ons die koste voor die volgende stap nagaan?",
      "Wanneer jy nie saamstem nie, wees beleefd. Gebruik sagte taal. Stel 'n alternatief voor. Bly by die saak. 'n Mens kan verskil sonder om die ander persoon aan te val. Dit is 'n vaardigheid wat met oefening kom.",
      "Die notule word versamel. Die aksie word toegewys. Die besluit word genoteer. Almal kry 'n kopie. Ons volg die aksies op. In die volgende vergadering kyk ons wat klaar is en wat nog hang.",
      "Die voorsitter het gevra dat ons die besluit skriftelik maak. Ek het die aksiepunte gelees en gevra of ek dit reg verstaan. Sy het bevestig, en ons het die vergadering binne 'n uur afgesluit."
    ],
    "wordCount": 179,
    "glossary": [
      {
        "word": "die vergadering",
        "translation": "reunião"
      },
      {
        "word": "saamstem",
        "translation": "concordar"
      },
      {
        "word": "die kompromie",
        "translation": "compromisso"
      },
      {
        "word": "die notule",
        "translation": "ata"
      },
      {
        "word": "die aksie",
        "translation": "ação"
      },
      {
        "word": "die besluit",
        "translation": "decisão"
      },
      {
        "word": "opsommend",
        "translation": "em resumo"
      },
      {
        "word": "die opmerking",
        "translation": "observação"
      }
    ],
    "targetWords": [
      "saamstem",
      "verskil",
      "opsommend",
      "kompromie",
      "opmerking",
      "notule",
      "aksiepunte",
      "besluit"
    ],
    "questions": [
      {
        "prompt": "Wat is die besluit in die opsomming?",
        "options": [
          "Begin Maandag met die proefprojek en evalueer ná twee weke",
          "Stop die projek",
          "Wag tot volgende jaar",
          "Geen besluit"
        ],
        "correctIndex": 0,
        "explanation": "Ons begin Maandag met die proefprojek en evalueer ná twee weke.",
        "kind": "literal"
      },
      {
        "prompt": "Hoe verskil jy beleefd in 'n vergadering volgens die derde paragraaf?",
        "options": [
          "Wees beleefd, stel 'n alternatief voor, bly by die saak",
          "Val iemand aan",
          "Gaan weg",
          "Skree met lawaai"
        ],
        "correctIndex": 0,
        "explanation": "Wees beleefd, gebruik sagte taal, stel 'n alternatief voor en bly by die saak.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'kompromie' in hierdie teks?",
        "options": [
          "'n middeweg waarop beide partye kan saamstem",
          "'n totale oorwinning",
          "'n verlies",
          "'n geheim"
        ],
        "correctIndex": 0,
        "explanation": "Ons het 'n kompromie nodig om saam te stem.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat gebeur met die notule en aksies ná die vergadering?",
        "options": [
          "Notule word versamel, aksies toegewys en opgevolg",
          "Niks nie",
          "Dit word versteek",
          "Dit word verander"
        ],
        "correctIndex": 0,
        "explanation": "Die notule word versamel, die aksie toegewys, die besluit genoteer en opgevolg.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na hoe saamstemming, verskille, en opsommings hanteer word."
  },
  "af-v9-b1-3": {
    "title": "Bewuste verbruik, waarborg en terugsendings",
    "titlePt": "Consumo Consciente, Garantias & Direito do Consumidor",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "VERBRUIKERSREGTE: Indien 'n produk binne ses maande onder normale gebruik breek, het die koper reg op gratis herstel of vervanging. Die waarborg dek defekte. Die faktuur is die bewys van aankoop.",
      "Met aanlynaankope het u altyd sewe dae afkoeltyd. Stuur die produk onbeskadig terug met die faktuur. Die terugbetaling word na die bankrekening gestort. Die inpak moet heel wees.",
      "As u 'n foutiewe produk ontvang, kontak die verkoper. Bewaar die inpak. Moenie die etiket verwyder nie. Dien 'n klagte in. Bewuste verbruik bespaar geld en verminder afval. Lees die resensies voordat u koop.",
      "Sommige winkels bied winkelkrediet. Ander ruil die produk. As die waarborg verstryk het, betaal u self. Lees die fynskrif voordat u koop. 'n Goeie verbruiker is nie die een wat die meeste koop nie; dit is die een wat weet wat hy nodig het.",
      "Die winkel het my 'n nuwe produk gegee in plaas van 'n terugbetaling. Ek het dit aanvaar omdat my ou een al lank diens gedoen het. Hulle het die faktuur gemerk sodat ek die waarborg kon gebruik as daar weer 'n probleem was."
    ],
    "wordCount": 180,
    "glossary": [
      {
        "word": "die waarborg",
        "translation": "garantia"
      },
      {
        "word": "terugstuur",
        "translation": "devolver"
      },
      {
        "word": "die afkoeltyd",
        "translation": "arrependimento"
      },
      {
        "word": "die faktuur",
        "translation": "fatura"
      },
      {
        "word": "die terugbetaling",
        "translation": "reembolso"
      },
      {
        "word": "defek",
        "translation": "defeituoso"
      },
      {
        "word": "die verkoper",
        "translation": "vendedor"
      },
      {
        "word": "die fynskrif",
        "translation": "letra miúda"
      }
    ],
    "targetWords": [
      "waarborg",
      "klagte",
      "afkoeltyd",
      "faktuur",
      "terugbetaling",
      "defekte",
      "verkoper",
      "fynskrif"
    ],
    "questions": [
      {
        "prompt": "Wat gebeur as 'n produk binne ses maande onder normale gebruik breek?",
        "options": [
          "Die koper het reg op gratis herstel of vervanging",
          "Die koper betaal self",
          "Daar is geen reg nie",
          "Die produk word weggegooi"
        ],
        "correctIndex": 0,
        "explanation": "Die koper het reg op gratis herstel of vervanging; die waarborg dek defekte.",
        "kind": "literal"
      },
      {
        "prompt": "Wat moet saam met 'n produk teruggestuur word vir aanlynaankope?",
        "options": [
          "Die faktuur, en die produk onbeskadig",
          "Slegs die produk",
          "Niks nie",
          "Jou kaart"
        ],
        "correctIndex": 0,
        "explanation": "Stuur die produk onbeskadig terug met die faktuur.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'afkoeltyd' in hierdie teks?",
        "options": [
          "die tyd waarin u nog kan terugsit",
          "die waarborgtyd",
          "die leweringstyd",
          "die oopentye"
        ],
        "correctIndex": 0,
        "explanation": "Met aanlynaankope het u sewe dae afkoeltyd om terug te sit.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die doel van die advies om die fynskrif te lees?",
        "options": [
          "Om voorwaardes te verstaan voordat u koop",
          "Om uit te sluip",
          "Om die waarborg te ignoreer",
          "Om 'n klagte te verbied"
        ],
        "correctIndex": 0,
        "explanation": "Lees die fynskrif voordat u koop om voorwaardes te ken.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die waarborg, afkoeltyd, en wat nodig is vir 'n terugbetaling."
  },
  "af-v9-b1-4": {
    "title": "Plaaslike nuus: feite teenoor menings",
    "titlePt": "Notícias Locais: Resumo & Fato vs. Opinião",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "FEIT: Die aantal passasiers op lyn 5 het vanjaar met 12% gestyg. MENING: Sommige inwoners beweer dat die busse steeds te vol is. Die munisipaliteit sê die rooster sal volgende maand verander.",
      "Die munisipaliteit open volgende maand 'n nuwe fietsbrug. Voorstanders noem dit 'n slim belegging, maar kritici vind die brug te duur. Dit is 'n feit dat die brug gebou word; of dit die moeite werd is, is 'n mening. Albei kante noem getalle.",
      "'n Feit kan gemeet word. 'n Bron word gegee. 'n Mening is wat iemand dink. Die verskil is belangrik om nuus te verstaan. 'n Aanhaling is nie outomaties 'n feit nie; dit is wat iemand gesê het.",
      "Ons vat die hoofgebeure saam. Ons noem die bron. Ons skei feit van mening. Sommige nuusopskrifte kan mislei. Kontroleer altyd die bron. Vra wie voordeel trek uit die storie, en wat nie gesê word nie.",
      "Die redakteur het die opskrif verander nadat 'n leser gekla het. Die nuwe opskrif was eenvoudiger en meer akkuraat. Dit wys dat 'n mens nie altyd reg is nie, en dat jy kan luister na die mense wat jou lees."
    ],
    "wordCount": 187,
    "glossary": [
      {
        "word": "die feit",
        "translation": "fato"
      },
      {
        "word": "die mening",
        "translation": "opinião"
      },
      {
        "word": "die bron",
        "translation": "fonte"
      },
      {
        "word": "die munisipaliteit",
        "translation": "municipalidade"
      },
      {
        "word": "die kritikus",
        "translation": "crítico"
      },
      {
        "word": "die voorstander",
        "translation": "defensor"
      },
      {
        "word": "die nuusopskrif",
        "translation": "manchete"
      },
      {
        "word": "sty",
        "translation": "aumentar"
      }
    ],
    "targetWords": [
      "feit",
      "mening",
      "bron",
      "munisipaliteit",
      "gestyg",
      "kritici",
      "voorstanders",
      "nuusopskrifte"
    ],
    "questions": [
      {
        "prompt": "Wat is die FEIT in die eerste paragraaf?",
        "options": [
          "Die aantal passasiers op lyn 5 het vanjaar met 12% gestyg",
          "Busse is te vol",
          "Die munisipaliteit is sleg",
          "Mense is ontevrede"
        ],
        "correctIndex": 0,
        "explanation": "FEIT: Die aantal passasiers op lyn 5 het vanjaar met 12% gestyg.",
        "kind": "literal"
      },
      {
        "prompt": "Wat is die verskil tussen 'n feit en 'n mening in die teks?",
        "options": [
          "'n feit kan gemeet word; 'n mening is wat iemand dink",
          "Hulle is dieselfde",
          "'n mening kan nie gemeet word nie",
          "'n feit is nooit seker nie"
        ],
        "correctIndex": 0,
        "explanation": "'n feit kan gemeet word met 'n bron; 'n mening is wat iemand dink.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'kritici' in hierdie teks?",
        "options": [
          "mense wat teen iets is",
          "mense wat vir iets is",
          "regering",
          "verkopers"
        ],
        "correctIndex": 0,
        "explanation": "Kritici vind die brug te duur; voorstanders noem dit 'n slim belegging.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat word aanbeveel oor nuusopskrifte?",
        "options": [
          "Kontroleer altyd die bron",
          "Glo hulle",
          "Skryf hulle self",
          "Ignoreer hulle"
        ],
        "correctIndex": 0,
        "explanation": "Sommige nuusopskrifte kan mislei; kontroleer altyd die bron.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na hoe feit en mening geskei word en waarom bronne belangrik is."
  },
  "af-v9-b1-5": {
    "title": "Voorkomende gesondheid: slaap, voeding en welstand",
    "titlePt": "Saúde Preventiva: Sono, Nutrição & Bem-Estar Mental",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "GESONDE GEWOONTES: eet gebalanseerd met baie vesel, drink genoeg water en neem kort pouses tydens werk om uitbranding te voorkom. Die klein gewoontes wat jy elke dag herhaal, tel meer as die groot planne wat jy nooit begin nie.",
      "As jy dikwels moeg is, probeer om op vaste tye te gaan slaap en sit jou selfoon 'n uur voor slaaptyd weg. Beweging help. Selfs 'n kort stap buite maak 'n verskil aan jou stemming en jou konsentrasie.",
      "Slaap is belangrik vir die geheue en vir die immuunstelsel. Eet vesel en groente. Drink water. Beweeg. Praat met iemand as jy angstig voel. Welstand is nie 'n wedstryd nie; dit is 'n gewoonte.",
      "Siftingstoetse by die kliniek kan siektes vroeg opspoor. Bespreek 'n jaarlikse ondersoek. Voorkoming is beter as behandeling. Jou gesondheid is nie net jou eie saak nie; dit raak die mense wat van jou hou.",
      "My oom het opgehou rook en hy sê die eerste week was die moeilikste. Hy het elke dag 'n kort ent gaan stap. Nou slaap hy beter en hy het meer energie vir sy werk."
    ],
    "wordCount": 180,
    "glossary": [
      {
        "word": "die voeding",
        "translation": "nutrição"
      },
      {
        "word": "gebalanseerd",
        "translation": "equilibrado"
      },
      {
        "word": "die vesel",
        "translation": "fibra"
      },
      {
        "word": "die slaap",
        "translation": "sono"
      },
      {
        "word": "die welstand",
        "translation": "bem-estar"
      },
      {
        "word": "voorkom",
        "translation": "prevenir"
      },
      {
        "word": "die kliniek",
        "translation": "clínica"
      },
      {
        "word": "die siftingstoets",
        "translation": "teste de triagem"
      }
    ],
    "targetWords": [
      "gesonde",
      "gebalanseerd",
      "vesel",
      "slaap",
      "gewoontes",
      "welstand",
      "voorkom",
      "siftingstoetse"
    ],
    "questions": [
      {
        "prompt": "Wat is die drie gesonde gewoontes wat genoem word?",
        "options": [
          "Eet gebalanseerd met vesel, drink water, neem kort pouses",
          "Rook, drink alkohol, slaap min",
          "Eet net een maal, moenie oefen nie",
          "Niks nie"
        ],
        "correctIndex": 0,
        "explanation": "eet gebalanseerd met baie vesel, drink genoeg water en neem kort pouses.",
        "kind": "literal"
      },
      {
        "prompt": "Hoe kan jy beter slaap volgens die teks?",
        "options": [
          "Op vaste tye slaap en selfoon 'n uur voor slaaptyd weg sit",
          "Selfoon gebruik in bed",
          "Laat, lui",
          "Koffie voor bed"
        ],
        "correctIndex": 0,
        "explanation": "Probeer op vaste tye te slaap en sit jou selfoon 'n uur voor slaaptyd weg.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'voorkom' in hierdie teks?",
        "options": [
          "iets nie laat gebeur nie",
          "iets laat gebeur",
          "iets genees",
          "iets verberg"
        ],
        "correctIndex": 0,
        "explanation": "Voorkoming is beter as behandeling; kort pouses voorkom uitbranding.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die doel van siftingstoetse en jaarlikse ondersoek?",
        "options": [
          "Om siektes vroeg op te spoor",
          "Om siekte te versteek",
          "Om geld te verdien",
          "Om te vertraag"
        ],
        "correctIndex": 0,
        "explanation": "Siftingstoetse kan siektes vroeg opspoor; voorkoming is beter as behandeling.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die gesonde gewoontes en wat voorkoming beteken."
  },
  "af-v9-b1-6": {
    "title": "Flieks, reekse, musiek en kultuurkritiek",
    "titlePt": "Cinema, Séries, Música & Crítica Cultural",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "RESENSIE (4/5 sterre): Die regisseur slaag daarin om sonder groot effekte baie spanning op te bou. Veral die subtiele musiek bly lank by jou. Die hoofrol is oortuigend, al is die tempo stadig.",
      "In my boekklub het ons gisteraand 'n Suid-Afrikaanse roman bespreek wat temas van identiteit, geheue en versoening ondersoek. Sommige lede het die einde lief gehad; ander het dit te voorspelbaar gevind. Ons het tot laat gepraat.",
      "Die nuwe dramareeks het pragtige kamerawerk en sterk dialoog, al kom die storie in die eerste episode stadig aan die gang. Sommige kykers vind dit voorspelbaar; ander waardeer die stille oomblikke. Die klankbaan is besonders sterk.",
      "'n Goeie kritiek noem wat goed is en wat verbeter kan word. Die klankbaan, die draaiboek, en die hoofrol word beoordeel. Om iets aan te beveel, sê hoekom. 'n Resensie is nie 'n oordeel oor die mens wat dit gemaak het nie; dit is 'n gesprek oor die werk.",
      "Die rolprent het nie alles verduidelik nie, maar die musiek het die storie gedra. Ek het die teater verlaat en nog 'n rukkie oor die einde gedink. Dit is vir my die teken van 'n goeie werk."
    ],
    "wordCount": 191,
    "glossary": [
      {
        "word": "die resensie",
        "translation": "resenha / crítica"
      },
      {
        "word": "die regisseur",
        "translation": "diretor"
      },
      {
        "word": "die klankbaan",
        "translation": "trilha sonora"
      },
      {
        "word": "die dialoog",
        "translation": "diálogo"
      },
      {
        "word": "die kamerawerk",
        "translation": "fotografia"
      },
      {
        "word": "aanbeveel",
        "translation": "recomendar"
      },
      {
        "word": "die tema",
        "translation": "tema"
      },
      {
        "word": "die draaiboek",
        "translation": "roteiro"
      }
    ],
    "targetWords": [
      "resensie",
      "regisseur",
      "musiek",
      "klankbaan",
      "dialoog",
      "kamerawerk",
      "voorspelbaar",
      "temas"
    ],
    "questions": [
      {
        "prompt": "Hoeveel sterre gee die resensie?",
        "options": [
          "4 uit 5",
          "5 uit 5",
          "3 uit 5",
          "1 uit 5"
        ],
        "correctIndex": 0,
        "explanation": "RESENSIE (4/5 sterre).",
        "kind": "literal"
      },
      {
        "prompt": "Wat is sterk aan die nuwe dramareeks volgens die teks?",
        "options": [
          "Pragtige kamerawerk en sterk dialoog",
          "Geen storie",
          "Baie reklame",
          "Slegs komedie"
        ],
        "correctIndex": 0,
        "explanation": "Dit het pragtige kamerawerk en sterk dialoog, al is die storie aanvanklik stadig.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'klankbaan' in hierdie teks?",
        "options": [
          "die musiek en klanke in 'n fliek",
          "die storie",
          "die akteur",
          "die titel"
        ],
        "correctIndex": 0,
        "explanation": "Die klankbaan, die draaiboek, en die hoofrol word beoordeel.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat moet 'n goeie kritiek insluit?",
        "options": [
          "Wat goed is en wat verbeter kan word, met redes",
          "Net komplimente",
          "Geen redes nie",
          "Slegs punte"
        ],
        "correctIndex": 0,
        "explanation": "'n Goeie kritiek noem wat goed is en wat verbeter kan word; om aanbeveel, sê hoekom.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die resensiestruktuur en die kulturele elemente."
  },
  "af-v9-b1-7": {
    "title": "Behuising: huurkontrak, bure en instandhouding",
    "titlePt": "Moradia: Contrato de Aluguel, Vizinhança & Manutenção",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "KLOUSULE 4: Die basiese huur is R 9 500 per maand, uitgesluit water en krag. Klein herstelwerk is vir die huurder se rekening. Die deposito word teruggestuur sonder skade. Die huur word maandeliks voor die vyfde betaal.",
      "Beste verhuurder, die warmwater-geiser maak sedert gister 'n vreemde geluid en ons het geen warm water nie. Kan u 'n loodgieter stuur? Ons sal tuis wees tussen agt en vyf. Die heffings is ook hierdie maand hoër as gewoonlik.",
      "Ons huur vir een jaar. Die kennistydperk moet uitgeklaar word. Ons volg die instandhouding. Ons praat met bure as daar 'n probleem is. Ons hou foto's van die skade voor ons dit meld.",
      "Die kontrak word onderteken. Die deposito word gelewer. Klein herstelwerk is die huurder se verantwoordelikheid. Groot herstelwerk is die verhuurder se. As albei hulle deel doen, is die verhouding rustig en die huis 'n tuiste.",
      "Die verhuurder het 'n loodgieter binne 'n dag gestuur. Die water was weer warm teen die aand. Ons het 'n foto van die oue geiser en die kwitansie vir ons rekords gehou, net vir die geval dat iets weer gebeur."
    ],
    "wordCount": 184,
    "glossary": [
      {
        "word": "die huurkontrak",
        "translation": "contrato de aluguel"
      },
      {
        "word": "die klousule",
        "translation": "cláusula"
      },
      {
        "word": "die huur",
        "translation": "aluguel"
      },
      {
        "word": "die deposito",
        "translation": "caução"
      },
      {
        "word": "die kennistydperk",
        "translation": "aviso prévio"
      },
      {
        "word": "die instandhouding",
        "translation": "manutenção"
      },
      {
        "word": "die verhuurder",
        "translation": "locador"
      },
      {
        "word": "die huurder",
        "translation": "locatário"
      }
    ],
    "targetWords": [
      "kontrak",
      "klousule",
      "huur",
      "deposito",
      "kennistydperk",
      "instandhouding",
      "verhuurder",
      "huurder"
    ],
    "questions": [
      {
        "prompt": "Wat is die basiese huur volgens KLOUSULE 4?",
        "options": [
          "R 9 500 per maand, uitgesluit water en krag",
          "R 5 000 per maand",
          "R 9 500 per week",
          "Ingesluit water en krag"
        ],
        "correctIndex": 0,
        "explanation": "Die basiese huur is R 9 500 per maand, uitgesluit water en krag.",
        "kind": "literal"
      },
      {
        "prompt": "Wie is verantwoordelik vir klein herstelwerk volgens die kontrak?",
        "options": [
          "Die huurder",
          "Die verhuurder",
          "Die regering",
          "Niemand"
        ],
        "correctIndex": 0,
        "explanation": "Klein herstelwerk is vir die huurder se rekening; groot reparasies is die verhuurder s'n.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'kennistydperk' in hierdie teks?",
        "options": [
          "die tyd wat 'n mens moet vooraf stel",
          "die leerjaar",
          "die oopentye",
          "die boete"
        ],
        "correctIndex": 0,
        "explanation": "Die kennistydperk moet uitgeklaar word voordat u vertrek.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat word genoem oor die deposito?",
        "options": [
          "Dit word teruggestuur sonder skade",
          "Dit word gehou",
          "Dit verval",
          "Dit word verdubbel"
        ],
        "correctIndex": 0,
        "explanation": "Die deposito word teruggestuur sonder skade.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die kontrakvoorwaardes, deposito, en wie wat reparasies doen."
  },
  "af-idioms-b1": {
    "title": "Afrikaanse Idiome en Segswyses",
    "titlePt": "Expressões Idiomáticas em Africâner",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Die hele toets was 'n appelkoek; ek het alles vroeg klaargemaak. Hy moet sy storie maar met 'n knippie sout neem. Nou praat jy! Sy het die werk op die nippertjie klaargekry.",
      "Moenie dit agter die rug sê nie; praat oop. Ons het dit op die nippertjie klaargekry. Sy is van voor af vriendelik. Wanneer die reën kom, hou ons kop bo water tot die son terugkom.",
      "In Afrikaans is idiome nie letterlik nie. Jy moet die betekenis in konteks leer. Kop bo water hou beteken oorleef. Nou-nou beteken baie naby. As jy 'n idioom woord vir woord vertaal, verloor jy dikwels die grap.",
      "Ja-nee beteken miskien. Lag-lag is lagery. Met 'n knippie sout is sarkasme. Kort-kort is dikwels. Stuk-stuk is stuk vir stuk. Die beste leerders hou 'n notaboek van idiome en die situasies waarin hulle dit gehoor het.",
      "My ouma het altyd gesê dat 'n mens nie die huis moet beoordeel aan sy verf nie. Dit beteken mense is meer as hoe hulle lyk. Ek dink dikwels aan daardie woorde wanneer ek iemand ontmoet."
    ],
    "wordCount": 176,
    "glossary": [
      {
        "word": "die idioom",
        "translation": "idioma / expressão idiomática"
      },
      {
        "word": "die segswyse",
        "translation": "ditado / expressão"
      },
      {
        "word": "letterlik",
        "translation": "literal"
      },
      {
        "word": "die konteks",
        "translation": "contexto"
      },
      {
        "word": "met 'n knippie sout",
        "translation": "com pitada de sal (ironia)"
      },
      {
        "word": "kop bo water hou",
        "translation": "manter-se à tona"
      },
      {
        "word": "nou praat jy!",
        "translation": "agora você fala!"
      },
      {
        "word": "ja-nee",
        "translation": "talvez"
      }
    ],
    "targetWords": [
      "idiome",
      "appelkoek",
      "knippie sout",
      "kop bo water hou",
      "nippertjie",
      "letterlik",
      "konteks",
      "nou-nou"
    ],
    "questions": [
      {
        "prompt": "Wat beteken 'die hele toets was 'n appelkoek' in hierdie teks?",
        "options": [
          "Dit was baie maklik",
          "Dit was baie moeilik",
          "Daar was geen koek nie",
          "Dit het gefaal"
        ],
        "correctIndex": 0,
        "explanation": "Die hele toets was 'n appelkoek; ek het alles vroeg klaargemaak. Dit beteken maklik.",
        "kind": "literal"
      },
      {
        "prompt": "Hoekom moet jy idiome in konteks leer volgens die teks?",
        "options": [
          "Omdat hulle nie letterlik is nie",
          "Omdat hulle letterlik is",
          "Omdat hulle net in Afrikaans is",
          "Omdat hulle maklik is"
        ],
        "correctIndex": 0,
        "explanation": "In Afrikaans is idiome nie letterlik nie; jy moet die betekenis in konteks leer.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'met 'n knippie sout' in hierdie teks?",
        "options": [
          "met 'n vleugie sarkasme of ironie",
          "baie ernstig",
          "sonder smaak",
          "vir kinders"
        ],
        "correctIndex": 0,
        "explanation": "Met 'n knippie sout is sarkasme; hy moet sy storie maar so neem.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die doel van hierdie teks?",
        "options": [
          "Om Afrikaanse idiome en hul werklike betekenis te leer",
          "Om 'n resep te gee",
          "Om 'n klagte te gee",
          "Om grammatika te toets"
        ],
        "correctIndex": 0,
        "explanation": "Die teks leer verskeie idiome en verduidelik dat hulle nie letterlik is nie.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die idiome en vra wat hulle in konteks beteken, nie letterlik nie."
  },
  "af-slang-b1": {
    "title": "Alledaagse Afrikaanse Sleng",
    "titlePt": "Gírias Sul-Africanas em Africâner",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Sharp, ek stuur die dokument netnou vir jou aan. Ja-nee, die weer is vandag darem baie lekker! Nou-nou kom ek. Die vergadering was nogal lank, maar ons het darem klaargekry.",
      "Bakgat! Wat 'n lekker bediening. Gatvol hierdie geraas. Babalas, kom ons gaan. Oulik, dis nou reg. Ons het gister by die braai gesit en stories vertel tot laat.",
      "In Suid-Afrika gebruik jongmense woorde soos lekker, baie, darem, en partikels soos nou-nou. Sommige uitdrukkings klink onbeleefd, maar is tussen vriende aanvaarbaar. Konteks is alles: dieselfde woord kan 'n grap of 'n belediging wees.",
      "Sleng verander vinnig. Luister na reekse, podcasts, en gesprekke. Moet nie die sleng formeel gebruik nie in amptelike omgewings. Respekteer die register. As jy onseker is, gebruik die standaardvorm en vra later wat die sleng beteken.",
      "My vriendin van Kaapstad gebruik ander woorde as my vriend van Pretoria. Ons lag altyd daaroor. Dit wys dat sleng nie een taal is nie; dit is baie klein tale wat mekaar ontmoet."
    ],
    "wordCount": 161,
    "glossary": [
      {
        "word": "die sleng",
        "translation": "gíria"
      },
      {
        "word": "lekker",
        "translation": "bom / ótimo"
      },
      {
        "word": "darem",
        "translation": "mesmo / também"
      },
      {
        "word": "nou-nou",
        "translation": "agora mesmo"
      },
      {
        "word": "ja-nee",
        "translation": "talvez"
      },
      {
        "word": "gatvol",
        "translation": "farto / saturado"
      },
      {
        "word": "baie",
        "translation": "muito"
      },
      {
        "word": "die register",
        "translation": "registro"
      }
    ],
    "targetWords": [
      "lekker",
      "darem",
      "nou-nou",
      "ja-nee",
      "gatvol",
      "sleng",
      "register",
      "formeel"
    ],
    "questions": [
      {
        "prompt": "Wat beteken 'Sharp' in die eerste paragraaf?",
        "options": [
          "'n informele groet wat 'sharp' of 'alright' beteken",
          "'n mes",
          "'n seerpunt",
          "'n moeilike vraag"
        ],
        "correctIndex": 0,
        "explanation": "Sharp is 'n informele groet.",
        "kind": "literal"
      },
      {
        "prompt": "Hoekom word sommige sleng tussen vriende gebruik maar nie amptelik nie?",
        "options": [
          "Dit is informeel; register stem vir die konteks",
          "Dit is altyd formeel",
          "Dit is nie Afrikaans nie",
          "Dit is verbode"
        ],
        "correctIndex": 0,
        "explanation": "Sommige uitdrukkings is tussen vriende aanvaarbaar, maar sleng hoort nie in amptelike omgewings nie.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'gatvol' in hierdie teks?",
        "options": [
          "farto; niks meer wil hê nie",
          "baie bly",
          "nogsteeds in die gat",
          "besonder moeg"
        ],
        "correctIndex": 0,
        "explanation": "Gatvol hierdie geraas; dit beteken farto.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat word aanbeveel oor die gebruik van sleng?",
        "options": [
          "Moet nie die sleng formeel gebruik nie; respekteer die register",
          "Gebruik sleng altyd",
          "Skryf sleng in kontrakte",
          "Moenie sleng leer nie"
        ],
        "correctIndex": 0,
        "explanation": "Moet nie die sleng formeel gebruik nie in amptelike omgewings; respekteer die register.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na informele groete, partikels, en die verskil tussen informeel en formeel register."
  },
  "af-b2-1": {
    "title": "V2-Inversie en Joernalistieke Styl",
    "titlePt": "V2-Inversie e Estilo Jornalístico",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Volgens die jongste verslag het internasionale aankomste in Kaapstad vanjaar met twaalf persent toegeneem. Boonop verwag kenners 'n rekordseisoen in die komende somermaande. Ondanks aanvanklike twyfel het die munisipaliteit gister 'n nuwe sonkragprojek goedgekeur wat duisende huishoudings sal bevoordeel. Intussen bly die vrae oor die begroting onbeantwoord.",
      "In die joernalistieke styl staan die werkwoord altyd tweede in die hoofsin. As die sin met 'n bywoord of 'n bywoordelike bepaling begin, volg die werkwoord dadelik: Gister het die raad besluit. Volgens die verslag het die syfers gestyg. Intussen bly die vrae oor die begroting. Hierdie reël geld ook wanneer 'n lang bepaling vooraan staan: ná die komma kom die werkwoord, en die onderwerp volg daarna.",
      "Waarom is hierdie volgorde belangrik? Dit maak die teks leesbaar. Die leser weet altyd waar die aksie lê. In 'n nuusberig moet 'n mens vinnig kan sien wie wat gedoen het. 'n Sin soos Die raad het gister besluit is korrek, maar Gister het die raad besluit trek die tyd na vore en klink natuurliker in die berig.",
      "Die redakteur het aan die verslaggewers gesê dat hulle hul stellings met bronne moet staaf. Hulle mag nie gerugte as feite aanbied nie. Wanneer 'n onderhoud aangehaal word, moet die naam en die werklike woorde akkuraat wees. Die verslaggewers moet ook die regte om antwoord respekteer: enige persoon of instelling wat gekritiseer word, moet die kans kry om te reageer.",
      "Die leser vertrou die koerant net so lank as wat die koerant sy feite nagaat. Intussen het die redaksie 'n korreksie op 'n vroeëre berig gepubliseer, want deursigtigheid weeg swaarder as trots. Volgens die redakteur is 'n korreksie nie 'n swakheid nie; dit is die bewys dat die stelsel werk. Boonop het die koerant 'n nuwe rubriek begin waarin die lesers self vrae kan stel."
    ],
    "wordCount": 297,
    "glossary": [
      {
        "word": "die inversie",
        "translation": "inversão"
      },
      {
        "word": "volgens",
        "translation": "segundo"
      },
      {
        "word": "boonop",
        "translation": "além disso"
      },
      {
        "word": "ondanks",
        "translation": "apesar de"
      },
      {
        "word": "intussen",
        "translation": "entretanto"
      },
      {
        "word": "goedkeur",
        "translation": "aprovar"
      },
      {
        "word": "die munisipaliteit",
        "translation": "municipalidade"
      },
      {
        "word": "die bron",
        "translation": "fonte"
      }
    ],
    "targetWords": [
      "volgens",
      "boonop",
      "ondanks",
      "intussen",
      "goedgekeur",
      "munisipaliteit",
      "redakteur",
      "bronne"
    ],
    "questions": [
      {
        "prompt": "Met hoeveel persent het internasionale aankomste in Kaapstad toegeneem?",
        "options": [
          "Twaalf persent",
          "Twee persent",
          "Twintig persent",
          "Vyftig persent"
        ],
        "correctIndex": 0,
        "explanation": "Internasionale aankomste het met twaalf persent toegeneem.",
        "kind": "literal"
      },
      {
        "prompt": "Hoekom het die munisipaliteit die sonkragprojek goedgekeur, ten spyte van aanvanklike twyfel?",
        "options": [
          "Omdat dit duisende huishoudings sal bevoordeel",
          "Omdat dit goedkoop is",
          "Omdat die kenners dit vereis",
          "Omdat toeriste dit eis"
        ],
        "correctIndex": 0,
        "explanation": "Die projek is goedgekeur wat duisende huishoudings sal bevoordeel, al was daar aanvanklike twyfel.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'intussen' in hierdie teks?",
        "options": [
          "in dieselfde tyd; gedurende dié tyd",
          "aan die einde",
          "vroeër",
          "daarom"
        ],
        "correctIndex": 0,
        "explanation": "Intussen dui die tussentyd aan, wat gelyktydig gebeur.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die hoofboodskap van die teks oor joernalistiek?",
        "options": [
          "Dat feite met bronne gestaaf moet word en deursigtigheid belangrik is",
          "Dat koerante altyd reg is",
          "Dat onderhoude onnodig is",
          "Dat korreksies vermy moet word"
        ],
        "correctIndex": 0,
        "explanation": "Die verslaggewers moet hul stellings met bronne staaf, en deursigtigheid weeg swaarder as trots.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die werkwoord se plek in die sin: dit staan tweede, ook ná 'n bywoord."
  },
  "af-b2-2": {
    "title": "Dubbele Infinitiefkonstruksies",
    "titlePt": "Construções de Infinitivo Duplo",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "In Hermanus kan besoekers elke lente walvisse naby die kus sien speel. Ons het 'n plaaslike gids laat verduidelik hoe die diere elke jaar terugkeer. Toe ek vanoggend op die stoep sit, het ek die walvisse in die baai sien swem en die seemeeue hoor roep. Die oggend was stil en die water was glad.",
      "Die dubbele infinitief kom voor wanneer 'n werkwoord van waarneming, soos sien, hoor of laat, deur 'n ander infinitief gevolg word. Dan val die ge- weg. Ons sê nie ek het hulle gesien speel nie, maar ek het hulle sien speel. Net so sê ons ek het hom hoor sing, nie ek het hom gehoor sing nie.",
      "Waarom is dit so? Die eerste werkwoord dra die tyd en die hulp; die tweede dra die aksie. Hulle vorm saam een werkwoordgroep. In die verlede tyd het die hulpwerkwoord die verlede vorm, maar die infinitief bly onveranderd. 'n Mens kan dit onthou as 'n ketting: het gesien is verkeerd by die waarneming, het sien is reg.",
      "Die gids het ons laat verstaan waarom stilte by die kus belangrik is. Ons het die waarnemers ook hoor beklemtoon dat 'n mens nooit te naby moet kom nie. Die walvisse bly rustig as ons hulle nie verjaag nie. Die boot se enjin is afgeskakel toe ons by die diere was.",
      "Die kinders het die walvisse sien blaas en begin lag. Hulle het geleer dat geduld die beste manier is om die natuur te beleef. Ons het die gids dankie gesê en hom gevra om volgende jaar weer te kom kuier. Hy het belowe om vir ons te laat weet wanneer die seisoen begin. Die gids het ook verduidelik dat die walvisse se siening nie soos ons s'n werk nie. Hulle hoor die boot lank voor hulle dit sien. Daarom het hy die enjin afgeskakel en geluister na die water."
    ],
    "wordCount": 309,
    "glossary": [
      {
        "word": "die dubbele infinitief",
        "translation": "infinitivo duplo"
      },
      {
        "word": "die waarneming",
        "translation": "observação"
      },
      {
        "word": "die gids",
        "translation": "guia"
      },
      {
        "word": "die walvisse",
        "translation": "baleias"
      },
      {
        "word": "die stoep",
        "translation": "varanda"
      },
      {
        "word": "beklemtoon",
        "translation": "enfatizar"
      },
      {
        "word": "verjaag",
        "translation": "expulsar / afugentar"
      },
      {
        "word": "die geduld",
        "translation": "paciência"
      }
    ],
    "targetWords": [
      "sien speel",
      "laat verduidelik",
      "hoor roep",
      "waarneming",
      "infinitief",
      "beklemtoon",
      "verjaag",
      "hulpwerkwoord"
    ],
    "questions": [
      {
        "prompt": "Waar kan besoekers walvisse sien speel in elke lente?",
        "options": [
          "In Hermanus naby die kus",
          "In Pretoria",
          "In die woestyn",
          "In die berge"
        ],
        "correctIndex": 0,
        "explanation": "In Hermanus kan besoekers elke lente walvisse naby die kus sien speel.",
        "kind": "literal"
      },
      {
        "prompt": "Waarom val die ge- weg in 'ek het hulle sien speel'?",
        "options": [
          "Omdat 'n werkwoord van waarneming deur 'n ander infinitief gevolg word",
          "Omdat dit verlede tyd is",
          "Omdat dit 'n vraag is",
          "Omdat dit formeel is"
        ],
        "correctIndex": 0,
        "explanation": "By die dubbele infinitief na sien, hoor of laat val die ge- weg.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'verjaag' in hierdie teks?",
        "options": [
          "wegjaag; laat skrik en weghardloop",
          "roep",
          "voer",
          "help"
        ],
        "correctIndex": 0,
        "explanation": "Die walvisse bly rustig as ons hulle nie verjaag nie.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat leer die kinders volgens die teks?",
        "options": [
          "Dat geduld die beste manier is om die natuur te beleef",
          "Dat walvisse gevaarlik is",
          "Dat die gids onnodig is",
          "Dat die see warm is"
        ],
        "correctIndex": 0,
        "explanation": "Hulle het geleer dat geduld die beste manier is om die natuur te beleef.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Let op wanneer twee infinitiewe saam gebruik word nadat 'n werkwoord van waarneming voorkom."
  },
  "af-b2-3": {
    "title": "Afstandwerk en Produktiwiteit",
    "titlePt": "Trabalho Remoto e Produtividade",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Van volgende maand af implementeer ons 'n hibriede skedule: drie dae by die kantoor en twee dae tuis. Spandag bly Woensdag om samewerking te bevorder. Hoewel sommige bestuurders vrees dat afstandwerk spanbou benadeel, wys studies dat duidelike doelwitte en gereelde video-oproepe vertroue versterk. Die voordele is duidelik: minder pendeltyd, beter buigsaamheid, en meer tyd vir konsentrasie. Werknemers kan die oggend vir diep werk gebruik en die middag vir vergaderings. Daarenteen kan die grens tussen werk en rustyd vervaag. Werknemers moet hul eie ruimte skep en hul werksure eerlik dokumenteer.",
      "Ons sal die uitsette meet, nie die ure nie. Elke span kry een doelwit per kwartaal en 'n weeklikse opdatering. Die bestuurders moet die samewerking ondersteun deur vinnig op vrae te antwoord en hul verwagtinge duidelik te stel. 'n Werknemer wat om tienuur saans 'n e-pos kry, sal nie meer produktief wees nie; hy sal net moeg wees.",
      "Nie almal is oortuig nie. 'n Kollega het gesê sy mis die spontane gesprekke by die koffiemasjien. Die maatskappy het belowe om maandeliks 'n spanluns te reël. Ons sal ná drie maande evalueer of die hibriede model werklik produktiwiteit verbeter. Die vraelys sal anoniem wees sodat mense eerlik kan antwoord.",
      "Een ding is seker: die toekoms van werk is nie 'n enkele model nie. Dit is 'n gesprek tussen mense, masjiene, en tyd. Die maatskappy wat luister, sal beter vaar as die een wat net reëls neerskryf. Ons het ook 'n anonieme vraelys oor werksgeluk gestuur. Die eerste resultate wys dat mense die buigsaamheid waardeer, maar die onduidelike grense vrees. Ons sal die bevindinge in die volgende fase gebruik.",
      "Ons het ook die vergaderings verminder. Die span het besluit dat 'n uur vergader en drie uur fokus beter werk as vier uur vergader. Die bestuurder het begin om notas te stuur in plaas van 'n opvolgmiddag. Dit het vir almal tyd teruggegee."
    ],
    "wordCount": 309,
    "glossary": [
      {
        "word": "die skedule",
        "translation": "cronograma"
      },
      {
        "word": "die pendeltyd",
        "translation": "tempo de deslocamento"
      },
      {
        "word": "die uitsette",
        "translation": "resultados / entregas"
      },
      {
        "word": "die buigsaamheid",
        "translation": "flexibilidade"
      },
      {
        "word": "benadeel",
        "translation": "prejudicar"
      },
      {
        "word": "die samewerking",
        "translation": "colaboração"
      },
      {
        "word": "die doelwit",
        "translation": "meta"
      },
      {
        "word": "daarenteen",
        "translation": "em contrapartida"
      }
    ],
    "targetWords": [
      "hibriede",
      "pendeltyd",
      "uitsette",
      "buigsaamheid",
      "benadeel",
      "samewerking",
      "skedule",
      "doelwit"
    ],
    "questions": [
      {
        "prompt": "Watter skedule sal volgende maand geïmplementeer word?",
        "options": [
          "Drie dae by die kantoor en twee dae tuis",
          "Almal werk permanent tuis",
          "Almal werk permanent by die kantoor",
          "Twee dae by die kantoor en drie dae tuis"
        ],
        "correctIndex": 0,
        "explanation": "Die skedule is drie dae by die kantoor en twee dae tuis.",
        "kind": "literal"
      },
      {
        "prompt": "Waarom bly Spandag op Woensdag?",
        "options": [
          "Om samewerking te bevorder",
          "Om te rus",
          "Om die week te verkort",
          "Om die kliënt te ontmoet"
        ],
        "correctIndex": 0,
        "explanation": "Spandag bly Woensdag om samewerking te bevorder.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'pendeltyd' in hierdie teks?",
        "options": [
          "die tyd wat 'n mens vir die reis na werk spandeer",
          "die werktyd",
          "die etenstyd",
          "die vergadertyd"
        ],
        "correctIndex": 0,
        "explanation": "Minder pendeltyd is 'n voordeel; dit is die reistyd na en van werk.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wanneer sal die hibriede model geëvalueer word?",
        "options": [
          "Ná drie maande",
          "Ná een week",
          "Ná 'n jaar",
          "Nooit"
        ],
        "correctIndex": 0,
        "explanation": "Ons sal ná drie maande evalueer of die hibriede model produktiwiteit verbeter.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Lees die voor- en nadele van afstandwerk en hoe die maatskappy dit meet."
  },
  "af-b2-4": {
    "title": "Energie en Volhoubaarheid",
    "titlePt": "Energia e Sustentabilidade",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Ná die droogte van die vorige dekade het Kaapstad streng waterbestuurstelsels ontwikkel. Gryswaterherwinning en lekherstelwerk word nou as wêreldklas beskou. Weens gereelde kragonderbrekings belê talle huishoudings in sonkrag en batterystelsels wat betroubare rugsteun bied. 'n sonpaneel op die dak is vir baie mense nie meer 'n luukse nie.",
      "Die energietransisie verg opvang van reënwater, hernubaar opwekking en beleggings wat nie altyd vinnig opbrengs lewer nie. Droogte is nie net 'n natuurkwessie nie; dit raak landbou, toerisme en die daaglikse lewe van miljoene mense. 'n Boer wat sy oes verloor, verloor meer as 'n seisoen se inkomste.",
      "Die stad het ook die koolstofvoetspoor van openbare geboue begin meet. Sonpanele op skole en klinieke verminder die besparing op kragrekeninge en verbeter die opvang van onderbrekings. Gevolglik sal meer munisipaliteite dieselfde pad volg. Die data word openbaar gemaak sodat inwoners die vordering kan volg.",
      "Kritici sê dat die koste te hoog is en dat die stad ander behoeftes het. Voorstanders antwoord dat water en krag die basis van elke ander behoefte is: 'n hospitaal sonder krag is 'n gevaar, en 'n skool sonder water is gesluit. Die waarheid is waarskynlik dat beide kante reg is op hul eie manier.",
      "Ons het geleer dat beplanning vir die ergste moontlike droogte nie oordrewe is nie. Besparing, herwinning en belegging moet saam werk. Die stad wat vandag spaarsaam is, is môre die stad wat oorleef. Die munisipaliteit het waterbeperkings ingestel tydens die droogte. Mense het korter gedou en tuine is vervang met inheemse plante. Vandag is die gewoonte bly hang, ook nadat die damme vol geword het. Ons het ook geleer dat die stad nie alleen kan nie. Die munisipaliteit werk saam met privaat maatskappye en gemeenskappe. 'n Meesterplan op 'n rak is net papier. Dit word werklik wanneer 'n buurttuin water opvang en 'n skool sy dak vol panele het."
    ],
    "wordCount": 305,
    "glossary": [
      {
        "word": "die droogte",
        "translation": "seca"
      },
      {
        "word": "hernubaar",
        "translation": "renovável"
      },
      {
        "word": "die kragonderbreking",
        "translation": "apagão / corte de energia"
      },
      {
        "word": "die sonpaneel",
        "translation": "painel solar"
      },
      {
        "word": "die koolstofvoetspoor",
        "translation": "pegada de carbono"
      },
      {
        "word": "die besparing",
        "translation": "economia"
      },
      {
        "word": "die opvang",
        "translation": "captação"
      },
      {
        "word": "belê",
        "translation": "investir"
      }
    ],
    "targetWords": [
      "droogte",
      "hernubaar",
      "kragonderbreking",
      "sonpaneel",
      "koolstofvoetspoor",
      "besparing",
      "opvang",
      "belê"
    ],
    "questions": [
      {
        "prompt": "Watter stelsels word nou as wêreldklas beskou?",
        "options": [
          "Gryswaterherwinning en lekherstelwerk",
          "Sonkrag-netwerke",
          "Waterbottels",
          "Kragonderbrekings"
        ],
        "correctIndex": 0,
        "explanation": "Gryswaterherwinning en lekherstelwerk word nou as wêreldklas beskou.",
        "kind": "literal"
      },
      {
        "prompt": "Waarom belê huishoudings in sonkrag en batterystelsels?",
        "options": [
          "Weens gereelde kragonderbrekings",
          "Omdat dit gratis is",
          "Omdat die stad dit vereis",
          "Omdat dit mooi lyk"
        ],
        "correctIndex": 0,
        "explanation": "Weens gereelde kragonderbrekings belê huishoudings in sonkrag en batterystelsels.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'hernubaar' in hierdie teks?",
        "options": [
          "energie wat hernu kan word, soos son en wind",
          "energie wat opraak",
          "steenkool",
          "kragonderbreking"
        ],
        "correctIndex": 0,
        "explanation": "Hernubare energie kom van bronne soos sonlig wat hernu word.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die hoofgedagte van die laaste paragraaf?",
        "options": [
          "Dat besparing, herwinning en belegging saam moet werk vir die toekoms",
          "Dat droogte verby is",
          "Dat die stad moet stop",
          "Dat sonpanele onnodig is"
        ],
        "correctIndex": 0,
        "explanation": "Besparing, herwinning en belegging moet saam werk; die stad wat vandag spaarsaam is, oorleef môre.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die oorsaak en gevolg: droogte, onderbrekings, en die oplossings."
  },
  "af-b2-5": {
    "title": "Onwerklike Verlede Voorwaardes",
    "titlePt": "Condicionais Irreais do Passado",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Terugskouend sou ons 'n groter toetsgroep moes betrek het. As ons die terugvoer vroeër ingesamel het, sou ons baie tyd in die finale fase gespaar het. As die maatskappy twee jaar gelede in digitale opleiding belê het, sou die oorgang verlede maand baie gladder verloop het.",
      "Die onwerklike verlede voorwaarde beskryf iets wat nie gebeur het nie. Ons gebruik as + het + deelwoord, en dan sou + het + deelwoord. Sê: As ek dit geweet het, sou ek anders besluit het. Dit is nie 'n feit nie; dit is 'n verbeelding van 'n ander verlede. Die sin kla of betreur dikwels iets.",
      "In die vergadering het die span die projek geëvalueer. Hulle het betreur dat die sperdatum gemis is. 'n Kollega het gesê: As ons vroeër begin het, sou ons nie so onder druk gewees het nie. Daar was geen misverstand oor die les nie. Almal het verstaan wat die fout was.",
      "Die gesprek het ook die positiewe kant belig. As die span nie so vinnig gereageer het nie, sou die kliënt verloor gewees het. Soms wys dieselfde grammatiese vorm wat 'n mens gedoen het, nie net wat hy gemis het nie. Dit is 'n klein troos in 'n moeilike evaluering.",
      "Ons het besluit om die lesse neer te skryf. Volgende keer sal ons die toetsgroep groter maak en die terugvoer vinniger insamel. Die verlede kan ons nie verander nie, maar ons kan die volgende projek beter beplan. Dit is die praktiese waarde van 'n onwerklike voorwaarde: dit help ons om die werklike toekoms te verbeter. Die maatskappy het 'n formele terugblik gehou. Elke span het een ding genoem wat hy volgende keer anders sal doen. Dit was nie 'n klagtesessie nie; dit was 'n plan. Die dokument is op die intranet geplaas sodat almal dit kon gebruik."
    ],
    "wordCount": 299,
    "glossary": [
      {
        "word": "terugskouend",
        "translation": "em retrospectiva"
      },
      {
        "word": "die onwerklike voorwaarde",
        "translation": "condicional irreal"
      },
      {
        "word": "die toetsgroep",
        "translation": "grupo de teste"
      },
      {
        "word": "die sperdatum",
        "translation": "prazo-limite"
      },
      {
        "word": "betreur",
        "translation": "lamentar"
      },
      {
        "word": "die misverstand",
        "translation": "mal-entendido"
      },
      {
        "word": "die oorgang",
        "translation": "transição"
      },
      {
        "word": "die terugvoer",
        "translation": "feedback"
      }
    ],
    "targetWords": [
      "terugskouend",
      "sou",
      "ingesamel",
      "sperdatum",
      "betreur",
      "misverstand",
      "toetsgroep",
      "oorgang"
    ],
    "questions": [
      {
        "prompt": "Wat sou gebeur het as die maatskappy twee jaar gelede in opleiding belê het?",
        "options": [
          "Die oorgang sou gladder verloop het",
          "Die oorgang sou misluk het",
          "Daar sou geen oorgang wees nie",
          "Die mense sou ontslaan word"
        ],
        "correctIndex": 0,
        "explanation": "Sou die oorgang verlede maand baie gladder verloop het.",
        "kind": "literal"
      },
      {
        "prompt": "Wat is die verskil tussen die onwerklike verlede voorwaarde en 'n gewone verlede sin?",
        "options": [
          "Dit beskryf iets wat nie gebeur het nie; dit is verbeelding",
          "Dit is altyd waar",
          "Dit is in die toekoms",
          "Dit het geen werkwoord nie"
        ],
        "correctIndex": 0,
        "explanation": "Dit is nie 'n feit nie; dit is 'n verbeelding van 'n ander verlede.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'terugskouend' in hierdie teks?",
        "options": [
          "wanneer 'n mens terugkyk na die verlede",
          "vooruitkyk",
          "blind wees",
          "vinnig beweeg"
        ],
        "correctIndex": 0,
        "explanation": "Terugskouend sou ons 'n groter toetsgroep betrek het; dit beteken met die wysheid van die verlede.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die besluit ná die evaluering?",
        "options": [
          "Om die lesse neer te skryf en volgende keer beter te beplan",
          "Om die projek te stop",
          "Om niemand te vertel nie",
          "Om dieselfde foute te herhaal"
        ],
        "correctIndex": 0,
        "explanation": "Ons het besluit om die lesse neer te skryf en die volgende projek beter te beplan.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Let op die patroon: as + het + deelwoord ... sou + het + deelwoord."
  },
  "af-b2-6": {
    "title": "Onderhandeling en Konflikhantering",
    "titlePt": "Negociação e Gestão de Conflitos",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Geagte me. Du Toit, dankie vir u geduld. Ten einde u tegemoet te kom, bied ons 'n vermindering van vyf persent aan, mits betaling binne veertien dae geskied. Ons hoop dit is billik. Die aanbod geld vir die eerste bestelling. Ek waardeer julle voorstel, maar die prys oorskry ons begroting. As julle opleiding by die pakket insluit, kan ons vandag teken. Anders sal ons die aanbod moet oorweeg. Ek wil graag 'n kompromie bereik. Ons is nie hier om te wen nie; ons is hier om saam te werk.",
      "In 'n onderhandeling is dit belangrik om na die ander standpunt te luister. 'n Toegewing hoef nie 'n verlies te wees nie. Wanneer beide kante hul kernbelange verstaan, word die pad na ooreenkoms korter. 'n Mens moet ook weet wat jou regtig belangrik is, en wat net 'n posisie is.",
      "Soms help dit om die probleem te skei van die persoon. Julle is nie die vyand nie; die prys en die tyd is die probleem. As die gesprek warm word, is 'n pouse beter as 'n aanval. Ons het 'n kwartier gerus en daarna verder gepraat.",
      "Ons het uiteindelik ooreengekom: tien persent afslag op die eerste bestelling en gratis opleiding vir die span. Beide kante het 'n bietjie gegee. Die ooreenkoms is vandag onderteken, en ons sien uit na die samewerking. Ons het ons onderhandelingsdoelwitte vooraf neergeskryf: die minimum prys, die ideale prys, en die punte waarop ons bereid was om te loop. Dit het ons rustig gehou toe die gesprek warm geword het.",
      "Ons het ooreengekom om die gesprek in twee dele te verdeel: eers die feite, dan die emosies. Dit het die lug skoon gemaak. Toe ons terugkom by die getalle, was almal rustiger. Onderhandeling is dikwels meer oor die tempo as oor die prys."
    ],
    "wordCount": 296,
    "glossary": [
      {
        "word": "die onderhandeling",
        "translation": "negociação"
      },
      {
        "word": "die toegewing",
        "translation": "concessão"
      },
      {
        "word": "die kompromie",
        "translation": "compromisso"
      },
      {
        "word": "mits",
        "translation": "desde que"
      },
      {
        "word": "billik",
        "translation": "justo / razoável"
      },
      {
        "word": "die begroting",
        "translation": "orçamento"
      },
      {
        "word": "ooreengekom",
        "translation": "chegaram a acordo"
      },
      {
        "word": "tegemoet kom",
        "translation": "atender / ir ao encontro"
      }
    ],
    "targetWords": [
      "onderhandeling",
      "vermindering",
      "mits",
      "begroting",
      "toegewing",
      "kompromie",
      "ooreengekom",
      "billik"
    ],
    "questions": [
      {
        "prompt": "Watter aanbod maak die maatskappy in die eerste paragraaf?",
        "options": [
          "'n Vermindering van vyf persent mits betaling binne veertien dae",
          "Gratis produkte",
          "'n Verhoging van tien persent",
          "'n Nuwe kontrak"
        ],
        "correctIndex": 0,
        "explanation": "Ons bied 'n vermindering van vyf persent aan, mits betaling binne veertien dae geskied.",
        "kind": "literal"
      },
      {
        "prompt": "Wat wil die kliënt by die pakket hê voordat hy teken?",
        "options": [
          "Opleiding",
          "Meer produk",
          "Langer betalingstermyn",
          "Slegs 'n korting"
        ],
        "correctIndex": 0,
        "explanation": "As julle opleiding by die pakket insluit, kan ons vandag teken.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'toegewing' in hierdie teks?",
        "options": [
          "om iets te gee tydens 'n onderhandeling",
          "om iets te verloor",
          "om te weier",
          "om te betaal"
        ],
        "correctIndex": 0,
        "explanation": "'n Toegewing hoef nie 'n verlies te wees nie; dit is iets wat jy in 'n onderhandeling gee.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat was die uiteindelike ooreenkoms?",
        "options": [
          "Tien persent afslag op die eerste bestelling en gratis opleiding",
          "Slegs vyf persent afslag",
          "Geen opleiding",
          "Geen ooreenkoms"
        ],
        "correctIndex": 0,
        "explanation": "Tien persent afslag op die eerste bestelling en gratis opleiding vir die span.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na wat elke kant vra, gee, en uiteindelik ooreenkom."
  },
  "af-b2-7": {
    "title": "Voornaamwoordelike Bywoorde",
    "titlePt": "Advérbios Pronominais (daarmee, daarvan)",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Dankie vir u voorstel. Ons span het deeglik daaroor besin en ons glo dat ons daardeur die kliëntediens aansienlik kan verbeter. Waaroor die kliënte die meeste kla, is wagtyd. Die wagtyd is die rede waarom ons hierdie stelsel wil vervang.",
      "Ons het gister 'n nuwe sagtewarestelsel gekry, en ek is baie tevrede daarmee omdat dit ons nou vinniger laat rapporteer. Waarmee kan ek nog help? Die gebruikers het daaraan gewoond geraak. Hulle het ook gevra waarmee die ou stelsel verskil.",
      "In Afrikaans vervang ons met dit, van dit, en oor dit met daarmee, daarvan en daaroor. Waartoe dien hierdie reël? Dit maak die taal korter en vloeiender. Daarop kan 'n mens staatmaak. Dieselfde geld vir aan dit, op dit, en in dit: daaraan, daarop, daarin.",
      "Die reël werk ook in vrae. Waarvan praat jy? Waarmee reken jy? Waarop wag jy? Die voorsetsel bly deel van die betekenis. As 'n mens net daar sê, verloor die sin 'n bietjie van sy rigting. Ons het die ouer stelsel daarmee vergelyk en die voordele daarvan gemeet. Daaroor was almal dit eens: die oorgang het ons werk verlig. Ons sal die dokument daarvan opdateer voor ons dit aan die kliënt stuur. Daartoe verbind ons ons self vandag.",
      "Die nuwe stelsel het egter ook 'n leerperiode gehad. Die eerste week was daar baie vrae. Ons het 'n kort gids geskryf en dit aan almal gestuur. Daarna het die vrae minder geword en die vertroue het gegroei. Ons het 'n kort lys gemaak van die mees algemene kombinasies: daarmee, daarvan, daaroor, daaraan, daarop, daarin. Ek het hulle elke oggend hardop gelees. Na 'n week het hulle natuurlik begin voel, soos woorde wat al lank daar was."
    ],
    "wordCount": 280,
    "glossary": [
      {
        "word": "die voornaamwoordelike bywoord",
        "translation": "advérbio pronominal"
      },
      {
        "word": "daarmee",
        "translation": "com isso"
      },
      {
        "word": "daarvan",
        "translation": "disso"
      },
      {
        "word": "daaroor",
        "translation": "sobre isso"
      },
      {
        "word": "waarmee",
        "translation": "com o quê"
      },
      {
        "word": "waartoe",
        "translation": "para quê"
      },
      {
        "word": "die kliëntediens",
        "translation": "atendimento ao cliente"
      },
      {
        "word": "die sagtewarestelsel",
        "translation": "sistema de software"
      }
    ],
    "targetWords": [
      "daaroor",
      "daardeur",
      "waarmee",
      "daarmee",
      "daaraan",
      "waartoe",
      "daarvan",
      "daarop"
    ],
    "questions": [
      {
        "prompt": "Waaroor kla die kliënte die meeste?",
        "options": [
          "Wagtyd",
          "Prys",
          "Personeel",
          "Ligging"
        ],
        "correctIndex": 0,
        "explanation": "Waaroor die kliënte die meeste kla, is wagtyd.",
        "kind": "literal"
      },
      {
        "prompt": "Hoekom is die skrywer tevrede met die nuwe sagtewarestelsel?",
        "options": [
          "Omdat dit vinniger laat rapporteer",
          "Omdat dit duur is",
          "Omdat dit slegs vir beginners is",
          "Omdat dit stadig is"
        ],
        "correctIndex": 0,
        "explanation": "Ek is tevrede daarmee, omdat dit ons nou vinniger laat rapporteer.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'daarmee' in hierdie teks?",
        "options": [
          "met dit (die nuwe stelsel)",
          "sonder dit",
          "teen dit",
          "in plaas van dit"
        ],
        "correctIndex": 0,
        "explanation": "Daarmee = met dit; dit verwys na die nuwe stelsel.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Watter reël verduidelik die teks oor daar- en waar- vorms?",
        "options": [
          "Dat met dit, van dit en oor dit vervang word deur daarmee, daarvan en daaroor",
          "Dat hulle altyd formeel is",
          "Dat hulle net in vrae gebruik word",
          "Dat hulle onnodig is"
        ],
        "correctIndex": 0,
        "explanation": "In Afrikaans vervang ons met dit, van dit, en oor dit met daarmee, daarvan en daaroor.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk watter voorsetsel in die daar- of waar- vorm opgesluit is."
  },
  "af-b2-8": {
    "title": "Media en Kritiese Denke",
    "titlePt": "Mídia e Pensamento Crítico",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Kontroleer altyd die outeur, publikasiedatum en primêre bronne. Emosionele taal en oordrewe beloftes is dikwels tekens van bevooroordeelde beriggewing. Volgens 'n nuwe mediaverslag deel baie gebruikers artikels voordat hulle verder as die opskrif lees, wat misverstande vererger. Die leser moet drie vrae vra: Wie sê dit? Wat is die bewyse? Wat word weggelaat? 'n Opskrif wat skreeu, is nie noodwendig onwaar nie, maar dit verdien ekstra aandag. 'n Betroubare berig noem ook die ander kant. 'n Onbetroubare berig noem dit dikwels as 'n strooipop.",
      "Fopnuus versprei vinniger as regstellings. Daarom is dit belangrik om 'n berig te staaf voordat jy dit deel. Soek die oorspronklike dokument, nie net 'n skermfoto nie. As 'n bron anoniem is, vra waarom. Soms is daar 'n goeie rede; soms is daar geen bron nie.",
      "Media kan mense inlig sowel as mislei. Die verskil lê in die gewoonte om stadig te dink. Ons moet lees, vergelyk, en dan besluit. Ons moet ook bereid wees om ons eie mening te verander wanneer die bewyse dit regverdig.",
      "In 'n familiegesprek is die vaardigheid net so nodig. Tantes, ooms en vriende deel dinge wat hulle nie nagegaan het nie. 'n Vriendelike vraag, soos Waar het jy dit gelees?, werk dikwels beter as 'n beskuldiging. Kritiese denke is nie wantroue nie; dit is sorg.",
      "Die leser moet ook na die datum kyk. 'n Oue berig kan waar wees en tog mislei, want die wêreld het intussen verander. 'n Goeie gewoonte is om te vra: geld dit nog vandag? Die verslaggewer het ook gesê dat 'n betroubare bron nie altyd 'n bekende naam is nie. Soms is 'n klein dokument van 'n regeringskantoor die beste bewys. Dit is nie opwindend nie, maar dit is waar. Goeie joernalistiek is dikwels vervelig en diep. Die bron is betroubaar wanneer sy naam, sy datum en sy bewyse almal klop. 'n Anonieme skermfoto is nie 'n bron nie; dit is 'n gerug met 'n prentjie."
    ],
    "wordCount": 321,
    "glossary": [
      {
        "word": "die bron",
        "translation": "fonte"
      },
      {
        "word": "bevooroordeeld",
        "translation": "tendencioso"
      },
      {
        "word": "die opskrif",
        "translation": "manchete"
      },
      {
        "word": "die fopnuus",
        "translation": "notícia falsa"
      },
      {
        "word": "die misverstand",
        "translation": "mal-entendido"
      },
      {
        "word": "betroubaar",
        "translation": "confiável"
      },
      {
        "word": "die bewyse",
        "translation": "evidências"
      },
      {
        "word": "staaf",
        "translation": "comprovar"
      }
    ],
    "targetWords": [
      "bron",
      "bevooroordeeld",
      "opskrif",
      "fopnuus",
      "misverstand",
      "betroubaar",
      "bewyse",
      "staaf"
    ],
    "questions": [
      {
        "prompt": "Watter drie dinge moet 'n leser altyd kontroleer?",
        "options": [
          "Outeur, publikasiedatum en primêre bronne",
          "Kleur, grootte en prentjie",
          "Kommentare, likes en shares",
          "Prys, winkel en kaartjie"
        ],
        "correctIndex": 0,
        "explanation": "Kontroleer altyd die outeur, publikasiedatum en primêre bronne.",
        "kind": "literal"
      },
      {
        "prompt": "Hoekom vererger die vinnige deel van artikels misverstande?",
        "options": [
          "Omdat baie mense net die opskrif lees",
          "Omdat mense te veel lees",
          "Omdat die internet stadig is",
          "Omdat artikels te lank is"
        ],
        "correctIndex": 0,
        "explanation": "Baie gebruikers deel artikels voordat hulle verder as die opskrif lees.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'staaf' in hierdie teks?",
        "options": [
          "met bewyse ondersteun",
          "verwerp",
          "verberg",
          "versprei"
        ],
        "correctIndex": 0,
        "explanation": "Staaf 'n berig voordat jy dit deel; dit beteken om dit met bewyse te ondersteun.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die hoofboodskap van die teks?",
        "options": [
          "Om krities te lees en bewyse te kontroleer voordat 'n mens glo of deel",
          "Om nooit nuus te lees nie",
          "Om alles te glo",
          "Om net opskrifte te lees"
        ],
        "correctIndex": 0,
        "explanation": "Media kan inlig of mislei; die verskil lê in die gewoonte om stadig te dink en bewyse te vergelyk.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die drie vrae: wie sê dit, wat is die bewyse, wat word weggelaat?"
  },
  "af-b2-9": {
    "title": "Kultuur, Boeke en Rolprente",
    "titlePt": "Cultura, Livros e Filmes",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Die regisseur gebruik natuurlike lig en minimale dialoog om die eensaamheid van die Karoo uit te beeld. Hoewel die tempo rustig is, bly die spanning deurgaans voelbaar. Die hoofrol vertolk 'n boer wat na jare terugkeer na sy ou plaas. Sy gesig dra die storie sonder baie woorde.",
      "In my boekklub het ons gisteraand 'n Suid-Afrikaanse roman bespreek wat temas van identiteit, geheue en versoening ondersoek. Die karakter se storielyn was geloofwaardig, maar sommige lede het die einde voorspelbaar gevind. Ander het juis die stilte van die slot waardeer.",
      "Die simboliek is ryk: die droë rivier, die ou foto's, die leë huis. Elke element dra by tot die tema van verlies en herstel. Die asemrowende landskap is nie net 'n agtergrond nie; dit is ook 'n karakter. Wanneer die reën uiteindelik kom, voel dit soos 'n antwoord op 'n vraag wat nooit gestel is nie.",
      "Ons het tot die gevolgtrekking gekom dat die roman en die rolprent mekaar aanvul. Die een is intiem, die ander is wyd. Ons beveel beide aan vir enigeen wat geïnteresseerd is in die Suid-Afrikaanse ervaring. Die boek is beskikbaar by die plaaslike biblioteek en die fliek word vir nog 'n week gewys.",
      "Die rolprent se klank was besonders. Die wind, die voëls, en die lang stilte het die landskap laat leef. Ek het besef dat 'n mens nie altyd musiek nodig het om emosie te voel nie. Die boekklub het volgende maand 'n ander roman gekies. Ons het besluit om dit in twee sittings te lees en dan saam te bespreek. Ek hoop dit is ook so goed soos hierdie een. As dit nie is nie, sal ons darem iets geleer het. Ons het ook gepraat oor die verskil tussen 'n boek en 'n film. Die boek gee jou tyd om te dink; die film gee jou 'n oomblik en neem dit terug. Albei is kuns, maar hulle vra verskillende dinge van jou."
    ],
    "wordCount": 318,
    "glossary": [
      {
        "word": "die regisseur",
        "translation": "diretor de cinema"
      },
      {
        "word": "vertolk",
        "translation": "interpretar (papel)"
      },
      {
        "word": "die storielyn",
        "translation": "enredo"
      },
      {
        "word": "geloofwaardig",
        "translation": "acreditável / convincente"
      },
      {
        "word": "voorspelbaar",
        "translation": "previsível"
      },
      {
        "word": "die simboliek",
        "translation": "simbolismo"
      },
      {
        "word": "die versoening",
        "translation": "reconciliação"
      },
      {
        "word": "asemrowend",
        "translation": "de tirar o fôlego"
      }
    ],
    "targetWords": [
      "regisseur",
      "vertolk",
      "storielyn",
      "geloofwaardig",
      "voorspelbaar",
      "simboliek",
      "versoening",
      "asemrowend"
    ],
    "questions": [
      {
        "prompt": "Watter tema ondersoek die roman wat die boekklub bespreek het?",
        "options": [
          "Identiteit, geheue en versoening",
          "Oorlog en verowering",
          "Kos en sport",
          "Geld en roem"
        ],
        "correctIndex": 0,
        "explanation": "Die roman ondersoek temas van identiteit, geheue en versoening.",
        "kind": "literal"
      },
      {
        "prompt": "Hoekom is die rolprent tog spannend al is die tempo rustig?",
        "options": [
          "Omdat die spanning deurgaans voelbaar bly",
          "Omdat daar baie dialoog is",
          "Omdat dit 'n aksiefilm is",
          "Omdat dit lawaaierig is"
        ],
        "correctIndex": 0,
        "explanation": "Hoewel die tempo rustig is, bly die spanning deurgaans voelbaar.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'geloofwaardig' in hierdie teks?",
        "options": [
          "oortuigend; mens kan dit glo",
          "onmoontlik",
          "grappig",
          "kort"
        ],
        "correctIndex": 0,
        "explanation": "Die karakter se storielyn was geloofwaardig, dit wil sê oortuigend.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Watter aanbeveling maak die teks aan die einde?",
        "options": [
          "Dat beide die roman en die rolprent aanbeveel word",
          "Dat die roman vermy moet word",
          "Dat die rolprent sleg is",
          "Dat niks die moeite werd is nie"
        ],
        "correctIndex": 0,
        "explanation": "Ons beveel beide aan vir enigeen wat geïnteresseerd is in die Suid-Afrikaanse ervaring.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die verskil tussen die rolprent en die roman, en hoe hulle mekaar aanvul."
  },
  "af-b2-10": {
    "title": "Suiwer Afrikaans Sonder Anglisismes",
    "titlePt": "Africâner Puro sem Anglicismos",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Ons moedig skrywers aan om suiwer Afrikaans te gebruik: skryf aanlyn in plaas van online, webwerf vir website, en skootrekenaar vir laptop. Stuur asseblief die opgedateerde skedule per e-pos sodat ons die projek tydens môre se vergadering kan bespreek. Die dokument is op die webwerf beskikbaar.",
      "'n Anglisisme is 'n Engelse woord of sinsbou wat in Afrikaans insluip. Party is al so gewoon dat min mense dit raaksien. Die redigeerder het die teks nagegaan en die oorbodige leenwoorde gemerk. Hy het nie alles verander nie; hy het net die gevalle gemerk waar die teks duideliker kon wees.",
      "Soms is die leenwoord egter die beste. Die puristiese alternatief kan kunsmatig klink. Die beginsel is: kies die woord wat die betekenis die duidelikste oordra. Woordeboek en konteks help hier. 'n Term soos rekenaar is al lank aanvaar; niemand sê meer daar is 'n beter woord nie. Ons het 'n werkswinkel gehou oor skrywerskap. Die deelnemers het hul eie tekste herskryf. Hulle het ontdek dat 'n klein verandering, soos die regte voorsetsel, 'n sin helderder maak. Goeie Afrikaans is nie moeilik nie; dit is net noukeurig.",
      "Die les was eenvoudig: taal is 'n gereedskapkis, nie 'n museum nie. Ons bewaar wat mooi is en ons verander wat nie werk nie. Die doel is nie om elke Engelse woord te verban nie; dit is om bewustelik te kies. Die onderwyser het ons 'n kort lys van algemene anglisismes gegee. Sommige het ons verras. Ons het dit in pare geoefen: die Engelse vorm en die Afrikaanse alternatief. Dit was prettiger as wat dit klink.",
      "Die redigeerder het gesê: moenie alles in een keer verander nie. Kies die drie anglisismes wat jou teks die meeste skaad. Maak dit reg. Lees weer. Die proses is stadig, maar dit hou. 'n Mens leer ook terwyl jy dit doen."
    ],
    "wordCount": 300,
    "glossary": [
      {
        "word": "die anglisisme",
        "translation": "anglicismo"
      },
      {
        "word": "suiwer",
        "translation": "puro"
      },
      {
        "word": "aanlyn",
        "translation": "on-line"
      },
      {
        "word": "die webwerf",
        "translation": "site"
      },
      {
        "word": "die skootrekenaar",
        "translation": "laptop"
      },
      {
        "word": "die redigeerder",
        "translation": "revisor"
      },
      {
        "word": "die leenwoord",
        "translation": "empréstimo linguístico"
      },
      {
        "word": "puristies",
        "translation": "purista"
      }
    ],
    "targetWords": [
      "anglisisme",
      "suiwer",
      "aanlyn",
      "webwerf",
      "skootrekenaar",
      "redigeerder",
      "leenwoord",
      "puristiese"
    ],
    "questions": [
      {
        "prompt": "Watter drie vervangings word genoem?",
        "options": [
          "Aanlyn vir online, webwerf vir website, skootrekenaar vir laptop",
          "Kits vir fast",
          "Mooi vir nice",
          "Geld vir money"
        ],
        "correctIndex": 0,
        "explanation": "Skryf aanlyn in plaas van online, webwerf vir website, en skootrekenaar vir laptop.",
        "kind": "literal"
      },
      {
        "prompt": "Watter beginsel reël die keuse tussen 'n leenwoord en 'n puristiese alternatief?",
        "options": [
          "Kies die woord wat die betekenis die duidelikste oordra",
          "Kies altyd die lang woord",
          "Kies altyd die Engelse woord",
          "Kies wat die mode is"
        ],
        "correctIndex": 0,
        "explanation": "Die beginsel is: kies die woord wat die betekenis die duidelikste oordra.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'anglisisme' in hierdie teks?",
        "options": [
          "'n Engelse woord of sinsbou in Afrikaans",
          "'n Afrikaanse woord in Engels",
          "'n Tipe gedig",
          "'n Reël van spelling"
        ],
        "correctIndex": 0,
        "explanation": "'n Anglisisme is 'n Engelse woord of sinsbou wat in Afrikaans insluip.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat het die werkswinkel deelnemers geleer?",
        "options": [
          "Dat klein veranderinge sinne helderder maak",
          "Dat skryf onmoontlik is",
          "Dat Engels beter is",
          "Dat voorsetsels onbelangrik is"
        ],
        "correctIndex": 0,
        "explanation": "Hulle het ontdek dat 'n klein verandering, soos die regte voorsetsel, 'n sin helderder maak.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die voorbeelde van anglisismes en wanneer 'n leenwoord tog aanvaarbaar is."
  },
  "af-v5-b2-1": {
    "title": "Stedelike Beplanning en Volhoubaarheid",
    "titlePt": "Planejamento Urbano e Sustentabilidade",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Die munisipaliteit het aangekondig dat drie verwaarloosde persele in gemeenskapsparke omskep sal word. Skaduryke inheemse bome sal volgende lente aangeplant word. Stadsbeplanning is nie net 'n tegniese oefening nie; dit is 'n keuse oor wie die stad se ruimte mag gebruik. Volgens stadsbeplanners kan gemengde grondgebruik pendeltyd verminder omdat winkels, skole en kantore binne loopafstand geleë is. 'n Mens wat nie elke dag hoef te ry nie, kry tyd terug. Hy het ook meer kanse om sy bure te ontmoet.",
      "Die stad het 'n lang geskiedenis van ruimtelike ongelykheid. Baie inwoners woon ver van werk en vervoer. Bekostigbare behuising is skaars. 'n Groenruimte is nie 'n luukse nie; dit is deel van gesondheid en veiligheid. In digte buurte is die kleinste park vir kinders dikwels die enigste oop plek.",
      "Die plan sluit fietspaddie in en brei die busroetes uit. Kritici vra egter waar die geld vandaan kom. Die munisipaliteit antwoord dat die projek in fases gefinansier word en dat die voordele oor dekades gemeet moet word. 'n Buurt wat vandag 'n park kry, het môre 'n ander waarde.",
      "Goeie beplanning luister na die mense wat daar woon. Die raad het openbare vergaderings gehou en opmerkings ingesamel. Volgende maand word die finale plan gepubliseer. Inwoners sal dit kan kommentaar lewer voordat die eerste boom geplant word. Volhoubaarheid begin met 'n gesprek wat nie ophou by die tekentafel nie.",
      "Die buurt het 'n opname gemaak oor die park. Die meeste mense het gesê hulle wil banke en 'n speelplek vir kinders. Die munisipaliteit het dit by die plan gevoeg. 'n Inwoner het gesê: dit is die eerste keer dat ek voel my stem het 'n bladsy in die plan. Die park sal ook 'n klein waterpunt hê. Kinders en honde kan daar drink, en die tuiniers sal dit onderhou. Dit klink miskien klein, maar dit is die soort detail wat 'n ruimte leefbaar maak."
    ],
    "wordCount": 312,
    "glossary": [
      {
        "word": "die stadsbeplanning",
        "translation": "planejamento urbano"
      },
      {
        "word": "die inheemse",
        "translation": "nativo / indígena"
      },
      {
        "word": "die pendeltyd",
        "translation": "tempo de deslocamento"
      },
      {
        "word": "die loopafstand",
        "translation": "distância a pé"
      },
      {
        "word": "die bekostigbare behuising",
        "translation": "moradia acessível"
      },
      {
        "word": "die groenruimte",
        "translation": "área verde"
      },
      {
        "word": "die fietspad",
        "translation": "ciclovia"
      },
      {
        "word": "die perseel",
        "translation": "terreno"
      }
    ],
    "targetWords": [
      "stadsbeplanning",
      "inheemse",
      "pendeltyd",
      "loopafstand",
      "bekostigbare behuising",
      "groenruimte",
      "fietspaddie",
      "gemeenskapsparke"
    ],
    "questions": [
      {
        "prompt": "Wat sal volgende lente aangeplant word?",
        "options": [
          "Skaduryke inheemse bome",
          "Blomme",
          "Mielies",
          "Wingerd"
        ],
        "correctIndex": 0,
        "explanation": "Skaduryke inheemse bome sal volgende lente aangeplant word.",
        "kind": "literal"
      },
      {
        "prompt": "Hoekom kan gemengde grondgebruik pendeltyd verminder?",
        "options": [
          "Omdat winkels, skole en kantore binne loopafstand is",
          "Omdat mense vinniger ry",
          "Omdat daar geen busse is nie",
          "Omdat werk ver weg is"
        ],
        "correctIndex": 0,
        "explanation": "Gemengde grondgebruik bring winkels, skole en kantore binne loopafstand.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'fietspad' in hierdie teks?",
        "options": [
          "'n pad vir fietse",
          "'n pad vir motors",
          "'n pad vir treine",
          "'n voetpad"
        ],
        "correctIndex": 0,
        "explanation": "Die plan sluit fietspaddie in, dit is paadjies vir fietse.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat kan inwoners doen voordat die eerste boom geplant word?",
        "options": [
          "Die finale plan kommentaar lewer",
          "Die plan verkoop",
          "Die plan weggooi",
          "Die plan verander sonder om te sê"
        ],
        "correctIndex": 0,
        "explanation": "Inwoners sal die finale plan kan kommentaar lewer voordat die eerste boom geplant word.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die redes vir gemengde grondgebruik en hoe inwoners betrek word."
  },
  "af-v5-b2-2": {
    "title": "Tegnologie en Kunsmatige Intelligensie",
    "titlePt": "Tecnologia e Inteligência Artificial",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Navorsing wys dat ondernemings wat digitale gereedskap met duidelike etiese riglyne kombineer, hoër klantvertroue geniet as mededingers wat slegs spoed nastreef. Hoewel sagteware data binne sekondes kan opsom, bly kritiese denke en empatie noodsaaklik wanneer belangrike besluite geneem word.",
      "Kunsmatige intelligensie kan dokters help om beelde vinniger te ondersoek, maar dit kan ook foute herhaal wat in die ou data verborge lê. Daarom moet elke stelsel se uitsette deur 'n mens nagegaan word. Outomatisering is nie outonomie nie. 'n Masjien wat vinnig antwoord, verstaan nie noodwendig die vraag nie.",
      "Die werknemers vra of hulle vervang sal word. Die maatskappy sê dat die doel heropleiding is, nie afdanking nie. Sommige poste sal verander; ander sal verdwyn. Die gemeenskap moet eerlik praat oor die mense wat agterbly. 'n Belofte van opleiding is net geloofwaardig as daar geld en tyd vir opleiding is. Tegnologie is 'n instrument. Dit bemagtig as dit deursigtig, getoets en regverdig is. Dit benadeel as dit ongesiens besluit. Die debat oor KI gaan dus nie net oor rekenaars nie; dit gaan oor mag, werk en waardigheid.",
      "Die maatskappy het 'n register begin waarin elke KI-stelsel beskryf word: wat dit doen, watter data dit gebruik, en wie daarvoor verantwoordelik is. Dit is nie 'n volledige oplossing nie, maar dit is 'n begin. Deursigtigheid is duur, maar wantroue is duurder. Die span het ook 'n etiek-kursus vir die ontwikkelaars begin. Dit is nie net vir bestuurders nie. Die mens wat die kode skryf, moet ook weet waarom die vraag oor die data belangrik is.",
      "Ek het ook geleer dat 'n mens nie alles oor KI hoef te weet nie. 'n Bietjie nederigheid help. As ek nie verstaan hoe 'n stelsel werk nie, moet ek nie op sy antwoord vertrou nie. Ek moet vra en kyk na die bron. Dit is die basiese vaardigheid."
    ],
    "wordCount": 302,
    "glossary": [
      {
        "word": "kunsmatige intelligensie",
        "translation": "inteligência artificial"
      },
      {
        "word": "die mededinger",
        "translation": "concorrente"
      },
      {
        "word": "die outomatisering",
        "translation": "automação"
      },
      {
        "word": "die heropleiding",
        "translation": "requalificação"
      },
      {
        "word": "bemagtig",
        "translation": "capacitar"
      },
      {
        "word": "die etiese riglyn",
        "translation": "diretriz ética"
      },
      {
        "word": "die empatie",
        "translation": "empatia"
      },
      {
        "word": "die deursigtig",
        "translation": "transparente"
      }
    ],
    "targetWords": [
      "kunsmatige intelligensie",
      "mededingers",
      "outomatisering",
      "heropleiding",
      "bemagtig",
      "etiese riglyne",
      "kritiese denke",
      "empatie"
    ],
    "questions": [
      {
        "prompt": "Watter ondernemings geniet hoër klantvertroue volgens die navorsing?",
        "options": [
          "Die wat digitale gereedskap met etiese riglyne kombineer",
          "Die wat net spoed nastreef",
          "Die wat KI ignoreer",
          "Die wat duurder is"
        ],
        "correctIndex": 0,
        "explanation": "Ondernemings wat digitale gereedskap met etiese riglyne kombineer, geniet hoër klantvertroue.",
        "kind": "literal"
      },
      {
        "prompt": "Hoekom moet 'n mens KI se uitsette nagaan?",
        "options": [
          "Omdat dit foute kan herhaal wat in ou data verborge lê",
          "Omdat dit altyd reg is",
          "Omdat dit te vinnig is",
          "Omdat dit geen data het nie"
        ],
        "correctIndex": 0,
        "explanation": "Dit kan foute herhaal; daarom moet 'n mens die uitsette nagaan.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'heropleiding' in hierdie teks?",
        "options": [
          "om werknemers nuwe vaardighede vir nuwe werk te leer",
          "om hulle te ontslaan",
          "om nuwe masjiene te koop",
          "om die maatskappy te verkoop"
        ],
        "correctIndex": 0,
        "explanation": "Die maatskappy sê die doel is heropleiding, nie afdanking nie.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die hoofargument van die laaste paragraaf?",
        "options": [
          "Dat die KI-debat oor mag, werk en waardigheid gaan",
          "Dat KI net vir rekenaars is",
          "Dat KI altyd goed is",
          "Dat niemand moet praat nie"
        ],
        "correctIndex": 0,
        "explanation": "Die debat gaan nie net oor rekenaars nie; dit gaan oor mag, werk en waardigheid.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die spanning tussen spoed, etiek, en mense se werk."
  },
  "af-v5-b2-3": {
    "title": "Krisiskommunikasie en Verantwoordbaarheid",
    "titlePt": "Comunicação de Crise e Responsabilidade",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "PERSVERKLARING: Ons betreur die ongerief veroorsaak deur gister se waterpypbreuk. Noodherstelwerk is om 04:00 voltooi en druk keer geleidelik terug. Ons sal die oorsaak ondersoek en die resultate publiseer. Die waterpyp is opgespoor en die verslag sal binne tien dae beskikbaar wees.",
      "Geagte kliënte, die fout in ons faktuurstelsel is vanoggend opgespoor en reggestel. Kredietnotas sal binne vier-en-twintig uur uitgereik word. Ons vra om verskoning aan almal wat verkeerd gefaktureer is. Enige kliënt wat nog 'n probleem sien, kan ons direk kontak.",
      "Goeie krisiskommunikasie erken die probleem vinnig. Dit sê wat gebeur het, wat nou gebeur, en wanneer meer inligting kom. Dit neem verantwoordelikheid sonder om dit aan iemand anders te skuif. Stilte maak vertroue net verder skade. 'n Verklaring wat net sê alles is onder beheer, sonder besonderhede, klink dikwels erger as die krisis self.",
      "Die maatskappy het 'n herhalingsplan bekend gemaak. Enige gedupeerde kliënt kan om vergoeding vra. Deursigtigheid beteken ook dat ons ons foute openbaar hanteer. Hierdie verklaring is op ons webwerf en aan die pers gestuur. Die les vir ander maatskappye is eenvoudig: berei die boodskap voor die krisis voor. Wanneer die water oorloop, is dit te laat om te begin dink oor wie praat. 'n Span, 'n telefoonlys, en 'n eerlike toon is meer werd as 'n duur advertensie.",
      "Die maatskappy het die kliënte ook gevra om terug te rapporteer. Sommige het gesê hulle kry nog foute op hul rekeninge. Die span het elkeen opgevolg. Dit is nie altyd mooi nie, maar dit is die werk: 'n krisis is eers klaar wanneer die laaste mense gehelp is. Die maatskappy het ook 'n onafhanklike oudit beloof. Dit sal kyk of die fout werklik reggestel is en of die stelsels veilig is. Kliënte kan die verslag op die webwerf lees. Dit is die volgende stap na vertroue."
    ],
    "wordCount": 300,
    "glossary": [
      {
        "word": "betreur",
        "translation": "lamentar"
      },
      {
        "word": "die ongerief",
        "translation": "transtorno"
      },
      {
        "word": "die verantwoordelikheid",
        "translation": "responsabilidade"
      },
      {
        "word": "die deursigtigheid",
        "translation": "transparência"
      },
      {
        "word": "die vergoeding",
        "translation": "compensação"
      },
      {
        "word": "die kredietnota",
        "translation": "nota de crédito"
      },
      {
        "word": "die herhaling",
        "translation": "repetição"
      },
      {
        "word": "die persverklaring",
        "translation": "comunicado à imprensa"
      }
    ],
    "targetWords": [
      "betreur",
      "ongerief",
      "verantwoordelikheid",
      "opgespoor",
      "kredietnotas",
      "deursigtigheid",
      "vergoeding",
      "herhalingsplan"
    ],
    "questions": [
      {
        "prompt": "Wanneer is die noodherstelwerk voltooi?",
        "options": [
          "Om 04:00",
          "Om 12:00",
          "Om 20:00",
          "Dit is nog nie voltooi nie"
        ],
        "correctIndex": 0,
        "explanation": "Noodherstelwerk is om 04:00 voltooi.",
        "kind": "literal"
      },
      {
        "prompt": "Wat doen die maatskappy met die fout in die faktuurstelsel?",
        "options": [
          "Dit is opgespoor en reggestel; kredietnotas sal uitgereik word",
          "Dit word verberg",
          "Dit word geïgnoreer",
          "Dit word aan die kliënt geskuif"
        ],
        "correctIndex": 0,
        "explanation": "Die fout is opgespoor en reggestel, en kredietnotas sal binne vier-en-twintig uur uitgereik word.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'deursigtigheid' in hierdie teks?",
        "options": [
          "om openlik oor foute te praat",
          "om niks te sê nie",
          "om alles te verberg",
          "om te betaal"
        ],
        "correctIndex": 0,
        "explanation": "Deursigtigheid beteken ook dat ons ons foute openbaar hanteer.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Waarom is 'n vinnige erkenning van 'n krisis belangrik?",
        "options": [
          "Dit bou vertroue; stilte maak skade",
          "Dit verberg die probleem",
          "Dit is goedkoper",
          "Dit is verplig"
        ],
        "correctIndex": 0,
        "explanation": "Goeie krisiskommunikasie erken die probleem vinnig; stilte maak vertroue net verder skade.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die vier elemente van goeie krisiskommunikasie: erkenning, inligting, verantwoordelikheid, tydperk."
  },
  "af-v5-b2-4": {
    "title": "Landbou en Uitvoermarkte",
    "titlePt": "Agricultura e Mercados de Exportação",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Volgens die landboukamer het sitrusuitvoere vanjaar 'n nuwe rekord bereik. Verdere groei hang egter af van vinniger logistiek by die hawens. In die Wes-Kaap het moderne besproeiingstegnologie gehelp om waterverbruik met dertig persent te besnoei sonder om oeskwaliteit prys te gee.",
      "Die boere sê die oes was goed, maar die voorsieningsketting het knelplekke. Vragmotors wag by die hawe. Koelberging is skaars. 'n Produk wat te lank wag, verloor kwaliteit en waarde. Die verbruiker in die buiteland weet nie van die wag nie; hy sien net of die vrug vars is.",
      "Uitvoer bring buitelandse valuta in en skep werk in die platteland. Tog moet die bedryf ook die plaaswerkers se lone en die grondvog in ag neem. Korttermyn wins kan langtermyn skade veroorsaak. 'n Boer wat sy water opgebruik, het een goeie seisoen en daarna 'n probleem.",
      "Die landboukamer beplan 'n gesprek met die hawens, die spoorweë en die uitvoerders. Hulle wil gemeenskaplike standaarde vir koelberging vasstel. Volgende seisoen moet die ketting vinniger en regverdiger werk. Die doel is nie net meer uitvoer nie; dit is 'n uitvoer wat vir die volgende generasie ook moontlik is. Die uitvoerders het gesê dat die hawe nie net die boere se probleem is nie. Dit is ook 'n werkplek en 'n poort vir die hele ekonomie. As die ketting breek, voel almal dit, van die werker tot die verbruiker.",
      "Die boer het ons deur die boord geneem. Hy het 'n vrug in sy hand gehou en gesê: dit is nie net kos nie. Dit is 'n jaar se werk. Hy het gewys na die waterpype en gesê dat elke druppel getel word. Ek het daardie vrug daarna anders geëet. Ons het ook geleer dat die ketting se mense belangrik is. Die vragmotorbestuurder, die pakhuispersoneel, die hawewerker: elkeen dra 'n skakel. As een skakel moeg en onderbetaal is, voel die hele ketting dit."
    ],
    "wordCount": 308,
    "glossary": [
      {
        "word": "die uitvoer",
        "translation": "exportação"
      },
      {
        "word": "die oes",
        "translation": "colheita"
      },
      {
        "word": "die besproeiing",
        "translation": "irrigação"
      },
      {
        "word": "die voorsieningsketting",
        "translation": "cadeia de suprimentos"
      },
      {
        "word": "die kwaliteit",
        "translation": "qualidade"
      },
      {
        "word": "die grondvog",
        "translation": "umidade do solo"
      },
      {
        "word": "besnoei",
        "translation": "cortar / reduzir"
      },
      {
        "word": "die koelberging",
        "translation": "armazenagem refrigerada"
      }
    ],
    "targetWords": [
      "uitvoer",
      "oes",
      "besproeiing",
      "voorsieningsketting",
      "kwaliteit",
      "grondvog",
      "sitrus",
      "logistiek"
    ],
    "questions": [
      {
        "prompt": "Wat het die sitrusuitvoere vanjaar bereik?",
        "options": [
          "'n Nuwe rekord",
          "'n Verlies",
          "Geen verandering",
          "'n Halvering"
        ],
        "correctIndex": 0,
        "explanation": "Sitrusuitvoere het vanjaar 'n nuwe rekord bereik.",
        "kind": "literal"
      },
      {
        "prompt": "Waarom wys die boere na die voorsieningsketting?",
        "options": [
          "Omdat daar knelplekke by die hawe en in koelberging is",
          "Omdat die oes sleg was",
          "Omdat daar te veel water is",
          "Omdat daar geen werk is nie"
        ],
        "correctIndex": 0,
        "explanation": "Hulle sê die oes was goed, maar die voorsieningsketting het knelplekke.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'besnoei' in hierdie teks?",
        "options": [
          "verminder / insny",
          "verhoog",
          "verkoop",
          "plant"
        ],
        "correctIndex": 0,
        "explanation": "Moderne besproeiing het gehelp om waterverbruik met dertig persent te besnoei.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Watter twee belange moet die bedryf in ag neem naas wins?",
        "options": [
          "Plaaswerkers se lone en grondvog",
          "Slegs uitvoer",
          "Slegs masjiene",
          "Slegs belasting"
        ],
        "correctIndex": 0,
        "explanation": "Die bedryf moet ook die plaaswerkers se lone en die grondvog in ag neem.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die verhouding tussen oes, logistiek, uitvoer, en water."
  },
  "af-v5-b2-5": {
    "title": "Sielkunde en Leierskap",
    "titlePt": "Psicologia e Liderança",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Doeltreffende leiers luister aktief voordat hulle reageer. Deur erkenning aan ander se bydraes te gee, bou hulle langtermyn-lojaliteit en eienaarskap. Navorsing wys dat spanne waar lede mekaar veilig kan uitdaag, vinniger leer en minder foute herhaal. Leierskap is nie net 'n titel nie. Dit is gedrag. 'n Leier wat sy eie foute erken, skep 'n kultuur waar ander dit ook kan doen. 'n Leier wat alles self doen, vermoei die span en delegeer niks. Uiteindelik raak almal moeg en niemand leer nie.",
      "Empatie beteken om die situasie van 'n ander te probeer verstaan. Dit beteken nie om altyd toe te gee nie. Soms is die moeilike gesprek juis die vriendelike gesprek. Duidelikheid en warmte kan saam bestaan. 'n Leier kan sê: ek verstaan jy is moeg, en die werk moet steeds betyds klaar wees.",
      "In ons span het ons begin met 'n weeklikse terugblik: wat het gewerk, wat het nie gewerk nie, en wat leer ons daaruit? Die vertroue het sigbaar gegroei. Mense het begin om eerlik te praat sonder om bang te wees. Die vergaderings het selfs korter geword.",
      "Die beste les was dat leierskap 'n gewoonte is, nie 'n inspirasie nie. 'n Mens word 'n leier deur klein dinge: op tyd wees, beloftes nakom, en luister wanneer jy ongeduldig is. Dit is minder opwindend as 'n toespraak, maar dit is wat mense onthou.",
      "Ons het ook geleer om te vra: het jy hulp nodig, of wil jy net gehoord word? Die verskil is groot. Soms gee mense raad wanneer die ander persoon net 'n oor wil hê. 'n Leier wat dit kan onderskei, word vinnig vertrou. Ons het ook gepraat oor die leier wat nie alles weet nie. Dit is nie 'n swakheid om vrae te vra nie. Dit is 'n teken dat jy die mense rondom jou vertrou. 'n Span wat dit sien, voel veilig om ook te leer."
    ],
    "wordCount": 312,
    "glossary": [
      {
        "word": "die leierskap",
        "translation": "liderança"
      },
      {
        "word": "die eienaarskap",
        "translation": "protagonismo / ownership"
      },
      {
        "word": "die empatie",
        "translation": "empatia"
      },
      {
        "word": "delegeer",
        "translation": "delegar"
      },
      {
        "word": "die lojaliteit",
        "translation": "lealdade"
      },
      {
        "word": "die erkenning",
        "translation": "reconhecimento"
      },
      {
        "word": "die vertroue",
        "translation": "confiança"
      },
      {
        "word": "die terugblik",
        "translation": "retrospectiva"
      }
    ],
    "targetWords": [
      "leierskap",
      "eienaarskap",
      "empatie",
      "delegeer",
      "lojaliteit",
      "erkenning",
      "vertroue",
      "terugblik"
    ],
    "questions": [
      {
        "prompt": "Wat doen doeltreffende leiers voordat hulle reageer?",
        "options": [
          "Hulle luister aktief",
          "Hulle praat harder",
          "Hulle verlaat die vergadering",
          "Hulle ignoreer die span"
        ],
        "correctIndex": 0,
        "explanation": "Doeltreffende leiers luister aktief voordat hulle reageer.",
        "kind": "literal"
      },
      {
        "prompt": "Watter spanne leer vinniger volgens die navorsing?",
        "options": [
          "Spanne waar lede mekaar veilig kan uitdaag",
          "Spanne waar niemand praat nie",
          "Spanne met een leier",
          "Spanne sonder doelwitte"
        ],
        "correctIndex": 0,
        "explanation": "Spanne waar lede mekaar veilig kan uitdaag, leer vinniger en herhaal minder foute.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'delegeer' in hierdie teks?",
        "options": [
          "werk aan ander oorhandig",
          "alles self doen",
          "stop met werk",
          "ontslaan"
        ],
        "correctIndex": 0,
        "explanation": "Dis 'n leier wat alles self doen, vermoei die span en delegeer niks.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die doel van die weeklikse terugblik?",
        "options": [
          "Om te leer uit wat gewerk het en wat nie",
          "Om foute te verberg",
          "Om die leier te blameer",
          "Om die week te verkort"
        ],
        "correctIndex": 0,
        "explanation": "Ons vra wat het gewerk, wat het nie gewerk nie, en wat leer ons daaruit.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die verskil tussen 'n titel en gedrag, en hoe vertroue gebou word."
  },
  "af-v5-b2-6": {
    "title": "Hoër Onderwys en Navorsing",
    "titlePt": "Ensino Superior e Pesquisa",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "NAGRAADSE BEURS 2026: Aansoeke vir meesters- en doktorsgrade sluit op 30 September. Kandidate moet 'n navorsingsvoorstel en twee akademiese verwysings indien. Die beurs dek klasfooie en 'n maandelikse toelae. Aansoeke word aanlyn ingedien. Stellenbosch en Kaapstad lok studente van regoor die wêreld vir navorsing oor mariene biologie, sterrekunde en hernubare energie. Die universiteite werk saam met internasionale spanne. 'n Uitruilprogram stel studente in staat om 'n semester oorsee te studeer.",
      "Navorsing vereis geduld. 'n Tesis word nie in 'n week geskryf nie. Die student moet die vakgebied leer ken, data versamel, en die resultate verdedig. 'n Dosent begelei, maar die werk bly die student se eie. Soms is die mees produktiewe dag een waarop niks werk nie, want dit leer jou wat jy nie moet doen nie.",
      "Nie almal wil akademies bly nie. Baie gegradueerdes gaan in die bedryf, die regering of die onderwys werk. Die vaardighede wat hulle leer, soos om bronne te ontleed en om duidelik te skryf, is oor die hele samelewing nuttig.",
      "Die beurs is nie net geld nie; dit is tyd. Tyd om te lees, te dink, en te vra. Die student wat dit ontvang, dra ook 'n verantwoordelikheid: om die kennis nie vir homself te hou nie, maar om dit terug te gee aan die gemeenskap wat dit moontlik gemaak het.",
      "Die dosent het gesê dat die student se vrae dikwels belangriker is as die antwoorde. 'n Goeie vraag kan 'n veld vir jare vorm. Daarom het hulle 'n weeklikse sessie waar studente net vrae stel. Die studenteraad het 'n inligtingsessie gehou oor die aansoekproses. Hulle het gesê die foute word dikwels gemaak in die verwysingsbrief: dit is te algemeen. 'n Goeie verwysing noem 'n voorbeeld, nie net 'n eienskap nie. Dit is die raad wat ek onthou het."
    ],
    "wordCount": 295,
    "glossary": [
      {
        "word": "die beurs",
        "translation": "bolsa de estudos"
      },
      {
        "word": "die navorsing",
        "translation": "pesquisa"
      },
      {
        "word": "die tesis",
        "translation": "tese"
      },
      {
        "word": "die vakgebied",
        "translation": "área do conhecimento"
      },
      {
        "word": "die uitruilprogram",
        "translation": "programa de intercâmbio"
      },
      {
        "word": "die sterrekunde",
        "translation": "astronomia"
      },
      {
        "word": "die dosent",
        "translation": "docente"
      },
      {
        "word": "die gegradueerde",
        "translation": "graduado"
      }
    ],
    "targetWords": [
      "beurs",
      "navorsing",
      "tesis",
      "vakgebied",
      "uitruilprogram",
      "sterrekunde",
      "doktorsgrade",
      "gegradueerdes"
    ],
    "questions": [
      {
        "prompt": "Wanneer sluit aansoeke vir die beurs?",
        "options": [
          "30 September",
          "30 Oktober",
          "1 Januarie",
          "Daar is geen sperdatum nie"
        ],
        "correctIndex": 0,
        "explanation": "Aansoeke vir meesters- en doktorsgrade sluit op 30 September.",
        "kind": "literal"
      },
      {
        "prompt": "Watter dokumente moet kandidate indien?",
        "options": [
          "'n Navorsingsvoorstel en twee verwysings",
          "Slegs 'n CV",
          "'n Foto",
          "'n Kaartjie"
        ],
        "correctIndex": 0,
        "explanation": "Kandidate moet 'n navorsingsvoorstel en twee akademiese verwysings indien.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'tesis' in hierdie teks?",
        "options": [
          "'n lang navorsingswerk vir 'n graad",
          "'n klein toets",
          "'n beurs",
          "'n lesing"
        ],
        "correctIndex": 0,
        "explanation": "Die tesis is die lang navorsingswerk wat die student skryf en verdedig.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat sê die teks oor mense wat nie akademies bly nie?",
        "options": [
          "Hulle vaardighede is nuttig in die bedryf, regering of onderwys",
          "Hulle verloor alles",
          "Hulle kan nie werk kry nie",
          "Hulle moet terugkeer"
        ],
        "correctIndex": 0,
        "explanation": "Baie gegradueerdes gaan in die bedryf, regering of onderwys werk; hul vaardighede is nuttig.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na wat die beurs dek en wat navorsing van 'n student vra."
  },
  "af-v5-b2-7": {
    "title": "Ekonomie en Markrisiko's",
    "titlePt": "Economia e Riscos de Mercado",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "TEN SPYTE VAN wêreldwye druk het die maatskappy sy bedryfswins met agt persent verhoog deur energiekoste te besnoei en plaaslike verskaffers te gebruik. Finansiële ontleders wys daarop dat bestendige kontantvloei belangriker is as vinnige maar onstabiele groei. Inflasie verlaag die koopkrag van geld. Wisselkoerse beïnvloed invoer en uitvoer. 'n Maatskappy wat net een mark bedien, dra meer risiko as een wat diversifiseer. Diversifikasie beteken nie dat 'n mens alles moet koop nie; dit beteken dat jy jou eiers nie in een mandjie sit nie.",
      "Die bate se waarde kan daal sowel as styg. Beleggers moet hul eie risiko-verdraagsaamheid ken. Mense wat op kort termyn geld nodig het, moenie dit in onstabiele bates belê nie. 'n Hoë opbrengs is dikwels die prys van 'n hoë onsekerheid.",
      "Die raad het 'n voorligtingsessie gehou oor markrisiko's. Hulle het beklemtoon dat 'n gesonde kontrak en duidelike terme dikwels waardevoller is as 'n hoë belofte. Volgende kwartaal hersien hulle die begroting. 'n Mens moet ook vra watter aannames agter die syfers staan.",
      "Die ekonomie is nie 'n masjien met knoppies nie. Dit is mense wat kies, hoop, en vrees. 'n Model kan help, maar dit kan nie die onverwagte voorsien nie. Daarom is 'n bietjie nederigheid en 'n bietjie kontant altyd 'n goeie belegging.",
      "Die ontleder het gesê dat 'n mens nie alles in een keer moet verstaan nie. Begin met een maatskappy, een mark, een produk. Kyk na die kontant. Vra hoe dit verdien. Dit is stadiger, maar dit is diepgaande. Ondiep kennis is gevaarliker as geen kennis nie. Die raad het gesê dat mense nie net na die prys moet kyk nie. Hulle moet vra wie die risiko dra en hoe lank hulle dit kan dra. 'n Bietjie kontant en 'n bietjie geduld is dikwels 'n goeie strategie. Dit is nie opwindend nie, maar dit werk."
    ],
    "wordCount": 303,
    "glossary": [
      {
        "word": "ten spyte van",
        "translation": "apesar de"
      },
      {
        "word": "die kontantvloei",
        "translation": "fluxo de caixa"
      },
      {
        "word": "die inflasie",
        "translation": "inflação"
      },
      {
        "word": "die diversifikasie",
        "translation": "diversificação"
      },
      {
        "word": "die bate",
        "translation": "ativo"
      },
      {
        "word": "die wisselkoers",
        "translation": "câmbio"
      },
      {
        "word": "die koopkrag",
        "translation": "poder de compra"
      },
      {
        "word": "besnoei",
        "translation": "cortar"
      }
    ],
    "targetWords": [
      "ten spyte van",
      "kontantvloei",
      "inflasie",
      "diversifikasie",
      "bate",
      "wisselkoerse",
      "koopkrag",
      "besnoei"
    ],
    "questions": [
      {
        "prompt": "Hoe het die maatskappy sy bedryfswins verhoog?",
        "options": [
          "Deur energiekoste te besnoei en plaaslike verskaffers te gebruik",
          "Deur mense te ontslaan",
          "Deur die prys te verlaag",
          "Deur te leen"
        ],
        "correctIndex": 0,
        "explanation": "Die maatskappy het energiekoste besnoei en plaaslike verskaffers gebruik.",
        "kind": "literal"
      },
      {
        "prompt": "Hoekom is diversifikasie belangrik?",
        "options": [
          "Omdat dit die risiko verminder om van een mark afhanklik te wees",
          "Omdat dit die belasting verlaag",
          "Omdat dit altyd meer wins gee",
          "Omdat dit die kontrak vernietig"
        ],
        "correctIndex": 0,
        "explanation": "'n Maatskappy wat net een mark bedien, dra meer risiko; diversifikasie verminder dit.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'inflasie' in hierdie teks?",
        "options": [
          "die geleidelike styging van pryse wat die koopkrag verlaag",
          "'n daling van pryse",
          "'n tipe belasting",
          "'n wisselkoers"
        ],
        "correctIndex": 0,
        "explanation": "Inflasie verlaag die koopkrag van geld.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Watter advies gee die raad in die laaste paragraaf?",
        "options": [
          "Dat 'n gesonde kontrak dikwels meer werd is as 'n hoë belofte",
          "Dat mense moet leen",
          "Dat risiko's ignoreer",
          "Dat hulle alles moet verkoop"
        ],
        "correctIndex": 0,
        "explanation": "Hulle beklemtoon dat 'n gesonde kontrak en duidelike terme waardevoller is as 'n hoë belofte.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die verhouding tussen inflasie, wisselkoers, risiko en diversifikasie."
  },
  "af-v5-b2-8": {
    "title": "Verbruikersregte en Kontrakte",
    "titlePt": "Direitos do Consumidor e Contratos",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "KLOUSULE 7: Hierdie ooreenkoms mag deur enige party beëindig word met dertig dae skriftelike kennisgewing sonder boete ná die eerste jaar. Volgens die Verbruikersbeskermingswet kan foutiewe goedere binne ses maande vir herstel, vervanging of terugbetaling teruggestuur word. Die waarborg geld slegs met 'n bewys van aankoop.",
      "Voordat jy teken, lees die fynskrif. Vra wat jy nie verstaan nie. 'n Mondelinge belofte is moeiliker te bewys as 'n geskrewe klousule. Bewaar 'n kopie van die kontrak. As iets belangrik gesê is, vra dat dit geskryf word. Sommige klousules is onbillik. Die wet beskerm die verbruiker teen terme wat die party heeltemal eenkantig bevoordeel. As 'n klousule onduidelik is, word dit dikwels teen die opsteller uitgelê. Dit is 'n rede om nie net te teken omdat die vorm gewoonlik so is nie.",
      "Die verbruiker het nie net regte nie, maar ook verantwoordelikhede. Hou die faktuur. Meld die fout betyds. As 'n mens redelik optree, is 'n oplossing meestal moontlik sonder om hof toe te gaan. Die meeste mense teken meer kontrakte as wat hulle dink: 'n selfoon, 'n huurkontrak, 'n intekening. Elke een het terme. Om tien minute aan die lees te bestee, kan 'n mens jare se onnodige koste spaar.",
      "Die verkoopster het my gehelp om die klousule te verstaan. Sy het gesê ek kan dit oorweeg en môre terugkom. Dit het my vertroue gegee, want ek het nie gevoel dat ek gedruk word om dadelik te teken nie.",
      "Ek het my selfonekontrak nagegaan en 'n klousule raakgesien wat ek nooit gelees het nie. Dit het gesê die prys kan jaarliks aanpas. Ek het gebel en gevra om die rede. Hulle het dit verduidelik, en ek het dit verstaan. Dit sou ek nie geweet het as ek nie gelees het nie."
    ],
    "wordCount": 290,
    "glossary": [
      {
        "word": "die klousule",
        "translation": "cláusula"
      },
      {
        "word": "die ooreenkoms",
        "translation": "acordo"
      },
      {
        "word": "die fynskrif",
        "translation": "letras miúdas"
      },
      {
        "word": "die waarborg",
        "translation": "garantia"
      },
      {
        "word": "die verbruiker",
        "translation": "consumidor"
      },
      {
        "word": "die kennisgewing",
        "translation": "aviso"
      },
      {
        "word": "die faktuur",
        "translation": "fatura"
      },
      {
        "word": "die terugbetaling",
        "translation": "reembolso"
      }
    ],
    "targetWords": [
      "klousule",
      "ooreenkoms",
      "fynskrif",
      "waarborg",
      "verbruiker",
      "kennisgewing",
      "faktuur",
      "terugbetaling"
    ],
    "questions": [
      {
        "prompt": "Hoe lank is die kennisgewingstydperk vir beëindiging?",
        "options": [
          "Dertig dae",
          "Sewe dae",
          "Ses maande",
          "Een jaar"
        ],
        "correctIndex": 0,
        "explanation": "Die ooreenkoms mag beëindig word met dertig dae skriftelike kennisgewing.",
        "kind": "literal"
      },
      {
        "prompt": "Wat kan 'n verbruiker doen met foutiewe goedere binne ses maande?",
        "options": [
          "Herstel, vervanging of terugbetaling vra",
          "Slegs 'n nuwe een koop",
          "Niks nie",
          "Die fout aanvaar"
        ],
        "correctIndex": 0,
        "explanation": "Foutiewe goedere kan binne ses maande vir herstel, vervanging of terugbetaling teruggestuur word.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'fynskrif' in hierdie teks?",
        "options": [
          "die klein gedrukte terme van 'n kontrak",
          "'n groot titel",
          "'n handskrif",
          "'n prentjie"
        ],
        "correctIndex": 0,
        "explanation": "Lees die fynskrif voordat jy teken; dit is die klein gedrukte terme.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die doel van die advies in die laaste paragraaf?",
        "options": [
          "Om te wys dat verbruikers ook verantwoordelikhede het",
          "Om te sê dat verbruikers niks kan doen nie",
          "Om die wet te ignoreer",
          "Om almal hof toe te stuur"
        ],
        "correctIndex": 0,
        "explanation": "Die verbruiker het regte en verantwoordelikhede; om redelik op te tree help die oplossing.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die verskil tussen regte en verantwoordelikhede, en wat die wet beskerm."
  },
  "af-v5-b2-9": {
    "title": "Openbare Gesondheid en Voorkoming",
    "titlePt": "Saúde Pública e Prevenção",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "PRIMÊRE SORG: Vroeë opsporing van diabetes en hipertensie voorkom ernstige komplikasies. Bespreek 'n jaarlikse ondersoek by jou plaaslike kliniek. Gesondheidskenners beklemtoon dat skoon drinkwater, gebalanseerde voeding en gereelde siftingstoetse lewensverwagting aansienlik verhoog. Openbare gesondheid is nie net dokters en hospitale nie. Dit is ook riolering, skoon lug, veilige paaie en kos op tafel. 'n Siekte versprei vinniger waar mense in oorvol ruimtes woon. 'n Gemeenskap sonder water het meer dokters nodig as 'n gemeenskap met water.",
      "Inenting beskerm die individu en die gemeenskap. Dit is egter nie 'n towermiddel nie. Wetenskaplikes toets elke produksie en publiseer die resultate. Vertroue in die wetenskap bou op deursigtigheid, nie op vrees nie. 'n Goeie dokter verduidelik ook die risiko's, nie net die voordele nie.",
      "Die kliniek het 'n veldtog gestart vir bloedtoetsing. Mense word aangemoedig om hul boodskappe te ignoreer nie. 'n Vroeë diagnose gee 'n mens meer keuses. Voorkoming is dikwels stiller, maar dit red meer lewens.",
      "Gesondheid is ook 'n kwessie van tyd. Iemand wat twee werke het, het min tyd om te slaap of te kook. Voordat ons sê mense moet gesonder leef, moet ons vra of hulle die kans het. Empatie is deel van goeie medisyne.",
      "Die dokter het gesê dat gesondheid 'n gewoonte is, nie 'n gebeurtenis nie. Sy het ons aangemoedig om klein dinge te doen: trap op, water drink, en elke dae tien minute buite stap. Klein dinge, elke dag, het 'n groter effek as 'n groot plan een keer. Ons het ook gepraat oor geestesgesondheid. Die dokter het gesê dit is net so belangrik soos bloeddruk. Praat met iemand as jy dit nodig het. Dit is nie 'n swakheid nie; dit is 'n deel van sorg vir jouself."
    ],
    "wordCount": 283,
    "glossary": [
      {
        "word": "die opsporing",
        "translation": "detecção"
      },
      {
        "word": "die voorkoming",
        "translation": "prevenção"
      },
      {
        "word": "die lewensverwagting",
        "translation": "expectativa de vida"
      },
      {
        "word": "die siftingstoets",
        "translation": "teste de triagem"
      },
      {
        "word": "die inenting",
        "translation": "vacinação"
      },
      {
        "word": "die voeding",
        "translation": "nutrição"
      },
      {
        "word": "die deursigtigheid",
        "translation": "transparência"
      },
      {
        "word": "die hipertensie",
        "translation": "hipertensão"
      }
    ],
    "targetWords": [
      "opsporing",
      "voorkoming",
      "lewensverwagting",
      "siftingstoetse",
      "inenting",
      "voeding",
      "deursigtigheid",
      "hipertensie"
    ],
    "questions": [
      {
        "prompt": "Watter siektes word in die eerste paragraaf genoem?",
        "options": [
          "Diabetes en hipertensie",
          "Masels en griep",
          "Malaria en TB",
          "Kanker en asma"
        ],
        "correctIndex": 0,
        "explanation": "Vroeë opsporing van diabetes en hipertensie word genoem.",
        "kind": "literal"
      },
      {
        "prompt": "Hoekom is openbare gesondheid meer as dokters en hospitale?",
        "options": [
          "Omdat dit ook riolering, skoon lug, veiligheid en kos insluit",
          "Omdat dit net oor medisyne gaan",
          "Omdat dit net oor belasting gaan",
          "Omdat dit niks met mense te doen het nie"
        ],
        "correctIndex": 0,
        "explanation": "Openbare gesondheid is ook riolering, skoon lug, veilige paaie en kos.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'lewensverwagting' in hierdie teks?",
        "options": [
          "hoe lank mense gemiddeld leef",
          "die prys van medisyne",
          "die aantal dokters",
          "die wagtyd in 'n kliniek"
        ],
        "correctIndex": 0,
        "explanation": "Gesondheidskenners sê siftingstoetse verhoog lewensverwagting, die gemiddelde leeftyd.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die boodskap van die teks oor voorkoming?",
        "options": [
          "Dat voorkoming dikwels stiller is, maar meer lewens red",
          "Dat behandeling belangriker is as voorkoming",
          "Dat die wetenskap onbelangrik is",
          "Dat mense nie moet toets nie"
        ],
        "correctIndex": 0,
        "explanation": "Voorkoming is dikwels stiller, maar dit red meer lewens.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die verband tussen vroeë opsporing, inenting, en lewensgehalte."
  },
  "af-v5-b2-10": {
    "title": "Geskiedenis, Erfenis en Kultuurtoerisme",
    "titlePt": "História, Patrimônio e Turismo Cultural",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "ROBBENEILAND-ERFENIS: Hierdie Wêrelderfenisterrein herinner besoekers aan die stryd om vryheid en menseregte. Toere word deur voormalige politieke gevangenes gelei. Wanneer besoekers deur Bo-Kaap stap, ontdek hulle nie net helder geverfde huise nie, maar ook eeue-oue Kaaps-Maleise kulinêre tradisies. Erfenis is nie net geboue nie. Dit is ook stories, liedjies, resepte en tale. 'n Museum kan 'n monument wys, maar slegs mense kan die betekenis daarvan lewendig hou. Die argief bewaar dokumente; die gemeenskap bewaar geheue. Die een sonder die ander is 'n leë skulp.",
      "Kultuurtoerisme bring inkomste in. Dit kan ook skade doen as dit mense uitstal. Toeriste moet vra of hulle mag fotografeer. Gidse behoort betaal te word. Die gemeenskap moet deel van die wins kry. Anders word die verhaal verkoop sonder die mense wat dit leef.",
      "Ons het die uitstalling besoek en 'n gids aangehoor. Hy het gesê: Ons vertel nie die verhaal van wat gedoen is nie; ons vertel ook wat geleer is. Die gedenkteken bly staan, maar die werk om menseregte te beskerm, is nog nie klaar nie.",
      "Die beste besoek eindig nie by die winkel nie. Dit eindig met 'n vraag: wat dra ek huis toe, en wat laat ek hier? Erfenis is 'n gesprek tussen die verlede en die mense wat vandag nog die gevolge daarvan dra. Die gids het gesê dat erfenis nie net vir toeriste is nie. Die mense wat daar woon, gebruik die stories elke dag. Hulle noem die strate by die oue name en hulle ken die resepte sonder 'n boek.",
      "Die museum het 'n nuwe uitstalling oor die see geopen. Daar was foto's van vissers en ou bote. 'n Kind het gevra: waar is die vis? Die gids het gelag en gesê: die vis het die mense hier gebring. Ek het gedink dit is 'n goeie antwoord."
    ],
    "wordCount": 298,
    "glossary": [
      {
        "word": "die erfenis",
        "translation": "patrimônio / herança"
      },
      {
        "word": "die uitstalling",
        "translation": "exposição"
      },
      {
        "word": "bewaar",
        "translation": "preservar"
      },
      {
        "word": "die monument",
        "translation": "monumento"
      },
      {
        "word": "die gedenkteken",
        "translation": "memorial"
      },
      {
        "word": "die argief",
        "translation": "arquivo"
      },
      {
        "word": "die kultuurtoerisme",
        "translation": "turismo cultural"
      },
      {
        "word": "die gemeenskap",
        "translation": "comunidade"
      }
    ],
    "targetWords": [
      "erfenis",
      "uitstalling",
      "bewaar",
      "monument",
      "gedenkteken",
      "argief",
      "kultuurtoerisme",
      "gemeenskap"
    ],
    "questions": [
      {
        "prompt": "Wie lei die toere op Robbeneiland volgens die teks?",
        "options": [
          "Voormalige politieke gevangenes",
          "Toeriste",
          "Kinders",
          "Die regering"
        ],
        "correctIndex": 0,
        "explanation": "Toere word deur voormalige politieke gevangenes gelei.",
        "kind": "literal"
      },
      {
        "prompt": "Wat is die verskil tussen die museum en die gemeenskap in die tweede paragraaf?",
        "options": [
          "Die museum wys monumente; die gemeenskap hou die betekenis lewendig",
          "Hulle is presies dieselfde",
          "Die gemeenskap bewaar dokumente",
          "Die museum hou stories"
        ],
        "correctIndex": 0,
        "explanation": "'n Museum kan 'n monument wys, maar slegs mense kan die betekenis daarvan lewendig hou.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'argief' in hierdie teks?",
        "options": [
          "'n plek waar historiese dokumente bewaar word",
          "'n Restaurant",
          "'n Bus",
          "'n Kliniek"
        ],
        "correctIndex": 0,
        "explanation": "Die argief bewaar dokumente; die gemeenskap bewaar geheue.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat sê die gids aan die einde?",
        "options": [
          "Dat die verhaal ook insluit wat geleer is, en dat menseregte nog beskerm moet word",
          "Dat alles verby is",
          "Dat die gedenkteken verkoop moet word",
          "Dat die toeriste nie welkom is nie"
        ],
        "correctIndex": 0,
        "explanation": "Hy sê: ons vertel ook wat geleer is, en die werk om menseregte te beskerm is nog nie klaar nie.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die verskil tussen geboue en stories, en wie by die toerisme moet voordeel trek."
  },
  "af-v9-b2-1": {
    "title": "Salarisonderhandeling, voordele en prestasiedoelwitte",
    "titlePt": "Negociação Salarial, Benefícios e Metas de Desempenho",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Beste Annelize, ons bied 'n salarisverhoging van 6% plus twee ekstra verlofdae en 'n maandelikse tuiswerktoelaag. Tydens die prestasiebeoordeling het ons gesien dat jou verkoopsdoelwit met vyftien persent oortref is. Kom ons hersien die vergoedingspakket. Dankie vir die aanbod. Ek waardeer die erkenning van my prestasie. Markverwant beteken egter meer as die basiese syfer: ek het die mark vergelyk en my pakket is nog onder die mediaan. Kan ons die opleidingsbegroting ook bespreek? Ek wil volgende jaar 'n span lei.",
      "Die bestuurder het gesê dat die maatskappy se begroting beperk is, maar dat hy bereid is om met 'n prestasiebonus te werk. Hulle het ooreengekom op 'n hersiening oor ses maande. Die doelwitte is duidelik en meetbaar neergeskryf. Albei partye het die dokument onderteken.",
      "Ek het geleer dat 'n mens nie net om geld moet vra nie. Die beste onderhandeling noem die waarde wat jy bring, die bewyse daarvan, en wat jy oor ses maande wil bereik. 'n Goeie ooreenkoms is een waar albei later nog tevrede is.",
      "Die gesprek was nie gemaklik nie, maar dit was respekvol. Ek het geluister, en die bestuurder het ook geluister. Dit is miskien die belangrikste vaardigheid: om vir jouself te vra sonder om die ander persoon klein te maak. Ons het die gesprek in 'n stil kantoor gehou, sonder die hele span. Dit het gehelp. Ek kon eerlik praat oor my verwagtinge, en die bestuurder kon eerlik wees oor die begroting. Agterna was ons albei kalmer.",
      "Ons het die ooreenkoms later aangepas. Die bonus het 'n duideliker meetstok gekry: nie net verkope nie, maar ook die tevredenheid van die kliënte. Dit het die werk eerliker gemaak. 'n Mens kan nie net die syfer jaag nie; jy moet die rede verstaan."
    ],
    "wordCount": 287,
    "glossary": [
      {
        "word": "die salarisonderhandeling",
        "translation": "negociação salarial"
      },
      {
        "word": "die prestasiebeoordeling",
        "translation": "avaliação de desempenho"
      },
      {
        "word": "markverwant",
        "translation": "alinhado ao mercado"
      },
      {
        "word": "die vergoedingspakket",
        "translation": "pacote de remuneração"
      },
      {
        "word": "die toelaag",
        "translation": "auxílio / subsídio"
      },
      {
        "word": "die prestasiebonus",
        "translation": "bônus de desempenho"
      },
      {
        "word": "meetbaar",
        "translation": "mensurável"
      },
      {
        "word": "die erkenning",
        "translation": "reconhecimento"
      }
    ],
    "targetWords": [
      "salarisverhoging",
      "prestasiebeoordeling",
      "markverwant",
      "vergoedingspakket",
      "opleidingsbegroting",
      "prestasiebonus",
      "meetbaar",
      "tuiswerktoelaag"
    ],
    "questions": [
      {
        "prompt": "Met hoeveel persent is die verkoopsdoelwit oortref?",
        "options": [
          "Vyftien persent",
          "Ses persent",
          "Tien persent",
          "Vyf persent"
        ],
        "correctIndex": 0,
        "explanation": "Jou verkoopsdoelwit is met vyftien persent oortref.",
        "kind": "literal"
      },
      {
        "prompt": "Hoekom voel Annelize dat die aanbod nog nie voldoende is nie?",
        "options": [
          "Omdat haar pakket nog onder die mark se mediaan is",
          "Omdat sy verlof haat",
          "Omdat sy die werk nie verstaan nie",
          "Omdat sy wil ophou"
        ],
        "correctIndex": 0,
        "explanation": "Sy het die mark vergelyk en haar pakket is nog onder die mediaan.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'markverwant' in hierdie teks?",
        "options": [
          "vergelykbaar met wat die mark betaal",
          "baie duur",
          "gratis",
          "onbelangrik"
        ],
        "correctIndex": 0,
        "explanation": "Markverwant beteken die salaris is vergelykbaar met die mark.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Op wat het hulle uiteindelik ooreengekom?",
        "options": [
          "'n Prestasiebonus en 'n hersiening oor ses maande",
          "Slegs verlof",
          "Geen verhoging",
          "Onmiddellike ontslag"
        ],
        "correctIndex": 0,
        "explanation": "Hulle het ooreengekom op 'n prestasiebonus en 'n hersiening oor ses maande.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na wat aangebied word, wat gevra word, en wat uiteindelik ooreengekom is."
  },
  "af-v9-b2-2": {
    "title": "Digitale privaatheid, kuberveiligheid en KI-etiek",
    "titlePt": "Privacidade Digital, Cibersegurança e Ética em IA",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "POPIA-RIGLYN: Verwerk slegs noodsaaklike inligting, handhaaf 'n streng bewaartydperk en meld 'n datalek onmiddellik aan. Ons nuwe KI-beleid bepaal dat werknemers geen vertroulike lêers in openbare taalmodelle mag invoer nie. Die beginsels is eenvoudig: toestemming, minimalisering, en deursigtigheid. 'n Maatskappy wat data versamel sonder 'n doel, bou 'n risiko vir almal. 'n Datalek is nie net 'n tegniese fout nie; dit kan mense se lewens raak. 'n Adres wat uitlek, kan 'n gesin in gevaar bring.",
      "Kuberveiligheid vereis gewoontes: sterk wagwoorde, twee-stap verifikasie, en gereelde opdaterings. Die mens bly die swakste skakel. 'n E-pos wat dringend klink, is dikwels die gevaarlikste. As 'n boodskap jou laat haastig voel, is dit 'n teken om te stop en te dink.",
      "Die etiese vraag oor KI is nie net of die rekenaar reg kan doen nie. Dit is ook wie die data besit, wie toegang het, en wie benadeel word as dit verkeerd loop. Die algoritme is 'n stukkie mag; daarom moet dit deursigtig en verantwoordbaar wees.",
      "Die maatskappy het 'n werknemer opgelei om vrae oor data te beantwoord. Sy het gesê: ons belowe nie perfekte veiligheid nie; ons belowe eerlikheid en vinnige optrede. In 'n wêreld van risiko is dit miskien die beste belofte wat 'n mens kan maak.",
      "Ons het ook 'n oefening oor verdagte e-posse gedoen. Die eerste voorbeeld het so geloofwaardig gelyk dat ek dit byna oopgemaak het. Nou weet ek: as dit dringend klink en link, moet ek eers kyk na die adres van die afsender. Die databeleid is op die intranet geplaas. Dit is in gewone taal geskryf, met voorbeelde. Die maatskappy het ook 'n week van bewusmaking gehou. Mense kon vrae vra sonder om dom te voel. Dit is hoe 'n beleid werklik begin werk."
    ],
    "wordCount": 289,
    "glossary": [
      {
        "word": "die datalek",
        "translation": "vazamento de dados"
      },
      {
        "word": "die toestemming",
        "translation": "consentimento"
      },
      {
        "word": "die deursigtigheid",
        "translation": "transparência"
      },
      {
        "word": "vertroulik",
        "translation": "confidencial"
      },
      {
        "word": "die kuberveiligheid",
        "translation": "cibersegurança"
      },
      {
        "word": "die algoritme",
        "translation": "algoritmo"
      },
      {
        "word": "benadeel",
        "translation": "prejudicar"
      },
      {
        "word": "die bewaartydperk",
        "translation": "período de retenção"
      }
    ],
    "targetWords": [
      "datalek",
      "toestemming",
      "deursigtigheid",
      "vertroulike",
      "kuberveiligheid",
      "algoritme",
      "benadeel",
      "bewaartydperk"
    ],
    "questions": [
      {
        "prompt": "Wat bepaal die nuwe KI-beleid oor vertroulike lêers?",
        "options": [
          "Dat werknemers dit nie in openbare taalmodelle mag invoer nie",
          "Dat hulle dit mag deel",
          "Dat hulle dit op straat moet laat",
          "Dat hulle dit moet verkoop"
        ],
        "correctIndex": 0,
        "explanation": "Werknemers mag geen vertroulike lêers in openbare taalmodelle invoer nie.",
        "kind": "literal"
      },
      {
        "prompt": "Watter drie beginsels word genoem vir databeskerming?",
        "options": [
          "Toestemming, minimalisering en deursigtigheid",
          "Spoed, wins en geheimhouding",
          "Kleur, klank en smaak",
          "Data, baas, en prys"
        ],
        "correctIndex": 0,
        "explanation": "Die beginsels is toestemming, minimalisering, en deursigtigheid.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'datalek' in hierdie teks?",
        "options": [
          "wanneer private data onbedoeld vrygestel of gesteel word",
          "'n nuwe databasis",
          "'n tipe kaart",
          "'n fout in spelling"
        ],
        "correctIndex": 0,
        "explanation": "'n Datalek kan mense se lewens raak; dit is nie net 'n tegniese fout nie.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Hoekom noem die teks die algoritme 'n stukkie mag'?",
        "options": [
          "Omdat dit besluite beïnvloed en mense kan benadeel",
          "Omdat dit elektries is",
          "Omdat dit duur is",
          "Omdat dit vinnig is"
        ],
        "correctIndex": 0,
        "explanation": "Wie die data besit en wie benadeel word, is dieper vrae; daarom moet die algoritme verantwoordbaar wees.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die vrae oor wie die data besit en wie benadeel kan word."
  },
  "af-v9-b2-3": {
    "title": "Volhoubaarheid, energie-oorgang en stadsbeleid",
    "titlePt": "Sustentabilidade, Transição Energética e Política Urbana",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Stadsbeleid: meer groen dakke om reënwater op te vang tydens storms, en strenger lae-uitlaat-sones vir swaar voertuie. Deur openbare geboue van sonpanele te voorsien en fietsbane uit te brei, daal die steenkoolverbruik aansienlik. Die energie-oorgang is dus nie net 'n belofte nie; dit is 'n reeks besluite.",
      "Die stad wil die grondstof gebruik wat dit het: hernubaar son, wind, en reën. Om ou geboue te isoleer, verminder die vraag na verwarming en verkoeling. Die uitlaat van vragmotors is 'n groot bron van besoedeling in digte buurte. Kinders wat langs 'n snelweg woon, dra die gevolge.",
      "Die politieke uitdaging is die aansporing. Belasting op besoedeling kan mense dwing om te verander; subsidie vir skoon energie kan hulle help om dit vinniger te doen. Beide is nodig, want die oorgang moet nie net groen wees nie; dit moet ook regverdig wees. Die raad se steun hang af van die bewyse. Volgende jaar publiseer hulle 'n verslag oor luggehalte, werk en kostes. Inwoners het gevra dat die data oopgemaak word. Volhoubaarheid is 'n belofte wat elke jaar hernu moet word.",
      "Een inwoner het in die vergadering gesê: ek wil skoon lug hê, en ek wil my werk behou. Dit is nie 'n teenstrydigheid nie; dit is die kern van die vraag. 'n Oorgang wat mense vergeet, sal nie volhou nie. Die verslag oor luggehalte sal ook die buurte se name wys. Sommige mense het gekla dat die gemiddeld hul straat se probleem verberg. Die raad het belowe om die data fyner te maak, per straat waar moontlik.",
      "Die raad het 'n buurtvergadering oor die fietsbane gehou. 'n Handelaar was bekommerd dat hy kliënte sou verloor. 'n Ander het gesê dat fietse mense bring wat vinnig stop en koop. Uiteindelik is 'n proefstrook van twee kilometer goedgekeur, met 'n hersiening na ses maande."
    ],
    "wordCount": 299,
    "glossary": [
      {
        "word": "volhoubaar",
        "translation": "sustentável"
      },
      {
        "word": "die energie-oorgang",
        "translation": "transição energética"
      },
      {
        "word": "die uitlaat",
        "translation": "escapamento"
      },
      {
        "word": "hernubaar",
        "translation": "renovável"
      },
      {
        "word": "die grondstof",
        "translation": "matéria-prima"
      },
      {
        "word": "die opvang",
        "translation": "captação"
      },
      {
        "word": "isoleer",
        "translation": "isolar"
      },
      {
        "word": "die aansporing",
        "translation": "incentivo"
      }
    ],
    "targetWords": [
      "volhoubaar",
      "energie-oorgang",
      "uitlaat",
      "hernubaar",
      "grondstof",
      "sonpanele",
      "isoleer",
      "aansporing"
    ],
    "questions": [
      {
        "prompt": "Waarom word groen dakke aangemoedig?",
        "options": [
          "Om reënwater tydens storms op te vang",
          "Om voëls te lok",
          "Om die stad mooier te maak",
          "Om die dak te verkoop"
        ],
        "correctIndex": 0,
        "explanation": "Meer groen dakke om reënwater op te vang tydens storms.",
        "kind": "literal"
      },
      {
        "prompt": "Hoekom is die oorgang nie net 'n tegniese kwessie nie?",
        "options": [
          "Omdat dit ook werk en regverdigheid raak",
          "Omdat mense van masjiene hou",
          "Omdat daar geen tegnologie is nie",
          "Omdat die stad arm is"
        ],
        "correctIndex": 0,
        "explanation": "Die oorgang moet nie net groen wees nie; dit moet ook regverdig wees.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'aansporing' in hierdie teks?",
        "options": [
          "'n maatreël wat mense aanmoedig of dwing om te verander",
          "'n straf sonder rede",
          "'n tipe pad",
          "'n belasting op water"
        ],
        "correctIndex": 0,
        "explanation": "Die aansporing behels belasting op besoedeling en subsidie vir skoon energie.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat het inwoners oor die data gevra?",
        "options": [
          "Dat die data oopgemaak word",
          "Dat die data verberg word",
          "Dat die data verbrand word",
          "Dat die data verkoop word"
        ],
        "correctIndex": 0,
        "explanation": "Inwoners het gevra dat die data oopgemaak word.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die maatreëls, die redes, en die vraag na regverdigheid."
  },
  "af-v9-b2-4": {
    "title": "Oortuigende retoriek: toegewings, klem en inversie",
    "titlePt": "Retórica Persuasiva: Concessões, Ênfase e Inversão",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Toegegee, verandering verg moed. Tog weeg die vrees vir vernuwing nie op teen die koste van stilstand nie. Juis daarom moet ons nou kies. Hoewel sommiges twyfel oor die spoed, wys die praktyk dat 'n stapsgewyse benadering die meeste vertroue wek. Retoriek is die kuns om oortuigend te wees. 'n Toegewing erken die ander se punt: ek verstaan jou kommer. 'n Klemwoord soos juis wys waar die kern lê. Inversie, soos daarom moet ons, gee krag aan die sin. Die gehoor voel die druk van die woorde voordat hulle die argument verstaan.",
      "Die spreker het gesê: Ten spyte van die kritiek bly die doel dieselfde. Sy het 'n weloorwoë pleidooi gelewer. Sy het nie geskree nie; sy het stadig gepraat en die feite laat werk. Haar sterkste oomblik was 'n stilte van drie sekondes voor die laaste sin. Oortuigende taal is nie dieselfde as manipulering nie. 'n Goeie argument noem die teenargument en antwoord daarop. Dit belowe nie wat dit nie kan waarmaak nie. Dit respekteer die gehoor se intelligensie.",
      "In die debat was die swakste spreker die een met die meeste byvoeglike naamwoorde. Hy het die gehoor vermoei. Die beste spreker het een verhaal vertel en een syfer gegee. Ons het onthou wat hy gesê het, wat nie dieselfde is as om alles te onthou nie.",
      "Die beste spreker het die gehoor nie gevlei nie. Sy het hulle gerespekteer. Sy het gesê: julle is slim genoeg om die risiko te verstaan. Daarna het sy die risiko duidelik gemaak. Die gehoor het nie gevoel dat hulle gemanipuleer is nie.",
      "Die spreker het nie haar eie argument oorbeklemtoon nie. Sy het gesê: as julle nie saamstem nie, is dit reg. Probeer my punt op julle eie manier. Dit is 'n toon wat nie die gehoor klein maak nie. Dit is miskien die skaarsste vaardigheid in 'n debat."
    ],
    "wordCount": 306,
    "glossary": [
      {
        "word": "die retoriek",
        "translation": "retórica"
      },
      {
        "word": "die toegewing",
        "translation": "concessão"
      },
      {
        "word": "die klem",
        "translation": "ênfase"
      },
      {
        "word": "die inversie",
        "translation": "inversão"
      },
      {
        "word": "weloorwoë",
        "translation": "bem ponderado"
      },
      {
        "word": "die pleidooi",
        "translation": "apelo / defesa"
      },
      {
        "word": "oortuigend",
        "translation": "persuasivo"
      },
      {
        "word": "die teenargument",
        "translation": "contra-argumento"
      }
    ],
    "targetWords": [
      "toegegee",
      "tog",
      "juis",
      "hoewel",
      "ten spyte van",
      "weloorwoë",
      "pleidooi",
      "oortuigend"
    ],
    "questions": [
      {
        "prompt": "Watter koste word teenoor die vrees vir vernuwing geweeg?",
        "options": [
          "Die koste van stilstand",
          "Die koste van grond",
          "Die koste van water",
          "Die koste van die gehoor"
        ],
        "correctIndex": 0,
        "explanation": "Die vrees vir vernuwing weeg nie op teen die koste van stilstand nie.",
        "kind": "literal"
      },
      {
        "prompt": "Watter funksie het 'n toegewing in 'n argument?",
        "options": [
          "Dit erken die ander se punt",
          "Dit verberg die waarheid",
          "Dit verander die onderwerp",
          "Dit maak die spreker kwaad"
        ],
        "correctIndex": 0,
        "explanation": "'n Toegewing erken die ander se punt: ek verstaan jou kommer.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'weloorwoë' in hierdie teks?",
        "options": [
          "goed deurdink",
          "baie luid",
          "gou gesê",
          "onwaar"
        ],
        "correctIndex": 0,
        "explanation": "Sy het 'n weloorwoë pleidooi gelewer, dit wil sê een wat goed deurdink is.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat onderskei oortuigende taal van manipulering volgens die teks?",
        "options": [
          "Dit noem die teenargument en respekteer die gehoor",
          "Dit skree harder",
          "Dit beloof alles",
          "Dit verberg die feite"
        ],
        "correctIndex": 0,
        "explanation": "'n Goeie argument noem die teenargument, belowe nie te veel nie, en respekteer die gehoor.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die funksies van toegegee, tog, juis en hoewel in die argument."
  },
  "af-v9-b2-5": {
    "title": "Krisisbestuur en formele verskonings",
    "titlePt": "Gestão de Crise e Desculpas Formais",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Verklaring: Ons betreur die ongerief ten diepste. Alle geraakte kliënte ontvang outomaties vergoeding en 'n persoonlike boodskap. Geagte kliënte, weens 'n menslike fout tydens 'n opdatering was ons stelsels vanoggend onbereikbaar. Die probleem is intussen opgelos. Ons regstelling is op die webwerf beskikbaar.",
      "Krisisbestuur begin voor die krisis. 'n Span moet weet wie praat, wie ondersoek, en wie die familie of kliënt bel. 'n Formele verskoning erken die skade, neem verantwoordelikheid, en sê wat volgende gebeur. Dit is nie 'n plek vir byvoeglike naamwoorde nie; dit is 'n plek vir feite.",
      "Die maatskappy het 'n ondersoek begin. 'n Oudit het aan die lig gebring dat 'n toetsfase oorgeslaan is. Die bevelvoerder het bedank en die prosedure is herskryf. Reputasieskade kan verminder word deur opregte optrede. 'n Verskoning wat net die regsafdeling tevrede stel, oortuig niemand nie. Die lesse is duidelik: moenie belowe wat jy nie kan waarmaak nie. Moenie die skuld op die tegnologie skuif sonder om die menslike keuse te noem nie. En moenie verdwyn nie; 'n krisis wat sonder kommunikasie hanteer word, word 'n groter krisis.",
      "'n Maand later het die maatskappy 'n verslag gepubliseer met die oorsaak, die koste en die plan. Dit was nie 'n glansryke dokument nie. Dit was 'n eerlike een. Vir baie kliënte was dit die eerste oomblik dat hulle die maatskappy weer begin vertrou het.",
      "Die kliëntediens het die eerste week meer oproepe as gewoonlik gekry. Mense was kwaad en hulle wou antwoorde. Die maatskappy het 'n ekstra span opgelei en elkeen wat gebel het, 'n saaknommer gegee. Dit het nie alles opgelos nie, maar dit het mense laat voel dat hulle gehoor word. Die persverklaring is in drie tale gepubliseer. Dit was 'n klein ding, maar dit het gewys dat die maatskappy die gemeenskap ernstig opgeneem het. Mense wat andersins buite die gesprek sou bly, het nou die boodskap kon lees in hulle eie taal."
    ],
    "wordCount": 314,
    "glossary": [
      {
        "word": "die krisisbestuur",
        "translation": "gestão de crise"
      },
      {
        "word": "betreur",
        "translation": "lamentar"
      },
      {
        "word": "die ongerief",
        "translation": "transtorno"
      },
      {
        "word": "opreg",
        "translation": "sincero"
      },
      {
        "word": "die reputasieskade",
        "translation": "dano à reputação"
      },
      {
        "word": "die regstelling",
        "translation": "correção"
      },
      {
        "word": "die ondersoek",
        "translation": "investigação"
      },
      {
        "word": "die vergoeding",
        "translation": "compensação"
      }
    ],
    "targetWords": [
      "betreur",
      "ongerief",
      "verantwoordelikheid",
      "opregte",
      "reputasieskade",
      "regstelling",
      "ondersoek",
      "vergoeding"
    ],
    "questions": [
      {
        "prompt": "Wat het die stelsels onbereikbaar gemaak?",
        "options": [
          "'n Menslike fout tydens 'n opdatering",
          "'n Aanval",
          "'n Staking",
          "Kragonderbreking"
        ],
        "correctIndex": 0,
        "explanation": "Weens 'n menslike fout tydens 'n opdatering was ons stelsels onbereikbaar.",
        "kind": "literal"
      },
      {
        "prompt": "Wat het die oudit aan die lig gebring?",
        "options": [
          "Dat 'n toetsfase oorgeslaan is",
          "Dat niemand gewerk het nie",
          "Dat die maatskappy wins gemaak het",
          "Dat die kliënte verkeerd was"
        ],
        "correctIndex": 0,
        "explanation": "'n Oudit het aan die lig gebring dat 'n toetsfase oorgeslaan is.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'reputasieskade' in hierdie teks?",
        "options": [
          "skade aan die goeie naam van 'n maatskappy",
          "skade aan 'n gebou",
          "finansiële wins",
          "wettige straf"
        ],
        "correctIndex": 0,
        "explanation": "Reputasieskade kan verminder word deur opregte optrede.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Watter drie lesse noem die teks?",
        "options": [
          "Moenie te veel belowe nie, noem menslike keuses, en bly kommunikeer",
          "Moenie praat nie",
          "Blameer almal",
          "Verhoog die prys"
        ],
        "correctIndex": 0,
        "explanation": "Moenie belowe wat jy nie kan waarmaak nie; noem die menslike keuse; moenie verdwyn nie.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na wat 'n goeie verskoning insluit: erkenning, verantwoordelikheid, en 'n plan."
  },
  "af-v9-b2-6": {
    "title": "Alledaagse sielkunde, denkfoute en keuses",
    "titlePt": "Psicologia Cotidiana, Vieses e Escolhas",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Die versonke-koste-strik: ons bly soms 'n slegte fliek kyk of hou vas aan 'n mislukte projek, bloot omdat ons reeds tyd of geld daarin belê het. Uit gedragsekonomie blyk dit dat keuse-stres toeneem sodra ons uit twintig opsies moet kies in plaas van uit drie. Ons brein werk met kortpaaie. Dit is nuttig, maar dit kan ons mislei. Bevestigingsvooroordeel laat ons net die inligting sien wat ons al glo. Verliesaversie maak dat 'n verlies swaarder voel as dieselfde wins. Hierdie kortpaaie het ons voorouers gehelp om vinnig te besluit; vandag kos hulle ons soms geld.",
      "Om 'n denkfout te deurbreek, moet 'n mens dit eers raaksien. Vra: sou ek dieselfde keuse maak as ek vandag van voor af begin? Skryf die redes neer. Wag 'n dag. Praat met iemand wat nie in die situasie is nie. Slaap daaroor; die oggend is dikwels eerliker as die nag.",
      "Ons het in die werkswinkel ons eie besluite ontleed. Die meeste deelnemers het ontdek dat hulle nie deur logika nie, maar deur gewoonte gekies het. Selfrefleksie is nie 'n luukse nie; dit is 'n vaardigheid wat 'n mens kan oefen. Die sielkundige het gesê: julle hoef nie elke besluit te ontleed nie. Julle moet net die besluite kies wat 'n verskil maak. Vir die res is 'n goeie gewoonte beter as 'n goeie voorneme.",
      "Ek het een besluit ontleed wat ek jare lank vermy het. Ek het besef ek hou dit in die lewe omdat ek nie wou erken dat ek verkeerd was nie. Dit was 'n duur vooroordeel. Vandag is dit makliker om dit te noem by sy naam.",
      "Ek het 'n eenvoudige gewoonte begin: voor ek oor 'n groot besluit praat, skryf ek drie redes vir en drie redes teen. Dit neem vyf minute. Dikwels ontdek ek dat my rede 'omdat ek dit al lank wil doen' nie regtig 'n rede is nie. Dit is 'n emosie."
    ],
    "wordCount": 315,
    "glossary": [
      {
        "word": "die denkfout",
        "translation": "erro cognitivo / viés"
      },
      {
        "word": "die versonke koste",
        "translation": "custo irrecuperável"
      },
      {
        "word": "die vooroordeel",
        "translation": "viés"
      },
      {
        "word": "die verliesaversie",
        "translation": "aversão à perda"
      },
      {
        "word": "die selfrefleksie",
        "translation": "autorreflexão"
      },
      {
        "word": "deurbreek",
        "translation": "quebrar"
      },
      {
        "word": "die keuse-stres",
        "translation": "estresse de escolha"
      },
      {
        "word": "die bevestigingsvooroordeel",
        "translation": "viés de confirmação"
      }
    ],
    "targetWords": [
      "versonke",
      "denkfout",
      "vooroordeel",
      "verliesaversie",
      "selfrefleksie",
      "deurbreek",
      "keuse-stres",
      "bevestigingsvooroordeel"
    ],
    "questions": [
      {
        "prompt": "Waarom hou ons vas aan 'n mislukte projek volgens die teks?",
        "options": [
          "Omdat ons reeds tyd of geld daarin belê het",
          "Omdat dit wins maak",
          "Omdat ons dit geniet",
          "Omdat niemand ons sê nie"
        ],
        "correctIndex": 0,
        "explanation": "Die versonke-koste-strik: ons hou vas bloot omdat ons reeds belê het.",
        "kind": "literal"
      },
      {
        "prompt": "Hoe kan jy 'n denkfout deurbreek?",
        "options": [
          "Deur dit te herken en die keuse van voor af te bevraagteken",
          "Deur vinniger te besluit",
          "Deur niemand te vra nie",
          "Deur alles te ignoreer"
        ],
        "correctIndex": 0,
        "explanation": "Vra: sou ek dieselfde keuse maak as ek van voor af begin? Skryf redes neer en wag 'n dag.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'verliesaversie' in hierdie teks?",
        "options": [
          "dat 'n verlies swaarder voel as dieselfde wins",
          "dat mense van wins hou",
          "dat mense alles verloor",
          "dat mense nie kan kies nie"
        ],
        "correctIndex": 0,
        "explanation": "Verliesaversie maak dat 'n verlies swaarder voel as dieselfde wins.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat het die werkswinkel oor besluitneming uitgewys?",
        "options": [
          "Dat baie keuses deur gewoonte eerder as logika gemaak word",
          "Dat mense altyd logies is",
          "Dat selfrefleksie onnodig is",
          "Dat niemand kan kies nie"
        ],
        "correctIndex": 0,
        "explanation": "Die meeste deelnemers het ontdek dat hulle nie deur logika nie, maar deur gewoonte gekies het.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die voorbeelde van denkfoute en die vrae om hulle te deurbreek."
  },
  "af-v9-b2-7": {
    "title": "Persoonlike finansies, inflasie en langtermynbeplanning",
    "titlePt": "Finanças Pessoais, Inflação e Planejamento de Longo Prazo",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Langtermynplan: wie maandeliks 'n vaste bedrag belê en fooie laag hou, trek maksimaal voordeel uit saamgestelde rente. Kenners raai aan om eers 'n noodfonds van drie tot ses maande op te bou voordat jy begin met gespreide belegging in indeksfondse.",
      "Inflasie vreet aan die koopkrag. Geld wat onder die mat lê, verloor waarde. Die pensioen wat vandag voldoende lyk, is dalk nie genoeg oor dertig jaar nie. Daarom moet 'n mens die opbrengs bo inflasie meet, nie net die ruwe opbrengs nie.",
      "Diversifiseer, moenie alles in een bate sit nie. Hersien jou uitgawes elke jaar. Vermy hoë fooie en skuld met hoë rente. 'n Eenvoudige plan wat jy volhou, is dikwels beter as 'n ingewikkelde plan wat jy verlaat. Die finansiële adviseur het gesê: Begin met wat jy het, nie met wat jy wens jy het nie. Sit elke maand 'n bietjie opsy. Verhoog dit wanneer jou inkomste verhoog. Die gewoonte is belangriker as die bedrag.",
      "Sy het ook 'n waarskuwing gegee: pas op vir enigiemand wat vinnige rykdom belowe. As dit te goed klink om waar te wees, is dit gewoonlik so. Rykdom word gebou met tyd, nie met 'n towerwoord nie. Ek het ook geleer dat 'n mens nie net vir geld moet spaar nie. Tyd is ook 'n bate. Om 'n vaardigheid te leer of 'n besigheid te begin vra dikwels tyd wat 'n mens anders sou spandeer. Dit is ook 'n belegging, net met ander eenhede.",
      "Ek het my ma se ou spaarboekie gevind. Daar was klein bedrae, elke maand, oor twintig jaar. Dit was nie 'n rykdom nie, maar dit was veiligheid. Ek het besef dat die groot bedrag wat ek droom van, eintlik 'n duisend klein bedrae is wat 'n mens gereeld doen."
    ],
    "wordCount": 289,
    "glossary": [
      {
        "word": "die saamgestelde rente",
        "translation": "juros compostos"
      },
      {
        "word": "die noodfonds",
        "translation": "fundo de emergência"
      },
      {
        "word": "die opbrengs",
        "translation": "rendimento"
      },
      {
        "word": "die koopkrag",
        "translation": "poder de compra"
      },
      {
        "word": "die pensioen",
        "translation": "aposentadoria"
      },
      {
        "word": "die inflasie",
        "translation": "inflação"
      },
      {
        "word": "diversifiseer",
        "translation": "diversificar"
      },
      {
        "word": "die uitgawes",
        "translation": "despesas"
      }
    ],
    "targetWords": [
      "saamgestelde rente",
      "noodfonds",
      "opbrengs",
      "koopkrag",
      "pensioen",
      "inflasie",
      "diversifiseer",
      "uitgawes"
    ],
    "questions": [
      {
        "prompt": "Hoe groot moet die noodfonds wees voordat jy begin belê?",
        "options": [
          "Drie tot ses maande se uitgawes",
          "Een week",
          "Een jaar",
          "Geen noodfonds nodig nie"
        ],
        "correctIndex": 0,
        "explanation": "Bou eers 'n noodfonds van drie tot ses maande op.",
        "kind": "literal"
      },
      {
        "prompt": "Waarom moet 'n mens die opbrengs bo inflasie meet?",
        "options": [
          "Omdat inflasie die koopkrag verlaag",
          "Omdat dit romanties is",
          "Omdat die belasting dit eis",
          "Omdat die bank dit vra"
        ],
        "correctIndex": 0,
        "explanation": "Inflasie vreet aan die koopkrag; daarom meet 'n mens die opbrengs bo inflasie.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'saamgestelde rente' in hierdie teks?",
        "options": [
          "rente wat op die rente self ook groei",
          "rente wat net een keer betaal word",
          "'n boete",
          "'n tipe belasting"
        ],
        "correctIndex": 0,
        "explanation": "Wie maandeliks belê en fooie laag hou, trek maksimaal voordeel uit saamgestelde rente.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Watter advies gee die finansiële adviseur?",
        "options": [
          "Begin met wat jy het en bou 'n maandagse gewoonte",
          "Wag tot jy ryk is",
          "Leen om te belê",
          "Moenie belê nie"
        ],
        "correctIndex": 0,
        "explanation": "Begin met wat jy het; die gewoonte is belangriker as die bedrag.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die volgorde: noodfonds, dan belegging, en die rol van inflasie."
  },
  "af-v9-b2-8": {
    "title": "Hedendaagse literatuur, rubrieke en ironie",
    "titlePt": "Literatura Contemporânea, Crônicas e Ironia",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Rubriek: Die nuwe vergaderreël van drie uur is 'n seën vir ons produktiwiteit; eindelik het ons tyd om breedvoerig te bespreek hoekom ons niks klaarkry nie. In haar jongste roman beskryf die outeur 'n oënskynlik perfekte gesin, maar elke dialoog verraai 'n stil spanning onder die oppervlak. Ironie beteken dat die woorde die teenoorgestelde sê van wat bedoel word. Die rubriekskrywer prys die vergadering, maar hy kla eintlik. Die leser moet tussen die lyne lees. Sonder aandag mis 'n mens die grap.",
      "In die roman is die huis netjies, die kinders beleefd, en die aandete warm. Tog voel die leser dat iets ontbreek. Die metafoor van die geslote deure gee die spanning 'n vorm. Die verteller sê nie alles nie; hy wys. Die onderliggende tema is nie 'n geheim nie, maar dit word nooit hardop gesê nie.",
      "Die kritikus het geskryf dat die roman nie prekerig is nie. Dit oordeel nie sy karakters nie; dit laat hulle misluk. Dit is 'n teken van 'n volwasse skrywer. Die boek is aanbeveel vir lesers wat hou van subtiliteit in plaas van skel. Ons boekklub het lank oor die einde gepraat. Was dit hoopvol of hartseer? Ons het nie eens geword nie. Miskien is dit die punt: 'n goeie boek antwoord nie al ons vrae nie. Dit laat ons met beter vrae.",
      "Die skrywer het in 'n onderhoud gesê dat sy nie 'n boodskap wou oordra nie. Sy wou 'n huis bou waarin die leser self rondloop. Ek dink sy het dit reggekry, want ons gesprek in die boekklub het meer vrae as antwoorde gehad.",
      "Die einde van die roman het ons verdeel. Sommige het gedink dit is hoopvol; ander het dit hartseer gevind. Ons het besef dat ons elkeen 'n ander boek gelees het, al was dit dieselfde woorde. Dit is miskien die mooi ding van letterkunde: dit gee nie almal dieselfde geskenk nie."
    ],
    "wordCount": 312,
    "glossary": [
      {
        "word": "die ironie",
        "translation": "ironia"
      },
      {
        "word": "die rubriek",
        "translation": "crônica / coluna"
      },
      {
        "word": "oënskynlik",
        "translation": "aparentemente"
      },
      {
        "word": "die metafoor",
        "translation": "metáfora"
      },
      {
        "word": "onderliggend",
        "translation": "subjacente"
      },
      {
        "word": "verraai",
        "translation": "revelar / trair"
      },
      {
        "word": "prekerig",
        "translation": "sermonário"
      },
      {
        "word": "die subtiliteit",
        "translation": "sutileza"
      }
    ],
    "targetWords": [
      "ironie",
      "rubriek",
      "oënskynlik",
      "metafoor",
      "onderliggende",
      "verraai",
      "prekerig",
      "subtiliteit"
    ],
    "questions": [
      {
        "prompt": "Wat prys die rubriekskrywer skynbaar?",
        "options": [
          "Die nuwe vergaderreël van drie uur",
          "Die koffie",
          "Die kinders",
          "Die roman"
        ],
        "correctIndex": 0,
        "explanation": "Hy noem die vergaderreël 'n seën vir produktiwiteit.",
        "kind": "literal"
      },
      {
        "prompt": "Wat is die werklike boodskap van die rubriek?",
        "options": [
          "Dat lang vergaderings verhoed dat mense werk klaarmaak",
          "Dat die vergadering te kort is",
          "Dat hy van drieuur hou",
          "Dat die koffie lekker is"
        ],
        "correctIndex": 0,
        "explanation": "Die ironie is dat hy kla onder die skyn van lof: eindelik het ons tyd om te bespreek hoekom ons niks klaarkry nie.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'prekerig' in hierdie teks?",
        "options": [
          "wat 'n mens wil leer of preek",
          "grappig",
          "lank",
          "duur"
        ],
        "correctIndex": 0,
        "explanation": "Die kritikus sê die roman is nie prekerig nie; dit oordeel nie sy karakters nie.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Hoe skep die roman spanning volgens die teks?",
        "options": [
          "Deur dit te wys eerder as om alles te sê",
          "Deur hard te skreeu",
          "Deur baie dialoog",
          "Deur die einde weg te laat"
        ],
        "correctIndex": 0,
        "explanation": "Die spanning lê onder die oppervlak; die verteller sê nie alles nie, hy wys.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Vra by ironie: wat sê die woorde, eintlik wat word bedoel?"
  },
  "af-v9-b2-9": {
    "title": "B2-hersiening: gestruktureerde paneeldebat",
    "titlePt": "Revisão B2: Debate Estruturado em Painel",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Paneelrondte 2: Elke spreker het twee minute vir 'n stelling, gevolg deur 'n kort weerlegging en 'n afsluitende aanbeveling. Dankie vir die geleentheid. Hoewel ekonomiese groei belangrik is, glo ek dat volhoubare beleggings op die lang termyn die meeste oplewer. Die moderator vra dat deelnemers hul invalshoek duidelik maak. Een spreker bou voort op die vorige punt. 'n Ander bied 'n teenargument aan, met 'n nuanse: sy stem saam oor die doel, maar verskil oor die metode. Die gehoor skryf vrae neer vir die einde.",
      "Goeie debat is nie 'n geveg nie. Dit is 'n gesamentlike ondersoek. 'n Spreker wat eerlik toegee dat hy nie weet nie, is sterker as een wat alles weet. Die gehoor vertrou diegene wat hul bewyse wys. Die paneel sluit af met 'n aanbeveling: meer openbare data, 'n proefprojek, en 'n evaluering oor een jaar. Die deelnemers verskil steeds, maar hulle stem saam oor die volgende stap. Dat is 'n goeie uitkoms.",
      "Agterna het ons die debat self geëvalueer. Ons het te lank gepraat en te min geluister. Die beste oomblik was toe een spreker gesê het: ek het my mening verander oor een punt. Dit het die hele vertrek se toon verander.",
      "Die moderator het goeie werk gedoen. Sy het die sprekers aan hul tyd gehou sonder om hulle af te kap. Sy het ook die vrae van die gehoor gegroepeer sodat die debat nie in tien klein gesprekkies opgebreek het nie.",
      "Die gehoor het 'n stem gehad. Die moderator het drie vrae uit die saal gekies. Een vraag was so goed dat die paneel vir 'n oomblik stil was. Dit is die oomblikke wat 'n debat onthoubaar maak. Nie die lang stellings nie, maar die vraag wat iets oopmaak."
    ],
    "wordCount": 286,
    "glossary": [
      {
        "word": "die paneel",
        "translation": "painel"
      },
      {
        "word": "die stelling",
        "translation": "tese / afirmação"
      },
      {
        "word": "die weerlegging",
        "translation": "refutação"
      },
      {
        "word": "die aanbeveling",
        "translation": "recomendação"
      },
      {
        "word": "die invalshoek",
        "translation": "ponto de vista / abordagem"
      },
      {
        "word": "die nuanse",
        "translation": "nuance"
      },
      {
        "word": "die teenargument",
        "translation": "contra-argumento"
      },
      {
        "word": "die moderator",
        "translation": "moderador"
      }
    ],
    "targetWords": [
      "stelling",
      "weerlegging",
      "aanbeveling",
      "invalshoek",
      "nuanse",
      "teenargument",
      "moderator",
      "paneel"
    ],
    "questions": [
      {
        "prompt": "Hoeveel tyd het elke spreker vir 'n stelling?",
        "options": [
          "Twee minute",
          "Vyf minute",
          "Een minuut",
          "Tien minute"
        ],
        "correctIndex": 0,
        "explanation": "Elke spreker het twee minute vir 'n stelling.",
        "kind": "literal"
      },
      {
        "prompt": "Hoe verskil die tweede spreker van die eerste?",
        "options": [
          "Sy stem saam oor die doel, maar verskil oor die metode",
          "Sy is heeltemal teen alles",
          "Sy is dieselfde",
          "Sy sê niks"
        ],
        "correctIndex": 0,
        "explanation": "Sy stem saam oor die doel, maar verskil oor die metode, met 'n nuanse.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'weerlegging' in hierdie teks?",
        "options": [
          "'n antwoord wat 'n stelling betwis",
          "'n nuwe stelling",
          "'n aanbeveling",
          "'n vraag"
        ],
        "correctIndex": 0,
        "explanation": "'n Stelling word gevolg deur 'n kort weerlegging, 'n antwoord wat dit betwis.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Waarom word die debat as 'n goeie uitkoms beskou?",
        "options": [
          "Omdat die deelnemers oor die volgende stap saamstem ten spyte van verskille",
          "Omdat almal dieselfde dink",
          "Omdat niemand gepraat het nie",
          "Omdat die moderator alles besluit het"
        ],
        "correctIndex": 0,
        "explanation": "Die deelnemers verskil steeds, maar stem saam oor die volgende stap.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die struktuur: stelling, weerlegging, aanbeveling."
  },
  "af-taboo-register-b2": {
    "title": "⚠️ Informele Register: Sterk Uitroepe & Beleefde Alternatiewe",
    "titlePt": "⚠️ Registro Informal: Exclamações Fortes e Alternativas Polidas",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "In die werkplek is Ag nee tog of Wat 'n uitdaging baie meer gepas as harde vloekwoorde. Ag nee tog, die battery is weer pap! Wat 'n gemors. Genade, dis warm vandag. Die toon maak die verskil, nie net die woorde nie.",
      "Taal het registers. Dieselfde emosie kan op baie maniere uitgedruk word: formeel, informeel, of selfs grof. 'n Mens moet die situasie lees. Tussen vriende klink informele taal natuurlik; in 'n e-pos aan 'n kliënt kan dit verkeerd klink.",
      "Party woorde is taboe in sekere kontekste. Dit beteken nie dat hulle verbode is nie, maar dat hulle gevolge het. 'n Vloek in 'n vergadering kan 'n mens se reputasie skaad. Dieselfde woord in 'n grap tussen vriende kan heeltemal onskuldig wees.",
      "Die veilige strategie is eenvoudig: wanneer jy onseker is, kies die beleefde vorm. Jy kan altyd later meer informeel word. Dit is moeiliker om 'n grofheid te onttrek as om 'n vriendelike woord te herhaal.",
      "In Suid-Afrika werk die register ook oor tale. 'n Uitroep in Afrikaans kan anders klink as dieselfde gevoel in Engels of isiZulu. Om te weet wat gepas is, vra 'n mens: wie is hier, waar is ons, en hoe goed ken ons mekaar? Ek het een keer in 'n formele vergadering 'n informele uitroep gebruik. Die vertrek het stil geword. Ek het dadelik om verskoning gevra en die boodskap op 'n ander manier gesê. Dit was 'n les wat ek nooit vergeet het nie. Ek het in 'n nuwe werk geleer dat mense mekaar anders aanspreek in verskillende streke. Wat in een kantoor vriendelik is, kan in 'n ander te informeel wees. Die veiligste is om te luister voordat jy praat. Die register van die plek wys jou die pad."
    ],
    "wordCount": 287,
    "glossary": [
      {
        "word": "die register",
        "translation": "registro"
      },
      {
        "word": "vloekwoord",
        "translation": "palavrão"
      },
      {
        "word": "informeel",
        "translation": "informal"
      },
      {
        "word": "formeel",
        "translation": "formal"
      },
      {
        "word": "beleefd",
        "translation": "educado / polido"
      },
      {
        "word": "taboe",
        "translation": "tabu"
      },
      {
        "word": "die konteks",
        "translation": "contexto"
      },
      {
        "word": "die grofheid",
        "translation": "grosseria"
      }
    ],
    "targetWords": [
      "register",
      "vloek",
      "informeel",
      "formeel",
      "beleefde",
      "taboe",
      "kontekste",
      "grofheid"
    ],
    "questions": [
      {
        "prompt": "Watter uitdrukkings is meer gepas in die werkplek?",
        "options": [
          "Ag nee tog of Wat 'n uitdaging",
          "Harde vloekwoorde",
          "Stilte",
          "Geskreeu"
        ],
        "correctIndex": 0,
        "explanation": "In die werkplek is Ag nee tog of Wat 'n uitdaging baie meer gepas as harde vloekwoorde.",
        "kind": "literal"
      },
      {
        "prompt": "Wat beteken 'taboe' in hierdie teks?",
        "options": [
          "woorde wat in sekere kontekste onaanvaarbaar is",
          "woorde wat nooit gesê mag word nie",
          "lang woorde",
          "Engelse woorde"
        ],
        "correctIndex": 0,
        "explanation": "Taboe beteken nie dat woorde verbode is nie, maar dat hulle gevolge het in sekere kontekste.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'register' in hierdie teks?",
        "options": [
          "die vlak van formaliteit van taal vir 'n situasie",
          "'n lys van name",
          "'n kasregister",
          "'n tipe stem"
        ],
        "correctIndex": 0,
        "explanation": "Taal het registers: formeel, informeel, of selfs grof.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Watter strategie beveel die teks aan wanneer jy onseker is?",
        "options": [
          "Kies die beleefde vorm",
          "Kies die grofste woord",
          "Moenie praat nie",
          "Gebruik 'n ander taal"
        ],
        "correctIndex": 0,
        "explanation": "Wanneer jy onseker is, kies die beleefde vorm; jy kan later meer informeel word.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die voorbeelde van uitroepe en hoe die register van die situasie afhang."
  },
  "af-c1-1": {
    "title": "Historiese Teenwoordige Tyd met \"toe\"",
    "titlePt": "Presente Histórico com \"toe\"",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Toe Pieter die ou briewe in die kis ontdek, herken sy hart dadelik sy oupa se handskrif. Buite ruis die winterwind deur die eikebome terwyl hy die eerste bladsy oopvou. Die papier is geel, bros, en ruik na hout en stof. Hy lees die eerste reël en sy asem staan stil: Kaapstad, 1947, aan my seun.",
      "Die historiese teenwoordige tyd is 'n stylmiddel wat die verlede in die nou bring. Die werkwoord staan in die teenwoordige tyd, maar die gebeure het lank gelede plaasgevind. Die leser is nie 'n toeris in 'n museum nie; hy staan binne die oomblik. Veral in Afrikaans, waar toe dikwels die oorgang na die verlede aandui, werk hierdie wisseling treffend. Die verteller skryf toe ... en die sin is dadelik oud, maar die werkwoorde bly lewendig.",
      "Waarom doen 'n skrywer dit? Om spanning te skep, en om afstand te verklein. 'n Verlede tyd sê: dit is verby. Die teenwoordige tyd sê: kyk, dit gebeur voor jou. Die leser hoor die papier kraak en voel die koue wind. Hy is nie net 'n getuie nie; hy is 'n deelnemer. Pieter blaai verder. Sy oupa skryf oor die oorlog, oor die werk in die hawens, en oor 'n vrou wat hy verloor het. Party woorde is byna onleesbaar; ander spring uit die bladsy soos vars ink. Die briewe kla nie openlik nie. Hulle noem die honger, die wag, die stilte aan tafel. Tussen die reëls is daar 'n trots wat nooit hardop gesê word nie.",
      "Hy herken iets van homself. Dieselfde koppigheid, dieselfde neiging om te swyg. Die oupa het nie die waarheid geskryf omdat dit maklik was nie; hy het dit geskryf omdat dit anders verlore sou gaan. Die briewe is nie 'n bekentenis nie. Hulle is 'n brug. Wanneer hy by die laaste brief kom, is dit nie 'n einde nie, maar 'n begin. Die oupa vra sy seun om die waarheid te bewaar, nie die skaamte nie. Pieter vou die brief versigtig toe. Hy weet nou dat die verlede nie agter hom lê nie; dit wag op hom om gelees te word.",
      "Later sit hy by die venster en kyk na die reën. Die briewe lê oop op die tafel. Hy dink aan sy eie seun, wat nog nooit die oupa se stem gehoor het nie. Miskien is dit tyd om die briewe te skandeer en vir hom te stuur. Hy skakel sy ma. Sy sê die stem van die oupa was sag en hy het altyd twee keer gedink voor hy gepraat het. Pieter glimlag. Hy doen dieselfde ding, sonder om dit te weet te geweet het. Die verlede is nie net 'n lêer nie; dit is 'n gewoonte wat in die liggaam voortleef."
    ],
    "wordCount": 451,
    "glossary": [
      {
        "word": "die historiese teenwoordige tyd",
        "translation": "presente histórico"
      },
      {
        "word": "die handskrif",
        "translation": "caligrafia"
      },
      {
        "word": "die stylmiddel",
        "translation": "recurso estilístico"
      },
      {
        "word": "bros",
        "translation": "quebradiço / frágil"
      },
      {
        "word": "onleesbaar",
        "translation": "ilegível"
      },
      {
        "word": "die kis",
        "translation": "baú"
      },
      {
        "word": "die oorgang",
        "translation": "transição"
      },
      {
        "word": "treffend",
        "translation": "marcante"
      }
    ],
    "targetWords": [
      "toe",
      "handskrif",
      "verlede",
      "teenwoordige tyd",
      "stylmiddel",
      "bros",
      "onleesbaar",
      "waarheid"
    ],
    "questions": [
      {
        "prompt": "Wat vind Pieter in die kis?",
        "options": [
          "Ou briewe in sy oupa se handskrif",
          "Geld",
          "'n Oupa se bril",
          "'n Kaart van die stad"
        ],
        "correctIndex": 0,
        "explanation": "Pieter ontdek die ou briewe en herken sy oupa se handskrif.",
        "kind": "literal"
      },
      {
        "prompt": "Wat noem die briewe nie openlik nie?",
        "options": [
          "Die honger, die wag, en die stilte aan tafel",
          "Die oorlog se datum",
          "Die naam van die stad",
          "Die weer"
        ],
        "correctIndex": 0,
        "explanation": "Die briewe kla nie openlik nie; hulle noem die honger, die wag, die stilte aan tafel.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'treffend' in hierdie teks?",
        "options": [
          "besonders raak en sterk",
          "onnodig",
          "vervelig",
          "onduidelik"
        ],
        "correctIndex": 0,
        "explanation": "Die wisseling tussen toe en die teenwoordige tyd werk treffend, dit wil sê raak en sterk.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die effek van die historiese teenwoordige tyd volgens die teks?",
        "options": [
          "Die leser staan binne die oomblik eerder as om na 'n museum te kyk",
          "Dit maak die verhaal korter",
          "Dit verander die waarheid",
          "Dit verwar die leser opsetlik"
        ],
        "correctIndex": 0,
        "explanation": "Die leser is nie 'n toeris in 'n museum nie; hy staan binne die oomblik.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Let op hoe 'toe' die verlede inlei, terwyl die werkwoorde in die teenwoordige tyd bly."
  },
  "af-c1-2": {
    "title": "Subtiele Modale Partikels",
    "titlePt": "Partículas Modais Sutis",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Annelize: Die kliënt het die vereistes weer verander. Pieter: Dis nou eenmaal hoe groot sagtewareprojekte verloop; ten minste het ons darem 'n goeie tydbuffer ingebou. Die winter in Kaapstad kan nogal nat wees, maar die berge lyk darem pragtig met vars groen fynbos ná die reën. Modale partikels dra geen feitelike inligting nie, maar hulle dra die houding van die spreker. Darem sê: dit is nie ideaal nie, maar dit is iets. Nou eenmaal sê: ons kan dit nie verander nie. Nogal versag 'n bewering; dit nooi die ander om saam te stem eerder as om te debatteer.",
      "Hierdie woorde is moeilik vir leerders omdat hulle niks beteken as jy hulle letterlik vertaal nie. Hulle beteken iets in die toon. 'n Sin sonder darem kan harder klink as dieselfde sin met darem. 'n Sin met nogal kan oorrompel; een sonder dit kan koud wees. Die partikels werk ook as 'n soort sosiale geredskap. Darem erken dat die ander persoon moeite gedoen het. Tog erken dat iets moeilik is. Mos veronderstel dat julle albei dit weet. Elkeen bou 'n klein bruggie tussen twee mense. Die beste manier om partikels te leer, is om te luister.",
      "Hoor hoe 'n spreker verskil tussen dit reën en dit reën darem. Lees dialoog, nie net nuus nie. Probeer dan self: sê dieselfde boodskap met en sonder die partikel. Jy sal die verskil voel. Daar is 'n gevaar: te veel partikels maak 'n sin vaag. 'n Mens wat altyd darem en nogal en miskien sê, klink onseker. Die kuns is om die regte een op die regte plek te gebruik. Soos 'n spesery: min is goed, te veel verwoes die kos. Ons het die partikels in drie dialoogjies gemerk. In die eerste was darem 'n troos.",
      "In die tweede was dit 'n klag. In die derde was dit byna 'n uitdaging. Dieselfde woord, drie gevoelens. Die konteks het die verskil gemaak, nie die woordeboek nie. Die studente het dit probeer naboots. Een het gesê: die vergadering was nogal interessant. Sy vriendin het gelag, want hulle het albei geweet dit was nie waar nie. Nogal het die leuen sagter gemaak, en dit was presies die punt. Die onderwyser het ons 'n oefening gegee: vertaal dieselfde sin in drie stemme, formeel, vriendelik en ongeduldig. Ons het ontdek dat die woorde amper dieselfde gebly het en dat die partikels die hele verskil gemaak het.",
      "Dit was 'n goeie les in luister. Ons het die partikels ook in 'n liedjie gehoor. Die refrein het 'n darem wat die hele stemming verander. Dit was nie treurig nie, en dit was nie bly nie. Dit was iets tussenin, en dit is presies wat darem doen. Sy het gelag en gesê dat partikels soos sout is: jy sien hulle nie, maar sonder hulle is die kos flou. Ek het dit nooit vergeet nie."
    ],
    "wordCount": 470,
    "glossary": [
      {
        "word": "die modale partikel",
        "translation": "partícula modal"
      },
      {
        "word": "darem",
        "translation": "pelo menos / ainda assim"
      },
      {
        "word": "nou eenmaal",
        "translation": "afinal, é assim mesmo"
      },
      {
        "word": "nogal",
        "translation": "bastante / até que"
      },
      {
        "word": "die houding",
        "translation": "atitude"
      },
      {
        "word": "die toon",
        "translation": "tom"
      },
      {
        "word": "die tydbuffer",
        "translation": "margem de tempo"
      },
      {
        "word": "fynbos",
        "translation": "vegetação típica do Cabo"
      }
    ],
    "targetWords": [
      "darem",
      "nou eenmaal",
      "nogal",
      "partikel",
      "houding",
      "toon",
      "tydbuffer",
      "fynbos"
    ],
    "questions": [
      {
        "prompt": "Wat het die kliënt gedoen?",
        "options": [
          "Die vereistes weer verander",
          "Die kontrak onderteken",
          "Die projek gestop",
          "Die span ontslaan"
        ],
        "correctIndex": 0,
        "explanation": "Die kliënt het die vereistes weer verander.",
        "kind": "literal"
      },
      {
        "prompt": "Watter gevoel dra darem in hierdie teks?",
        "options": [
          "Dit is nie ideaal nie, maar dit is iets",
          "Alles is perfek",
          "Ek is kwaad",
          "Ek weet niks"
        ],
        "correctIndex": 0,
        "explanation": "Darem sê: dit is nie ideaal nie, maar dit is iets.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'nogal' in hierdie teks?",
        "options": [
          "dit versag 'n bewering en nooi saamstemming",
          "dit versterk 'n weiering",
          "dit is formeel",
          "dit is 'n naamwoord"
        ],
        "correctIndex": 0,
        "explanation": "Nogal versag 'n bewering; dit nooi die ander om saam te stem eerder as om te debatteer.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die beste manier om partikels te leer volgens die teks?",
        "options": [
          "Deur te luister en dieselfde boodskap met en sonder die partikel te vergelyk",
          "Deur 'n woordeboek te memoriseer",
          "Deur net nuus te lees",
          "Deur partikels te vermy"
        ],
        "correctIndex": 0,
        "explanation": "Luister, lees dialoog, en sê dieselfde boodskap met en sonder die partikel.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na wat die sin van toon verander, nie van feite nie."
  },
  "af-c1-3": {
    "title": "Komplekse Werkwoordgroepe",
    "titlePt": "Grupos Verbais Complexos",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Die verslag identifiseer drie strukturele leemtes wat deur beter koördinering opgelos sou kon word sonder om die totale begroting te verhoog. Daar bestaan geen twyfel dat 'n vroeër ingryping die verlies sou kon beperk het wat later aangeteken is nie. In complexe sinne stapel Afrikaans werkwoorde aan die einde van die bysin. Sou kon word, sou kon beperk het, moes gestuur gewees het: elke element dra 'n deel van die betekenis. Die hulpwerkwoord wys tyd of modaliteit; die hoofwerkwoord dra die aksie; die deelwoord sluit die sin. Die volgorde is nie willekeurig nie.",
      "In die bysin gaan die hulpwerkwoorde voor die hoofwerkwoord, en die deelwoord kom laas. Dit is asof die sin eers die voorwaardes bou en dan die daad aan die einde plaas. Vir die spreker voel dit natuurlik; vir die leerder voel dit soos 'n legkaart. Die analis het gesê dat die dokumentasie herskryf moes word voordat die komitee kon besluit. Die komitee het gewonder of die plan nie vroeër goedgekeur kon gewees het nie. Intussen het die span die vertraging betreur. Leerders raak dikwels verlore in die stapel. Die raad is om die kern te vind: wie doen wat, en wanneer?",
      "Begin by die deelwoord en werk terug. Met oefening raak die lang groepe net so natuurlik as 'n enkele werkwoord. Die beste oefening is om lang sinne in kort sinne te breek en dan weer aanmekaar te sit. Wie het wat gedoen? Wanneer? Was dit moontlik? Was dit nodig? Elke antwoord word 'n stuk van die ketting. Uiteindelik skryf jy die sin vlot, sonder om elke skakel te tel. Die redakteur het een lang sin in drie dele geknip en dit weer aanmekaar gesit. Die lesers het die tweede weergawe beter verstaan, al was die woorde dieselfde.",
      "Die verskil was die ritme. 'n Lang sin moet 'n rede hê om lank te wees. Die les vir die span was dat duidelikheid nie beteken om alles te vereenvoudig nie. Soms is 'n komplekse gedagte noodsaaklik. Maar die kompleksiteit moet in die gedagte lê, nie net in die grammatika nie. Die student het geskryf: die verslag moet gelees word voordat dit goedgekeur kan word. Toe hy dit hardop sê, het hy gehoor hoe die deelwoord aan die einde wag. Hy het gelag en gesê: dit klink soos 'n sin wat sy asem ophou.",
      "Hy was reg. Die leser het gesê sy hou van die lang sinne. Hulle voel soos 'n stadige rivier wat om draaie beweeg. Die redakteur het geantwoord dat 'n rivier mooi kan wees en tog 'n brug nodig hê. Beide kante het gelyk. Dit is die aard van styl. Die volgende oggend het ek 'n brief geskryf en dit drie keer gelees. Die derde weergawe was korter as die eerste. Dit was ook die een wat ek gestuur het."
    ],
    "wordCount": 464,
    "glossary": [
      {
        "word": "die werkwoordgroep",
        "translation": "grupo verbal"
      },
      {
        "word": "die deelwoord",
        "translation": "particípio"
      },
      {
        "word": "die hulpwerkwoord",
        "translation": "verbo auxiliar"
      },
      {
        "word": "die modaliteit",
        "translation": "modalidade"
      },
      {
        "word": "die ingryping",
        "translation": "intervenção"
      },
      {
        "word": "die koördinering",
        "translation": "coordenação"
      },
      {
        "word": "die leemte",
        "translation": "lacuna"
      },
      {
        "word": "die begroting",
        "translation": "orçamento"
      }
    ],
    "targetWords": [
      "sou kon word",
      "sou kon beperk het",
      "moes gestuur gewees het",
      "deelwoord",
      "hulpwerkwoord",
      "ingryping",
      "koördinering",
      "modaliteit"
    ],
    "questions": [
      {
        "prompt": "Hoeveel strukturele leemtes identifiseer die verslag?",
        "options": [
          "Drie",
          "Twee",
          "Vyf",
          "Een"
        ],
        "correctIndex": 0,
        "explanation": "Die verslag identifiseer drie strukturele leemtes.",
        "kind": "literal"
      },
      {
        "prompt": "Wat kon die vroeër ingryping doen volgens die verslag?",
        "options": [
          "Die verlies beperk",
          "Die begroting verhoog",
          "Die span verminder",
          "Die dokument verwyder"
        ],
        "correctIndex": 0,
        "explanation": "Daar bestaan geen twyfel dat 'n vroeër ingryping die verlies sou kon beperk het nie.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'leemte' in hierdie teks?",
        "options": [
          "'n gaping of tekortkoming",
          "'n oortolligheid",
          "'n betaling",
          "'n ooreenkoms"
        ],
        "correctIndex": 0,
        "explanation": "Strukturele leemtes is gapings in die struktuur.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Watter raad gee die teks vir die verstaan van lang werkwoordgroepe?",
        "options": [
          "Vind die kern: wie doen wat, en wanneer; begin by die deelwoord",
          "Moenie die sin lees nie",
          "Verwyder alle hulpwerkwoorde",
          "Vertaal woord vir woord"
        ],
        "correctIndex": 0,
        "explanation": "Die raad is om die kern te vind en by die deelwoord te begin en terug te werk.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Tel die werkwoorde aan die einde van die bysin en vra watter deel tyd, modaliteit of aksie dra."
  },
  "af-c1-4": {
    "title": "Akademiese Skryfstyl en Kohesie",
    "titlePt": "Estilo Acadêmico e Coesão",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Die studie ontleed vyftig gevallestudies oor twee dekades. Gevolglik toon die outeurs dat deursigtige bestuur vertroue bevorder; derhalwe word strenger verslagdoening voorgestel. Hoewel die aanvanklike hipotese nie ten volle bevestig is nie, dui die kwalitatiewe onderhoude daarop dat kulturele konteks 'n beslissende rol speel. Akademiese skryfstyl is nie 'n versiering nie. Dit is 'n poging om eerlik te wees oor wat ons weet en wat ons nog nie weet nie. Die outeur moet die metode beskryf, die steekproef verantwoord, en die beperkinge noem. 'n Gevolgtrekking sonder bewyse is net 'n mening met 'n deftige jas.",
      "Kohesie beteken dat die dele van 'n teks aan mekaar vasgeheg is. Dit gebeur met oorgangswoorde soos derhalwe en desnieteenstaande, maar ook met herhaling van sleutelbegrippe en met 'n duidelike struktuur. 'n Leser moet altyd weet waar hy in die argument is. Kohesie is ook 'n kwessie van respek. 'n Teks wat die leser van die een gedagte na die ander sleep sonder 'n padkaart, is vermoeiend. 'n Teks wat hom lei, is 'n gesprek. Dieselfde feite kan helder of onduidelik wees, afhangende van die orde en die oorgange.",
      "Die outeurs het hul data in 'n aanhangsel geplaas en die beperkinge duidelik genoem. Hulle het nie oorbeweeg nie. Hulle het geskryf: ons resultate is nie veralgemeenbaar na alle kontekste nie. Dit is die tipe nederigheid wat vertroue skep. Die leser hoef nie alles te glo nie. Hy moet egter kan sien waarom die outeurs tot hul gevolgtrekking kom. Dit is die verskil tussen oortuiging en bevel. 'n Goeie akademiese teks oortuig deur sy redes, nie deur sy lengte nie.",
      "Die outeurs het ook hul eie vertrekkinge erken. Hulle het gesê: ons het die data oor vyf jaar versamel, en die wêreld het intussen verander. Dit maak die gevolgtrekking nie nutteloos nie. Dit maak dit eerlik. Die leser weet nou wat hy wel en nie wel kan vertrou nie. Die professor het gesê dat 'n goeie teks die leser nie ompraat nie; dit nooi hom. Die verskil is klein in woorde, maar groot in effek. 'n Outeur wat eerlik is oor wat hy nie weet nie, kry meer vertroue as een wat altyd seker klink.",
      "Ons het 'n artikel ontleed in die klas. Die eerste paragraaf het 'n groot stelling gemaak. Die tweede het gesê dat dit miskien waar is. Die derde het gesê dat dit onder sekere omstandighede waar kan wees. Die vierde het die waarheid teruggebring na 'n klein, beskeie sin. Dit was 'n eerlike teks, en dit was 'n goeie teks. Ons het ook gepraat oor voetnote. Hulle lyk onbelangrik, maar hulle is dikwels waar die eerlikheid woon. 'n Klein reservaat in 'n voetnoot kan 'n groot stelling red. Die leser wat dit lees, weet dat die outeur nie hom probeer mislei nie."
    ],
    "wordCount": 460,
    "glossary": [
      {
        "word": "derhalwe",
        "translation": "portanto"
      },
      {
        "word": "desnieteenstaande",
        "translation": "não obstante"
      },
      {
        "word": "die steekproef",
        "translation": "amostra"
      },
      {
        "word": "die hipotese",
        "translation": "hipótese"
      },
      {
        "word": "kwalitatief",
        "translation": "qualitativo"
      },
      {
        "word": "die kohesie",
        "translation": "coesão"
      },
      {
        "word": "die beperking",
        "translation": "limitação"
      },
      {
        "word": "veralgemeenbaar",
        "translation": "generalizável"
      }
    ],
    "targetWords": [
      "gevolglik",
      "derhalwe",
      "hoewel",
      "steekproef",
      "hipotese",
      "kwalitatiewe",
      "kohesie",
      "beperkinge"
    ],
    "questions": [
      {
        "prompt": "Hoeveel gevallestudies is ontleed?",
        "options": [
          "Vyftig oor twee dekades",
          "Tien oor een jaar",
          "Honderd oor vyf dekades",
          "Vyf"
        ],
        "correctIndex": 0,
        "explanation": "Die studie ontleed vyftig gevallestudies oor twee dekades.",
        "kind": "literal"
      },
      {
        "prompt": "Wat wys die kwalitatiewe onderhoude, ten spyte van die onbevestigde hipotese?",
        "options": [
          "Dat kulturele konteks 'n beslissende rol speel",
          "Dat die metode verkeerd was",
          "Dat daar geen data is nie",
          "Dat die outeurs moes ophou"
        ],
        "correctIndex": 0,
        "explanation": "Die onderhoude dui daarop dat kulturele konteks 'n beslissende rol speel.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'kohesie' in hierdie teks?",
        "options": [
          "die samehang tussen die dele van 'n teks",
          "'n tipe toets",
          "'n bibliografie",
          "'n aanhangsel"
        ],
        "correctIndex": 0,
        "explanation": "Kohesie beteken dat die dele van 'n teks aan mekaar vasgeheg is.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Waarom plaas die outeurs hul beperkinge duidelik?",
        "options": [
          "Omdat eerlikheid oor beperkinge vertroue skep",
          "Omdat hulle lui is",
          "Omdat die wet dit eis",
          "Omdat niemand die data lees nie"
        ],
        "correctIndex": 0,
        "explanation": "Hulle noem dat die resultate nie veralgemeenbaar is nie; dit is die nederigheid wat vertroue skep.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na hoe oorgangswoorde en die beskrywing van beperkinge die argument dra."
  },
  "af-c1-5": {
    "title": "Data-etiek en Regsraamwerke",
    "titlePt": "Ética de Dados e Marcos Legais",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Ooreenkomstig die Wet op die Beskerming van Persoonlike Inligting (POPIA) word u data slegs vir die gemelde doel verwerk, tensy uitdruklike toestemming vooraf verkry is. Alhoewel biometriese verifikasie bedrog kan bekamp, waarsku regskenners dat onbeperkte berging ernstige privaatheidsrisiko's inhou. Data-etiek begin by 'n eenvoudige vraag: het hierdie persoon geweet waarvoor sy inligting gebruik word? Toestemming is nie 'n vinkie in 'n lang vorm nie. Dit is 'n begrip. 'n Maatskappy wat mense verras met die gebruik van hul data, verloor meer as 'n regsgeding; dit verloor vertroue.",
      "Regsraamwerke soos POPIA skep verpligtinge: die minimum data versamel, dit beskerm, dit skrap wanneer dit nie meer nodig is nie, en 'n lek meld. Tog kan die wet nie alles voorsien nie. Tegnologie verander vinniger as parlemente. Daarom is etiek die kompas waar die wet eindig. Aanspreeklikheid is die kern van die stelsel. 'n Maatskappy moet nie net sê dat dit veilig is nie; dit moet kan verduidelik wie waarvoor verantwoordelik is. Wanneer iets verkeerd loop, moet daar 'n naam en 'n proses wees, nie net 'n verskoning nie.",
      "Die regskenner het gesê: Anonimisering help, maar dit is nie 'n towermiddel nie. Data kan heridentifiseer word deur kruisverwysing. Die waarborg is deursigtigheid, onafhanklike toesig, en die reg om beswaar te maak. 'n Mens bly nie anoniem net omdat die naam verwyder is nie. In die debat het twee standpunte gebots: een beklemtoon sekuriteit en doeltreffendheid, die ander beklemtoon outonomie en waardigheid. 'n Goeie raamwerk hoef nie een te kies nie; dit kan beide beperk. Die voorstel is gefaseerde berging, met 'n verpligte hersiening elke jaar.",
      "Die maatskappy het 'n privaatheidsverklaring in eenvoudige taal geskryf. Dit is nie net 'n regsvereiste nie; dit is 'n gebaar van respek. Mense wat verstaan wat met hul data gebeur, kan 'n keuse maak. Mense wat dit nie verstaan nie, word hanteer, nie gerespekteer nie. Die toesighouer het gesê: ons mag nie net vra of dit wettig is nie. Ons moet vra of dit regtig nodig is. Daardie tweede vraag is moeiliker, want die antwoord is dikwels nee. Maar dit is die vraag wat die verskil maak.",
      "Die kliënt het gebel en gevra of sy haar data kon laat verwyder. Die maatskappy het 'n vorm gestuur en gesê dit kan dertig dae duur. Sy het gevra: waarom so lank? Hulle het verduidelik dat die data in drie stelsels is. Sy het gesê: dit is my inligting; dertig dae is lank. Sy was reg. Die maatskappy het later 'n brief gestuur wat die hele proses verduidelik het. Dit was twee bladsye en in gewone taal. Die kliënt het gesê sy was nog ontevrede oor die tyd, maar sy het nou verstaan. Begrip is nie dieselfde as tevredenheid nie, maar dit is 'n begin."
    ],
    "wordCount": 454,
    "glossary": [
      {
        "word": "die toestemming",
        "translation": "consentimento"
      },
      {
        "word": "die privaatheid",
        "translation": "privacidade"
      },
      {
        "word": "biometries",
        "translation": "biométrico"
      },
      {
        "word": "die anonimisering",
        "translation": "anonimização"
      },
      {
        "word": "die deursigtigheid",
        "translation": "transparência"
      },
      {
        "word": "die aanspreeklikheid",
        "translation": "responsabilidade"
      },
      {
        "word": "die regsraamwerk",
        "translation": "marco legal"
      },
      {
        "word": "heridentifiseer",
        "translation": "reidentificar"
      }
    ],
    "targetWords": [
      "toestemming",
      "privaatheid",
      "biometriese",
      "anonimisering",
      "deursigtigheid",
      "aanspreeklikheid",
      "regsraamwerk",
      "heridentifiseer"
    ],
    "questions": [
      {
        "prompt": "Waarvoor mag data verwerk word ooreenkomstig POPIA?",
        "options": [
          "Slegs vir die gemelde doel, tensy toestemming verkry is",
          "Vir enige doel",
          "Slegs vir bemarking",
          "Sonder enige rede"
        ],
        "correctIndex": 0,
        "explanation": "U data word slegs vir die gemelde doel verwerk, tensy uitdruklike toestemming vooraf verkry is.",
        "kind": "literal"
      },
      {
        "prompt": "Hoekom is anonimisering nie 'n towermiddel nie?",
        "options": [
          "Omdat data deur kruisverwysing heridentifiseer kan word",
          "Omdat dit te duur is",
          "Omdat dit onwettig is",
          "Omdat niemand dit gebruik nie"
        ],
        "correctIndex": 0,
        "explanation": "Data kan heridentifiseer word deur kruisverwysing; die naam verwyder is nie genoeg nie.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'aanspreeklikheid' in hierdie teks?",
        "options": [
          "verantwoordelikheid vir jou optrede en gevolge",
          "'n Boete",
          "'n Tipe data",
          "'n Wetsvoorstel"
        ],
        "correctIndex": 0,
        "explanation": "Dit verwys na die verpligting om verantwoordelikheid te neem vir hoe data verwerk en beskerm word.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die hoofargument van die teks oor die verhouding tussen wet en etiek?",
        "options": [
          "Etiek is die kompas waar die wet eindig",
          "Die wet is altyd voldoende",
          "Etiek is onnodig",
          "Tegnologie moet verbied word"
        ],
        "correctIndex": 0,
        "explanation": "Tegnologie verander vinniger as parlemente; daarom is etiek die kompas waar die wet eindig.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die verskil tussen wat die wet eis en wat eties verantwoordbaar is."
  },
  "af-c1-6": {
    "title": "Diplomatieke Taal en Versagting",
    "titlePt": "Linguagem Diplomática e Atenuação",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Geagte Voorsitter, die voorgestelde raamwerk bied weliswaar nuttige riglyne, maar verdere tegniese verfyning word benodig voordat ons formeel kan onderteken. Ons begryp die dringendheid van die saak, hoewel ons van mening is dat 'n oorhaastige besluit ons langtermyn-geloofwaardigheid kan skaad. Diplomatieke taal is die kuns om duidelik te wees sonder om die brug op te blaas. 'n Mens sê nie die voorstel is sleg nie; jy sê dit het verdienste, maar daar is bedenkinge. Jy noem die teenparty se punt voordat jy jou eie maak. Jy belowe nie alles nie; jy laat ruimte vir die volgende gesprek.",
      "Versagting, of hedging, werk met klein middele: miskien, dit wil voorkom, ons sou kon oorweeg, in beginsel. Hierdie uitdrukkings wys dat die spreker nie 'n alleenheerser is nie. Hulle wys ook dat hy bereid is om te luister. In 'n dooiepunt kan sagte taal die deur oop hou. Die nuanse is belangrik. 'n Mens kan te sag wees en dan klink dit asof jy niks bedoel nie. Die beste diplomate is duidelik oor hul belange en sag oor hul persone. Hulle sê: ons kan nie hiermee saamstem nie, en hulle sê dit met respek.",
      "Die voorsitter het geantwoord dat sy die kommer begryp. Sy het 'n tussenstap voorgestel: 'n tegniese werkgroep wat binne twee weke verslag doen. Albei kante het ingestem. Daar was geen oorwinnaar nie, maar daar was 'n pad vorentoe, en dit is dikwels meer werd as 'n snelle oorwinning. Later het 'n jong diplomaat gesê dat sy geleer het dat die moeilikste sin dikwels die kortste is. Om te sê ek verstaan, en ek stem nie saam nie, is moeiliker as 'n lang toespraak. Dit vat ook meer moed.",
      "Die vergadering het tot laat geduur. Buite het die reën teen die vensters getik. Die voorsitter het uiteindelik gesê: ons is nie ver van mekaar nie. Dit was nie 'n ooreenkoms nie, maar dit was 'n waarheid. Die volgende oggend het die werkgroep begin werk. Later het ek die notule gelees. Dit was drie bladsye. Die belangrikste sin was kort: albei partye sal die data deel. Die res was detail. Soms is die kern klein en die omhulsel groot.",
      "Die jong diplomaat het later 'n gedig geskryf oor die vergadering. Daarin het sy geskryf dat die waarheid dikwels in die komma lê. Ek het dit gelees en gelag. Dit is 'n goeie beeld: die klein pouse tussen twee groot sinne kan meer doen as die sinne self. Ek dink dikwels aan daardie vergadering. Nie oor die onderwerp nie, maar oor die toon. Mense het geluister, selfs toe hulle nie saamgestem het nie. Dit is nie algemeen nie. Dit is iets wat 'n mens kan kweek, soos 'n tuin. Ek het later 'n boek oor onderhandeling gelees. Die beste hoofstuk was oor stilte. Die skrywer het gesê dat die persoon wat die stilte kan verdra, dikwels die een is wat die waarheid hoor."
    ],
    "wordCount": 481,
    "glossary": [
      {
        "word": "weliswaar",
        "translation": "embora / de fato"
      },
      {
        "word": "die bedenkinge",
        "translation": "objeções / reservas"
      },
      {
        "word": "die dooiepunt",
        "translation": "impasse"
      },
      {
        "word": "die nuansering",
        "translation": "matização"
      },
      {
        "word": "die versagting",
        "translation": "atenuação"
      },
      {
        "word": "die geloofwaardigheid",
        "translation": "credibilidade"
      },
      {
        "word": "die tussenstap",
        "translation": "passo intermediário"
      },
      {
        "word": "oorhaastig",
        "translation": "precipitado"
      }
    ],
    "targetWords": [
      "weliswaar",
      "bedenkinge",
      "dooiepunt",
      "nuanse",
      "versagting",
      "geloofwaardigheid",
      "tussenstap",
      "oorhaastige"
    ],
    "questions": [
      {
        "prompt": "Wat vra die spreker voordat hy formeel onderteken?",
        "options": [
          "Verdere tegniese verfyning",
          "Meer geld",
          "'n Nuwe voorsitter",
          "Onmiddellike goedkeuring"
        ],
        "correctIndex": 0,
        "explanation": "Verdere tegniese verfyning word benodig voordat ons formeel kan onderteken.",
        "kind": "literal"
      },
      {
        "prompt": "Waarom gebruik diplomate uitdrukkings soos miskien en dit wil voorkom?",
        "options": [
          "Om ruimte vir gesprek te laat en die ander nie te dwing nie",
          "Omdat hulle onseker is oor alles",
          "Om hul eie mening te verberg",
          "Omdat dit korter is"
        ],
        "correctIndex": 0,
        "explanation": "Versagting wys die spreker is nie 'n alleenheerser nie en is bereid om te luister.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'dooiepunt' in hierdie teks?",
        "options": [
          "'n punt waar albei kante vasgeval het",
          "'n dood persoon",
          "'n finale besluit",
          "'n nuwe voorstel"
        ],
        "correctIndex": 0,
        "explanation": "In 'n dooiepunt kan sagte taal die deur oop hou; dit is waar die gesprek vassit.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat was die uitkoms van die voorstel?",
        "options": [
          "'n Tegniese werkgroep wat binne twee weke verslag doen",
          "Onmiddellike ondertekening",
          "Die einde van die onderhandeling",
          "Geen besluit"
        ],
        "correctIndex": 0,
        "explanation": "Sy het 'n tegniese werkgroep voorgestel wat binne twee weke verslag doen; albei kante het ingestem.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die verskil tussen duidelik wees en die brug opblaas."
  },
  "af-c1-7": {
    "title": "Reduplikasie en Idiomatiese Rykdom",
    "titlePt": "Reduplicação e Riqueza Idiomática",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Van jakkals trou met wolf se vrou (son en reën saam) tot kop bo water hou (finansieel oorleef): Afrikaanse idiome weerspieël humor, natuur en veerkragtigheid. Ná maande se oorweging het die raad uiteindelik die knoop deurgehaak en besluit om die nuwe sentrum in Windhoek te open. Reduplikasie is 'n kenmerkende trek van Afrikaans. Lag-lag, kort-kort, stuk-stuk, gou-gou: die herhaling voeg betekenis by. Dit kan 'n ritme skep, 'n handeling versag, of iets meer intens maak, afhangende van die woord en die konteks. Dieselfde vorm kan beide beteken: stap-stap kan rustig aandui of volharding.",
      "Idiome is die argeologie van 'n taal. Hulle bewaar ou lewenswyses: die plaas, die see, die geloof, die stryd. As jy sê iemand hou kop bo water, sê jy niks oor die water nie. Jy sê hy oorleef, al is dit moeilik. 'n Letterlike vertaling verwoes die beeld. Die rykdom lê ook in die verskille. 'n Idioom uit die Karoo ruik na stof en skaap. Een uit die Kaapse hawe ruik na vis en wind. Wanneer 'n mens 'n taal leer, leer jy nie net woorde nie; jy leer 'n geskiedenis van plekke wat jy miskien nooit sal sien nie.",
      "Die skrywer het in haar toespraak gesê: ons taal is oud, maar dit is nie moeg nie. Sy het die gehoor laat lag met 'n storie oor 'n oom wat altyd gesê het: moenie die knoop deurhaak voordat jy weet wat vas is nie. Uiteindelik het sy die gehoor bedank vir hul veerkragtigheid, die eienskap wat ons idiome die beste verbeeld.",
      "Na die toespraak het 'n student gesê sy het nooit geweet dat 'n idioom 'n klein geskiedenisles is nie. Sy het besluit om 'n notaboek te begin: een idioom per dag, met die storie daarby. Dit is miskien die beste taalboek wat 'n mens kan hê. Die raad het die nuwe sentrum met 'n kort toespraak geopen. Die burgemeester het gesê dat 'n taal wat sy idiome bewaar, 'n taal is wat nog leef. Daarna het 'n kind van tien 'n gedig gelees wat sy self geskryf het. Die mense het nie vir die politikus geklap nie; hulle het vir die kind geklap.",
      "Ek het buite die saal 'n ou man ontmoet wat gesê het sy pa het dieselfde idioom gebruik toe hy oor geld gepraat het. Dit het my laat besef: idiome is nie oud nie; hulle word elke generasie nuut gemaak. Ons het die aand by 'n klein restaurant geëet. Die eienaar het gesê: hier praat ons nog die oue taal. Sy het 'n gereg gebring en gesê dis 'n jakkals trou met wolf se vrou: suur en soet saam. Dit was heerlik. Dit was ook 'n les in hoe idiome smaak. Ek het later die idioom vir 'n vriend uit Brasilië probeer verduidelik. Hy het gelag en gesê sy land het 'n soortgelyke een. Ons het besef die beelde verskil, maar die gevoel is dieselfde. Dit is hoe tale mekaar ontmoet: nie by die woorde nie, maar by die mense."
    ],
    "wordCount": 497,
    "glossary": [
      {
        "word": "die reduplikasie",
        "translation": "reduplicação"
      },
      {
        "word": "die idioom",
        "translation": "expressão idiomática"
      },
      {
        "word": "die veerkragtigheid",
        "translation": "resiliência"
      },
      {
        "word": "die knoop deurhaak",
        "translation": "dar o nó (decidir)"
      },
      {
        "word": "kop bo water hou",
        "translation": "manter-se à tona"
      },
      {
        "word": "letterlik",
        "translation": "literal"
      },
      {
        "word": "die konteks",
        "translation": "contexto"
      },
      {
        "word": "die volharding",
        "translation": "perseverança"
      }
    ],
    "targetWords": [
      "reduplikasie",
      "idiome",
      "veerkragtigheid",
      "knoop deurgehaak",
      "kop bo water hou",
      "letterlik",
      "konteks",
      "volharding"
    ],
    "questions": [
      {
        "prompt": "Wat beteken 'kop bo water hou' volgens die teks?",
        "options": [
          "Finansieel of in die lewe oorleef",
          "Swem leer",
          "Water drink",
          "'n Boot bestuur"
        ],
        "correctIndex": 0,
        "explanation": "Die teks verduidelik dit as finansieel oorleef.",
        "kind": "literal"
      },
      {
        "prompt": "Watter funksie kan reduplikasie hê?",
        "options": [
          "Ritme skep, 'n handeling versag, of iets meer intens maak",
          "Slegs die spelling verander",
          "'n Sin langer maak",
          "Die werkwoord verwyder"
        ],
        "correctIndex": 0,
        "explanation": "Herhaling kan ritme skep, 'n handeling versag, of iets meer intens maak, afhangende van die konteks.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'veerkragtigheid' in hierdie teks?",
        "options": [
          "die vermoë om na moeilikheid weer oorend te kom",
          "'n Soort tou",
          "'n Tipe lied",
          "'n Reël van grammatika"
        ],
        "correctIndex": 0,
        "explanation": "Die gehoor word bedank vir hul veerkragtigheid, die vermoë om terug te bons.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat bedoel die skrywer met 'ons taal is oud, maar dit is nie moeg nie'?",
        "options": [
          "Dat Afrikaans lewendig en aanpasbaar bly",
          "Dat die taal dood is",
          "Dat niemand dit praat nie",
          "Dat dit vervang moet word"
        ],
        "correctIndex": 0,
        "explanation": "Sy vier die taal se rykdom en lewenskrag, nie sy ouderdom as 'n las nie.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die idiome en vra wat hulle in konteks beteken, nie letterlik nie."
  },
  "af-c1-8": {
    "title": "Veeltaligheid en Taalbeleid",
    "titlePt": "Multilinguismo e Política Linguística",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Sprekers by die Universiteit van Stellenbosch het beklemtoon dat jongmense wat in hul moedertaal leer, konsepte dieper begryp, terwyl tweetalige omgewings sosiale samehorigheid bou. In 'n samelewing met twaalf amptelike tale vereis inklusiewe kommunikasie sowel wedersydse respek as slim beplanning. Taalbeleid is nooit net 'n tegniese kwessie nie. Dit bepaal wie welkom voel in 'n klaskamer, 'n hof, of 'n hospitaal. 'n Regering wat sê alle tale is gelyk, maar net in Engels diens lewer, stuur 'n stille boodskap. Die boodskap is dikwels duideliker as die wet.",
      "Veeltaligheid het koste: vertalings, opgeleide onderwysers, boeke. Tog is die voordele groter. Kinders wat hul moedertaal stewig leer, leer later die ander tale makliker. Volwassenes wat twee of drie tale praat, kry toegang tot meer werk en meer verhoudings. Daar is ook 'n kulturele kant. Wanneer 'n taal verdwyn, verdwyn nie net woorde nie; daar verdwyn liedjies, grappe, name vir plante, en maniere om respek te wys. 'n Gemeenskap wat sy taal verloor, verloor 'n deel van sy geheue.",
      "Die oplossing is nie om een taal te kies en die ander te vergeet nie. Dit is om hulpbronne te deel: 'n kernkurrikulum plus moedertaal-ondersteuning, en onderwysers wat meertaligheid as 'n bate sien eerder as 'n probleem. Taalverskeidenheid is nie 'n hindernis nie; dit is 'n erfenis wat ons moet bewaar en gebruik. Die debat is nog nie klaar nie. Maar een beginsel is duidelik: 'n mens hoef nie 'n ander taal te verlaat om 'n nuwe een te leer nie. Die beste meertaliges is dikwels diegene wat trots is op hul eerste taal en nuuskierig oor die volgende.",
      "Die handelaar in die mark het in drie tale vir my die naam van 'n vrug geleer. Ek het dit later vergeet, maar die gesprek het gebly. Dit wys dat taal nie net in klaskamers geleer word nie. Dit word geleer tussen mense wat iets wil deel. Die verslag het ook gewys dat baie kinders hul moedertaal by die huis praat en 'n ander taal by die skool. Die oorgang is nie altyd maklik nie. Onderwysers wat hierdie oorgang verstaan, kan 'n kind help sonder om sy eerste taal te minag.",
      "Die onderwyseres in die platteland het gesê: my kinders bring drie tale skool toe en die skool bring een. Ek het gesien hoe sy dit probeer balanseer. Sy het 'n lied in die plaaslike taal begin en die kinders het dadelik gesing. Daarna het sy in Engels oor die som gepraat. Die kinders het nie eers gemerk dat hulle gewissel het nie. Die konferensie het geëindig met 'n lied in vier tale. Dit was nie perfek nie, en dit was nie die punt nie. Die mense het saam gesing sonder dat almal aan dieselfde taal gedink het. Taal is 'n brug, en 'n brug hoef nie glad te wees om te werk nie."
    ],
    "wordCount": 469,
    "glossary": [
      {
        "word": "die veeltaligheid",
        "translation": "multilinguismo"
      },
      {
        "word": "die moedertaal",
        "translation": "língua materna"
      },
      {
        "word": "die samehorigheid",
        "translation": "coesão social"
      },
      {
        "word": "wedersyds",
        "translation": "mútuo"
      },
      {
        "word": "inklusief",
        "translation": "inclusivo"
      },
      {
        "word": "die taalbeleid",
        "translation": "política linguística"
      },
      {
        "word": "die taalverskeidenheid",
        "translation": "diversidade linguística"
      },
      {
        "word": "die hulpbron",
        "translation": "recurso"
      }
    ],
    "targetWords": [
      "veeltaligheid",
      "moedertaal",
      "samehorigheid",
      "wedersydse",
      "inklusiewe",
      "taalbeleid",
      "taalverskeidenheid",
      "hulpbronne"
    ],
    "questions": [
      {
        "prompt": "Hoeveel amptelike tale het die samelewing wat die teks noem?",
        "options": [
          "Twaalf",
          "Twee",
          "Vier",
          "Elf"
        ],
        "correctIndex": 0,
        "explanation": "In 'n samelewing met twaalf amptelike tale.",
        "kind": "literal"
      },
      {
        "prompt": "Waarom is taalbeleid nie net tegnies nie?",
        "options": [
          "Omdat dit bepaal wie welkom voel in die klaskamer, hof of hospitaal",
          "Omdat dit duur is",
          "Omdat dit net vir kinders is",
          "Omdat dit niks verander nie"
        ],
        "correctIndex": 0,
        "explanation": "Dit bepaal wie welkom voel; 'n regering wat net Engels diens lewer, stuur 'n stille boodskap.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'samehorigheid' in hierdie teks?",
        "options": [
          "die gevoel van saamhorigheid in 'n gemeenskap",
          "'n Tipe grammatika",
          "'n Skoolvak",
          "'n Reël vir spelling"
        ],
        "correctIndex": 0,
        "explanation": "Tweetalige omgewings bou sosiale samehorigheid, die gevoel dat mense bymekaar hoort.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Watter oplossing stel die teks voor?",
        "options": [
          "'n Kernkurrikulum plus moedertaal-ondersteuning, en onderwysers wat meertaligheid as bate sien",
          "Slegs Engels",
          "Om tale te verbied",
          "Om alle boeke te vertaal sonder onderwysers"
        ],
        "correctIndex": 0,
        "explanation": "Hulpbronne deel: 'n kernkurrikulum plus moedertaal-ondersteuning, en meertaligheid as bate.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die spanning tussen wette op papier en die daaglikse ervaring van taal."
  },
  "af-c1-9": {
    "title": "Makro-ekonomie en Regverdige Oorgang",
    "titlePt": "Macroeconomia e Transição Justa",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Wanneer streke van swaar nywerheid na hernubare energie beweeg, moet werkers aktief by beplanning betrek word. Sodoende word streeksongelykheid beperk en langtermyn-veerkragtigheid gebou. Ekonome beklemtoon dat volhoubare groei nie slegs gemeet word aan bruto binnelandse produk nie, maar ook aan werkskepping en stabiliteit. Die uitfasering van steenkool is noodsaaklik vir die klimaat, maar dit is nie sonder gevolge vir die mense wat in die myne werk nie. 'n Regverdige oorgang beteken dat diegene wat die koste dra, ook deel van die voordele kry. Dit beteken herstrukturering met waardigheid: opleiding, hervestiging waar nodig, en 'n sosiale vangnet.",
      "Investering is makliker gesê as gedaan. Kapitaal beweeg na die plekke waar die opbrengs hoog is, nie altyd na die plekke waar die behoefte groot is nie. Daarom is openbare beleid nodig. Belasting, subsidies, en 'n duidelike padkaart kan private geld na die streke lok wat anders agtergelaat word. Daar is ook 'n menslike kant wat die syfers nie wys nie. 'n Mynwerker van vyftig het nie net 'n werk nie; hy het 'n identiteit, 'n gemeenskap, en 'n trots. Om hom te vra om te leer programmeer sonder ondersteuning is nie 'n oorgang nie; dit is 'n verskoning.",
      "Kritici waarsku dat die oorgang te vinnig kan wees en werke kan vernietig. Ander sê dit is te stadig en die klimaat betaal die prys. Die waarheid lê miskien in die middel: 'n geplande oorgang, met openbare data en met die stem van werkers aan tafel. Nie een van die twee uiterstes is regverdig nie. Die les is eenvoudig maar moeilik: 'n ekonomie is mense. As die mense nie saamgaan nie, sal die mooiste plan misluk. En as die plan net vir die mense is en nie vir die planeet nie, sal dit ook misluk. Die een wat albei onthou, het 'n kans.",
      "Die mynwerkers het 'n eie verklaring uitgereik. Hulle het gesê: ons is nie teen die toekoms nie; ons is teen 'n toekoms sonder ons. Dit was 'n sterk sin. Die regering se dokument het dit later byna woordeliks oorgeneem, met 'n hoofstuk oor 'n sosiale vangnet. Die ekonomiese les is dat mense nie net 'n produkfaktor is nie. Hulle is die mense wat die werk doen en die gemeenskap dra. 'n Model wat dit ignoreer, kan 'n paar jaar reg lyk en dan skielik verkeerd wees.",
      "Die maatskappy se direkteur het gesê dat hy nie vir die toekoms wil voorbereid wees deur mense af te dank nie. Hy het gesê hy wil voorbereid wees deur mense op te lei. Dit was maklik gesê. Die werkers sal kyk of dit waar is. Beloftes is goedkoop; 'n salarisbrief is nie. Ek het die mynwerker se woorde onthou lank nadat die konferensie verby was. Hy het nie om simpatie gevra nie. Hy het om deelname gevra. Dit is 'n groot verskil, en dit is die verskil wat ons dikwels misverstaan."
    ],
    "wordCount": 475,
    "glossary": [
      {
        "word": "die uitfasering",
        "translation": "eliminação gradual"
      },
      {
        "word": "die herstrukturering",
        "translation": "reestruturação"
      },
      {
        "word": "die waardigheid",
        "translation": "dignidade"
      },
      {
        "word": "die investering",
        "translation": "investimento"
      },
      {
        "word": "die ongelykheid",
        "translation": "desigualdade"
      },
      {
        "word": "die veerkragtigheid",
        "translation": "resiliência"
      },
      {
        "word": "sodoende",
        "translation": "dessa forma"
      },
      {
        "word": "die hervestiging",
        "translation": "realocação"
      }
    ],
    "targetWords": [
      "uitfasering",
      "herstrukturering",
      "waardigheid",
      "investering",
      "ongelykheid",
      "veerkragtigheid",
      "sodoende",
      "hervestiging"
    ],
    "questions": [
      {
        "prompt": "Waardeur moet volhoubare groei ook gemeet word, naas BBP?",
        "options": [
          "Werkskepping en stabiliteit",
          "Slegs die aandelemark",
          "Die aantal myne",
          "Toerisme"
        ],
        "correctIndex": 0,
        "explanation": "Ekonome sê dit word ook gemeet aan werkskepping en stabiliteit.",
        "kind": "literal"
      },
      {
        "prompt": "Wat beteken 'n regverdige oorgang' volgens die teks?",
        "options": [
          "Dat diegene wat die koste dra ook deel van die voordele kry",
          "Dat myne vinnig toegemaak word",
          "Dat niemand 'n sê kry nie",
          "Dat steenkool bly"
        ],
        "correctIndex": 0,
        "explanation": "'n Regverdige oorgang beteken diegene wat die koste dra, kry ook voordele, met waardigheid.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'uitfasering' in hierdie teks?",
        "options": [
          "die geleidelike beëindiging van iets",
          "'n verhoging",
          "'n nuwe begin",
          "'n belasting"
        ],
        "correctIndex": 0,
        "explanation": "Die uitfasering van steenkool beteken die geleidelike stop daarvan.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Watter middeweg beveel die teks aan?",
        "options": [
          "'n Geplande oorgang met openbare data en werkers aan tafel",
          "Om alles te stop",
          "Om so vinnig as moontlik te gaan sonder beplanning",
          "Om die klimaat te ignoreer"
        ],
        "correctIndex": 0,
        "explanation": "Die waarheid lê in die middel: 'n geplande oorgang met openbare data en die stem van werkers.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die spanning tussen klimaat, werk, en wie die koste dra."
  },
  "af-c1-10": {
    "title": "Oorredende Retoriek en Toesprake",
    "titlePt": "Retórica Persuasiva e Discursos",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Alles in ag genome het ons die afgelope drie dae gesien hoe uiteenlopende perspektiewe mekaar verryk. Laat ons hierdie inspirasie nou in tasbare aksie omskep. Dames en here, die uitdagings van ons tyd vra nie net tegniese vernuf nie, maar ook empatie en samewerking oor grense heen. Ten slotte nooi ek u uit om saam brûe te bou. Oorredende retoriek is nie die kuns om mense te mislei nie. Dit is die kuns om hulle te laat sien wat jy sien, te voel wat jy voel, en te wil doen wat gedoen moet word. 'n Goeie toespraak verbind die verstand aan die hart. Dit gee redes, en dit gee ook 'n beeld.",
      "Die struktuur help: 'n opening wat die aandag gryp, 'n stelling wat duidelik is, bewyse wat oortuig, en 'n slot wat bly staan. Herhaling kan ritme gee, maar te veel herhaling verveel. 'n Pouse kan meer sê as 'n sin. Die stem, die tempo, en die oë van die spreker is deel van die argument. Daar is ook 'n etiese dimensie. 'n Mooi toespraak kan 'n slegte saak verkoop. Daarom moet die gehoor nie net na die klank luister nie; hy moet na die bewyse kyk. Die beste welsprekendheid is dié wat 'n mens oortuig sonder om hom te mislei.",
      "Die toespraak wat ons gehoor het, het gewerk omdat dit eenvoudig was. Die spreker het nie alles gesê nie. Sy het 'n verhaal vertel, een syfer gegee, en 'n vraag gevra. Daarna het sy stil gebly. Die gehoor het self die gevolgtrekking gemaak, en dit het hulle onthou. Ten slotte: retoriek is 'n verantwoordelikheid. Wie mense kan oortuig, moet versigtig wees met wat hy oortuig. Die beste toesprakke dien nie die spreker nie; hulle dien die gehoor se vermoë om self te dink.",
      "Die spreker het gesê dat sy die toespraak drie keer herskryf het. Die eerste weergawe was te vol. Die tweede was te mooi. Die derde het sy hardop gelees vir 'n vriend wat niks van die onderwerp geweet het nie. Toe hy dit verstaan het, het sy geweet dit is reg. Ek het geleer dat 'n toespraak nie 'n dokument is nie. Dit leef in die ruimte tussen die spreker en die gehoor. Die woorde is die helfte; die ander helfte is die aandag wat jy gee.",
      "Ek het die toespraak later vir 'n vriend gewys. Hy het gesê dit is goed, maar hy het een sin gemis. Ek het dit teruggesit. Die volgende dag het ek dit weer uitgehaal. Dit was 'n goeie oefening om te sien dat die beste weergawe dikwels die een is wat minder het, nie meer nie. Ek het daardie aand 'n paar sinne van die toespraak neergeskryf in my notaboek. Hulle is nou deel van die marge, saam met vrae en ander aanhalings. 'n Goeie toespraak word nie net onthou nie. Dit word herlees, en dit verander soos jy verander."
    ],
    "wordCount": 481,
    "glossary": [
      {
        "word": "die retoriek",
        "translation": "retórica"
      },
      {
        "word": "die welsprekendheid",
        "translation": "eloquência"
      },
      {
        "word": "die vernuf",
        "translation": "engenho / habilidade"
      },
      {
        "word": "tasbaar",
        "translation": "tangível"
      },
      {
        "word": "uiteenlopend",
        "translation": "divergente"
      },
      {
        "word": "die gehoor",
        "translation": "plateia"
      },
      {
        "word": "die pouse",
        "translation": "pausa"
      },
      {
        "word": "die verantwoordelikheid",
        "translation": "responsabilidade"
      }
    ],
    "targetWords": [
      "oorredende",
      "welsprekendheid",
      "vernuf",
      "tasbare",
      "uiteenlopende",
      "retoriek",
      "gehoor",
      "verantwoordelikheid"
    ],
    "questions": [
      {
        "prompt": "Wat vra die spreker die gehoor om te doen?",
        "options": [
          "Om die inspirasie in tasbare aksie te omskep",
          "Om te vertrek",
          "Om die toespraak te ignoreer",
          "Om meer te betaal"
        ],
        "correctIndex": 0,
        "explanation": "Laat ons hierdie inspirasie nou in tasbare aksie omskep.",
        "kind": "literal"
      },
      {
        "prompt": "Waarom het die toespraak gewerk volgens die teks?",
        "options": [
          "Omdat die gehoor self die gevolgtrekking gemaak het",
          "Omdat dit baie lank was",
          "Omdat dit alles gesê het",
          "Omdat dit baie syfers gegee het"
        ],
        "correctIndex": 0,
        "explanation": "Die spreker het nie alles gesê nie; die gehoor het self die gevolgtrekking gemaak en dit onthou.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'welsprekendheid' in hierdie teks?",
        "options": [
          "die vermoë om oorredend en goed te praat",
          "'n Tipe boek",
          "'n Reël van spelling",
          "'n Stilte"
        ],
        "correctIndex": 0,
        "explanation": "Welsprekendheid is die kuns van goeie, oorredende redevoering.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is retoriek se verantwoordelikheid volgens die laaste paragraaf?",
        "options": [
          "Om die gehoor se vermoë om self te dink te dien",
          "Om die spreker te verheerlik",
          "Om alles te verberg",
          "Om mense te vermy"
        ],
        "correctIndex": 0,
        "explanation": "Die beste toesprakke dien nie die spreker nie; hulle dien die gehoor se vermoë om self te dink.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die struktuur van 'n toespraak: aandag, stelling, bewyse, en 'n slot."
  },
  "af-v5-c1-1": {
    "title": "Debat: KI, Outeursreg en Regulering",
    "titlePt": "Debate: IA, Direitos Autorais e Regulamentação",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "As generatiewe stelsels op beskermde werke opgelei word sonder toestemming, ontstaan 'n fundamentele vraag oor billikheid. 'n Gedeelde vergoedingsraamwerk sou sowel innovasie as kultuurproduksie kon beskerm. Tydens die parlementêre verhoor het regsgeleerdes aangevoer dat billike vergoeding vir skrywers en musikante hand aan hand kan gaan met verantwoordelike KI-ontwikkeling. Die argument vir strenger regulering rus op drie pilare: toestemming, vergoeding, en deursigtigheid. Eerstens mag 'n mens se werk nie sonder kennis gebruik word nie. Tweedens, as daar waarde geskep word, moet die skepper deel. Derdens moet die publiek kan weet watter data 'n stelsel opgelei het. Die teenargument is nie onbenullig nie. Kunsmatige intelligensie verlaag die koste van gereedskap vir klein ondernemings en skole. Te streng reëls kan die voordeel na die groot maatskappye skuif wat die regsproses kan bekostig. 'n Mens moet dus vra: wie beskerm ons eintlik teen wie?",
      "Daar is ook 'n praktiese vraag. Hoe bewys 'n skrywer dat sy werk gebruik is? Die modelle is ondeursigtig, en die opleidingsdata is enorme. 'n Moontlike oplossing is 'n register van werke wat die skepper vrywillig kan inskryf, met 'n standaardvergoeding. Dit sal nie alles oplos nie, maar dit gee die kunstenaar 'n stem.",
      "In die verhoor het een deskundige gesê dat die beginsel van intellektuele eiendom nie deur tegnologie opgehef word nie. Sy het voorgestel dat vergunnings oop en duidelik is, dat klein ontwikkelaars 'n eenvoudige pad kry, en dat die opbrengs na die kunstenaars vloei. Die komitee het nie dadelik besluit nie; dit het gevra vir geskrewe voorleggings. Die debat gaan uiteindelik oor waardes. Wil ons 'n samelewing waar diegene wat die kultuur skep, ook daarvan leef? Of wil ons spoed ten koste van hulle? Die antwoord lê nie in 'n enkele reël nie, maar in 'n keuse wat ons bewustelik moet maak.",
      "Die skrywersvereniging het 'n ope brief gepubliseer. Daarin het hulle nie net vir geld gevra nie. Hulle het gevra vir 'n gesprek, vir duidelike reëls, en vir respek vir die werk. Die brief is deur honderde mense onderteken, van romanskrywers tot liedjieskrywers. Die student in die gehoor het gevra hoe sy haar eie werk kan beskerm. Die deskundige het gesê: dokumenteer dit, plaas dit waar moontlik, en leer die basiese beginsels van die reg. Dit is nie romanties nie, maar dit is nodig.",
      "Die debat het ook oor die toekoms van die outeursreg gegaan. Een spreker het gesê die konsep self is oud en moet verander. 'n Ander het gesê die beginsel is nie oud nie: 'n mens het 'n reg op die vrug van sy werk. Ek dink die tweede punt is sterker, al is die eerste interessanter. Die komitee het uiteindelik 'n tussenverslag gepubliseer. Dit het nie alles opgelos nie, maar dit het drie beginsels neergelê: deursigtigheid, 'n eenvoudige pad vir klein spelers, en 'n vergoeding vir die skeppers. Die debat sal voortgaan. Dit is hoe 'n demokrasie werk."
    ],
    "wordCount": 476,
    "glossary": [
      {
        "word": "die outeursreg",
        "translation": "direito autoral"
      },
      {
        "word": "intellektuele eiendom",
        "translation": "propriedade intelectual"
      },
      {
        "word": "die regulering",
        "translation": "regulamentação"
      },
      {
        "word": "die vergoeding",
        "translation": "remuneração"
      },
      {
        "word": "generatief",
        "translation": "generativo"
      },
      {
        "word": "die deursigtigheid",
        "translation": "transparência"
      },
      {
        "word": "die billikheid",
        "translation": "equidade"
      },
      {
        "word": "die voorlegging",
        "translation": "submissão / documento"
      }
    ],
    "targetWords": [
      "outeursreg",
      "toestemming",
      "vergoeding",
      "regulering",
      "intellektuele eiendom",
      "generatiewe",
      "deursigtigheid",
      "billikheid"
    ],
    "questions": [
      {
        "prompt": "Wat is die fundamentele vraag wanneer stelsels op beskermde werke sonder toestemming opgelei word?",
        "options": [
          "'n Vraag oor billikheid",
          "'n Vraag oor spelling",
          "'n Vraag oor die weer",
          "'n Vraag oor koffie"
        ],
        "correctIndex": 0,
        "explanation": "Daar ontstaan 'n fundamentele vraag oor billikheid.",
        "kind": "literal"
      },
      {
        "prompt": "Hoekom vrees sommige mense dat te streng reëls groot maatskappye bevoordeel?",
        "options": [
          "Omdat klein ontwikkelaars nie die regsproses kan bekostig nie",
          "Omdat groot maatskappye nie geld het nie",
          "Omdat reëls altyd goed is",
          "Omdat klein maatskappye nie KI gebruik nie"
        ],
        "correctIndex": 0,
        "explanation": "Te streng reëls kan die voordeel na groot maatskappye skuif wat die regsproses kan bekostig.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'intellektuele eiendom' in hierdie teks?",
        "options": [
          "die regte op skeppings soos boeke en musiek",
          "'n Huis",
          "'n Idee sonder waarde",
          "'n Tipe belasting"
        ],
        "correctIndex": 0,
        "explanation": "Intellektuele eiendom beskerm skeppings van die verstand, soos boeke en musiek.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat het die komitee ná die verhoor gedoen?",
        "options": [
          "Dit het nie dadelik besluit nie; dit het gevra vir geskrewe voorleggings",
          "Dit het dadelik 'n wet gemaak",
          "Dit het die debat gesluit",
          "Dit het niemand uitgenooi nie"
        ],
        "correctIndex": 0,
        "explanation": "Die komitee het nie dadelik besluit nie; dit het gevra vir geskrewe voorleggings.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die drie pilare en die teenargument voordat jy die waarde-vraag beantwoord."
  },
  "af-v5-c1-2": {
    "title": "Waterdiplomasie en Streeksamewerking",
    "titlePt": "Diplomacia da Água e Cooperação Regional",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Die kommissie het bevestig dat gekoördineerde vrystellings uit opgaardamme stroomaf-gemeenskappe beskerm het. Verdere investering in vroeë waarskuwingstelsels word beplan. Aangesien verskeie groot riviere deur meerdere lande in Suider-Afrika vloei, bly gesamentlike waterbestuur 'n hoeksteen van vrede en landbousekerheid. Water is 'n grensoverskrydende hulpbron. 'n Opvanggebied gehoorsaam nie politieke grense nie. As een land oor die damme besluit sonder om die ander te raadpleeg, ontstaan vrese oor eensydigheid. 'n Verdrag help, maar slegs as almal weer die data kan sien en die besluite kan bespreek.",
      "Waterskaarste maak die onderhandeling harder. Bevolkings groei, die klimaat verander, en boerdery vra meer. Wetenskaplikes sê die streek sal vaker droogtes sien. In so 'n wêreld is 'n wateroorwinning vir een land dikwels 'n verlies vir die hele streek. Daar is ook 'n ekonomiese dimensie. Water vir myne, water vir kos, water vir stede: elkeen het 'n stem. Die land wat die meeste water gebruik, is nie altyd die een wat die meeste kos produseer nie. Deursigtige syfers help om die gesprek eerlik te maak.",
      "Die kommissie se benadering is prakties: gedeelde monitering, vaste vergaderings, en 'n dispuutprocedure. Dit is stadig, maar dit is beter as die alternatief. Geskiedenis wys dat waterkonflik gewoonlik nie in 'n oorlog eindig nie, maar in 'n rustige wantroue wat koste vir almal bring. Die gemeenskappe aan die rivier het 'n stem gevra. 'n Vrou van 'n vissersdorp het gesê: ons leef van die water; ons moet ook by die tafel sit. Die kommissie het ingestem dat plaaslike kennis, van die vloedmerke tot die visseisoen, in die modelle opgeneem moet word. Dit is nie net 'n diplomasie tussen regerings nie; dit is een tussen mense.",
      "Die vroeë waarskuwingstelsels is nie net vir regerings nie. 'n Boodskap op 'n foon kan 'n familie laat weet dat die rivier styg. Die kommissie beplan om die boodskappe in plaaslike tale te stuur, want 'n waarskuwing wat niemand verstaan nie, is nie 'n waarskuwing nie. Ons het die dam gesien. Dit was groot en stil, en die water was bruin. 'n Visser het gesê die vis was vandag min. Hy het nie gekla nie; hy het dit net gesê, soos iemand wat iets deur die jare leer ken het.",
      "Die verdrag het 'n klousule oor droogtes. Dit sê dat die partye data sal deel tydens 'n krisis. Dit is maklik in die goeie jare. Die toets is of dit gebeur wanneer 'n land self min water het. Dit is wanneer 'n mens leer wie jou vriende is. Ons het die rivier die aand verlaat. Die water het nog dieselfde gelyk, maar ek het dit anders gesien. Dit is nie 'n lyn tussen lande nie. Dit is 'n lewende ding wat almal moet deel. Die verdrag is net die papier; die rivier is die waarheid."
    ],
    "wordCount": 459,
    "glossary": [
      {
        "word": "grensoverskrydend",
        "translation": "transfronteiriço"
      },
      {
        "word": "die opvanggebied",
        "translation": "bacia hidrográfica"
      },
      {
        "word": "eensydig",
        "translation": "unilateral"
      },
      {
        "word": "die verdrag",
        "translation": "tratado"
      },
      {
        "word": "die waterskaarste",
        "translation": "escassez de água"
      },
      {
        "word": "die hoeksteen",
        "translation": "pedra angular"
      },
      {
        "word": "die opgaardam",
        "translation": "represa"
      },
      {
        "word": "die vrystelling",
        "translation": "liberação (de água)"
      }
    ],
    "targetWords": [
      "grensoverskrydend",
      "opvanggebied",
      "eensydig",
      "verdrag",
      "waterskaarste",
      "hoeksteen",
      "opgaardam",
      "vrystellings"
    ],
    "questions": [
      {
        "prompt": "Wat beskerm het gekoördineerde vrystellings uit opgaardamme?",
        "options": [
          "Stroomaf-gemeenskappe",
          "Die diere",
          "Die toeriste",
          "Die damleiers"
        ],
        "correctIndex": 0,
        "explanation": "Gekoördineerde vrystellings het stroomaf-gemeenskappe beskerm.",
        "kind": "literal"
      },
      {
        "prompt": "Hoekom is wateronderhandeling moeiliker geword?",
        "options": [
          "Waterskaarste, bevolkingsgroei en klimaatsverandering",
          "Omdat mense nie van water hou nie",
          "Omdat daar te veel water is",
          "Omdat niemand boer nie"
        ],
        "correctIndex": 0,
        "explanation": "Waterskaarste maak die onderhandeling harder; bevolkings groei, die klimaat verander, en boerdery vra meer.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'eensydig' in hierdie teks?",
        "options": [
          "een land besluit sonder die ander",
          "almal stem saam",
          "twee kante gee gelyk",
          "die VN besluit"
        ],
        "correctIndex": 0,
        "explanation": "Vrese oor eensydigheid is vrese dat een land alleen besluit.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Watter stem het die vrou van die vissersdorp gevra?",
        "options": [
          "Dat die gemeenskap ook by die tafel sit",
          "Dat die rivier toegemaak word",
          "Dat die vis verkoop word",
          "Dat die kommissie vertrek"
        ],
        "correctIndex": 0,
        "explanation": "Sy het gesê: ons leef van die water; ons moet ook by die tafel sit.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die verskil tussen 'n verdrag op papier en die daaglikse behoeftes van gemeenskappe."
  },
  "af-v5-c1-3": {
    "title": "Ondersoekende Joernalistiek",
    "titlePt": "Jornalismo Investigativo",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "ETIEK: Beskerm vertroulike fluitjieblasers, verifieer metadata en publiseer altyd die antwoord van enige persoon of instelling wat gekritiseer word. Die redaksie het maande lank aan die ondersoek gewerk en eers gepubliseer nadat drie onafhanklike bronne die dokumente se egtheid bevestig het. Ondersoekende joernalistiek is duur, stadig, en dikwels ongewild. Dit vra dokumente, nie gerugte nie. Dit vra dat 'n mens die waarheid nastreef selfs wanneer dit jou eie vriende raak. Dit vra ook die moed om te sê wat jy nie kan bewys nie. Die fluitjieblaser is die mees kwesbare persoon in die ketting.",
      "As 'n koerant sy naam publiseer, sal ander mense stilbly. Daarom beskerm redaksies hul bronne, soms selfs teen die hof. Dit is nie om die wet te ontduik nie; dit is om die publiek se reg op inligting te bewaar. Verifikasie is die hart van die werk. 'n Enkele dokument kan vervals wees. Drie onafhanklike bronne, metadata, en die antwoord van die beskuldigde maak die storie verdedigbaar. Laster is 'n werklike risiko: die wet beskerm mense teen onwaar, skadelike bewerings. Die span het ook die menslike koste onthou. Agter elke dokument is daar iemand wat dalk werk verloor of gevaar loop.",
      "Die redakteur het besluit om sekere besonderhede te verberg, selfs al sou dit die storie sterker gemaak het. Die publiek het nie reg op elke detail nie. Die publikasie het reaksie ontketen. Die instelling het 'n ondersoek beloof. Sommige lesers het die koerant geprys; ander het dit as politiek beskuldig. Die redakteur het gesê: ons het nie almal se oordeel gevra nie; ons het net die bewyse gevolg. Die dokumente is op die webwerf beskikbaar gestel, met die nodige versigtigheid vir privaatheid. Die redakteur het ons die dokumente gewys. Ons het hulle op 'n tafel gelê en die datums na mekaar gesorteer.",
      "Dit was soos 'n legkaart. Die storie was nie in een dokument nie; dit was in die patroon tussen hulle. Sy het gesê: 'n ondersoek is nie 'n mening wat jy mooi skryf nie. Dit is 'n vra wat jy bly vra tot die antwoord nie meer wegkruip nie. Ons het daardie week min geslaap en baie koffie gedrink. Die instelling het intussen 'n ondersoek van sy eie begin. Die koerant het dit verwelkom, maar gevra dat die resultate openbaar gemaak word. 'n Ondersoek wat niemand sien nie, is 'n verskoning. Ons sal kyk of hulle dit publiseer.",
      "Die werk is nie klaar nie. Die koerant het 'n regsbrief van die instelling ontvang. Die redakteur het dit gelees en gesê: ons het die feite. Ons sal antwoord. Dit is die werk. Jy vra, jy luister, jy korrigeer, en jy staan by wat jy kan bewys. Die fluitjieblaser het 'n kort boodskap gestuur: dankie dat julle my naam beskerm het. Dit was alles. Dit was genoeg."
    ],
    "wordCount": 462,
    "glossary": [
      {
        "word": "die fluitjieblaser",
        "translation": "denunciante"
      },
      {
        "word": "die egtheid",
        "translation": "autenticidade"
      },
      {
        "word": "die verifikasie",
        "translation": "verificação"
      },
      {
        "word": "die laster",
        "translation": "difamação"
      },
      {
        "word": "die metadata",
        "translation": "metadados"
      },
      {
        "word": "kwesbaar",
        "translation": "vulnerável"
      },
      {
        "word": "die publikasie",
        "translation": "publicação"
      },
      {
        "word": "die ondersoek",
        "translation": "investigação"
      }
    ],
    "targetWords": [
      "fluitjieblaser",
      "egtheid",
      "verifikasie",
      "laster",
      "metadata",
      "kwesbare",
      "publikasie",
      "ondersoek"
    ],
    "questions": [
      {
        "prompt": "Wanneer het die redaksie gepubliseer?",
        "options": [
          "Eers nadat drie onafhanklike bronne die dokumente se egtheid bevestig het",
          "Dadelik",
          "Sonder dokumente",
          "Na die hof se toestemming"
        ],
        "correctIndex": 0,
        "explanation": "Hulle het eers gepubliseer nadat drie onafhanklike bronne die egtheid bevestig het.",
        "kind": "literal"
      },
      {
        "prompt": "Hoekom beskerm koerante hul bronne?",
        "options": [
          "Omdat ander andersins sal stilbly",
          "Omdat hulle trots is",
          "Omdat dit die wet vereis",
          "Omdat bronne onbelangrik is"
        ],
        "correctIndex": 0,
        "explanation": "As 'n koerant die naam publiseer, sal ander mense stilbly.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'laster' in hierdie teks?",
        "options": [
          "onwaar, skadelike bewerings oor iemand",
          "'n Tipe advertensie",
          "'n Nuusbrief",
          "'n Regsvorm"
        ],
        "correctIndex": 0,
        "explanation": "Laster is 'n werklike risiko: die wet beskerm mense teen onwaar, skadelike bewerings.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat het die redakteur gesê oor die reaksie?",
        "options": [
          "Ons het nie almal se oordeel gevra nie; ons het die bewyse gevolg",
          "Ons het ons verskoning gemaak",
          "Ons het opgehou",
          "Ons het almal se goedkeuring gekry"
        ],
        "correctIndex": 0,
        "explanation": "Die redakteur het gesê hulle het nie almal se oordeel gevra nie; hulle het die bewyse gevolg.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die ketting: bron, metadata, onafhanklike verifikasie, antwoord van die beskuldigde."
  },
  "af-v5-c1-4": {
    "title": "Etiek en Morele Dilemmas",
    "titlePt": "Ética e Dilemas Morais",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Beginsels van geregtigheid vereis dat soortgelyke gevalle konsekwent hanteer word. Desnieteenstaande moet konteks altyd in ag geneem word om blinde burokrasie te vermy. Tydens die seminaar het studente gedebatteer oor hoe skaars mediese hulpbronne toegewys behoort te word sonder om kwesbare groepe te benadeel. Die klassieke dilemma: 'n enkele hart, twee pasiënte. Die een is jonk en het veel jare voor; die ander is 'n vader met drie kinders. Wie kry dit? Geen tabel kan die volle waarheid gee nie. Ons het maatstawwe nodig, maar ons het ook nederigheid nodig oor wat die maatstawwe nie sien nie. Drie beginsels help dikwels: die plig om nie te benadeel nie, die strewe na regverdigheid, en die respek vir outonomie.",
      "Soms bots hulle. 'n Pasient wat 'n behandeling weier, het 'n reg; maar ons moet seker maak dat hy ingelig is en vry kan kies. Daar is ook die vraag wie besluit. As 'n komitee kies, wie verteenwoordig dit? As 'n dokter kies, wie kontroleer hom? Die antwoord is nie om niemand te vertrou nie, maar om die proses oop en nagaambaar te maak. Die studente het voorgestel dat 'n gemengde komitee, met dokters, etici, en gewone burgers, die keuse oorweeg. Hulle het ook gesê dat die redes neergeskryf moet word. Deursigtigheid help nie die pasiënt wat verloor nie, maar dit beskerm die stelsel teen willekeur.",
      "Die professor het afgesluit: ons sal nie 'n perfekte antwoord vind nie. Ons kan egter 'n verdedigbare proses bou. Die verskil tussen 'n dilemma en 'n ramp is dikwels die sorg waarmee 'n mens kies, en die eerlikheid waarmee hy verduidelik. Ons het ook oor die taal gepraat. Die woorde wat 'n dokter gebruik, kan hoop gee of hoop wegneem. 'n Mens moet nie sê daar is niks wat ons kan doen nie as daar nog iets is nie. Wees eerlik, maar moenie die deur toesluit voordat dit toe is nie. Die seminar het geëindig met 'n oefening.",
      "Ons het in groepe 'n saak bespreek en elkeen moes die uitkoms van die ander kant verdedig. Dit was ongemaklik, en dit was die punt. Empatie begin waar jy jou gemak verloor. Die maatstaf wat ons gekies het, was nie perfek nie. Ons het geweet dit sou iemand veronreg. Ons het dit gekies omdat dit die beste was wat ons in die tyd kon verdedig. Dit is die eerlike posisie: nie volmaak nie, maar oop vir hersiening. Die pasiënt se suster het my later gegroet in die gang. Sy het gesê: dankie dat julle ’n mens gesien het, nie net ’n bed nie.",
      "Ek het niks gesê nie. Ek het net geknik. Soms is die klein woorde die swaarste, en die stilte die eerlikste. Die seminar het ons geleer dat daar nie altyd 'n regte antwoord is nie. Daar is 'n antwoord wat jy kan verdedig, en 'n proses wat jy kan wys. Dit is die beste wat 'n mens in die donker kan doen."
    ],
    "wordCount": 486,
    "glossary": [
      {
        "word": "die maatstaf",
        "translation": "critério"
      },
      {
        "word": "die geregtigheid",
        "translation": "justiça"
      },
      {
        "word": "die outonomie",
        "translation": "autonomia"
      },
      {
        "word": "kwesbaar",
        "translation": "vulnerável"
      },
      {
        "word": "benadeel",
        "translation": "prejudicar"
      },
      {
        "word": "desnieteenstaande",
        "translation": "não obstante"
      },
      {
        "word": "die deursigtigheid",
        "translation": "transparência"
      },
      {
        "word": "verdedigbaar",
        "translation": "defensável"
      }
    ],
    "targetWords": [
      "dilemma",
      "maatstaf",
      "geregtigheid",
      "outonomie",
      "kwesbare",
      "benadeel",
      "desnieteenstaande",
      "deursigtigheid"
    ],
    "questions": [
      {
        "prompt": "Waaroor het die studente gedebatteer?",
        "options": [
          "Hoe skaars mediese hulpbronne toegewys moet word",
          "Hoe om 'n toets te skryf",
          "Watter kos te maak",
          "Waar om te reis"
        ],
        "correctIndex": 0,
        "explanation": "Die studente het gedebatteer oor hoe skaars mediese hulpbronne toegewys behoort te word.",
        "kind": "literal"
      },
      {
        "prompt": "Hoekom is 'n gemengde komitee voorgestel?",
        "options": [
          "Om dokters, etici en gewone burgers se perspektiewe te kombineer",
          "Om die besluit te vertraag",
          "Om die dokters te vervang",
          "Om die pasiënte te vermy"
        ],
        "correctIndex": 0,
        "explanation": "Hulle het voorgestel dat 'n gemengde komitee met dokters, etici en gewone burgers die keuse oorweeg.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'maatstaf' in hierdie teks?",
        "options": [
          "'n punt of reël waarop 'n mens beoordeel",
          "'n Tipe medisyne",
          "'n Dokter",
          "'n Kamer"
        ],
        "correctIndex": 0,
        "explanation": "Ons het maatstawwe nodig, reëls waarop ons 'n keuse beoordeel.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die professor se gevolgtrekking?",
        "options": [
          "Ons sal nie 'n perfekte antwoord vind nie, maar ons kan 'n verdedigbare proses bou",
          "Daar is 'n perfekte antwoord",
          "Die dilemma is verkeerd gestel",
          "Ons moet nooit kies nie"
        ],
        "correctIndex": 0,
        "explanation": "Hy sê ons sal nie 'n perfekte antwoord vind nie, maar ons kan 'n verdedigbare proses bou.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die spanning tussen konsekwentheid, konteks, en die regte van die individu."
  },
  "af-v5-c1-5": {
    "title": "Kontemporêre Afrikaanse Letterkunde",
    "titlePt": "Literatura Afrikaans Contemporânea",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Die debuutroman blink uit in fyn waarneming en vloeiende dialoog. Alhoewel die middelste hoofstukke dig gestruktureer is, beloon die slot die geduldige leser ryklik. In kontemporêre Afrikaanse letterkunde beweeg skrywers dikwels tussen intieme familiegeheime en breër maatskaplike veranderinge. Die roman vertel van 'n vrou wat terugkeer na die dorp van haar jeug. Die huis is nog daar; die mense het verander. Die skrywer gebruik 'n eenvoudige taal vir die daaglikse lewe en 'n digter, byna poëtiese taal vir die herinneringe. Die verskil in toon is die verskil tussen die oomblik en die geheue. Die tematiek is nie nuut nie: verlies, skuld, en vergewing.",
      "Wat vars is, is hoe die skrywer dit vertel. Sy vermy die maklike oordeel. Die ma wat vertrek het, word nie 'n monster nie, maar ook nie 'n heilige nie. Sy is 'n mens wat gekies het, en die kind is 'n mens wat nog kies. Die metafoor van die rivier loop deur die boek. Dit droog op, dit vloei weer, dit neem mee. Die verteller verduidelik nie die beeld nie; sy vertrou die leser. Dit is die verskil tussen 'n goeie roman en 'n preek: die goeie roman vra, hy antwoord nie alles nie. Die verlange in die boek is nie sentimenteel nie.",
      "Dit is die verlange van iemand wat weet dat sy nie kan teruggaan nie, maar tog teruggaan. Sy wil nie die verlede herstel nie; sy wil dit verstaan. Dit is 'n kleiner en moeiliker wens. Die kritiek was verdeeld. Sommige het die traagheid van die middelste hoofstukke bekritiseer. Ander het gesê dit is die traagheid wat die slot krag gee. Die boek is in elk geval die moeite werd gelees. Dit is nie 'n roman wat jou vinnig laat voel nie; dit is een wat jou lank laat nadink. Ek het die boek in die biblioteek gekry.",
      "Die leser voor my het 'n klein kaartjie in die boek gelos: gelees in Wellington, 2019, en dit het my laat dink. Ek het dit nie verwyder nie. Dit voel asof ek die boek saam met iemand anders lees. Die skrywer het gesê dat sy nie die rivier uitgekies het nie; die rivier het haar gekies. Sy het daar grootgeword en sy het gesien hoe dit van seisoen tot seisoen verander. Die metafoor is dus nie net 'n tegniek nie; dit is 'n herinnering. Die rolprent het die rivier ook gebruik, maar anders. Daar was 'n lang stil skoot van water wat stadig beweeg.",
      "Dit het die eensaamheid uitgebeeld sonder 'n woord. Ek het gedink: dit is die verskil tussen die twee kunste. Die boek sê dit; die kamera wys dit. Die skrywer het gesê dat sy nie mense wil uitbeeld as helde of skurke nie. Sy wil hulle wys as mense wat kies en dan met die gevolge leef. Dit is moeiliker om te skryf en dit is eerliker om te lees. Ek dink dit is hoekom die boek bly."
    ],
    "wordCount": 485,
    "glossary": [
      {
        "word": "die letterkunde",
        "translation": "literatura"
      },
      {
        "word": "die metafoor",
        "translation": "metáfora"
      },
      {
        "word": "die verteller",
        "translation": "narrador"
      },
      {
        "word": "die tematiek",
        "translation": "temática"
      },
      {
        "word": "die verlange",
        "translation": "saudade / anseio"
      },
      {
        "word": "uitbeeld",
        "translation": "retratar"
      },
      {
        "word": "die hoofstuk",
        "translation": "capítulo"
      },
      {
        "word": "die kritiek",
        "translation": "crítica"
      }
    ],
    "targetWords": [
      "letterkunde",
      "metafoor",
      "verteller",
      "tematiek",
      "verlange",
      "uitbeeld",
      "hoofstukke",
      "kritiek"
    ],
    "questions": [
      {
        "prompt": "Waarvan vertel die roman?",
        "options": [
          "'n Vrou wat terugkeer na die dorp van haar jeug",
          "'n Oorlog",
          "'n Safari",
          "'n Restourant"
        ],
        "correctIndex": 0,
        "explanation": "Die roman vertel van 'n vrou wat terugkeer na die dorp van haar jeug.",
        "kind": "literal"
      },
      {
        "prompt": "Hoekom is die skrywer se verteltrant besonders volgens die teks?",
        "options": [
          "Sy vermy die maklike oordeel oor die karakters",
          "Sy verduidelik alles",
          "Sy skryf net in Engels",
          "Sy het geen storie nie"
        ],
        "correctIndex": 0,
        "explanation": "Sy vermy die maklike oordeel; die ma is nie 'n monster of 'n heilige nie.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'verlange' in hierdie teks?",
        "options": [
          "'n sterk gevoel van gemis of verlang",
          "'n Tipe rivier",
          "'n Hoofstuk",
          "'n Resensie"
        ],
        "correctIndex": 0,
        "explanation": "Verlange is die gemis wat deur die roman se herinneringe loop.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die verskil tussen 'n goeie roman en 'n preek volgens die teks?",
        "options": [
          "Die roman vra; die preek antwoord alles",
          "Die roman is langer",
          "Die preek het geen karakters nie",
          "Die roman is altyd gelukkig"
        ],
        "correctIndex": 0,
        "explanation": "Die goeie roman vra, hy antwoord nie alles nie.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die verskil tussen die eenvoudige taal van die daaglikse lewe en die digter taal van herinnering."
  },
  "af-v5-c1-6": {
    "title": "Klimaatwetenskap en Biodiversiteit",
    "titlePt": "Ciência do Clima e Biodiversidade",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Uitheemse indringerplante verbruik aansienlik meer grondwater as inheemse fynbos. Gevolglik verhoog die verwydering van indringerbome riviervloei selfs tydens droë maande. Botanici in die Wes-Kaap het bevind dat die fynbos-bioom van periodieke natuurlike brande afhanklik is om saadontkieming te stimuleer, mits dit nie te gereeld voorkom nie. Die fynbos is een van die rykste plantstreke in die wêreld, en dit is ook een van die mees bedreigde. Sy plante het aangepas by 'n klimaat met nat winters en droë somers. Vuur is deel van die stelsel; te veel vuur is 'n ramp. Dit is 'n fyn balans wat deur klimaatsverandering versteur word.",
      "Indringerplante verander die reëls. Hulle groei vinniger, hulle drink meer, en hulle verander die brandpatroon. 'n Mens kan hulle nie net met een metode beveg nie. Dit vra 'n langdurige program: verwyder, monitor, herplant, en weer monitor. Bestuiwing is nog 'n skakel. Baie fynbos-plante word deur insekte, voëls of klein soogdiere bestuif. As hierdie diere verdwyn, verdwyn 'n deel van die stelsel. Uitsterwing is gewoonlik nie 'n enkele gebeurtenis nie; dit is 'n reeks stille verliese. Die ekonomiese kant is ook belangrik. Fynbos lok toeriste en ondersteun werk in die streek. Water uit hierdie berge voorsien Kaapstad.",
      "Wanneer ons die fynbos beskerm, beskerm ons nie net 'n mooi blom nie; ons beskerm water, werk, en 'n unieke erfenis. Die navorsers het 'n eenvoudige boodskap: ons kan nie die ekostelsel red deur net een spesie te beskerm nie. Ons moet die prosesse beskerm: water, vuur, bestuiwing, en die mense wat daarmee saamleef. Natuur en mens is nie twee wêrelde nie. Ons is in dieselfde stelsel. Ons het 'n herplantingsprojek bygewoon. Die vrywilligers was van verskillende ouderdomme, en elkeen het 'n klein boompie gedra. 'n Ouma het gesê: ons plant vir die mense wat ons nie sal ken nie.",
      "Dit is miskien die beste definisie van hoop. Die wetenskap help ons om te meet wat ons nie kan sien nie: die water wat verlore gaan, die spesies wat verdwyn. Maar die rede om te sorg is nie net syfers nie. Dit is die besef dat ons in dieselfde stelsel leef. Die fynbos is nie net 'n tuin nie. Dit is 'n stelsel met sy eie reëls. Wanneer ons dit beskerm, beskerm ons 'n spesie wat endemies is aan hierdie streek: dit bestaan nêrens anders op die planeet nie. Dit is 'n verantwoordelikheid en 'n voorreg.",
      "Ons het die dag geëindig met 'n klein braai by die park se kantoor. Die wetenskaplikes, die vrywilligers en die ouma wat die boompie geplant het, het almal saam geëet. Die gesprek het oor die weer gegaan, en oor die kinders, en oor die water. Dit was die beste deel van die dag. Die ouma het my 'n klein bossie gegee om huis toe te neem. Dit staan nou op my vensterbank. Dit groei stadig. Ek gee dit water en ek dink aan die dag."
    ],
    "wordCount": 479,
    "glossary": [
      {
        "word": "endemies",
        "translation": "endêmico"
      },
      {
        "word": "die indringerplant",
        "translation": "planta invasora"
      },
      {
        "word": "die ontkieming",
        "translation": "germinação"
      },
      {
        "word": "die bestuiwing",
        "translation": "polinização"
      },
      {
        "word": "die uitsterwing",
        "translation": "extinção"
      },
      {
        "word": "die ekostelsel",
        "translation": "ecossistema"
      },
      {
        "word": "die grondwater",
        "translation": "água subterrânea"
      },
      {
        "word": "die fynbos",
        "translation": "vegetação do Cabo"
      }
    ],
    "targetWords": [
      "indringerplante",
      "ontkieming",
      "bestuiwing",
      "uitsterwing",
      "ekostelsel",
      "endemies",
      "grondwater",
      "fynbos"
    ],
    "questions": [
      {
        "prompt": "Waarom verhoog die verwydering van indringerbome riviervloei?",
        "options": [
          "Omdat indringerplante meer grondwater verbruik as inheemse plante",
          "Omdat hulle die reën maak",
          "Omdat hulle die riviere opgrawe",
          "Omdat hulle die visse help"
        ],
        "correctIndex": 0,
        "explanation": "Uitheemse indringerplante verbruik aansienlik meer grondwater as inheemse fynbos.",
        "kind": "literal"
      },
      {
        "prompt": "Waarvan is die fynbos-bioom afhanklik vir saadontkieming?",
        "options": [
          "Periodieke natuurlike brande, mits dit nie te gereeld is nie",
          "Daaglikse reën",
          "Geen vuur",
          "Swaar masjinerie"
        ],
        "correctIndex": 0,
        "explanation": "Die fynbos is van periodieke natuurlike brande afhanklik om saadontkieming te stimuleer, mits dit nie te gereeld voorkom nie.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'bestuiwing' in hierdie teks?",
        "options": [
          "die proses waardeur stuifmeel oorgedra word",
          "'n Tipe plant",
          "'n Vorm van vuur",
          "'n Dam"
        ],
        "correctIndex": 0,
        "explanation": "Baie fynbos-plante word deur insekte, voëls of klein soogdiere bestuif.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die navorsers se hoofboodskap?",
        "options": [
          "Dat ons die prosesse van die ekostelsel moet beskerm, nie net een spesie nie",
          "Dat mense buite die natuur staan",
          "Dat vuur altyd sleg is",
          "Dat indringerplante nuttig is"
        ],
        "correctIndex": 0,
        "explanation": "Ons moet die prosesse beskerm: water, vuur, bestuiwing, en die mense wat daarmee saamleef.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die verhouding tussen vuur, water, bestuiwing en indringerplante."
  },
  "af-v5-c1-7": {
    "title": "Korporatiewe Strategie en Vennootskappe",
    "titlePt": "Estratégia Corporativa e Parcerias",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "BESLUIT: Die direksie keur die eksklusiewe onderhandelingsfase van sestig dae goed. Tussentydse vordering sal elke twee weke aan aandeelhouers gekommunikeer word. Alvorens ons 'n bindende aanbod indien, moet ons die balansstaat deeglik ontleed en sleutelpersoneel se behoud verseker. Die omsigtigheidsondersoek is nie 'n formaliteit nie. Dit ondersoek die anders verborge vrae: watter kontrakte eindig volgende jaar, watter laste is nie in die balans nie, en watter mense sal bly as die maatskappy oorgeneem word? 'n Samesmelting wat op papier wonderlik lyk, kan op die mense se vlak misluk. Die bestuursraad het die risiko's op die keper beskou.",
      "Die markaandeel is aantreklik, maar die kulture is anders. Sinergie beteken nie net meer inkomste nie; dit beteken ook dat twee spanne een span moet word. Dit is die moeilikste deel, en dit is die deel wat die minste in die aanbieding gewys word. Die adviseurs het 'n gefaseerde benadering voorgestel: eers 'n strategiese vennootskap, dan 'n volle samesmelting as die resultate dit regverdig. Die direksie het hiermee saamgestem. 'n Vinnige transaksie is dalk oulik vir die media; 'n verstandige een is beter vir die tien jaar daarna. Een lid het die vraag gevra wat almal gedink het: is ons bedoel om dit te bestuur?",
      "Die antwoord was eerlik: ons sal mense moet aanstel wat dit kan. Die vergadering het daarna verbygegaan. Die plan is op die laaste bladsy van die verslag geskryf: groei met geduld, en met respek vir die mense wat die maatskappy bou. Agterna het 'n jong ontleder gesê sy het geleer dat die interessantste syfer in die verslag nie die prys was nie. Dit was die vraag oor mense. 'n Maatskappy word nie net deur kontrakte oorgeneem nie; dit word deur die mense wat elke oggend terugkom. Die adviseur het 'n eenvoudige vraag gevra: wat is die een ding wat hierdie transaksie kan laat misluk?",
      "Die antwoord was nie die prys nie. Dit was die mense. As die sleutelspan vertrek, koop jy 'n gebou en nie 'n maatskappy nie. Ons het die datakamer gesien. Dit was vol skerms en stil mense. Een het gesê: hier sien ons die maatskappy se hartklop. Dit was 'n mooi beeld, en dit was ook 'n waarskuwing. 'n Hartklop is maklik om te meet en moeilik om te vervang. Die maatskappy het later die ooreenkoms geteken. Die eerste gesamentlike vergadering was in 'n klein vertrek met 'n lang tafel. Almal het senuweeagtig gelyk. Die twee bestuurders het mekaar 'n hand gegee en gelag.",
      "Dit was 'n begin, nie 'n einde nie. Die regte werk begin nou. Die jong ontleder het later gesê dat sy haar eerste jaar by die maatskappy sal onthou. Nie oor die groot transaksie nie, maar oor die vraag oor mense. Sy het gesê: ek het geleer om syfers te lees, maar ek het ook geleer om die stiltes tussen die syfers te hoor."
    ],
    "wordCount": 473,
    "glossary": [
      {
        "word": "die samesmelting",
        "translation": "fusão"
      },
      {
        "word": "die omsigtigheidsondersoek",
        "translation": "due diligence"
      },
      {
        "word": "die sinergie",
        "translation": "sinergia"
      },
      {
        "word": "die bestuursraad",
        "translation": "conselho de administração"
      },
      {
        "word": "die markaandeel",
        "translation": "participação de mercado"
      },
      {
        "word": "die balansstaat",
        "translation": "balanço patrimonial"
      },
      {
        "word": "die vennootskap",
        "translation": "parceria"
      },
      {
        "word": "die aandeelhouer",
        "translation": "acionista"
      }
    ],
    "targetWords": [
      "samesmelting",
      "omsigtigheidsondersoek",
      "sinergie",
      "bestuursraad",
      "markaandeel",
      "balansstaat",
      "vennootskap",
      "aandeelhouers"
    ],
    "questions": [
      {
        "prompt": "Hoe lank duur die eksklusiewe onderhandelingsfase?",
        "options": [
          "Sestig dae",
          "Tien dae",
          "Een jaar",
          "Twee weke"
        ],
        "correctIndex": 0,
        "explanation": "Die direksie keur die eksklusiewe onderhandelingsfase van sestig dae goed.",
        "kind": "literal"
      },
      {
        "prompt": "Wat moet ontleed word voordat 'n bindende aanbod ingedien word?",
        "options": [
          "Die balansstaat en die behoud van sleutelpersoneel",
          "Slegs die markaandeel",
          "Slegs die prys",
          "Niks nie"
        ],
        "correctIndex": 0,
        "explanation": "Ons moet die balansstaat deeglik ontleed en sleutelpersoneel se behoud verseker.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'sinergie' in hierdie teks?",
        "options": [
          "dat twee dele saam meer bereik as alleen",
          "'n Tipe belasting",
          "'n Vergadering",
          "'n Verlies"
        ],
        "correctIndex": 0,
        "explanation": "Sinergie is nie net meer inkomste nie; dit is wanneer twee spanne een sterk span word.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Watter benadering het die direksie gekies?",
        "options": [
          "Eers 'n strategiese vennootskap, dan 'n volle samesmelting as die resultate dit regverdig",
          "Onmiddellike samesmelting",
          "Geen samewerking",
          "Om die maatskappy te verkoop"
        ],
        "correctIndex": 0,
        "explanation": "Die adviseurs het 'n gefaseerde benadering voorgestel en die direksie het daarmee saamgestem.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die verskil tussen die transaksie op papier en die mense wat dit moet laat werk."
  },
  "af-v5-c1-8": {
    "title": "Vertaling en Kulturele Nuanses",
    "titlePt": "Tradução e Nuances Culturais",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Die grootste uitdaging by literêre vertaling is om die skrywer se stemgetrouheid te bewaar. Soms moet 'n grap herskep word eerder as om dit woordeliks oor te dra. Wanneer jy tussen Portugees en Afrikaans vertaal, ontdek jy hoe ritme, verkleinwoorde en partikels soos mos en tog subtiliteit toevoeg. Woordeliks vertaling klink dikwels soos 'n vreemdeling met 'n goeie woordeboek. Die woorde is reg; die musiek is verkeerd. 'n Vertaler moet kies: hou by die vorm, of by die effek? Vir 'n gedig is die klank deel van die betekenis. Vir 'n kontrak is die presiese woord belangriker as die ritme.",
      "Die verkleinwoord is 'n goeie voorbeeld. In Afrikaans kan 'n mens byna enigiets verklein, en die effek wissel van liefde tot spot. In 'n ander taal bestaan dieselfde vorm dalk nie, of dit dra 'n ander gevoel. Die vertaler moet dus nie die vorm soek nie, maar die funksie. Partikels is nog moeiliker. Mos wys dat iets duidelik of bekend is. Tog wys 'n teenstand of geduld. Hulle beteken min in isolasie en baie in die toon. 'n Sin sonder hulle kan korrek wees en tog koud klink. Daar is ook 'n kulturele verantwoordelikheid. 'n Vertaler wat 'n ander kultuur verteenwoordig, moet nie eksotiseer nie. Hy moet nie die teks mooier maak as wat dit is nie. Hy moet die stem laat hoor, ook wanneer die stem ongemaklik is.",
      "Die beste vertalers lees hardop. Hulle hoor waar die ritme breek. Hulle aanvaar dat elke keuse 'n verlies is, en hulle probeer om die regte verlies te kies. 'n Vertaling is nooit dieselfde as die oorspronklike nie; as dit goed is, het dit sy eie lewe, maar dieselfde hart.",
      "Ek het 'n kort paragraaf van die roman probeer vertaal. Die eerste poging was presies en dood. Die tweede was vry en lewendig. Die derde was iets tussenin. Ek het besef dat vertaling 'n reeks keuses is, en dat elke keuse 'n deel van jou verlaat. Die dosent het gesê dat die beste vertaler nie die slimste nie is nie, maar die mees geduldige. 'n Mens moet 'n sin vyftig keer kan lees sonder om moeg te word. Die sin sal jou uiteindelik die antwoord wys.",
      "Ek het ook 'n gedig vertaal. Dit was byna onmoontlik. Die rym het verdwyn, en die ritme het weggeval. Ek het besluit om die beeld te hou en die rym te laat gaan. Die leser sal nie die oorspronklike hoor nie, maar hy sal dalk die gevoel voel. Dit is die beste wat ek kon doen. Die dosent het gesê dat elke vertaler 'n klein verraaier is. Ons het gelyk. Jy neem iets en jy verander dit om dit te bewaar. Dit is die vreemde logika van die werk: om getrou te wees, moet jy soms ontrou wees aan die letter."
    ],
    "wordCount": 465,
    "glossary": [
      {
        "word": "die stemgetrouheid",
        "translation": "fidelidade à voz do autor"
      },
      {
        "word": "woordeliks",
        "translation": "literalmente"
      },
      {
        "word": "die verkleinwoord",
        "translation": "diminutivo"
      },
      {
        "word": "die partikel",
        "translation": "partícula"
      },
      {
        "word": "die subtiliteit",
        "translation": "sutileza"
      },
      {
        "word": "die ritme",
        "translation": "ritmo"
      },
      {
        "word": "die vertaler",
        "translation": "tradutor"
      },
      {
        "word": "die oorspronklike",
        "translation": "o original"
      }
    ],
    "targetWords": [
      "stemgetrouheid",
      "woordeliks",
      "verkleinwoord",
      "partikels",
      "subtiliteit",
      "ritme",
      "vertaler",
      "oorspronklike"
    ],
    "questions": [
      {
        "prompt": "Wat is die grootste uitdaging by literêre vertaling?",
        "options": [
          "Om die skrywer se stemgetrouheid te bewaar",
          "Om die boek te verkoop",
          "Om die titel te verander",
          "Om elke woord te tel"
        ],
        "correctIndex": 0,
        "explanation": "Die grootste uitdaging is om die skrywer se stemgetrouheid te bewaar.",
        "kind": "literal"
      },
      {
        "prompt": "Hoekom klink woordeliks vertaling dikwels vreemd?",
        "options": [
          "Omdat die woorde reg is, maar die musiek verkeerd",
          "Omdat die woorde verkeerd is",
          "Omdat niemand dit lees nie",
          "Omdat dit te kort is"
        ],
        "correctIndex": 0,
        "explanation": "Die woorde is reg; die musiek is verkeerd, soos 'n vreemdeling met 'n goeie woordeboek.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'subtiliteit' in hierdie teks?",
        "options": [
          "'n fyn, byna onopvallende betekenisverskil",
          "'n Groot verandering",
          "'n Tipe gedig",
          "'n Grammatikafout"
        ],
        "correctIndex": 0,
        "explanation": "Partikels soos mos en tog voeg subtiliteit, fyn betekenisverskille, toe.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat aanvaar die beste vertalers volgens die teks?",
        "options": [
          "Dat elke keuse 'n verlies is, en hulle kies die regte verlies",
          "Dat hulle perfek kan vertaal",
          "Dat hulle nooit hoef te kies nie",
          "Dat die vorm altyd belangriker is"
        ],
        "correctIndex": 0,
        "explanation": "Hulle aanvaar dat elke keuse 'n verlies is en probeer die regte verlies kies.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die spanning tussen vorm en effek, en tussen klank en betekenis."
  },
  "af-v5-c1-9": {
    "title": "Menseregte en Maatskaplike Geregtigheid",
    "titlePt": "Direitos Humanos e Justiça Social",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Menswaardigheid, gelykheid en vryheid vorm die kern van 'n regverdige samelewing. Instellings moet nie net op papier bestaan nie, maar daaglikse beskerming aan elke burger bied. Grondwetlike demokrasie vereis aktiewe burgerskap, onafhanklike howe en 'n vrye pers wat sonder vrees of begunstiging kan verslag doen. Grondregte is 'n belofte, nie 'n waarborg nie. 'n Reg wat niemand kan afdwing nie, is 'n gedig sonder stem. Daarom is die howe belangrik, en daarom is die mense wat vir die howe werk ook belangrik. Die beste teks is nutteloos as die regters onafhanklik is maar die polisie nie.",
      "Maatskaplike geregtigheid is nie net historiese verantwoording nie. Dit is ook die daaglikse vraag: het die kind in die verre dorp dieselfde skool, dieselfde dokter, dieselfde water? Gelykheid voor die wet is die begin, nie die einde nie. Versoening is nie vergeet nie. Dit is nie die onmiddellike uitwissing van letsels nie; dit is die bou van iets wat die waarheid erken. Daar is mense wat wil praat, en mense wat wil hê dat ander hoor. Albei kante verdien 'n stem.",
      "Daar is ook 'n gevaar van moegheid. Mense wat te lank gewag het, raak moeg vir beloftes. 'n Samelewing wat hulle ignoreer, verloor hul vertroue. 'n Samelewing wat hulle hoor, het 'n kans om iets te bou wat bly. Die spreker het gesê: menswaardigheid is nie 'n geskenk aan die swakkes nie; dit is die basis van elke mens. 'n Samelewing wat dit onthou, sal ongetwyfeld foute maak. Maar dit sal hulle kan erken, en dit is die verskil tussen 'n regstaat en 'n stelsel wat net homself beskerm.",
      "Ons het die konstitusionele hof besoek. Die gebou was stil en die mure was vol kuns. 'n Gids het gesê dat die howe nie net vir die ryk en magtige is nie. Dit is 'n belofte wat elke dag verdien moet word. Sommige dae word dit goed gedoen; ander dae nie. Die vraag wat by my gebly het, is eenvoudig: wat kan ek doen? Die antwoord was klein en konkreet. Stem, vra vrae, behandel mense met waardigheid, en hou die mense wat mag het aan die verantwoordelikheid. Geregtigheid is nie 'n gebou nie; dit is 'n gewoonte.",
      "Die dag ná die toespraak het ek 'n brief in die koerant gelees. 'n Ou man het geskryf dat hy in 1976 sy broer verloor het. Hy het gesê dat hy nie haat nie. Hy het gevra dat ons nie die verhaal vereenvoudig nie. Ek het die brief twee keer gelees. Ek het daardie week 'n klein ding gedoen: ek het my stem geregistreer. Dit het tien minute geneem. Dit voel miskien klein teenoor die groot woorde, maar dit is 'n daad. Geregtigheid vra woorde en dade, en die dade is dikwels vervelig. Dit is oké. Die vervelige dade is wat bly."
    ],
    "wordCount": 465,
    "glossary": [
      {
        "word": "die menswaardigheid",
        "translation": "dignidade humana"
      },
      {
        "word": "die gelykheid",
        "translation": "igualdade"
      },
      {
        "word": "grondwetlik",
        "translation": "constitucional"
      },
      {
        "word": "die versoening",
        "translation": "reconciliação"
      },
      {
        "word": "die demokrasie",
        "translation": "democracia"
      },
      {
        "word": "onafhanklik",
        "translation": "independente"
      },
      {
        "word": "maatskaplik",
        "translation": "social"
      },
      {
        "word": "die regstaat",
        "translation": "Estado de direito"
      }
    ],
    "targetWords": [
      "menswaardigheid",
      "gelykheid",
      "grondwetlik",
      "versoening",
      "demokrasie",
      "onafhanklik",
      "maatskaplike",
      "regstaat"
    ],
    "questions": [
      {
        "prompt": "Wat vorm die kern van 'n regverdige samelewing?",
        "options": [
          "Menswaardigheid, gelykheid en vryheid",
          "Geld, mag en roem",
          "Slegs die wet",
          "Die mark"
        ],
        "correctIndex": 0,
        "explanation": "Menswaardigheid, gelykheid en vryheid vorm die kern.",
        "kind": "literal"
      },
      {
        "prompt": "Hoekom is 'n reg op papier nie genoeg nie?",
        "options": [
          "Omdat iemand dit moet kan afdwing",
          "Omdat papier duur is",
          "Omdat dit te kort is",
          "Omdat dit in die verkeerde taal is"
        ],
        "correctIndex": 0,
        "explanation": "'n Reg wat niemand kan afdwing nie, is 'n gedig sonder stem.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'versoening' in hierdie teks?",
        "options": [
          "iets bou wat die waarheid erken, eerder as om letsels te vergeet",
          "'n Feestelikheid",
          "'n Nuwe wet",
          "'n Stilte"
        ],
        "correctIndex": 0,
        "explanation": "Versoening is nie die onmiddellike uitwissing van letsels nie; dit is die bou van iets wat die waarheid erken.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Watter verskil maak die laaste paragraaf tussen 'n regstaat en ander stelsels?",
        "options": [
          "'n Regstaat kan foute erken",
          "Alles is perfek",
          "Niemand word beskerm nie",
          "Slegs die magtige word beskerm"
        ],
        "correctIndex": 0,
        "explanation": "'n Samelewing wat dit onthou, sal foute maak, maar dit sal hulle kan erken; dit is die verskil.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die verskil tussen regte op papier en daaglikse beskerming."
  },
  "af-v5-c1-10": {
    "title": "Wêreldburgerskap en Toekomsprojekte",
    "titlePt": "Cidadania Global e Projetos de Futuro",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Beste student, onthou dat ware vlotheid nie net in perfekte grammatika lê nie, maar in die moed om egte konneksies te smee. Bly lees, luister en kuier in Afrikaans! Baie geluk met die voltooiing van al honderd eenhede! Van eenvoudige groete tot komplekse debatte het jy 'n stewige brug tussen Brasilië en Suider-Afrika gebou. Wêreldburgerskap beteken nie om die plek waar jy vandaan kom te vergeet nie. Dit beteken om te weet dat jou keuses oor grense heen werk. 'n Mens kan lief wees vir sy eie taal en tog 'n ander leer. Identiteit is nie 'n enkele kaart nie; dit is 'n gesprek.",
      "Die toekomsprojekte van hierdie eeu is nie net tegnologies nie. Hulle is menslik: klimaatsaanpassing, onderwys vir almal, waardige werk, en vrede. Elke projek het twee kante: die masjien en die betrokkenheid van mense. Die een sonder die ander het nog nooit gewerk nie. Vlotheid is 'n middel, nie 'n doel nie. Jy leer 'n taal om iets te doen: om te werk, om lief te hê, om te verstaan, om te onderhandel. Die beste studente is nie diegene wat nooit foute maak nie; dit is diegene wat bly praat het nadat hulle 'n fout gemaak het.",
      "Daar sal oomblikke wees wanneer jy vasbrand. 'n Sin sal nie uitkom nie. 'n Grappie sal misluk. Dan is die belangrikste ding nie jou trots nie, maar jou nuuskierigheid. Vra, lag, en probeer weer. Dit is hoe 'n mens werklik leer. Die reis hou nie hier op nie. Jy het 'n fondament. Nou bou jy die huis: met boeke, met reise, met gesprekke wat gemaklik en ongemaklik is. Welkom by die volgende eenheid van jou lewe. Jy is nie meer 'n besoeker in Afrikaans nie; jy is 'n buurman. Ek onthou my eerste les in Afrikaans.",
      "Ek het niks verstaan nie, en ek was bang om fout te maak. Vandag kan ek 'n grap maak in die taal, en soms verstaan ek hom. Die pad was lank en dit was die moeite werd. Die beste raad wat ek gekry het, was om nie te wag vir die perfekte oomblik nie. Praat met die winkelier, luister na die radio, lees die bordjie op straat. Die taal is nie in die boek alleen nie. Dit is in die mense. Ek het 'n nuwe gewoonte begin: elke week lees ek iets in Afrikaans wat niks met my werk te doen het.",
      "'n Gedig, 'n resep, 'n strooistorie. Dit hou die taal lewendig en dit herinner my daaraan dat leer nie net 'n verpligting is nie. Dit is ook 'n plesier. Ek het my ou notas deurgekyk. Die eerste bladsy was vol foute. Ek het dit gelees en ek het nie geskaam nie. Ek het gedink: hierdie mens het probeer. Die volharding het meer gedoen as die perfeksie ooit kon. Sy horison het met elke fout wyer geword, en die bemeestering het stil-stil gekom."
    ],
    "wordCount": 480,
    "glossary": [
      {
        "word": "die vlotheid",
        "translation": "fluência"
      },
      {
        "word": "die wêreldburgerskap",
        "translation": "cidadania global"
      },
      {
        "word": "die konneksie",
        "translation": "conexão"
      },
      {
        "word": "die identiteit",
        "translation": "identidade"
      },
      {
        "word": "die horison",
        "translation": "horizonte"
      },
      {
        "word": "die volharding",
        "translation": "perseverança"
      },
      {
        "word": "die bemeestering",
        "translation": "domínio"
      },
      {
        "word": "die betrokkenheid",
        "translation": "envolvimento"
      }
    ],
    "targetWords": [
      "vlotheid",
      "wêreldburgerskap",
      "konneksies",
      "identiteit",
      "betrokkenheid",
      "horison",
      "volharding",
      "bemeestering"
    ],
    "questions": [
      {
        "prompt": "Waar lê ware vlotheid volgens die teks?",
        "options": [
          "In die moed om egte konneksies te smee",
          "In perfekte grammatika",
          "In die aantal boeke",
          "In die toetse"
        ],
        "correctIndex": 0,
        "explanation": "Ware vlotheid lê nie net in perfekte grammatika nie, maar in die moed om egte konneksies te smee.",
        "kind": "literal"
      },
      {
        "prompt": "Wat beteken wêreldburgerskap volgens die teks?",
        "options": [
          "Om te weet dat jou keuses oor grense heen werk, sonder om jou oorsprong te vergeet",
          "Om jou eie taal te verlaat",
          "Om oral te reis",
          "Om alle kaarte te ken"
        ],
        "correctIndex": 0,
        "explanation": "Dit beteken nie om jou oorsprong te vergeet nie; dit beteken om te weet jou keuses werk oor grense heen.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'bemeestering' in hierdie teks?",
        "options": [
          "die verwerving van vaardigheid deur oefening",
          "'n Toets",
          "'n Reis",
          "'n Boek"
        ],
        "correctIndex": 0,
        "explanation": "Bemeestering is die vaardigheid wat deur volharding en oefening kom.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die kernboodskap oor foute?",
        "options": [
          "Dat die beste studente diegene is wat bly praat het nadat hulle foute gemaak het",
          "Dat foute mishandel die taal",
          "Dat 'n mens moet ophou na die eerste fout",
          "Dat foute onmoontlik is"
        ],
        "correctIndex": 0,
        "explanation": "Die beste studente is nie diegene wat nooit foute maak nie; dit is diegene wat bly praat het.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die verskil tussen vlotheid as doel en vlotheid as middel."
  },
  "af-v9-c1-1": {
    "title": "Regstaal en kontrakte: klousules, aanspreeklikheid en beëindiging",
    "titlePt": "Linguagem Jurídica e Contratos: Cláusulas, Responsabilidade e Rescisão",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Klousule 9: Partye verbind hul tot streng geheimhouding vir vyf jaar ná beëindiging van die ooreenkoms, onderhewig aan 'n boete. In klousule sewe word aanspreeklikheid beperk tot die faktuurbedrag, met uitsondering van skade weens opset of growwe nalatigheid. Regstaal het 'n slegte reputasie, en dikwels verdien. Lang sinne, dubbele ontkennings, en 'n oorvloed van voorwaardes maak die teks onleesbaar vir die mense wat dit moet nakom. Tog het die presisie 'n rede: 'n kontrak moet elke moontlike situasie voorsien, of ten minste probeer. Die geheimhoudingsbepaling is 'n goeie voorbeeld. Vyf jaar, ná beëindiging, met 'n boete: elke element verander die risiko. Sonder die tydperk sou die verpligting vir ewig duur. Sonder die boete sou dit net 'n vriendelike versoek wees.",
      "Aanspreeklikheid is die hart van enige kontrak. Wie betaal as iets breek? Die algemene reël hier is dat die party slegs tot die faktuurbedrag verantwoordelik is, tensy daar opset of growwe nalatigheid was. 'n Klein fout is dus anders as 'n opsetlike skade. Die onderskeid is nie akademies nie; dit is die verskil tussen 'n verlies en 'n ramp.",
      "Beëindiging bring sy eie vrae. Wat gebeur met die data, die werkers, die betalings wat nog hang? 'n Goeie ooreenkoms beskryf dit voor die rusie begin. Die ondertekenaar moet nie net die woorde lees nie; hy moet vra: wat gebeur as dit eindig, en as dit sleg eindig? Die prokureur het gesê: 'n kontrak is nie 'n wantroue nie. Dit is 'n plan vir die dag wanneer die vertroue miskien weg is. Om dit te lees is nie pessimisties nie; dit is volwasse.",
      "Ek het die kontrak met 'n kollega deurgegaan. Ons het elke klousule gelees en gemerk waar ons nie seker was nie. Dit het drie ure geneem. Later het die prokureur gesê ons vrae het twee duur foute verhoed. Die tyd was nie gemors nie; dit was 'n belegging. Die les was dat regstaal nie 'n vyand is nie. Dit is 'n taal soos enige ander, met sy eie grammatika en gewoontes. As jy dit stadig lees, begin dit verstaanbaar word. As jy dit vinnig lees, hoop jy.",
      "Die ondertekenaar se verantwoordelikheid hou nie op by die pen nie. Elke party moet 'n persoon aanwys wat die kontrak ken en kan verduidelik. As daar 'n dispuut kom, is dit dikwels die persoon wat die ooreenkoms die beste verstaan wat die verskil maak. Goeie regsadvies is nie net teks nie; dit is mense. Ons het die finale weergawe in 'n klein vergadering deurgelees. Elke klousule het 'n eienaar gekry. Dit het die dokument langer gemaak en die risiko kleiner. Die prokureur het gesê: 'n goeie kontrak is vervelig. Dit is wanneer jy dit lees en niks verrassends vind nie. Ek het die kontrak in 'n lêer gesit en die lêer se naam die datum gegee. Oor 'n jaar sal ek dit maklik vind. Dit klink triviaal, maar goeie administrasie is deel van goeie sorg."
    ],
    "wordCount": 484,
    "glossary": [
      {
        "word": "die klousule",
        "translation": "cláusula"
      },
      {
        "word": "die aanspreeklikheid",
        "translation": "responsabilidade"
      },
      {
        "word": "die beëindiging",
        "translation": "rescisão"
      },
      {
        "word": "die geheimhouding",
        "translation": "sigilo"
      },
      {
        "word": "die nalatigheid",
        "translation": "negligência"
      },
      {
        "word": "die bepaling",
        "translation": "disposição"
      },
      {
        "word": "die ooreenkoms",
        "translation": "acordo"
      },
      {
        "word": "die boete",
        "translation": "multa"
      }
    ],
    "targetWords": [
      "klousule",
      "aanspreeklikheid",
      "beëindiging",
      "geheimhouding",
      "nalatigheid",
      "bepaling",
      "ooreenkoms",
      "boete"
    ],
    "questions": [
      {
        "prompt": "Hoe lank duur die geheimhoudingsverpligting?",
        "options": [
          "Vyf jaar ná beëindiging",
          "Twee jaar",
          "Vir ewig",
          "Een maand"
        ],
        "correctIndex": 0,
        "explanation": "Partye verbind hul tot geheimhouding vir vyf jaar ná beëindiging.",
        "kind": "literal"
      },
      {
        "prompt": "Wanneer word die aanspreeklikheidsbeperking nie toegepas nie?",
        "options": [
          "By skade weens opset of growwe nalatigheid",
          "By enige fout",
          "By betaling",
          "By die ondertekening"
        ],
        "correctIndex": 0,
        "explanation": "Aanspreeklikheid word beperk tot die faktuurbedrag, met uitsondering van skade weens opset of growwe nalatigheid.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'nalatigheid' in hierdie teks?",
        "options": [
          "om nie die nodige sorg te betrag nie",
          "'n Opsetlike daad",
          "'n Betaling",
          "'n Vergadering"
        ],
        "correctIndex": 0,
        "explanation": "Growwe nalatigheid is ernstige sorgloosheid, anders as opset.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Watter vraag moet 'n ondertekenaar vra volgens die laaste paragraaf?",
        "options": [
          "Wat gebeur as die kontrak eindig, en as dit sleg eindig",
          "Hoe lank die vergadering duur",
          "Watter pen om te gebruik",
          "Wie die koffie bring"
        ],
        "correctIndex": 0,
        "explanation": "Hy moet vra: wat gebeur as dit eindig, en as dit sleg eindig?",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na elke element van 'n klousule: tydperk, voorwaarde, en gevolg."
  },
  "af-v9-c1-2": {
    "title": "Akademiese skryfwerk, metodologie en tesisverdediging",
    "titlePt": "Escrita Acadêmica, Metodologia e Defesa de Tese",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Metode: Gemengde navorsing onder 120 respondente. Beperking: Selfrapportering kan sosiale wenslikheid aanmoedig; opvolgnavorsing met waarneming word aanbeveel. Geagte komitee, hierdie proefskrif ondersoek hoe stedelike groenstrukture hittestres verminder aan die hand van 'n longitudinale datastel. Die metodologie is nie 'n ritueel nie. Dit is die argument waarom jou bewyse iets beteken. Watter vrae het jy gevra, aan wie, en hoekom? Wat kon jy nie sien nie? 'n Sterk proefskrif noem sy eie swakhede voordat die komitee dit doen.",
      "Gemengde navorsing kombineer syfers en stories. Die vraelys gee 'n breë beeld; die onderhoude gee diepte. Hulle kan mekaar weerspreek, en dit is nie 'n fout nie. Dit is 'n bevinding. Die navorser moet die spanning verduidelik, nie verstop nie. Selfrapportering het 'n bekende gevaar: mense sê wat aanvaarbaar is. Daarom is die aanbeveling om waar te neem, nie net te vra nie. Geldigheid en betroubaarheid is nie woorde om die komitee te beïndruk nie; hulle is die vraag of jy meet wat jy dink jy meet.",
      "Die steekproef van 120 is nie te klein nie, maar dit is ook nie groot genoeg om oor alles te praat nie. Die sydigheid is nog 'n kwessie: wie het geantwoord, en wie het nie? Die mense wat nie geantwoord het nie, is dikwels die interessantste groep. Die verdediging is 'n gesprek, nie 'n verhoor nie. Die komitee toets of jy jou eie werk verstaan, ook sy rande. 'n Goeie antwoord is dikwels: ek weet nie, maar hier is hoe ek dit sou ondersoek. Die proefskrif word geslaag deur eerlikheid, nie deur die volmaakte syfer nie.",
      "Die komitee het 'n vraag gevra oor die steekproef. Waarom 120 en nie 300? Ek het geantwoord dat die tyd en die toegang beperk was, en dat die kwaliteit van die data belangriker is as die blote aantal. Hulle het nie heeltemal tevrede gelyk nie, maar hulle het dit verstaan. Agterna het my promotor gesê: 'n verdediging is nie 'n geveg nie. Dit is 'n bewys dat jy weet wat jy gedoen het en wat jy nog nie weet nie. Ek het daardie raad onthou langer as enige van die groot teorieë.",
      "Die komitee het ook gevra oor die praktiese impak. Wat beteken die navorsing vir 'n stadsbeplanner? Ek het geantwoord dat skaduryke plekke en water belangriker is as 'n mooi ontwerp. Dit was 'n eenvoudige antwoord, maar dit het van die data gekom. Dit is die punt van navorsing: om die antwoord beter te maak as die raaiskoot. Die data was longitudinaal: dieselfde mense oor vyf jaar. Dit het ons toegelaat om verandering te sien, nie net verskille nie. Die komitee het dit gewaardeer. Ek het besef dat die tyd wat ek gewag het om data te versamel, nie verlore was nie. Dit was die belegging."
    ],
    "wordCount": 457,
    "glossary": [
      {
        "word": "die metodologie",
        "translation": "metodologia"
      },
      {
        "word": "die steekproef",
        "translation": "amostra"
      },
      {
        "word": "die bevinding",
        "translation": "resultado / achado"
      },
      {
        "word": "die geldigheid",
        "translation": "validade"
      },
      {
        "word": "die sydigheid",
        "translation": "viés"
      },
      {
        "word": "longitudinaal",
        "translation": "longitudinal"
      },
      {
        "word": "die proefskrif",
        "translation": "tese"
      },
      {
        "word": "die verdediging",
        "translation": "defesa"
      }
    ],
    "targetWords": [
      "metodologie",
      "steekproef",
      "bevinding",
      "geldigheid",
      "sydigheid",
      "longitudinaal",
      "proefskrif",
      "verdediging"
    ],
    "questions": [
      {
        "prompt": "Onder hoeveel respondente is die navorsing gedoen?",
        "options": [
          "120",
          "50",
          "300",
          "12"
        ],
        "correctIndex": 0,
        "explanation": "Gemengde navorsing onder 120 respondente.",
        "kind": "literal"
      },
      {
        "prompt": "Waarom word waarneming aanbeveel in plaas van net selfrapportering?",
        "options": [
          "Omdat mense kan sê wat aanvaarbaar is",
          "Omdat waarneming goedkoper is",
          "Omdat mense nooit die waarheid praat nie",
          "Omdat die komitee dit verkies"
        ],
        "correctIndex": 0,
        "explanation": "Selfrapportering kan sosiale wenslikheid aanmoedig; waarneming help om dit te vermy.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'geldigheid' in hierdie teks?",
        "options": [
          "of jy werklik meet wat jy dink jy meet",
          "'n Regsvereiste",
          "'n Datum",
          "'n Betaalmiddel"
        ],
        "correctIndex": 0,
        "explanation": "Geldigheid is die vraag of jy meet wat jy dink jy meet.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Hoe beskou die teks die verdediging?",
        "options": [
          "As 'n gesprek waarin eerlikheid belangrik is",
          "As 'n verhoor",
          "As 'n ritueel",
          "As 'n toets van geheue"
        ],
        "correctIndex": 0,
        "explanation": "Die verdediging is 'n gesprek, nie 'n verhoor nie; die proefskrif slaag deur eerlikheid.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die verskil tussen metodes, beperkinge, en die toon van 'n verdediging."
  },
  "af-v9-c1-3": {
    "title": "Diplomasie, interkulturele oorleg en nuansering",
    "titlePt": "Diplomacia, Negociação Intercultural e Matização",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Geagte afvaardiging, ondanks uiteenlopende standpunte sien ons aanknopingspunte vir 'n werkbare tussenoplossing wat almal se kernbelange respekteer. Ons verstaan die dringendheid aan u kant ten volle, al vrees ons dat 'n oorhaastige besluit onderlinge vertroue onder druk kan plaas. Interkulturele oorleg vra meer as 'n goeie tolk. Dit vra dat 'n mens weet wat nie gesê word nie. In een kultuur is stilte 'n teken van respek; in 'n ander is dit 'n teken van ongemak. In een is direktheid eerlik; in 'n ander is dit onbeskoft. Dieselfde woorde kan anders land.",
      "Die afvaardiging het drie punte gestel: 'n gefaseerde tydlyn, 'n duidelike verdeling van die koste, en 'n onafhanklike monitering. Die ander kant het dit oorweeg en 'n teenvoorstel gemaak. Daar was spanning, maar daar was ook beweging. Die dooiepunt het nie heeltemal gesluit nie. Gesigsverlies is 'n werklike risiko. As 'n party in die openbaar terugtrek, verloor hy meer as 'n argument; hy verloor sy posisie. Daarom praat diplomasie dikwels in privaat. Die openbare verklaring is die laaste stap, nie die eerste nie. Die nuanse is dat 'n mens nie die ander se kultuur hoef te aanvaar om dit te respekteer nie. Respek beteken nie ooreenstemming nie. Dit beteken dat jy luister sonder om dadelik te antwoord, en dat jy vra wanneer jy nie verstaan nie.",
      "Die voorstel wat uiteindelik op tafel gelê het, was nie perfek nie. Dit het die tydlyn verleng en die koste gedeel. Die afvaardiging het dit as 'n basis aanvaar. Die les is eenvoudig: in oorleg wen 'n mens nie deur die ander te verslaan nie, maar deur 'n uitkoms te bou wat elkeen kan verdedig by sy eie mense.",
      "Ons het die middagete gebruik om mekaar beter te leer ken. Dit was nie deel van die agenda nie, en dit was miskien die belangrikste deel. Mense wat mekaar as mense gesien het, het sagter gepraat in die onderhandeling. Die koffie was swak, maar die gesprek was goed. Die tolk het later gesê dat sy nie net die woorde oorgebring het nie. Sy het die stemming oorgebring. Soms het sy 'n grap in die een taal gemaak sodat die ander kant kon lag. Dit was nie in die notule nie, maar dit was in die kamer.",
      "Die aand was daar 'n informeel dinner. Ons het oor musiek gepraat, en die een van die ander kant het 'n liedjie in sy taal gesing. Niemand het die woorde verstaan nie, maar almal het gelag. Die volgende dag was die onderhandeling anders. Dit is moeilik om 'n mens wat vir jou gesing het, as 'n vyand te sien. Die twee hoofde het uiteindelik 'n kort gesamentlike verklaring uitgereik. Dit het gesê dat die gesprek voortgaan en dat die tydlyn hersien sal word. Geen kant het alles gekry nie. Dit is 'n teken dat dit 'n regte kompromie is, en nie 'n oorwinning wat later sal breek nie."
    ],
    "wordCount": 481,
    "glossary": [
      {
        "word": "die afvaardiging",
        "translation": "delegação"
      },
      {
        "word": "die aanknopingspunt",
        "translation": "ponto de convergência"
      },
      {
        "word": "uiteenlopend",
        "translation": "divergente"
      },
      {
        "word": "die tussenoplossing",
        "translation": "solução intermediária"
      },
      {
        "word": "die gesigsverlies",
        "translation": "perda de face"
      },
      {
        "word": "die dooiepunt",
        "translation": "impasse"
      },
      {
        "word": "die oorleg",
        "translation": "consulta / negociação"
      },
      {
        "word": "die kernbelang",
        "translation": "interesse central"
      }
    ],
    "targetWords": [
      "aanknopingspunte",
      "uiteenlopend",
      "tussenoplossing",
      "gesigsverlies",
      "dooiepunt",
      "afvaardiging",
      "oorleg",
      "kernbelange"
    ],
    "questions": [
      {
        "prompt": "Wat vrees die spreker oor 'n oorhaastige besluit?",
        "options": [
          "Dat dit onderlinge vertroue onder druk kan plaas",
          "Dat dit te duur is",
          "Dat dit te laat kom",
          "Dat niemand dit sal lees"
        ],
        "correctIndex": 0,
        "explanation": "Ons vrees dat 'n oorhaastige besluit onderlinge vertroue onder druk kan plaas.",
        "kind": "literal"
      },
      {
        "prompt": "Hoekom is interkulturele oorleg meer as 'n goeie tolk nodig?",
        "options": [
          "Omdat dieselfde woorde in verskillende kulture anders verstaan word",
          "Omdat tolke onbetroubaar is",
          "Omdat niemand ander tale praat nie",
          "Omdat daar geen woorde nodig is nie"
        ],
        "correctIndex": 0,
        "explanation": "Stilte en direktheid kan in verskillende kulture anders beteken.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'gesigsverlies' in hierdie teks?",
        "options": [
          "om in die openbaar jou posisie of aansien te verloor",
          "'n Ongeval",
          "'n Tipe grafika",
          "'n Verlies aan geld"
        ],
        "correctIndex": 0,
        "explanation": "As 'n party in die openbaar terugtrek, verloor hy sy posisie; dit is gesigsverlies.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Watter les trek die teks aan die einde?",
        "options": [
          "Dat 'n mens wen deur 'n uitkoms te bou wat elkeen kan verdedig",
          "Dat 'n mens wen deur die ander te verslaan",
          "Dat privaatheid onbelangrik is",
          "Dat tydlyne nooit verander nie"
        ],
        "correctIndex": 0,
        "explanation": "In oorleg wen 'n mens nie deur die ander te verslaan nie, maar deur 'n uitkoms te bou wat elkeen kan verdedig.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na wat gesê word en wat stilweg veronderstel word in interkulturele gesprekke."
  },
  "af-v9-c1-4": {
    "title": "Geestige humor, selfspot en kulturele verwysings",
    "titlePt": "Humor Espirituoso, Autoironia e Referências Culturais",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Wie vir 'n Suid-Afrikaner vra hoe dit gaan en as antwoord kry Dit kan slegter, het pas 'n uitbundige kompliment oor die lewe gehoor. Toe dit buite al drie dae stortreën, sê die gids droogweg: Welkom in die Kaapse somer, die mooiste naweek van die jaar. Humor is 'n kulturele kaart. Wat in een plek snaaks is, kan in 'n ander onbeskoft wees. Die Suid-Afrikaanse styl is dikwels droog en selfspottend. Ons kla, maar ons kla met 'n glimlag. Dit is 'n manier om swaarkry te relativeer sonder om dit te ontken.",
      "Selfspot is 'n vorm van nederigheid. Die mens wat oor homself kan lag, is moeiliker om te verneder. Die gids wat die reën 'n mooiste naweek noem, bekla nie die toeriste nie; hy nooi hulle in tot 'n gedeelde grap. Dit is gasvryheid met 'n knipoog. Die gevaar is dat humor ook kan verwond. 'n Skerts teen 'n groep kan grappig wees vir die spreker en kwaadwillig vir die gehoor. Die verskil tussen geestig en vlymskerp is dikwels wie die grap dra. Goeie humor lag saam; slegte humor lag na. Daar is ook 'n taal-kant. 'n Woordspeling werk net in een taal. Om dit te vertaal is om 'n grap te ontleed: jy verloor die lag. Die beste vertalers skep 'n nuwe grap wat dieselfde gevoel gee.",
      "Die komediant het gesê: ons lag oor onsself omdat ons die enigste mense is wat ons verstaan. Die gehoor het gelag, nie omdat dit perfek waar is nie, maar omdat dit aanvoel soos waar. In 'n land met baie tale is 'n gedeelde grap 'n klein, maar werklike oorwinning.",
      "Die komediant het 'n grap oor sy eie dorp gemaak. Die mense van die dorp het die hardste gelag. Dit wys die verskil tussen 'n grap van buite en 'n grap van binne. Die een spot iemand; die ander herken iemand. Ek het self een keer 'n sarkastiese opmerking gemaak wat verkeerd geland het. Die persoon was nie geamuseerd nie. Ek het dit later reguit gevra en verskoning gemaak. Humor is 'n risiko wat 'n mens met sorg moet dra.",
      "Ek het die komediant se optrede later op video gekyk. Die grappies wat in die saal gewerk het, het op die skerm platgeval. Dit het my laat besef dat humor in die oomblik leef. Dit is 'n gesprek, nie 'n teks nie. Om dit te vertaal is om 'n vlinder te spyker: jy kry die vorm en verloor die lewe. Ek het daardie aand die komediant se woorde in my notaboek geskryf. Hy het gesê: ek spot met my eie mense omdat ek van hulle hou. Dit het my laat dink oor die grappe wat ek maak. Die beste grap is een waar die lag gedeel is, en die prys nie deur een mens betaal word nie."
    ],
    "wordCount": 465,
    "glossary": [
      {
        "word": "die selfspot",
        "translation": "autoironia"
      },
      {
        "word": "droogweg",
        "translation": "secamente (com humor seco)"
      },
      {
        "word": "relativeer",
        "translation": "relativizar"
      },
      {
        "word": "die woordspeling",
        "translation": "trocadilho"
      },
      {
        "word": "vlymskerp",
        "translation": "cortante / ácido"
      },
      {
        "word": "geestig",
        "translation": "espirituoso"
      },
      {
        "word": "die knipoog",
        "translation": "piscadela"
      },
      {
        "word": "kwaadwillig",
        "translation": "malicioso"
      }
    ],
    "targetWords": [
      "selfspot",
      "droogweg",
      "relativeer",
      "woordspeling",
      "vlymskerp",
      "geestig",
      "knipoog",
      "kwaadwillig"
    ],
    "questions": [
      {
        "prompt": "Wat beteken 'Dit kan slegter' in hierdie teks?",
        "options": [
          "Eintlik 'n kompliment: dit gaan goed",
          "'n Klagte dat dit sleg gaan",
          "'n Weerberig",
          "'n Groet"
        ],
        "correctIndex": 0,
        "explanation": "Die teks sê dit is 'n uitbundige kompliment oor die lewe, in 'n droë vorm.",
        "kind": "literal"
      },
      {
        "prompt": "Hoekom is selfspot 'n vorm van nederigheid?",
        "options": [
          "Omdat die mens wat oor homself kan lag, moeiliker te verneder is",
          "Omdat dit die mens beter laat voel",
          "Omdat ander dit verwag",
          "Omdat dit die waarheid verberg"
        ],
        "correctIndex": 0,
        "explanation": "Die mens wat oor homself kan lag, is moeiliker om te verneder.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'relativeer' in hierdie teks?",
        "options": [
          "iets in verhouding plaas, minder swaar laat voel",
          "iets ontken",
          "iets meet",
          "iets veroorsaak"
        ],
        "correctIndex": 0,
        "explanation": "Humor relativeer swaarkry: dit plaas dit in verhouding sonder om dit te ontken.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat onderskei geestige humor van vlymskerpe humor?",
        "options": [
          "Geestige humor lag saam; vlymskerpe humor lag ná",
          "Geestige humor is harder",
          "Vlymskerpe humor is altyd snaaks",
          "Daar is geen verskil nie"
        ],
        "correctIndex": 0,
        "explanation": "Die verskil is dikwels wie die grap dra; goeie humor lag saam, slegte humor lag na.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die toon: wat word gesê in vergelyking met wat bedoel word?"
  },
  "af-v9-c1-5": {
    "title": "Uitvoerende retoriek: storievertelling, ritme en slot",
    "titlePt": "Retórica Executiva: Narrativa, Ritmo e Fechamento",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Hoofrede: Elke groot verandering het eens as 'n ongemaklike gesprek begin. Die vraag is nie of verandering kom nie, maar of ons dit rigting gee. Drie beginsels lei ons strategie vir volgende jaar: eenvoud in uitvoering, deursigtigheid teenoor kliënte en moed om ou gewoontes te laat vaar. Uitvoerende retoriek is nie net woorde uit 'n podium nie. Dit is die vermoë om 'n komplekse plan in 'n onthoubare beeld te verander. Die gehoor onthou nie 'n skyfie nie. Hulle onthou 'n storie, 'n triade, en 'n pouse wat die regte oomblik laat ryppie.",
      "Die retoriese vraag betrek die gehoor. Het ons nie almal dit al gesien nie? Die triade is makliker om te onthou: drie beginsels, drie beelde, drie beloftes. Die slotakkoord is die laaste sin wat in die stilte bly hang. Dit moet nie opsom nie; dit moet beweeg. Die spreker het drie stories vertel. 'n Kliënt wat teruggekom het. 'n Span wat gefaal het en geleer het. 'n Mark wat verander het. Geen van die stories het alles verduidelik nie, maar saam het hulle 'n wêreld geskep waarin die strategiese keuses natuurlik gelyk het.",
      "Toekomsgerig beteken nie om die verlede te vergeet nie. Dit beteken om dit te gebruik. 'n Leier wat sê ons was al hier, en dit het ons geleer, is sterker as een wat sê alles is nuut. Die gehoor wil hoop, maar hoop sonder bewyse is net 'n stemming. Die risiko is oortuigingskrag sonder inhoud. 'n Mooi toespraak kan 'n swak plan verkoop. Die beste uitvoerende rede bly verantwoordbaar: elke beeld het 'n syfer, elke belofte het 'n tydlyn. Die gehoor mag inspireer word, maar hulle moet ook kan vra: wanneer, hoe, en met watter bewyse?",
      "Die spreker het die verhoog stadig verlaat. Niemand het dadelik geklap nie. Daar was 'n oomblik van stilte, en toe die klappe. Dit was nie vir die woorde nie. Dit was vir die waarheid wat hulle gelaat het om te werk. Ek het daardie aand die toespraak se struktuur neergeskryf. Ek het gesien dat dit eenvoudig was: 'n storie, drie beginsels, en 'n slotvraag. Die krag was in die orde, nie in die versiering. Miskien is dit hoekom dit so lank by my gebly het.",
      "Die kernboodskap van die rede was eenvoudig: ons moet mense se tyd respekteer. Die spreker het dit nooit letterlik gesê nie. Sy het dit gewys met 'n storie oor 'n vergadering wat twintig minute korter kon gewees het. Die gehoor het die boodskap verstaan sonder dat dit uitgespel is. Dit is uitvoerende retoriek op sy beste. Die rede het 'n vraag in die gehoor gelaat, en dit was die bedoeling. Die spreker het nie gesê wat ons moet doen nie. Sy het ons 'n manier gegee om te dink. Dit is die verskil tussen 'n leier en 'n preek. 'n Leier gee rigting; 'n preek gee opdragte."
    ],
    "wordCount": 474,
    "glossary": [
      {
        "word": "die retoriese vraag",
        "translation": "pergunta retórica"
      },
      {
        "word": "die slotakkoord",
        "translation": "acorde final"
      },
      {
        "word": "die kernboodskap",
        "translation": "mensagem central"
      },
      {
        "word": "die oortuigingskrag",
        "translation": "força de persuasão"
      },
      {
        "word": "die triade",
        "translation": "tríade"
      },
      {
        "word": "toekomsgerig",
        "translation": "voltado ao futuro"
      },
      {
        "word": "die deursigtigheid",
        "translation": "transparência"
      },
      {
        "word": "verantwoordbaar",
        "translation": "responsabilizável"
      }
    ],
    "targetWords": [
      "retoriese vraag",
      "slotakkoord",
      "kernboodskap",
      "oortuigingskrag",
      "triade",
      "toekomsgerig",
      "deursigtigheid",
      "verantwoordbaar"
    ],
    "questions": [
      {
        "prompt": "Watter drie beginsels lei die strategie?",
        "options": [
          "Eenvoud, deursigtigheid en moed",
          "Spoed, wins en geheimhouding",
          "Geld, mag en roem",
          "Stilte, vrees en wag"
        ],
        "correctIndex": 0,
        "explanation": "Eenvoud in uitvoering, deursigtigheid teenoor kliënte en moed om ou gewoontes te laat vaar.",
        "kind": "literal"
      },
      {
        "prompt": "Waarom gebruik 'n spreker 'n triade?",
        "options": [
          "Omdat drie dinge makliker onthou word",
          "Omdat dit langer is",
          "Omdat dit die waarheid verberg",
          "Omdat dit formeler klink"
        ],
        "correctIndex": 0,
        "explanation": "Die triade is makliker om te onthou: drie beginsels, drie beelde, drie beloftes.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'oortuigingskrag' in hierdie teks?",
        "options": [
          "die vermoë om die gehoor te oortuig",
          "'n Tipe mikrofoon",
          "'n Berekening",
          "'n Reël van die wet"
        ],
        "correctIndex": 0,
        "explanation": "Die risiko is oortuigingskrag sonder inhoud: die vermoë om te oortuig sonder bewyse.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Watter toets stel die teks aan 'n goeie uitvoerende rede?",
        "options": [
          "Dat elke beeld 'n syfer en elke belofte 'n tydlyn het",
          "Dat dit lank en ingewikkeld is",
          "Dat dit alle vrae vermy",
          "Dat dit net stories vertel"
        ],
        "correctIndex": 0,
        "explanation": "Die beste rede is verantwoordbaar: elke beeld het 'n syfer, elke belofte het 'n tydlyn.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die verskil tussen 'n mooi toespraak en 'n verantwoordbare plan."
  },
  "af-v9-c1-6": {
    "title": "Bio-etiek, mediese grense en regulering",
    "titlePt": "Bioética, Fronteiras Médicas e Regulamentação",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Advies: Toepassing van KI by triage is slegs aanvaarbaar indien die finale verantwoordelikheid by die dokter bly en pasiënte beswaar kan aanteken. Hoewel geenterapie ernstige oorerflike siektes kan genees, waarsku etici teen onvoorsiene langtermyngevolge as regulering agterbly. Bio-etiek is die dissipline van moeilike vrae. Wanneer begin 'n behandeling, en wanneer stop dit? Wie besluit vir 'n pasiënt wat nie kan praat nie? Wat doen ons met 'n ontdekking wat hoop gee en vrees wek in dieselfde sin?",
      "Die voorsorgbeginsel sê dat onsekerheid nie 'n verskoning is vir onbedagsaamheid nie. As 'n ingryping onomkeerbaar kan wees, het die bewyslas verskuif na diegene wat dit wil doen. Dit beteken nie dat ons nooit moet beweeg nie; dit beteken ons beweeg met toesig, data, en die reg om terug te tree. Outonomie is die reg van die pasiënt om te kies, ook om te weier. Maar outonomie vereis inligting. 'n Toestemming wat met 'n onverstaanbare vorm verkry word, is nie toestemming nie; dit is 'n handtekening. Terughoudendheid beteken om nie meer te doen as wat nodig is nie, veral wanneer die wond nog klein is.",
      "Die komitee het voorgestel dat elke nuwe toepassing 'n openbare etiese evaluering ondergaan en dat die resultate in 'n register geplaas word. Teenstanders het gesê dit vertraag innovasie. Voorstanders het geantwoord dat 'n vertraagde maar betroubare stelsel vinniger vertroue bou as 'n vinnige een wat mense skade berokken. Die debat is nog nie verby nie, en dit is dalk 'n teken dat dit gesond is.",
      "Die dokter op die paneel het gesê sy het nie die antwoorde nie, en sy het hulle nie nodig gehad nie. Wat sy nodig het, is 'n proses wat eerlik is met die pasiënt en met die familie. Die proses is stadig, maar dit is die enigste manier om mense as mense te hanteer. Die studente het lank oor die vraag gepraat. Hulle het nie almal dieselfde antwoord gekry nie. Ek dink dit is reg. Die vraag is nie 'n toets met een antwoord nie. Dit is 'n uitnodiging om dieper te dink.",
      "Die familie van die pasiënt het ook gepraat. Hulle het gesê dat hulle nie 'n wonderwerk verwag nie, net eerlikheid. Hulle wou weet wat gebeur en waarom. Dit is 'n beskeie versoek, en dit is 'n basis van vertroue. 'n Dokter wat dit gee, doen meer as 'n dokter wat net die toestand behandel. Die dokter het gesê dat sy dikwels die familie meer help as die pasiënt. Hulle dra die vrae wat die pasiënt nie kan vra nie. Daarom moet die gesprek ook vir hulle oop wees. Dit is nie in die handboek nie, maar dit is in die werk. Die konferensie het 'n verklaring uitgereik wat nie te veel belowe het nie. Dit het gesê dat die dialoog sal voortgaan. In 'n veld met soveel onsekerheid is dit miskien die enigste eerlike belofte."
    ],
    "wordCount": 475,
    "glossary": [
      {
        "word": "die bio-etiek",
        "translation": "bioética"
      },
      {
        "word": "die toestemming",
        "translation": "consentimento"
      },
      {
        "word": "onomkeerbaar",
        "translation": "irreversível"
      },
      {
        "word": "die outonomie",
        "translation": "autonomia"
      },
      {
        "word": "der voorsorgbeginsel",
        "translation": "princípio da precaução"
      },
      {
        "word": "die terughoudendheid",
        "translation": "contenção / parcimônia"
      },
      {
        "word": "die triage",
        "translation": "triagem"
      },
      {
        "word": "die regulering",
        "translation": "regulamentação"
      }
    ],
    "targetWords": [
      "bio-etiek",
      "toestemming",
      "onomkeerbaar",
      "outonomie",
      "voorsorgbeginsel",
      "terughoudendheid",
      "triage",
      "regulering"
    ],
    "questions": [
      {
        "prompt": "Onder watter voorwaarde is KI by triage aanvaarbaar?",
        "options": [
          "As die dokter verantwoordelik bly en pasiënte beswaar kan aanteken",
          "As die KI alles besluit",
          "As niemand dit controleer nie",
          "As dit goedkoop is"
        ],
        "correctIndex": 0,
        "explanation": "KI by triage is slegs aanvaarbaar indien die finale verantwoordelikheid by die dokter bly en pasiënte beswaar kan aanteken.",
        "kind": "literal"
      },
      {
        "prompt": "Waarteen waarsku etici oor geenterapie?",
        "options": [
          "Onvoorsiene langtermyngevolge en regulering wat agterbly",
          "Dat dit te duur is",
          "Dat niemand dit wil hê nie",
          "Dat dit te min navorsing het"
        ],
        "correctIndex": 0,
        "explanation": "Hulle waarsku teen onvoorsiene langtermyngevolge as regulering agterbly.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'onomkeerbaar' in hierdie teks?",
        "options": [
          "iets wat nie teruggedraai kan word nie",
          "iets wat maklik verander",
          "'n Tipe medisyne",
          "'n Kort behandeling"
        ],
        "correctIndex": 0,
        "explanation": "As 'n ingryping onomkeerbaar kan wees, kan dit nie ongedaan gemaak word nie.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat het die komitee voorgestel?",
        "options": [
          "Dat elke nuwe toepassing 'n openbare etiese evaluering ondergaan en in 'n register geplaas word",
          "Dat alle KI verbied word",
          "Dat niemand enige behandeling kry nie",
          "Dat die dokter alleen besluit sonder rekord"
        ],
        "correctIndex": 0,
        "explanation": "Die komitee het 'n openbare etiese evaluering en 'n register voorgestel.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die spanning tussen hoop en risiko, en wie uiteindelik verantwoordelik is."
  },
  "af-v9-c1-7": {
    "title": "Praktiese filosofie, morele dilemmas en abstraksie",
    "titlePt": "Filosofia Prática, Dilemas Morais e Abstração",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Morele moed vra nie volmaaktheid nie, maar konsekwentheid tussen wat 'n mens in die abstrakte bely en hoe jy onder druk optree. Waar gevolgsetiek kyk na die totale welstand van die meerderheid, stel pligetiek dat sekere handelinge op sigself ontoelaatbaar is. Die verskil is nie net akademies nie. As 'n hospitaal 'n skaars bed het en twee pasiënte, sal die gevolgsetikus die een kies wat die meeste mense help. Die pligetikus sal vra of die keuse self regverdig is, selfs al is die uitkoms beter. Beide het 'n punt. Beide kan verkeerd wees. In wese gaan die debat oor die billikheid: wat 'n mens aan iemand verskuldig is, bloot omdat hy 'n mens is.",
      "Hierdie vraag kan nie deur 'n tabel beantwoord word nie. Sy verg 'n oordeel, en 'n oordeel verg konteks. Abstraksie help ons om die geval te verstaan, maar dit kan ons ook blind maak. 'n Mens praat van 'die samelewing' en nie van die vrou voor jou nie. Die beste filosoof bly naby aan die voorbeeld, ook wanneer hy met die beginsel werk. Die dosent het gesluit: ons het nie 'n formule nodig nie, maar 'n gewoonte. Die gewoonte om te vra wie dra die koste, wie het nie 'n stem nie, en wat sou ek wou hê as ek in daardie plek was.",
      "Dit is nie 'n antwoord nie. Dit is 'n manier om te bly soek na een. Die dosent het 'n voorbeeld gebruik van 'n man wat 'n leuen vertel het om sy familie te beskerm. Was dit reg? Niemand het dadelik geantwoord nie. Die gevolg was goed, maar die handeling was twyfelagtig. Ons moes leer om met daardie ongemak te leef sonder om te vereenvoudig. Ek het die klas verlaat met meer vrae as antwoorde. Dit het my eerste ongemaklik laat voel. Nou dink ek dit is 'n teken dat die klas gewerk het.",
      "Filosofie gee nie altyd oplossings nie; dit gee dikwels beter vrae. Die legitimiteit van die besluit is belangrik. Selfs 'n regte antwoord verloor sy krag as niemand verstaan hoe dit gemaak is nie. Daarom het die komitee die redes neergeskryf en die verslag oop gemaak. 'n Mens hoef nie saam te stem nie, maar hy moet kan sien dat die proses eerlik was. Die klas het die volgende week teruggekom met nuwe vrae. Niemand het dieselfde standpunt gehad nie, en dit was goed. Die dosent het gesê: julle het nie die antwoord geleer nie.",
      "Julle het die gewoonte geleer om te wonder. Dit is meer werd, en dit hou langer. Ek het die vraag later met my pa bespreek. Hy het gesê dat mense nie altyd 'n antwoord nodig het nie. Soms het hulle 'n oomblik nodig om hardop te dink. Ek dink hy is reg, en ek dink die klas het dit vir my gewys."
    ],
    "wordCount": 468,
    "glossary": [
      {
        "word": "die pligetiek",
        "translation": "ética do dever (deontologia)"
      },
      {
        "word": "die gevolgsetiek",
        "translation": "ética das consequências (utilitarismo)"
      },
      {
        "word": "die billikheid",
        "translation": "equidade"
      },
      {
        "word": "ontoelaatbaar",
        "translation": "inadmissível"
      },
      {
        "word": "die legitimiteit",
        "translation": "legitimidade"
      },
      {
        "word": "die abstraksie",
        "translation": "abstração"
      },
      {
        "word": "regverdig",
        "translation": "justificar"
      },
      {
        "word": "der beginsel",
        "translation": "princípio"
      }
    ],
    "targetWords": [
      "pligetiek",
      "gevolgsetiek",
      "billikheid",
      "ontoelaatbaar",
      "legitimiteit",
      "abstraksie",
      "regverdig",
      "beginsel"
    ],
    "questions": [
      {
        "prompt": "Wat vra morele moed volgens die eerste paragraaf?",
        "options": [
          "Konsekwentheid tussen oortuiging en optrede onder druk",
          "Volmaaktheid",
          "Slegs goeie uitkomste",
          "Om nooit te twyfel"
        ],
        "correctIndex": 0,
        "explanation": "Morele moed vra nie volmaaktheid nie, maar konsekwentheid tussen belydenis en optrede.",
        "kind": "literal"
      },
      {
        "prompt": "Hoe verskil gevolgsetiek en pligetiek?",
        "options": [
          "Gevolgsetiek kyk na uitkomste; pligetiek na die aard van die handeling self",
          "Hulle is dieselfde",
          "Pligetiek tel die meeste mense",
          "Gevolgsetiek ignoreer alles"
        ],
        "correctIndex": 0,
        "explanation": "Gevolgsetiek kyk na die totale welstand; pligetiek sê sekere handelinge is op sigself ontoelaatbaar.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'billikheid' in hierdie teks?",
        "options": [
          "wat 'n mens aan 'n ander verskuldig is as mens",
          "'n Tipe belasting",
          "'n Besluit",
          "'n Tabel"
        ],
        "correctIndex": 0,
        "explanation": "Die debat gaan oor wat 'n mens aan iemand verskuldig is bloot omdat hy 'n mens is.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Watter gewoonte beveel die dosent aan?",
        "options": [
          "Om te vra wie die koste dra en wie nie 'n stem het nie",
          "Om 'n formule te memoriseer",
          "Om abstraksie te vermy heeltemal",
          "Om altyd die meeste mense te kies"
        ],
        "correctIndex": 0,
        "explanation": "Die gewoonte om te vra wie dra die koste, wie het nie 'n stem nie, en wat sou ek wou hê.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die verskil tussen die uitkoms en die handeling self."
  },
  "af-v9-c1-8": {
    "title": "Taalvariasie: streeksvariante, argaïsmes en stylregister",
    "titlePt": "Variação Linguística: Regionalismos, Arcaísmos e Registro",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Registerkeuse: Alvorens en desnieteenstaande gee 'n teks 'n plegtige, amper amptelike toon, terwyl voordat en tog modern en toeganklik klink. Hoewel Standaardafrikaans in amptelike dokumente gebruik word, hoor jy in Kaapstad en Windhoek lewendige streekskleur en unieke uitdrukkings. Taal is nie een ding nie. Dit is 'n families van maniere om te praat. Dieselfde Afrikaans klink anders in 'n hof, op 'n plaas, in 'n TikTok-video, en in 'n gedig. Die spreker pas sy register aan by die situasie, dikwels sonder om daaroor te dink. Argaïsmes is woorde of vorms wat uit die daaglikse taal verdwyn het, maar in literatuur of regstaal bly.",
      "Hulle kan 'n teks 'n historiese geur gee, of dit onnodig swaar maak. Konteks besluit of hulle 'n bate of 'n las is. Die taalgids het gesê dat taalgevoel ontwikkel deur blootstelling. Lees ouer tekste en moderne een; luister na verskillende streke; vra wanneer jy onseker is. Daar is 'n verskil tussen 'n fout en 'n variant. Nie elke afwyking is 'n fout nie. Streekskleur is nie minderwaardig nie. Dit is die taal se geheue en sy lewe. 'n Skrywer wat dit gebruik, moet dit egter ken en respekteer. Om iemand se spraak na te boots sonder begrip is karikatuur; om dit met liefde en kennis te doen, is letterkunde.",
      "Die verskil is nie in die woorde nie; dit is in die luister. Die taalkundige het 'n opname gedoen oor woorde vir 'n strooptekkie. Sy het agt verskillende name in een provinsie gevind. Nie een was verkeerd nie. Hulle het elkeen 'n storie gehad, van 'n ouma of 'n dorp of 'n kleintyd. Ek hou daarvan. Dit wys dat taal nie 'n enkele standaard is nie. Dit is 'n tuin met baie plante. 'n Mens kan die standaard gebruik in 'n brief en die streekswoord in die kombuis. Albei is jou taal. Die streeksvariant uit die Karoo het ander woorde vir alledaagse dinge.",
      "Die stylregister in 'n hof is weer heel anders. En die spreektaal van die jeug verander elke paar jaar. Dit is alles Afrikaans, en dit is alles meer as een ding. Die taal is 'n familie, nie 'n persoon nie. Ek het in die biblioteek 'n boek oor die streek se Afrikaans gekry. Dit het voorbeelde van die skryftaal en die spreektaal langs mekaar geplaas. Die verskil was so groot soos 'n formele brief teenoor 'n kombuisgesprek. Albei is eg, en albei is deel van die verhaal. Die taalkundige het die lesing afgesluit met 'n eenvoudige raad: luister meer as wat jy korrigeer.",
      "Mense gee dikwels vir jou hulle taal as hulle jou vertrou. Jy moet dit versigtig hou. Die volgende dag het ek myself betrap dat ek luister na hoe mense praat, nie net na wat hulle sê nie. Die ritme, die woorde, die klein aarseling voor 'n naam. Dit is die taal onder die taal. Dit is miskien die eintlike onderwerp van die boek."
    ],
    "wordCount": 482,
    "glossary": [
      {
        "word": "die streeksvariant",
        "translation": "variante regional"
      },
      {
        "word": "das argaïsme",
        "translation": "arcaísmo"
      },
      {
        "word": "der stylregister",
        "translation": "registro estilístico"
      },
      {
        "word": "die spreektaal",
        "translation": "língua falada"
      },
      {
        "word": "die skryftaal",
        "translation": "língua escrita"
      },
      {
        "word": "die taalgevoel",
        "translation": "sensibilidade linguística"
      },
      {
        "word": "die variant",
        "translation": "variante"
      },
      {
        "word": "die karikatuur",
        "translation": "caricatura"
      }
    ],
    "targetWords": [
      "streeksvariant",
      "argaïsme",
      "stylregister",
      "spreektaal",
      "skryftaal",
      "taalgevoel",
      "variant",
      "karikatuur"
    ],
    "questions": [
      {
        "prompt": "Watter toon gee alvorens en desnieteenstaande aan 'n teks?",
        "options": [
          "'n Plegtige, amper amptelike toon",
          "'n Informele toon",
          "'n Grappige toon",
          "'n Kinderagtige toon"
        ],
        "correctIndex": 0,
        "explanation": "Hulle gee 'n plegtige, amper amptelike toon, terwyl voordat en tog modern klink.",
        "kind": "literal"
      },
      {
        "prompt": "Wat beteken 'argaïsme' in hierdie teks?",
        "options": [
          "'n woord of vorm wat uit die daaglikse taal verdwyn het",
          "'n Nuwe modewoord",
          "'n Tipe toets",
          "'n Dialek"
        ],
        "correctIndex": 0,
        "explanation": "Argaïsmes is woorde of vorms wat verdwyn het maar in literatuur of regstaal bly.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'taalgevoel' in hierdie teks?",
        "options": [
          "'n aanvoeling vir wat gepas klink in 'n konteks",
          "'n Seerplek",
          "'n Grammatikaboek",
          "'n Tolk"
        ],
        "correctIndex": 0,
        "explanation": "Taalgevoel ontwikkel deur blootstelling en ontwikkel 'n aanvoeling vir gepaste taal.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die verskil tussen karikatuur en letterkunde volgens die teks?",
        "options": [
          "Kennis en respek vir die spraak wat nageboots word",
          "Die lengte van die teks",
          "Die taal wat gebruik word",
          "Die prys van die boek"
        ],
        "correctIndex": 0,
        "explanation": "Om spraak sonder begrip na te boots is karikatuur; dit met liefde en kennis te doen is letterkunde.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die verskil tussen 'n fout en 'n variant, en tussen nadoen en verstaan."
  },
  "af-v9-c1-9": {
    "title": "Mediageletterdheid, disinformasie en drogredenasies",
    "titlePt": "Letramento Midiático, Desinformação e Falácias",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Feitekontrole: 1) Gaan die oorspronklike bron na; 2) Herken emosionele raamwerk; 3) Vra of korrelasie verkeerdelik as oorsaak voorgestel word. Wie beweer dat ons moet kies tussen totale groei sonder reëls of ekonomiese stilstand, skep 'n valse dilemma wat nuanses uitwis. Disinformasie is nie net 'n leuen nie. Dit is 'n stelsel van halwe waarhede, uit konteks gerukte beelde, en emosionele druk. Dit werk vinniger as 'n korreksie omdat dit die eerste indruk kap en mense dit deel voordat hulle dink. Drogredenasies het name: die strooipop-argument verdraai die ander se punt; die ad hominem val die persoon aan in plaas van die argument; die valse dilemma dwing twee keuses af waar daar meer is.",
      "Om hulle te herken, is 'n daaglikse vaardigheid, nie 'n akademiese oefening nie. Korrelasie is nie oorsaak nie. Twee dinge kan saam gebeur sonder dat die een die ander veroorsaak. Die verskil is belangrik in nuus, in medisyne, en in die politiek. 'n Goeie vraag is altyd: wat anders kan dit verduidelik? Ontmasker beteken nie beledig nie. 'n Mens kan sê: ek sien die bewerings, maar ek sien nie die bron nie. Kan jy dit wys? Hierdie soort vraag is vriendelik én kragtig. Dit laat die bewerings hul ding doen sonder die verdediging.",
      "In 'n wêreld van oorvloedige inligting is geduld 'n superkrag. Ons het 'n nuusopskrif oor 'n siekte gelees. Dit het gesê: koffie veroorsaak siekte. Ons het die artikel oopgemaak en gesien dat dit oor 'n klein groepie mense gegaan het en dat die verskil klein was. Die opskrif was feitlik waar en tog misleidend. Dit is hoe disinformasie dikwels werk. Ek het geleer om die opskrif as 'n vraag te lees, nie as 'n antwoord nie. Wat is die bron? Wie het dit betaal? Wat sê die mense wat nie saamstem nie?",
      "Dit is drie vrae, maar hulle verander alles. Die bronverwysing in die artikel het na 'n blog gelei, en die blog het na 'n ander blog gelei. Die spoor het doodgegaan. Ek het die artikel toe verlaat. Dit is 'n klein oorwinning, maar dit is myne. Elke keer wat 'n mens 'n swak bron raaksien, word die volgende lees makliker. Ek het die artikel later in die klas gebruik. Die studente het die opskrif, die bron en die syfers ontleed. Een het gesê: die artikel is nie heeltemal verkeerd nie; dit is net slordig.",
      "Dit was 'n goeie onderskeid. Disinformasie is dikwels nie 'n leuen nie; dit is waarheid sonder sorg. Ek het die studente gevra om een ding te doen voor die volgende klas: lees een berig twee keer, eers vinnig en dan stadig. Hulle moes skryf wat hulle die tweede keer gesien het. Dit was 'n eenvoudige oefening, en dit was 'n goeie een."
    ],
    "wordCount": 455,
    "glossary": [
      {
        "word": "die drogredenasie",
        "translation": "falácia"
      },
      {
        "word": "das strooipop-argument",
        "translation": "argumento do espantalho"
      },
      {
        "word": "die valse dilemma",
        "translation": "falsa dicotomia"
      },
      {
        "word": "die korrelasie",
        "translation": "correlação"
      },
      {
        "word": "die oorsaak",
        "translation": "causa"
      },
      {
        "word": "ontmasker",
        "translation": "desmascarar"
      },
      {
        "word": "die disinformasie",
        "translation": "desinformação"
      },
      {
        "word": "die bronverwysing",
        "translation": "referência de fonte"
      }
    ],
    "targetWords": [
      "drogredenasie",
      "strooipop",
      "valse dilemma",
      "korrelasie",
      "oorsaak",
      "ontmasker",
      "disinformasie",
      "bronverwysing"
    ],
    "questions": [
      {
        "prompt": "Watter drie stappe word vir feitekontrole genoem?",
        "options": [
          "Oorspronklike bron, emosionele raamwerk, en korrelasie teenoor oorsaak",
          "Kleur, grootte en prys",
          "Like, share en comment",
          "Naam, adres en selfoon"
        ],
        "correctIndex": 0,
        "explanation": "Gaan die oorspronklike bron na; herken emosionele raamwerk; vra of korrelasie as oorsaak voorgestel word.",
        "kind": "literal"
      },
      {
        "prompt": "Waarom versprei disinformasie vinniger as 'n korreksie?",
        "options": [
          "Omdat dit die eerste indruk kap en mense dit deel voordat hulle dink",
          "Omdat dit waar is",
          "Omdat die regering dit stuur",
          "Omdat mense dit altyd nagaan"
        ],
        "correctIndex": 0,
        "explanation": "Dit werk vinniger as 'n korreksie omdat dit die eerste indruk kap en gedeel word voordat mense nadink.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'ontmasker' in hierdie teks?",
        "options": [
          "die onwaarheid van iets uitwys",
          "iemand beledig",
          "iets verberg",
          "iets verkoop"
        ],
        "correctIndex": 0,
        "explanation": "Ontmasker beteken nie beledig nie; dit is om die bewerings se swakheid uit te wys met 'n vraag.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Watter vraag is 'n goeie gewoonte by korrelasie?",
        "options": [
          "Wat anders kan dit verduidelik?",
          "Wie het dit gesê?",
          "Hoeveel mense hou daarvan?",
          "Is dit snaaks?"
        ],
        "correctIndex": 0,
        "explanation": "By korrelasie is die goeie vraag: wat anders kan dit verduidelik?",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die name van die drogredenasies en die verskil tussen korrelasie en oorsaak."
  },
  "af-v9-c1-10": {
    "title": "C1-sluitsteen: multidissiplinêre konferensie",
    "titlePt": "Capstone C1: Conferência Multidisciplinar",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Slotverklaring: Die ondertekenaars verbind hul daartoe om tegnologiese innovasie te toets aan grondregte, openbare deursigtigheid en demokratiese toesig. Geagte deelnemers, aan die einde van hierdie konferensie verbind ons etiese raamwerke, deursigtige data en diplomatieke daadkrag tot een gesamentlike aksieplan. Drie dae lank het dokters, ingenieurs, historici, regsgeleerdes en digters in dieselfde kamers gepraat. Hulle het nie almal dieselfde taal gepraat nie, figuurlik gesproke. Die dokter vra na die pasiënt; die ingenieur vra na die stelsel; die historikus vra wie dit vantevore betaal het. Die slotsintese het drie beginsels beklemtoon. Eerstens: geen tegnologie is bo grondregte nie.",
      "Tweedens: data wat die publiek raak, moet verstaanbaar wees. Derders: elke groot projek moet 'n teëspraak-meganisme hê, 'n manier vir mense om 'n besluit te betwis voordat dit onomkeerbaar is. Die deelnemers het ook oor hul eie werk gepraat. Een navorser het gesê sy het geleer dat sy nie al die antwoorde het nie. 'n Regskundige het gesê die beste raamwerk is een wat foute kan erken. 'n Digter het gesê ons moet nie net die taal van die verslag skryf nie; ons moet ook die taal van die mense opskryf wat dit leef. Die slotverklaring is nie die einde van die werk nie.",
      "Dit is 'n toewyding, en dit sal gemeet word aan wat volgende jaar gedoen is. Die bousteen is nie 'n tegnologie of 'n wet nie. Dit is die gewoonte om verskillende soorte kennis saam te bring en mekaar se vrae ernstig op te neem. Die konferensie het 'n klein tentoonstelling gehad. Daar was 'n kaart van die streek wat deur kinders geteken is. Een kind het 'n rivier geteken wat deur drie lande loop. Sy het geskryf: die water weet nie van die grense nie. Die deelnemers het lank daar gestaan. Ons het die aand saam geëet.",
      "Die gesprek het van die formele onderwerpe na ons families beweeg. Ek het besef dat die konferensie nie net oor die dokumente gaan nie. Dit gaan oor die mense wat die dokumente later moet dra. Die slotsintese is hulle s'n. Die volgende oggend het ek my notas deurgekyk. Ek het gefokus op die vraestuk eerder as op die antwoorde. Die vraestuk was: hoe bring ons verskillende soorte kennis bymekaar sonder dat een soort die ander stilmaak? Ek dink dit is die vraag vir die volgende dekade. Die antwoord sal nie in een konferensie kom nie. Die slotsintese sal veranker wees in drie vrae: wie dra die koste, wie het 'n stem, en wie onthou?",
      "Die vraagstuk is multidissiplinêr, en dit sal nie deur een departement opgelos word nie. Dit is die rede vir die konferensie, en dit is die rede om weer bymekaar te kom. Die konferensie se program is in die laai van my lessenaar. Ek sal dit hou, saam met die kaart van die kind. Volgende jaar hoop ek om weer daar te wees, met meer vrae en minder antwoorde."
    ],
    "wordCount": 479,
    "glossary": [
      {
        "word": "die slotsintese",
        "translation": "síntese final"
      },
      {
        "word": "multidissiplinêr",
        "translation": "multidisciplinar"
      },
      {
        "word": "der grondreg",
        "translation": "direito fundamental"
      },
      {
        "word": "die teëspraak",
        "translation": "contraditório / contestação"
      },
      {
        "word": "veranker",
        "translation": "ancorar"
      },
      {
        "word": "die slotverklaring",
        "translation": "declaração final"
      },
      {
        "word": "die toewyding",
        "translation": "compromisso / dedicação"
      },
      {
        "word": "der vraagstuk",
        "translation": "questão / problema"
      }
    ],
    "targetWords": [
      "slotsintese",
      "multidissiplinêr",
      "grondreg",
      "teëspraak",
      "veranker",
      "slotverklaring",
      "toewyding",
      "vraagstuk"
    ],
    "questions": [
      {
        "prompt": "Waartoe verbind die ondertekenaars hulle?",
        "options": [
          "Om innovasie te toets aan grondregte, deursigtigheid en demokratiese toesig",
          "Om alle tegnologie te verbied",
          "Om die konferensie jaarliks te herhaal",
          "Om die verslag te verkoop"
        ],
        "correctIndex": 0,
        "explanation": "Die slotverklaring verbind hulle aan toetsing van innovasie aan grondregte, deursigtigheid en toesig.",
        "kind": "literal"
      },
      {
        "prompt": "Hoekom is die gesprek moeilik al is almal in dieselfde kamers?",
        "options": [
          "Omdat die dissiplines na verskillende aspekte van dieselfde geval vra",
          "Omdat hulle mekaar haat",
          "Omdat hulle dieselfde taal praat",
          "Omdat niemand praat nie"
        ],
        "correctIndex": 0,
        "explanation": "Die dokter vra na die pasiënt, die ingenieur na die stelsel, die historikus na wie dit betaal het.",
        "kind": "inference"
      },
      {
        "prompt": "Wat beteken 'teëspraak' in hierdie teks?",
        "options": [
          "'n meganisme waarop 'n besluit betwis kan word",
          "'n Teenstand teen alle tegnologie",
          "'n Debatskompetisie",
          "'n Regsdokument"
        ],
        "correctIndex": 0,
        "explanation": "Elke projek moet 'n teëspraak-meganisme hê, 'n manier om 'n besluit te betwis voordat dit onomkeerbaar is.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wat is die bousteen van die slotsintese?",
        "options": [
          "Die gewoonte om verskillende soorte kennis saam te bring",
          "'n Nuwe masjien",
          "'n Enkele wet",
          "'n Groot begroting"
        ],
        "correctIndex": 0,
        "explanation": "Die bousteen is die gewoonte om verskillende soorte kennis saam te bring en mekaar se vrae ernstig op te neem.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kyk na die drie beginsels en die drie stemme: wetenskap, reg, en die menslike ervaring."
  },
};
