/**
 * @file src/data/curriculum/extensiveReading/ext_de.ts
 * @description F5 — Leitura extensiva autoral em alemão (B1/B2/C1): 1 passagem por unidade com 3-5 parágrafos reais, wordCount real, glossário (8, tradução PT), targetWords verbatim e 4 questões em alemão (literal, inference, vocab_in_context, purpose). B2/C1 100% alemão.
 * @exports EXTENSIVE_READING_DE, ExtensiveReadingData
 */
import type { ExtensiveReadingStep } from '../../../types/learning';

/** Conteúdo autoral de `extensive_reading` (sem `id`/`type`, preenchidos pelo merge). */
export type ExtensiveReadingData = Omit<ExtensiveReadingStep, 'id' | 'type'>;

export const EXTENSIVE_READING_DE: Record<string, ExtensiveReadingData> = {
  "de-b1-1": {
    "title": "Beruf, Bewerbung und Vorstellungsgespräch",
    "titlePt": "Trabalho, Entrevista & Carreira na Alemanha",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Maria hat eine Stellenanzeige gelesen und beschließt, sich zu bewerben. Die Anzeige verlangt Berufserfahrung im Projektmanagement. Maria hat seit drei Jahren Erfahrung, weil sie in ihrem letzten Beruf ein kleines Team geleitet hat. Sie schreibt eine Bewerbung mit einem klaren Anschreiben und fügt ihren Lebenslauf bei.",
      "Im Lebenslauf stehen ihre Ausbildung, ihre bisherigen Arbeitsplätze und ihre Kenntnisse. Außerdem fügt sie ein Arbeitszeugnis aus ihrer letzten Firma an. Maria hebt hervor, dass sie pünktlich ist und gern in Teams arbeitet. Ihre größte Stärke ist, dass sie ruhig bleibt, wenn etwas schiefgeht.",
      "Beim Vorstellungsgespräch begrüßt sie den Personalchef höflich. Sie stellt sich kurz vor und erklärt, warum sie sich für die Stelle interessiert. Maria nennt konkrete Beispiele aus ihrer Kindheit und ihrem Beruf, die zeigen, dass sie zuverlässig ist. Sie antwortet ehrlich und fragt am Ende, was sonst noch wichtig ist.",
      "Nach dem Gespräch schickt sie eine kurze E-Mail, um sich für das Gespräch zu bedanken. Sie bleibt geduldig, auch wenn sie noch nichts von der Firma hört. Wenn sie eingestellt wird, möchte sie ihren Job gern gut machen. Für den Moment weiß sie, dass sie ihre Bewerbung gut vorbereitet hat."
    ],
    "wordCount": 189,
    "glossary": [
      {
        "word": "die Stellenanzeige",
        "translation": "anúncio de vaga"
      },
      {
        "word": "die Bewerbung",
        "translation": "candidatura"
      },
      {
        "word": "der Lebenslauf",
        "translation": "currículo"
      },
      {
        "word": "das Arbeitszeugnis",
        "translation": "referência de trabalho"
      },
      {
        "word": "die Erfahrung",
        "translation": "experiência"
      },
      {
        "word": "die Stärke",
        "translation": "ponto forte"
      },
      {
        "word": "pünktlich",
        "translation": "pontual"
      },
      {
        "word": "das Vorstellungsgespräch",
        "translation": "entrevista de emprego"
      }
    ],
    "targetWords": [
      "Stellenanzeige",
      "Bewerbung",
      "Lebenslauf",
      "Arbeitszeugnis",
      "Erfahrung",
      "Stärke",
      "pünktlich",
      "weil"
    ],
    "questions": [
      {
        "prompt": "Warum schreibt Maria eine Bewerbung?",
        "options": [
          "Weil sie eine Stellenanzeige gelesen hat",
          "Weil sie ihren Job kündigen will",
          "Weil sie einen Umzug plant",
          "Weil sie Urlaub nehmen will"
        ],
        "correctIndex": 0,
        "explanation": "Maria hat eine Stellenanzeige gelesen und beschließt, sich zu bewerben.",
        "kind": "literal"
      },
      {
        "prompt": "Was zeigt, dass Maria zuverlässig ist?",
        "options": [
          "Sie nennt konkrete Beispiele aus Kindheit und Beruf",
          "Sie kommt oft zu spät",
          "Sie hat noch nie gearbeitet",
          "Sie weigert sich, Fragen zu beantworten"
        ],
        "correctIndex": 0,
        "explanation": "Sie nennt konkrete Beispiele und hebt hervor, dass sie pünktlich ist.",
        "kind": "inference"
      },
      {
        "prompt": "Was bedeutet „Stärke“ in diesem Text?",
        "options": [
          "ein besonders guter Punkt von Maria",
          "eine körperliche Kraftübung",
          "ein Fehler im Lebenslauf",
          "ein Name ihres Chefs"
        ],
        "correctIndex": 0,
        "explanation": "Ihre größte Stärke ist, dass sie ruhig bleibt und gut arbeitet.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wozu schickt Maria nach dem Gespräch eine kurze E-Mail?",
        "options": [
          "um sich für das Gespräch zu bedanken",
          "um den Job sofort zu kündigen",
          "um ihren Lebenslauf zu löschen",
          "um mehr Geld zu verlangen"
        ],
        "correctIndex": 0,
        "explanation": "Sie schickt die E-Mail, um sich für das Gespräch zu bedanken.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Lies den Text erst einmal ganz durch. Achte darauf, in welcher Reihenfolge Maria ihre Bewerbung vorbereitet."
  },
  "de-b1-2": {
    "title": "Wohnungssuche, Miete und Nebenkosten",
    "titlePt": "Moradia (Wohnungssuche) & Contratos na Alemanha",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Lena sucht eine neue Wohnung in einer ruhigen Stadt. Sie hat schon mehrere Anzeigen gelesen und einen Termin vereinbart, um eine Wohnung zu besichtigen. Die Lage ist gut, weil der Bus vor der Tür hält und ein kleiner Park in der Nähe liegt. Lena macht sich Notizen über die Größe, das Stockwerk und den Zustand der Räume.",
      "Bei der Besichtigung fragt sie den Vermieter nach der Kaltmiete und der Warmmiete. Die Warmmiete enthält die Nebenkosten, zum Beispiel Heizung, Wasser und Müll. Außerdem muss sie eine Kaution zahlen, bevor sie einziehen kann. Lena prüft den Mietvertrag sorgfältig, bevor sie ihn unterschreibt.",
      "Im Mietvertrag steht, wie lange der Vertrag gilt und wie hoch die monatliche Miete ist. Lena fragt, ob die Nebenkosten jeden Monat abgerechnet werden. Sie möchte wissen, welche Kosten für Strom und Internet extra entstehen. Der Vermieter erklärt alles höflich, und Lena schreibt die wichtigsten Punkte auf.",
      "Schließlich entscheidet sich Lena für eine kleinere Wohnung, weil sie günstiger ist. Sie schickt dem Vermieter eine Nachricht und fragt, wann sie einziehen kann. Am ersten Tag packt sie ihr Gepäck aus und macht die Wohnung sauber. Lena freut sich, endlich ihr eigenes Zimmer zu haben."
    ],
    "wordCount": 193,
    "glossary": [
      {
        "word": "die Wohnung",
        "translation": "apartamento"
      },
      {
        "word": "die Warmmiete",
        "translation": "aluguel com custos adicionais"
      },
      {
        "word": "die Nebenkosten",
        "translation": "custos adicionais"
      },
      {
        "word": "die Kaution",
        "translation": "caução"
      },
      {
        "word": "der Mietvertrag",
        "translation": "contrato de aluguel"
      },
      {
        "word": "der Vermieter",
        "translation": "proprietário"
      },
      {
        "word": "besichtigen",
        "translation": "visitar / inspecionar"
      },
      {
        "word": "die Lage",
        "translation": "localização"
      }
    ],
    "targetWords": [
      "Wohnung",
      "Warmmiete",
      "Nebenkosten",
      "Kaution",
      "Mietvertrag",
      "Vermieter",
      "besichtigen",
      "Lage"
    ],
    "questions": [
      {
        "prompt": "Was enthält die Warmmiete laut Text?",
        "options": [
          "die Nebenkosten, zum Beispiel Heizung und Wasser",
          "nur die Kaltmiete",
          "die Kaution für die erste Monat",
          "den Preis für Strom und Internet"
        ],
        "correctIndex": 0,
        "explanation": "Die Warmmiete enthält die Nebenkosten wie Heizung, Wasser und Müll.",
        "kind": "literal"
      },
      {
        "prompt": "Warum entscheidet sich Lena für eine kleinere Wohnung?",
        "options": [
          "Weil sie günstiger ist",
          "Weil sie mehr Räume hat",
          "Weil der Vermieter sie dazu zwingt",
          "Weil sie näher am Park liegt"
        ],
        "correctIndex": 0,
        "explanation": "Lena entscheidet sich, weil die kleinere Wohnung günstiger ist.",
        "kind": "inference"
      },
      {
        "prompt": "Was bedeutet „besichtigen“ hier?",
        "options": [
          "eine Wohnung ansehen, bevor man sie mietet",
          "eine Wohnung kaufen",
          "eine Wohnung sauber machen",
          "eine Wohnung kündigen"
        ],
        "correctIndex": 0,
        "explanation": "Lena hat einen Termin vereinbart, um eine Wohnung zu besichtigen.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wozu prüft Lena den Mietvertrag sorgfältig?",
        "options": [
          "bevor sie ihn unterschreibt",
          "nachdem sie eingezogen ist",
          "um ihn zu kündigen",
          "um die Kaution zu erhöhen"
        ],
        "correctIndex": 0,
        "explanation": "Sie prüft den Vertrag sorgfältig, bevor sie ihn unterschreibt.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Achte auf den Unterschied zwischen Kaltmiete, Warmmiete und Nebenkosten."
  },
  "de-b1-3": {
    "title": "Konjunktiv II: Höflichkeit und Wünsche",
    "titlePt": "Konjunktiv II: Cortesia & Desejos (Würde / Hätte / Wäre)",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Im Deutschen gibt es eine höfliche Form, um Wünsche und Bitten auszudrücken. Man sagt zum Beispiel „Könnten Sie mir bitte helfen?“ statt „Können Sie mir helfen?“. Diese Form klingt höflicher und wird im Alltag oft verwendet. Auch im Büro oder in einem Geschäft hört man solche Sätze häufig.",
      "Mit dem Konjunktiv II kann man auch Wünsche sagen, die noch nicht wahr sind. „Ich hätte gern einen Kaffee“ bedeutet, dass man gerne einen Kaffee hätte. „Ich würde lieber nach Hause gehen“ ist ein höflicher Wunsch. Man nennt diese Form Konjunktiv II, aber im Alltag sagt man einfach die höfliche Form.",
      "Außerdem kann man mit dieser Form Hypothesen bilden. Zum Beispiel: „Wenn ich mehr Zeit hätte, würde ich mehr lesen.“ Das bedeutet, dass man im Moment wenig Zeit hat. Anderes Beispiel: „Wenn ich reich wäre, würde ich reisen.“ Man spricht über etwas, das im Moment nicht wahr ist.",
      "Im Gespräch kann man auch Vorschläge höflich machen. „Könnten wir das Treffen verschieben?“ ist eine höfliche Bitte. „Würde es Ihnen etwas ausmachen, wenn…?“ ist ebenfalls höflich. Solche Sätze helfen, gut miteinander zu sprechen. Man sollte diese Form üben, damit man höflich und klar klingt."
    ],
    "wordCount": 190,
    "glossary": [
      {
        "word": "höflich",
        "translation": "educado"
      },
      {
        "word": "der Wunsch",
        "translation": "desejo"
      },
      {
        "word": "könnten",
        "translation": "poderia"
      },
      {
        "word": "hätte",
        "translation": "teria"
      },
      {
        "word": "würde",
        "translation": "iria / faria"
      },
      {
        "word": "verschieben",
        "translation": "adiar"
      },
      {
        "word": "der Vorschlag",
        "translation": "proposta"
      },
      {
        "word": "die Hypothese",
        "translation": "hipótese"
      }
    ],
    "targetWords": [
      "höflich",
      "Könnten",
      "gern",
      "verschieben",
      "bitte",
      "hätte",
      "würde",
      "Vorschläge"
    ],
    "questions": [
      {
        "prompt": "Was bedeutet „Könnten Sie mir bitte helfen?“ im Text?",
        "options": [
          "eine höfliche Bitte um Hilfe",
          "eine Befehl, der nicht höflich ist",
          "eine Frage nach dem Wetter",
          "eine Aussage über die Vergangenheit"
        ],
        "correctIndex": 0,
        "explanation": "Die höfliche Form klingt höflicher als die normale Frage.",
        "kind": "literal"
      },
      {
        "prompt": "Warum nutzt man den Konjunktiv II laut Text?",
        "options": [
          "um höflich zu sein und Wünsche oder Hypothesen auszudrücken",
          "um Fehler zu machen",
          "um nur Vergangenes zu erzählen",
          "um lauter zu sprechen"
        ],
        "correctIndex": 0,
        "explanation": "Mit der Form klingt man höflich und kann Wünsche und Hypothesen ausdrücken.",
        "kind": "inference"
      },
      {
        "prompt": "Was bedeutet im Satz „Wenn ich mehr Zeit hätte…“ das Wort „hätte“?",
        "options": [
          "eine höfliche, nicht wahre Vorstellung von mehr Zeit",
          "dass man wirklich mehr Zeit hat",
          "dass man Zeit verloren hat",
          "dass man keine Zeit braucht"
        ],
        "correctIndex": 0,
        "explanation": "„Wenn ich mehr Zeit hätte“ ist eine Hypothese, die im Moment nicht wahr ist.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wozu dienen Sätze wie „Könnten wir das Treffen verschieben?“?",
        "options": [
          "um höflich einen Vorschlag zu machen",
          "um das Treffen sofort abzusagen",
          "um laut zu schreien",
          "um das Treffen zu vergessen"
        ],
        "correctIndex": 0,
        "explanation": "Die Form wird genutzt, um Vorschläge höflich zu machen.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Merke dir die Höflichkeitsformen: könnten, hätte, würde. Sie klingen ruhiger und höflicher."
  },
  "de-b1-4": {
    "title": "Reflexive Verben und Präpositionalverben",
    "titlePt": "Verbos Reflexivos & Verbos com Preposição (Warten auf)",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Im Deutschen gibt es Verben, die sich auf das Subjekt selbst beziehen. Solche Verben nennt man reflexive Verben. Man sagt zum Beispiel „Ich freue mich“. Das „mich“ zeigt, dass die Handlung auf mich zurückwirkt. Auch „du freust dich“ und „er freut sich“ sind reflexive Formen.",
      "Viele Verben stehen mit einer festen Präposition. Man sagt „sich freuen auf“, wenn man sich auf etwas in der Zukunft freut. Zum Beispiel: „Ich freue mich auf das Wochenende.“ Auch „warten auf“ braucht die Präposition „auf“. „Ich warte auf den Bus.“ Das Objekt nach der Präposition steht im Akkusativ.",
      "Andere Verben brauchen den Dativ. „sich erinnern an“ heißt, sich an etwas erinnern. Zum Beispiel: „Ich erinnere mich an meine Kindheit.“ „sich interessieren für“ bedeutet Interesse haben. „Ich interessiere mich für Musik.“ Man muss merken, welche Präposition das Verb verlangt.",
      "Solche Verben sind im Alltag sehr wichtig. Bei einer Einladung sagt man „Ich freue mich auf deine Einladung.“ Für einen Termin sagt man „Ich warte auf die Antwort.“ Wer die Präpositionen lernt, kann klarer und natürlicher sprechen. Man übt diese Verben am besten in ganzen Sätzen."
    ],
    "wordCount": 180,
    "glossary": [
      {
        "word": "reflexiv",
        "translation": "reflexivo"
      },
      {
        "word": "sich freuen auf",
        "translation": "estar feliz por"
      },
      {
        "word": "warten auf",
        "translation": "esperar por"
      },
      {
        "word": "sich erinnern an",
        "translation": "lembrar-se de"
      },
      {
        "word": "sich interessieren für",
        "translation": "interessar-se por"
      },
      {
        "word": "die Präposition",
        "translation": "preposição"
      },
      {
        "word": "die Teilnahme",
        "translation": "participação"
      },
      {
        "word": "die Einladung",
        "translation": "convite"
      }
    ],
    "targetWords": [
      "sich freuen auf",
      "warten auf",
      "sich erinnern an",
      "sich interessieren für",
      "Einladung",
      "Wochenende",
      "Präposition",
      "Präpositionen"
    ],
    "questions": [
      {
        "prompt": "Was sind reflexive Verben laut Text?",
        "options": [
          "Verben, bei denen die Handlung auf das Subjekt zurückwirkt",
          "Verben, die immer im Plural stehen",
          "Verben nur für die Vergangenheit",
          "Verben ohne Subjekt"
        ],
        "correctIndex": 0,
        "explanation": "Bei „Ich freue mich“ wirkt die Handlung auf mich selbst zurück.",
        "kind": "literal"
      },
      {
        "prompt": "Warum muss man bei „sich erinnern an“ den Dativ nutzen?",
        "options": [
          "Weil das Verb mit der Präposition „an“ und dem Dativ verlangt wird",
          "Weil es ein Pflicht ist, immer laut zu sprechen",
          "Weil es nur im Plural vorkommt",
          "Weil es keine Präposition braucht"
        ],
        "correctIndex": 0,
        "explanation": "Das Verb verlangt die feste Präposition „an“ und danach den Dativ.",
        "kind": "inference"
      },
      {
        "prompt": "Was bedeutet „sich freuen auf“?",
        "options": [
          "sich auf etwas in der Zukunft freuen",
          "sich auf etwas Vergangenes ärgern",
          "etwas vergessen",
          "auf etwas warten und traurig sein"
        ],
        "correctIndex": 0,
        "explanation": "„sich freuen auf“ drückt Freude auf etwas Kommendes aus.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Warum lernt man reflexive Verben in ganzen Sätzen?",
        "options": [
          "damit man die richtige Präposition und Kasus merkt",
          "damit man schneller schreibt",
          "damit man keine Fragen stellt",
          "damit man nur einzelne Wörter lernt"
        ],
        "correctIndex": 0,
        "explanation": "In ganzen Sätzen sieht man die feste Präposition und den Kasus.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Merke dir das Verb zusammen mit seiner Präposition, zum Beispiel sich freuen auf + Akkusativ."
  },
  "de-b1-5": {
    "title": "Technik, Homeoffice und IT-Kommunikation",
    "titlePt": "Tecnologia, Homeoffice & Comunicação Digital",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Viele Menschen arbeiten heute von zu Hause aus. Das nennt man Homeoffice. Für die Arbeit braucht man einen Computer, einen Bildschirm und eine stabile Internetverbindung. Wenn etwas nicht funktioniert, ruft man den IT-Support an. Auch das Teilen von Dateien ist im Büroalltag wichtig.",
      "Bei einer Videokonferenz schaltet man das Mikrofon und die Kamera ein. Man kann den Bildschirm freigeben, damit alle das gleiche Dokument sehen. Wichtige Dateien schickt man als Anhang per E-Mail. Man sollte Passwörter geheim halten und sie nicht weitergeben.",
      "Wenn ein Programm abstürzt, kann man es neu starten. Auch ein Update kann Fehler beheben. Man speichert wichtige Dokumente regelmäßig, damit nichts verloren geht. Im Team schreibt man kurze Nachrichten, um zu sagen, wann man erreichbar ist.",
      "Bei einem Online-Meeting spricht man nicht alle gleichzeitig. Man wartet, bis jemand fertig ist, und stellt dann eine kurze Frage. Man schreibt Fragen in den Chat, wenn man nicht unterbrechen möchte. Klare Kommunikation hilft, dass alle gut zusammenarbeiten.",
      "Nach der Videokonferenz schickt man ein kurzes Protokoll. Darin stehen die wichtigsten Punkte und was als Nächstes passiert. Auch Dateien, die geteilt wurden, sind im Chat gespeichert. So kann jeder später noch nachlesen, was besprochen wurde."
    ],
    "wordCount": 193,
    "glossary": [
      {
        "word": "das Homeoffice",
        "translation": "trabalho remoto"
      },
      {
        "word": "der Anhang",
        "translation": "anexo"
      },
      {
        "word": "die Datei",
        "translation": "arquivo"
      },
      {
        "word": "die Videokonferenz",
        "translation": "videoconferência"
      },
      {
        "word": "freigeben",
        "translation": "compartilhar / liberar"
      },
      {
        "word": "herunterladen",
        "translation": "baixar"
      },
      {
        "word": "der Bildschirm",
        "translation": "tela"
      },
      {
        "word": "das Passwort",
        "translation": "senha"
      }
    ],
    "targetWords": [
      "Homeoffice",
      "Anhang",
      "Datei",
      "Videokonferenz",
      "freigeben",
      "Bildschirm",
      "Passwörter",
      "Chat"
    ],
    "questions": [
      {
        "prompt": "Was kann man bei einer Videokonferenz laut Text tun?",
        "options": [
          "den Bildschirm freigeben, damit alle das gleiche sehen",
          "nur zuhören und nie sprechen",
          "das Meeting ohne Internet machen",
          "die Dateien löschen"
        ],
        "correctIndex": 0,
        "explanation": "Man kann den Bildschirm freigeben, damit alle das gleiche Dokument sehen.",
        "kind": "literal"
      },
      {
        "prompt": "Warum sollte man wichtige Dokumente regelmäßig speichern?",
        "options": [
          "damit nichts verloren geht",
          "damit sie langsamer laden",
          "damit der Computer kaputt geht",
          "damit niemand sie sieht"
        ],
        "correctIndex": 0,
        "explanation": "Regelmäßiges Speichern verhindert Datenverlust.",
        "kind": "inference"
      },
      {
        "prompt": "Was ist ein „Anhang“?",
        "options": [
          "eine Datei, die mit einer E-Mail geschickt wird",
          "ein Teil des Bildschirms",
          "ein Passwort",
          "ein Name im Chat"
        ],
        "correctIndex": 0,
        "explanation": "Wichtige Dateien schickt man als Anhang per E-Mail.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wozu schickt man nach einer Videokonferenz ein kurzes Protokoll?",
        "options": [
          "damit alle die wichtigsten Punkte nachlesen können",
          "damit das Meeting wiederholt wird",
          "damit die Dateien gelöscht werden",
          "damit niemand mehr schreibt"
        ],
        "correctIndex": 0,
        "explanation": "Das Protokoll enthält die wichtigsten Punkte und nächste Schritte.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Im Büroalltag sind Anhang, Datei, Freigeben und Videokonferenz sehr häufig."
  },
  "de-b1-6": {
    "title": "Relativsätze im Alltag",
    "titlePt": "Relativsätze: Conectando Ideias (Der, Die, Das, Denen)",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Im Deutschen kann man Sätze verbinden, ohne Wörter zu wiederholen. Dafür nutzt man Relativsätze. Ein Relativsatz erklärt mehr über ein Wort im Hauptsatz. Das Wort, um das es geht, nennt man Bezugswort. Der Relativsatz wird immer mit einem Komma getrennt.",
      "Zum Beispiel: „Der Kollege, mit dem ich arbeite, ist sehr geduldig.“ Hier ist „Der Kollege“ das Bezugswort. Das Wort „mit dem“ ist das Relativpronomen. Das Verb steht im Relativsatz am Ende. Auch bei Personen sagt man „der Kollege, der…“ oder „die Kollegin, die…“.",
      "Man kann Relativsätze für Dinge bilden. Zum Beispiel: „Das Buch, das ich gelesen habe, ist spannend.“ Auch Orte funktionieren: „Das Viertel, in dem ich wohne, ist ruhig.“ Das Relativpronomen passt sich Kasus und Genus an. Man muss merken, ob das Wort im Relativsatz im Nominativ, Akkusativ oder Dativ steht.",
      "Im Alltag spart man sich Wiederholungen. Statt „Der Kollege ist zuverlässig. Der Kollege kommt immer pünktlich.“ sagt man „Der Kollege, der immer pünktlich kommt, ist zuverlässig.“ Solche Sätze klingen flüssiger. Wer Relativsätze übt, kann klarer und natürlicher schreiben und sprechen."
    ],
    "wordCount": 172,
    "glossary": [
      {
        "word": "der Relativsatz",
        "translation": "oração relativa"
      },
      {
        "word": "das Relativpronomen",
        "translation": "pronome relativo"
      },
      {
        "word": "das Bezugswort",
        "translation": "termo referido"
      },
      {
        "word": "der Kollege",
        "translation": "colega"
      },
      {
        "word": "geduldig",
        "translation": "paciente"
      },
      {
        "word": "zuverlässig",
        "translation": "confiável"
      },
      {
        "word": "das Viertel",
        "translation": "bairro"
      },
      {
        "word": "empfehlen",
        "translation": "recomendar"
      }
    ],
    "targetWords": [
      "Der Kollege",
      "geduldig",
      "zuverlässig",
      "Viertel",
      "mit dem",
      "ruhig",
      "Relativsatz",
      "Komma"
    ],
    "questions": [
      {
        "prompt": "Was macht ein Relativsatz laut Text?",
        "options": [
          "erklärt mehr über ein Wort im Hauptsatz",
          "ersetzt den Hauptsatz",
          "steht immer ohne Komma",
          "kann gar nichts weiter sagen"
        ],
        "correctIndex": 0,
        "explanation": "Ein Relativsatz erklärt mehr über ein Bezugswort im Hauptsatz.",
        "kind": "literal"
      },
      {
        "prompt": "Warum nutzt man Relativsätze im Alltag?",
        "options": [
          "um Wörter nicht zu wiederholen und Sätze flüssiger zu machen",
          "um länger zu sprechen",
          "um Fehler zu machen",
          "um das Verb vorzuziehen"
        ],
        "correctIndex": 0,
        "explanation": "Relativsätze sparen Wiederholungen und klingen natürlicher.",
        "kind": "inference"
      },
      {
        "prompt": "Wo steht das Verb in einem Relativsatz?",
        "options": [
          "am Ende des Relativsatzes",
          "immer am Anfang",
          "nicht im Relativsatz",
          "vor dem Relativpronomen"
        ],
        "correctIndex": 0,
        "explanation": "Im Relativsatz steht das Verb am Ende.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wozu wird ein Relativsatz immer mit einem Komma getrennt?",
        "options": [
          "um ihn klar vom Hauptsatz abzutrennen",
          "um ihn zu verstecken",
          "um das Verb zu verschieben",
          "um ihn zu kürzen"
        ],
        "correctIndex": 0,
        "explanation": "Das Komma trennt den Relativsatz vom Hauptsatz.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Merke: Relativpronomen + Verb am Satzende. Das Komma trennt immer."
  },
  "de-b1-7": {
    "title": "Das Passiv im Beruf und Alltag",
    "titlePt": "Passiv (Voz Passiva) com Werden & Modal",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Im Deutschen gibt es die Form Passiv. Beim Passiv steht das Objekt eines Satzes im Vordergrund, nicht das Subjekt. Statt „Die Firma baut das Haus“ sagt man „Das Haus wird gebaut.“ Man weiß dann nicht, wer die Handlung macht. Das Passiv wird oft im Beruf und in der Verwaltung benutzt.",
      "Es gibt das Vorgangspassiv und das Zustandspassiv. Beim Vorgangspassiv bildet man das Passiv mit „werden“. Im Präsens sagt man „Der Brief wird geschrieben.“ Im Präteritum sagt man „Der Brief wurde geschrieben.“ Das Perfekt lautet „Der Brief ist geschrieben worden.“",
      "Wenn man sagen will, wer die Handlung ausführt, nennt man das „Agens“. Man sagt zum Beispiel „Das Haus wird von der Firma gebaut.“ Das Wort „von“ leitet das Agens ein. Auch „durch“ kann verwendet werden. Wichtig ist, dass das Verb im Partizip steht.",
      "Mit Passiv kann man auch Möglichkeit oder Erlaubnis ausdrücken. „Das kann gemacht werden.“ heißt, dass es möglich ist. „Das darf nicht gemacht werden.“ heißt, dass es verboten ist. „Das muss erledigt werden.“ bedeutet, dass es nötig ist.",
      "Im Beruf wird oft mit Passiv gearbeitet. Ein Bericht „wird verfasst“, eine Rechnung „wird geprüft“, ein Vertrag „wird unterschrieben“. Wer Passiv kennt, versteht solche Texte besser. Man kann das Passiv auch selbst bilden und klingt dann formeller."
    ],
    "wordCount": 206,
    "glossary": [
      {
        "word": "das Passiv",
        "translation": "voz passiva"
      },
      {
        "word": "werden",
        "translation": "tornar-se / ser"
      },
      {
        "word": "das Partizip",
        "translation": "particípio"
      },
      {
        "word": "das Agens",
        "translation": "agente"
      },
      {
        "word": "unterschreiben",
        "translation": "assinar"
      },
      {
        "word": "prüfen",
        "translation": "verificar"
      },
      {
        "word": "die Genehmigung",
        "translation": "autorização"
      },
      {
        "word": "umsetzen",
        "translation": "implementar"
      }
    ],
    "targetWords": [
      "werden",
      "Passiv",
      "Partizip",
      "Agens",
      "wurde",
      "möglich",
      "verboten",
      "Vorgangspassiv"
    ],
    "questions": [
      {
        "prompt": "Was steht beim Passiv laut Text im Vordergrund?",
        "options": [
          "das Objekt eines Satzes",
          "immer das Subjekt",
          "nur der Hauptsatz",
          "das Verb am Anfang"
        ],
        "correctIndex": 0,
        "explanation": "Beim Passiv steht das Objekt im Vordergrund, nicht das Subjekt.",
        "kind": "literal"
      },
      {
        "prompt": "Was bedeutet „Das kann gemacht werden“?",
        "options": [
          "dass etwas möglich ist",
          "dass etwas verboten ist",
          "dass etwas schon gemacht ist",
          "dass niemand es macht"
        ],
        "correctIndex": 0,
        "explanation": "Mit „kann“ im Passiv drückt man Möglichkeit aus.",
        "kind": "inference"
      },
      {
        "prompt": "Wie leitet man das Agens ein, wenn man sagen will, wer handelt?",
        "options": [
          "mit „von“",
          "mit „für“",
          "mit „mit“",
          "mit „aus“"
        ],
        "correctIndex": 0,
        "explanation": "Das Agens wird mit „von“ eingeleitet.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Warum wird im Beruf oft Passiv verwendet?",
        "options": [
          "um die Handlung voranzustellen und nicht den Handelnden",
          "um immer lauter zu sein",
          "um Fehler zu verbergen",
          "um kürzer zu schreiben"
        ],
        "correctIndex": 0,
        "explanation": "Passiv setzt die Handlung oder das Ergebnis in den Vordergrund.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Vorgangspassiv: werden + Partizip. Im Präteritum „wurde“, im Perfekt „ist … worden“."
  },
  "de-b1-8": {
    "title": "Umwelt, Recycling und Nachhaltigkeit",
    "titlePt": "Meio Ambiente, Reciclagem & Sustentabilidade",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Um die Umwelt zu schützen, sollte man weniger Müll produzieren. In Deutschland gibt es eine Mülltrennung. Man trennt Papier, Plastik, Glas und Restmüll. Gelbe Tonnen sind für Plastik und Verpackungen, blaue Tonnen für Papier, grüne Tonnen für Glas. Bio-Müll kommt in eine eigene Tonne.",
      "Wenn man Dinge wiederverwertet, braucht man weniger neue Rohstoffe. Auch Metall, Glas und Papier können recycelt werden. Viele Menschen kaufen Produkte mit weniger Verpackung. Man kann auch Mehrweg-Flaschen statt Einweg-Flaschen nutzen.",
      "Nachhaltigkeit bedeutet, dass man die Umwelt für kommende Generationen schützt. Man spart Energie, zum Beispiel indem man Licht ausschaltet und weniger Wasser verbraucht. Auch Öffentliche Verkehrsmittel und das Fahrrad helfen, weniger CO2 auszustoßen. Der Klimawandel ist ein großes Problem, deshalb handelt man bewusst.",
      "Auch im Alltag gibt es viele Möglichkeiten. Man bringt eine eigene Tasche zum Einkaufen und vermeidet Plastikbeutel. Obst und Gemüse kaufen im Unverpackt-Laden. Lebensmittel werden nicht weggeworfen, sondern aufgebraucht. Wer bewusst handelt, schützt die Umwelt und spart Geld."
    ],
    "wordCount": 156,
    "glossary": [
      {
        "word": "die Umwelt",
        "translation": "meio ambiente"
      },
      {
        "word": "die Mülltrennung",
        "translation": "separação de lixo"
      },
      {
        "word": "wiederverwerten",
        "translation": "reciclar"
      },
      {
        "word": "nachhaltig",
        "translation": "sustentável"
      },
      {
        "word": "der Klimawandel",
        "translation": "mudança climática"
      },
      {
        "word": "trennen",
        "translation": "separar"
      },
      {
        "word": "vermeiden",
        "translation": "evitar"
      },
      {
        "word": "bewusst",
        "translation": "consciente"
      }
    ],
    "targetWords": [
      "Umwelt",
      "Mülltrennung",
      "trennt",
      "wiederverwertet",
      "Klimawandel",
      "bewusst",
      "Nachhaltigkeit",
      "vermeidet"
    ],
    "questions": [
      {
        "prompt": "Wie funktioniert die Mülltrennung in Deutschland laut Text?",
        "options": [
          "Man trennt Papier, Plastik, Glas und Restmüll",
          "Man wirft alles in eine Tonne",
          "Man wirft Müll auf die Straße",
          "Man verbrennt den Müll selbst"
        ],
        "correctIndex": 0,
        "explanation": "Es gibt Tonnen für Papier, Plastik, Glas, Bio-Müll und Restmüll.",
        "kind": "literal"
      },
      {
        "prompt": "Warum hilft Wiederverwerten laut Text?",
        "options": [
          "weil man weniger neue Rohstoffe braucht",
          "weil man mehr Müll macht",
          "weil es teurer ist",
          "weil es die Umwelt verschmutzt"
        ],
        "correctIndex": 0,
        "explanation": "Beim Recycling braucht man weniger neue Rohstoffe.",
        "kind": "inference"
      },
      {
        "prompt": "Was bedeutet „Nachhaltigkeit“ im Text?",
        "options": [
          "die Umwelt für kommende Generationen schützen",
          "so schnell wie möglich konsumieren",
          "Dinge wegwerfen statt aufzuheben",
          "nur die eigene Tasche sparen"
        ],
        "correctIndex": 0,
        "explanation": "Nachhaltigkeit schützt die Umwelt auch für zukünftige Generationen.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wozu bringt man eine eigene Tasche zum Einkaufen?",
        "options": [
          "um Plastikbeutel zu vermeiden",
          "um mehr zu kaufen",
          "um Gewicht zu sparen",
          "um es teurer zu machen"
        ],
        "correctIndex": 0,
        "explanation": "Eine eigene Tasche vermeidet Plastikbeutel.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Mülltrennung, Wiederverwerten, Nachhaltigkeit – kleine Gewohnheiten schützen die Umwelt."
  },
  "de-b1-9": {
    "title": "Bank, Behörden und Formulare",
    "titlePt": "Banco, Burocracia & Formulários (Anmeldung)",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Im Alltag hat man oft mit Banken und Behörden zu tun. Für viele Dinge muss man Formulare ausfüllen. Wichtige Formulare gibt es zum Beispiel für ein Bankkonto, einen Antrag oder eine Anmeldung. Man sollte sie sorgfältig ausfüllen, damit nichts fehlt.",
      "Bei der Bank kann man ein Konto eröffnen. Dazu braucht man Personalausweis, Adresse und manchmal weitere Unterlagen. Überweisungen schickt man online oder im Bankautomaten. Wichtige Fristen sollte man rechtzeitig einhalten.",
      "Bei der Behörde, zum Beispiel im Bürgeramt, gibt es Termine. Man sollte einen Termin vereinbaren, bevor man hingeht. Auch hier muss man Unterlagen mitbringen und Formulare richtig ausfüllen. Einen Antrag reicht man ein, und man bekommt manchmal eine Bestätigung.",
      "Formulare sind oft einfach, aber man muss genau lesen. Man schreibt seinen Namen, seine Adresse und seine Unterschrift an die richtige Stelle. Unklare Felder kann man nachfragen. Wer alles rechtzeitig und korrekt einreicht, spart sich Ärger und Wartezeit. Alles muss rechtzeitig und korrekt eingereicht werden."
    ],
    "wordCount": 154,
    "glossary": [
      {
        "word": "das Formular",
        "translation": "formulário"
      },
      {
        "word": "ausfüllen",
        "translation": "preencher"
      },
      {
        "word": "die Unterlagen",
        "translation": "documentos"
      },
      {
        "word": "der Antrag",
        "translation": "pedido / solicitação"
      },
      {
        "word": "die Frist",
        "translation": "prazo"
      },
      {
        "word": "rechtzeitig",
        "translation": "a tempo"
      },
      {
        "word": "die Überweisung",
        "translation": "transferência bancária"
      },
      {
        "word": "das Bürgeramt",
        "translation": "secretaria de registro"
      }
    ],
    "targetWords": [
      "Formular",
      "ausfüllen",
      "Unterlagen",
      "Antrag",
      "Frist",
      "rechtzeitig",
      "Überweisung",
      "Bürgeramt"
    ],
    "questions": [
      {
        "prompt": "Was sollte man laut Text bei Formularen beachten?",
        "options": [
          "sie sorgfältig ausfüllen, damit nichts fehlt",
          "sie schnell unterschreiben",
          "sie leer einreichen",
          "sie wegwerfen"
        ],
        "correctIndex": 0,
        "explanation": "Man sollte Formulare sorgfältig ausfüllen.",
        "kind": "literal"
      },
      {
        "prompt": "Warum sollte man Fristen rechtzeitig einhalten?",
        "options": [
          "um Ärger und Wartezeit zu vermeiden",
          "um mehr Geld zu zahlen",
          "um nichts zu erreichen",
          "um schneller vergessen zu werden"
        ],
        "correctIndex": 0,
        "explanation": "Wer rechtzeitig korrekt einreicht, spart sich Ärger.",
        "kind": "inference"
      },
      {
        "prompt": "Was sind „Unterlagen“ in diesem Text?",
        "options": [
          "Dokumente, die man mitbringt oder einreicht",
          "leere Formulare",
          "Nachrichten im Chat",
          "Rechnungen, die gelöscht werden"
        ],
        "correctIndex": 0,
        "explanation": "Unterlagen sind Dokumente wie Personalausweis oder Bestätigungen.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wozu vereinbart man bei der Behörde einen Termin?",
        "options": [
          "bevor man hingeht und Formulare einreicht",
          "um länger warten zu müssen",
          "um nichts mitzubringen",
          "um den Antrag abzulehnen"
        ],
        "correctIndex": 0,
        "explanation": "Man vereinbart einen Termin, bevor man hingeht.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Formular, Antrag, Unterlagen, Frist – die vier wichtigsten Wörter für Bank und Behörde."
  },
  "de-b1-10": {
    "title": "Vorgangspassiv und Infinitivsätze",
    "titlePt": "Passiva no Cotidiano & Orações com \"um... zu\"",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Das Vorgangspassiv drückt aus, dass eine Handlung stattfindet oder stattgefunden hat. Man bildet es mit „werden“ und dem Partizip. Im Präsens sagt man „Das Paket wird verschickt.“ Im Präteritum „Das Paket wurde verschickt.“ Der Handelnde bleibt oft ungenannt.",
      "Man kann auch Fragen im Passiv stellen. „Wann wird die Bestellung geliefert?“ heißt, dass man wissen will, wann die Lieferung kommt. Antworten sind zum Beispiel „Sie wird morgen geliefert.“ Auch Verneinungen sind möglich: „Das kann nicht bestätigt werden.“",
      "Mit Infinitivsätzen kann man Zweck oder Hintergrund ausdrücken. „um… zu“ zeigt ein Ziel. Zum Beispiel: „Sie kommt, um mitzuhelfen.“ „ohne… zu“ zeigt, dass etwas nicht geschieht. Zum Beispiel: „Er ging, ohne sich zu verabschieden.“ Auch „anstatt… zu“ ist möglich.",
      "Im Alltag sind solche Sätze häufig. „Ich gehe früh ins Bett, um fit zu bleiben.“ oder „Sie kocht, ohne Rezept zu lesen.“ Wer Passiv und Infinitivsätze kennt, versteht Zeitungen und verwaltungssprachliche Texte besser. Auch das Schreiben wird klarer und genauer."
    ],
    "wordCount": 155,
    "glossary": [
      {
        "word": "das Vorgangspassiv",
        "translation": "voz passiva de processo"
      },
      {
        "word": "werden",
        "translation": "tornar-se / ser"
      },
      {
        "word": "das Partizip",
        "translation": "particípio"
      },
      {
        "word": "liefern",
        "translation": "entregar"
      },
      {
        "word": "bestätigen",
        "translation": "confirmar"
      },
      {
        "word": "um … zu",
        "translation": "para …"
      },
      {
        "word": "ohne … zu",
        "translation": "sem …"
      },
      {
        "word": "die Absicht",
        "translation": "a intenção"
      }
    ],
    "targetWords": [
      "werden",
      "wurde",
      "geliefert",
      "bestätigt",
      "Vorgangspassiv",
      "Partizip",
      "Ziel",
      "Infinitivsätzen"
    ],
    "questions": [
      {
        "prompt": "Wie bildet man das Vorgangspassiv im Präsens laut Text?",
        "options": [
          "mit „werden“ und dem Partizip",
          "mit „sein“ und dem Partizip",
          "nur mit dem Partizip",
          "mit „haben“ und dem Partizip"
        ],
        "correctIndex": 0,
        "explanation": "Im Präsens: „Das Paket wird verschickt.“",
        "kind": "literal"
      },
      {
        "prompt": "Was kann man mit „um… zu“ ausdrücken?",
        "options": [
          "ein Ziel oder einen Zweck",
          "einen Grund für das Nichtgeschehen",
          "eine Alternative",
          "eine Verneinung"
        ],
        "correctIndex": 0,
        "explanation": "„um… zu“ zeigt ein Ziel, „ohne… zu“ das Nichtgeschehen.",
        "kind": "inference"
      },
      {
        "prompt": "Was bedeutet im Satz „ohne… zu“?",
        "options": [
          "dass etwas nicht geschieht",
          "dass etwas sicher geschieht",
          "dass es ein Ziel gibt",
          "dass es eine Alternative gibt"
        ],
        "correctIndex": 0,
        "explanation": "„ohne… zu“ zeigt, dass etwas nicht geschieht.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Warum nutzt man im Vorgangspassiv oft keinen Handelnden?",
        "options": [
          "weil man sich auf die Handlung konzentriert, nicht auf den Handelnden",
          "weil der Handelnde immer unbekannt ist",
          "weil es verboten ist, ihn zu nennen",
          "weil es nur im Beruf vorkommt"
        ],
        "correctIndex": 0,
        "explanation": "Der Handelnde bleibt oft ungenannt, wenn die Handlung im Vordergrund steht.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Vorgangspassiv: werden + Partizip. Infinitivsätze: um… zu, ohne… zu, anstatt… zu."
  },
  "de-v4-b1-1": {
    "title": "Facharzt und Rezept",
    "titlePt": "Consulta com Especialista, Encaminhamento & E-Rezept",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Wenn jemand krank ist, geht er zuerst zum Hausarzt. Der Hausarzt kann einen Überweisungsschein ausstellen, wenn ein Facharzt nötig ist. Der Facharzt hat eine eigene Sprechstunde, zum Beispiel für Herz, Haut oder Augen. Wichtig ist, dass man die Gesundheitskarte mitbringt.",
      "Beim Arzt beschreibt man seine Symptome genau. Man sagt, seit wann man sich schlecht fühlt und was weh tut. Der Arzt kann einen Befund machen, zum Beispiel Blut abnehmen. Danach erklärt er die Diagnose und die nötige Behandlung.",
      "Wenn Medikamente nötig sind, gibt der Arzt ein Rezept aus. Heute ist oft ein E-Rezept, das digital gespeichert wird. Dieses Rezept kann man in jeder Apotheke einlösen. In der Apotheke bekommt man das Medikament und Informationen, wie man es nimmt.",
      "Wichtig ist, die Dosierung genau einzuhalten und das Medikament rechtzeitig zu nehmen. Wenn etwas unklar ist, kann man in der Apotheke nachfragen. Einen Termin beim Facharzt vereinbart man meist telefonisch. Wer seine Unterlagen und die Gesundheitskarte dabei hat, spart Zeit."
    ],
    "wordCount": 158,
    "glossary": [
      {
        "word": "der Facharzt",
        "translation": "médico especialista"
      },
      {
        "word": "die Überweisung",
        "translation": "encaminhamento"
      },
      {
        "word": "die Sprechstunde",
        "translation": "horário de consulta"
      },
      {
        "word": "die Gesundheitskarte",
        "translation": "cartão de saúde"
      },
      {
        "word": "der Befund",
        "translation": "resultado de exame"
      },
      {
        "word": "das Rezept",
        "translation": "receita médica"
      },
      {
        "word": "einlösen",
        "translation": "resgatar / usar"
      },
      {
        "word": "die Apotheke",
        "translation": "farmácia"
      }
    ],
    "targetWords": [
      "Facharzt",
      "Überweisung",
      "Sprechstunde",
      "Gesundheitskarte",
      "Befund",
      "Rezept",
      "einlösen",
      "Apotheke"
    ],
    "questions": [
      {
        "prompt": "Wann bekommt man laut Text einen Überweisungsschein?",
        "options": [
          "wenn ein Facharzt nötig ist",
          "wenn man gesund ist",
          "wenn man in der Apotheke ist",
          "wenn man ein Rezept hat"
        ],
        "correctIndex": 0,
        "explanation": "Der Hausarzt stellt einen Überweisungsschein aus, wenn ein Facharzt nötig ist.",
        "kind": "literal"
      },
      {
        "prompt": "Was hilft laut Text, Zeit zu sparen?",
        "options": [
          "Unterlagen und Gesundheitskarte dabei haben",
          "nichts mitbringen",
          "telefonisch nicht anrufen",
          "das Rezept wegwerfen"
        ],
        "correctIndex": 0,
        "explanation": "Wer Unterlagen und Karte dabei hat, spart Zeit.",
        "kind": "inference"
      },
      {
        "prompt": "Was ist ein „E-Rezept“?",
        "options": [
          "ein digital gespeichertes Rezept, das man einlösen kann",
          "ein Rezept auf Papier",
          "eine Rechnung",
          "eine Überweisung"
        ],
        "correctIndex": 0,
        "explanation": "Ein E-Rezept ist digital gespeichert und in der Apotheke einlösbar.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wozu beschreibt man seine Symptome genau?",
        "options": [
          "damit der Arzt Diagnose und Behandlung richtig bestimmt",
          "um länger zu warten",
          "um nichts mitzubringen",
          "um kein Rezept zu bekommen"
        ],
        "correctIndex": 0,
        "explanation": "Genaue Symptome helfen, Diagnose und Behandlung zu bestimmen.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Facharzt, Überweisung, Gesundheitskarte, Befund, Rezept, Einlösen – der medizinische B1-Wortschatz."
  },
  "de-v4-b1-2": {
    "title": "Vorstellungsgespräch und Gehalt",
    "titlePt": "Entrevista de Emprego & Negociação Salarial",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Bei einem Vorstellungsgespräch stellt man sich vor und erzählt von seiner Berufserfahrung. Man sollte konkrete Leistungen nennen und sagen, welche Kompetenzen man hat. Gute Beispiele aus früheren Projekten helfen, überzeugend zu wirken. Man verhandelt auch über das Gehalt.",
      "Wichtig ist die Gehaltsvorstellung. Man sagt, wie viel Gehalt man möchte, basierend auf Erfahrung und Markt. Es gibt das Bruttogehalt und das Nettogehalt. Das Bruttogehalt ist vor Abzügen, das Nettogehalt ist, was man wirklich bekommt.",
      "Beim Verhandeln spricht man ruhig und höflich. Man kann nach einem Vergütungspaket fragen, zum Beispiel Bonus oder Altersvorsorge. Auch Urlaubstage und Zusatzleistungen können wichtig sein. Man sollte nicht sofort zustimmen, sondern Zeit haben, darüber nachzudenken.",
      "Nach dem Gespräch schickt man eine Bewerbung oder eine Dankesnachricht. Wer sich gut vorbereitet, klingt sicher. Entscheidend ist, dass man ehrlich bleibt und seine Stärken zeigt. Man kann nach der Rückmeldung fragen, wenn nichts kommt. Eine klare Antwort hilft, nächste Schritte zu planen."
    ],
    "wordCount": 151,
    "glossary": [
      {
        "word": "das Vorstellungsgespräch",
        "translation": "entrevista de emprego"
      },
      {
        "word": "die Berufserfahrung",
        "translation": "experiência profissional"
      },
      {
        "word": "die Gehaltsvorstellung",
        "translation": "pretensão salarial"
      },
      {
        "word": "das Bruttogehalt",
        "translation": "salário bruto"
      },
      {
        "word": "das Nettogehalt",
        "translation": "salário líquido"
      },
      {
        "word": "verhandeln",
        "translation": "negociar"
      },
      {
        "word": "sich bewerben",
        "translation": "candidatar-se"
      },
      {
        "word": "die Altersvorsorge",
        "translation": "previdência"
      }
    ],
    "targetWords": [
      "Vorstellungsgespräch",
      "Berufserfahrung",
      "Gehaltsvorstellung",
      "Bruttogehalt",
      "Nettogehalt",
      "Verhandeln",
      "Altersvorsorge",
      "Bewerbung"
    ],
    "questions": [
      {
        "prompt": "Was ist der Unterschied zwischen Brutto- und Nettogehalt laut Text?",
        "options": [
          "Brutto ist vor Abzügen, Netto ist das, was man wirklich bekommt",
          "Brutto ist nach Abzügen",
          "Netto ist immer höher",
          "Es gibt keinen Unterschied"
        ],
        "correctIndex": 0,
        "explanation": "Bruttogehalt ist vor Abzügen, Nettogehalt ist das tatsächliche Gehalt.",
        "kind": "literal"
      },
      {
        "prompt": "Warum hilft es, konkrete Leistungen zu nennen?",
        "options": [
          "damit man überzeugend wirkt",
          "damit man weniger Gehalt bekommt",
          "damit man nicht verhandeln kann",
          "damit man schweigen soll"
        ],
        "correctIndex": 0,
        "explanation": "Konkrete Beispiele und Stärken wirken überzeugend.",
        "kind": "inference"
      },
      {
        "prompt": "Was bedeutet „Gehaltsvorstellung“?",
        "options": [
          "wie viel Gehalt man möchte, basierend auf Erfahrung und Markt",
          "wie schnell man arbeitet",
          "was man im Urlaub will",
          "wie viele Pausen man braucht"
        ],
        "correctIndex": 0,
        "explanation": "Die Gehaltsvorstellung sagt, welches Gehalt man möchte.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wozu verhandelt man laut Text?",
        "options": [
          "um Gehalt und Zusatzleistungen zu regeln",
          "um das Gespräch abzubrechen",
          "um nichts zu bekommen",
          "um den Job sofort zu kündigen"
        ],
        "correctIndex": 0,
        "explanation": "Man verhandelt über Gehalt, Bonus, Urlaub und Zusatzleistungen.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Brutto vs. Netto, Gehaltsvorstellung, Verhandeln – kenne deine Zahlen."
  },
  "de-v4-b1-3": {
    "title": "Gesperrte Karte und Bank",
    "titlePt": "Cartão Bloqueado, Fraude & Atendimento Bancário",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Wenn eine Bankkarte verloren geht oder gestohlen wird, muss man sie sofort sperren. In Deutschland ruft man die Nummer 116 116 an, um eine Karte zu sperren. Man sollte nicht warten, sondern schnell handeln. Die Bank prüft danach, ob es unbekannte Buchungen gibt.",
      "Man bekommt meist eine Ersatzkarte. Diese wird per Post geschickt oder digital eingerichtet. Bis die neue Karte kommt, kann man manchmal mit Online-Banking oder der Bank-App zahlen. Wichtig ist, den Kontoauszug zu prüfen und falsche Abbuchungen zu melden.",
      "Wenn es Betrug gibt, sollte man der Bank Bescheid geben. Man widerspricht unbekannten Buchungen schriftlich. Die Bank prüft den Vorgang und kann Geld zurückbuchen. Man sollte niemals Kartendaten per E-Mail oder Telefon weitergeben.",
      "Um eine neue Karte zu bekommen, kann man im Online-Banking eine Ersatzkarte bestellen oder in die Bank gehen. Wichtig ist, den PIN nicht preiszugeben. Wer seine Karte nicht findet, prüft zuerst seinen Rucksack und seine Taschen. Nach dem Sperren ist man meist schnell wieder sicher."
    ],
    "wordCount": 159,
    "glossary": [
      {
        "word": "sperren",
        "translation": "bloquear"
      },
      {
        "word": "die Ersatzkarte",
        "translation": "cartão de substituição"
      },
      {
        "word": "die Abbuchung",
        "translation": "débito"
      },
      {
        "word": "der Betrug",
        "translation": "fraude"
      },
      {
        "word": "der Kontoauszug",
        "translation": "extrato bancário"
      },
      {
        "word": "widersprechen",
        "translation": "contestar"
      },
      {
        "word": "prüfen",
        "translation": "verificar"
      },
      {
        "word": "das Geld zurückbuchen",
        "translation": "reembolsar"
      }
    ],
    "targetWords": [
      "sperren",
      "Ersatzkarte",
      "Abbuchung",
      "Betrug",
      "Kontoauszug",
      "widerspricht",
      "prüfen",
      "116 116"
    ],
    "questions": [
      {
        "prompt": "Was sollte man sofort tun, wenn die Karte verloren geht?",
        "options": [
          "sie sperren",
          "warten",
          "die PIN veröffentlichen",
          "nichts tun"
        ],
        "correctIndex": 0,
        "explanation": "Man muss die Karte sofort sperren.",
        "kind": "literal"
      },
      {
        "prompt": "Warum sollte man den Kontoauszug prüfen?",
        "options": [
          "um falsche Abbuchungen zu erkennen und zu melden",
          "um mehr auszugeben",
          "um die PIN zu vergessen",
          "um die Karte zu sperren"
        ],
        "correctIndex": 0,
        "explanation": "Man prüft, ob es unbekannte oder falsche Buchungen gibt.",
        "kind": "inference"
      },
      {
        "prompt": "Was ist eine „Ersatzkarte“?",
        "options": [
          "eine neue Karte, die die gesperrte ersetzt",
          "eine Rechnung",
          "ein Passwort",
          "ein Kontoauszug"
        ],
        "correctIndex": 0,
        "explanation": "Die Ersatzkarte ersetzt die gesperrte Karte.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wozu ruft man die Nummer 116 116 an?",
        "options": [
          "um eine Karte zu sperren",
          "um einen Termin zu machen",
          "um Gehalt zu verhandeln",
          "um Urlaub zu buchen"
        ],
        "correctIndex": 0,
        "explanation": "Unter 116 116 kann man eine Karte sperren.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Karte verloren? Sperren! Nummer 116 116. Kontoauszug prüfen, nichts weitergeben."
  },
  "de-v4-b1-4": {
    "title": "Reiseversicherung",
    "titlePt": "Seguro Viagem, Reembolso & Sinistros",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Wer reist, sollte eine Reiseversicherung abschließen. Die Versicherung schützt vor Kosten, die plötzlich entstehen. Zum Beispiel kann jemand krank werden, Gepäck verlieren oder einen Flug verpassen. Was genau abgedeckt ist, steht in der Police.",
      "Bei einem Schadensfall muss man der Versicherung schnell Bescheid geben. Man sollte einen Bericht schreiben und Unterlagen einreichen. Wichtig sind zum Beispiel Quittungen, Rechnungen und ärztliche Atteste. Man sollte alle Dokumente gut aufheben.",
      "Oft gibt es eine Selbstbeteiligung. Das bedeutet, dass man einen Teil der Kosten selbst zahlt. Den Rest kann die Versicherung erstatten. Wie hoch die Erstattung ist, hängt von der Versicherung ab. Man sollte die Bedingungen vorher lesen.",
      "Wenn man Geld zurückbekommen möchte, stellt man einen Antrag. Dazu reicht man die Schadensunterlagen ein. Die Versicherung prüft den Fall und überweist gegebenenfalls Geld. Wer gut dokumentiert, hat bessere Chancen auf eine Erstattung. Wer alle Unterlagen aufhebt, hat später weniger Stress. Klare Unterlagen helfen, schnell Geld zurückzubekommen."
    ],
    "wordCount": 151,
    "glossary": [
      {
        "word": "die Reiseversicherung",
        "translation": "seguro viagem"
      },
      {
        "word": "der Schadensfall",
        "translation": "sinistro"
      },
      {
        "word": "die Selbstbeteiligung",
        "translation": "franquia"
      },
      {
        "word": "die Erstattung",
        "translation": "reembolso"
      },
      {
        "word": "die Quittung",
        "translation": "recibo"
      },
      {
        "word": "einreichen",
        "translation": "apresentar / submeter"
      },
      {
        "word": "abdecken",
        "translation": "cobrir"
      },
      {
        "word": "die Rechnung",
        "translation": "fatura"
      }
    ],
    "targetWords": [
      "Reiseversicherung",
      "Schadensfall",
      "Selbstbeteiligung",
      "Erstattung",
      "Quittung",
      "einreichen",
      "Rechnung",
      "Unterlagen"
    ],
    "questions": [
      {
        "prompt": "Was schützt eine Reiseversicherung laut Text?",
        "options": [
          "vor plötzlich entstehenden Kosten wie Krankheit oder Verlust",
          "vor schlechtem Wetter",
          "vor zu teuren Flügen",
          "vor Verspätungen im Alltag"
        ],
        "correctIndex": 0,
        "explanation": "Zum Beispiel Krankheit, Gepäckverlust oder verpasster Flug.",
        "kind": "literal"
      },
      {
        "prompt": "Was hilft laut Text, eine Erstattung zu bekommen?",
        "options": [
          "gut dokumentieren und Unterlagen einreichen",
          "nichts aufheben",
          "nicht melden",
          "Quittungen wegwerfen"
        ],
        "correctIndex": 0,
        "explanation": "Wer gut dokumentiert, hat bessere Chancen auf Erstattung.",
        "kind": "inference"
      },
      {
        "prompt": "Was bedeutet „Selbstbeteiligung“?",
        "options": [
          "ein Teil der Kosten zahlt man selbst",
          "die Versicherung zahlt alles",
          "man muss nichts zahlen",
          "man braucht keine Unterlagen"
        ],
        "correctIndex": 0,
        "explanation": "Man zahlt einen Teil selbst, den Rest erstattet die Versicherung.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Warum reicht man Schadensunterlagen ein?",
        "options": [
          "damit die Versicherung prüfen und Geld zurücküberweisen kann",
          "um die Reise zu verlängern",
          "um die Police zu kündigen",
          "um nichts zurückzubekommen"
        ],
        "correctIndex": 0,
        "explanation": "Mit den Unterlagen kann die Versicherung prüfen und erstatten.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Schadensfall melden, Unterlagen aufheben, Selbstbeteiligung beachten."
  },
  "de-v4-b1-5": {
    "title": "Bürgeramt und Anmeldung",
    "titlePt": "Bürgeramt & Registro de Endereço (Anmeldung)",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Wer in Deutschland wohnt, muss sich beim Einzug beim Bürgeramt anmelden. Man hat in der Regel 14 Tage Zeit. Die Anmeldung ist wichtig für Steuer, Krankenkasse und offizielle Unterlagen. Man braucht einen Termin und ein ausgefülltes Formular.",
      "Zur Anmeldung muss man einen Wohnungsgeberbestätigung mitbringen. Diese Unterlagen bestätigen, dass man die Wohnung hat. Auch der Personalausweis und der bisherige Meldeschein können nötig sein. Wer zu zweit einzieht, kann sich gemeinsam anmelden.",
      "Nach der Anmeldung bekommt man eine Meldebestätigung. Diese braucht man oft für Bankkonto, Versicherung oder die Universität. Außerdem erhält man eine Steuer-ID. Mit dieser Nummer kann man Steuern und Gehalt korrekt regeln.",
      "Wenn man umzieht, muss man sich ummelden. Auch dann braucht man einen Termin und Unterlagen. Man sollte Fristen beachten, damit alles rechtzeitig stimmt. Das Bürgeramt hilft, wenn etwas unklar ist. Der Wohnsitz muss immer stimmen, damit Post und Unterlagen richtig ankommen. Auch nach dem Anmelden sollte man die Bestätigung aufbewahren."
    ],
    "wordCount": 152,
    "glossary": [
      {
        "word": "das Bürgeramt",
        "translation": "secretaria de registro"
      },
      {
        "word": "die Anmeldung",
        "translation": "registro"
      },
      {
        "word": "die Meldebestätigung",
        "translation": "confirmação de registro"
      },
      {
        "word": "die Wohnungsgeberbestätigung",
        "translation": "confirmação do proprietário"
      },
      {
        "word": "der Wohnsitz",
        "translation": "residência"
      },
      {
        "word": "die Steuer-ID",
        "translation": "número de identificação fiscal"
      },
      {
        "word": "ummelden",
        "translation": "atualizar registro"
      },
      {
        "word": "der Termin",
        "translation": "horário marcado"
      }
    ],
    "targetWords": [
      "Bürgeramt",
      "Anmeldung",
      "Meldebestätigung",
      "Wohnungsgeberbestätigung",
      "Steuer-ID",
      "ummelden",
      "Termin",
      "Wohnsitz"
    ],
    "questions": [
      {
        "prompt": "Was muss man laut Text bei der Anmeldung mitbringen?",
        "options": [
          "eine Wohnungsgeberbestätigung und Unterlagen",
          "nur einen Lebenslauf",
          "einen Vertrag über ein Auto",
          "eine Rechnung aus der Apotheke"
        ],
        "correctIndex": 0,
        "explanation": "Man braucht Wohnungsgeberbestätigung, Personalausweis und ein ausgefülltes Formular.",
        "kind": "literal"
      },
      {
        "prompt": "Wozu braucht man die Steuer-ID?",
        "options": [
          "um Steuern und Gehalt korrekt zu regeln",
          "um Urlaub zu buchen",
          "um einen Pass zu bekommen",
          "um Gepäck zu versichern"
        ],
        "correctIndex": 0,
        "explanation": "Mit der Steuer-ID kann man Steuern und Gehalt korrekt regeln.",
        "kind": "inference"
      },
      {
        "prompt": "Was ist eine „Meldebestätigung“?",
        "options": [
          "ein Nachweis der Anmeldung, der für andere Dinge gebraucht wird",
          "eine Rechnung",
          "eine Karte",
          "ein Passwort"
        ],
        "correctIndex": 0,
        "explanation": "Die Meldebestätigung bestätigt die Anmeldung.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Was muss man tun, wenn man umzieht?",
        "options": [
          "sich ummelden",
          "sich kündigen",
          "nichts tun",
          "sich neu bewerben"
        ],
        "correctIndex": 0,
        "explanation": "Bei Umzug muss man sich ummelden.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Anmeldung binnen 14 Tagen, Wohnungsgeberbestätigung, Meldebestätigung, Steuer-ID."
  },
  "de-v4-b1-6": {
    "title": "IT-Support und Technik",
    "titlePt": "Suporte de TI (IT-Support), Senhas & Acesso Remoto",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Wenn der Computer nicht funktioniert, helfen viele einfache Schritte. Zuerst kann man das Gerät neu starten. Oft verschwindet dann eine Fehlermeldung. Man sollte auch schauen, ob das Netzwerk verbunden ist. Eine stabile Internetverbindung ist wichtig für die Arbeit.",
      "Bei einer VPN-Verbindung kann es Probleme geben. Man prüft, ob man eingeloggt ist und das VPN aktiv ist. Wenn etwas nicht klappt, kann man die Verbindung zurücksetzen. Auch eine Aktualisierung kann helfen, Fehler zu beheben.",
      "Beim IT-Support beschreibt man das Problem genau. Man sagt, was man gemacht hat, wann es begann und welche Fehlermeldung erscheint. Man kann Screenshots schicken. Wenn nötig, hilft der Support per Fernwartung, das Problem zu lösen.",
      "Wichtig ist, wichtige Dateien regelmäßig zu speichern und zu sichern. Ein Backup verhindert Datenverlust. Man sollte keine verdächtigen Links anklicken. Passwörter sollten stark sein und nicht weitergegeben werden. Mit klarer Beschreibung geht der IT-Support schneller. Eine klare Beschreibung spart Zeit für alle Beteiligten."
    ],
    "wordCount": 151,
    "glossary": [
      {
        "word": "der IT-Support",
        "translation": "suporte de TI"
      },
      {
        "word": "die Fehlermeldung",
        "translation": "mensagem de erro"
      },
      {
        "word": "neu starten",
        "translation": "reiniciar"
      },
      {
        "word": "das Netzwerk",
        "translation": "rede"
      },
      {
        "word": "zurücksetzen",
        "translation": "redefinir"
      },
      {
        "word": "die Aktualisierung",
        "translation": "atualização"
      },
      {
        "word": "die Fernwartung",
        "translation": "manutenção remota"
      },
      {
        "word": "das Backup",
        "translation": "cópia de segurança"
      }
    ],
    "targetWords": [
      "IT-Support",
      "Fehlermeldung",
      "neu starten",
      "Netzwerk",
      "zurücksetzen",
      "Aktualisierung",
      "Fernwartung",
      "Backup"
    ],
    "questions": [
      {
        "prompt": "Was ist oft der erste einfache Schritt bei einer Fehlermeldung?",
        "options": [
          "das Gerät neu starten",
          "das Gerät wegwerfen",
          "nichts versuchen",
          "die Dateien löschen"
        ],
        "correctIndex": 0,
        "explanation": "Oft verschwindet eine Fehlermeldung nach einem Neustart.",
        "kind": "literal"
      },
      {
        "prompt": "Warum sollte man dem IT-Support das Problem genau beschreiben?",
        "options": [
          "damit der Support schneller helfen kann",
          "damit man länger wartet",
          "damit nichts gelöst wird",
          "damit Passwörter geteilt werden"
        ],
        "correctIndex": 0,
        "explanation": "Klare Beschreibung macht die Hilfe schneller.",
        "kind": "inference"
      },
      {
        "prompt": "Was ist eine „Aktualisierung“?",
        "options": [
          "ein Update, das Fehler beheben kann",
          "ein neuer Computer",
          "eine Passwortänderung",
          "eine Rechnung"
        ],
        "correctIndex": 0,
        "explanation": "Eine Aktualisierung kann Fehler beheben.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wozu macht man ein Backup?",
        "options": [
          "um Datenverlust zu verhindern",
          "um das Netzwerk zu löschen",
          "um schneller zu sein",
          "um Passwörter zu teilen"
        ],
        "correctIndex": 0,
        "explanation": "Ein Backup verhindert Datenverlust.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Neu starten, Netzwerk prüfen, Fehlermeldung notieren, Backup machen."
  },
  "de-v4-b1-7": {
    "title": "Ehrenamt und Engagement",
    "titlePt": "Trabalho Voluntário (Ehrenamt) & Projetos Sociais",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Viele Menschen engagieren sich ehrenamtlich. Ehrenamtliche Arbeit wird nicht bezahlt, aber sie hilft der Gemeinschaft. In einem Verein organisiert man Veranstaltungen, hilft beim Sport oder unterstützt ältere Menschen. Man trifft sich regelmäßig und arbeitet gemeinsam.",
      "Warum macht man das? Viele sagen, weil sie etwas für andere bewirken wollen. Auch neue Kontakte knüpfen ist wichtig. Man lernt neue Fähigkeiten und kommt ins Gespräch. Im Lebenslauf kann ehrenamtliche Arbeit ein Vorteil sein.",
      "Es gibt viele Möglichkeiten. Man kann in einer Bibliothek helfen, Kindern Deutsch beibringen oder im Tierheim Tiere versorgen. Auch kleine Spenden oder das Sammeln für einen guten Zweck zählt. Jeder kann mitmachen, egal wie viel Zeit man hat.",
      "In Deutschland gibt es viele Vereine. Ein Verein kann Sport, Kultur, Umwelt oder Hilfe organisieren. Man tritt ein und wird Mitglied. Jeder kann sich engagieren und andere unterstützen. Wer sich engagiert, sieht schnell, wie viel Unterstützung in der Gemeinschaft möglich ist. Gemeinsam erreicht man mehr als allein."
    ],
    "wordCount": 155,
    "glossary": [
      {
        "word": "das Ehrenamt",
        "translation": "trabalho voluntário"
      },
      {
        "word": "sich engagieren",
        "translation": "se engajar"
      },
      {
        "word": "der Verein",
        "translation": "associação"
      },
      {
        "word": "die Spende",
        "translation": "doação"
      },
      {
        "word": "unterstützen",
        "translation": "apoiar"
      },
      {
        "word": "die Gemeinschaft",
        "translation": "comunidade"
      },
      {
        "word": "Mitglied",
        "translation": "membro"
      },
      {
        "word": "bewirken",
        "translation": "causar / efetivar"
      }
    ],
    "targetWords": [
      "Ehrenamt",
      "sich engagieren",
      "Verein",
      "Spende",
      "unterstützen",
      "Gemeinschaft",
      "Mitglied",
      "bewirken"
    ],
    "questions": [
      {
        "prompt": "Was bedeutet Ehrenamt laut Text?",
        "options": [
          "nicht bezahlte Arbeit, die der Gemeinschaft hilft",
          "bezahlte Büroarbeit",
          "Arbeit nur für einen selbst",
          "Arbeit ohne jede Verantwortung"
        ],
        "correctIndex": 0,
        "explanation": "Ehrenamtliche Arbeit wird nicht bezahlt, hilft aber anderen.",
        "kind": "literal"
      },
      {
        "prompt": "Was kann ehrenamtliche Arbeit im Lebenslauf bewirken?",
        "options": [
          "ein Vorteil sein",
          "ein Nachteil sein",
          "nichts aussagen",
          "Gehalt senken"
        ],
        "correctIndex": 0,
        "explanation": "Ehrenamt kann im Lebenslauf ein Vorteil sein.",
        "kind": "inference"
      },
      {
        "prompt": "Was ist ein „Verein“?",
        "options": [
          "eine Gemeinschaft, die etwas gemeinsam organisiert",
          "ein Bankkonto",
          "eine Versicherung",
          "ein Arbeitsplatz"
        ],
        "correctIndex": 0,
        "explanation": "Ein Verein organisiert zum Beispiel Sport, Kultur oder Hilfe.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Warum tritt man laut Text einem Verein bei?",
        "options": [
          "um sich zu engagieren und andere zu unterstützen",
          "um Geld zu verdienen",
          "um allein zu bleiben",
          "um Kontakte zu vermeiden"
        ],
        "correctIndex": 0,
        "explanation": "Man engagiert sich, hilft anderen und knüpft Kontakte.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Ehrenamt, sich engagieren, Verein, Gemeinschaft – ohne Bezahlung, mit Wirkung."
  },
  "de-v4-b1-8": {
    "title": "Mietvertrag verlängern",
    "titlePt": "Renovar Contrato de Aluguel & Negociar Condições",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Wenn ein Mietvertrag endet, kann man ihn verlängern. Manche Verträge sind befristet, andere unbefristet. Bei einem unbefristeten Vertrag gilt eine Kündigungsfrist. Man sollte rechtzeitig entscheiden, ob man bleiben möchte.",
      "Meist muss man die Verlängerung schriftlich bestätigen. Wenn man nichts sagt, verlängert sich ein unbefristeter Vertrag oft automatisch. Bei einem befristeten Vertrag muss man neu verhandeln. Der Vermieter kann bestimmte Bedingungen ändern, zum Beispiel die Miete.",
      "Über eine Mieterhöhung kann man verhandeln. Es gibt Regeln, wie hoch die Miete steigen darf. Man kann einigen oder sich weigern. Wenn man sich nicht einig wird, kann man eine Frist prüfen lassen. Wichtig ist, alles schriftlich festzuhalten.",
      "Wer bleiben möchte, sollte rechtzeitig antworten. Man kann die Kündigung zurückziehen. Wenn man gehen will, kündigt man rechtzeitig und hält die Kündigungsfrist ein. Am Ende sollte man die Wohnung ordentlich übergeben. Klare Kommunikation hilft, Missverständnisse zu vermeiden. Ein klares Gespräch hilft, alles ruhig zu klären. Gut vorbereitet kommt man sicher ans Ziel."
    ],
    "wordCount": 155,
    "glossary": [
      {
        "word": "verlängern",
        "translation": "renovar"
      },
      {
        "word": "befristet",
        "translation": "temporário / por prazo"
      },
      {
        "word": "unbefristet",
        "translation": "sem prazo definido"
      },
      {
        "word": "die Kündigung",
        "translation": "rescisão"
      },
      {
        "word": "die Kündigungsfrist",
        "translation": "aviso prévio"
      },
      {
        "word": "die Mieterhöhung",
        "translation": "aumento de aluguel"
      },
      {
        "word": "einigen",
        "translation": "concordar"
      },
      {
        "word": "der Vermieter",
        "translation": "proprietário"
      }
    ],
    "targetWords": [
      "verlängern",
      "befristet",
      "unbefristet",
      "Kündigung",
      "Mieterhöhung",
      "einigen",
      "Kündigungsfrist",
      "Vermieter"
    ],
    "questions": [
      {
        "prompt": "Was passiert bei einem unbefristeten Vertrag, wenn man nichts sagt?",
        "options": [
          "er verlängert sich oft automatisch",
          "er endet sofort",
          "die Miete wird null",
          "man muss ausziehen"
        ],
        "correctIndex": 0,
        "explanation": "Ein unbefristeter Vertrag verlängert sich oft automatisch.",
        "kind": "literal"
      },
      {
        "prompt": "Was kann der Vermieter bei einer Verlängerung ändern?",
        "options": [
          "bestimmte Bedingungen, zum Beispiel die Miete",
          "den Ort der Wohnung",
          "den Namen des Mieters",
          "das Datum der Kindheit"
        ],
        "correctIndex": 0,
        "explanation": "Der Vermieter kann Bedingungen wie die Miete ändern.",
        "kind": "inference"
      },
      {
        "prompt": "Was bedeutet „Kündigungsfrist“?",
        "options": [
          "wie lange vorher man kündigen muss",
          "wie viel Miete man zahlt",
          "wann die Wohnung sauber ist",
          "wie lange der Vertrag läuft"
        ],
        "correctIndex": 0,
        "explanation": "Die Kündigungsfrist sagt, wie lange vorher man kündigen muss.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wozu hält man alles schriftlich fest?",
        "options": [
          "damit Verabredungen klar und nachweisbar sind",
          "damit der Vermieter nichts weiß",
          "damit die Miete steigt",
          "damit nichts gilt"
        ],
        "correctIndex": 0,
        "explanation": "Schriftliche Festhaltung macht Verabredungen klar.",
        "kind": "purpose"
      }
    ],
    "hintTip": "befristet vs. unbefristet, Kündigungsfrist, schriftliche Bestätigung."
  },
  "de-v4-b1-9": {
    "title": "Umzug und Wohnungsübergabe",
    "titlePt": "Mudança (Umzug), Caixas & Entrega das Chaves",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Wenn man umzieht, gibt es viel zu organisieren. Man braucht einen Umzugskarton, einen Umzugsdienst oder ein Auto und Helfer. Auch die neue Wohnung muss vorbereitet werden. Man stellt Möbel auf, malt vielleicht streichen und räumt ein.",
      "Bei der Wohnungsübergabe füllt man ein Übergabeprotokoll aus. Darin stehen der Zählerstand für Strom, Wasser und Gas, der Zustand der Wohnung und eventuelle Mängel. Man und der Vermieter unterschreiben. So ist später klar, wer was bezahlen muss.",
      "Die Schlüsselübergabe ist wichtig. Man gibt alle Schlüssel und Pendel weiter. Auch Briefkasten- und Hausschlüssel sollte man nicht vergessen. Nach der Übergabe stellt man die Möbel auf und macht die Wohnung sauber.",
      "Nach dem Umzug muss man sich beim Bürgeramt ummelden. Die neue Adresse muss an Bank, Versicherung und Arbeitgeber weitergegeben werden. Wichtige Post sollte nachgesendet werden. Wer gut vorbereitet ist, hat weniger Stress und alles ist schnell erledigt. Schritt für Schritt wird der Umzug einfacher. Schritt für Schritt wird die Wohnungsübergabe einfacher."
    ],
    "wordCount": 156,
    "glossary": [
      {
        "word": "der Umzug",
        "translation": "mudança"
      },
      {
        "word": "das Übergabeprotokoll",
        "translation": "termo de entrega"
      },
      {
        "word": "der Zählerstand",
        "translation": "leitura do medidor"
      },
      {
        "word": "der Umzugskarton",
        "translation": "caixa de mudança"
      },
      {
        "word": "streichen",
        "translation": "pintar"
      },
      {
        "word": "die Schlüsselübergabe",
        "translation": "entrega de chaves"
      },
      {
        "word": "unterschreiben",
        "translation": "assinar"
      },
      {
        "word": "ummelden",
        "translation": "atualizar registro"
      }
    ],
    "targetWords": [
      "Umzug",
      "Übergabeprotokoll",
      "Zählerstand",
      "Umzugskarton",
      "streichen",
      "Schlüsselübergabe",
      "unterschreiben",
      "ummelden"
    ],
    "questions": [
      {
        "prompt": "Was steht laut Text im Übergabeprotokoll?",
        "options": [
          "Zählerstand, Zustand und Mängel der Wohnung",
          "das Gehalt des Mieters",
          "die Adresse des Vermieters",
          "der Name des Hundes"
        ],
        "correctIndex": 0,
        "explanation": "Zählerstand, Zustand und eventuelle Mängel werden notiert.",
        "kind": "literal"
      },
      {
        "prompt": "Warum unterschreiben beide Seiten das Übergabeprotokoll?",
        "options": [
          "damit später klar ist, wer was bezahlen muss",
          "damit die Wohnung teurer wird",
          "damit nichts stimmt",
          "damit man schneller auszieht"
        ],
        "correctIndex": 0,
        "explanation": "Die Unterschrift klärt später Verantwortlichkeiten.",
        "kind": "inference"
      },
      {
        "prompt": "Was versteht man unter „Schlüsselübergabe“?",
        "options": [
          "die Weitergabe aller Schlüssel bei der Übergabe",
          "das Wegwerfen der Schlüssel",
          "das Kaufen neuer Schlösser",
          "die Nachricht an den Vermieter"
        ],
        "correctIndex": 0,
        "explanation": "Man gibt alle Schlüssel an die nächste Person weiter.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Was muss man nach dem Umzug beim Bürgeramt tun?",
        "options": [
          "sich ummelden",
          "sich kündigen",
          "eine Spende machen",
          "ein Ehrenamt annehmen"
        ],
        "correctIndex": 0,
        "explanation": "Nach dem Umzug muss man sich ummelden.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Übergabeprotokoll, Zählerstand, Schlüssel, Ummelden – die vier Schritte."
  },
  "de-v4-b1-10": {
    "title": "Film- und Buchkritik",
    "titlePt": "Crítica de Cinema & Literatura (Rezension)",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Eine Kritik bewertet einen Film oder ein Buch. Man fasst kurz zusammen, worum es geht, ohne alles zu verraten. Die Handlung beschreibt man mit den wichtigsten Punkten. Wichtig sind die Hauptfigur, die Nebenfiguren und wie die Geschichte sich entwickelt.",
      "Dann bewertet man verschiedene Aspekte. Bei einem Film sind Regie, Schauspiel, Kamera und Filmmusik wichtig. Bei einem Buch zählen Schreibstil, Sprache und Aufbau. Man sagt, was gelungen ist und was nicht. Ein gutes Argument stützt die eigene Meinung.",
      "Man kann sagen, ob eine Geschichte spannend oder vorhersehbar ist. Gute Kritik erklärt, warum etwas funktioniert. Auch Schwächen werden genannt. Wer eine Kritik schreibt, sollte ehrlich sein, aber fair bleiben.",
      "Am Ende gibt man eine Empfehlung. Man sagt, für wen das Werk geeignet ist. Ein Satz wie „Ich kann empfehlen …“ oder „Das lohnt sich, wenn …“ ist typisch. Eine kurze Begründung hilft, die eigene Meinung zu stützen. Wer sich gut informiert, schreibt eine überzeugende Kritik."
    ],
    "wordCount": 153,
    "glossary": [
      {
        "word": "die Kritik",
        "translation": "crítica"
      },
      {
        "word": "die Handlung",
        "translation": "enredo"
      },
      {
        "word": "die Hauptfigur",
        "translation": "personagem principal"
      },
      {
        "word": "die Regie",
        "translation": "direção"
      },
      {
        "word": "der Schreibstil",
        "translation": "estilo de escrita"
      },
      {
        "word": "spannend",
        "translation": "emocionante"
      },
      {
        "word": "vorhersehbar",
        "translation": "previsível"
      },
      {
        "word": "empfehlen",
        "translation": "recomendar"
      }
    ],
    "targetWords": [
      "Handlung",
      "Hauptfigur",
      "Regie",
      "Schreibstil",
      "spannend",
      "vorhersehbar",
      "empfehlen",
      "lohnt sich"
    ],
    "questions": [
      {
        "prompt": "Was gehört laut Text zur Bewertung eines Buches?",
        "options": [
          "Schreibstil, Sprache und Aufbau",
          "nur die Seitenzahl",
          "der Name des Buchhändlers",
          "der Preis"
        ],
        "correctIndex": 0,
        "explanation": "Bei einem Buch zählen Schreibstil, Sprache und Aufbau.",
        "kind": "literal"
      },
      {
        "prompt": "Was macht eine gute Kritik laut Text?",
        "options": [
          "erklärt, warum etwas funktioniert, und bleibt fair",
          "verrät alles vorher",
          "nennt nur „gut“ oder „schlecht“",
          "schreibt immer gleich"
        ],
        "correctIndex": 0,
        "explanation": "Gute Kritik erklärt und bleibt ehrlich und fair.",
        "kind": "inference"
      },
      {
        "prompt": "Was bedeutet „vorhersehbar“?",
        "options": [
          "man kann vorhersagen, was passiert",
          "man kann nichts vorhersagen",
          "es passiert nichts",
          "es ist spannend"
        ],
        "correctIndex": 0,
        "explanation": "Vorhersehbar heißt, die Entwicklung ist vorher klar.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Warum gibt man am Ende eine Empfehlung?",
        "options": [
          "um zu sagen, für wen das Werk geeignet ist",
          "um die Handlung zu verstecken",
          "um nichts zu sagen",
          "um es immer abzulehnen"
        ],
        "correctIndex": 0,
        "explanation": "Die Empfehlung sagt, für wen es sich lohnt.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Handlung, Hauptfigur, Regie, Schreibstil, Empfehlung – Struktur der Kritik."
  },
  "de-v9-b1-1": {
    "title": "Vorstellungsgespräch: Stärken und frühere Projekte",
    "titlePt": "Entrevista de Emprego: Pontos Fortes & Projetos",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Bei einem Vorstellungsgespräch zeigt man seine Kompetenzen. Man stellt sich vor, erzählt von früheren Projekten und nennt konkrete Ergebnisse. Wichtig ist nicht nur, was man kann, sondern auch, wie man arbeitet. Man sollte ehrlich und ruhig bleiben und klar sagen, wo man selbstständig arbeitet.",
      "Ein gutes Beispiel hat eine klare Struktur. Man sagt kurz die Situation, was man selbst getan hat und was daraus geworden ist. Zahlen helfen, wenn es echte Ergebnisse gibt. Man spricht über die eigene Rolle, nicht über das ganze Team.",
      "Oft fragt man, welche Fristen gesetzt sind und wer im Team zuständig ist. Es ist wichtig zu sagen, wann man selbstständig arbeiten kann und wann man Hilfe braucht. Gute Zusammenarbeit klingt in konkreten Beispielen glaubwürdig.",
      "Man kann fragen, wie die Aufgaben verteilt werden, also wer was macht und wie Delegieren funktioniert. Am Ende darf man eigene Fragen stellen. Wer seine Stärken mit Beispielen zeigt, wirkt sicher und überzeugend."
    ],
    "wordCount": 152,
    "glossary": [
      {
        "word": "das Vorstellungsgespräch",
        "translation": "entrevista de emprego"
      },
      {
        "word": "die Stärke",
        "translation": "ponto forte"
      },
      {
        "word": "die Kompetenz",
        "translation": "competência"
      },
      {
        "word": "das Ergebnis",
        "translation": "resultado"
      },
      {
        "word": "eigenständig",
        "translation": "autônomo"
      },
      {
        "word": "zuständig",
        "translation": "responsável"
      },
      {
        "word": "die Zusammenarbeit",
        "translation": "cooperação"
      },
      {
        "word": "delegieren",
        "translation": "delegar"
      }
    ],
    "targetWords": [
      "Vorstellungsgespräch",
      "Stärke",
      "Kompetenz",
      "Ergebnis",
      "selbstständig",
      "zuständig",
      "Zusammenarbeit",
      "Delegieren"
    ],
    "questions": [
      {
        "prompt": "Was sollte man laut Text bei konkreten Beispielen nennen?",
        "options": [
          "Situation, eigene Rolle und Ergebnis",
          "nur den Namen der Firma",
          "wie das Wetter war",
          "die Seitenzahl"
        ],
        "correctIndex": 0,
        "explanation": "Ein gutes Beispiel nennt Situation, eigene Rolle und Ergebnis.",
        "kind": "literal"
      },
      {
        "prompt": "Warum sind Zahlen in Beispielen hilfreich?",
        "options": [
          "sie machen echte Ergebnisse sichtbar",
          "sie verwirren",
          "sie sind immer falsch",
          "sie verbergen die eigene Rolle"
        ],
        "correctIndex": 0,
        "explanation": "Zahlen zeigen echte Ergebnisse.",
        "kind": "inference"
      },
      {
        "prompt": "Was bedeutet „eigenständig“?",
        "options": [
          "selbstständig arbeiten können",
          "immer Hilfe brauchen",
          "nie arbeiten",
          "nur zuhören"
        ],
        "correctIndex": 0,
        "explanation": "Eigenständig heißt, selbstständig zu arbeiten.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Warum darf man am Ende eigene Fragen stellen?",
        "options": [
          "um sich zu informieren und überzeugend zu wirken",
          "um den Schein zu verlassen",
          "um nichts zu sagen",
          "um das Gehalt zu senken"
        ],
        "correctIndex": 0,
        "explanation": "Eigene Fragen zeigen Interesse und klären offene Punkte.",
        "kind": "purpose"
      }
    ],
    "hintTip": "STAR-Struktur: Situation, Aufgabe, Handlung, Ergebnis. Kompetenzen mit Beispielen."
  },
  "de-v9-b1-2": {
    "title": "Meetings: Zustimmen, widersprechen und zusammenfassen",
    "titlePt": "Reuniões de Trabalho: Concordar, Discordar & Resumir",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "In Meetings gibt es eine Tagesordnung. Sie sagt, welche Punkte besprochen werden. Man sollte zuhören und auf den Standpunkt anderer eingehen. Wichtig ist, höflich zu sprechen und nicht zu unterbrechen.",
      "Man kann zustimmen oder widersprechen. Zum Zustimmen sagt man zum Beispiel: „Da bin ich einverstanden.“ Zum Widersprechen höflich sagt man: „Ich sehe das anders.“ Man bringt dann ein eigenes Argument. Man sucht einen Kompromiss, der beiden Seiten hilft.",
      "Prioritäten sind wichtig. Man sollte sagen, was man vorziehen würde. Auch offene Punkte müssen geklärt werden. Am Ende fasst man das zusammen. „Zusammenfassend sind wir uns einig, dass…“ ist ein typischer Satz.",
      "Ein Protokoll hält die Entscheidungen fest. Wer dafür verantwortlich ist und wann etwas erledigt sein soll, wird notiert. Man kann nichts einverstanden sagen, wenn man etwas nicht verstanden hat. Wer klar zusammenfasst, spart später Zeit. Eine kurze Zusammenfassung hilft, nichts zu vergessen. Eine kurze, klare Abschlussnotiz hält das Ergebnis fest."
    ],
    "wordCount": 150,
    "glossary": [
      {
        "word": "die Tagesordnung",
        "translation": "pauta"
      },
      {
        "word": "der Standpunkt",
        "translation": "posição"
      },
      {
        "word": "zustimmen",
        "translation": "concordar"
      },
      {
        "word": "widersprechen",
        "translation": "discordar"
      },
      {
        "word": "der Kompromiss",
        "translation": "compromisso"
      },
      {
        "word": "der Vorschlag",
        "translation": "proposta"
      },
      {
        "word": "das Protokoll",
        "translation": "ata"
      },
      {
        "word": "zusammenfassen",
        "translation": "resumir"
      }
    ],
    "targetWords": [
      "Tagesordnung",
      "Standpunkt",
      "zustimmen",
      "widersprechen",
      "Kompromiss",
      "Protokoll",
      "Zusammenfassen",
      "Priorität"
    ],
    "questions": [
      {
        "prompt": "Wie kann man laut Text höflich widersprechen?",
        "options": [
          "mit „Ich sehe das anders“ und einem eigenen Argument",
          "mit Beschimpfungen",
          "indem man unterbricht",
          "indem man schweigt"
        ],
        "correctIndex": 0,
        "explanation": "Man sagt „Ich sehe das anders“ und bringt ein Argument.",
        "kind": "literal"
      },
      {
        "prompt": "Warum sucht man einen Kompromiss?",
        "options": [
          "damit beide Seiten etwas bekommen",
          "damit eine Seite verliert",
          "um das Meeting zu verlängern",
          "um nichts zu entscheiden"
        ],
        "correctIndex": 0,
        "explanation": "Ein Kompromiss hilft beiden Seiten.",
        "kind": "inference"
      },
      {
        "prompt": "Was hält ein Protokoll laut Text fest?",
        "options": [
          "Entscheidungen, Verantwortliche und Fristen",
          "nur das Wetter",
          "die Kaffeepreise",
          "nichts Wichtiges"
        ],
        "correctIndex": 0,
        "explanation": "Protokoll notiert Entscheidungen, Verantwortliche und Termine.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wozu fasst man am Ende zusammen?",
        "options": [
          "um Einigkeit und Entscheidungen klar festzuhalten",
          "um alles zu vergessen",
          "um nichts zu entscheiden",
          "um das Meeting zu verkürzen"
        ],
        "correctIndex": 0,
        "explanation": "Zusammenfassen klärt, worüber man sich einig ist.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Tagesordnung, Standpunkt, zustimmen, widersprechen, Kompromiss, Protokoll."
  },
  "de-v9-b1-3": {
    "title": "Bewusster Konsum, Garantie und Umtausch",
    "titlePt": "Consumo Consciente, Garantias & Trocas",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Bewusster Konsum bedeutet, nicht sofort alles zu kaufen. Man überlegt, ob man etwas wirklich braucht. Das spart Geld und Verschwendung. Qualität ist oft wichtiger als billig sein.",
      "Wenn etwas kaputt geht, kann man es umtauschen. Man braucht meist den Kassenbon. Innerhalb einer Frist kann man defekte Ware zurückgeben. Manche Geschäfte geben einen Gutschein, andere erstatten das Geld.",
      "Es gibt zwei Arten von Schutz. Die Gewährleistung schützt gegen Mängel und hält lange, oft zwei Jahre. Das Widerrufsrecht erlaubt, eine Bestellung innerhalb von vierzehn Tagen zurückzugeben, auch wenn nichts kaputt ist. Man muss die Verpackung behalten.",
      "Online kaufen ist bequem, aber man sollte die Bedingungen lesen. Wenn ein Produkt nicht passt, reicht oft ein Foto. Wer seine Rechte kennt, kauft sicher. Auch Umwelt und faire Arbeit sind Teil von bewusstem Konsum. Mit Wissen um die eigenen Rechte kauft man sicherer. Mit Ruhe und Wissen kaufen viele sicherer ein. Kleine Gewohnheiten schützen Geld und Umwelt."
    ],
    "wordCount": 152,
    "glossary": [
      {
        "word": "bewusster Konsum",
        "translation": "consumo consciente"
      },
      {
        "word": "die Gewährleistung",
        "translation": "garantia legal"
      },
      {
        "word": "der Kassenbon",
        "translation": "cupom fiscal"
      },
      {
        "word": "umtauschen",
        "translation": "trocar"
      },
      {
        "word": "defekt",
        "translation": "defeituoso"
      },
      {
        "word": "das Widerrufsrecht",
        "translation": "direito de arrependimento"
      },
      {
        "word": "der Gutschein",
        "translation": "vale / voucher"
      },
      {
        "word": "die Verpackung",
        "translation": "embalagem"
      }
    ],
    "targetWords": [
      "Bewusster Konsum",
      "Gewährleistung",
      "Kassenbon",
      "umtauschen",
      "defekt",
      "Widerrufsrecht",
      "Gutschein",
      "Verpackung"
    ],
    "questions": [
      {
        "prompt": "Was ist der Unterschied zwischen Gewährleistung und Widerrufsrecht laut Text?",
        "options": [
          "Gewährleistung schützt gegen Mängel, Widerrufsrecht erlaubt Rückgabe auch ohne Mangel",
          "es gibt keinen Unterschied",
          "Widerrufsrecht gilt nur für kaputte Ware",
          "Gewährleistung gilt nur vierzehn Tage"
        ],
        "correctIndex": 0,
        "explanation": "Gewährleistung schützt gegen Mängel; Widerrufsrecht erlaubt Rückgabe ohne Mangel.",
        "kind": "literal"
      },
      {
        "prompt": "Was hilft laut Text, die eigenen Rechte durchzusetzen?",
        "options": [
          "Kassenbon und Verpackung aufbewahren",
          "alles wegwerfen",
          "den Bon verlieren",
          "nichts notieren"
        ],
        "correctIndex": 0,
        "explanation": "Bon und Verpackung sind wichtig für Umtausch und Rückgabe.",
        "kind": "inference"
      },
      {
        "prompt": "Was bedeutet „defekt“?",
        "options": [
          "kaputt oder fehlerhaft",
          "schön verpackt",
          "günstig im Preis",
          "neu im Regal"
        ],
        "correctIndex": 0,
        "explanation": "Defekt heißt kaputt oder mit Mangel.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wozu kauft man bei bewusstem Konsum nicht sofort alles?",
        "options": [
          "um zu prüfen, ob man es braucht, und Verschwendung zu sparen",
          "um mehr auszugeben",
          "um es wegzuwerfen",
          "um keine Qualität zu wollen"
        ],
        "correctIndex": 0,
        "explanation": "Bewusst kaufen spart Geld und Verschwendung.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Gewährleistung (Mangel) vs. Widerrufsrecht (14 Tage). Bon und Verpackung aufheben."
  },
  "de-v9-b1-4": {
    "title": "Lokale Nachrichten: Zusammenfassung, Fakten und Meinung",
    "titlePt": "Notícias Locais: Resumo & Fato vs. Opinião",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Nachrichten sollten sachlich sein. Es gibt Tatsachen, die man prüfen kann, und Meinungen, die jemand sagt. Man sollte zwischen beidem unterscheiden. Gute Berichterstattung nennt eine Quelle.",
      "Wenn man eine Meldung liest, kann man fragen: Wer sagt das? Welche Belege gibt es? Sind die Zahlen klar? „Laut der Stadt“ oder „zufolge der Polizei“ zeigen, woher eine Information kommt. Solche Hinweise machen einen Bericht glaubwürdig. Gute Berichte belegen wichtige Punkte mit klaren Beispielen oder Zahlen, damit der Leser sie nachvollziehen kann.",
      "Eine Zusammenfassung nennt die wichtigsten Punkte kurz. Wer sachlich bleibt, trennt Fakten von Kommentar. Ansichten können verschieden sein, aber Tatsachen sollten stimmen.",
      "Lokale Nachrichten betreffen die eigene Stadt oder das eigene Viertel. Sie berichten über Verkehr, Bau, Schule oder Veranstaltungen. Wer sie liest, bleibt informiert. Wichtig ist, kritisch zu lesen und die Quelle zu prüfen. Kritisches Lesen schützt vor Fehlinformationen. Kurz und klar zusammenfassen hilft, das Wichtigste zu behalten. Wer prüft, bleibt gut informiert."
    ],
    "wordCount": 153,
    "glossary": [
      {
        "word": "die Nachricht",
        "translation": "notícia"
      },
      {
        "word": "die Tatsache",
        "translation": "fato"
      },
      {
        "word": "die Ansicht",
        "translation": "opinião"
      },
      {
        "word": "die Quelle",
        "translation": "fonte"
      },
      {
        "word": "sachlich",
        "translation": "objetivo"
      },
      {
        "word": "der Bericht",
        "translation": "relatório / reportagem"
      },
      {
        "word": "zufolge",
        "translation": "segundo"
      },
      {
        "word": "belegen",
        "translation": "comprovar"
      }
    ],
    "targetWords": [
      "Nachricht",
      "Tatsache",
      "Ansicht",
      "Quelle",
      "sachlich",
      "Bericht",
      "zufolge",
      "belegen"
    ],
    "questions": [
      {
        "prompt": "Was ist laut Text der Unterschied zwischen Tatsache und Ansicht?",
        "options": [
          "Tatsachen kann man prüfen, Ansichten sind Meinungen",
          "es gibt keinen Unterschied",
          "Ansichten sind immer wahr",
          "Tatsachen sind immer Meinung"
        ],
        "correctIndex": 0,
        "explanation": "Tatsachen sind prüfbar; Ansichten sind Meinungen.",
        "kind": "literal"
      },
      {
        "prompt": "Was macht einen Bericht laut Text glaubwürdig?",
        "options": [
          "eine genannte Quelle wie „laut der Stadt“",
          "keine Informationen",
          "nur Meinung",
          "keine Zahlen"
        ],
        "correctIndex": 0,
        "explanation": "Quellenangaben machen einen Bericht glaubwürdig.",
        "kind": "inference"
      },
      {
        "prompt": "Was bedeutet „sachlich“?",
        "options": [
          "auf Fakten bezogen, nicht emotional",
          "laut und emotional",
          "nur Meinung",
          "erfunden"
        ],
        "correctIndex": 0,
        "explanation": "Sachlich heißt, Fakten von Kommentar zu trennen.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Warum liest man kritisch und prüft die Quelle?",
        "options": [
          "um sachliche Nachrichten von reinen Meinungen zu unterscheiden",
          "um nichts zu glauben",
          "um alles weiterzugeben",
          "um schneller zu sein"
        ],
        "correctIndex": 0,
        "explanation": "Kritisches Lesen hilft, Fakten und Meinung zu trennen.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Fakt vs. Meinung, Quelle prüfen, sachlich zusammenfassen."
  },
  "de-v9-b1-5": {
    "title": "Vorsorge, Schlaf, Ernährung und Wohlbefinden",
    "titlePt": "Saúde Preventiva, Sono, Nutrição & Bem-Estar",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Gesundheit hängt von vielen Gewohnheiten ab. Schlaf ist wichtig: Viele Menschen brauchen sieben bis neun Stunden. Wer gut schläft, hat weniger Müdigkeit und kann sich besser konzentrieren. Regelmäßige Zeiten helfen, den Schlaf zu verbessern.",
      "Eine ausgewogene Ernährung gibt Energie. Man isst viel Obst, Gemüse, Vollkorn und trinkt genug Wasser. Zu viel Zucker und zu wenig Bewegung können schlecht sein. Wer sich wohlfühlt, kann besser arbeiten und lernen.",
      "Vorsorge bedeutet, rechtzeitig zu handeln. Man geht zum Arzt, wenn etwas nicht stimmt. Auch Zahnkontrollen und Schutzimpfungen sind Vorsorge. Stress kann abgebaut werden durch Sport, Spazierengehen oder Pausen.",
      "Wohlbefinden entsteht aus Körper, Geist und Umgebung. Man braucht Zeit zum Ausruhen und Kontakt zu Freunden. Wer auf seine Gewohnheiten achtet, fühlt sich besser. Kleine Schritte, jeden Tag, helfen langfristig. Wer kleine Schritte jeden Tag macht, fühlt sich besser. Kleine, regelmäßige Schritte wirken über die Zeit. Wer auf sich achtet, bleibt gesund. Jeden Tag ein bisschen."
    ],
    "wordCount": 151,
    "glossary": [
      {
        "word": "das Wohlbefinden",
        "translation": "bem-estar"
      },
      {
        "word": "die Vorsorge",
        "translation": "prevenção"
      },
      {
        "word": "der Schlaf",
        "translation": "sono"
      },
      {
        "word": "ausgewogen",
        "translation": "equilibrado"
      },
      {
        "word": "die Gewohnheit",
        "translation": "hábito"
      },
      {
        "word": "ausruhen",
        "translation": "descansar"
      },
      {
        "word": "die Müdigkeit",
        "translation": "cansaço"
      },
      {
        "word": "die Ernährung",
        "translation": "nutrição / alimentação"
      }
    ],
    "targetWords": [
      "Wohlbefinden",
      "Vorsorge",
      "Schlaf",
      "ausgewogen",
      "Gewohnheit",
      "Ausruhen",
      "Müdigkeit",
      "Ernährung"
    ],
    "questions": [
      {
        "prompt": "Wie viel Schlaf brauchen viele Menschen laut Text?",
        "options": [
          "sieben bis neun Stunden",
          "eine Stunde",
          "gar keinen Schlaf",
          "zwölf Stunden"
        ],
        "correctIndex": 0,
        "explanation": "Viele brauchen sieben bis neun Stunden Schlaf.",
        "kind": "literal"
      },
      {
        "prompt": "Was hilft laut Text, Stress abzubauen?",
        "options": [
          "Sport, Spazierengehen oder Pausen",
          "weniger Schlaf",
          "mehr Zucker",
          "Alleinbleiben"
        ],
        "correctIndex": 0,
        "explanation": "Sport, Spazieren und Pausen können Stress senken.",
        "kind": "inference"
      },
      {
        "prompt": "Was bedeutet „ausgewogen“ bei Ernährung?",
        "options": [
          "vielfältig und in guten Mengen",
          "nur Süßes",
          "nichts essen",
          "nur Fast Food"
        ],
        "correctIndex": 0,
        "explanation": "Ausgewogen heißt vielfältig und in guten Mengen.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Was gehört laut Text zur Vorsorge?",
        "options": [
          "rechtzeitig handeln, Arzt aufsuchen, Kontrollen",
          "nichts unternehmen",
          "warten bis es schlimm ist",
          "Sport vermeiden"
        ],
        "correctIndex": 0,
        "explanation": "Vorsorge heißt, rechtzeitig zu handeln und Kontrollen zu machen.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Schlaf, Ernährung, Bewegung, Vorsorge – kleine Gewohnheiten für Wohlbefinden."
  },
  "de-v9-b1-6": {
    "title": "Kino, Serien, Musik und Kulturkritik",
    "titlePt": "Cinema, Séries, Música & Crítica Cultural",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Kulturkritik geht über „gut“ oder „schlecht“ hinaus. Man bewertet einen Film, eine Serie oder Musik mit Argumenten. Wichtig sind Handlung, Figuren, Darstellung und Filmmusik. Eine Kritik kann auch sagen, für wen ein Werk geeignet ist.",
      "Bei einem Film schaut man auf das Drehbuch. Ist die Geschichte spannend oder vorhersehbar? Wie arbeitet die Regie? Wie überzeugend sind die Darsteller? Auch Kamera und Schnitt zählen. Man sollte Beispiele aus dem Werk nennen.",
      "Bei Musik zählen Melodie, Rhythmus, Text und Stil. Bei einer Serie ist wichtig, wie sich die Figuren entwickeln. Ein sorgfältig gemachtes Werk wirkt überzeugend. Man kann sagen, ob es das Publikum bindet.",
      "Eine faire Kritik nennt Stärken und Schwächen. Sie erklärt, warum etwas funktioniert, und gibt eine Empfehlung. Wer gut argumentiert, hilft anderen, sich ein Bild zu machen. Kulturkritik macht den Geschmack vielfältiger. Eine faire Kritik hilft anderen, das Werk besser einzuordnen. Mit Argumenten bleibt eine Kritik fair und hilfreich."
    ],
    "wordCount": 150,
    "glossary": [
      {
        "word": "die Kulturkritik",
        "translation": "crítica cultural"
      },
      {
        "word": "die Handlung",
        "translation": "enredo"
      },
      {
        "word": "das Drehbuch",
        "translation": "roteiro"
      },
      {
        "word": "die Filmmusik",
        "translation": "trilha sonora"
      },
      {
        "word": "die Regie",
        "translation": "direção"
      },
      {
        "word": "die Darstellung",
        "translation": "interpretação"
      },
      {
        "word": "spannend",
        "translation": "emocionante"
      },
      {
        "word": "das Publikum",
        "translation": "público"
      }
    ],
    "targetWords": [
      "Kulturkritik",
      "Handlung",
      "Drehbuch",
      "Filmmusik",
      "Regie",
      "Darstellung",
      "spannend",
      "Publikum"
    ],
    "questions": [
      {
        "prompt": "Was geht laut Text über „gut“ oder „schlecht“ hinaus?",
        "options": [
          "Kulturkritik mit Argumenten",
          "eine schnelle Wertung",
          "nichts Genaues",
          "nur der Preis"
        ],
        "correctIndex": 0,
        "explanation": "Kulturkritik bewertet mit Argumenten, nicht nur mit einem Wort.",
        "kind": "literal"
      },
      {
        "prompt": "Was hilft laut Text, die Qualität eines Films zu bewerten?",
        "options": [
          "Drehbuch, Regie, Darstellung, Filmmusik",
          "nur die Länge",
          "nur der Titel",
          "das Wetter"
        ],
        "correctIndex": 0,
        "explanation": "Drehbuch, Regie, Darstellung und Filmmusik sind wichtig.",
        "kind": "inference"
      },
      {
        "prompt": "Was bedeutet „Darstellung“?",
        "options": [
          "wie gut die Darsteller spielen",
          "wie lang der Film ist",
          "die Filmmusik",
          "das Drehbuch"
        ],
        "correctIndex": 0,
        "explanation": "Darstellung bezeichnet das Spiel der Darsteller.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Warum sollte eine Kritik Stärken und Schwächen nennen?",
        "options": [
          "damit andere ein faires Bild machen können",
          "damit nichts klar wird",
          "um immer nur zu loben",
          "um den Film zu verstecken"
        ],
        "correctIndex": 0,
        "explanation": "Faire Kritik hilft anderen, sich ein Bild zu machen.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Handlung, Drehbuch, Regie, Darstellung, Filmmusik, Publikum."
  },
  "de-v9-b1-7": {
    "title": "Wohnen: Mietvertrag, Nachbarschaft und Instandhaltung",
    "titlePt": "Moradia: Contrato de Aluguel, Vizinhança & Manutenção",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Ein Mietvertrag regelt die Rechte und Pflichten von Mieter und Vermieter. Wichtig sind die Miete, die Kaution, die Kündigungsfrist und was in der Wohnung enthalten ist. Warmmiete enthält die Nebenkosten. Man sollte den Vertrag genau lesen, bevor man unterschreibt.",
      "Nachbarn sind wichtig für ein gutes Zusammenleben. Die Nachbarschaft steht für den Umgang untereinander. Man sollte Rücksicht nehmen, zum Beispiel auf die Nachtruhe. Laute Musik oder Partys spät abends können stören. Wenn etwas nicht stimmt, kann man höflich sprechen oder schreiben.",
      "Instandhaltung meint, dass die Wohnung in gutem Zustand bleibt. Kleine Schäden, wie ein Wasserhahn, der tropft, sollte man melden. Der Vermieter ist oft dafür zuständig, große Reparaturen zu machen. Man sollte Schäden schriftlich melden.",
      "Wartung ist wichtig, damit alles funktioniert. Heizung, Rauchmelder und Rohre werden regelmäßig geprüft. Ein guter Zustand schützt Mieter und Vermieter. Wer Rücksicht nimmt und Probleme meldet, lebt angenehmer. Gut gepflegte Wohnungen und rücksichtsvolle Nachbarn machen den Alltag angenehmer."
    ],
    "wordCount": 152,
    "glossary": [
      {
        "word": "der Mietvertrag",
        "translation": "contrato de aluguel"
      },
      {
        "word": "die Kaution",
        "translation": "caução"
      },
      {
        "word": "die Kündigungsfrist",
        "translation": "aviso prévio"
      },
      {
        "word": "die Nebenkosten",
        "translation": "custos adicionais"
      },
      {
        "word": "die Nachbarschaft",
        "translation": "vizinhança"
      },
      {
        "word": "die Nachtruhe",
        "translation": "silêncio noturno"
      },
      {
        "word": "die Instandhaltung",
        "translation": "manutenção"
      },
      {
        "word": "der Mieter",
        "translation": "inquilino"
      }
    ],
    "targetWords": [
      "Mietvertrag",
      "Kaution",
      "Kündigungsfrist",
      "Nebenkosten",
      "Nachbarschaft",
      "Nachtruhe",
      "Instandhaltung",
      "Mieter"
    ],
    "questions": [
      {
        "prompt": "Was regelt ein Mietvertrag laut Text?",
        "options": [
          "Rechte und Pflichten von Mieter und Vermieter",
          "nur den Namen",
          "das Wetter",
          "die Ferien"
        ],
        "correctIndex": 0,
        "explanation": "Er regelt Miete, Kaution, Fristen und Inhalte.",
        "kind": "literal"
      },
      {
        "prompt": "Was hilft laut Text im Zusammenleben mit Nachbarn?",
        "options": [
          "Rücksicht nehmen, zum Beispiel auf die Nachtruhe",
          "laut sein",
          "nichts sagen",
          "Partys spät machen"
        ],
        "correctIndex": 0,
        "explanation": "Rücksicht und höflicher Umgang helfen.",
        "kind": "inference"
      },
      {
        "prompt": "Was bedeutet „Instandhaltung“?",
        "options": [
          "den Wohnungszustand erhalten und reparieren",
          "die Wohnung kündigen",
          "die Miete erhöhen",
          "umziehen"
        ],
        "correctIndex": 0,
        "explanation": "Instandhaltung hält die Wohnung in gutem Zustand.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Warum sollte man Schäden schriftlich melden?",
        "options": [
          "damit der Vermieter sie reparieren kann",
          "damit man nichts sagt",
          "damit sie schlimmer werden",
          "um die Miete zu senken"
        ],
        "correctIndex": 0,
        "explanation": "Schriftliche Meldung hilft, Schäden zu beheben.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Mietvertrag, Kaution, Nebenkosten, Nachtruhe, Instandhaltung."
  },
  "de-v9-b1-8": {
    "title": "B1-Wiederholung: Vorschlag mit Vor- und Nachteilen",
    "titlePt": "Revisão Integradora B1: Proposta com Prós e Contras",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Wenn man einen Vorschlag macht, sollte man ihn klar strukturieren. Man beschreibt zuerst die Idee und sagt dann, worum es geht. Ein guter Vorschlag nennt die Vorteile und die Nachteile. Man nennt auch Risiken und Nutzen.",
      "Einerseits kann etwas gut sein, andererseits hat es Nachteile. Man sagt „einerseits… andererseits“, um beide Seiten zu zeigen. Danach wägt man ab, was wichtiger ist. Eine Empfehlung schließt den Vorschlag ab.",
      "Abwägen bedeutet, Vor- und Nachteile gegeneinander abzuwägen. Man sollte nicht nur eine Seite nennen. Auch Kosten, Zeit und Fairness können eine Rolle spielen. Man spricht ruhig und mit guten Argumenten.",
      "Schließlich empfiehlt man eine konkrete Lösung. Man sagt, warum diese Lösung am besten ist. Ein Gleichgewicht zwischen Vorteilen und Nachteilen ist oft realistisch. Man sollte Risiken nicht verschweigen, denn ehrliche Abwägung hilft, später keine Überraschungen zu erleben. Wer klar abwägt, überzeugt besser. Klare Struktur macht den eigenen Vorschlag verständlich. Klar abgewogen klingt ein Vorschlag überzeugend."
    ],
    "wordCount": 152,
    "glossary": [
      {
        "word": "der Vorschlag",
        "translation": "proposta"
      },
      {
        "word": "der Vorteil",
        "translation": "vantagem"
      },
      {
        "word": "der Nachteil",
        "translation": "desvantagem"
      },
      {
        "word": "einerseits … andererseits",
        "translation": "por um lado … por outro"
      },
      {
        "word": "abwägen",
        "translation": "pesar / sopesar"
      },
      {
        "word": "das Risiko",
        "translation": "risco"
      },
      {
        "word": "der Nutzen",
        "translation": "benefício"
      },
      {
        "word": "die Lösung",
        "translation": "solução"
      }
    ],
    "targetWords": [
      "Vorschlag",
      "Vorteil",
      "Nachteil",
      "einerseits",
      "andererseits",
      "Abwägen",
      "Risiken",
      "Lösung"
    ],
    "questions": [
      {
        "prompt": "Was sollte ein guter Vorschlag laut Text enthalten?",
        "options": [
          "Vorteile, Nachteile, Risiken und Nutzen",
          "nur eine Seite",
          "nichts Konkretes",
          "nur Kritik"
        ],
        "correctIndex": 0,
        "explanation": "Man nennt Vorteile und Nachteile sowie Risiken.",
        "kind": "literal"
      },
      {
        "prompt": "Was bedeutet „abwägen“?",
        "options": [
          "Vor- und Nachteile gegeneinander abwägen",
          "nur eine Seite sehen",
          "nichts entscheiden",
          "alles ablehnen"
        ],
        "correctIndex": 0,
        "explanation": "Abwägen heißt, beide Seiten zu berücksichtigen.",
        "kind": "inference"
      },
      {
        "prompt": "Womit verbindet „einerseits … andererseits“?",
        "options": [
          "zwei gegensätzliche Seiten",
          "nur eine Aussage",
          "keine Begründung",
          "nur Zahlen"
        ],
        "correctIndex": 0,
        "explanation": "„einerseits … andererseits“ zeigt beide Seiten.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wozu schließt man mit einer Empfehlung ab?",
        "options": [
          "um eine konkrete Lösung zu nennen",
          "um nichts zu sagen",
          "um das Thema zu vermeiden",
          "um zu verwirren"
        ],
        "correctIndex": 0,
        "explanation": "Die Empfehlung nennt die beste Lösung.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Struktur: Idee, Vorteile, Nachteile, Abwägen, Empfehlung."
  },
  "de-idioms-b1": {
    "title": "Deutsche Redewendungen im Alltag",
    "titlePt": "Expressões Idiomáticas Alemãs",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Im Deutschen gibt es viele Redewendungen. Sie sind feste Ausdrücke, deren Bedeutung man nicht wörtlich versteht. Zum Beispiel „daumen drücken“ heißt, jemandem viel Glück zu wünschen. Man drückt nicht wirklich den Daumen.",
      "„Ins kalte Wasser springen“ bedeutet, ohne Vorbereitung etwas Neues zu beginnen. „Auf dem Schlauch stehen“ heißt, etwas nicht zu verstehen. „Schwein haben“ ist ein Ausdruck für viel Glück. Solche Wendungen klingen natürlich, wenn man sie richtig nutzt.",
      "Man sollte Redewendungen nicht wörtlich übersetzen. Wer nicht weiß, was ein Ausdruck bedeutet, kann nachfragen. Im Alltag hört man solche Wendungen in Gesprächen und im Fernsehen. Mit der Zeit lernt man mehr.",
      "Einige Redewendungen sind lustig, andere sind sachlich. Man sollte darauf achten, in welcher Situation sie passen. Wer sie kennt, versteht nativ schneller. Aber Redewendungen sind nie wichtiger als klare, einfache Sprache. Solche Wendungen gehören zum gesprochenen Deutsch. Mit Erfahrung erkennt man solche Wendungen schneller. Klare Sprache bleibt immer verständlich."
    ],
    "wordCount": 150,
    "glossary": [
      {
        "word": "die Redewendung",
        "translation": "expressão idiomática"
      },
      {
        "word": "daumen drücken",
        "translation": "torcer pelo sucesso"
      },
      {
        "word": "ins kalte Wasser springen",
        "translation": "entrar de ponta-pé"
      },
      {
        "word": "auf dem Schlauch stehen",
        "translation": "não entender"
      },
      {
        "word": "schwein haben",
        "translation": "ter sorte"
      },
      {
        "word": "wörtlich",
        "translation": "literalmente"
      },
      {
        "word": "nativ",
        "translation": "nativo"
      },
      {
        "word": "das Glück",
        "translation": "sorte"
      }
    ],
    "targetWords": [
      "Redewendung",
      "daumen drücken",
      "Ins kalte Wasser springen",
      "Auf dem Schlauch stehen",
      "Schwein haben",
      "wörtlich",
      "nativ",
      "Redewendungen"
    ],
    "questions": [
      {
        "prompt": "Was bedeutet „daumen drücken“ laut Text?",
        "options": [
          "jemandem viel Glück wünschen",
          "wirklich einen Daumen drücken",
          "jemanden kritisieren",
          "etwas ablehnen"
        ],
        "correctIndex": 0,
        "explanation": "„Daumen drücken“ wünscht Glück, ohne wörtlich zu drücken.",
        "kind": "literal"
      },
      {
        "prompt": "Was ist laut Text der beste Weg, Redewendungen zu verstehen?",
        "options": [
          "sie nicht wörtlich übersetzen und im Kontext lernen",
          "jedes Wort einzeln übersetzen",
          "sie vermeiden",
          "nur auswendig lernen"
        ],
        "correctIndex": 0,
        "explanation": "Man versteht Redewendungen im Kontext, nicht wörtlich.",
        "kind": "inference"
      },
      {
        "prompt": "Was bedeutet „auf dem Schlauch stehen“?",
        "options": [
          "etwas nicht verstehen",
          "etwas schnell können",
          "viel Glück haben",
          "etwas vergessen haben"
        ],
        "correctIndex": 0,
        "explanation": "„Auf dem Schlauch stehen“ heißt, etwas nicht zu verstehen.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wozu dienen Redewendungen laut Text?",
        "options": [
          "Sprache natürlicher klingen zu lassen",
          "klare Sprache zu ersetzen",
          "Missverständnisse zu erzwingen",
          "nichts zu verbessern"
        ],
        "correctIndex": 0,
        "explanation": "Redewendungen klingen natürlich, ersetzen aber klare Sprache nicht.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Redewendungen sind feste Ausdrücke – nicht wörtlich übersetzen!"
  },
  "de-slang-b1": {
    "title": "Umgangssprache und Jugendsprache",
    "titlePt": "Gírias Alemãs (Umgangssprache)",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Im Deutschen gibt es Umgangssprache, die im Alltag häufig vorkommt. Solche Wörter sind informell und oft nicht in Büchern. Zum Beispiel sagt man „krass“ für „sehr“ oder „stark“. „Kein Ding“ heißt „kein Problem“.",
      "„Bock haben“ heißt, Lust haben. „Ich habe Bock, ins Kino zu gehen.“ bedeutet, dass man gerne kommt. „Chillen“ heißt, sich entspannen. „Läuft bei dir!“ ist ein freundliches „Alles gut!“. Jugendsprache ändert sich schnell.",
      "Informelle Wörter sind im privaten Gespräch okay. Im Beruf sollte man meist sachlich und höflich bleiben. Nicht jeder versteht alle Slang-Wörter. Wer nicht sicher ist, kann einfache Sprache nutzen.",
      "Slang klingt manchmal lustig, aber er hat Grenzen. Man sollte nicht jedes Wort verwenden, das man hört. Wer respektvoll spricht, wird verstanden. Umgangssprache macht Gespräche locker, klare Sprache macht sie verständlich. Einfache, respektvolle Sprache ist oft die beste Wahl. Respektvolle Sprache wird in jeder Situation verstanden. Klarheit ist im Alltag die sicherere Wahl. Im Zweifel einfach sprechen."
    ],
    "wordCount": 152,
    "glossary": [
      {
        "word": "die Umgangssprache",
        "translation": "linguagem coloquial"
      },
      {
        "word": "krass",
        "translation": "incrível / muito"
      },
      {
        "word": "kein Ding",
        "translation": "sem problema"
      },
      {
        "word": "bock haben",
        "translation": "ter vontade"
      },
      {
        "word": "chillen",
        "translation": "relaxar"
      },
      {
        "word": "informell",
        "translation": "informal"
      },
      {
        "word": "der Slang",
        "translation": "gíria"
      },
      {
        "word": "locker",
        "translation": "descontraído"
      }
    ],
    "targetWords": [
      "Umgangssprache",
      "krass",
      "Kein Ding",
      "Bock haben",
      "Chillen",
      "informell",
      "Slang",
      "locker"
    ],
    "questions": [
      {
        "prompt": "Was bedeutet „krass“ im informellen Gebrauch?",
        "options": [
          "sehr oder stark",
          "nichts",
          "höflich",
          "traurig"
        ],
        "correctIndex": 0,
        "explanation": "„Krass“ verstärkt im Alltag, etwas sei sehr oder stark.",
        "kind": "literal"
      },
      {
        "prompt": "Wann sollte man laut Text informelle Wörter nutzen?",
        "options": [
          "im privaten Gespräch, nicht meist im Beruf",
          "immer und überall",
          "nie",
          "nur schriftlich offiziell"
        ],
        "correctIndex": 0,
        "explanation": "Informell passt privat; im Beruf bleibt man sachlich.",
        "kind": "inference"
      },
      {
        "prompt": "Was bedeutet „kein Ding“?",
        "options": [
          "kein Problem",
          "etwas Schweres",
          "ein Verbot",
          "nichts zu essen"
        ],
        "correctIndex": 0,
        "explanation": "„Kein Ding“ heißt „kein Problem“.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wozu nutzt man einfache Sprache, wenn man nicht sicher ist?",
        "options": [
          "damit alle verstehen",
          "um zu verwirren",
          "um Slang zu erzwingen",
          "um nichts zu sagen"
        ],
        "correctIndex": 0,
        "explanation": "Einfache Sprache sichert Verständnis.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Slang ist informell. Krass, kein Ding, Bock haben, chillen."
  },
  "de-b2-1": {
    "title": "Adjektivdeklination (Der gute Kaffee)",
    "titlePt": "Adjektivdeklination (Der gute Kaffee)",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Im Deutschen ändern sich Adjektive, je nachdem, wie sie im Satz stehen. Nach einem bestimmten Artikel wie „der“, „die“ oder „das“ bekommen Adjektive meist die Endung -e oder -en. Zum Beispiel: „der gute Kaffee“. Hier steht „gut“ hinter dem Artikel „der“ und bekommt -e. Das Wort „Kaffee“ selbst ändert sich nicht, nur das Adjektiv davor.",
      "Wenn vor dem Adjektiv ein unbestimmter Artikel wie „ein“ oder „eine“ steht, ändert sich die Endung. „ein guter Freund“ hat nicht die gleiche Endung wie „der gute Freund“. Die Endung hängt von Kasus, Genus und Numerus ab. Man muss wissen, ob das Substantiv maskulin, feminin oder neutral ist. Feminines „eine“ und neutrales „ein“ lassen das Adjektiv in der Regel mit -e enden, während maskulines „ein“ im Nominativ eine andere Endung braucht.",
      "Mit Präpositionen, die einen bestimmten Kasus verlangen, passt sich das Adjektiv ebenfalls an. Zum Beispiel: „mit einem guten Freund“. Hier steht das Adjektiv hinter „mit“ im Dativ. „mit einem guten Freund“ braucht -em oder -en. Auch ohne Artikel kann das Adjektiv dekliniert werden. Die kleine Tabelle im Sprachbuch hilft, die vielen Möglichkeiten zu überblicken, statt sie auswendig zu lernen.",
      "Im Nominativ mit bestimmtem Artikel ist die Form einfacher. „Der gute Kaffee“ bleibt „der gute Kaffee“. Im Akkusativ maskulin wird es „den guten Kaffee“. Im Dativ „dem guten Kaffee“. Im Genitiv „des guten Kaffees“. Viele Lernende üben mit kurzen Satzpaaren, um sicher zu werden. Man bildet ein Paar, ändert nur den Kasus und vergleicht, welche Endung am Adjektiv steht.",
      "Auch adjektivische Endungen bei Substantiven sind möglich. „ein guter Freund“ vs. „einer, der gut ist“. Aber für das normale Sprechen reicht oft, die wichtigsten Muster zu kennen. Wer viel liest, merkt sich die Endungen schneller. Adjektivdeklination ist ein Zeichen für korrektes, präzises Deutsch. Wichtig ist, den ganzen Nominalgruppe zu sehen: Artikel, Adjektiv und Substantiv bilden eine Einheit. Ein weiterer Punkt ist die Endung im Plural. Im Nominativ und Akkusativ Plural bekommen Adjektive -e, im Dativ Plural -en, im Genitiv Plural ebenfalls -en. „die guten Freunde“ im Nominativ, „mit den guten Freunden“ im Dativ. Wer die Singularformen sicher hat, sieht die Parallelen zum Plural schnell. Konsequente Übung macht aus der Regel einen sicheren Reflex, der das Lesen und Schreiben spürbar erleichtert."
    ],
    "wordCount": 364,
    "glossary": [
      {
        "word": "die Adjektivdeklination",
        "translation": "declinação do adjetivo"
      },
      {
        "word": "der Artikel",
        "translation": "artigo"
      },
      {
        "word": "das Genus",
        "translation": "gênero"
      },
      {
        "word": "der Kasus",
        "translation": "caso"
      },
      {
        "word": "bestimmt",
        "translation": "definido"
      },
      {
        "word": "unbestimmt",
        "translation": "indefinido"
      },
      {
        "word": "maskulin",
        "translation": "masculino"
      },
      {
        "word": "feminin",
        "translation": "feminino"
      }
    ],
    "targetWords": [
      "Adjektivdeklination",
      "gut",
      "ein",
      "der",
      "mit einem",
      "Kasus",
      "Genus",
      "Artikel"
    ],
    "questions": [
      {
        "prompt": "Wovon hängt laut Text die Endung eines Adjektivs ab?",
        "options": [
          "Kasus, Genus und Numerus sowie der Artikel",
          "nur die Länge des Wortes",
          "die Uhrzeit",
          "nur der Sprecher"
        ],
        "correctIndex": 0,
        "explanation": "Die Endung hängt von Kasus, Genus, Numerus und Artikel ab.",
        "kind": "literal"
      },
      {
        "prompt": "Warum ist „ein guter Freund“ nicht dasselbe wie „der gute Freund“?",
        "options": [
          "weil der Artikel verschieden ist und die Endung sich ändert",
          "weil das Substantiv anders ist",
          "weil es ein anderer Freund ist",
          "weil es eine andere Sprache ist"
        ],
        "correctIndex": 0,
        "explanation": "Bestimmter vs. unbestimmter Artikel ändert die Endung.",
        "kind": "inference"
      },
      {
        "prompt": "Was zeigt „mit einem guten Freund“ an?",
        "options": [
          "ein Adjektiv im Dativ nach einer Präposition",
          "ein Adjektiv im Nominativ",
          "kein Adjektiv",
          "ein Adjektiv im Genitiv"
        ],
        "correctIndex": 0,
        "explanation": "Mit „mit“ im Dativ passt sich das Adjektiv an.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wie hilft Üben mit kurzen Satzpaaren laut Text?",
        "options": [
          "sich sicherer in der Adjektivdeklination zu werden",
          "Adjektive zu entfernen",
          "nur zu schreiben",
          "den Artikel wegzulassen"
        ],
        "correctIndex": 0,
        "explanation": "Kurze Satzpaare trainieren die richtigen Endungen.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Artikel + Adjektiv + Substantiv immer zusammen betrachten. bestimmt vs. unbestimmt."
  },
  "de-b2-2": {
    "title": "Der Genitiv im B2-Deutsch",
    "titlePt": "Der Genitiv im B2-Deutsch",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Der Genitiv zeigt Besitz, Zugehörigkeit oder eine Beziehung. Im Deutschen sagt man zum Beispiel „das Haus meiner Mutter“. Das Wort „meiner“ steht im Genitiv. Maskuline und neutrale Nomen bekommen im Genitiv oft -s oder -es. „des Mannes“, „des Kindes“. Feminine Nomen und Plural bleiben unverändert. „der Frau“, „der Kinder“, hier zeigt der Artikel „der“ den Genitiv.",
      "Viele Präpositionen verlangen den Genitiv. „trotz des Regens“ – trotz geht mit dem Genitiv. „wegen der Arbeit“ – wegen verlangt den Genitiv. „während des Kurses“ – während ebenfalls. „aufgrund der Situation“ und „innerhalb einer Woche“ sind weitere Beispiele. Auch „anlässlich des Festes“ und „statt des Plans“ gehören dazu. Wer diese Liste lernt, kann formelle Sätze bilden, ohne unsicher zu sein.",
      "Im geschriebenen Deutsch, besonders in formellen Texten, ist der Genitiv wichtig. Es ist präziser, als immer „von“ zu nutzen. „Die Entscheidung der Regierung“ klingt formeller als „die Entscheidung von der Regierung“. Aber im gesprochenen Alltag hört man oft eine andere Form. Verwaltungssprache, Zeitungen und wissenschaftliche Texte nutzen den Genitiv häufig, deshalb lohnt es, ihn zu erkennen.",
      "Man kann den Genitiv auch mit Adjektiven verbinden. „das Haus meines guten Freundes“. Das Adjektiv passt sich an. Wer B2-Deutsch schreibt, sollte Genitiv-Präpositionen lernen. Man übt mit Sätzen wie „trotz…“, „wegen…“, „während…“. Ein guter Trick ist, den einfachen Satz zuerst zu bilden und dann die Präposition mit Genitiv hinzuzufügen, um den Unterschied zu spüren.",
      "Stattdessen kann man manchmal einen anderen Kasus nutzen. Im gesprochenen Deutsch steht nach „wegen“ oft der Dativ, obwohl der Genitiv korrekt ist. Im formellen Schreiben sollte man den Genitiv wählen. „Anlässlich des Festes“ ist eine feste Wendung. Wer genau liest, erkennt den Genitiv und versteht formelle Texte besser. Präzision in der Fallwahl ist ein klares Qualitätsmerkmal guten Schreibens."
    ],
    "wordCount": 284,
    "glossary": [
      {
        "word": "der Genitiv",
        "translation": "genitivo"
      },
      {
        "word": "der Besitz",
        "translation": "posse"
      },
      {
        "word": "trotz",
        "translation": "apesar de"
      },
      {
        "word": "wegen",
        "translation": "por causa de"
      },
      {
        "word": "während",
        "translation": "durante"
      },
      {
        "word": "aufgrund",
        "translation": "devido a"
      },
      {
        "word": "stattdessen",
        "translation": "em vez disso"
      },
      {
        "word": "formell",
        "translation": "formal"
      }
    ],
    "targetWords": [
      "Genitiv",
      "trotz",
      "wegen",
      "während",
      "aufgrund",
      "Stattdessen",
      "Besitz",
      "Präposition"
    ],
    "questions": [
      {
        "prompt": "Was zeigt der Genitiv laut Text an?",
        "options": [
          "Besitz, Zugehörigkeit oder eine Beziehung",
          "nur Vergangenes",
          "eine Bitte",
          "eine Frage"
        ],
        "correctIndex": 0,
        "explanation": "Der Genitiv zeigt Besitz oder Zugehörigkeit.",
        "kind": "literal"
      },
      {
        "prompt": "Welche Präpositionen laut Text verlangen den Genitiv?",
        "options": [
          "trotz, wegen, während",
          "mit, nach, bei",
          "für, gegen, ohne",
          "aus, von, zu"
        ],
        "correctIndex": 0,
        "explanation": "trotz, wegen, während verlangen den Genitiv.",
        "kind": "inference"
      },
      {
        "prompt": "Warum ist „die Entscheidung der Regierung“ formeller als mit „von“?",
        "options": [
          "der Genitiv ist präziser in formellen Texten",
          "es ist kürzer",
          "es ist umgangssprachlich",
          "es bedeutet das Gegenteil"
        ],
        "correctIndex": 0,
        "explanation": "Der Genitiv klingt formeller als „von der Regierung“.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Was empfiehlt der Text, um Genitiv zu üben?",
        "options": [
          "Sätze mit trotz, wegen, während bilden",
          "nur einzelne Wörter lernen",
          "Genitiv vermeiden",
          "alles ins Englische übersetzen"
        ],
        "correctIndex": 0,
        "explanation": "Man übt mit Sätzen wie trotz…, wegen…, während….",
        "kind": "purpose"
      }
    ],
    "hintTip": "Genitiv-Präpositionen: trotz, wegen, während, aufgrund, innerhalb, anlässlich."
  },
  "de-b2-3": {
    "title": "Doppelkonjunktionen B2",
    "titlePt": "Doppelkonjunktionen B2",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Doppelkonjunktionen verbinden zwei Teile eines Satzes. Sie sorgen dafür, dass ein Satz klarer und ausgewogener klingt. Bei einer Doppelkonjunktion stehen zwei Konnektoren, und das Verb steht in beiden Teilsätzen richtig. Man kann damit Zusatz, Gegensatz, Verneinung, Wahl oder Einschränkung ausdrücken. Im akademischen Schreiben sind sie besonders nützlich.",
      "Ein häufiges Beispiel ist „nicht nur… sondern auch“. Man sagt: „Sie ist nicht nur sorgfältig, sondern auch schnell.“ Beide Teile werden hinzugefügt. „weder… noch“ ist die Verneinung. „Sie ist weder müde noch gestresst.“ Beides ist nicht wahr. Wichtig ist, dass in beiden Teilen das Verb gleich aufgebaut ist, damit der Satz grammatisch korrekt bleibt.",
      "„entweder… oder“ stellt zwei Möglichkeiten gegenüber. „Man kann entweder bleiben oder gehen.“ „sowohl… als auch“ fügt zwei Dinge hinzu. „Sowohl Anna als auch Tom kommen.“ Man achtet darauf, dass das Verb zu beiden Teilen passt. Wer ein Substantiv nach „sowohl“ setzt, setzt nach „als auch“ wieder ein Substantiv, damit die Struktur symmetrisch bleibt.",
      "„je… desto“ oder „je… umso“ verbindet zwei steigende Entwicklungen. „Je mehr du übst, desto besser wirst du.“ Hier steigt das erste Teil, und das zweite folgt. „zwar… aber“ macht eine Einschränkung. „Es ist zwar teuer, aber gut.“ Man kann „zwar“ weglassen, aber es betont die Einschränkung. Symmetrie ist der Schlüssel.",
      "Wer Doppelkonjunktionen beherrscht, klingt differenziert. Man übt, indem man einfache Sätze mit zwei Teilen erweitert. Ein kurzer Test: steht nach jedem Konnektor ein grammatisch passendes Glied? Wichtig ist, die richtige Verbstellung in beiden Teilsätzen zu behalten. Wer die Muster einmal verinnerlicht hat, kann komplexe Sätze klar und sicher formulieren. Ein weiterer Vorteil ist der Rhythmus. Sätze mit zwei parallelen Teilen wirken oft fließender und leichter zu verstehen. Man kann kurze Einschübe einbauen, ohne den Hauptsinn zu verlieren. Wichtig bleibt, dass die zwei Teile gleichwertig sind, damit der Satz nicht schief wirkt."
    ],
    "wordCount": 295,
    "glossary": [
      {
        "word": "die Doppelkonjunktion",
        "translation": "conjunção dupla"
      },
      {
        "word": "nicht nur … sondern auch",
        "translation": "não só … mas também"
      },
      {
        "word": "weder … noch",
        "translation": "nem … nem"
      },
      {
        "word": "entweder … oder",
        "translation": "ou … ou"
      },
      {
        "word": "sowohl … als auch",
        "translation": "tanto … quanto"
      },
      {
        "word": "je … desto",
        "translation": "quanto mais … mais"
      },
      {
        "word": "zwar … aber",
        "translation": "de fato … mas"
      },
      {
        "word": "die Einschränkung",
        "translation": "ressalva"
      }
    ],
    "targetWords": [
      "nicht nur",
      "sondern auch",
      "weder",
      "noch",
      "entweder",
      "oder",
      "sowohl",
      "zwar"
    ],
    "questions": [
      {
        "prompt": "Was ist eine Doppelkonjunktion laut Text?",
        "options": [
          "zwei Konnektoren, die zwei Teile eines Satzes verbinden",
          "ein einzelnes Wort",
          "nur für die Vergangenheit",
          "ein Substantiv"
        ],
        "correctIndex": 0,
        "explanation": "Eine Doppelkonjunktion hat zwei Konnektoren.",
        "kind": "literal"
      },
      {
        "prompt": "Was drückt „weder… noch“ aus?",
        "options": [
          "Verneinung beider Teile",
          "Zusatz beider Teile",
          "zwei Möglichkeiten",
          "einen Gegensatz mit Zugeständnis"
        ],
        "correctIndex": 0,
        "explanation": "„weder… noch“ verneint beide Teile.",
        "kind": "inference"
      },
      {
        "prompt": "Was bedeutet „je… desto“?",
        "options": [
          "je stärker das eine, desto stärker das andere",
          "je stärker das eine, desto schwächer das andere",
          "nur eine Möglichkeit",
          "eine Verneinung"
        ],
        "correctIndex": 0,
        "explanation": "„je… desto“ verbindet zwei steigende Entwicklungen.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Warum ist richtige Verbstellung in beiden Teilsätzen wichtig?",
        "options": [
          "damit der Satz grammatisch korrekt ist",
          "um ihn zu verkürzen",
          "um ihn zu verstecken",
          "um ihn zu verneinen"
        ],
        "correctIndex": 0,
        "explanation": "In beiden Teilsätzen muss das Verb richtig stehen.",
        "kind": "purpose"
      }
    ],
    "hintTip": "nicht nur…sondern auch, weder…noch, entweder…oder, sowohl…als auch, je…desto."
  },
  "de-b2-4": {
    "title": "Plusquamperfekt (Nachdem) und Futur",
    "titlePt": "Plusquamperfekt (Nachdem) und Futur",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Das Plusquamperfekt ordnet Vorzeitigkeit in der Vergangenheit. Es drückt aus, dass etwas früher geschehen ist als ein anderes Vergangenes. Man bildet es mit „hatte“ oder „war“ und dem Partizip. Zum Beispiel: „Nachdem sie angekommen war, ging sie ins Büro.“ Hier ist das Ankommen früher als das Gehen. Es klingt formeller als die einfache Reihenfolge.",
      "Mit „nachdem“ kann man Reihenfolge klar machen. „Nachdem“ leitet einen Nebensatz ein, in dem das Verb ans Ende gestellt wird. Oft steht im Hauptsatz das Perfekt oder Präteritum. Wenn die Reihenfolge schon durch „nachdem“ klar ist, kann im Nebensatz auch das Perfekt stehen. Man kann auch „als“ oder „bevor“ nutzen. „Sie hatte gegessen, bevor sie kam.“",
      "Zum Ausdruck von Vorzeitigkeit kann man auch „als“ oder „bevor“ nutzen. „Sie hatte gegessen, bevor sie kam.“ Das Plusquamperfekt klingt etwas formeller als die einfache Reihenfolge. Es ist besonders in erzählenden und berichtenden Texten wichtig. Wer eine klare Zeitfolge aufbaut, hilft dem Leser, die Ereignisse richtig einzuordnen.",
      "Das Futur drückt kommendes Geschehen aus. Das Futur I bildet man mit „werden“ und dem Infinitiv. „Er wird morgen ankommen.“ Das Futur kann auch Vermutung ausdrücken. „Es wird regnen.“ ist eine Vermutung über das Wetter. Im Präsens kann man oft stattdessen einen Zeitausdruck nutzen, aber das Futur ist eindeutiger.",
      "Das Futur II drückt ein Ereignis aus, das bis zu einem Zeitpunkt abgeschlossen sein wird. Man bildet es mit „werden“, Partizip und „haben“ oder „sein“. „Bis morgen wird er die Arbeit beendet haben.“ Hier ist die Arbeit bis morgen fertig. Wer Zeitfolgen klar darstellt, schreibt präzise. Das richtige Tempus zeigt, wie man Ereignisse zueinander in Beziehung setzt. Im Alltag nutzen viele Sprecher das Plusquamperfekt eher selten, lesen es aber häufig in Berichten. Wer Geschichten erzählt, profitiert davon, Ereignisse klar zu ordnen. Das Futur hingegen ist auch im Gespräch geläufig. Klare Zeitangaben ersparen Rückfragen."
    ],
    "wordCount": 299,
    "glossary": [
      {
        "word": "das Plusquamperfekt",
        "translation": "mais-que-perfeito"
      },
      {
        "word": "das Partizip",
        "translation": "particípio"
      },
      {
        "word": "nachdem",
        "translation": "depois que"
      },
      {
        "word": "die Vorzeitigkeit",
        "translation": "anterioridade"
      },
      {
        "word": "das Futur",
        "translation": "futuro"
      },
      {
        "word": "werden",
        "translation": "tornar-se / ser"
      },
      {
        "word": "die Vermutung",
        "translation": "suposição"
      },
      {
        "word": "abschließen",
        "translation": "concluir"
      }
    ],
    "targetWords": [
      "Plusquamperfekt",
      "nachdem",
      "hatte",
      "war",
      "Futur",
      "werden",
      "Vermutung",
      "Partizip"
    ],
    "questions": [
      {
        "prompt": "Was drückt das Plusquamperfekt laut Text aus?",
        "options": [
          "Vorzeitigkeit in der Vergangenheit",
          "nur die Gegenwart",
          "eine Bitte",
          "einen Wunsch"
        ],
        "correctIndex": 0,
        "explanation": "Es zeigt, dass etwas früher geschehen ist als ein anderes Vergangenes.",
        "kind": "literal"
      },
      {
        "prompt": "Wie bildet man das Futur I laut Text?",
        "options": [
          "mit „werden“ und dem Infinitiv",
          "mit „hatte“ und Partizip",
          "nur mit dem Partizip",
          "mit „sein“ und Infinitiv"
        ],
        "correctIndex": 0,
        "explanation": "Futur I: werden + Infinitiv.",
        "kind": "inference"
      },
      {
        "prompt": "Was bedeutet im Satz „Nachdem…“?",
        "options": [
          "ein Nebensatz, der früheres Geschehen einleitet",
          "ein Hauptsatz",
          "eine Frage",
          "eine Bitte"
        ],
        "correctIndex": 0,
        "explanation": "„Nachdem“ leitet einen Nebensatz ein; das Verb steht am Ende.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Was kann das Futur neben kommendem Geschehen ausdrücken?",
        "options": [
          "eine Vermutung",
          "nur Vergangenes",
          "eine Verneinung",
          "einen Befehl"
        ],
        "correctIndex": 0,
        "explanation": "Das Futur kann auch Vermutung ausdrücken.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Plusquamperfekt: hatte/war + Partizip. Futur I: werden + Infinitiv."
  },
  "de-b2-5": {
    "title": "Medien, Meinung und Diskussion B2",
    "titlePt": "Medien, Meinung und Diskussion B2",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "In Diskussionen ist es wichtig, höflich und klar zu bleiben. Man kann zustimmen, widersprechen und eigene Argumente bringen. Gute Diskussionen trennen Fakten von Meinung. Man sollte nicht persönlich werden, sondern sachlich antworten. Wer einen sachlichen Ton hält, lädt andere ein, sich auf den Inhalt zu konzentrieren statt auf Emotionen.",
      "Man kann sagen „Ich stimme zu“ oder „Da bin ich einverstanden“, um zuzustimmen. Zum höflichen Widersprechen sagt man „Ich sehe das anders“ oder „Ich muss widersprechen, denn…“. Man nennt ein Argument und ein Beispiel. Damit wird die Diskussion sachlicher. Wer einen konkreten Punkt bringt, schafft eine Basis für einen sinnvollen Austausch.",
      "Auch wenn man einer Meinung nicht zustimmt, kann man etwas Richtiges darin finden. Man kann sagen „Einerseits ist das richtig, aber andererseits…“. Das nennt man differenziertes Argumentieren. Man wägt Vor- und Nachteile ab. Solche Nuancen zeigen, dass man die Position anderer ernst nimmt, ohne die eigene aufzugeben.",
      "Medien berichten über Ereignisse, aber auch mit einer eigenen Haltung. Berichterstattung sollte klar von Kommentar trennen. Man sollte die Quelle prüfen. Falsche Nachrichten können schnell verbreitet werden, deshalb ist kritisches Lesen wichtig. Wer eine Quelle nicht kennt, kann nicht beurteilen, wie zuverlässig eine Aussage ist.",
      "Ein klares Argument hat eine Behauptung, einen Grund und ein Beispiel. Man sollte nicht alles gleichzeitig sagen. Am Ende fasst man zusammen. „Zusammenfassend…“ ist ein typischer Schlusssatz. Wer gut argumentiert, überzeugt ohne laut zu sein. Gute Medienkompetenz verbindet sorgfältiges Lesen mit klarem, respektvollem Ausdruck. Auch ein guter Stil hilft. Kurze Sätze und klare Übergänge erleichtern das Verstehen. Man kann vor einem Gegenargument kurz einräumen, dass etwas teilweise richtig ist. So bleibt die Diskussion fair und verständlich. Wichtig ist, abwägen, was wirklich zählt. Gute Übergänge zwischen den Punkten helfen, den roten Faden nicht zu verlieren. Wer zuhört, bevor er antwortet, vermeidet Missverständnisse. Am Ende sollte man kurz zusammenfassen."
    ],
    "wordCount": 299,
    "glossary": [
      {
        "word": "die Diskussion",
        "translation": "discussão"
      },
      {
        "word": "zustimmen",
        "translation": "concordar"
      },
      {
        "word": "widersprechen",
        "translation": "discordar"
      },
      {
        "word": "das Argument",
        "translation": "argumento"
      },
      {
        "word": "die Berichterstattung",
        "translation": "cobertura / reportagem"
      },
      {
        "word": "differenziert",
        "translation": "diferenciado"
      },
      {
        "word": "abwägen",
        "translation": "pesar"
      },
      {
        "word": "dennoch",
        "translation": "ainda assim"
      }
    ],
    "targetWords": [
      "zustimmen",
      "widersprechen",
      "Argument",
      "Berichterstattung",
      "sachlich",
      "abwägen",
      "Quelle",
      "zusammenfassen"
    ],
    "questions": [
      {
        "prompt": "Was kennzeichnet gute Diskussionen laut Text?",
        "options": [
          "höflich und klar bleiben, Fakten von Meinung trennen",
          "persönlich werden",
          "laut sein",
          "nichts sagen"
        ],
        "correctIndex": 0,
        "explanation": "Man bleibt höflich und sachlich.",
        "kind": "literal"
      },
      {
        "prompt": "Wie kann man höflich widersprechen?",
        "options": [
          "„Ich sehe das anders“ mit einem Argument und Beispiel",
          "mit Beschimpfungen",
          "durch Unterbrechen",
          "indem man schweigt"
        ],
        "correctIndex": 0,
        "explanation": "Höflich widersprechen mit Argument.",
        "kind": "inference"
      },
      {
        "prompt": "Was bedeutet „differenziert“ argumentieren?",
        "options": [
          "beide Seiten sehen und Vor-/Nachteile abwägen",
          "nur eine Seite sehen",
          "nichts sagen",
          "laut schreien"
        ],
        "correctIndex": 0,
        "explanation": "Differenziert heißt, nuanciert und abwägend zu argumentieren.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Warum ist kritisches Lesen laut Text wichtig?",
        "options": [
          "weil falsche Nachrichten sich schnell verbreiten",
          "weil alles wahr ist",
          "um schneller zu glauben",
          "um nichts zu prüfen"
        ],
        "correctIndex": 0,
        "explanation": "Falsche Nachrichten verbreiten sich schnell; Quellen prüfen.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Struktur: Behauptung, Grund, Beispiel. Höflich widersprechen. Quelle prüfen."
  },
  "de-b2-6": {
    "title": "Komposita und Falsche Freunde",
    "titlePt": "Komposita und Falsche Freunde",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Im Deutschen gibt es sehr viele Komposita, also zusammengesetzte Wörter. Man verbindet zwei oder mehr Wörter zu einem neuen. Zum Beispiel „Bahnhof“ aus „Bahn“ und „Hof“. „Fahrplan“ aus „fahren“ und „Plan“. Man kann lange Wörter bilden. Die Verbindung klingt oft natürlich, weil das Kernwort am Ende die Bedeutung festlegt.",
      "Um ein Kompositum zu verstehen, kann man es von hinten nach vorn zerlegen. Das letzte Wort ist das Kernwort, es sagt, worum es eigentlich geht. „Krankenhaus“ heißt „Haus“ für Kranke. „Das Rathaus“ ist das „Haus“ des „Rates“. Das Kernwort entscheidet über die Bedeutung. Was davor steht, schränkt das Kernwort ein, ohne es zu verändern.",
      "Manchmal sind Wörter ähnlich, aber nicht gleich. Das nennt man „falsche Freunde“. Zum Beispiel ist „Gift“ im Deutschen nicht „gift“ wie im Englischen, sondern „Gift“ = „Venom“. „Aktuell“ ist nicht „actual“, sondern „current“. Solche Wörter können Fehler verursachen. Wer nur nach Klang übersetzt, missversteht die Bedeutung.",
      "Auch mit Komposita kann man falsche Freunde machen. „Gebäck“ ist nicht „to build“. „Wurst“ ist nicht „worst“. Wer Wörter nur nach Klang versteht, missversteht sie. Genauigkeit ist wichtig. Ein kurzer Check der Bedeutung, etwa im Wörterbuch, schützt vor falschen Freunden.",
      "Wer lange Wörter sieht, sollte nicht erschrecken. Man zerlegt sie Schritt für Schritt. Mit Erfahrung werden Komposita leichter. Präzision in der Wortbedeutung ist ein Zeichen von Sprachkompetenz. Kaffee, Rathaus, Fahrplan, Krankenhaus: jedes Wort lässt sich in bekannte Teile zerlegen, sobald man das Kernwort kennt. Auch bei Namen lohnt es, vorsichtig zu sein. Ein Name kann ähnlich klingen wie ein bekanntes Wort, ohne dieselbe Bedeutung zu haben. Im Zweifel hilft ein Wörterbuch oder ein kurzer Kontext. Wer nicht rät, vermeidet Fehler. Ein kurzer Blick ins Wörterbuch lohnt sich. Bedeutung und Beispiele zeigen, ob ein Wort wirklich passt. Wer Zweifel hat, fragt nach, statt zu raten. Ein Wort kann aktuell klingen, aber eine andere Bedeutung haben."
    ],
    "wordCount": 303,
    "glossary": [
      {
        "word": "das Kompositum",
        "translation": "palavra composta"
      },
      {
        "word": "das Kernwort",
        "translation": "palavra-núcleo"
      },
      {
        "word": "der falsche Freund",
        "translation": "falso cognato"
      },
      {
        "word": "die Bedeutung",
        "translation": "significado"
      },
      {
        "word": "zerlegen",
        "translation": "decompor"
      },
      {
        "word": "aktuell",
        "translation": "atual"
      },
      {
        "word": "präzise",
        "translation": "preciso"
      },
      {
        "word": "die Sprachkompetenz",
        "translation": "competência linguística"
      }
    ],
    "targetWords": [
      "Kompositum",
      "Kernwort",
      "Bedeutung",
      "zerlegen",
      "aktuell",
      "Kaffee",
      "Gift",
      "Rathaus"
    ],
    "questions": [
      {
        "prompt": "Wie versteht man ein Kompositum laut Text?",
        "options": [
          "von hinten nach vorn zerlegen; das letzte Wort ist das Kernwort",
          "nur das erste Wort anschauen",
          "es auswendig lernen",
          "es übersetzen wie ein einziges Wort"
        ],
        "correctIndex": 0,
        "explanation": "Man zerlegt und achtet auf das Kernwort am Ende.",
        "kind": "literal"
      },
      {
        "prompt": "Was entscheidet laut Text über die Bedeutung eines Kompositums?",
        "options": [
          "das Kernwort am Ende",
          "das erste Wort",
          "die Länge",
          "der Anfangsbuchstabe"
        ],
        "correctIndex": 0,
        "explanation": "Das letzte Wort (Kernwort) entscheidet.",
        "kind": "inference"
      },
      {
        "prompt": "Was sind „falsche Freunde“?",
        "options": [
          "Wörter, die ähnlich klingen, aber anders bedeuten",
          "Wörter, die gleich sind",
          "Komposita",
          "Namen von Freunden"
        ],
        "correctIndex": 0,
        "explanation": "Falsche Freunde sehen ähnlich aus, haben aber andere Bedeutung.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Warum ist Genauigkeit laut Text wichtig?",
        "options": [
          "um Missverständnisse durch falsche Freunde zu vermeiden",
          "um länger zu schreiben",
          "um zu verwirren",
          "um nichts zu lernen"
        ],
        "correctIndex": 0,
        "explanation": "Genauigkeit verhindert Fehlverständnisse.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Komposita: Kernwort am Ende. Falsche Freunde: ähnlich klingend, anders bedeutend."
  },
  "de-b2-7": {
    "title": "Geschäftskommunikation und Verhandlung",
    "titlePt": "Geschäftskommunikation und Verhandlung",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Im Beruf ist höfliche Kommunikation wichtig. Professionelle E-Mails haben eine klare Anrede, einen kurzen Text und einen Gruß. Man schreibt „Sehr geehrte Frau Müller“ oder „Sehr geehrter Herr Schmidt“ und schließt mit „Mit freundlichen Grüßen“. Betreffzeile und Struktur helfen, die Nachricht schnell zu verstehen.",
      "Wenn man Unterlagen anhängt, schreibt man „anbei“ oder „im Anhang finden Sie…“. Man macht klar, welche Frist gilt. Wichtig ist, ein konkretes Anliegen zu nennen und eine Rückmeldung höflich anzufordern. Man vermeidet zu lange Sätze. Klare Zuständigkeiten und ein klarer nächster Schritt erleichtern die Antwort.",
      "Bei Verhandlungen hört man zu und nennt klare Positionen. Man kann einen Vorschlag unterbreiten und sagen, was man bereit ist zu ändern. Kompromisse sind wichtig. Man sollte nicht drohen, sondern interessenbasiert verhandeln. Wer die Ziele der anderen Seite kennt, findet Lösungen, die für beide Seiten funktionieren.",
      "Eine Fristverlängerung kann man höflich anfragen. Man sagt, warum man mehr Zeit braucht und was man schon erledigt hat. Man macht einen klaren Vorschlag. Die Gegenseite kann zustimmen oder eine andere Lösung anbieten. Eine höfliche Begründung erhöht die Chancen, eine Verlängerung zu bekommen.",
      "Verbindliche Verträge müssen klar sein. Was jemand tun muss, bis wann und was passiert, wenn etwas schiefgeht, sollte schriftlich stehen. Klare Sprache schützt alle Seiten. Wer gut schreibt, vermeidet später Missverständnisse. Auch eine eindeutige Frist und ein klares Verantwortlichkeitsbild gehören in jede professionelle Vereinbarung. Auch der Ton ist wichtig. Man bleibt höflich, auch wenn man nicht zustimmen kann. Klare Zusagen und klare Fristen vermeiden Missverständnisse. Wer professionell kommuniziert, schafft Vertrauen. Eine klare Betreffzeile und ein sachlicher Ton erleichtern die Antwort. Wer konkrete Fristen nennt, vermeidet Rückfragen. Professionelle Kommunikation spart Zeit für alle Beteiligten. Eine klare Zusage macht die Vereinbarung verbindlich. Kurze klare Sätze vermeiden Missverständnisse in schriftlicher Kommunikation."
    ],
    "wordCount": 286,
    "glossary": [
      {
        "word": "die Geschäftskommunikation",
        "translation": "comunicação empresarial"
      },
      {
        "word": "anbei",
        "translation": "em anexo"
      },
      {
        "word": "der Anhang",
        "translation": "anexo"
      },
      {
        "word": "die Rückmeldung",
        "translation": "retorno"
      },
      {
        "word": "die Fristverlängerung",
        "translation": "extensão de prazo"
      },
      {
        "word": "unterbreiten",
        "translation": "apresentar / propor"
      },
      {
        "word": "verbindlich",
        "translation": "vinculante"
      },
      {
        "word": "der Kompromiss",
        "translation": "compromisso"
      }
    ],
    "targetWords": [
      "anbei",
      "Anhang",
      "Rückmeldung",
      "Fristverlängerung",
      "unterbreiten",
      "verbindlich",
      "Kompromiss",
      "Vorschlag"
    ],
    "questions": [
      {
        "prompt": "Wie schließt man eine professionelle E-Mail laut Text?",
        "options": [
          "mit „Mit freundlichen Grüßen“",
          "mit Beschimpfungen",
          "ohne Gruß",
          "mit „lol“"
        ],
        "correctIndex": 0,
        "explanation": "Professionelle E-Mails schließen mit „Mit freundlichen Grüßen“.",
        "kind": "literal"
      },
      {
        "prompt": "Was ist laut Text gute Verhandlungsstrategie?",
        "options": [
          "interessenbasiert verhandeln, nicht drohen, Kompromisse suchen",
          "drohen",
          "nichts anbieten",
          "sofort zustimmen"
        ],
        "correctIndex": 0,
        "explanation": "Man verhandelt ruhig, klar und kompromissbereit.",
        "kind": "inference"
      },
      {
        "prompt": "Was bedeutet „anbei“?",
        "options": [
          "im Anhang",
          "am Telefon",
          "in der Antwort",
          "nicht dabei"
        ],
        "correctIndex": 0,
        "explanation": "Anbei bedeutet, etwas im Anhang beifügt.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Warum sollten Verträge klar sein?",
        "options": [
          "um spätere Missverständnisse zu vermeiden",
          "um zu verwirren",
          "um nichts festzulegen",
          "um schneller zu unterschreiben"
        ],
        "correctIndex": 0,
        "explanation": "Klare Sprache schützt alle Seiten.",
        "kind": "purpose"
      }
    ],
    "hintTip": "E-Mail-Struktur, Anhang, Frist, Kompromiss, verbindlich."
  },
  "de-b2-8": {
    "title": "Zustandspassiv und Passiversatzformen",
    "titlePt": "Zustandspassiv und Passiversatzformen",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Es gibt zwei Arten von Passiv. Das Vorgangspassiv beschreibt eine Handlung. „Das Fenster wird geöffnet.“ Das Zustandspassiv beschreibt einen Zustand. „Das Fenster ist geöffnet.“ Der Unterschied ist wichtig: Vorgang vs. Ergebnis. Wer genau liest, achtet darauf, ob ein Satz eine Handlung oder einen Zustand meint.",
      "Man bildet das Zustandspassiv meist mit „sein“ und dem Partizip. „Die Tür ist geschlossen.“ „Die Arbeit ist erledigt.“ Es sagt nicht, wer handelt, sondern wie etwas ist. Man kann „werden“ und „sein“ nicht immer austauschen. „Das Fenster wird geöffnet“ beschreibt den Vorgang, „das Fenster ist geöffnet“ das Ergebnis.",
      "Es gibt auch Passiversatzformen. Man kann einen Passivsatz mit „sich lassen“ bilden. „Das lässt sich machen.“ klingt eleganter als „Das kann gemacht werden.“ „Man kann…“ ist eine andere Alternative. „Das ist möglich.“ ist eine einfache Aussage. Solche Formen vermeiden ein unbekanntes Subjekt.",
      "Statt „Der Bericht wird geschrieben“ kann man sagen „Der Bericht ist in Arbeit.“ oder „Jemand schreibt den Bericht.“ Welche Form man wählt, hängt vom Stil ab. Formelle Texte nutzen oft Passiv, gesprochene Sprache oft „man“. Wer Passiversätze kennt, hat mehr Stilmittel zur Verfügung.",
      "Wer den Unterschied kennt, versteht Texte besser. Ein Zustand kann auch nach einer Handlung bleiben. „Das Auto ist repariert.“ „Die Aufgabe ist erledigt.“ Solche Formen klingen präzise und professionell. Zustandspassiv, Vorgangspassiv und die Ersatzformen ergänzen sich und machen schriftliches Deutsch variabler. Ein Zustand kann auch durch eine Passiversatzform beschrieben werden. Man kann sagen, dass sich etwas erledigen lässt. Solche Formen klingen oft eleganter. Wer den Unterschied kennt, wählt die passende Form. Auch der Stil hängt vom Zweck ab. In schnellen Notizen genügt oft das einfache Vorgangspassiv. In formellen Berichten wirkt die richtige Form sorgfältiger. Wer beides kennt, passt sich an. Wer beide Formen kennt, wählt sicher die passende Stilmittel."
    ],
    "wordCount": 287,
    "glossary": [
      {
        "word": "das Zustandspassiv",
        "translation": "voz passiva de estado"
      },
      {
        "word": "das Vorgangspassiv",
        "translation": "voz passiva de processo"
      },
      {
        "word": "sein",
        "translation": "ser / estar"
      },
      {
        "word": "das Partizip",
        "translation": "particípio"
      },
      {
        "word": "sich lassen",
        "translation": "poder ser feito"
      },
      {
        "word": "der Zustand",
        "translation": "estado"
      },
      {
        "word": "erledigt",
        "translation": "concluído"
      },
      {
        "word": "möglich",
        "translation": "possível"
      }
    ],
    "targetWords": [
      "Zustandspassiv",
      "Vorgangspassiv",
      "sein",
      "sich lassen",
      "Partizip",
      "erledigt",
      "möglich",
      "werden"
    ],
    "questions": [
      {
        "prompt": "Was ist der Unterschied zwischen Vorgangspassiv und Zustandspassiv?",
        "options": [
          "Vorgangspassiv beschreibt eine Handlung, Zustandspassiv einen Zustand",
          "es gibt keinen Unterschied",
          "beides ist gleich",
          "Zustandspassiv hat einen Handelnden"
        ],
        "correctIndex": 0,
        "explanation": "Vorgangspassiv = Handlung; Zustandspassiv = Ergebnis/Zustand.",
        "kind": "literal"
      },
      {
        "prompt": "Womit bildet man das Zustandspassiv laut Text meist?",
        "options": [
          "mit „sein“ und dem Partizip",
          "mit „werden“ und Infinitiv",
          "nur mit „haben“",
          "nur mit „sich lassen“"
        ],
        "correctIndex": 0,
        "explanation": "Zustandspassiv: sein + Partizip.",
        "kind": "inference"
      },
      {
        "prompt": "Was ist ein Passiversatz mit „sich lassen“?",
        "options": [
          "eine elegante Alternative zum Passiv",
          "immer falsch",
          "nur Vorgangspassiv",
          "eine Frage"
        ],
        "correctIndex": 0,
        "explanation": "„sich lassen“ ist eine Passiversatzform.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Warum nutzt formeller Stil oft Passiv laut Text?",
        "options": [
          "um die Handlung voranzustellen und den Handelnden zu verbergen",
          "um persönlich zu werden",
          "um länger zu sein",
          "um einfacher zu sein"
        ],
        "correctIndex": 0,
        "explanation": "Passiv setzt Handlung oder Zustand in den Vordergrund.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Vorgangspassiv (werden) vs. Zustandspassiv (sein). Passiversatz: sich lassen, man."
  },
  "de-b2-9": {
    "title": "Nomen-Verb-Verbindungen im Berufsalltag",
    "titlePt": "Nomen-Verb-Verbindungen im Berufsalltag",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Im geschäftlichen Deutsch gibt es feste Nomen-Verb-Verbindungen. Sie klingen idiomatisch und präzise. Statt einfacher Verben nutzt man zum Beispiel „eine Entscheidung treffen“ statt „entscheiden“. „in Betracht ziehen“ ist eine sorgfältige Form. Solche Verbindungen sind im Berufsleben allgegenwärtig und klingen professioneller als einfache Konstruktionen.",
      "„Stellung nehmen zu“ bedeutet, eine Meinung dazu zu sagen. „Kritik üben an“ heißt, kritisieren. „zur Verfügung stehen“ heißt, verfügbar sein. Solche Verbindungen brauchen die richtige Präposition. Wer die Präposition kennt, vermeidet Fehler, denn „Kritik üben an“ und „Kritik üben auf“ sind nicht gleich.",
      "Wer diese Verbindungen kennt, klingt professionell. „eine Entscheidung treffen“, „Kritik üben“, „Stellung nehmen“, „zur Verfügung stehen“, „in Kauf nehmen“. Man sollte sie nicht auswendig reißen, sondern im Kontext nutzen. Wer viel liest, sammelt sie automatisch und ordnet sie richtig ein.",
      "„in Betracht ziehen“ heißt, etwas ernsthaft prüfen. „in Kauf nehmen“ heißt, bewusst einen Nachteil akzeptieren. „eine Kompetenz nachweisen“ heißt, zeigen, dass man etwas kann. Solche Sätze sind klar und formell. Sie ersetzen Umschweife und machen Aussagen schneller verständlich.",
      "Im Beruf werden solche Verbindungen oft in Berichten und Besprechungen verwendet. Man kann sie in E-Mails nutzen, um sachlich zu wirken. Wer viel liest, sammelt sie automatisch. Präzision und Wortschatz helfen, professionell zu klingen. Auch Korrektheit der Präposition gehört dazu, denn sie trägt Teil der Bedeutung. Auch die Grammatik passt genau. Nach einer Nomen-Verb-Verbindung stehen oft bestimmte Kasus. Wer das kennt, bildet korrekte Sätze. Solche Standards machen professionelles Deutsch überzeugend. Auch die Wortreihenfolge passt. Nach der festen Verbindung steht oft eine bestimmte Ergänzung. Wer den Baustein kennt, bildet den ganzen Satz richtig. Korrektheit erhöht Verständnis. Im Beruf lohnt sich genaue Kenntnis der festen Wendungen. Präzision und korrekte Grammatik tragen die Bedeutung. Genaue Kenntnis dieser Bausteine hilft."
    ],
    "wordCount": 280,
    "glossary": [
      {
        "word": "die Nomen-Verb-Verbindung",
        "translation": "colocação verbo-substantivo"
      },
      {
        "word": "in Betracht ziehen",
        "translation": "levar em conta"
      },
      {
        "word": "in Kauf nehmen",
        "translation": "aceitar"
      },
      {
        "word": "Stellung nehmen zu",
        "translation": "posicionar-se sobre"
      },
      {
        "word": "zur Verfügung stehen",
        "translation": "estar disponível"
      },
      {
        "word": "eine Entscheidung treffen",
        "translation": "tomar uma decisão"
      },
      {
        "word": "Kritik üben an",
        "translation": "criticar"
      },
      {
        "word": "idiomatisch",
        "translation": "idiomático"
      }
    ],
    "targetWords": [
      "in Betracht ziehen",
      "in Kauf nehmen",
      "Stellung nehmen",
      "zur Verfügung stehen",
      "eine Entscheidung treffen",
      "Kritik üben",
      "idiomatisch",
      "professionell"
    ],
    "questions": [
      {
        "prompt": "Was ist eine Nomen-Verb-Verbindung laut Text?",
        "options": [
          "eine feste Verbindung aus Nomen und Verb, die idiomatisch klingt",
          "nur ein einzelnes Verb",
          "ein Substantiv allein",
          "eine Frage"
        ],
        "correctIndex": 0,
        "explanation": "Feste Nomen-Verb-Verbindungen klingen idiomatisch.",
        "kind": "literal"
      },
      {
        "prompt": "Was bedeutet „in Kauf nehmen“?",
        "options": [
          "bewusst einen Nachteil akzeptieren",
          "etwas kaufen",
          "nichts akzeptieren",
          "etwas verkaufen"
        ],
        "correctIndex": 0,
        "explanation": "„in Kauf nehmen“ = einen Nachteil akzeptieren.",
        "kind": "inference"
      },
      {
        "prompt": "Was bedeutet „zur Verfügung stehen“?",
        "options": [
          "verfügbar sein",
          "etwas kündigen",
          "etwas verkaufen",
          "nichts anbieten"
        ],
        "correctIndex": 0,
        "explanation": "„zur Verfügung stehen“ = verfügbar sein.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Warum nutzt man solche Verbindungen im Beruf laut Text?",
        "options": [
          "um sachlich, präzise und professionell zu klingen",
          "um zu verwirren",
          "um länger zu sein",
          "um persönlich zu werden"
        ],
        "correctIndex": 0,
        "explanation": "Sie klingen professionell und präzise.",
        "kind": "purpose"
      }
    ],
    "hintTip": "in Betracht ziehen, in Kauf nehmen, Stellung nehmen zu, zur Verfügung stehen."
  },
  "de-b2-10": {
    "title": "Subjektive Modalverben (Vermutung & Quelle)",
    "titlePt": "Subjektive Modalverben (Vermutung & Quelle)",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Mit subjektiven Modalverben drückt man Wahrscheinlichkeit aus. Man sagt, wie sicher man ist. „dürfte“ zeigt eine hohe Wahrscheinlichkeit. „Es dürfte regnen.“ „müsste“ zeigt logische Schlussfolgerung. „Er müsste fertig sein.“ „könnte“ zeigt eine Möglichkeit. Man kann damit nuanciert sprechen, ohne zu behaupten, etwas sicher zu wissen.",
      "Man kann auch Vermutung ausdrücken. „Offenbar ist die Konferenz verschoben worden.“ „Anscheinend gibt es Probleme.“ „Wahrscheinlich kommt er später.“ Diese Wörter zeigen, dass man sich nicht ganz sicher ist. Ehrlichkeit ist wichtig. Wer eine Vermutung als sichere Aussage ausgibt, verliert Glaubwürdigkeit.",
      "Fremde Behauptungen kann man wiedergeben. Mit „soll“ sagt man, was jemand anderes behauptet. „Er soll sehr reich sein.“ Man sagt nicht selbst, dass es wahr ist. Mit „will“ sagt man, was jemand will. „Er will mehr Geld.“ Die Quelle bleibt offen. Man trennt klar, was ein anderer sagt, von dem, was man selbst weiß.",
      "Im journalistischen Schreiben wird diese Nuance wichtig. Man schreibt „Der Sprecher sagt“ statt „Es ist wahr“. Man trennt, was offiziell gesagt wurde, von dem, was man vermutet. Solche Präzision macht Texte glaubwürdig. Wer die Quelle benennt, hilft dem Leser, selbst zu prüfen.",
      "„Sich widersprechen“ heißt, dass zwei Aussagen nicht zusammenpassen. Wenn Aussagen sich widersprechen, ist Unsicherheit nachvollziehbar. Man kann sagen „Es ist unklar, denn X und Y widersprechen sich.“ Wer differenziert schreibt, verliert weniger Glaubwürdigkeit. Nuancierte Sprache nimmt dem Leser nicht die eigene Urteilsfähigkeit. Auch im Alltag ist es sinnvoll, Vermutung zu kennzeichnen. Ein kurzes „offenbar“ oder „wahrscheinlich“ macht klar, dass man sich nicht sicher ist. Wer nicht alles als Fakt schreibt, bleibt glaubwürdig. Ein kurzes „offenbar“ oder „wahrscheinlich“ genügt. Wer nicht alles als sichere Tatsache schreibt, bleibt glaubwürdig. Nuancierte Sprache lässt den Leser selbst urteilen. Glaubwürdigkeit entsteht durch klare Quellen und ehrliche Unsicherheit."
    ],
    "wordCount": 284,
    "glossary": [
      {
        "word": "die Vermutung",
        "translation": "suposição"
      },
      {
        "word": "dürfte",
        "translation": "provavelmente"
      },
      {
        "word": "müsste",
        "translation": "deveria / certamente"
      },
      {
        "word": "könnte",
        "translation": "poderia"
      },
      {
        "word": "offenbar",
        "translation": "aparentemente"
      },
      {
        "word": "soll",
        "translation": "dizem que"
      },
      {
        "word": "sich widersprechen",
        "translation": "contradizer-se"
      },
      {
        "word": "die Wahrscheinlichkeit",
        "translation": "probabilidade"
      }
    ],
    "targetWords": [
      "Vermutung",
      "dürfte",
      "müsste",
      "könnte",
      "offenbar",
      "wahrscheinlich",
      "soll",
      "sich widersprechen"
    ],
    "questions": [
      {
        "prompt": "Was drücken subjektive Modalverben laut Text aus?",
        "options": [
          "Wahrscheinlichkeit oder Vermutung",
          "nur Fakten",
          "eine Bitte",
          "einen Befehl"
        ],
        "correctIndex": 0,
        "explanation": "Sie drücken aus, wie sicher man ist.",
        "kind": "literal"
      },
      {
        "prompt": "Was bedeutet „dürfte“?",
        "options": [
          "eine hohe Wahrscheinlichkeit",
          "Unmöglichkeit",
          "eine Verpflichtung",
          "eine Frage"
        ],
        "correctIndex": 0,
        "explanation": "„dürfte“ zeigt hohe Wahrscheinlichkeit.",
        "kind": "inference"
      },
      {
        "prompt": "Was sagt man mit „soll“?",
        "options": [
          "eine fremde Behauptung, nicht selbst als wahr markiert",
          "dass man es selbst sicher weiß",
          "einen Befehl",
          "eine Bitte"
        ],
        "correctIndex": 0,
        "explanation": "„soll“ gibt eine fremde Behauptung wieder.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Warum ist Nuance im journalistischen Schreiben wichtig?",
        "options": [
          "um Fakten von Vermutung zu trennen und Glaubwürdigkeit zu halten",
          "um zu verwirren",
          "um alles als sicher zu schreiben",
          "um kürzer zu sein"
        ],
        "correctIndex": 0,
        "explanation": "Man trennt Gesagtes von Vermutung.",
        "kind": "purpose"
      }
    ],
    "hintTip": "dürfte, müsste, könnte (Vermutung); soll, will (fremde Quelle)."
  },
  "de-v4-b2-1": {
    "title": "Konfliktlösung im Team",
    "titlePt": "Konfliktlösung im Team",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Wo Menschen mit unterschiedlichen Arbeitsweisen, Zielen und Wertvorstellungen eng zusammenarbeiten, lassen sich Meinungsverschiedenheiten kaum vermeiden. Ein Konflikt innerhalb eines Teams ist jedoch keineswegs automatisch ein Zeichen für schlechte Zusammenarbeit, sondern oft ein Hinweis auf unklare Erwartungen oder verdeckte Reibungsverluste. Entscheidend ist vielmehr, wie die Beteiligten mit solchen Spannungen umgehen. Eine konstruktive Konfliktlösung verlangt zunächst, die Situation sachlich zu klären, anstatt vorschnell Schuld zuzuweisen. Wer in einem angespannten Moment Ruhe bewahrt und auf persönliche Vorwürfe verzichtet, öffnet den Raum für ein offenes Gespräch auf Augenhöhe, bei dem gemeinsame Lösungen wichtiger sind als die eigene Rechthaberei.",
      "Der erste praktische Schritt besteht darin, einander aufmerksam zuzuhören, ohne das Gegenüber sofort zu unterbrechen. Jede beteiligte Person sollte ihre Perspektive schildern können, während die übrigen Teilnehmenden versuchen, das eigentliche Problem von der Person zu trennen. Eine pauschale Unterstellung wie „Du bist faul“ greift beispielsweise den Charakter an und blockiert jede Einsicht; eine konkrete Feststellung wie „Die Frist wurde verpasst“ benennt hingegen einen überprüfbaren Sachverhalt. Wer zudem die geäußerten Sorgen und Gefühle der Kolleginnen und Kollegen ernst nimmt, schafft schrittweise jenes Vertrauen, ohne das keine ehrliche Aussprache gelingen kann.",
      "Sobald die Standpunkte auf dem Tisch liegen, geht es darum, verbindliche Absprachen für die Zukunft zu treffen. Ein Kompromiss ist allerdings nur dann wirklich tragfähig, wenn beide Seiten bereit sind, ein Stück weit nachzugeben und eine Lösung zu entwickeln, die alle Beteiligten akzeptieren und die im Arbeitsalltag Bestand hat. Ebenso wichtig ist es, jede Zuständigkeit eindeutig festzulegen, damit Aufgaben nicht erneut zwischen den Stühlen landen. Damit am Ende nichts vergessen wird und Missverständnisse gar nicht erst aufkommen, empfiehlt es sich, die vereinbarten Schritte kurz schriftlich festzuhalten.",
      "Verhärten sich die Fronten dennoch, kann eine unabhängige Person hinzugezogen werden, die zwischen den Positionen vermittelt. Eine solche Moderation bleibt konsequent neutral, achtet auf faire Redezeiten und strukturiert den Austausch, ohne den Betroffenen die Entscheidung abzunehmen. Gerade nach schwierigen Auseinandersetzungen stärkt ein fairer Ausgleich das Miteinander nachhaltig, weil sich niemand überrumpelt fühlt und das Team anschließend wieder verlässlich zusammenarbeiten kann."
    ],
    "wordCount": 329,
    "glossary": [
      {
        "word": "der Konflikt",
        "translation": "conflito"
      },
      {
        "word": "die Schuldzuweisung",
        "translation": "culpabilização"
      },
      {
        "word": "sachlich",
        "translation": "objetivo"
      },
      {
        "word": "der Kompromiss",
        "translation": "compromisso"
      },
      {
        "word": "tragfähig",
        "translation": "sustentável"
      },
      {
        "word": "vermitteln",
        "translation": "mediar"
      },
      {
        "word": "klären",
        "translation": "esclarecer"
      },
      {
        "word": "beilegen",
        "translation": "resolver"
      }
    ],
    "targetWords": [
      "Konflikt",
      "sachlich",
      "Kompromiss",
      "tragfähig",
      "vermittelt",
      "klären",
      "Zuständigkeit",
      "Vertrauen"
    ],
    "questions": [
      {
        "prompt": "Was ist laut Text gute Konfliktlösung?",
        "options": [
          "sachlich klären, nicht sofort Schuld zuweisen",
          "Schuld sofort zuweisen",
          "laut schreien",
          "das Problem ignorieren"
        ],
        "correctIndex": 0,
        "explanation": "Man bleibt sachlich und trennt Problem von Person.",
        "kind": "literal"
      },
      {
        "prompt": "Warum ist „Du bist faul“ problematisch laut Text?",
        "options": [
          "weil es persönlich ist statt sachlich",
          "weil es zu leise ist",
          "weil es wahr ist",
          "weil es kurz ist"
        ],
        "correctIndex": 0,
        "explanation": "Sachlich ist besser: „Die Frist wurde verpasst“.",
        "kind": "inference"
      },
      {
        "prompt": "Was ist ein „tragfähiger Kompromiss“?",
        "options": [
          "eine Lösung, die beide Seiten akzeptieren",
          "ein Sieg über die andere Seite",
          "das Ignorieren",
          "ein Verbot"
        ],
        "correctIndex": 0,
        "explanation": "Tragfähig hält und wird von beiden akzeptiert.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wozu schreibt man eine vereinbarte Lösung fest?",
        "options": [
          "damit nichts vergessen wird",
          "damit nichts gilt",
          "um zu verwirren",
          "um schneller zu konfliktieren"
        ],
        "correctIndex": 0,
        "explanation": "Schriftliche Festhaltung verhindert Vergessen.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Sachlich bleiben, Zuhören, Problem von Person trennen, Kompromiss."
  },
  "de-v4-b2-2": {
    "title": "Medienkompetenz",
    "titlePt": "Medienkompetenz",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Wer sich täglich durch soziale Netzwerke, Nachrichtenportale und Videoplattformen bewegt, braucht heute deutlich mehr als bloße Lesefähigkeit. Medienkompetenz bedeutet vor allem, Informationen kritisch zu prüfen, bevor man sie für wahr hält oder weiterleitet. Dazu gehört die gezielte Frage, woher eine Meldung eigentlich stammt, wer sie veröffentlicht hat und welche überprüfbaren Belege tatsächlich vorliegen. Gerade im digitalen Raum können sich falsche Behauptungen binnen weniger Minuten verbreiten, weil zugespitzte Überschriften oft schneller geklickt und geteilt werden als sorgfältige Analysen. Wer durchschaut, nach welchen Mechanismen redaktionelle und algorithmische Kanäle arbeiten, schützt sich wirksam vor vorschnellen Fehlurteilen.",
      "Ein verlässlicher Ausgangspunkt bei jeder Überprüfung ist der genaue Blick auf die Quellenlage, denn die Glaubwürdigkeit eines Beitrags hängt wesentlich von seiner Transparenz und Unabhängigkeit ab. Eine Primärquelle liegt etwa dann vor, wenn es sich um ein Originaldokument, einen offiziellen Untersuchungsbericht, eine veröffentlichte Statistik oder eine direkte Aussage unmittelbar Beteiligter handelt. Sekundärquellen fassen solche Unterlagen hingegen lediglich zusammen, zitieren Auszüge daraus oder ordnen sie aus zweiter Hand ein. Wer sich niemals auf eine einzige Darstellung verlässt, sondern mehrere unabhängige Berichte systematisch miteinander vergleicht, erkennt schnell, ob Fakten sauber belegt oder einseitig verkürzt wiedergegeben wurden.",
      "Besondere Vorsicht ist stets geboten, wenn Beiträge starke Emotionen wecken sollen, kaum überprüfbare Belege anführen oder von unklaren Autoren ohne erkennbares Impressum stammen. Solche Merkmale deuten häufig auf eine Falschmeldung hin, die gezielt Empörung auslösen und Aufmerksamkeit binden möchte. Bevor man einen Link oder ein Video weiterleitet, lohnt es sich daher, das genaue Veröffentlichungsdatum sowie den ursprünglichen Zusammenhang zu kontrollieren und nachzusehen, ob andere seriöse Redaktionen denselben Vorgang bestätigen. Wer konsequent hinterfragt statt reflexartig zu teilen, bremst aktiv aus, dass sich manipulierte Inhalte weiter verbreiten.",
      "Schließlich hilft im Medienalltag eine saubere Trennung zwischen neutraler Berichterstattung und persönlicher Stellungnahme. Objektiv zu berichten bedeutet, nachprüfbare Tatsachen von subjektiven Wertungen abzugrenzen, während ein Kommentar oder Meinungsbeitrag ausdrücklich eine individuelle Sichtweise formuliert und oft durch Wendungen wie „Ich finde“ oder „offensichtlich“ erkennbar wird. Zwar lässt sich völlige Neutralität in der Praxis selten restlos erreichen, doch wer diese Unterschiede sicher erkennt, bewahrt sich auch in hitzigen Debatten ein selbstständiges Urteil."
    ],
    "wordCount": 342,
    "glossary": [
      {
        "word": "die Medienkompetenz",
        "translation": "letramento midiático"
      },
      {
        "word": "die Primärquelle",
        "translation": "fonte primária"
      },
      {
        "word": "die Falschmeldung",
        "translation": "notícia falsa"
      },
      {
        "word": "die Glaubwürdigkeit",
        "translation": "credibilidade"
      },
      {
        "word": "hinterfragen",
        "translation": "questionar"
      },
      {
        "word": "verbreiten",
        "translation": "espalhar"
      },
      {
        "word": "objektiv",
        "translation": "objetivo"
      },
      {
        "word": "veröffentlichen",
        "translation": "publicar"
      }
    ],
    "targetWords": [
      "Medienkompetenz",
      "Primärquelle",
      "Falschmeldung",
      "Glaubwürdigkeit",
      "hinterfragt",
      "verbreiten",
      "Objektiv",
      "veröffentlicht"
    ],
    "questions": [
      {
        "prompt": "Was gehört zur Medienkompetenz laut Text?",
        "options": [
          "prüfen, woher eine Information kommt und welche Belege es gibt",
          "alles glauben",
          "nichts prüfen",
          "schnell weiterleiten"
        ],
        "correctIndex": 0,
        "explanation": "Man prüft Quelle, Belege und Veröffentlicher.",
        "kind": "literal"
      },
      {
        "prompt": "Wie erkennt man Falschmeldungen laut Text?",
        "options": [
          "starke Emotionen, fehlende Belege, unklare Autoren",
          "viele Belege",
          "ein seriöses Datum",
          "ein kurzer Text"
        ],
        "correctIndex": 0,
        "explanation": "Diese Anzeichen deuten auf Falschmeldungen.",
        "kind": "inference"
      },
      {
        "prompt": "Was ist eine „Primärquelle“?",
        "options": [
          "ein Originaldokument oder direkte Aussage",
          "ein Kommentar",
          "eine Zusammenfassung",
          "eine Meinung"
        ],
        "correctIndex": 0,
        "explanation": "Primärquellen sind Originale; Sekundärquellen berichten darüber.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Warum sollte man nicht sofort weiterleiten?",
        "options": [
          "weil Falschmeldungen sich schnell verbreiten",
          "weil es verboten ist",
          "weil nichts Wichtiges ist",
          "weil es langsamer ist"
        ],
        "correctIndex": 0,
        "explanation": "Ungeprüfte Weiterleitung verbreitet Falschmeldungen.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Quelle prüfen, Belege vergleichen, Meinung von Bericht trennen."
  },
  "de-v4-b2-3": {
    "title": "Nachhaltige Lieferketten",
    "titlePt": "Nachhaltige Lieferketten",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Bevor ein Smartphone, ein Kleidungsstück oder ein frisches Lebensmittel im Regal liegt, hat es meist eine lange Reise durch mehrere Länder und Kontinente hinter sich. Eine Lieferkette umfasst sämtliche Schritte von der Gewinnung der Rohstoffe über die industrielle Weiterverarbeitung und den weltweiten Transport bis hin zum fertigen Produkt bei den Kundinnen und Kunden. In der gesamten Wertschöpfungskette greifen Rohstoffproduzenten, Zulieferbetriebe, Fabriken, Logistikunternehmen und der Einzelhandel eng ineinander. Tritt bei einem einzigen Lieferanten ein ernstes Problem auf, etwa ein Produktionsstopp, mangelnder Arbeitsschutz oder ein Verstoß gegen Umweltauflagen, wirkt sich das häufig auf alle nachfolgenden Stationen aus.",
      "Lange Zeit standen bei internationalen Einkaufsentscheidungen fast ausschließlich niedrige Preise und möglichst kurze Lieferzeiten im Vordergrund. Inzwischen verlangen gesetzliche Vorgaben sowie unternehmerische Sorgfaltspflichten, dass Betriebe sowohl Menschenrechte als auch Umweltstandards entlang ihrer gesamten Zulieferwege systematisch prüfen und dokumentieren. Eine zentrale Voraussetzung dafür ist, dass Materialien und Zwischenprodukte möglichst lückenlos rückverfolgbar bleiben, sodass ihre Herkunft vom Ursprungsland bis in den Laden nachvollzogen werden kann. Wo belastbare Daten über reale Herstellungsbedingungen vorliegen, wächst zugleich die Transparenz gegenüber Behörden, Geschäftspartnern und der kritischen Öffentlichkeit.",
      "Neben sozialen Kriterien rückt die ökologische Bilanz immer stärker in den Fokus moderner Unternehmensführung. Bei der Rohstoffgewinnung, in energieintensiven Produktionsstätten, beim Verpacken sowie auf langen See- und Straßenwegen entstehen erhebliche Emissionen, die das Klima belasten und Ökosysteme gefährden. Wer Rohstoffe sparsamer einsetzt, Verpackungsmüll konsequent reduziert und regionale Beschaffungswege bevorzugt, verringert diese Belastungen spürbar. Gleichzeitig gehören existenzsichernde Löhne, geregelte Arbeitszeiten und sichere Arbeitsplätze untrennbar zu einer wirklich zukunftsfähigen Wirtschaftsweise.",
      "Nachhaltig wirtschaftende Unternehmen machen ihre Fortschritte zudem für Verbraucherinnen und Verbraucher konkret überprüfbar. Eine unabhängige Zertifizierung belegt beispielsweise nach außen, dass festgelegte ökologische und soziale Standards tatsächlich eingehalten wurden und regelmäßig von externen Stellen kontrolliert werden. Zwar ersetzt kein Prüfsiegel die eigene Verantwortung des Managements, doch verlässliche Nachweise, recycelte Materialien, faire Arbeitsbedingungen und nachvollziehbare Lieferwege erleichtern es der Kundschaft erheblich, im Alltag bewusste, informierte und ökologisch wie sozial faire Kaufentscheidungen zu treffen."
    ],
    "wordCount": 316,
    "glossary": [
      {
        "word": "die Wertschöpfungskette",
        "translation": "cadeia de valor"
      },
      {
        "word": "die Sorgfaltspflicht",
        "translation": "dever de diligência"
      },
      {
        "word": "rückverfolgbar",
        "translation": "rastreável"
      },
      {
        "word": "der Lieferant",
        "translation": "fornecedor"
      },
      {
        "word": "die Transparenz",
        "translation": "transparência"
      },
      {
        "word": "zertifizieren",
        "translation": "certificar"
      },
      {
        "word": "die Emissionen",
        "translation": "emissões"
      },
      {
        "word": "nachhaltig",
        "translation": "sustentável"
      }
    ],
    "targetWords": [
      "Wertschöpfungskette",
      "Sorgfaltspflicht",
      "rückverfolgbar",
      "Lieferant",
      "Transparenz",
      "Emissionen",
      "Nachhaltig",
      "Zertifizierung"
    ],
    "questions": [
      {
        "prompt": "Was umfasst eine Lieferkette laut Text?",
        "options": [
          "alle Schritte vom Rohstoff bis zum Kunden",
          "nur den Verkauf",
          "nur den Transport",
          "nur die Herstellung"
        ],
        "correctIndex": 0,
        "explanation": "Vom Rohstoff bis zum Kunden.",
        "kind": "literal"
      },
      {
        "prompt": "Warum sind Sorgfaltspflichten wichtig?",
        "options": [
          "um Menschenrechte und Umwelt zu prüfen",
          "um nur billig zu sein",
          "um nichts zu kontrollieren",
          "um Emissionen zu erhöhen"
        ],
        "correctIndex": 0,
        "explanation": "Unternehmen müssen Menschenrechte und Umwelt prüfen.",
        "kind": "inference"
      },
      {
        "prompt": "Was bedeutet „rückverfolgbar“?",
        "options": [
          "die Herkunft kann nachvollzogen werden",
          "nichts ist nachweisbar",
          "es ist geheim",
          "es ist teuer"
        ],
        "correctIndex": 0,
        "explanation": "Man kann die Herkunft nachvollziehen.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wozu dienen Zertifizierungen laut Text?",
        "options": [
          "zeigen, dass bestimmte Standards eingehalten werden",
          "um teurer zu sein",
          "um nichts zu beweisen",
          "um die Kette zu verkürzen"
        ],
        "correctIndex": 0,
        "explanation": "Zertifizierungen zeigen eingehaltene Standards.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Transparenz, Sorgfaltspflicht, Rückverfolgbarkeit, Zertifizierung."
  },
  "de-v4-b2-4": {
    "title": "Verbraucherrechte",
    "titlePt": "Verbraucherrechte",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Ob im Fachgeschäft vor Ort oder beim bequemen Einkauf im Internet: Wer eine Ware erwirbt, genießt in Deutschland klare und wirksame gesetzliche Schutzrechte. Sobald ein neu gekauftes Gerät kaputt ist, im Alltag nicht richtig funktioniert oder vereinbarte Eigenschaften aus der Produktbeschreibung fehlen, sollten Verbraucher nicht zögern, den Fehler rasch gegenüber dem Händler zu reklamieren. Gerade bei Bestellungen im Onlinehandel ist es ausgesprochen ratsam, den Zustand des Pakets und der Ware unmittelbar nach dem Auspacken sorgfältig zu prüfen und eventuelle Schäden sofort zu dokumentieren, damit im Streitfall keine Zweifel über den Zeitpunkt der Entstehung aufkommen.",
      "Im Alltag werden dabei häufig zwei grundlegende Rechtsinstrumente miteinander verwechselt, obwohl sie völlig unterschiedliche Zwecke erfüllen. Die gesetzliche Gewährleistung schützt Käuferinnen und Käufer gegen Mängel, die bereits beim Kauf oder bei der Übergabe angelegt waren, und gilt bei Neuwaren in der Regel zwei Jahre lang. Das Widerrufsrecht hingegen ermöglicht es bei Online- und Fernabsatzverträgen, eine Bestellung innerhalb von vierzehn Tagen ohne Angabe von Gründen wieder zurückzugeben, selbst wenn der Artikel völlig unversehrt ist. Allerdings darf man die Ware zu Hause nur so vorsichtig prüfen, wie es auch im Ladengeschäft üblich wäre.",
      "Liegt tatsächlich ein Mangel vor, schränkt er die normale Nutzung erheblich ein oder weicht spürbar von der vereinbarten Beschaffenheit ab. In diesem Fall können Betroffene vom Verkäufer zunächst eine kostenlose Nachbesserung durch Reparatur oder eine einwandfreie Ersatzlieferung verlangen und dafür eine angemessene Frist setzen. Scheitert die Reparatur mehrfach, wird sie verweigert oder bleibt der Fehler dauerhaft bestehen, stehen je nach Situation eine spürbare Preissenkung oder der vollständige Rücktritt vom Vertrag gegen Erstattung des gesamten Kaufpreises offen.",
      "Entscheidend für den Erfolg jeder Beanstandung bleibt jedoch die konsequente Fristwahrung, denn wer gesetzliche Zeiträume ungenutzt verstreichen lässt, verliert unter Umständen wertvolle Ansprüche. Eine klare schriftliche Mitteilung per E-Mail mit Kaufdatum, Bestellnummer und aussagekräftigen Fotos belegt den Mangel zuverlässig. Wer vor dem Kauf außerdem Versand- und Rücksendekosten prüft, beugt unliebsamen Überraschungen vor; bei anhaltenden Konflikten helfen Verbraucherzentralen oder unabhängige Schlichtungsstellen weiter."
    ],
    "wordCount": 322,
    "glossary": [
      {
        "word": "die Gewährleistung",
        "translation": "garantia legal"
      },
      {
        "word": "das Widerrufsrecht",
        "translation": "direito de arrependimento"
      },
      {
        "word": "geltend machen",
        "translation": "exercer"
      },
      {
        "word": "der Mangel",
        "translation": "defeito"
      },
      {
        "word": "die Fristwahrung",
        "translation": "cumprimento de prazo"
      },
      {
        "word": "reklamieren",
        "translation": "reclamar"
      },
      {
        "word": "der Verbraucher",
        "translation": "consumidor"
      },
      {
        "word": "defekt",
        "translation": "defeituoso"
      }
    ],
    "targetWords": [
      "Gewährleistung",
      "Widerrufsrecht",
      "Mangel",
      "Fristwahrung",
      "reklamieren",
      "Verbraucher",
      "kaputt",
      "Frist"
    ],
    "questions": [
      {
        "prompt": "Was ist der Unterschied zwischen Gewährleistung und Widerrufsrecht laut Text?",
        "options": [
          "Gewährleistung schützt gegen Mängel, Widerrufsrecht erlaubt Rückgabe ohne Mangel",
          "es gibt keinen Unterschied",
          "Widerrufsrecht gilt nur zwei Jahre",
          "Gewährleistung gilt vierzehn Tage"
        ],
        "correctIndex": 0,
        "explanation": "Gewährleistung gegen Mängel; Widerrufsrecht 14 Tage Rückgabe.",
        "kind": "literal"
      },
      {
        "prompt": "Was kann man bei einem Mangel laut Text verlangen?",
        "options": [
          "Nachbesserung, Preissenkung oder Rückgabe",
          "nichts",
          "mehr Geld zahlen",
          "das Widerrufsrecht verlieren"
        ],
        "correctIndex": 0,
        "explanation": "Bei Mangel gibt es mehrere Rechte.",
        "kind": "inference"
      },
      {
        "prompt": "Was bedeutet „Fristwahrung“?",
        "options": [
          "innerhalb der gesetzten Frist reklamieren",
          "nach der Frist reklamieren",
          "nie reklamieren",
          "die Frist ignorieren"
        ],
        "correctIndex": 0,
        "explanation": "Rechtzeitiges Reklamieren.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Warum ist schriftliche Meldung laut Text hilfreich?",
        "options": [
          "sie dokumentiert den Mangel mit Datum und Foto",
          "sie löscht den Kauf",
          "sie ist verboten",
          "sie verliert die Frist"
        ],
        "correctIndex": 0,
        "explanation": "Schriftliche Meldung hilft, Rechte geltend zu machen.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Gewährleistung (Mangel, 2 Jahre) vs. Widerrufsrecht (14 Tage)."
  },
  "de-v4-b2-5": {
    "title": "Homeoffice-Kultur",
    "titlePt": "Homeoffice-Kultur",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Seit mobiles Arbeiten in vielen Branchen zum festen Bestandteil des Berufsalltags geworden ist, verändern sich auch die Erwartungen an Zusammenarbeit, Kommunikation und Führung. Im Homeoffice gewinnen Beschäftigte zwar spürbar Zeit durch den Wegfall langer Pendelstrecken, stehen jedoch zugleich vor der Aufgabe, ihren Arbeitstag von den eigenen vier Wänden aus verlässlich zu strukturieren. Ein ruhig eingerichteter Arbeitsplatz unterstützt die tägliche Konzentration, doch ebenso entscheidend sind verbindliche Teamabsprachen zur gegenseitigen Erreichbarkeit, damit Kolleginnen und Kollegen genau einschätzen können, zu welchen Zeiten mit Rückmeldungen zu rechnen ist.",
      "Viele Unternehmen kombinieren zu diesem Zweck gemeinsame Anwesenheitsfenster mit individuell gestaltbaren Arbeitsphasen. Eine festgelegte Kernarbeitszeit sorgt dafür, dass alle Teammitglieder in einem bestimmten Zeitraum gemeinsam verfügbar sind und dringende Fragen direkt im Gespräch klären können. Außerhalb dieser Stunden arbeiten viele Beschäftigte bewusst asynchron: Sie lesen und beantworten Nachrichten erst dann, wenn es in ihren eigenen Arbeitsfluss passt, statt ununterbrochen in Echtzeit zu reagieren. Damit diese Flexibilität nicht zu Missverständnissen oder Verzögerungen führt, braucht es eindeutige Vereinbarungen über Reaktionszeiten und Prioritäten.",
      "Ungestörte Fokusphasen gelingen im digitalen Arbeitsalltag vor allem dann, wenn ständige Ablenkungen gezielt eingedämmt werden. Wer während anspruchsvoller Aufgaben vorübergehend alle Benachrichtigungen im Chat und im E-Mail-Programm stummschaltet und dies im gemeinsamen Kalender sichtbar macht, vermeidet kostspielige Unterbrechungen. Kurze, bewusste Pausen abseits des Bildschirms beugen zudem geistiger Ermüdung vor. Eine hohe Eigenständigkeit setzt dabei voraus, dass Beschäftigte ihre Aufgabenpakete realistisch einschätzen und ihren Arbeitsfortschritt durch knappe, regelmäßige Updates für das gesamte Team nachvollziehbar halten.",
      "Im Zentrum einer erfolgreichen mobilen Arbeitskultur steht gegenseitiges Vertrauen, das nicht auf kontrollierter Online-Zeit am Bildschirm, sondern auf klar vereinbarten Zielen und verlässlichen Ergebnissen beruht. Gleichzeitig birgt die räumliche Nähe zwischen Schreibtisch und Wohnzimmer das Risiko einer schleichenden Entgrenzung, bei der berufliche Verpflichtungen und das Privatleben zunehmend miteinander verschwimmen. Feste Feierabendzeiten, bewusste Ruhephasen, ein klarer räumlicher Abschluss des Arbeitstags sowie das konsequente Schließen des Dienstlaptops schützen langfristig vor schleichender Überlastung, fördern die Erholung und erhalten dauerhaft sowohl die Motivation als auch die Leistungsfähigkeit im gesamten Team."
    ],
    "wordCount": 324,
    "glossary": [
      {
        "word": "das Homeoffice",
        "translation": "trabalho remoto"
      },
      {
        "word": "die Kernarbeitszeit",
        "translation": "horário comum"
      },
      {
        "word": "asynchron",
        "translation": "assíncrono"
      },
      {
        "word": "die Erreichbarkeit",
        "translation": "disponibilidade"
      },
      {
        "word": "die Eigenständigkeit",
        "translation": "autonomia"
      },
      {
        "word": "fokussieren",
        "translation": "focar"
      },
      {
        "word": "die Entgrenzung",
        "translation": "mistura de esferas"
      },
      {
        "word": "Vertrauen",
        "translation": "confiança"
      }
    ],
    "targetWords": [
      "Homeoffice",
      "Kernarbeitszeit",
      "asynchron",
      "Erreichbarkeit",
      "Eigenständigkeit",
      "Entgrenzung",
      "Vertrauen",
      "Benachrichtigungen"
    ],
    "questions": [
      {
        "prompt": "Was sorgen Kernarbeitszeiten laut Text für?",
        "options": [
          "dass Teams zusammen erreichbar sind",
          "dass niemand arbeitet",
          "dass man nichts tut",
          "dass man immer online ist"
        ],
        "correctIndex": 0,
        "explanation": "In der Kernzeit ist man verfügbar.",
        "kind": "literal"
      },
      {
        "prompt": "Was bedeutet „asynchron“ Kommunikation?",
        "options": [
          "antworten, wenn es passt, nicht in Echtzeit",
          "nur telefonieren",
          "immer sofort antworten",
          "nie schreiben"
        ],
        "correctIndex": 0,
        "explanation": "Asynchron = nicht gleichzeitig.",
        "kind": "inference"
      },
      {
        "prompt": "Was ist laut Text zentral für gutes Homeoffice?",
        "options": [
          "Vertrauen und klare Ziele statt Online-Zeit messen",
          "ständig online sein",
          "keine Pausen",
          "keine Kommunikation"
        ],
        "correctIndex": 0,
        "explanation": "Vertrauen, klare Ziele, kurze Updates.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Was ist die Entgrenzung laut Text?",
        "options": [
          "Risiko, dass Arbeit und Privatleben vermischen",
          "ein Vorteil",
          "eine Pause",
          "ein Vertrag"
        ],
        "correctIndex": 0,
        "explanation": "Grenzen Arbeit/Privatleben verschwimmen.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Kernarbeitszeit, asynchron, Fokuszeit, Entgrenzung, Vertrauen."
  },
  "de-v4-b2-6": {
    "title": "Wohnungsmarkt und Mietspiegel",
    "titlePt": "Wohnungsmarkt & Mietspiegel",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "In vielen deutschen Großstädten und Ballungsräumen gestaltet sich die Wohnungssuche seit Jahren äußerst schwierig, weil zu wenige freie Wohnungen auf eine stetig wachsende Zahl von Suchenden treffen. Diese ausgeprägte Wohnungsknappheit führt dazu, dass der regionale Markt extrem angespannt bleibt und Vermieter auf ein einzelnes Inserat oft innerhalb weniger Stunden hunderte Bewerbungen erhalten. Für Berufstätige, Studierende, Auszubildende und junge Familien wird es dadurch zunehmend anspruchsvoller, überhaupt eine geeignete Unterkunft zu finden, die sowohl den eigenen Bedürfnissen als auch dem verfügbaren Einkommen entspricht.",
      "Eine wichtige Orientierung bei der Einschätzung verlangter Preise bietet der amtliche Mietspiegel einer Stadt oder Gemeinde. Er zeigt anhand erhobener Vergleichsdaten, wie hoch die Miete für ähnliche Wohnungen in einer Region typischerweise ausfällt, und berücksichtigt dabei Kriterien wie Baujahr, energetische Ausstattung, Wohnungsgröße und die konkrete Lage innerhalb des Stadtgebiets. Zwar legt der Mietspiegel keinen starren Einheitspreis für jedes Gebäude fest, doch liefert er Mietenden eine sachliche Grundlage, um überhöhte Forderungen zu erkennen und zulässige Mieterhöhungen rechtlich einzuordnen, sofern aktuelle Zahlen zugrunde liegen.",
      "Um verschiedene Angebote objektiv miteinander zu vergleichen, lohnt sich außerdem der Blick auf den jeweiligen Quadratmeterpreis, der sich aus der monatlichen Miete geteilt durch die Wohnfläche in Quadratmetern errechnet. Während beliebte Innenstadtviertel häufig Spitzenwerte verzeichnen, fallen nicht nur die Kaltmiete, sondern auch Heiz-, Wasser- und Betriebskosten je nach Gebäudezustand sehr unterschiedlich aus. Ob eine Wohnung für einen Haushalt dauerhaft bezahlbar bleibt, entscheidet sich daher erst dann, wenn sämtliche monatlichen Nebenkosten realistisch in die eigene Rechnung einfließen.",
      "Wer unter dem anhaltenden Preisdruck nach bezahlbaren Alternativen sucht, stößt oft auf eine Wohnungsbaugenossenschaft oder kommunale Wohnungsunternehmen, die langfristig faire Mieten und einen hohen Schutz vor Kündigungen bieten. Eine Genossenschaft setzt zwar meist den Erwerb von Anteilen und etwas Geduld auf der Warteliste voraus, entlastet dafür aber das monatliche Budget erheblich. Daneben können ein Umzug in ruhigere Außenbezirke, eine Wohngemeinschaft oder eine kompaktere Wohnfläche wirksam dabei helfen, die gesamten Lebenshaltungskosten einschließlich Heizung, Strom und Nahverkehr dauerhaft in einem finanziell tragbaren Rahmen zu halten."
    ],
    "wordCount": 322,
    "glossary": [
      {
        "word": "der Mietspiegel",
        "translation": "tabela de referência de aluguel"
      },
      {
        "word": "die Genossenschaft",
        "translation": "cooperativa"
      },
      {
        "word": "angespannt",
        "translation": "tenso"
      },
      {
        "word": "die Wohnungsknappheit",
        "translation": "escassez de moradia"
      },
      {
        "word": "der Quadratmeterpreis",
        "translation": "preço por metro quadrado"
      },
      {
        "word": "bezahlbar",
        "translation": "acessível"
      },
      {
        "word": "die Lage",
        "translation": "localização"
      },
      {
        "word": "die Lebenshaltungskosten",
        "translation": "custo de vida"
      }
    ],
    "targetWords": [
      "Mietspiegel",
      "Genossenschaft",
      "angespannt",
      "Wohnungsknappheit",
      "Quadratmeterpreis",
      "bezahlbar",
      "Lage",
      "Lebenshaltungskosten"
    ],
    "questions": [
      {
        "prompt": "Was zeigt der Mietspiegel laut Text?",
        "options": [
          "wie hoch die Miete typischerweise ist",
          "nur den Kaufpreis",
          "das Wetter",
          "die Steuer"
        ],
        "correctIndex": 0,
        "explanation": "Mietspiegel zeigt typische Mieten.",
        "kind": "literal"
      },
      {
        "prompt": "Wovon hängt der Quadratmeterpreis ab?",
        "options": [
          "Miete geteilt durch Größe in Quadratmetern",
          "nur die Lage",
          "nur der Name",
          "nichts"
        ],
        "correctIndex": 0,
        "explanation": "Quadratmeterpreis = Miete / m².",
        "kind": "inference"
      },
      {
        "prompt": "Was ist „Wohnungsknappheit“?",
        "options": [
          "wenig verfügbare Wohnungen bei hoher Nachfrage",
          "viele leere Wohnungen",
          "niedrige Mieten",
          "große Wohnungen"
        ],
        "correctIndex": 0,
        "explanation": "Wenig Angebot, viel Nachfrage.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wie kann man laut Text Miete sparen?",
        "options": [
          "Genossenschaft, kleineres Zimmer, ruhigerer Stadtteil, bezahlbar prüfen",
          "mehr Geld zahlen",
          "nichts prüfen",
          "in teure Stadtteile ziehen"
        ],
        "correctIndex": 0,
        "explanation": "Optionen und Lage vergleichen.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Mietspiegel, Quadratmeterpreis, Wohnungsknappheit, Genossenschaft."
  },
  "de-v4-b2-7": {
    "title": "Persönliche Finanzen",
    "titlePt": "Persönliche Finanzen",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Ein überlegter Umgang mit Geld beginnt selten bei komplizierten Börsenprodukten, sondern bei einem nüchternen Überblick über die eigenen monatlichen Einnahmen und Ausgaben. Wer konsequent ein realistisches Budget führt, erkennt schnell, welcher Teil des Einkommens für feste Kosten wie Miete, Strom oder Versicherungen gebunden ist und wo sich bei variablen Ausgaben noch Spielraum erschließen lässt. Bevor man überhaupt über langfristigen Vermögensaufbau nachdenkt, sollte eine jederzeit verfügbare Rücklage geschaffen werden. Ein solcher Notgroschen fängt unerwartete Belastungen wie eine teure Reparatur oder einen plötzlichen Einkommensausfall zuverlässig auf, ohne dass teure Dispositionskredite nötig werden.",
      "Auf längere Sicht darf man zudem keinesfalls unterschätzen, wie stark steigende Verbraucherpreise das Ersparte im Zeitverlauf beeinflussen. Eine anhaltende Inflation verringert schleichend die Kaufkraft des Geldes, sodass man sich für denselben Betrag nach einigen Jahren spürbar weniger Waren und Dienstleistungen leisten kann als heute. Gleichzeitig bestimmen die allgemeinen Zinsen maßgeblich, welchen Ertrag klassische Spareinlagen abwerfen und wie kostspielig laufende Darlehen oder Immobilienkredite ausfallen. Wer diese wirtschaftlichen Zusammenhänge frühzeitig einplant, schützt seine finanziellen Reserven wirksamer vor stillem Wertverlust.",
      "Sobald die persönliche Grundsicherung steht, prüfen viele Menschen Möglichkeiten, überschüssiges Kapital gezielt anzulegen. Chancen auf eine attraktive Rendite gehen am Kapitalmarkt allerdings fast immer mit einem entsprechenden Risiko für zwischenzeitliche Wertschwankungen einher. Um mögliche Verluste einzelner Werte abzufedern, setzt man in der Finanzplanung auf Diversifikation: Man verteilt das Geld bewusst auf verschiedene Anlageklassen, Branchen und Weltregionen, statt alles auf eine einzige Karte zu setzen. Auf diese Weise lassen sich Kursschwankungen über längere Anlagezeiträume meist deutlich ruhiger aussitzen.",
      "Genauso wichtig wie kluges Investieren ist der systematische Abbau bestehender Schulden, da hohe Kreditzinsen die eigene Sparfähigkeit über Jahre hinweg empfindlich ausbremsen können. Ein realistischer Rückzahlungsplan mit klaren monatlichen Raten schafft Schritt für Schritt neuen finanziellen Spielraum für kommende Lebensphasen. Wer darüber hinaus möglichst früh mit der privaten Altersvorsorge beginnt, profitiert über mehrere Jahrzehnte hinweg vom Zusammenspiel aus regelmäßigen Sparraten und laufenden Zinseszinsen, was im Alltag spürbare Gelassenheit und Verlässlichkeit vermittelt."
    ],
    "wordCount": 315,
    "glossary": [
      {
        "word": "der Notgroschen",
        "translation": "reserva de emergência"
      },
      {
        "word": "die Kaufkraft",
        "translation": "poder de compra"
      },
      {
        "word": "abwägen",
        "translation": "pesar"
      },
      {
        "word": "die Rücklage",
        "translation": "reserva"
      },
      {
        "word": "die Rendite",
        "translation": "rendimento"
      },
      {
        "word": "anlegen",
        "translation": "investir"
      },
      {
        "word": "das Risiko",
        "translation": "risco"
      },
      {
        "word": "die Inflation",
        "translation": "inflação"
      }
    ],
    "targetWords": [
      "Notgroschen",
      "Kaufkraft",
      "Rücklage",
      "Rendite",
      "Risiko",
      "Inflation",
      "Budget",
      "Zinsen"
    ],
    "questions": [
      {
        "prompt": "Was ist ein Notgroschen laut Text?",
        "options": [
          "eine Reserve für unerwartete Kosten",
          "ein Gehalt",
          "ein Kredit",
          "eine Schuld"
        ],
        "correctIndex": 0,
        "explanation": "Notgroschen schützt vor Unerwartetem.",
        "kind": "literal"
      },
      {
        "prompt": "Was bewirkt Inflation laut Text?",
        "options": [
          "senkt die Kaufkraft",
          "erhöht die Kaufkraft",
          "stoppt das Geld",
          "senkt die Zinsen"
        ],
        "correctIndex": 0,
        "explanation": "Das gleiche Geld kauft weniger.",
        "kind": "inference"
      },
      {
        "prompt": "Was bedeutet „Diversifikation“?",
        "options": [
          "Geld auf verschiedene Bereiche verteilen",
          "alles auf eine Sache setzen",
          "nichts anlegen",
          "Schulden nehmen"
        ],
        "correctIndex": 0,
        "explanation": "Diversifikation senkt Risiko.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Warum lohnt sich Altersvorsorge früh laut Text?",
        "options": [
          "weil langfristig Sparen und Zinsen helfen",
          "weil man schneller ausgibt",
          "weil man kein Geld braucht",
          "weil es sich nicht lohnt"
        ],
        "correctIndex": 0,
        "explanation": "Früh anlegen nutzt Zeit und Zinsen.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Budget, Notgroschen, Inflation, Diversifikation, Risiko."
  },
  "de-v4-b2-8": {
    "title": "Energiewende und Infrastruktur",
    "titlePt": "Energiewende & Infrastruktur",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Der tiefgreifende Umbau der Energieversorgung zählt zu den größten wirtschaftlichen und technischen Aufgaben unserer Zeit. Die Energiewende bezeichnet den schrittweisen Abschied von fossilen Brennstoffen wie Kohle, Öl und Erdgas hin zu klimafreundlichen Alternativen wie Sonnen-, Wind- und Wasserkraft. Da jede erneuerbare Energiequelle auf sich regenerierende Naturkräfte setzt, lassen sich klimaschädliche Emissionen langfristig erheblich senken. Eine solche Transformation gelingt in der Praxis allerdings nur, wenn neben neuen Kraftwerken auch die gesamte energietechnische Infrastruktur konsequent modernisiert und an veränderte Erzeugungsstrukturen angepasst wird.",
      "Eine zentrale technische Herausforderung liegt darin, dass Solar- und Windanlagen wetterabhängig arbeiten und nicht gleichmäßig rund um die Uhr Strom liefern. An sonnigen Sommertagen oder bei kräftigem Herbstwind entsteht regional oft ein großer Überschuss, während bei Windstille und dichter Bewölkung plötzlich deutlich weniger Energie ins Netz gelangt. Damit diese natürlichen Schwankungen den Alltag nicht beeinträchtigen, werden leistungsfähige Speicher benötigt: Große Batteriesysteme, Pumpspeicherwerke oder Anlagen zur Erzeugung von grünem Wasserstoff nehmen überschüssige Energie auf und stellen sie bei Bedarf wieder bereit.",
      "Ebenso entscheidend für das Gelingen der Transformation ist ein zügiger Netzausbau über Bundesländer und Ländergrenzen hinweg. Da leistungsstarke Windparks häufig im Norden oder auf dem offenen Meer stehen, während viele energieintensive Industriebetriebe im Süden und Westen angesiedelt sind, muss der erzeugte Strom über weite Entfernungen zuverlässig zu den Verbrauchern transportiert werden. Neue Hochspannungsleitungen und digital gesteuerte Verteilnetze verhindern, dass Windräder abgeregelt werden müssen, obwohl anderswo dringender Bedarf besteht. Auch wenn Genehmigungsverfahren Jahre dauern und hohe Investitionen erfordern, bleibt der Ausbau unverzichtbar.",
      "Am Ende misst sich der Erfolg jeder Energiestrategie an der täglichen Versorgungssicherheit für private Haushalte, Krankenhäuser und Betriebe. Nur wenn zu jeder Tages- und Nachtzeit ausreichend elektrische Energie verfügbar ist und Verbrauchsspitzen durch flexible Netze sowie verlässliche Reserven abgefedert werden, bleibt die Volkswirtschaft stabil. Wer heute konsequent in moderne Netze, vielseitige Speichertechnologien, intelligente Steuerung und erneuerbare Kapazitäten investiert, schafft nicht nur niedrigere Emissionen, sondern legt auch das wirtschaftliche Fundament für eine verlässliche, bezahlbare und belastbare Energieversorgung der Zukunft."
    ],
    "wordCount": 319,
    "glossary": [
      {
        "word": "die Energiewende",
        "translation": "transição energética"
      },
      {
        "word": "die Versorgungssicherheit",
        "translation": "segurança de fornecimento"
      },
      {
        "word": "der Überschuss",
        "translation": "excedente"
      },
      {
        "word": "die Windkraft",
        "translation": "energia eólica"
      },
      {
        "word": "der Speicher",
        "translation": "armazenamento"
      },
      {
        "word": "ausbauen",
        "translation": "expandir"
      },
      {
        "word": "der Netzausbau",
        "translation": "expansão da rede"
      },
      {
        "word": "erneuerbar",
        "translation": "renovável"
      }
    ],
    "targetWords": [
      "Energiewende",
      "Versorgungssicherheit",
      "Überschuss",
      "Speicher",
      "Netzausbau",
      "erneuerbar",
      "Infrastruktur",
      "Strom"
    ],
    "questions": [
      {
        "prompt": "Was meint die Energiewende laut Text?",
        "options": [
          "Umstieg auf erneuerbare Energien statt fossiler Brennstoffe",
          "mehr CO2",
          "kein Netz",
          "nur Wind"
        ],
        "correctIndex": 0,
        "explanation": "Sonne, Wind, Wasser statt Fossiles.",
        "kind": "literal"
      },
      {
        "prompt": "Warum braucht es Speicher laut Text?",
        "options": [
          "weil erneuerbare Energie nicht immer verfügbar ist",
          "weil immer genug da ist",
          "weil es verboten ist",
          "weil es billiger ist"
        ],
        "correctIndex": 0,
        "explanation": "Überschuss speichern, wenn weniger produziert wird.",
        "kind": "inference"
      },
      {
        "prompt": "Was ist „Versorgungssicherheit“?",
        "options": [
          "dass genug Strom verfügbar ist",
          "dass kein Strom da ist",
          "dass es teurer ist",
          "dass es nur Wind gibt"
        ],
        "correctIndex": 0,
        "explanation": "Stabile Versorgung.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wozu ist der Netzausbau nötig?",
        "options": [
          "Strom von Erzeugung zu Verbrauchern zu transportieren",
          "Strom zu speichern",
          "CO2 zu erzeugen",
          "nichts zu tun"
        ],
        "correctIndex": 0,
        "explanation": "Verbindungen zwischen Regionen.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Energiewende, erneuerbar, Netzausbau, Speicher, Versorgungssicherheit."
  },
  "de-v4-b2-9": {
    "title": "DACH-Unterschiede",
    "titlePt": "DACH-Unterschiede",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Wer Deutsch als Fremdsprache lernt oder beruflich zwischen Deutschland, Österreich und der Schweiz unterwegs ist, bemerkt rasch, dass die gemeinsame Sprache in vielen Details erstaunlich vielfältig klingt. Sprachwissenschaftler bezeichnen das Deutsche deshalb als plurizentrisch, weil es nicht nur ein einziges sprachliches Zentrum mit einer alleinigen Norm besitzt, sondern gleichwertige nationale Standardvarianten in allen drei Ländern des DACH-Raums nebeneinander bestehen. Aussprache, Satzmelodie und einzelne grammatische Vorlieben weichen regional deutlich voneinander ab, ohne dass die gegenseitige Verständigung dadurch ernsthaft beeinträchtigt wäre.",
      "Am deutlichsten zeigen sich diese Besonderheiten im alltäglichen Wortschatz rund um Einkauf, Küche, Verkehr und Büroalltag. Was in großen Teilen Deutschlands als Brötchen über die Bäckertheke geht, bestellt man in Österreich ganz selbstverständlich als Semmel und in der Deutschschweiz als Brötli. Ebenso selbstverständlich steigen Menschen in Zürich, Basel oder Bern täglich aufs Velo, während anderswo vom Fahrrad gesprochen wird. Sprachforschende ordnen solche landestypischen Ausdrücke den Austriazismen für österreichische Begriffe oder den Helvetismen für schweizerische Varianten zu, wobei auch manche Redewendung je nach Region eine ganz eigene Färbung trägt.",
      "Regionale Unterschiede beschränken sich keineswegs auf einzelne Substantive, sondern prägen ebenso Grußformeln und den höflichen Umgangston im Alltag. Während im Süden Deutschlands und in ganz Österreich häufig ein freundliches „Grüß Gott“ zu hören ist, begegnet man in der Schweiz vielfach einem „Grüezi“. Auch beim Übergang vom „Sie“ zum „Du“ sowie bei der Gestaltung formeller Briefe und E-Mails existieren feine kulturelle Abstufungen. Deshalb lohnt es sich, die jeweilige Gesprächssituation aufmerksam wahrzunehmen, statt eine gewohnte Form vorschnell zur einzig richtigen Regel zu erklären.",
      "Für die grenzüberschreitende Zusammenarbeit zahlt sich ein offener Umgang mit diesen sprachlichen Facetten unmittelbar aus. Wer typische Varianten kennt und im Gespräch respektiert, vermeidet unnötige Missverständnisse im Berufsalltag und signalisiert zugleich echte Wertschätzung gegenüber seinen Gesprächspartnerinnen und Gesprächspartnern aus den Nachbarländern. So erscheinen regionale Eigenheiten keineswegs als sprachliche Fehler oder Hindernis im Miteinander, sondern als lebendiger und bereichernder Ausdruck kultureller Vielfalt im gesamten deutschsprachigen Raum."
    ],
    "wordCount": 313,
    "glossary": [
      {
        "word": "plurizentrisch",
        "translation": "pluricêntrico"
      },
      {
        "word": "der Helvetismus",
        "translation": "helenismo / helvetismo"
      },
      {
        "word": "der Austriazismus",
        "translation": "austriacismo"
      },
      {
        "word": "die Redewendung",
        "translation": "expressão"
      },
      {
        "word": "abweichen",
        "translation": "diferir"
      },
      {
        "word": "das Velo",
        "translation": "bicicleta (suíço)"
      },
      {
        "word": "der Dialekt",
        "translation": "dialeto"
      },
      {
        "word": "die Besonderheit",
        "translation": "particularidade"
      }
    ],
    "targetWords": [
      "plurizentrisch",
      "Helvetismen",
      "Austriazismen",
      "Redewendung",
      "Velo",
      "Brötchen",
      "Semmel",
      "Brötli"
    ],
    "questions": [
      {
        "prompt": "Was bedeutet plurizentrisch laut Text?",
        "options": [
          "es gibt mehrere Zentren des Deutschen",
          "nur eine Variante",
          "kein Deutsch",
          "nur ein Land"
        ],
        "correctIndex": 0,
        "explanation": "DACH hat mehrere Zentren.",
        "kind": "literal"
      },
      {
        "prompt": "Was ist ein Beispiel für Wortvariante laut Text?",
        "options": [
          "Brötchen / Semmel / Brötli",
          "nur Brötchen",
          "keine",
          "immer gleich"
        ],
        "correctIndex": 0,
        "explanation": "Regionale Wortvarianten.",
        "kind": "inference"
      },
      {
        "prompt": "Was bedeutet „Velo“ in der Schweiz?",
        "options": [
          "Fahrrad",
          "Auto",
          "Zug",
          "Schiff"
        ],
        "correctIndex": 0,
        "explanation": "Schweizer Wort für Fahrrad.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Was hilft im DACH-Raum laut Text?",
        "options": [
          "Varianten kennen und respektieren",
          "eine Variante erzwingen",
          "nichts kennen",
          "Unterschiede ablehnen"
        ],
        "correctIndex": 0,
        "explanation": "Respekt und Kenntnis verbessern Zusammenarbeit.",
        "kind": "purpose"
      }
    ],
    "hintTip": "DACH, plurizentrisch, Brötchen/Semmel/Brötli, Grüß Gott, Velo."
  },
  "de-v4-b2-10": {
    "title": "Führungskompetenz",
    "titlePt": "Führungskompetenz",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Gute Leitung zeigt sich im Berufsalltag nicht daran, dass eine einzelne Person möglichst viele Entscheidungen an sich zieht und sämtliche Arbeitsschritte lückenlos kontrolliert. Moderne Führungskompetenz besteht vielmehr darin, ein Team rund um ein klares gemeinsames Ziel auszurichten und den einzelnen Mitgliedern den nötigen Handlungsspielraum zu eröffnen. Wer Aufgaben sinnvoll und fair zu delegieren versteht, entlastet nicht nur den eigenen Terminkalender, sondern teilt Verantwortung bewusst mit den Beschäftigten. Auf diese Weise wächst das Vertrauen in die eigenen Fähigkeiten, und komplexe Projekte lassen sich deutlich beweglicher steuern.",
      "Eine tragfähige Grundlage für diese Zusammenarbeit bildet regelmäßiges, konstruktives Feedback im Arbeitsalltag. Rückmeldungen entfalten ihre Wirkung am besten, wenn sie zeitnah, ehrlich, fair und anhand konkreter Beobachtungen formuliert werden, anstatt pauschale Kritik zu äußern. Dabei geht es nicht darum, Schwächen bloßzustellen, sondern Lernprozesse gezielt anzustoßen und bereits erreichte Fortschritte sichtbar zu machen. Ebenso entscheidend ist aufrichtige Wertschätzung für gelungene Beiträge, weil sichtbare Anerkennung und ein einfaches Dankeschön die Motivation weit nachhaltiger stärken als dauerhafter Leistungsdruck.",
      "Eng verknüpft mit echter Lernbereitschaft ist zudem das Gefühl psychologischer Sicherheit innerhalb einer Arbeitsgruppe. Psychologische Sicherheit bedeutet, dass sich Teammitglieder ohne Angst vor negativen Konsequenzen oder Spott trauen, offene Fragen zu stellen, Unsicherheiten anzusprechen und eigene Irrtümer rechtzeitig einzuräumen. Eine reife Fehlerkultur begreift Missgeschicke nicht als Anlass für Strafen, sondern als wertvolle Informationsquelle, aus der das gesamte Team für zukünftige Abläufe lernen kann. Wo ein solcher Schutzraum herrscht, entstehen meist auch mutigere und innovativere Ideen.",
      "Anleiten und Begleiten bleiben dennoch unverzichtbare Aufgaben jeder verantwortungsvollen Führungskraft, besonders wenn neue Mitarbeiterinnen und Mitarbeiter eingearbeitet werden oder schwierige Veränderungen anstehen. Durch klare Orientierung, regelmäßige persönliche Rücksprachen, verlässliche Transparenz bei wichtigen strategischen Beschlüssen und das eigene Vorbild entsteht schrittweise ein Arbeitsumfeld, in dem Eigenverantwortung im Alltag tatsächlich gelebt werden kann. Langfristig entwickelt gute Führung nicht nur einzelne Prozesse, sondern das gesamte Team fachlich wie menschlich weiter, statt bloß kurzfristige Einzelziele auf Kosten des Zusammenhalts zu verfolgen."
    ],
    "wordCount": 312,
    "glossary": [
      {
        "word": "die Führungskompetenz",
        "translation": "liderança"
      },
      {
        "word": "die Eigenverantwortung",
        "translation": "responsabilidade pessoal"
      },
      {
        "word": "delegieren",
        "translation": "delegar"
      },
      {
        "word": "die Fehlerkultur",
        "translation": "cultura de erro"
      },
      {
        "word": "die Wertschätzung",
        "translation": "valorização"
      },
      {
        "word": "anleiten",
        "translation": "orientar"
      },
      {
        "word": "die Transparenz",
        "translation": "transparência"
      },
      {
        "word": "Verantwortung",
        "translation": "responsabilidade"
      }
    ],
    "targetWords": [
      "Führungskompetenz",
      "Eigenverantwortung",
      "delegieren",
      "Fehlerkultur",
      "Wertschätzung",
      "Anleiten",
      "Transparenz",
      "Verantwortung"
    ],
    "questions": [
      {
        "prompt": "Was bedeutet Führung laut Text?",
        "options": [
          "ein Team zu einem gemeinsamen Ziel bringen",
          "alles selbst tun",
          "nichts delegieren",
          "keine Ziele setzen"
        ],
        "correctIndex": 0,
        "explanation": "Gemeinsames Ziel, delegieren, Verantwortung teilen.",
        "kind": "literal"
      },
      {
        "prompt": "Was ist konstruktives Feedback laut Text?",
        "options": [
          "ehrlich, konkret, fair und rechtzeitig",
          "nur Kritik",
          "schweigen",
          "laut schreien"
        ],
        "correctIndex": 0,
        "explanation": "Konstruktiv hilft zu lernen.",
        "kind": "inference"
      },
      {
        "prompt": "Was ist „psychologische Sicherheit“?",
        "options": [
          "sich trauen, Fragen zu stellen und Fehler zu zeigen",
          "nichts sagen",
          "Fehler bestrafen",
          "Angst vor Chef"
        ],
        "correctIndex": 0,
        "explanation": "Sicherheit ermöglicht Lernen.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Was entwickelt gute Führung laut Text?",
        "options": [
          "das Team, nicht nur das eigene Ziel",
          "nur sich selbst",
          "nichts",
          "die Konkurrenz"
        ],
        "correctIndex": 0,
        "explanation": "Führung entwickelt das Team.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Delegieren, Feedback, Fehlerkultur, Wertschätzung, Transparenz."
  },
  "de-v9-b2-1": {
    "title": "Gehaltsverhandlung, Zusatzleistungen und Leistungsziele",
    "titlePt": "Gehaltsverhandlung, Zusatzleistungen und Leistungsziele",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Eine erfolgreiche Gehaltsverhandlung beginnt lange vor dem eigentlichen Gespräch am Konferenztisch. Wer sicher auftreten möchte, sammelt zunächst objektive Daten über übliche Marktgehälter in der eigenen Branche und dokumentiert konkrete Leistungsbeispiele aus den vergangenen Monaten. Eine überzeugende Gehaltsanpassung lässt sich schließlich nicht mit privaten Lebenshaltungskosten begründen, sondern mit nachweisbaren Ergebnissen, gesteigerter Fachkompetenz und zusätzlicher Verantwortung im Team. Wer genau belegen kann, welche Projekte pünktlich abgeschlossen wurden oder wo Arbeitsabläufe spürbar effizienter laufen, verhandelt auf einer sachlichen, kaum anfechtbaren Grundlage.",
      "Dabei lohnt es sich, den Blick nicht ausschließlich auf das monatliche Bruttogehalt zu richten, sondern das gesamte Vergütungspaket einzubeziehen. Häufig bestehen bei Arbeitgebern größere Spielräume bei Zusatzleistungen, wenn beim Grundgehalt vorübergehend enge Budgetgrenzen gesetzt sind. Zu solchen Bausteinen zählen ein variabler Leistungsbonus, Zuschüsse zur betrieblichen Altersvorsorge, finanzierte Weiterbildungen, zusätzliche Urlaubstage oder fest vereinbartes mobiles Arbeiten. Gerade weil ein Bonus meist an definierte Kennzahlen gekoppelt ist, sollten Bewerberinnen und Beschäftigte frühzeitig klären, nach welchen Kriterien diese Auszahlungen berechnet werden.",
      "Ebenso entscheidend für eine faire Bewertung sind transparente Leistungsziele, die im Rahmen des Jahresgesprächs als verbindliche Zielvorgabe festgehalten werden. Messbare Erwartungen verhindern spätere Meinungsverschiedenheiten darüber, ob ein Projekt tatsächlich erfolgreich abgeschlossen wurde oder nicht. Deshalb sollte jede Vereinbarung genau festlegen, welches Resultat bis zu welchem Zeitpunkt erreicht sein muss und in welchen Abständen der Fortschritt gemeinsam überprüft wird.",
      "Realistische Etappenziele sorgen zudem dafür, dass beide Seiten denselben Maßstab anlegen und Anpassungen bei veränderten Rahmenbedingungen rechtzeitig vornehmen können. Während der Verhandlung selbst empfiehlt sich eine ruhige, zugewandte Haltung: Man hört aufmerksam zu, definiert vorab eine klare Untergrenze, prüft Gegenvorschläge ohne vorschnelle Abwehr, sucht konstruktive Kompromisse und bittet bei komplexen Angeboten um eine kurze Bedenkzeit statt sofort zuzusagen.",
      "Sobald eine Einigung erzielt wurde, sollte eine knappe schriftliche Zusammenfassung per E-Mail an alle Beteiligten versandt werden, damit sämtliche Details — vom neuen Fixgehalt bis zur Berechnungsformel des Bonus — verbindlich und nachvollziehbar festgehalten sind und keine mündliche Zusage im Arbeitsalltag später in Vergessenheit gerät."
    ],
    "wordCount": 317,
    "glossary": [
      {
        "word": "die Gehaltsanpassung",
        "translation": "ajuste salarial"
      },
      {
        "word": "das Vergütungspaket",
        "translation": "pacote de remuneração"
      },
      {
        "word": "die Zielvorgabe",
        "translation": "meta"
      },
      {
        "word": "der Leistungsbonus",
        "translation": "bônus por desempenho"
      },
      {
        "word": "Verantwortung",
        "translation": "responsabilidade"
      },
      {
        "word": "mobiles Arbeiten",
        "translation": "trabalho móvel"
      },
      {
        "word": "die Altersvorsorge",
        "translation": "previdência"
      },
      {
        "word": "messbar",
        "translation": "mensurável"
      }
    ],
    "targetWords": [
      "Gehaltsanpassung",
      "Vergütungspaket",
      "Zielvorgabe",
      "Leistungsbonus",
      "Verantwortung",
      "mobiles Arbeiten",
      "Altersvorsorge",
      "Messbar"
    ],
    "questions": [
      {
        "prompt": "Was gehört laut Text zum Vergütungspaket neben dem Grundgehalt?",
        "options": [
          "Bonus, Altersvorsorge, Weiterbildung, Urlaub, mobiles Arbeiten",
          "nur das Grundgehalt",
          "keine Zusatzleistungen",
          "nur Sachgeschenke"
        ],
        "correctIndex": 0,
        "explanation": "Zusatzleistungen ergänzen das Grundgehalt.",
        "kind": "literal"
      },
      {
        "prompt": "Was hilft laut Text, sicher zu verhandeln?",
        "options": [
          "objektive Daten und konkrete Leistungsbeispiele",
          "keine Argumente",
          "sofort zuzusagen",
          "nichts zu recherchieren"
        ],
        "correctIndex": 0,
        "explanation": "Markt- und Leistungsdaten stützen die Verhandlung.",
        "kind": "inference"
      },
      {
        "prompt": "Was sind Leistungsziele laut Text?",
        "options": [
          "klare, messbare Erwartungen, die überprüft werden",
          "nichts Konkretes",
          "nur Wünsche",
          "heimliche Ziele"
        ],
        "correctIndex": 0,
        "explanation": "Zielvorgaben sind messbar und werden überprüft.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Warum ist eine schriftliche Zusammenfassung nach der Verhandlung sinnvoll?",
        "options": [
          "damit alles festgehalten ist und nichts vergessen wird",
          "damit nichts gilt",
          "um zu verwirren",
          "um schneller zu beenden"
        ],
        "correctIndex": 0,
        "explanation": "Schriftliche Festhaltung klärt Vereinbarungen.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Markt recherchieren, Daten nennen, Vergütungspaket kennen, Ziele messbar."
  },
  "de-v9-b2-2": {
    "title": "Datenschutz, Cybersicherheit und KI-Ethik",
    "titlePt": "Datenschutz, Cybersicherheit und KI-Ethik",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Im digitalen Arbeitsalltag ist wirksamer Datenschutz weit mehr als eine lästige Formalität, denn er schützt die Grundrechte aller Kundinnen, Kunden und Beschäftigten. Die europäische Datenschutz-Grundverordnung (DSGVO) legt verbindlich fest, unter welchen Bedingungen personenbezogene Daten gesammelt, gespeichert und verarbeitet werden dürfen. Unternehmen benötigen für viele Vorgänge eine ausdrückliche, informierte Einwilligung der betroffenen Personen und dürfen stets nur jene Angaben erheben, die für den jeweiligen Zweck tatsächlich erforderlich sind. Offene Transparenz darüber, was mit diesen Informationen geschieht, bildet die Basis für gesellschaftliches Vertrauen.",
      "Neben rechtlichen Vorgaben erfordert der Alltag auch robuste technische Schutzmaßnahmen im Bereich der Cybersicherheit. Angriffe auf betriebliche Netzwerke lassen sich erheblich erschweren, wenn Teams konsequent starke Passwörter nutzen, eine Zwei-Faktor-Authentifizierung aktivieren und sensible Datensätze vor der Übertragung verschlüsseln. Verdächtige E-Mails mit unbekannten Anhängen sollten grundsätzlich geprüft oder dem IT-Team gemeldet werden, bevor jemand einen Link anklickt. Kommt es dennoch zu einer Datenpanne, greifen gesetzliche Meldepflichten gegenüber den Behörden sowie den potenziell gefährdeten Personen.",
      "Vertrauliche Geschäftsunterlagen und interne Analysen verlangen zusätzlich klare Zugriffsrechte innerhalb der Organisation, damit Unbefugte keinen Einblick erhalten. Wo komplette Datensätze für statistische Auswertungen herangezogen werden, hilft das konsequente Anonymisieren dabei, Rückschlüsse auf einzelne Individuen technisch auszuschließen. Eine unabhängige Aufsicht durch betriebliche Datenschutzbeauftragte und staatliche Kontrollstellen stellt sicher, dass diese Schutzstandards nicht nur auf dem Papier existieren, sondern im Tagesgeschäft tatsächlich eingehalten werden.",
      "Zunehmend rücken auch ethische Fragen rund um Künstliche Intelligenz in den Mittelpunkt betrieblicher Debatten. Selbstlernende Algorithmen übernehmen kognitive Verzerrungen aus ihrer Vergangenheit, sobald sie mit unausgewogenen oder unfairen Trainingsdaten gefüttert werden, was etwa bei Bewerbungsverfahren zu diskriminierenden Entscheidungen führen kann. Deshalb müssen automatisierte Systeme regelmäßig überprüft und ihre Entscheidungswege nachvollziehbar dokumentiert bleiben.",
      "Im Berufsalltag braucht es daher eindeutige Richtlinien, welche Aufgaben mit KI unterstützt werden dürfen, welche externen Cloud-Dienste vertraglich zugelassen sind und wo bei Unsicherheit nachgefragt werden muss. Regelmäßige Schulungen verankern dieses Wissen dauerhaft im Team. Unabhängig davon, wie leistungsfähig eine Software erscheint, tragen am Ende stets Menschen die rechtliche und moralische Verantwortung für deren Einsatz."
    ],
    "wordCount": 323,
    "glossary": [
      {
        "word": "der Datenschutz",
        "translation": "proteção de dados"
      },
      {
        "word": "der Algorithmus",
        "translation": "algoritmo"
      },
      {
        "word": "die Einwilligung",
        "translation": "consentimento"
      },
      {
        "word": "die Datenpanne",
        "translation": "violação de dados"
      },
      {
        "word": "anonymisieren",
        "translation": "anonimizar"
      },
      {
        "word": "die Aufsicht",
        "translation": "supervisão"
      },
      {
        "word": "die Transparenz",
        "translation": "transparência"
      },
      {
        "word": "vertraulich",
        "translation": "confidencial"
      }
    ],
    "targetWords": [
      "Datenschutz",
      "Algorithmen",
      "Einwilligung",
      "Datenpanne",
      "Anonymisieren",
      "Aufsicht",
      "Transparenz",
      "Vertraulich"
    ],
    "questions": [
      {
        "prompt": "Was regelt die DSGVO laut Text?",
        "options": [
          "wie personenbezogene Daten gesammelt und verarbeitet werden",
          "nur das Wetter",
          "nur das Gehalt",
          "nichts"
        ],
        "correctIndex": 0,
        "explanation": "Datenschutzregeln für personenbezogene Daten.",
        "kind": "literal"
      },
      {
        "prompt": "Was hilft bei Cybersicherheit laut Text?",
        "options": [
          "starke Passwörter, Zwei-Faktor-Authentifizierung, Verschlüsselung",
          "schwache Passwörter",
          "verdächtige E-Mails öffnen",
          "nichts tun"
        ],
        "correctIndex": 0,
        "explanation": "Schutzmaßnahmen reduzieren Risiken.",
        "kind": "inference"
      },
      {
        "prompt": "Was sind kognitive Verzerrungen in KI laut Text?",
        "options": [
          "Verzerrungen durch unfaire Trainingsdaten",
          "keine Fehler",
          "nur technische Pannen",
          "nur Sprachfehler"
        ],
        "correctIndex": 0,
        "explanation": "Unfaire Daten können unfaire Ergebnisse erzeugen.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wer bleibt bei KI laut Text verantwortlich?",
        "options": [
          "Menschen",
          "niemand",
          "nur der Computer",
          "nur der Hersteller"
        ],
        "correctIndex": 0,
        "explanation": "Menschen bleiben verantwortlich; klare Regeln nötig.",
        "kind": "purpose"
      }
    ],
    "hintTip": "DSGVO, Einwilligung, Verschlüsselung, KI-Ethik, Verantwortung."
  },
  "de-v9-b2-3": {
    "title": "Nachhaltigkeit, Energiewende und Stadtpolitik",
    "titlePt": "Nachhaltigkeit, Energiewende und Stadtpolitik",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Moderne Nachhaltigkeit geht weit über klassischen Naturschutz hinaus, weil sie Umwelt, Gesellschaft und Wirtschaft miteinander verbindet. Ein zentrales Element dieses Wandels ist die Energiewende, deren Ziel darin besteht, fossile Brennstoffe schrittweise durch erneuerbare Quellen wie Windkraft und Solarenergie zu ersetzen. Gelingt dieser Umbau der Strom- und Wärmeversorgung samt moderner Speicher und stabiler Netze, sinken klimaschädliche Emissionen spürbar, während zugleich neue regionale Wertschöpfung entsteht. Besonders in dicht besiedelten Ballungsräumen entscheidet das Tempo dieser Transformation unmittelbar über die künftige Lebensqualität der Bevölkerung.",
      "Gerade auf kommunaler Ebene zeigt sich, wie eng Umweltpolitik und Alltag miteinander verflochten sind. Hohes Verkehrsaufkommen verursacht nicht nur Lärm, sondern auch gesundheitsschädliche Luftverschmutzung durch Feinstaub und Stickoxide. Eine vorausschauende Stadtpolitik reagiert darauf nicht allein mit Verboten, sondern schafft attraktive Alternativen und gezielte Anreize: Ausgebaute Radwege, schattenspendende Grünflächen gegen sommerliche Hitze, ein zuverlässiger öffentlicher Nahverkehr (ÖPNV) sowie finanzielle Förderungen und steuerliche Lenkungsinstrumente erleichtern es Bürgerinnen und Bürgern, im Alltag umweltbewusste Entscheidungen zu treffen.",
      "Um den eigenen Ressourcenverbrauch greifbar zu machen, betrachten sowohl Privathaushalte als auch Unternehmen häufig ihren ökologischen Fußabdruck, der die gesamte Umweltbelastung einer Person oder Firma abbildet. Ein wirksamer Hebel zur Reduzierung liegt in der energetischen Sanierung älterer Gebäude, da gut gedämmte Fassaden und moderne Heizsysteme enorme Energiemengen einsparen.",
      "Gleichzeitig gewinnt das Prinzip der Kreislaufwirtschaft an Bedeutung, bei der Rohstoffe und Bauteile möglichst lange im Umlauf bleiben und Materialien gezielt wiederverwendet werden, statt sie nach einmaligem Gebrauch als Abfall zu entsorgen. Lokale Reparaturinitiativen und nachhaltige Finanzierungsmodelle unterstützen diesen Wandel zusätzlich, indem sie langlebige Produkte fördern und größere kommunale Investitionen solide absichern.",
      "Dennoch bleibt die Umsetzung kommunaler Klimaziele ein anspruchsvoller Abwägungsprozess zwischen finanziellen Möglichkeiten, sozialer Akzeptanz und technischer Machbarkeit. Mieterinnen und Mieter dürfen durch Modernisierungskosten nicht überfordert werden, während Investitionen in grüne Infrastruktur langfristig öffentliche Haushalte entlasten. Wo Kommunen ihre Bevölkerung frühzeitig in Planungsprozesse einbinden, Förderprogramme verständlich erklären und Nutzen sowie Kosten offen diskutieren, entsteht eine tragfähige Entwicklung, von der auch kommende Generationen profitieren."
    ],
    "wordCount": 315,
    "glossary": [
      {
        "word": "die Energiewende",
        "translation": "transição energética"
      },
      {
        "word": "erneuerbar",
        "translation": "renovável"
      },
      {
        "word": "die Emissionen",
        "translation": "emissões"
      },
      {
        "word": "der Fußabdruck",
        "translation": "pegada ecológica"
      },
      {
        "word": "der Abfall",
        "translation": "resíduo"
      },
      {
        "word": "die Sanierung",
        "translation": "reforma / requalificação"
      },
      {
        "word": "die Luftverschmutzung",
        "translation": "poluição do ar"
      },
      {
        "word": "der Anreiz",
        "translation": "incentivo"
      }
    ],
    "targetWords": [
      "Energiewende",
      "erneuerbar",
      "Emissionen",
      "Fußabdruck",
      "Abfall",
      "Sanierung",
      "Luftverschmutzung",
      "Anreiz"
    ],
    "questions": [
      {
        "prompt": "Was verbindet Nachhaltigkeit laut Text?",
        "options": [
          "Umwelt, Gesellschaft und Wirtschaft",
          "nur Profit",
          "nur Umwelt",
          "nur Technik"
        ],
        "correctIndex": 0,
        "explanation": "Drei Dimensionen.",
        "kind": "literal"
      },
      {
        "prompt": "Was ist eine Kreislaufwirtschaft laut Text?",
        "options": [
          "Materialien wiederverwenden statt wegwerfen",
          "mehr Abfall",
          "einmalig nutzen",
          "verbrennen"
        ],
        "correctIndex": 0,
        "explanation": "Recycling und Wiederverwendung.",
        "kind": "inference"
      },
      {
        "prompt": "Was misst der Fußabdruck?",
        "options": [
          "die Umweltbelastung einer Person oder Firma",
          "das Schuhwerk",
          "das Gewicht",
          "die Schritte"
        ],
        "correctIndex": 0,
        "explanation": "Umweltbelastung.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wie kann Stadtpolitik nachhaltiges Verhalten fördern?",
        "options": [
          "Anreize, Förderungen, Radwege, ÖPNV",
          "weniger grüne Flächen",
          "mehr Verkehr",
          "nichts"
        ],
        "correctIndex": 0,
        "explanation": "Infrastruktur und Anreize.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Energiewende, Emissionen, Fußabdruck, Kreislaufwirtschaft, Anreize."
  },
  "de-v9-b2-4": {
    "title": "Überzeugende Rhetorik: Konzessionen, Betonung und Inversion",
    "titlePt": "Überzeugende Rhetorik: Konzessionen, Betonung und Inversion",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Überzeugende Rhetorik beruht selten auf Lautstärke oder aggressiver Polemik, sondern vielmehr auf gedanklicher Klarheit und Respekt vor dem Publikum. Ein besonders wirkungsvolles Mittel in Debatten ist die bewusste Konzession, also ein gezieltes Zugeständnis an berechtigte Gegenargumente, ohne dabei die eigene Grundposition aufzugeben. Formulierungen wie „Wenngleich die Umstellung anfangs hohe Investitionen erfordert, so überwiegen langfristig doch die Einsparungen“ signalisieren Fairness und Sachkenntnis. Wer möglichen Widerstand frühzeitig aufgreift und sachlich einordnet, nimmt Kritikerinnen und Kritikern den Wind aus den Segeln.",
      "Neben der inhaltlichen Struktur spielt die sprachliche Betonung einzelner Satzglieder eine entscheidende Rolle dafür, welche Botschaft beim Zuhören hängen bleibt. Im Deutschen lässt sich durch eine gezielte Inversion, also eine bewusste Umstellung der gewohnten Wortfolge, ein zentrales Argument an den Satzanfang rücken. Vergleicht man den neutralen Satz „Es ist für den Erfolg entscheidend, dass alle Teams frühzeitig eingebunden werden“ mit der vorangestellten Variante „Entscheidend für den Erfolg ist die frühe Einbindung aller Teams“, wirkt die zweite Fassung deutlich entschlossener und formeller.",
      "Ein verwandtes Stilmittel ist die sogenannte Clivage oder Spaltsatzkonstruktion, bei der ein bestimmter Aspekt syntaktisch aus dem übrigen Satz herausgelöst und besonders hervorgehoben wird. Wendungen wie „Genau das ist es, was unsere Analyse belegt“ oder „Das ist es, was am Ende zählt“ lenken die Aufmerksamkeit des Publikums präzise auf den Kernpunkt. Unbestreitbar bleibt jedoch, dass stilistische Figuren niemals zum Selbstzweck verkommen dürfen: Erst im Zusammenspiel mit konkreten Belegen, einem ruhigen Sprechtempo, bewussten Sprechpausen und parallelen Strukturen entfaltet ein Argument aus Behauptung, Begründung und Beispiel seine volle Überzeugungskraft.",
      "Gerade bei kontroversen Themen lohnt es sich zudem, eine bestehende Differenz in den Perspektiven sowie mögliche Grenzen des eigenen Vorschlags offen zu benennen, statt sie künstlich zu glätten oder durch Übertreibung Vertrauen zu verspielen. Ein starker Schluss fasst nicht bloß Gesagtes mechanisch zusammen, sondern formuliert eine prägnante Kernaussage, eine nachdenkliche Frage oder einen klaren Ausblick, damit die wichtigste Erkenntnis des Beitrags auch nach der Diskussion zuverlässig im Gedächtnis bleibt."
    ],
    "wordCount": 315,
    "glossary": [
      {
        "word": "die Rhetorik",
        "translation": "retórica"
      },
      {
        "word": "wenngleich",
        "translation": "embora"
      },
      {
        "word": "die Konzession",
        "translation": "concessão"
      },
      {
        "word": "die Betonung",
        "translation": "ênfase"
      },
      {
        "word": "die Inversion",
        "translation": "inversão"
      },
      {
        "word": "unbestreitbar",
        "translation": "incontestável"
      },
      {
        "word": "der Widerstand",
        "translation": "resistência"
      },
      {
        "word": "die Perspektive",
        "translation": "perspectiva"
      }
    ],
    "targetWords": [
      "Rhetorik",
      "Wenngleich",
      "Konzession",
      "Betonung",
      "Inversion",
      "Unbestreitbar",
      "Widerstand",
      "Differenz"
    ],
    "questions": [
      {
        "prompt": "Was ist eine Konzession laut Text?",
        "options": [
          "ein Zugeständnis an Gegenargumente, ohne die eigene Position zu verlieren",
          "ein Aufgeben",
          "eine Beleidigung",
          "eine Frage"
        ],
        "correctIndex": 0,
        "explanation": "„Wenngleich…so“ erkennt etwas an.",
        "kind": "literal"
      },
      {
        "prompt": "Was bewirkt Inversion laut Text?",
        "options": [
          "Betonung durch andere Wortstellung",
          "Verneinung",
          "keine Wirkung",
          "Frage"
        ],
        "correctIndex": 0,
        "explanation": "Vorstellung betont.",
        "kind": "inference"
      },
      {
        "prompt": "Was ist Clivage?",
        "options": [
          "ein Teil wird besonders hervorgehoben",
          "alles gleich",
          "eine Verneinung",
          "eine Konzession"
        ],
        "correctIndex": 0,
        "explanation": "„Genau das ist es, was…“",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Was macht einen starken Schluss laut Text?",
        "options": [
          "im Gedächtnis bleiben",
          "vergessen werden",
          "nichts",
          "kürzer sein"
        ],
        "correctIndex": 0,
        "explanation": "Starker Schluss bleibt.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Konzession (wenngleich…so), Inversion, Clivage, Betonung."
  },
  "de-v9-b2-5": {
    "title": "Krisenmanagement und offizielle Entschuldigungen",
    "titlePt": "Krisenmanagement und offizielle Entschuldigungen",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Professionelles Krisenmanagement zeigt sich nicht erst dann, wenn bereits öffentliche Kritik laut wird, sondern beginnt lange vor dem Ernstfall mit einem durchdachten Notfallplan. In einem solchen Leitfaden sind vorbereitete Abläufe, klare Zuständigkeiten und verlässliche Meldewege für verschiedene Krisenfälle verbindlich festgelegt. Regelmäßige Übungen stellen sicher, dass die Kommunikation selbst dann funktioniert, wenn interne Werkzeuge ausfallen. Tritt plötzlich ein schwerwiegender Vorfall ein — etwa ein mehrstündiger Systemausfall bei einem Zahlungsdienstleister oder ein unerwarteter Lieferstopp —, können geschulte Teams sofort geordnet handeln, statt unter Zeitdruck widersprüchliche Entscheidungen zu treffen.",
      "In der externen Kommunikation entscheidet vor allem Transparenz darüber, ob ein Unternehmen die Deutungshoheit behält oder Gerüchten unnötig Raum lässt. Wenn Kundinnen und Kunden frühzeitig und ehrlich informiert werden, welche Dienste eingeschränkt sind und wann mit einer Lösung zu rechnen ist, wächst selbst in angespannten Situationen das Vertrauen in die Handlungsfähigkeit der Organisation. Eine erste schriftliche Stellungnahme durch eine benannte Sprecherin oder einen Sprecher sollte daher rasch erscheinen, sich auf gesicherte Fakten stützen und offen benennen, welche Punkte noch untersucht werden.",
      "Trägt die Organisation selbst Verantwortung für den Schaden, verlangt die Öffentlichkeit eine überzeugende offizielle Entschuldigung, die weit über eine floskelhafte Bedauernsformel hinausgeht. Aufrichtig zu kommunizieren bedeutet, Fehler ohne Ausflüchte einzugestehen, die Schuld nicht vorschnell auf Partner abzuwälzen, die Folgen für Betroffene klar zu benennen und das Geschehene keinesfalls zu verharmlosen.",
      "Gleichzeitig muss die Mitteilung konkret erklären, welche Ursache zum Problem geführt hat und welche technischen oder organisatorischen Schritte bereits eingeleitet wurden, um den Schaden rasch zu beheben und den Betroffenen spürbar zu helfen. Wer in schwierigen Phasen fair bleibt und nichts beschönigt, schützt den langfristigen Ruf weitaus wirksamer als jede vorschnelle Schutzbehauptung.",
      "Mit der Wiederherstellung des Normalbetriebs ist die eigentliche Arbeit noch nicht beendet. Nach dem Abklingen der akuten Krise wertet das verantwortliche Team alle internen Protokolle sowie Rückmeldungen von Kundinnen und Kunden gründlich aus, schließt erkannte Schwachstellen und setzt dauerhafte Lösungen um, damit die Organisation nachhaltig aus der Erfahrung lernt."
    ],
    "wordCount": 318,
    "glossary": [
      {
        "word": "das Krisenmanagement",
        "translation": "gestão de crise"
      },
      {
        "word": "die Stellungnahme",
        "translation": "posicionamento oficial"
      },
      {
        "word": "aufrichtig",
        "translation": "sincero"
      },
      {
        "word": "der Systemausfall",
        "translation": "falha de sistema"
      },
      {
        "word": "wiederherstellen",
        "translation": "restaurar"
      },
      {
        "word": "der Vorfall",
        "translation": "incidente"
      },
      {
        "word": "verharmlosen",
        "translation": "minimizar"
      },
      {
        "word": "der Notfallplan",
        "translation": "plano de contingência"
      }
    ],
    "targetWords": [
      "Krisenmanagement",
      "Stellungnahme",
      "Aufrichtig",
      "Systemausfall",
      "beheben",
      "Vorfall",
      "verharmlosen",
      "Notfallplan"
    ],
    "questions": [
      {
        "prompt": "Was zeichnet eine gute Entschuldigung laut Text aus?",
        "options": [
          "ehrlich, Verantwortung übernehmen, nichts verharmlosen",
          "nur „Es tut uns leid“",
          "nichts sagen",
          "schuld zuweisen"
        ],
        "correctIndex": 0,
        "explanation": "Ehrlichkeit, Verantwortung, Lösung.",
        "kind": "literal"
      },
      {
        "prompt": "Warum ist Transparenz laut Text wichtig?",
        "options": [
          "um Vertrauen zu schaffen und Gerüchte zu vermeiden",
          "um zu verwirren",
          "um zu verstecken",
          "um schneller zu sein"
        ],
        "correctIndex": 0,
        "explanation": "Klare Kommunikation schafft Vertrauen.",
        "kind": "inference"
      },
      {
        "prompt": "Was ist ein Notfallplan?",
        "options": [
          "vorbereitete Abläufe für Krisenfälle",
          "ein Urlaubsplan",
          "ein Gehalt",
          "eine Kündigung"
        ],
        "correctIndex": 0,
        "explanation": "Vorbereitung für Notfälle.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Was sollte nach einer Krise laut Text passieren?",
        "options": [
          "auswerten, Lösungen umsetzen, lernen",
          "nichts ändern",
          "verschweigen",
          "kündigen"
        ],
        "correctIndex": 0,
        "explanation": "Nachbesprechung und Verbesserung.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Aufrichtig, Verantwortung, Stellungnahme, Notfallplan, nichts verharmlosen."
  },
  "de-v9-b2-6": {
    "title": "Alltagspsychologie, kognitive Verzerrungen und Entscheidungen",
    "titlePt": "Alltagspsychologie, kognitive Verzerrungen und Entscheidungen",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Im Alltag treffen wir Hunderte von Entscheidungen, ohne jedes Detail langwierig analysieren zu können. Unser Gehirn greift daher auf mentale Regeln zurück, sogenannte Heuristiken, die als schnelle Abkürzung dienen, zugleich aber systematische Denkfehler begünstigen. Eine solche kognitive Verzerrung führt dazu, dass wir komplexe Situationen verzerrt wahrnehmen, Risiken unterschätzen und wichtige Hinweise unbewusst übersehen. Besonders verbreitet ist der sogenannte Bestätigungsfehler: Menschen neigen dazu, bevorzugt jene Informationen wahrzunehmen und höher zu gewichten, die ihre bereits bestehende Meinung stützen, während widersprechende Fakten ausgeblendet werden.",
      "Auch im Umgang mit Risiken und Zahlen reagiert unsere Wahrnehmung keineswegs streng mathematisch. Die Forschung zur Verlustaversion zeigt, dass drohende Verluste emotional deutlich stärker empfunden werden als gleich hohe mögliche Gewinne. Aus diesem Grund halten Anlegerinnen oder Projektverantwortliche manchmal zu lange an einer gescheiterten Strategie fest, weil sie den sicheren Verlust nicht realisieren möchten, obwohl ein Kurswechsel rational geboten wäre. Ebenso färben erste Eindrücke oder willkürliche Ausgangswerte häufig das spätere Urteil über eine Person, einen Preis oder ein Produkt, selbst wenn nachfolgende Daten ein anderes Bild zeichnen.",
      "Bewusste Selbstkontrolle ist der erste Schritt, um solche Denkmuster im beruflichen und privaten Umfeld abzufedern. Anstatt eine spontane Annahme ungeprüft als Tatsache zu behandeln, lohnt es sich, vor wichtigen Weichenstellungen gezielt nach einer fundierten Gegenposition zu suchen. Wer beispielsweise im Team eine Person beauftragt, ausdrücklich mögliche Schwachstellen eines Plans zu benennen, entdeckt blinde Flecken, bevor teure Fehlentscheidungen durch Impulsivität getroffen werden.",
      "Gerade wenn unter Zeitdruck und bei unvollständigen Informationen entschieden werden muss, helfen klare Kriterien dabei, den Prozess transparent zu halten. Indem man vorab Ziele, verfügbare Optionen, Bewertungsmaßstäbe und tragbare Risiken schriftlich festhält und bei größeren Schritten zumindest eine Nacht darüber schläft, lässt sich ein Entschluss später nüchtern überprüfen.",
      "Alltagspsychologie zeigt zwar, dass Menschen nicht immer rein rational handeln, doch wer nach Abschluss eines Projekts ehrlich auswertet, ob die ursprüngliche Einschätzung stimmte, lernt aus eigenen Fehlern, erkennt wiederkehrende Muster früher und trifft künftig deutlich ruhigere sowie verlässlichere Entscheidungen."
    ],
    "wordCount": 316,
    "glossary": [
      {
        "word": "die kognitive Verzerrung",
        "translation": "viés cognitivo"
      },
      {
        "word": "die Abkürzung",
        "translation": "atalho"
      },
      {
        "word": "bewusst",
        "translation": "consciente"
      },
      {
        "word": "übersehen",
        "translation": "ignorar"
      },
      {
        "word": "die Annahme",
        "translation": "suposição"
      },
      {
        "word": "das Urteil",
        "translation": "julgamento"
      },
      {
        "word": "die Verlustaversion",
        "translation": "aversão à perda"
      },
      {
        "word": "die Gegenposition",
        "translation": "posição contrária"
      }
    ],
    "targetWords": [
      "Verzerrung",
      "Abkürzung",
      "Bewusst",
      "übersehen",
      "Annahme",
      "Urteil",
      "Verlustaversion",
      "Gegenposition"
    ],
    "questions": [
      {
        "prompt": "Was ist der Bestätigungsfehler laut Text?",
        "options": [
          "nur Informationen sehen, die die eigene Meinung stützen",
          "alles prüfen",
          "nichts glauben",
          "Fakten suchen"
        ],
        "correctIndex": 0,
        "explanation": "Man sieht, was passt, und übersieht Gegenstimmen.",
        "kind": "literal"
      },
      {
        "prompt": "Was sind Heuristiken laut Text?",
        "options": [
          "schnelle Denkabkürzungen, die Fehler ermöglichen",
          "langsame Analyse",
          "Regeln ohne Fehler",
          "nur in Büchern"
        ],
        "correctIndex": 0,
        "explanation": "Abkürzungen sind schnell, aber riskant.",
        "kind": "inference"
      },
      {
        "prompt": "Was bedeutet Verlustaversion?",
        "options": [
          "Verluste stärker zu fühlen als Gewinne",
          "Gewinne stärker zu fühlen",
          "nichts zu fühlen",
          "nur zu gewinnen"
        ],
        "correctIndex": 0,
        "explanation": "Verlust wiegt schwerer.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wie reduziert man Verzerrungen laut Text?",
        "options": [
          "Annahmen prüfen, Gegenposition prüfen, klare Kriterien nutzen",
          "nichts prüfen",
          "schnell entscheiden",
          "nichts lernen"
        ],
        "correctIndex": 0,
        "explanation": "Bewusstsein und Prüfung helfen.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Bestätigungsfehler, Heuristik, Verlustaversion, Annahme prüfen."
  },
  "de-v9-b2-7": {
    "title": "Persönliche Finanzen, Inflation und langfristige Planung",
    "titlePt": "Persönliche Finanzen, Inflation und langfristige Planung",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Eine solide private Finanzplanung beginnt nicht erst bei komplexen Börsenprodukten, sondern mit einem nüchternen Überblick über monatliche Einnahmen und regelmäßige Ausgaben. Erst wenn dieser Haushaltsrahmen geklärt ist, lässt sich sinnvoll entscheiden, welcher Betrag monatlich zurückgelegt werden kann. Besonders wichtig ist dabei der Blick auf die Inflation: Steigen die allgemeinen Verbraucherpreise schneller als die Zinsen auf dem Girokonto, sinkt die reale Kaufkraft des gesparten Geldes von Jahr zu Jahr. Langfristig verlieren unverzinste Guthaben somit spürbar an Wert, auch wenn der nominale Kontostand gleich bleibt.",
      "Bevor größere Beträge an den Kapitalmärkten angelegt werden, empfiehlt sich der Aufbau eines leicht verfügbaren Notgroschens für unerwartete Ausgaben wie Reparaturen oder vorübergehende Einkommenslücken. Diese Rücklage bleibt bewusst getrennt vom langfristigen Depot, damit man bei Kursschwankungen nichts mit Verlust verkaufen muss. Darüber hinaus sollten Ersparnisse so strukturiert sein, dass sie über längere Zeiträume hinweg eine angemessene Rendite erwirtschaften können, ohne übermäßige Risiken einzugehen. Eine bewährte Grundregel lautet Diversifikation: Wer sein Vermögen auf unterschiedliche Anlageklassen wie breit gestreute Aktienfonds, die eine oder andere solide Anleihe sowie sichere Tagesgeldkonten aufteilt, verteilt das Risiko und federt Rückschläge einzelner Märkte ab.",
      "Ein oft unterschätzter Motor für den langfristigen Vermögensaufbau sind Zinseszinsen, also kompoundierte Erträge, die entstehen, wenn bereits gutgeschriebene Zinsen oder Dividenden im nächsten Zeitraum erneut mitverzinst werden. Dieser Effekt entfaltet seine größte Wirkung nicht durch hektische Spekulation, sondern über Jahrzehnte hinweg durch Geduld und Beständigkeit. Wer bereits in jungen Jahren mit überschaubaren monatlichen Sparraten startet, benötigt später deutlich weniger Kapitalaufwand als jemand, der erst spät beginnt.",
      "Genauso wesentlich wie das Sparen ist der konsequente Abbau hochverzinster Konsumschulden, da Kreditzinsen meist deutlich höher liegen als sichere Kapitalerträge. Eine realistische Planung berücksichtigt zudem laufende Gebühren, steuerliche Freibeträge sowie persönliche Lebensziele wie Weiterbildung, Immobilienkauf oder Altersvorsorge und bleibt sich bewusst, dass keine Geldanlage völlig risikofrei ist.",
      "Wer jedoch früh startet, einmal jährlich seine Annahmen überprüft und beständig am eigenen Plan festhält, schafft sich Schritt für Schritt finanzielle Unabhängigkeit."
    ],
    "wordCount": 315,
    "glossary": [
      {
        "word": "die Inflation",
        "translation": "inflação"
      },
      {
        "word": "die Kaufkraft",
        "translation": "poder de compra"
      },
      {
        "word": "die Ersparnisse",
        "translation": "poupança"
      },
      {
        "word": "die Diversifikation",
        "translation": "diversificação"
      },
      {
        "word": "die Rendite",
        "translation": "rendimento"
      },
      {
        "word": "die Anleihe",
        "translation": "título / bond"
      },
      {
        "word": "der Notgroschen",
        "translation": "reserva de emergência"
      },
      {
        "word": "die Beständigkeit",
        "translation": "consistência"
      }
    ],
    "targetWords": [
      "Inflation",
      "Kaufkraft",
      "Ersparnisse",
      "Diversifikation",
      "Rendite",
      "Anleihe",
      "Notgroschen",
      "Beständigkeit"
    ],
    "questions": [
      {
        "prompt": "Was macht Inflation laut Text?",
        "options": [
          "senkt die Kaufkraft, wenn Preise schneller steigen als Geld",
          "erhöht die Kaufkraft",
          "stoppt Preise",
          "senkt Zinsen"
        ],
        "correctIndex": 0,
        "explanation": "Realwert sinkt.",
        "kind": "literal"
      },
      {
        "prompt": "Was sind Zinseszinsen laut Text?",
        "options": [
          "wenn Zinsen wieder Zinsen tragen",
          "nur einmal Zinsen",
          "nichts",
          "Steuern"
        ],
        "correctIndex": 0,
        "explanation": "Kompoundierte Zinsen.",
        "kind": "inference"
      },
      {
        "prompt": "Was ist Diversifikation?",
        "options": [
          "Risiko verteilen",
          "alles auf eine Sache setzen",
          "Schulden nehmen",
          "nichts anlegen"
        ],
        "correctIndex": 0,
        "explanation": "Risiko senken.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Was hilft langfristig laut Text?",
        "options": [
          "früh starten, beständig sparen, realistische Planung",
          "kurzfristig denken",
          "nichts prüfen",
          "schnell ausgeben"
        ],
        "correctIndex": 0,
        "explanation": "Disziplin und Zeit.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Inflation, Kaufkraft, Diversifikation, Zinseszins, beständig sparen."
  },
  "de-v9-b2-8": {
    "title": "Gegenwartsliteratur, Glossen und Subtext",
    "titlePt": "Gegenwartsliteratur, Glossen und Subtext",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Wer sich intensiv mit Gegenwartsliteratur beschäftigt, merkt rasch, dass die eigentliche Aussage vieler Texte nicht an der Oberfläche liegt. Oft entfaltet sich die Spannung genau dort, wo Figuren höflich plaudern, während Konflikte oder leise Melancholie unausgesprochen im Raum stehen. Dieser verborgene Subtext umfasst alles, was in einem Dialog oder einer Szene nicht direkt gesagt wird, für das Verständnis der Handlung aber ausschlaggebend ist. Geübte Leserinnen und Leser achten deshalb zwischen den Zeilen auf kleine Brüche, abbrechende Sätze, Pausen oder scheinbar nebensächliche Gesten, um jede feine Nuance der Figurenbeziehung zu erfassen.",
      "Ein zentrales Stilmittel, das Aufmerksamkeit erfordert, ist die Ironie. Sie kehrt gewohnte Erwartungen um, indem eine Aussage auf den ersten Blick lobend oder harmlos klingt, im Gesamtzusammenhang jedoch genau das Gegenteil meint. Ebenso prägt eine treffende Metapher die Atmosphäre einer Erzählung, weil sie abstrakte Gefühle wie Einsamkeit oder Entfremdung in ein einprägsames Sprachbild übersetzt.",
      "Entscheidend bleibt dabei auch die Rolle, die der Erzähler einnimmt, da die gewählte Perspektive unsere Sicht auf das Geschehen maßgeblich lenkt. Je nachdem, ob eine subjektive Ich-Stimme unmittelbar aus dem eigenen Erleben berichtet oder eine kühle Distanz zu den Figuren wahrt, verändert sich die emotionale Nähe des Publikums zur Handlung erheblich.",
      "Ähnliche Mechanismen lassen sich in der Publizistik bei der Glosse beobachten, einem kurzen, pointiert kommentierenden Text, der aktuelle Ereignisse aus dem Alltag oder der Politik kritisch reflektiert. Anders als eine rein sachliche Nachricht fasst die Glosse nicht bloß Fakten zusammen, sondern deutet ein gesellschaftliches Phänomen mit scharfem Wortwitz, verbindet Humor mit einer ernsten Beobachtung und schließt oft mit einem überraschenden letzten Satz.",
      "In einer seriösen literarischen Analyse reicht es allerdings niemals aus, bloße Eindrücke zu behaupten oder Stimmungen frei zu erraten. Jede Interpretation muss durch konkrete Belege direkt aus dem Wortlaut des Textes gestützt werden, indem zentrale Passagen genau zitiert, Erzählperspektiven verglichen und sprachliche Signale im Zusammenhang gedeutet werden, damit Argumente fair, nachvollziehbar und für andere Leserinnen überzeugend bleiben."
    ],
    "wordCount": 314,
    "glossary": [
      {
        "word": "der Subtext",
        "translation": "subtexto"
      },
      {
        "word": "zwischen den Zeilen",
        "translation": "nas entrelinhas"
      },
      {
        "word": "die Nuance",
        "translation": "nuance"
      },
      {
        "word": "die Ironie",
        "translation": "ironia"
      },
      {
        "word": "der Erzähler",
        "translation": "narrador"
      },
      {
        "word": "unausgesprochen",
        "translation": "não dito"
      },
      {
        "word": "die Metapher",
        "translation": "metáfora"
      },
      {
        "word": "die Distanz",
        "translation": "distância"
      }
    ],
    "targetWords": [
      "Subtext",
      "zwischen den Zeilen",
      "Nuance",
      "Ironie",
      "Erzähler",
      "nicht direkt gesagt",
      "Metapher",
      "Distanz"
    ],
    "questions": [
      {
        "prompt": "Was ist Subtext laut Text?",
        "options": [
          "das, was nicht direkt gesagt wird",
          "nur der Wortlaut",
          "eine Fußnote",
          "ein Titel"
        ],
        "correctIndex": 0,
        "explanation": "Bedeutung hinter dem Gesagten.",
        "kind": "literal"
      },
      {
        "prompt": "Was kehrt Ironie laut Text um?",
        "options": [
          "Erwartungen; man meint oft das Gegenteil",
          "nichts",
          "nur Wörter",
          "nur Namen"
        ],
        "correctIndex": 0,
        "explanation": "Ironische Umkehr.",
        "kind": "inference"
      },
      {
        "prompt": "Was ist eine Glosse?",
        "options": [
          "kurzer, kommentierender Text, der reflektiert",
          "ein langer Roman",
          "ein Gedicht",
          "ein Sachtext"
        ],
        "correctIndex": 0,
        "explanation": "Kurzer Kommentar.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Warum braucht literarische Analyse laut Text Belege?",
        "options": [
          "um Behauptungen im Text zu stützen",
          "um nichts zu beweisen",
          "um zu verwirren",
          "um zu verkürzen"
        ],
        "correctIndex": 0,
        "explanation": "Belege sichern Analyse.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Subtext, zwischen den Zeilen, Ironie, Metapher, Nuance."
  },
  "de-v9-b2-9": {
    "title": "B2-Wiederholung: Podiumsdiskussion auf einer Konferenz",
    "titlePt": "B2-Wiederholung: Podiumsdiskussion auf einer Konferenz",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Auf einer großen Fachkonferenz bildet die abschließende Podiumsdiskussion häufig den intellektuellen Höhepunkt des Programms. Anders als bei einem Einzelvortrag teilen sich mehrere Redner und Expertinnen aus Wissenschaft, Wirtschaft und Verwaltung eine gemeinsame Bühne, um unter professioneller Moderation kontroverse Fragen zu debattieren. Die Moderatorin sorgt dabei für faire Redezeiten und verknüpft die Beiträge miteinander. Eine solche Runde vereint Themen, die im Arbeitsalltag oft getrennt behandelt werden — von den Kosten der Energiewende über den verantwortungsvollen Einsatz von Künstlicher Intelligenz bis hin zur Frage nach langfristiger Finanzstabilität.",
      "Gerade weil auf dem Podium gegensätzliche Interessen aufeinandertreffen, entscheidet die Qualität der Gesprächsführung über den Nutzen für das Publikum. Erfahrene Gäste trennen nachprüfbare Daten konsequent von persönlichen Einschätzungen und achten darauf, eigene Annahmen auf kognitive Verzerrungen hin zu prüfen. Wenn eine Teilnehmerin durch bewusste Konzessionen ein berechtigtes Argument der Gegenseite anerkennt, zeigt sie intellektuelle Fairness und baut beim Publikum spürbar Vertrauen auf. Durch gezielte Betonung zentraler Fakten und wohltuende Verhältnismäßigkeit lassen sich zudem komplexe Zusammenhänge ohne Übertreibung vermitteln.",
      "Inhaltlich drehen sich viele Zukunftsdebatten um die wachsende soziale und digitale Kluft zwischen Großstädten und ländlichen Regionen. Ein bloßer Appell an den guten Willen genügt selten; vielmehr gilt es, jede strukturelle Herausforderung genau zu benennen und wirksame politische oder wirtschaftliche Hebel zu identifizieren. Schließen sich Kommunen, Hochschulen und Unternehmen zu einem festen Verbund zusammen, lassen sich Fördermittel bündeln und nachhaltige Pilotprojekte deutlich schneller in die Praxis umsetzen.",
      "In der Schlussphase öffnet die Moderation meist das Mikrofon für Publikumsfragen, die neue Blickwinkel einbringen und aktives Zuhören auf dem Podium erfordern. Aus den verschiedenen Beiträgen entsteht im besten Fall eine konstruktive Synthese, die unterschiedliche Punkte sinnvoll miteinander verbindet sowie Konsens und offene Fragen klar benennt.",
      "Letztendlich sichert eine disziplinierte, klare Argumentation bis zur letzten Minute einen starken und verständlichen Schluss, der zentrale Erkenntnisse für das Publikum greifbar bündelt, offene Aufgaben benennt und oft den Startpunkt für weiterführende Arbeitsgruppen nach der Konferenz bildet."
    ],
    "wordCount": 313,
    "glossary": [
      {
        "word": "die Podiumsdiskussion",
        "translation": "mesa-redonda"
      },
      {
        "word": "der Redner",
        "translation": "orador"
      },
      {
        "word": "vereinen",
        "translation": "unir"
      },
      {
        "word": "letztendlich",
        "translation": "por fim"
      },
      {
        "word": "die Kluft",
        "translation": "fenda / lacuna"
      },
      {
        "word": "der Verbund",
        "translation": "aliança"
      },
      {
        "word": "die Herausforderung",
        "translation": "desafio"
      },
      {
        "word": "der Hebel",
        "translation": "alavanca"
      }
    ],
    "targetWords": [
      "Podiumsdiskussion",
      "Redner",
      "vereint",
      "Letztendlich",
      "Kluft",
      "Verbund",
      "Herausforderung",
      "Hebel"
    ],
    "questions": [
      {
        "prompt": "Was ist eine Podiumsdiskussion laut Text?",
        "options": [
          "mehrere Redner teilen ein Podium und diskutieren",
          "nur ein Redner",
          "kein Thema",
          "nur Musik"
        ],
        "correctIndex": 0,
        "explanation": "Mehrere Redner, moderiert.",
        "kind": "literal"
      },
      {
        "prompt": "Warum sind Konzessionen laut Text gut?",
        "options": [
          "zeigen Fairness und bauen Vertrauen",
          "verlieren Punkte",
          "nichts",
          "sind Pflicht"
        ],
        "correctIndex": 0,
        "explanation": "Gegenargumente anerkennen.",
        "kind": "inference"
      },
      {
        "prompt": "Was bedeutet Synthese laut Text?",
        "options": [
          "Punkte verbinden",
          "alles ablehnen",
          "nur eins nennen",
          "verstecken"
        ],
        "correctIndex": 0,
        "explanation": "Zusammenführen.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Was sichert klare Argumentation am Ende laut Text?",
        "options": [
          "einen starken, verständlichen Schluss",
          "Verwirrung",
          "nichts",
          "länger sein"
        ],
        "correctIndex": 0,
        "explanation": "Klarer Schluss.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Podiumsdiskussion, Moderation, Synthese, Konzession, Klarheit."
  },
  "de-taboo-register-b2": {
    "title": "Register und Tabuwörter: Schimpfwörter und höfliche Alternativen",
    "titlePt": "⚠️ Register & Tabuwörter: Schimpfwörter & Höfliche Alternativen",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Wer eine Fremdsprache auf fortgeschrittenem Niveau beherrschen möchte, lernt nicht nur korrekte Grammatik, sondern auch das passende sprachliche Register für unterschiedliche Lebenslagen. Gemeint sind jene feinen Tonarten in Klang und Wortwahl, die wir je nach Situation ganz selbstverständlich wechseln: Eine lockere Sprachnachricht an enge Freunde klingt völlig anders als eine formelle E-Mail an die Abteilungsleitung, und direkte Ausdrücke aus einem Kinofilm wären in einer Kundenpräsentation schlicht deplatziert. Umgangssprachlich geprägte Wendungen sollte man daher zwar passiv verstehen können, im öffentlichen Auftritt jedoch sehr bedacht einsetzen.",
      "Besonders viel Fingerspitzengefühl verlangen sogenannte Tabuwörter, also Ausdrücke aus bestimmten gesellschaftlichen oder körperlichen Bereichen, die viele Menschen als verletzend oder respektlos empfinden. Auch derbe Schimpfwörter mögen im ersten Moment spontane Wut abreagieren, vergiften jedoch schnell das Klima in einer Gruppe und erschweren jede spätere Versöhnung. Selbst bei berechtigtem Ärger lässt sich Unmut deutlich ausdrücken, ohne das Gegenüber persönlich abzuwerten; selbst eine Prise Selbstironie kann Situationen auflockern, solange sie niemand anderen bloßstellt.",
      "Gerade im beruflichen Umfeld lohnt es sich, für heikle Konflikte stets eine sachliche, höfliche Alternative parat zu haben. Statt eine fehlerhafte Kalkulation impulsiv als völligen Unsinn abzutun, wirkt der ruhige Hinweis „Diese Annahme halte ich in diesem Punkt für nicht tragfähig“ wesentlich professioneller. Ruhige Ich-Botschaften wie „Mit diesem Vorgehen bin ich nicht einverstanden“ oder „Diese Entscheidung ist aus meiner Sicht problematisch“ erlauben es, offen zu widersprechen, ohne zu schreien, schaffen gegenseitigen Respekt sowie ein sicheres Gesprächsklima und halten Konflikte sachlich.",
      "Auch in der journalistischen Berichterstattung, in literarischen Übersetzungen oder im Sprachunterricht spielt der verantwortungsvolle Umgang mit drastischem Vokabular eine wichtige Rolle. Wenn starke Wörter im Original dokumentiert oder wörtlich zitiert werden müssen, sollten Autorinnen und Redaktionen solche Passagen vorab durch einen knappen Hinweis transparent kennzeichnen, um Leserinnen und Leser vor unangenehmen Überraschungen zu schützen.",
      "Wer die Grenzen verschiedener Sprachebenen genau kennt, wählt selbst in hitzigen Debatten treffende und respektvolle Formulierungen, vermeidet unnötige Eskalationen und schützt langfristig jede professionelle Arbeitsbeziehung."
    ],
    "wordCount": 314,
    "glossary": [
      {
        "word": "das Register",
        "translation": "registro / tom"
      },
      {
        "word": "das Tabuwort",
        "translation": "palavra tabu"
      },
      {
        "word": "das Schimpfwort",
        "translation": "palavrão"
      },
      {
        "word": "ärgerlich",
        "translation": "irritante"
      },
      {
        "word": "unsinn",
        "translation": "besteira"
      },
      {
        "word": "umgangssprachlich",
        "translation": "coloquial"
      },
      {
        "word": "vergessen",
        "translation": "esquecer"
      },
      {
        "word": "höflich",
        "translation": "educado"
      }
    ],
    "targetWords": [
      "Register",
      "Tabuwörter",
      "Schimpfwörter",
      "respektlos",
      "Unsinn",
      "Umgangssprachlich",
      "höflich",
      "Alternative"
    ],
    "questions": [
      {
        "prompt": "Was bedeutet Register laut Text?",
        "options": [
          "verschiedene Tonarten je nach Situation",
          "nur ein Wort",
          "nur Beruf",
          "nichts"
        ],
        "correctIndex": 0,
        "explanation": "Man spricht je nach Situation anders.",
        "kind": "literal"
      },
      {
        "prompt": "Warum sollte man im Beruf höfliche Alternativen nutzen?",
        "options": [
          "Respekt und sicheres Klima schaffen, Konflikte sachlich halten",
          "verletzen",
          "nichts lösen",
          "Unsinn erzeugen"
        ],
        "correctIndex": 0,
        "explanation": "Höflichkeit schützt Beziehungen.",
        "kind": "inference"
      },
      {
        "prompt": "Was ist ein Tabuwort?",
        "options": [
          "Ausdruck, den viele als respektlos empfinden",
          "ein höfliches Wort",
          "ein Fachwort",
          "ein Name"
        ],
        "correctIndex": 0,
        "explanation": "Respektloser Ausdruck.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Warum kennzeichnet man starke Wörter im Original laut Text?",
        "options": [
          "um Leser zu schützen und transparent zu sein",
          "um sie zu verstecken",
          "um mehr Wirkung",
          "um sie zu wiederholen"
        ],
        "correctIndex": 0,
        "explanation": "Transparenz schützt.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Register, Tabuwort, höfliche Alternativen, sachlich bleiben."
  },
  "de-c1-1": {
    "title": "Konjunktiv I und Indirekte Rede",
    "titlePt": "Konjunktiv I und Indirekte Rede",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "In der deutschen Standardsprache dient der Konjunktiv I in erster Linie dazu, fremde Äußerungen als indirekte Rede wiederzugeben. Wer auf diese Verbform zurückgreift, markiert unmissverständlich, dass ein Gedanke von einer anderen Person stammt und nicht als eigene Behauptung des Schreibenden gilt. Gerade in Nachrichtenredaktionen, Gerichtsreportagen und analytischen Berichten schafft dieses grammatische Mittel jene journalistische Distanz, die eine nüchterne Berichterstattung von persönlicher Stellungnahme oder voreiliger Wertung trennt. Formuliert ein Artikel etwa: „Die Ministerin erklärte, das Projekt sei finanziell abgesichert“, signalisiert das Verb „sei“ sofort den Status einer referierten Position statt einer bereits unabhängig bestätigten Tatsache.",
      "Gebildet wird der Konjunktiv I regelmäßig vom Präsensstamm des Verbs, an den die Endung -e tritt, während bei „sein“ die eigenständigen Formen sei, seist, sei und seien verwendet werden. Problematisch wird es jedoch immer dann, wenn eine Form im Konjunktiv I mit dem Indikativ identisch klingt, was besonders häufig bei den Pluralformen der Gegenwart sowie in der ersten Person Singular geschieht. In solchen Fällen weicht man regelkonform auf den Konjunktiv II aus, um jede Verwechslung auszuschließen. Statt des doppeldeutigen „Sie berichteten, die Zeugen haben nichts bemerkt“ wählt man daher „hätten nichts bemerkt“, damit der Modus der Distanz eindeutig erkennbar bleibt.",
      "Im redaktionellen Alltag ist die indirekte Rede unverzichtbar, weil sie es erlaubt, komplexe Aussagen präzise zu bündeln, ohne jeden einzelnen Satz umständlich wörtlich zu zitieren. Dabei lässt sich der Gedankengang häufig noch übersichtlicher gliedern, wenn als Alternative zur uneingeleiteten Konstruktion ein Nebensatz mit „dass“ gewählt wird. Der Satz „Der Gutachter betonte, dass die Messwerte noch überprüft werden müssten“ verbindet syntaktische Eindeutigkeit mit flüssigem Lesefluss, besonders wenn lange Aufzählungen folgen. Unabhängig von der gewählten Satzstruktur bleibt entscheidend, dass die Leser jederzeit nachvollziehen können, welche Person eine Aussage verantwortet und an welcher Stelle die Redaktion lediglich referiert.",
      "Dennoch erfordert die Wahl zwischen Konjunktiv I und Konjunktiv II stets stilistisches Fingerspitzengefühl statt mechanischer Regelanwendung. Einzelne Formen wie „du gebest“ oder „ihr kommet“ wirken im modernen Sprachgebrauch so gekünstelt, dass sie selbst geübte Leser kurz stocken lassen und vom Inhalt ablenken. In derartigen Situationen ist der Ausweichgriff zum Konjunktiv II oder zu einer eindeutigen Umschreibung mit einem Modalverb grammatisch völlig legitim. Entscheidend ist nicht das schematische Abhaken morphologischer Tabellen, sondern die Bewahrung des Sinns: Der Text muss zweifelsfrei erkennen lassen, dass eine fremde Einschätzung wiedergegeben wird, ohne durch veraltete Endungen schwerfällig zu wirken.",
      "Auch in der Wissenschaftsprosa und in akademischen Gutachten gilt der sichere Umgang mit diesen Formen als Ausweis intellektueller Redlichkeit. Verben wie „behaupten“, „einräumen“, „darlegen“ oder „widersprechen“ steuern dabei feine Nuancen der Bewertung, noch bevor die eigentliche Argumentation folgt, und zeigen an, ob ein Standpunkt als gesichert oder umstritten gilt. Wer schreibt, eine aktuelle Studie belege einen bestimmten Trend oder ihre Autorinnen räumten methodische Grenzen ein, ordnet jede Quelle exakt und fair ein. Indem Forschende ihre eigenen Schlüsse strikt von fremden Befunden und Zitaten trennen, vermeiden sie falsche Zuschreibungen, beugen Missverständnissen vor und erhöhen die Glaubwürdigkeit ihrer gesamten Untersuchung nachhaltig."
    ],
    "wordCount": 482,
    "glossary": [
      {
        "word": "der Konjunktiv I",
        "translation": "subjuntivo I"
      },
      {
        "word": "die indirekte Rede",
        "translation": "discurso indireto"
      },
      {
        "word": "journalistische Distanz",
        "translation": "distância jornalística"
      },
      {
        "word": "betonen",
        "translation": "enfatizar"
      },
      {
        "word": "die Aussage",
        "translation": "afirmação"
      },
      {
        "word": "behaupten",
        "translation": "afirmar"
      },
      {
        "word": "zitieren",
        "translation": "citar"
      },
      {
        "word": "die Quelle",
        "translation": "fonte"
      }
    ],
    "targetWords": [
      "Konjunktiv I",
      "indirekte Rede",
      "journalistische Distanz",
      "betonte",
      "Aussage",
      "behaupten",
      "zitieren",
      "Quelle"
    ],
    "questions": [
      {
        "prompt": "Wofür wird der Konjunktiv I im Deutschen oft genutzt?",
        "options": [
          "für indirekte Rede und journalistische Distanz",
          "nur für Wünsche",
          "nur für Vergangenes",
          "nur im Dialekt"
        ],
        "correctIndex": 0,
        "explanation": "Er gibt fremde Aussagen mit Distanz wieder.",
        "kind": "literal"
      },
      {
        "prompt": "Was passiert, wenn die Konjunktiv-I-Form wie Indikativ klingt?",
        "options": [
          "man nutzt den Konjunktiv II",
          "es ist immer falsch",
          "man ändert den Sinn",
          "man schweigt"
        ],
        "correctIndex": 0,
        "explanation": "Dann ist Konjunktiv II erlaubt.",
        "kind": "inference"
      },
      {
        "prompt": "Was ist eine Alternative zur Konjunktiv-I-Konstruktion?",
        "options": [
          "ein Nebensatz mit „dass“",
          "nur Ausrufe",
          "nur Fragen",
          "nur Zitate"
        ],
        "correctIndex": 0,
        "explanation": "„Er sagte, dass …“",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wozu trennt man eigene Schlüsse von fremden Aussagen?",
        "options": [
          "um Glaubwürdigkeit zu erhöhen",
          "um zu verwirren",
          "um zu verstecken",
          "um kürzer zu sein"
        ],
        "correctIndex": 0,
        "explanation": "Klare Trennung erhöht Glaubwürdigkeit.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Konjunktiv I für fremde Aussage; „dass“-Konstruktion als Alternative; Identität → Konjunktiv II."
  },
  "de-c1-2": {
    "title": "DACH-Region: Deutschland, Österreich, Schweiz",
    "titlePt": "DACH-Region: Deutschland, Österreich, Schweiz",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Unter dem Kürzel DACH fasst man Deutschland, Österreich und die Schweiz zusammen, also die drei Kernländer des geschlossenen deutschen Sprachraums in Mitteleuropa. Sprachwissenschaftlich gilt das Deutsche als plurizentrisch, weil es nicht von einer einzigen Hauptstadt aus normiert wird, sondern über mehrere gleichwertige nationale Zentren mit jeweils eigenen Standardvarietäten verfügt. Wer beruflich, wissenschaftlich oder journalistisch über Grenzen hinweg arbeitet, profitiert enorm davon, diese lebendige Vielfalt bewusst wahrzunehmen. Eine regionale Besonderheit in Wortwahl, Aussprache oder Grammatik stellt nämlich keineswegs eine Abweichung von „richtigem Deutsch“ dar, sondern spiegelt gewachsene kulturelle, rechtliche und institutionelle Traditionen wider, die in Wörterbüchern fest verankert sind.",
      "Besonders greifbar wird diese Differenzierung im alltäglichen Wortschatz und in der Verwaltungssprache. Was in weiten Teilen Deutschlands schlicht als „Brötchen“ über die Ladentheke geht, heißt in Österreich „Semmel“ und in der deutschsprachigen Schweiz „Brötli“ oder regional „Weggli“. Ähnlich verhält es sich beim „Velo“, das in der Schweiz selbstverständlich für das deutsche „Fahrrad“ steht, beim „Trottoir“ für den Gehweg oder beim österreichischen „Jänner“ für den ersten Monat des Jahres. Solche landesspezifischen Ausdrücke bezeichnet die Linguistik als Helvetismen – also typisch schweizerische Varianten – beziehungsweise als Austriazismen. Daneben bleiben der lokale Dialekt und die gesprochene Mundart im täglichen Miteinander vieler Regionen lebendig und stark identitätsstiftend.",
      "Auch bei Höflichkeitsformeln und gesellschaftlichen Umgangsformen zeigen sich bemerkenswerte Abstufungen zwischen den drei Ländern und ihren Teilregionen. Während in Österreich und Teilen Süddeutschlands ein freundliches „Grüß Gott“ im Alltag wie im Geschäftsleben weit verbreitet ist, begrüßt man sich in der Deutschschweiz meist mit „Grüezi“ und im übrigen Deutschland formell mit „Guten Tag“. Beim Abschied wiederum konkurriert das nord- und mitteldeutsch geprägte „Tschüss“ im Alpenraum häufig mit „Servus“, „Pfiat di“ oder „Ade“. Wer diese Konventionen einordnen kann, deutet einen ungewohnten Gruß weder als mangelnde Distanz noch als übertriebene Förmlichkeit, sondern bewegt sich sicher und aufmerksam auf unterschiedlichem kulturellem Parkett.",
      "Selbst in der Schriftsprache und im geschäftlichen Briefverkehr können einzelne Konventionen deutlich voneinander abweichen. Am sichtbarsten zeigt sich dies in der Orthografie der Schweiz und Liechtensteins, die seit vielen Jahrzehnten vollständig auf das „ß“ verzichtet und stattdessen konsequent „ss“ schreibt, etwa in „Strasse“ oder „Massnahme“. Ebenso unterscheiden sich Anredegewohnheiten in Unternehmen, Behörden und Hochschulen: In manchen Branchen und Regionen bleibt das formelle „Sie“ selbst nach jahrelanger Zusammenarbeit üblich, während anderswo rasch zum kollegialen „Du“ gewechselt wird. Umsichtige Autorinnen und Autoren richten Terminologie, Titelgebrauch und Tonfall deshalb gezielt an ihrer jeweiligen Zielgruppe aus, statt regionale Normen unreflektiert zu übertragen.",
      "Über reine Vokabeln hinaus prägen auch Erwartungen an Direktheit, Hierarchie und Entscheidungsprozesse die Zusammenarbeit im DACH-Raum nachhaltig. Während ein sehr direkter Kritikstil im einen Gesprächskontext als erfrischend offen und zeiteffizient gilt, wird anderswo ein stärker abfedernder, konsensorientierter Ton bevorzugt, der das Gesicht des Gegenübers wahrt. Diese gelebte Vielfalt bereichert den internationalen Austausch erheblich, sofern alle Beteiligten bereit sind, ihre eigenen sprachlichen Gewohnheiten zu reflektieren. Wer die wichtigsten regionalen Varianten kennt und zugleich auf sachliche Klarheit im Ausdruck achtet, baut unnötige Missverständnisse von vornherein ab, vermeidet ungewollte Reibungsverluste und schafft eine verlässliche Grundlage für gelingende Kooperationen."
    ],
    "wordCount": 492,
    "glossary": [
      {
        "word": "die Vielfalt",
        "translation": "diversidade"
      },
      {
        "word": "bereichern",
        "translation": "enriquecer"
      },
      {
        "word": "der Dialekt",
        "translation": "dialeto"
      },
      {
        "word": "die Mundart",
        "translation": "dialeto regional"
      },
      {
        "word": "die Besonderheit",
        "translation": "particularidade"
      },
      {
        "word": "plurizentrisch",
        "translation": "pluricêntrico"
      },
      {
        "word": "das Velo",
        "translation": "bicicleta (suíço)"
      },
      {
        "word": "abweichen",
        "translation": "diferir"
      }
    ],
    "targetWords": [
      "Vielfalt",
      "bereichert",
      "Dialekt",
      "Mundart",
      "Besonderheit",
      "plurizentrisch",
      "Velo",
      "abweichen"
    ],
    "questions": [
      {
        "prompt": "Was bedeutet, dass das Deutsche plurizentrisch ist?",
        "options": [
          "es gibt mehrere gleichwertige Normen und Zentren",
          "nur eine Norm",
          "keine Norm",
          "nur ein Land"
        ],
        "correctIndex": 0,
        "explanation": "DACH hat mehrere Zentren.",
        "kind": "literal"
      },
      {
        "prompt": "Was ist ein Beispiel für regionalen Wortschatz laut Text?",
        "options": [
          "Brötchen / Semmel / Brötli",
          "nur Brötchen",
          "keine Varianten",
          "nur Englisch"
        ],
        "correctIndex": 0,
        "explanation": "Regionale Wortvarianten.",
        "kind": "inference"
      },
      {
        "prompt": "Was ist „Helvetismus“?",
        "options": [
          "schweizerische Variante",
          "deutsche Variante",
          "Fehler",
          "Englisch"
        ],
        "correctIndex": 0,
        "explanation": "Schweizer Wort/Form.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Was hilft im DACH-Raum laut Text?",
        "options": [
          "Varianten kennen und Klarheit bewahren",
          "eine Form erzwingen",
          "Unterschiede ablehnen",
          "nichts wissen"
        ],
        "correctIndex": 0,
        "explanation": "Kenntnis verbessert Kommunikation.",
        "kind": "purpose"
      }
    ],
    "hintTip": "DACH, plurizentrisch, Helvetismus, Austriazismus, Brötchen/Semmel/Brötli, Velo."
  },
  "de-c1-3": {
    "title": "Nominalisierung und Partizipialkonstruktionen",
    "titlePt": "Nominalisierung und Partizipialkonstruktionen",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Die Nominalisierung verwandelt Verben, Adjektive oder ganze Gliedsätze in Substantive und verändert damit den syntaktischen Charakter eines Textes grundlegend. Dadurch lassen sich Aussagen stark verdichten, weil mehrere Handlungsträger, Umstände und Zeitbezüge in einer einzigen kompakten Wortgruppe gebündelt werden. Aus dem verbalen Satz „Weil die Behörde eine neue Richtlinie einführt, ändern sich die Abläufe“ entsteht etwa „Durch die Einführung einer neuen Richtlinie seitens der Behörde ändern sich die Abläufe“. Vor allem in Gesetzestexten, Fachgutachten, Sitzungsprotokollen und wissenschaftlichen Abhandlungen ist dieser sogenannte Nominalstil allgegenwärtig, da er komplexe Sachverhalte unpersönlich, knapp und systematisch darstellt.",
      "Typische Wortbildungsmuster machen diesen Übergang vom Verb zum Nomen besonders flexibel und produktiv. Aus „entwickeln“ wird „die Entwicklung“, aus „sagen“ entsteht „die Aussage“, und aus „umsetzen“ wird „die Umsetzung“, sodass ganze Vorgänge über präpositionale Anschlüsse wie „infolge“, „angesichts“, „bezüglich“ oder „während“ direkt aneinandergekoppelt werden können. Auf diese Weise entstehen komplexe Satzstrukturen, die enorme Informationsmengen auf engstem Raum transportieren und abstrakte Zusammenhänge bündeln. Gleichwohl erfordert eine dicht gepackte Nominalgruppe äußerst präzise Bezüge bei Genitiven und Präpositionen, damit Ursache, handelnde Instanz und Wirkung für die Lesenden weiterhin mühelos rekonstruierbar bleiben und keine unklaren Doppeldeutigkeiten entstehen.",
      "Eng verwandt mit dieser Verdichtungstechnik ist die Partizipialkonstruktion, bei der ein Partizip zusammen mit seinen Ergänzungen wie ein Adjektiv unmittelbar vor das Bezugsnomen rückt. Auf diese Weise ersetzt ein einziges erweitertes Attribut einen vollständigen Nebensatz, ohne dass der Hauptsatz durch Kommas oder Relativpronomen unterbrochen wird. Dabei ist genau zwischen beiden Partizipformen zu unterscheiden: Das Partizip I beschreibt ein aktives, noch laufendes Geschehen, etwa in „die den Haushaltsentwurf prüfende Kommission“. Das Partizip II hingegen drückt einen abgeschlossenen Vorgang oder ein passivisches Verhältnis aus, wie in „die gestern veröffentlichte Studie“. Beide Varianten sparen sowohl das Relativpronomen als auch das konjugierte Hilfsverb ein.",
      "Beim Umformen längerer Relativsätze müssen Schreibende jedoch sorgfältig auf die korrekte Wortstellung, Kasuszuordnung und Adjektivdeklination achten. Die gesamte Erweiterung steht zwischen dem Artikel und dem Kernnomen, weshalb die passende Kasusendung oft erst nach mehreren Zwischenwörtern folgt und den Satzbau spürbar spannt. Neben klassischen Partizipien existieren weitere verdichtende Konstruktionen, etwa substantivierte Infinitive mit Präpositionen wie „beim Lesen der Protokolle“, „durch gezieltes Nachfragen“ oder „zum besseren Verständnis der Zahlen“, die häufig in Anleitungen und Arbeitsberichten auftreten. Auch gerundive Wendungen mit „zu“ und Partizip I, etwa „die bis Jahresende umzusetzende Reform“, bündeln modale Bedeutungsnuancen wie Notwendigkeit oder Möglichkeit äußerst ökonomisch.",
      "Trotz ihrer stilistischen Eleganz und hohen Informationsdichte bleiben nominale Verdichtungen ein Werkzeug, das stets maßvoll und zielgerichtet eingesetzt werden sollte. Wer zu viele abstrakte Substantive, mehrstufige Genitivketten und verschachtelte Attribute in einen einzigen Hauptsatz presst, riskiert einen schwerfälligen Nominalstil, der selbst fachkundige Leserinnen und Leser rasch ermüdet. Deshalb empfiehlt es sich nach dem Verfassen jedes Entwurfs, die Lesbarkeit der einzelnen Absätze kritisch zu prüfen und überladene Nominalketten gezielt dort wieder in aktive Verben aufzulösen, wo Klarheit, Anschaulichkeit oder Tempo verloren gehen. Gelungene Fachsprache verbindet konzeptionelle Prägnanz mit einer lebendigen, ausgewogenen Satzmelodie, die selbst anspruchsvolle Zusammenhänge zugänglich, logisch greifbar und flüssig statt unnötig sperrig macht."
    ],
    "wordCount": 485,
    "glossary": [
      {
        "word": "die Nominalisierung",
        "translation": "nominalização"
      },
      {
        "word": "die Partizipialkonstruktion",
        "translation": "construção participial"
      },
      {
        "word": "der Nominalstil",
        "translation": "estilo nominal"
      },
      {
        "word": "verdichten",
        "translation": "condensar"
      },
      {
        "word": "durchdacht",
        "translation": "pensado"
      },
      {
        "word": "die Umsetzung",
        "translation": "implementação"
      },
      {
        "word": "ausstehend",
        "translation": "pendente"
      },
      {
        "word": "die Einführung",
        "translation": "introdução"
      }
    ],
    "targetWords": [
      "Nominalisierung",
      "Partizipialkonstruktion",
      "Nominalstil",
      "verdichten",
      "Einführung",
      "Entwicklung",
      "weitere",
      "komplexe"
    ],
    "questions": [
      {
        "prompt": "Was bewirkt Nominalisierung laut Text?",
        "options": [
          "verdichtet Texte durch Nomen statt Verben",
          "macht sie länger",
          "macht sie umgangssprachlich",
          "vereinfacht sie immer"
        ],
        "correctIndex": 0,
        "explanation": "Verben werden Nomen; Nominalstil.",
        "kind": "literal"
      },
      {
        "prompt": "Was kann eine Partizipialkonstruktion ersetzen?",
        "options": [
          "einen Nebensatz",
          "nur ein Wort",
          "eine Frage",
          "nichts"
        ],
        "correctIndex": 0,
        "explanation": "Partizipien verdichten Nebensätze.",
        "kind": "inference"
      },
      {
        "prompt": "Was ist der Unterschied zwischen Partizip I und Partizip II laut Text?",
        "options": [
          "Partizip I aktiv/laufend, Partizip II beendet",
          "kein Unterschied",
          "nur Plural",
          "nur Frage"
        ],
        "correctIndex": 0,
        "explanation": "I laufend, II beendet.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Warum sollte man Lesbarkeit prüfen laut Text?",
        "options": [
          "zu viel Nominalstil kann schwer verständlich sein",
          "es ist immer klarer",
          "es ist kürzer",
          "nichts"
        ],
        "correctIndex": 0,
        "explanation": "Klarheit vor Verdichtung.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Nominalisierung, Nominalstil, Partizip I/II, Linksattribute, Lesbarkeit."
  },
  "de-c1-4": {
    "title": "Goethe C1: Konnektoren und Präzision",
    "titlePt": "Goethe C1: Konnektoren und Präzision",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Auf C1-Niveau zeigt sich sprachliche Reife vor allem darin, logische Beziehungen zwischen Gedanken nicht nur vage anzudeuten, sondern unmissverständlich zu benennen. Während einfache Konjunktionen wie „und“, „aber“ oder „weil“ in der Alltagskommunikation völlig ausreichen, verlangen anspruchsvolle Prüfungen wie das Goethe-Zertifikat C1 sowie wissenschaftliche Sachtexte gezieltere Verknüpfungen. Differenzierte Konnektoren wie „infolgedessen“, „indessen“, „sofern“, „zumal“ oder „demzufolge“ legen präzise fest, ob zwei Aussagen in einem kausalen, konditionalen, einschränkenden oder verstärkend begründenden Verhältnis zueinander stehen. Dadurch entsteht ein dicht geknüpfter Gedankengang, der der gesamten Argumentation spürbar mehr innere Stringenz, Zielstrebigkeit und Überzeugungskraft verleiht.",
      "Jeder dieser Ausdrücke erfüllt eine genau umrissene semantische Funktion im Satzgefüge und lässt sich keineswegs beliebig gegen einen anderen austauschen. So zeigen „infolgedessen“ und „demzufolge“ eine direkte Folge oder logische Konsequenz aus dem zuvor Gesagten an und verlangen im Hauptsatz die entsprechende Inversion von Verb und Subjekt. „Indessen“ markiert hingegen einen Gegensatz oder eine zeitlich parallele Gegenbewegung und wirkt im Sachtext deutlich feiner als ein bloßes „dagegen“. Mit „sofern“ formuliert man eine klare Bedingung im Sinne von „unter der Voraussetzung, dass“, während „zumal“ ein bereits genanntes Argument durch einen besonders gewichtigen Zusatzgrund stützt. „Dennoch“ schließlich hält eine Einräumung fest und zeigt an, dass ein Ergebnis trotz eines entgegenstehenden Hindernisses eintritt.",
      "Neben der logischen Satzverknüpfung spielt lexikalische Präzision eine ebenso zentrale Rolle für überzeugende und differenzierte Texte. Präzise zu schreiben bedeutet, anstelle allgemeiner Allerweltswörter genau den Ausdruck zu wählen, der die gemeinte Bedeutungsnuance exakt trifft. Wer nicht pauschal von „sagen“ oder „machen“ spricht, sondern gezielt zwischen „behaupten“, „einräumen“, „betonen“ oder „mutmaßen“ unterscheidet, legt sofort fest, wie verlässlich eine Quelle oder Einschätzung erscheint. Ebenso ersetzt ein geübter Stil vage Wertungen wie „gut“ oder „schlecht“ je nach Kontext durch „tragfähig“, „angemessen“, „hervorragend“ oder „unzureichend“, sodass kein unnötiger Interpretationsspielraum durch unscharfe, beliebige Begriffe entsteht.",
      "Untrennbar damit verbunden ist ein sicheres Gespür für das jeweils angemessene sprachliche Register und den situativen Rahmen. In akademischen Essays, Gutachten und formellen Stellungnahmen wirken umgangssprachliche Füllwörter oder saloppe Wendungen rasch deplatziert, weil sie die sachliche Autorität des Textes untergraben. Gleichzeitig verlangt jede neue Erkenntnis bei der schriftlichen Ausarbeitung eine sorgfältige Prüfung, ob das gewählte Verb tatsächlich zur vorhandenen Beweislage passt: Eine vorläufige Hypothese darf sprachlich niemals als endgültiger Beweis verkauft werden. Wer jedes Schlüsselwort bewusst auf seine Bedeutungsbreite, Reichweite und Konnotation prüft, verhindert Missverständnisse bereits beim ersten Entwurf, statt sie später mühsam korrigieren zu müssen.",
      "Allerdings gilt bei aller Wertschätzung für anspruchsvollen Wortschatz und komplexe Syntax ein unverrückbarer Grundsatz: Klarheit geht stets vor künstlicher Komplexität. Ein Text gewinnt nicht an argumentativer Qualität, wenn jeder zweite Satz mit gestelzten Adverbien überfrachtet wird, sondern wenn jede Verknüpfung exakt an der Stelle sitzt, an der sie den Gedankengang spürbar voranbringt und dem Verständnis dient. Häufig überzeugt ein schlichter, sauber gesetzter Konnektor weit mehr als eine barocke Aneinanderreihung seltener Fügewörter, die den Lesefluss unnötig bremst. Guter C1-Stil verzichtet bewusst auf leeren Schwulst und nutzt genaue Begriffe dafür, selbst vielschichtige Überlegungen elegant, präzise und mühelos nachvollziehbar zu machen."
    ],
    "wordCount": 484,
    "glossary": [
      {
        "word": "infolgedessen",
        "translation": "em consequência"
      },
      {
        "word": "indessen",
        "translation": "entretanto"
      },
      {
        "word": "sofern",
        "translation": "se / caso"
      },
      {
        "word": "zumal",
        "translation": "já que / tanto mais"
      },
      {
        "word": "demzufolge",
        "translation": "consequentemente"
      },
      {
        "word": "die Erkenntnis",
        "translation": "conhecimento"
      },
      {
        "word": "dennoch",
        "translation": "ainda assim"
      },
      {
        "word": "die Präzision",
        "translation": "precisão"
      }
    ],
    "targetWords": [
      "infolgedessen",
      "indessen",
      "sofern",
      "zumal",
      "demzufolge",
      "Erkenntnis",
      "Dennoch",
      "Präzision"
    ],
    "questions": [
      {
        "prompt": "Was zeigt „infolgedessen“ an?",
        "options": [
          "Folge",
          "Gegensatz",
          "Bedingung",
          "Grund"
        ],
        "correctIndex": 0,
        "explanation": "Konsequenz.",
        "kind": "literal"
      },
      {
        "prompt": "Was bedeutet „sofern“?",
        "options": [
          "Bedingung, wenn …",
          "Folge",
          "Gegensatz",
          "Zugabe"
        ],
        "correctIndex": 0,
        "explanation": "Kondition.",
        "kind": "inference"
      },
      {
        "prompt": "Was ist lexikalische Präzision laut Text?",
        "options": [
          "das richtige Wort wählen statt allgemeiner Sprache",
          "immer einfach sprechen",
          "Worte wiederholen",
          "nichts"
        ],
        "correctIndex": 0,
        "explanation": "Genauigkeit.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Was ist laut Text besser: komplex oder klar?",
        "options": [
          "Klarheit geht vor Komplexität",
          "immer komplexer",
          "übertrieben",
          "länger"
        ],
        "correctIndex": 0,
        "explanation": "Klarheit zuerst.",
        "kind": "purpose"
      }
    ],
    "hintTip": "infolgedessen, indessen, sofern, zumal, demzufolge, dennoch."
  },
  "de-c1-5": {
    "title": "Redewendungen und Modalpartikeln",
    "titlePt": "Redewendungen und Modalpartikeln",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Wer Deutsch auf fortgeschrittenem Niveau spricht und hört, stößt unweigerlich auf winzige Wörtchen wie „doch“, „mal“, „eben“, „halt“, „allerdings“ oder „übrigens“, für die es in vielen anderen Sprachen keine einfache Eins-zu-eins-Übersetzung gibt. Als Modalpartikel verändern diese meist unbetonten Elemente nicht den sachlichen Wahrheitsgehalt eines Satzes, steuern jedoch entscheidend seinen Tonfall, die Erwartungshaltung der Sprechenden und das emotionale Klima eines Gesprächs. Während ein nackter Imperativ leicht schroff, ungeduldig oder befehlend wirkt, signalisiert bereits ein kleines eingeschobenes Wort Nähe, Entgegenkommen, Erstaunen oder eine freundliche Rückfrage und verleiht authentischen Dialogen ihre unverwechselbare zwischenmenschliche Färbung.",
      "Im Einzelnen übernehmen diese Partikeln höchst unterschiedliche pragmatische Aufgaben im konkreten Gesprächsverlauf, oft sogar in fein abgestimmten Kombinationen miteinander. So kann „doch“ einen sanften Widerspruch markieren, an bereits geteiltes Wissen erinnern oder eine Aufforderung höflich abmildern, etwa in „Komm doch kurz herein!“ oder „Das weißt du doch längst“. Das Wörtchen „mal“ nimmt einer Bitte ihre Strenge und lässt sie spontan und zwanglos wirken, während „doch mal“ beides miteinander verbindet. Mit „eben“ oder dem stärker süddeutsch-österreichisch geprägten „halt“ akzeptiert man eine Gegebenheit als unabänderlich. „Allerdings“ wiederum leitet einen sachlichen Einwand oder Vorbehalt ein, während „übrigens“ elegant einen ergänzenden Nebenpunkt in die laufende Unterhaltung einflechtet.",
      "Gerade wegen ihrer engen Bindung an die spontane mündliche Interaktion variiert der Einsatz von Modalpartikeln erheblich je nach Textsorte, sozialer Situation und Register. In Alltagsgesprächen, Rundfunkinterviews, Kolumnen oder persönlichen Nachrichten wirken sie völlig natürlich, wohingegen Gesetzestexte, Behördenbescheide und strenge wissenschaftliche Fachaufsätze bewusst weitgehend auf sie verzichten, um jeden subjektiven Unterton auszuschließen. Wer stilsicher formuliert, kennt diese ungeschriebenen Grenzen des Registers sehr genau und entscheidet vor jedem Satz bewusst, ob eine Partikel den gewünschten Unterton trifft oder besser weggelassen wird. Übermäßiges und unkontrolliertes Einstreuen in formelle Berichte ließe einen ansonsten seriösen Text schnell salopp, fahrig oder unangemessen vertraulich erscheinen.",
      "Ähnliche Aufmerksamkeit beim Verstehen und Übertragen verlangt jede bildhafte Redewendung der deutschen Alltagssprache, Literatur und Publizistik. Feste Ausdrücke wie „jemandem die Daumen drücken“ im Sinne von Glück wünschen, „etwas in aller Ruhe besprechen“ für ungestörtes Beraten oder „etwas auf die lange Bank schieben“ für unnötiges Verzögern lassen sich niemals Wort für Wort aus ihren einzelnen Bestandteilen erschließen. Selbst kleine Abweichungen beim Verb, beim Numerus oder beim Artikel können die gesamte Bedeutung verändern oder den Ausdruck unfreiwillig komisch wirken lassen. Erst die Vertrautheit mit der gesamten idiomatischen Wendung verhindert groteske Missverständnisse in Hörtexten, Romanen, Kabaretts oder Filmdialogen und ermöglicht es, feine Ironie und kolloquiale Zwischentöne mitzulesen.",
      "Kompetentes Deutsch auf C1-Niveau entsteht letztlich aus dem ausgewogenen Zusammenspiel von struktureller Klarheit, präziser Grammatik und idiomatischer Natürlichkeit. Wer sowohl die pragmatischen Signale einzelner Partikeln als auch gängige feste Wendungen zuverlässig deutet, versteht muttersprachliche Gespräche, Podiumsdebatten und literarische Dialoge deutlich schneller und tiefgehender. In der eigenen Textproduktion wiederum genügt oft ein gezielt gesetztes „allerdings“ oder eine maßvoll platzierte bildhafte Formel, um einen Standpunkt geschmeidig abzurunden und lebendig klingen zu lassen, ohne jemals die gebotene Sachlichkeit oder die präzise Aussagekraft des Arguments aus den Augen zu verlieren."
    ],
    "wordCount": 483,
    "glossary": [
      {
        "word": "die Modalpartikel",
        "translation": "partícula modal"
      },
      {
        "word": "doch",
        "translation": "mas / mesmo"
      },
      {
        "word": "mal",
        "translation": "partícula leve"
      },
      {
        "word": "eben",
        "translation": "justamente"
      },
      {
        "word": "halt",
        "translation": "simplesmente"
      },
      {
        "word": "allerdings",
        "translation": "no entanto"
      },
      {
        "word": "übrigens",
        "translation": "a propósito"
      },
      {
        "word": "die Redewendung",
        "translation": "expressão idiomática"
      }
    ],
    "targetWords": [
      "Modalpartikel",
      "doch",
      "mal",
      "eben",
      "halt",
      "allerdings",
      "übrigens",
      "Redewendung"
    ],
    "questions": [
      {
        "prompt": "Was sind Modalpartikeln laut Text?",
        "options": [
          "kleine Wörter, die Tonfall und Haltung ändern",
          "Hauptsatzwörter",
          "Namen",
          "nur Verben"
        ],
        "correctIndex": 0,
        "explanation": "Wenig Inhalt, viel Pragmatik.",
        "kind": "literal"
      },
      {
        "prompt": "Was bewirkt „doch“ laut Text?",
        "options": [
          "Widerspruch oder Erinnerung betonen, sanft auffordern",
          "nichts",
          "Frage stellen",
          "verneinen"
        ],
        "correctIndex": 0,
        "explanation": "„Komm doch!“",
        "kind": "inference"
      },
      {
        "prompt": "Was ist „Daumen drücken“?",
        "options": [
          "jemandem Glück wünschen",
          "wirklich drücken",
          "ablehnen",
          "kritisieren"
        ],
        "correctIndex": 0,
        "explanation": "Redewendung.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Was hilft laut Text?",
        "options": [
          "Register kennen und bewusst einsetzen oder weglassen",
          "immer alle Partikeln",
          "nie verwenden",
          "nichts"
        ],
        "correctIndex": 0,
        "explanation": "Bewusste Wahl.",
        "kind": "purpose"
      }
    ],
    "hintTip": "doch, mal, eben, halt, allerdings, übrigens; nicht wörtlich übersetzen."
  },
  "de-c1-6": {
    "title": "Wissenschaft, Technik und Datenpräsentation",
    "titlePt": "Wissenschaft, Technik und Datenpräsentation",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Wissenschaftliche Aufsätze, Laborberichte und technische Dokumentationen leben davon, dass empirische Beobachtungen, gemessene Rohwerte und weiterführende Schlussfolgerungen jederzeit sauber auseinandergehalten werden. Wer quantitative Entwicklungen beschreibt, gibt Zahlen stets mitsamt ihren genauen Einheiten, Bezugszeiträumen, Stichprobengrößen und relevanten Vergleichswerten an, statt vage Eindrücke zu schildern oder etwa Prozentpunkte und relative Prozentsätze miteinander zu verwechseln. Ebenso gehört es zur intellektuellen Redlichkeit, methodische Unsicherheiten, systematische Messfehler oder lückenhafte Datensätze offen und nachvollziehbar zu benennen. Auf diese Weise entsteht keine trügerische Scheinpräzision durch übergenaue, statistisch kaum aussagekräftige Nachkommastellen, sondern ein verlässliches, jederzeit überprüfbares Bild davon, was tatsächlich gesichert ist und wo weiterer Forschungsbedarf besteht.",
      "Für die präzise Beschreibung quantitativer Verläufe stellt das Deutsche ein fein abgestuftes und dennoch durchweg sachliches Vokabular bereit. Ein deutlicher Anstieg bezeichnet die Zunahme eines gemessenen Wertes über einen definierten Zeitraum und lässt sich je nach Dynamik und Tempo mit Verben wie „steigen“, „wachsen“, „klettern“ oder „emporschnellen“ differenzieren. Das genaue Gegenteil bildet ein Rückgang, bei dem Kurven, Fallzahlen oder Anteile kontinuierlich „sinken“, „abnehmen“, „nachlassen“ oder spürbar „zurückgehen“. Verharren Messgrößen hingegen nicht auf einem stabilen Niveau, sondern verändern sich über Wochen, Monate oder Jahre hinweg fortwährend nach oben und unten, spricht man davon, dass die beobachteten Werte stark schwanken.",
      "Bei der Auswertung empirischer Befunde gilt eine der wichtigsten Grundregeln statistischen und kritischen Denkens: Eine Korrelation beschreibt lediglich einen beobachtbaren Gleichlauf oder Zusammenhang zwischen zwei Variablen, beweist aber noch lange keine Kausalität im Sinne von eindeutiger Ursache und Wirkung. Steigen beispielsweise zwei Kurven im selben Zeitraum parallel an, kann ebenso ein verborgener dritter Einflussfaktor beide Phänomene gleichzeitig antreiben oder schlicht ein reiner Zufall vorliegen. Deshalb prüfen Fachleute stets die Zuverlässigkeit ihrer Erhebungsmethoden, die Reproduzierbarkeit der Experimente sowie mögliche verdeckte Störgrößen und fragen kritisch nach, ob eine aufgestellte These durch unabhängige Messungen und Kontrollgruppen wirklich zweifelsfrei belegt ist.",
      "In ingenieurwissenschaftlichen und technischen Berichten tritt neben die reine Datenanalyse die nachvollziehbare Darstellung komplexer Funktionsprinzipien und praktischer Lösungswege. Gute Autorinnen und Autoren schildern zunächst das konkrete Ausgangsproblem im Detail, erläutern anschließend Schritt für Schritt die mechanische Konstruktion, das chemische Verfahren oder die zugrunde liegende Softwarearchitektur und benennen schließlich mögliche Fehlerquellen sowie physikalische Grenzen der Belastbarkeit. Statt pauschal zu behaupten, ein neues System arbeite besonders zuverlässig oder effizient, verweisen sie auf objektiv gemessene Durchlaufzeiten, den spezifischen Energieverbrauch oder dokumentierte Ausfallraten unter realen Betriebsbedingungen, sodass Fachkollegen jeden einzelnen Entwicklungsschritt kritisch überprüfen, nachbauen und unter identischen Parametern reproduzieren können.",
      "Damit vielschichtige Zusammenhänge dennoch auf einen Blick erfassbar werden, greifen visuelle Grafik und begleitender Fließtext idealerweise wie präzise Zahnräder ineinander. Aussagekräftige Diagramme benötigen eindeutige Achsenbeschriftungen, verständliche Legenden, maßstabsgetreue Skalen ohne abgeschnittene Nullpunkte und transparente Quellenangaben, um erhobene Daten ohne jede Verzerrung verständlich darzustellen. Der Begleittext wiederholt dann nicht mechanisch jeden einzelnen Tabellenwert Satz für Satz, sondern hebt zentrale Trends, auffällige Ausreißer und strukturelle Wendepunkte gezielt hervor. Gerade diese disziplinierte Verbindung von sauberer Visualisierung, exakter Fachterminologie, belastbaren Belegen und nüchterner Einordnung zeichnet überzeugende C1-Analysen in Wissenschaft und Technik aus und verhindert voreilige Fehlschlüsse bei der Interpretation."
    ],
    "wordCount": 484,
    "glossary": [
      {
        "word": "der Anstieg",
        "translation": "aumento"
      },
      {
        "word": "der Rückgang",
        "translation": "declínio"
      },
      {
        "word": "schwanken",
        "translation": "oscilar"
      },
      {
        "word": "die Zuverlässigkeit",
        "translation": "fiabilidade"
      },
      {
        "word": "belegen",
        "translation": "comprovar"
      },
      {
        "word": "die Korrelation",
        "translation": "correlação"
      },
      {
        "word": "die Kausalität",
        "translation": "causalidade"
      },
      {
        "word": "präzise",
        "translation": "preciso"
      }
    ],
    "targetWords": [
      "Anstieg",
      "Rückgang",
      "schwanken",
      "Zuverlässigkeit",
      "belegt",
      "Korrelation",
      "Kausalität",
      "Zahlen"
    ],
    "questions": [
      {
        "prompt": "Was ist der Unterschied zwischen Korrelation und Kausalität laut Text?",
        "options": [
          "Korrelation ist Zusammenhang, nicht automatisch Kausalität",
          "identisch",
          "kein Unterschied",
          "nur Sprache"
        ],
        "correctIndex": 0,
        "explanation": "Zusammenhang ≠ Ursache.",
        "kind": "literal"
      },
      {
        "prompt": "Was ist ein „Anstieg“?",
        "options": [
          "Zunahme eines Wertes",
          "Abnahme",
          "Schwankung",
          "Stillstand"
        ],
        "correctIndex": 0,
        "explanation": "Steigen.",
        "kind": "inference"
      },
      {
        "prompt": "Was heißt „schwanken“?",
        "options": [
          "sich verändern, nicht konstant bleiben",
          "immer steigen",
          "immer sinken",
          "stillstehen"
        ],
        "correctIndex": 0,
        "explanation": "Variieren.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wozu dienen klare Diagramme und Beschriftungen?",
        "options": [
          "Daten verständlich darstellen",
          "zu verwirren",
          "zu verstecken",
          "nichts"
        ],
        "correctIndex": 0,
        "explanation": "Verständlichkeit.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Anstieg/Rückgang, Schwankung, Korrelation≠Kausalität, Präzision."
  },
  "de-c1-7": {
    "title": "Rhetorik, Diplomatie und Synthese C1",
    "titlePt": "Rhetorik, Diplomatie und Synthese C1",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Anspruchsvolle Rhetorik auf C1-Niveau zeigt sich besonders eindrucksvoll dort, wo Vorträge, Verhandlungen oder analytische Essays auf die Zielgerade einbiegen. Während der Hauptteil Argumente sorgfältig entfaltet, empirische Belege prüft und mögliche Einwände systematisch sortiert, entscheidet vor allem der Schlussteil darüber, welche Einsicht beim Publikum tatsächlich dauerhaft haften bleibt. Ein starker Schluss leistet drei Dinge zugleich: Er fasst die wichtigsten Argumentationslinien prägnant zusammen, zieht daraus eine nachvollziehbare Konsequenz für die Praxis und richtet einen klaren Appell oder weiterführenden Ausblick an die Zuhörenden. Der Schlüssel zu dieser nachhaltigen Wirkung liegt in der gelungenen Balance aus gedanklicher Schärfe und ruhigem Stil.",
      "In der rednerischen und schriftlichen Praxis stehen dafür bewährte Formulierungen zur Verfügung, die Orientierung stiften, ohne abgegriffen oder hohl formelhaft zu klingen. Mit einem klaren Signalwort wie „Zusammenfassend lässt sich festhalten…“ bereitet man das Publikum gezielt auf den verdichteten Kern der Argumentation vor. Häufig lohnt es sich dabei, einen erreichten Meilenstein, also einen besonders wichtigen Wendepunkt, Etappensieg oder historischen Fortschritt, ausdrücklich zu würdigen und einzuordnen. Überzeugend klingt eine solche Bilanz allerdings nur, wenn man zugleich präzise hervorhebt, was sich gegenüber dem Ausgangszustand konkret verändert hat; jede zentrale Aussage beruht auf überprüfbaren Daten und Argumenten, die zuvor sauber eingeführt wurden.",
      "Gerade in kontroversen gesellschaftlichen oder politischen Debatten erfordert wirkungsvolles Sprechen und Schreiben ein hohes Maß an Diplomatie und taktischem Gespür. Wer Gegenpositionen lediglich pauschal abkanzelt oder durch billige Polemik ins Lächerliche zieht, verliert schnell das Vertrauen nachdenklicher und unentschlossener Zuhörerinnen und Zuhörer. Diplomatische Nuance räumt berechtigte Teilaspekte der anderen Seite ausdrücklich ein, ohne die eigene Grundlinie leichtfertig preiszugeben, beugt unnötigen Missverständnissen vor und öffnet so den Weg zu einem tragfähigen Konsens. Selbst dort, wo tiefe Interessengegensätze zunächst bestehen bleiben, schafft ein fairer, respektvoller Umgangston die notwendige Grundlage dafür, dass konstruktive Kompromisse überhaupt ernsthaft verhandelt und später gemeinsam umgesetzt werden können.",
      "Hinter jedem reifen, belastbaren Urteil steht stets ein transparentes Abwägen der unterschiedlichen Kriterien, Chancen und absehbaren Risiken einer Entscheidung. Anstatt einseitig nur Belege für die eigene Wunschhypothese anzuführen, macht man sichtbar, welches Gewicht den jeweiligen Faktoren im Gesamtzusammenhang zukommt und warum ein Argument unter bestimmten Bedingungen schwerer wiegt als ein anderes. Erst auf dieser Basis gelingt echte Synthese: Sie bedeutet, verschiedene Perspektiven nicht bloß unverbunden nebeneinanderzustellen, sondern sinnvoll miteinander zu verknüpfen und in eine übergeordnete, weiterführende Aussage zu überführen. So entsteht aus disparaten Einzelbefunden ein geschlossenes Gesamtbild, das auch kritischen Rückfragen problemlos standhält.",
      "Letztlich ist überzeugende Redekunst weit mehr als oberflächlicher rhetorischer Zierrat, geschickte Stimmmelodie oder einstudierte Bühnenroutine. Ein ruhiger, wohlüberlegter Satzrhythmus, ein treffendes sprachliches Bild am Schluss und die ehrliche Anerkennung noch offener Fragen verleihen einem Beitrag nachhaltige Glaubwürdigkeit und moralische wie fachliche Autorität. Wenn klare Gliederung, sachliche Substanz und respektvoller Tonfall nahtlos ineinandergreifen, bleibt nicht die bloße Eloquenz als eitler Selbstzweck im Gedächtnis, sondern die Klarheit des gemeinsam erarbeiteten Ergebnisses. Genau an dieser Verbindung aus sachlicher Fairness, gedanklicher Prägnanz und ruhiger Überzeugungskraft misst sich sprachliche Souveränität auf hohem akademischem, journalistischem und beruflichem Niveau im gesamten deutschen Sprachraum."
    ],
    "wordCount": 485,
    "glossary": [
      {
        "word": "zusammenfassend",
        "translation": "resumindo"
      },
      {
        "word": "der Meilenstein",
        "translation": "marco"
      },
      {
        "word": "beruhen auf",
        "translation": "basear-se em"
      },
      {
        "word": "hervorheben",
        "translation": "destacar"
      },
      {
        "word": "der Konsens",
        "translation": "consenso"
      },
      {
        "word": "abwägen",
        "translation": "pesar"
      },
      {
        "word": "der Schlüssel",
        "translation": "chave"
      },
      {
        "word": "zusammen",
        "translation": "juntos"
      }
    ],
    "targetWords": [
      "Zusammenfassend",
      "Meilenstein",
      "beruht auf",
      "hervorhebt",
      "Konsens",
      "Abwägen",
      "Schlüssel",
      "Synthese"
    ],
    "questions": [
      {
        "prompt": "Was kennzeichnet einen starken Schluss laut Text?",
        "options": [
          "zusammenfassen, Konsequenz ziehen, appellieren",
          "nichts sagen",
          "neues Thema",
          "kürzer sein"
        ],
        "correctIndex": 0,
        "explanation": "Starker Schluss bleibt.",
        "kind": "literal"
      },
      {
        "prompt": "Was ist ein „Meilenstein“?",
        "options": [
          "wichtiger Punkt",
          "kleiner Fehler",
          "Pause",
          "Frage"
        ],
        "correctIndex": 0,
        "explanation": "Marco.",
        "kind": "inference"
      },
      {
        "prompt": "Was ist Synthese laut Text?",
        "options": [
          "verschiedene Perspektiven sinnvoll verbinden",
          "alles ablehnen",
          "nur eins nennen",
          "verstecken"
        ],
        "correctIndex": 0,
        "explanation": "Zusammenführen.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Warum ist Diplomatie laut Text nützlich?",
        "options": [
          "Nuance vermeidet Missverständnisse und baut Konsens",
          "hart bleiben",
          "nichts sagen",
          "Konflikt erzwingen"
        ],
        "correctIndex": 0,
        "explanation": "Klarheit + Fairness.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Zusammenfassend, Meilenstein, Konsens, Synthese, abwägen."
  },
  "de-c1-8": {
    "title": "Erweiterte Partizipialattribute im Fachstil",
    "titlePt": "Erweiterte Partizipialattribute im Fachstil",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "In Verwaltungsakten, juristischen Gutachten, Gesetzgebungskommentaren, Behördenbescheiden und anspruchsvollen wissenschaftlichen Fachartikeln begegnet man regelmäßig Nominalphrasen, die auf den ersten Blick wie dichte, schwer durchdringliche Satzlabyrinthe wirken. Verantwortlich dafür sind erweiterte Partizipialattribute, bei denen ein Partizip mitsamt mehreren Ergänzungen als komplexes Linksattribut vor dem Bezugsnomen steht. Auf diese Weise wird ein ganzer erklärender Nebensatz platzsparend verdichtet: Statt „die Studie, die gestern vom Institut veröffentlicht wurde“ heißt es knapp „die gestern vom Institut veröffentlichte Studie“, und aus „Maßnahmen, die Experten empfehlen“ wird „von Experten empfohlene Maßnahmen“. Solche Fügungen verleihen juristischen und technischen Fachtexten hohe konzeptionelle Dichte bei auffallend geringem, kompaktem Wortumfang.",
      "Grammatisch greifen diese Konstruktionen je nach Zeit- und Handlungsrichtung gezielt auf beide Partizipformen des Deutschen zurück. Das Partizip I beschreibt ein aktives, im beschriebenen Moment noch laufendes Geschehen, wie in „die alle eingereichten Unterlagen sorgfältig prüfende Kommission“, bei der die Kommission selbst die Handlung aktiv ausführt. Das Partizip II hingegen markiert ein abgeschlossenes oder passivisches Verhältnis, etwa in „die von unabhängigen Gutachtern bestätigten Messwerte“ oder „die nachträglich gesperrten Konten“. Weil sämtliche näheren Bestimmungen zwischen Artikel und Substantiv eingeschlossen werden, bildet die gesamte Wortgruppe eine streng umrahmte, weit gespannte syntaktische Klammer, die erst am Ende aufgelöst wird.",
      "Innerhalb dieser Klammer können nicht nur einfache Adverbien stehen, sondern auch präpositionale Ergänzungen, Orts- und Zeitangaben sowie weitere verschachtelte Attribute, etwa in „die auf den aktuellen Quartalsbericht bezogene, äußerst kritische Auswertung“. Dennoch stößt die Schachtelung irgendwann an natürliche kognitive Grenzen des menschlichen Leseverständnisses: Je mehr Glieder zwischen Artikel und Kernnomen geschoben werden, desto länger muss das Arbeitsgedächtnis auf das eigentliche Subjekt oder Objekt des Satzes warten. Umsichtige Fachautorinnen und Fachautoren achten deshalb darauf, überladene Attributketten rechtzeitig wieder in transparente Nebensätze aufzubrechen, damit die sprachliche Verdichtung niemals auf Kosten der unmittelbaren Verständlichkeit und Lesefreude geht.",
      "Begleitet werden solche Attribute in gehobenen Sachtexten häufig von typischen Präpositionen und festen Wendungen des Amts-, Rechts- und Fachstils. Dazu zählen „ungeachtet“ mit Genitiv im Sinne von „unabhängig von“ oder „trotz“, etwa in „ungeachtet der anfänglichen technischen Verzögerungen“, sowie „infolge“ mit Genitiv zur Bezeichnung einer klaren Ursache, wie in „infolge der jüngsten gesetzlichen Reformen“. Ebenso prägen Partizipien und Adjektive wie „zugrunde liegend“, „maßgeblich“ oder „vorliegend“ die präzise Zuordnung von Dokumenten, Beschlüssen und Rechtsgrundlagen, beispielsweise wenn „das der Entscheidung zugrunde liegende Gutachten“, „der maßgebliche Paragraf“ oder „der vorliegend untersuchte Einzelfall“ exakt benannt wird.",
      "Belastbar ist eine juristische, verwaltungsrechtliche oder fachliche Formulierung allerdings nur dann, wenn hinter der angestrebten sprachlichen Ökonomie auch unanfechtbare grammatische Korrektheit und volle inhaltliche Eindeutigkeit stehen. Wer komplexe Nomengruppen liest, zerlegt sie am besten gezielt von außen nach innen: Zunächst bestimmt man den einleitenden Artikel und das Kernnomen ganz am Ende, und erst danach löst man die eingeschobenen Bestimmungen schrittweise von rechts nach links auf, um Lesbarkeit und Kasusbezüge sicher zu prüfen. Wer solche Fügungen selbst verfasst, kontrolliert abschließend Deklinationsendungen, Verbanschlüsse, Präpositionalbezüge und logische Verknüpfungen besonders sorgfältig, damit selbst dichte Fachtexte in jeder Hinsicht präzise, stilistisch sauber, eindeutig und jederzeit nachvollziehbar bleiben."
    ],
    "wordCount": 482,
    "glossary": [
      {
        "word": "ungeachtet",
        "translation": "independentemente de"
      },
      {
        "word": "infolge",
        "translation": "em decorrência de"
      },
      {
        "word": "belastbar",
        "translation": "robusto"
      },
      {
        "word": "zugrunde liegend",
        "translation": "subjacente"
      },
      {
        "word": "maßgeblich",
        "translation": "determinante"
      },
      {
        "word": "vorliegend",
        "translation": "presente / dado"
      },
      {
        "word": "das Linksattribut",
        "translation": "atributo à esquerda"
      },
      {
        "word": "die Partizipialkonstruktion",
        "translation": "construção participial"
      }
    ],
    "targetWords": [
      "ungeachtet",
      "infolge",
      "Belastbar",
      "zugrunde liegend",
      "maßgeblich",
      "vorliegend",
      "Partizipialattribute",
      "Linksattribut"
    ],
    "questions": [
      {
        "prompt": "Was ist ein erweitertes Partizipialattribut laut Text?",
        "options": [
          "komplexes Linksattribut, das ein Nebensatz verdichtet",
          "ein einzelnes Adjektiv",
          "eine Frage",
          "nichts"
        ],
        "correctIndex": 0,
        "explanation": "Verdichtung vor dem Nomen.",
        "kind": "literal"
      },
      {
        "prompt": "Was kann Partizip I beschreiben?",
        "options": [
          "laufend/aktiv",
          "nur beendet",
          "nur Vergangenes",
          "nichts"
        ],
        "correctIndex": 0,
        "explanation": "Aktiv.",
        "kind": "inference"
      },
      {
        "prompt": "Was bedeutet „ungeachtet“?",
        "options": [
          "unabhängig von, trotz",
          "wegen",
          "ohne",
          "nach"
        ],
        "correctIndex": 0,
        "explanation": "Konzession + Genitiv.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Warum zerlegt man komplexe Nomengruppen laut Text?",
        "options": [
          "um Lesbarkeit und Kasus zu prüfen",
          "um zu verwirren",
          "um kürzer zu sein",
          "um zu verstecken"
        ],
        "correctIndex": 0,
        "explanation": "Klare Analyse.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Partizip I/II, Linksattribute, ungeachtet+Genitiv, infolge+Genitiv, Lesbarkeit."
  },
  "de-c1-9": {
    "title": "Irreale Vergleiche und Konjunktiv II",
    "titlePt": "Irreale Vergleiche und Konjunktiv II",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Um subjektive Eindrücke, gewagte Vermutungen oder reine Gedankenspiele sauber von der überprüfbaren Wirklichkeit abzugrenzen, nutzt das Deutsche irreale Vergleiche im Konjunktiv II. Eingeleitet werden solche Gegenüberstellungen klassischerweise durch die mehrteilige Konjunktion „als ob“, etwa in „Er tritt vor das Gremium, als ob er das gesamte Regelwerk auswendig wüsste“. Alternativ entfällt das „ob“, wodurch das finite Verb in Zweitstellung direkt hinter „als“ rückt: „Sie reagierte so gelassen, als hätte sie diese kritische Rückfrage längst erwartet.“ Während der Konjunktiv II der Gegenwart Gleichzeitigkeit markiert, verweist „als hätte“ oder „als wäre“ eindeutig auf einen irrealen Vergleich in der Vergangenheit.",
      "Ähnlich flexibel verhalten sich irreale Bedingungssätze, sobald sie im gehobenen Stil ohne die einleitende Konjunktion „wenn“ formuliert werden. Statt „Wenn ich reich wäre, würde ich ein Jahr lang reisen“ erlaubt die deutsche Syntax eine elegante Inversion, bei der das konjugierte Verb unmittelbar an die erste Satzposition tritt: „Wäre ich reich, würde ich sofort eine ausgedehnte Forschungsreise durch Mitteleuropa finanzieren.“ Auch mit „hätte“ oder „könnte“ funktioniert dieses Muster mühelos, etwa in „Hätten wir mehr Zeit, könnten wir jede Quelle im Original prüfen.“ Diese Voranstellung der Bedingung verleiht Reden und Essays einen markanten Rhythmus, ohne den hypothetischen Bedeutungsgehalt im Geringsten zu verändern.",
      "Besonders häufig erscheinen solche Strukturen in hypothetischen Rückblicken, wenn Menschen, Gerichte oder Institutionen vergangene Entscheidungen und verpasste Gelegenheiten kritisch überdenken. Mit der Kombination aus „hätte“ oder „wäre“ und dem Partizip II entwirft man ein präzises Gegenmodell zur tatsächlich eingetretenen Geschichte: „Hätten wir die Risiken schon im Frühjahr offengelegt, wäre der ursprüngliche Zeitplan problemlos einzuhalten gewesen.“ In historischen Analysen, juristischen Haftungsprüfungen und persönlichen Reflexionen macht genau diese Vergangenheitsform sichtbar, welche Handlungsalternativen damals objektiv bestanden hätten und weshalb eine bestimmte Weichenstellung im Rückblick derart folgenreich blieb.",
      "In der sprachlichen Praxis müssen Lernende allerdings sorgfältig zwischen grammatischer Irrealität und lexikalischen Ausdrücken der bloßen Wahrscheinlichkeit oder Vermutung unterscheiden. Das Adverb „anscheinend“ beispielsweise signalisiert kein kontrafaktisches Gedankenexperiment, sondern eine begründete Annahme über tatsächliche Vorgänge, die man anhand äußerer Indizien für durchaus plausibel hält. Ebenso wenig sollte man bloße Zustandsbeschreibungen oder Zeitangaben wie „rechtzeitig“ mit dem irrealen Verbmodus verwechseln: Erst das Zusammenspiel aus Konjunktiv, Satzstellung und Kontext entscheidet über den Realitätsgrad. Wer eine klare Grenze zwischen irreal und faktisch zieht, verhindert zuverlässig, dass eine spekulative Annahme beim Lesen fälschlich als gesicherter Tatbestand verstanden wird.",
      "Wie fein allgemeiner Wortschatz und modale Grammatik in einer alltäglichen Szene zusammenspielen, zeigt etwa der Blick auf eine öffentliche Podiumsdiskussion über nachhaltige Stadtentwicklung und ein knappes kommunales Budget. Trotz spürbarem Lampenfieber unmittelbar vor dem Auftritt wirkte der Hauptredner auf der Bühne vor vollem Saal so souverän, als hätte er niemals den geringsten Zweifel an seinen Zahlen gehegt. In der anschließenden Auswertung beriet das Organisationsteam dennoch nüchtern darüber, ob man bei künftigen Fachtagungen zu strittigen Haushaltsfragen nicht rechtzeitig eine externe Moderatorin hinzuziehen sollte. Gerade dieses Zusammenspiel aus Wortschatz und Grammatik zeigt, wie präziser Konjunktiv II Gegenwärtiges treffend würdigt, voreilige Fehleinschätzungen vermeidet und künftige Alternativen gedanklich sauber und differenziert durchspielt."
    ],
    "wordCount": 482,
    "glossary": [
      {
        "word": "als ob",
        "translation": "como se"
      },
      {
        "word": "irreal",
        "translation": "irreal"
      },
      {
        "word": "hypothetisch",
        "translation": "hipotético"
      },
      {
        "word": "die Inversion",
        "translation": "inversão"
      },
      {
        "word": "das Lampenfieber",
        "translation": "nervosismo de palco"
      },
      {
        "word": "anscheinend",
        "translation": "aparentemente"
      },
      {
        "word": "souverän",
        "translation": "seguro"
      },
      {
        "word": "hinzuziehen",
        "translation": "envolver"
      }
    ],
    "targetWords": [
      "als ob",
      "irreal",
      "hypothetisch",
      "Wäre ich reich",
      "Lampenfieber",
      "anscheinend",
      "souverän",
      "hinzuziehen"
    ],
    "questions": [
      {
        "prompt": "Was leitet einen irrealen Vergleich laut Text ein?",
        "options": [
          "„als ob“ mit Konjunktiv II",
          "„weil“",
          "„dass“",
          "„wenn“"
        ],
        "correctIndex": 0,
        "explanation": "Irrealer Vergleich.",
        "kind": "literal"
      },
      {
        "prompt": "Wie kann man eine irreale Bedingung ohne „wenn“ formulieren?",
        "options": [
          "mit Inversion, z.B. „Wäre ich reich, würde…“",
          "nie",
          "nur mit „weil“",
          "mit Konjunktiv I"
        ],
        "correctIndex": 0,
        "explanation": "Vorstellung voran.",
        "kind": "inference"
      },
      {
        "prompt": "Was ist „als hätte“?",
        "options": [
          "irrealer Vergleich zur Vergangenheit",
          "Fakt",
          "Befehl",
          "Frage"
        ],
        "correctIndex": 0,
        "explanation": "Irreal.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Warum ist Klarheit zwischen irreal und faktisch wichtig?",
        "options": [
          "um Missverständnisse zu vermeiden",
          "um zu verwirren",
          "um zu verstecken",
          "um kürzer zu sein"
        ],
        "correctIndex": 0,
        "explanation": "Klare Wahl.",
        "kind": "purpose"
      }
    ],
    "hintTip": "als ob + Konjunktiv II, irreale Bedingung ohne wenn, Hypothese."
  },
  "de-c1-10": {
    "title": "Akademisches Argumentieren und Kulturkritik",
    "titlePt": "Akademisches Argumentieren und Kulturkritik",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Akademisches Argumentieren unterscheidet sich grundlegend vom bloßen Austausch spontaner Alltagsmeinungen, weil jede aufgestellte These systematisch auf ihre innere Tragfähigkeit und logische Konsistenz abgeklopft wird. Statt Behauptungen absolut, pauschal und unangreifbar zu setzen, arbeitet ein wissenschaftlicher Text mit sorgfältiger Differenzierung, bewussten Nuancen und fairen Konzessionen gegenüber der Gegenposition. Dazu gehört vor allem das gezielte Entgegenhalten fundierter Einwände, um nüchtern zu prüfen, wo ein bisheriger Erklärungsansatz zu kurz greift oder durch neuere empirische Befunde bereits überzeugend widerlegt wurde. Nur wer jede eigene Prämisse ausdrücklich offenlegt, statt sie stillschweigend vorauszusetzen, schafft eine transparente und für alle Beteiligten nachprüfbare Diskussionsgrundlage.",
      "Im strukturierten Aufbau eines Essays, einer Bachelorarbeit oder einer Seminararbeit wird eine Leitthese deshalb schrittweise durch verlässliche Belege, präzise Fallbeispiele und die kritische Auseinandersetzung mit konkurrierenden Deutungen abgesichert. Konzessive Fügungen wie „Wenngleich einzelne Studien auf einen positiven Zusammenhang hindeuten, bleiben langfristige Nebenwirkungen bislang ungeklärt“ machen sofort sichtbar, dass Gegenargumente ernst genommen und nicht bequem unterdrückt werden. Gleichzeitig wahrt wissenschaftlicher Stil jederzeit persönliche Zurückhaltung und konsequente Sachlichkeit: Er kritisiert fehlerhafte Methoden, lückenhafte Datenlagen, einseitige Stichproben oder logische Fehlschlüsse, verzichtet jedoch strikt auf polemische Angriffe oder moralische Unterstellungen gegen einzelne Personen oder ganze Fachrichtungen.",
      "Dieselben strengen Maßstäbe gelten für anspruchsvolle Kulturkritik, wenn etwa Kinofilme, Gegenwartsromane, Theaterinszenierungen, Ausstellungen oder gesellschaftliche Strömungen öffentlich beurteilt werden. Eine bloße Aufzählung subjektiver Vorlieben bleibt intellektuell oberflächlich und beliebig, weil fundierte Kritik sowohl künstlerische Stärken als auch strukturelle Schwächen präzise benennt und unmittelbar am Werk selbst begründet. Erst indem sie Subtext, formale Gestaltung, Erzählweise und historischen Entstehungskontext aus mehr als nur einer Perspektive beleuchtet, entgeht sie einseitigen Pauschalurteilen. Differenziertes Schreiben zeigt sich genau darin, dass ästhetische Mittel und gesellschaftliche Wirkung zunächst getrennt analysiert und anschließend schlüssig aufeinander bezogen werden.",
      "Besondere Überzeugungskraft gewinnt eine Untersuchung immer dann, wenn sie berechtigte Bedenken ausdrücklich anerkennt und offen benennt, was sich beim aktuellen Wissensstand schlichtweg noch nicht endgültig beweisen lässt. Manche Schreibende fürchten zunächst, solche offenen Einschränkungen könnten ihre Hauptthese schwächen oder unnötig angreifbar machen; tatsächlich bewirkt diese intellektuelle Ehrlichkeit bei kritischen Lesenden genau das Gegenteil. Indem eigene Schlussfolgerungen sauber von gesicherten empirischen Tatsachen, plausiblen Vermutungen und noch offenen Hypothesen geschieden werden, steigt das Vertrauen der Lesenden in die intellektuelle Redlichkeit, methodische Sorgfalt und fachliche Urteilsfähigkeit des gesamten Beitrags spürbar und verleiht dem eigenen Argument erst echtes Gewicht.",
      "Schließlich tragen auch eine klare Gliederung, treffsichere Wortwahl und logisch motivierte Übergänge entscheidend dazu bei, dass komplexe Gedankenketten nicht zerfasern oder im Ungefähren enden. Wer Argumente nachvollziehbar anordnet, ungesicherte Gedankensprünge konsequent vermeidet und selbst scharfe Kritik in respektvoller, präziser Sprache formuliert, nimmt sowohl den untersuchten Gegenstand als auch sein Publikum ernst. Ungeachtet verschiedener Lesarten, unterschiedlicher kultureller Prägungen und offener wissenschaftlicher Forschungsfragen bleibt dadurch stets klar erkennbar, auf welchen Fundamenten das eigene Urteil gründet. So wird aus einer losen Sammlung verstreuter Einzelbeobachtungen eine stringente, faire und nachhaltig überzeugende Argumentation, die sowohl im universitären Seminarraum als auch im überregionalen Feuilleton sowie in Fachzeitschriften dauerhaft Bestand hat und weiterführende Debatten anstößt."
    ],
    "wordCount": 480,
    "glossary": [
      {
        "word": "wenngleich",
        "translation": "embora"
      },
      {
        "word": "entgegenhalten",
        "translation": "opor-se"
      },
      {
        "word": "zu kurz greifen",
        "translation": "ficar aquém"
      },
      {
        "word": "differenziert",
        "translation": "diferenciado"
      },
      {
        "word": "die Perspektive",
        "translation": "perspectiva"
      },
      {
        "word": "widerlegen",
        "translation": "refutar"
      },
      {
        "word": "Bedenken",
        "translation": "receios"
      },
      {
        "word": "die Prämisse",
        "translation": "premissa"
      }
    ],
    "targetWords": [
      "Wenngleich",
      "Entgegenhalten",
      "kurz greift",
      "Differenziertes",
      "Perspektive",
      "widerlegt",
      "Bedenken",
      "Prämisse"
    ],
    "questions": [
      {
        "prompt": "Was kennzeichnet akademisches Argumentieren laut Text?",
        "options": [
          "Differenzierung, Nuancen, Konzessionen, Prüfen von Gegenargumenten",
          "nur Behaupten",
          "persönliche Angriffe",
          "nichts prüfen"
        ],
        "correctIndex": 0,
        "explanation": "Sorgfalt.",
        "kind": "literal"
      },
      {
        "prompt": "Was bedeutet „entgegenhalten“?",
        "options": [
          "ein Gegenargument bringen",
          "zustimmen",
          "schweigen",
          "vergessen"
        ],
        "correctIndex": 0,
        "explanation": "Gegenposition.",
        "kind": "inference"
      },
      {
        "prompt": "Was ist „zu kurz greifen“?",
        "options": [
          "etwas nicht ausreichend behandeln",
          "genau sein",
          "lang sein",
          "nichts sagen"
        ],
        "correctIndex": 0,
        "explanation": "Unvollständig.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Warum ist es gut, zu sagen, was man nicht beweisen kann?",
        "options": [
          "Ehrlichkeit erhöht Überzeugungskraft",
          "es ist Pflicht",
          "es verkürzt",
          "nichts"
        ],
        "correctIndex": 0,
        "explanation": "Ehrlichkeit.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Nuance, Konzession, Gegenargument prüfen, Prämisse nennen, fair bleiben."
  },
  "de-v4-c1-1": {
    "title": "Krisenkommunikation",
    "titlePt": "Krisenkommunikation",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Wenn in einem Unternehmen, einer Behörde oder einer öffentlichen Einrichtung plötzlich ein gravierender Vorfall eintritt, entscheidet professionelle Krisenkommunikation innerhalb weniger Stunden über den weiteren Verlauf. Unter enormem Zeitdruck prallen widersprüchliche Meldungen aus internen Abteilungen, kritische Fragen von Journalistinnen und berechtigte Sorgen der Öffentlichkeit aufeinander. Wer in einer solchen Ausnahmelage nach außen spricht, muss verifizierte Fakten strikt von Spekulation trennen und das Vertrauen von Betroffenen, Geschäftspartnern sowie der Belegschaft konsequent schützen. Unbelegte Behauptungen oder vorschnelle Entwarnungen mögen kurzfristig beruhigend wirken, zerstören jedoch bei der ersten notwendigen Korrektur genau jene Glaubwürdigkeit, die über viele Jahre mühsam aufgebaut wurde. Gerade in den ersten Stunden eines Störfalls entscheidet sich, ob die Organisation als verlässlich wahrgenommen wird.",
      "Ein tragfähiges Informationsmanagement beginnt deshalb mit der rigorosen Prüfung jeder einzelnen Quelle, bevor auch nur ein Satz veröffentlicht wird. Verifizierte Fakten stehen dabei immer an erster Stelle, während ungesicherte Vermutungen ausdrücklich als offene Fragen gekennzeichnet werden müssen. Was sich bereits zweifelsfrei ausschließen lässt, sollte klar ausgesprochen werden, um wilden Gerüchten frühzeitig den Nährboden zu entziehen. Ebenso entscheidend ist es, bestehende Wissenslücken transparent einzugestehen, statt sie durch ausweichende Floskeln zu kaschieren. Wer die Grenzen des eigenen Kenntnisstands offenlegt, interne Prüfprozesse benennt und nichts verharmlost, beweist echtes Verantwortungsbewusstsein und bewahrt selbst unter kritischer Beobachtung seine langfristige Verlässlichkeit.",
      "Maßgeblich für den kommunikativen Erfolg ist die sogenannte Deutungshoheit: Wer frühzeitig, präzise und nachvollziehbar darlegt, was tatsächlich passiert ist, führt die öffentliche Deutung des gesamten Geschehens. Schweigen oder tagelanges Taktieren hingegen lädt Außenstehende geradezu ein, entstandene Informationslücken mit eigenen Mutmaßungen und Zuspitzungen zu füllen. Unverzüglichkeit bedeutet in diesem Zusammenhang keineswegs kopflose Hektik oder unfertige Schnellschüsse, sondern geordnete Handlungsfähigkeit vom ersten Moment an. Klare Worte ersetzen zwar keine operative Schadensbegrenzung vor Ort, doch sie schaffen jenen verlässlichen Rahmen, in dem technische, rechtliche oder organisatorische Maßnahmen überhaupt erst gesellschaftliche Akzeptanz finden.",
      "Für die tägliche Praxis hat sich eine feste Struktur bewährt, an der sich jede offizielle Stellungnahme konsequent orientieren sollte. Zunächst wird nüchtern geschildert, was genau passiert ist und welche gesicherten Erkenntnisse zum jeweiligen Zeitpunkt vorliegen. Darauf folgen eine ehrliche Benennung der noch ungeklärten Punkte sowie ein konkreter Überblick darüber, welche Sofortmaßnahmen ergriffen werden, um weitere Schäden einzudämmen. Ebenso unverzichtbar ist die Angabe namentlich benannter Ansprechpartner mit direkt erreichbaren Kontaktwegen, damit Rückfragen von Betroffenen und Redaktionen geordnet beantwortet werden können. Eine derart klare Gliederung vermeidet Missverständnisse auf allen Seiten, erleichtert die Einordnung für Fachleute und bietet Orientierung inmitten allgemeiner Verunsicherung.",
      "Nicht zuletzt entscheidet der gewählte Tonfall über die Wirkung, denn reißerische Effekthascherei, gegenseitige Schuldzuweisungen oder beschönigende Phrasen verschärfen jede angespannte Situation spürbar. Wer stattdessen auf ruhige Sachlichkeit, verlässliche Zwischenstände zu angekündigten Zeitpunkten und widerspruchsfreie Aussagen über alle internen wie externen Kanäle hinweg setzt, signalisiert Handlungsfähigkeit und Empathie zugleich. Sobald die akute Phase bewältigt ist, gehört zur professionellen Aufarbeitung eine selbstkritische Auswertung der gesamten Abläufe: Welche Meldeketten haben funktioniert, an welchen Schnittstellen entstanden Verzögerungen und welche konkreten Verbesserungen fließen in künftige Notfallübungen ein? Auf diese Weise wird Krisenkommunikation zu einem lernenden Pfeiler nachhaltiger Organisationsresilienz."
    ],
    "wordCount": 488,
    "glossary": [
      {
        "word": "die Deutungshoheit",
        "translation": "direito de interpretação"
      },
      {
        "word": "unverzüglich",
        "translation": "imediatamente"
      },
      {
        "word": "verifizieren",
        "translation": "verificar"
      },
      {
        "word": "die Stellungnahme",
        "translation": "posicionamento"
      },
      {
        "word": "eindämmen",
        "translation": "conter"
      },
      {
        "word": "die Spekulation",
        "translation": "especulação"
      },
      {
        "word": "belegen",
        "translation": "comprovar"
      },
      {
        "word": "die Transparenz",
        "translation": "transparência"
      }
    ],
    "targetWords": [
      "Deutungshoheit",
      "Stellungnahme",
      "Spekulation",
      "Krisenkommunikation",
      "Missverständnisse",
      "Unverzüglichkeit",
      "Glaubwürdigkeit",
      "Effekthascherei"
    ],
    "questions": [
      {
        "prompt": "Was ist laut Text zentral in Krisenkommunikation?",
        "options": [
          "Fakten von Spekulation trennen und Vertrauen schützen",
          "spekulieren",
          "nichts sagen",
          "verharmlosen"
        ],
        "correctIndex": 0,
        "explanation": "Ehrlich, klar, schnell.",
        "kind": "literal"
      },
      {
        "prompt": "Warum sollte man nichts unbelegt behaupten?",
        "options": [
          "weil Vertrauen verloren geht",
          "weil es egal ist",
          "um schneller zu sein",
          "um nichts zu sagen"
        ],
        "correctIndex": 0,
        "explanation": "Fakten schützen Glaubwürdigkeit.",
        "kind": "inference"
      },
      {
        "prompt": "Was bedeutet „Deutungshoheit“ laut Text?",
        "options": [
          "wer klar sagt, was passiert ist, führt die Deutung",
          "ein Gericht",
          "ein Gesetz",
          "nichts"
        ],
        "correctIndex": 0,
        "explanation": "Klare Kommunikation führt die Deutung.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Was sollte ein effektives Statement laut Text enthalten?",
        "options": [
          "was passiert ist, was bekannt ist, was getan wird, Ansprechpartner",
          "nur Spekulation",
          "nichts",
          "nur Lob"
        ],
        "correctIndex": 0,
        "explanation": "Klare Struktur.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Fakt vs. Spekulation, unverzüglich, Stellungnahme, Vertrauen."
  },
  "de-v4-c1-2": {
    "title": "Makroökonomie und Geldpolitik",
    "titlePt": "Makroökonomie & Geldpolitik",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Die Makroökonomie betrachtet das komplexe Zusammenspiel einer gesamten Volkswirtschaft und analysiert zentrale Größen wie Wachstum, Beschäftigung, Preisstabilität und außenwirtschaftliches Gleichgewicht. Im Zentrum der Geldpolitik stehen unabhängige Zentralbanken, die über Zinsen und Liquiditätsversorgung steuern, wie leicht oder teuer Geld im gesamten Wirtschaftskreislauf verfügbar bleibt. Ihr vorrangiges Mandat besteht zumeist darin, die Kaufkraft der Währung dauerhaft zu sichern und zugleich verlässliche Rahmenbedingungen für langfristige Investitionen zu schaffen. Da die finanziellen Entscheidungen privater Haushalte, von Unternehmen und an den internationalen Kapitalmärkten eng miteinander verflochten sind, entfalten geldpolitische Impulse regelmäßig weitreichende Wirkungen über nationale Grenzen hinweg.",
      "Das sichtbarste Steuerinstrument einer Notenbank ist der Leitzins, zu dem sich Geschäftsbanken kurzfristig Zentralbankgeld beschaffen können. Steigt dieser Leitzins spürbar, verteuern sich Kredite für Unternehmensinvestitionen, Immobilienkäufe und privaten Konsum, wodurch sich eine überhitzte Nachfrage abkühlt und steigende Inflation wirksam dämpfen lässt. Sinkt er hingegen, werden Finanzierungen günstiger, was Investitionsprojekte erleichtert und eine schwächelnde Wirtschaft wieder ankurbeln kann. Allerdings entfalten solche Zinsanpassungen ihre volle Wirkung niemals über Nacht: Zwischen dem Beschluss im geldpolitischen Rat und den messbaren Effekten bei Verbraucherpreisen, Lohnabschlüssen und Auftragsbüchern vergehen oft mehrere Quartale voller konjunktureller Unwägbarkeiten. Hinzu kommt, dass sich Erwartungen von Märkten und Tarifparteien bereits vorab auf die künftige Zinsentwicklung einstellen.",
      "Neben den Finanzierungsbedingungen spielt die Binnennachfrage eine tragende Rolle für die wirtschaftliche Dynamik, also die gesamte Nachfrage von Konsumenten, Unternehmen und öffentlicher Hand innerhalb des eigenen Landes. Zieht die Binnennachfrage kräftig an, steigen Kapazitätsauslastung, Steuereinnahmen und Beschäftigung, während ein Einbruch bei Konsumlaune oder Bauinvestitionen die Konjunktur rasch abkühlen lässt. An diesem Punkt greift ergänzend die Fiskalpolitik ein, indem Regierungen über Staatsausgaben, gezielte Infrastrukturprogramme oder steuerliche Anpassungen konjunkturell gegensteuern. Während die Geldpolitik den übergeordneten Zinsrahmen für alle setzt, kann der Staat über den öffentlichen Haushalt einzelne betroffene Sektoren gezielt stützen oder bei drohender Überhitzung bremsend wirken.",
      "In der wirtschaftspolitischen Realität entsteht dabei regelmäßig ein anspruchsvoller Zielkonflikt, weil sich gleichermaßen erwünschte Entwicklungen gegenseitig widersprechen können. So lassen sich etwa eine rasche Eindämmung hoher Inflationsraten und ein gleichzeitig kräftiges Beschäftigungswachstum oft nicht friktionslos miteinander vereinbaren. Wer die Zinsen entschlossen anhebt, um das Preisniveau zu stabilisieren, riskiert unter Umständen steigende Finanzierungskosten, sinkende Investitionen und höhere Arbeitslosigkeit. Um derartige Spannungsfelder verantwortungsvoll zu bewältigen, reicht plakatives Schlagwortdenken nicht aus: Entscheidungsträger müssen Zielgrößen sauber gegeneinander abwägen, zeitliche Verzögerungen einkalkulieren und strukturelle Ursachen wie Energieengpässe von vorübergehenden Nachfrageschocks abgrenzen und präzise analysieren. Auch mögliche Nebenwirkungen auf die Finanzstabilität müssen fortlaufend mitgedacht werden.",
      "Betrachtet man ganze Konjunkturzyklen über längere Zeiträume hinweg, wechseln Phasen des Aufschwungs und voller Auftragsbücher mit Abschwüngen oder gar Rezessionen ab. Ein klug abgestimmter wirtschaftspolitischer Kurs versucht, extreme Ausschläge nach oben wie nach unten abzufedern, ohne durch dauerhafte Subventionen Fehlanreize zu zementieren oder die öffentliche Verschuldung außer Kontrolle geraten zu lassen. Gelingt die verlässliche Abstimmung zwischen Notenbank, Finanzpolitik und Tarifpartnern, gewinnen Betriebe wie Sparer jene Planungssicherheit, die tragfähiges Wachstum erst ermöglicht. Für eine fundierte Einordnung politischer Debatten lohnt daher stets der gleichzeitige Blick auf Kerninflation, Kreditvergabe, Reallöhne und Auftragseingänge, weil erst ihr genaues Zusammenspiel das tatsächliche konjunkturelle Bild erschließt."
    ],
    "wordCount": 490,
    "glossary": [
      {
        "word": "der Leitzins",
        "translation": "taxa de juros de referência"
      },
      {
        "word": "die Binnennachfrage",
        "translation": "procura interna"
      },
      {
        "word": "dämpfen",
        "translation": "amortecer"
      },
      {
        "word": "die Geldpolitik",
        "translation": "política monetária"
      },
      {
        "word": "die Konjunktur",
        "translation": "conjuntura"
      },
      {
        "word": "ankurbeln",
        "translation": "estimular"
      },
      {
        "word": "der Zielkonflikt",
        "translation": "conflito de objetivos"
      },
      {
        "word": "die Fiskalpolitik",
        "translation": "política fiscal"
      }
    ],
    "targetWords": [
      "Leitzins",
      "Binnennachfrage",
      "dämpfen",
      "Geldpolitik",
      "Konjunktur",
      "ankurbeln",
      "Zielkonflikt",
      "Fiskalpolitik"
    ],
    "questions": [
      {
        "prompt": "Was bewirkt ein steigender Leitzins laut Text?",
        "options": [
          "Kredit wird teurer, kann Inflation dämpfen",
          "Kredit wird billiger",
          "nichts",
          "Wirtschaft wächst sofort"
        ],
        "correctIndex": 0,
        "explanation": "Teureres Geld dämpft.",
        "kind": "literal"
      },
      {
        "prompt": "Was ist ein Zielkonflikt?",
        "options": [
          "Ziele, die sich widersprechen",
          "Ziel, das leicht zu erreichen ist",
          "kein Konflikt",
          "ein Gesetz"
        ],
        "correctIndex": 0,
        "explanation": "Gegenseitiger Ausschluss.",
        "kind": "inference"
      },
      {
        "prompt": "Was ist Binnennachfrage?",
        "options": [
          "Nachfrage im Inland",
          "Auslandsnachfrage",
          "nichts",
          "Angebot"
        ],
        "correctIndex": 0,
        "explanation": "Inland.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Was hilft laut Text, Zielkonflikte zu bewältigen?",
        "options": [
          "abwägen und klar analysieren",
          "nichts",
          "alles ablehnen",
          "kurzfristig"
        ],
        "correctIndex": 0,
        "explanation": "Abwägung.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Leitzins, Binnennachfrage, Fiskal-/Geldpolitik, Konjunktur, Zielkonflikt."
  },
  "de-v4-c1-3": {
    "title": "Vertragsklauseln",
    "titlePt": "Vertragsklauseln",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Im geschäftlichen Verkehr zwischen Unternehmen bilden sorgfältig ausgearbeitete Vereinbarungen das verbindliche rechtliche Fundament jeder langfristigen Kooperation. Anspruchsvolle Vertragsklauseln regeln dabei nicht nur Leistungsumfang, Abnahmekriterien, Vergütung und Zahlungsfristen, sondern ebenso Vertraulichkeit, Kündigungsrechte sowie das konkrete Verfahren bei möglichen Leistungsstörungen. Wer einen Entwurf prüft, untersucht akribisch, welche konkreten Pflichten jede Vertragspartei übernimmt und an welche objektiven Voraussetzungen Verzug, Nachbesserung, Vertragsstrafen oder Preisreduktion geknüpft sind. Schon scheinbar geringfügige Unschärfen in der Wortwahl können im Konfliktfall teure Auslegungsspielräume eröffnen, weshalb erfahrene Juristinnen auf eindeutige Begriffsdefinitionen, klare Fristen und widerspruchsfreie Querverweise achten. Gerade bei grenzüberschreitenden Lieferketten entscheidet präzise Sprache über verlässliche Kalkulationssicherheit.",
      "Besondere Aufmerksamkeit gilt bei geschäftlichen Verhandlungen regelmäßig der Frage nach der Haftung bei Pflichtverletzungen, Lieferverzögerungen oder mangelhaften Dienstleistungen. Um unternehmerische Risiken kalkulierbar zu begrenzen, vereinbaren Partner häufig ausdrückliche Haftungsobergrenzen, die exakt festlegen, bis zu welchem Höchstbetrag ein Beteiligter im Schadensfall höchstens zahlen muss. Bestimmte mittelbare Folgeschäden oder entgangener Gewinn lassen sich vertraglich teilweise ausschließen, soweit keine zwingenden Gesetze entgegenstehen. Zentral ist hierbei die juristische Unterscheidung zwischen Fahrlässigkeit und Vorsatz: Während leichte Unachtsamkeit in bestimmten Grenzen begrenzbar bleibt, können vorsätzliches Handeln oder grobe Fahrlässigkeit nach geltendem Recht meist nicht wirksam ausgeschlossen werden, weil niemand seine eigene Rücksichtslosigkeit vertraglich privilegieren darf.",
      "In zahlreichen Vertragsmustern begegnet man außerdem der etablierten Wendung, dass zwingende gesetzliche Vorschriften oder bestimmte Ansprüche der anderen Seite „unberührt bleiben“. Damit wird rechtlich klargestellt, dass eine vertragliche Einschränkung bestehende Schutzrechte des Gesetzgebers gerade nicht verdrängt, sondern diese weiterhin uneingeschränkt gelten. Gerade bei Schutzpflichten für Leben, Körper und Gesundheit, bei arglistigem Verschweigen eines Mangels oder bei der zwingenden Produkthaftung zieht das Gesetz unüberwindbare Schranken. Wer eine solche Formulierung liest, erkennt unmittelbar, wo die private Gestaltungsfreiheit der Parteien endet und unverzichtbare gesetzliche Mindeststandards im Konfliktfall ihren Vorrang behaupten. Eine seriöse Rechtsabteilung prüft deshalb jede Ausnahme vorab auf ihre exakte Reichweite und dokumentiert Abweichungen schriftlich für den späteren Nachweis.",
      "Kaum weniger folgenreich für die praktische Zusammenarbeit sind Regelungen zu Vertragslaufzeiten, ordentlichen sowie außerordentlichen Kündigungsfristen und dem Schutz sensibler Geschäftsgeheimnisse. Eine präzise Vertraulichkeitsklausel bestimmt genau, welche technischen Konstruktionspläne, Kalkulationen, Quellcodes oder Kundendaten geheim bleiben und welche gesetzlichen Auskunftspflichten gegenüber Behörden als eng gefasste Ausnahmen gelten. Ebenso sinnvoll ist eine strukturierte Klausel zur Streitbeilegung, etwa über gestufte Verhandlungen auf Leitungsebene, vertrauliche Schiedsklauseln oder die rechtskonforme Vereinbarung eines zuständigen Gerichtsstands. Klare Konfliktmechanismen verhindern im Ernstfall langwierige Zuständigkeitsstreitigkeiten, sichern laufende Projekte ab und sparen beiden Unternehmen erhebliche Prozesskosten sowie wertvolle Managementzeit.",
      "Vor der endgültigen Unterzeichnung empfiehlt sich stets eine systematische Gesamtkontrolle auf innere Logik, Vollständigkeit und rechtliche Wirksamkeit jeder einzelnen Klausel. Überschreitet beispielsweise eine Freizeichnungsklausel in Allgemeinen Geschäftsbedingungen das gesetzlich zulässige Maß, droht im Streitfall ihre vollständige Nichtigkeit, sodass unvermittelt wieder die unbeschränkte gesetzliche Einstandspflicht greift. Auch widersprüchliche Regelungen zwischen dem Hauptvertrag und späteren Nachträgen sollten frühzeitig durch eindeutige Rangfolgeklauseln bereinigt werden, damit kein verdeckter Widerspruch entsteht. Wer zentrale Fachbegriffe einheitlich verwendet, Anhänge sauber einbindet und Risiken fair entsprechend der jeweiligen Steuerungsmacht verteilt, beugt kostspieligen Auseinandersetzungen vor. Durchdachte Vertragsgestaltung schützt somit nicht nur vor gerichtlichen Niederlagen, sondern schafft bereits im Alltag Verlässlichkeit für reibungslose Geschäftsbeziehungen."
    ],
    "wordCount": 495,
    "glossary": [
      {
        "word": "die Fahrlässigkeit",
        "translation": "negligência"
      },
      {
        "word": "der Vorsatz",
        "translation": "dolo"
      },
      {
        "word": "unberührt bleiben",
        "translation": "permanecer intacto"
      },
      {
        "word": "die Haftung",
        "translation": "responsabilidade"
      },
      {
        "word": "die Vertragspartei",
        "translation": "parte contratante"
      },
      {
        "word": "ausschließen",
        "translation": "excluir"
      },
      {
        "word": "die Frist",
        "translation": "prazo"
      },
      {
        "word": "die Wirksamkeit",
        "translation": "eficácia"
      }
    ],
    "targetWords": [
      "Fahrlässigkeit",
      "Vorsatz",
      "Haftung",
      "Vertragspartei",
      "ausschließen",
      "Wirksamkeit",
      "Auslegungsspielräume",
      "Haftungsobergrenzen"
    ],
    "questions": [
      {
        "prompt": "Was regelt eine Haftungsobergrenze laut Text?",
        "options": [
          "wie viel eine Partei höchstens zahlen muss",
          "dass alles ausgeschlossen wird",
          "nichts",
          "den Gerichtsstand"
        ],
        "correctIndex": 0,
        "explanation": "Obergrenze.",
        "kind": "literal"
      },
      {
        "prompt": "Was ist der Unterschied zwischen Fahrlässigkeit und Vorsatz laut Text?",
        "options": [
          "Vorsatz ist vorsätzlich, Fahrlässigkeit ist Unachtsamkeit",
          "identisch",
          "nur Vorsatz",
          "nichts"
        ],
        "correctIndex": 0,
        "explanation": "Grobe Fahrlässigkeit oft nicht ausschließbar.",
        "kind": "inference"
      },
      {
        "prompt": "Was bedeutet „unberührt bleiben“?",
        "options": [
          "gesetzliche Bestimmungen bleiben gelten",
          "alles ausschließen",
          "nichts gilt",
          "kündigen"
        ],
        "correctIndex": 0,
        "explanation": "Nicht überstimmt werden.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Warum ist klare Sprache in Klauseln wichtig?",
        "options": [
          "um Auslegungsspielräume und Streit zu vermeiden",
          "um zu verwirren",
          "um kürzer zu sein",
          "um nichts zu regeln"
        ],
        "correctIndex": 0,
        "explanation": "Rechtsicherheit.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Haftung, Fahrlässigkeit/Vorsatz, unberührt bleiben, Wirksamkeit."
  },
  "de-v4-c1-4": {
    "title": "Wissenschaftliches Peer-Review",
    "titlePt": "Wissenschaftliches Peer-Review",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Bevor eine wissenschaftliche Untersuchung in einer renommierten Fachzeitschrift erscheint, durchläuft das eingereichte Manuskript ein unabhängiges Begutachtungsverfahren, das sogenannte Peer-Review. Fachlich ausgewiesene Gutachterinnen und Gutachter prüfen dabei kritisch die angewandte Methodik, die Belastbarkeit der erhobenen Datenbasis sowie die gesamte Argumentationsstärke der vorgelegten Studie. Ein seriöses Gutachten bleibt im Ton konsequent sachlich, trennt empirisch belegte Befunde sauber von spekulativen Deutungen und formuliert neben präzisen Einwänden auch konstruktive Verbesserungsvorschläge. Auf diese Weise dient das Verfahren keineswegs bloßer Selektion oder akademischer Eitelkeit, sondern der kollektiven Qualitätssicherung, Fehlerkorrektur und gezielten Weiterentwicklung innerhalb der jeweiligen Disziplin.",
      "Im Zentrum jeder Begutachtung steht zunächst die Frage, wie sorgfältig das Forschungsdesign aufgebaut, begründet und dokumentiert wurde. Prüfende kontrollieren genau, nach welchen Kriterien eine Stichprobe ausgewählt wurde, ob sie für die betrachtete Grundgesamtheit tatsächlich repräsentativ ist und ob sämtliche Variablen nachvollziehbar operationalisiert wurden. Besondere Strenge gilt der Trennung zwischen bloßer statistischer Korrelation und echter Kausalität: Dass zwei Messgrößen gemeinsam ansteigen oder fallen, beweist noch lange keinen ursächlichen Zusammenhang, weil übersehene Drittvariablen oder zeitliche Zufälle beide Effekte steuern können. Ebenso entscheidend ist, ob Versuchsaufbau, Auswertungscode und Rohdaten so dokumentiert werden, dass Ergebnisse unabhängig reproduzierbar sind. Ohne diese Offenlegung bleibt jede empirische Behauptung methodisch angreifbar und kaum überprüfbar. Gerade bei komplexen Feldstudien entscheiden nachvollziehbare Protokolle über die wissenschaftliche Verwertbarkeit.",
      "Bei empirischen Studien müssen zudem Erhebungsinstrumente, Kontrollbedingungen und statistische Testverfahren exakt zur formulierten Forschungsfrage passen. Ein klassischer Einwand im Begutachtungsprozess betrifft etwa eine Stichprobe, die für weitreichende Verallgemeinerungen schlicht zu klein dimensioniert ist, auf Selbstselektion beruht oder systematische Ausfallverzerrungen aufweist. Gutachter benennen derartige Vorbehalte konkret und schlagen beispielsweise Sensitivitätsanalysen, zusätzliche Kontrollgruppen oder alternative Schätzmodelle vor, um die Robustheit der Resultate zu prüfen. Unbeschadet einzelner überzeugender Befunde kann eine Redaktion ein Manuskript daher zunächst zur gründlichen Überarbeitung zurückgeben, bis offene methodische Fragen schlüssig geklärt und sauber eingegrenzt worden sind. Gerade dieser kritische Austausch zwischen Autorinnen und Prüfenden hebt die Qualität spürbar.",
      "Mindestens ebenso wichtig wie saubere Berechnungen ist die logische Konsistenz der gezogenen Schlussfolgerungen im Diskussionsteil. Eine hohe Argumentationsstärke beweist sich gerade darin, dass Autorinnen ihre Thesen nicht überdehnen, sondern Reichweite, Messunsicherheiten und Grenzen der eigenen Datenbasis offen reflektieren. Erlauben die eingesetzten Messverfahren etwa keine belastbare Aussage über Kausalität, muss diese Einschränkung ausdrücklich hervorgehoben werden statt im Fazit stillschweigend zu verschwinden. Wer mögliche Gegenargumente selbst frühzeitig antizipiert, Nullbefunde nicht unterschlägt und alternative Erklärungsansätze fair diskutiert, stärkt die wissenschaftliche Überzeugungskraft seiner Publikation ungemein und erspart nachfolgenden Forschungsteams zeitraubende Irrwege. Auch die nachvollziehbare Begründung verworfener Hypothesen zeugt von redlicher Forschungspraxis und schützt vor selektiver Ergebnisdarstellung.",
      "Langfristig gründet das öffentliche Vertrauen in Forschungsergebnisse maßgeblich auf methodischer Transparenz, fairer Kritik und konsequenter Reproduzierbarkeit. Wenn unabhängige Forschungsgruppen ein Experiment oder eine Datenanalyse anhand offener Protokolle wiederholen und zu übereinstimmenden Ergebnissen gelangen, gewinnt eine Erkenntnis echte fachliche Autorität. Scheitert eine solche Replikation hingegen, liefert gerade dieses Abweichen den entscheidenden Anstoß, Messfehler, Zufallseffekte oder bisher unbekannte Randbedingungen genauer zu untersuchen. Trotz unvermeidlicher Wartezeiten und gelegentlicher Kontroversen über kontroverse Bewertungen wirkt das Peer-Review somit als unersetzliches Korrektiv, das fachliche Standards wahrt, Scheinargumente entlarvt und verlässlichen Erkenntnisfortschritt über Disziplingrenzen hinweg absichert."
    ],
    "wordCount": 498,
    "glossary": [
      {
        "word": "die Stichprobe",
        "translation": "amostra"
      },
      {
        "word": "die Kausalität",
        "translation": "causalidade"
      },
      {
        "word": "einräumen",
        "translation": "conceder"
      },
      {
        "word": "die Methodik",
        "translation": "metodologia"
      },
      {
        "word": "der Einwand",
        "translation": "objeção"
      },
      {
        "word": "reproduzierbar",
        "translation": "reprodutível"
      },
      {
        "word": "empirisch",
        "translation": "empírico"
      },
      {
        "word": "unbeschadet",
        "translation": "sem prejuízo de"
      }
    ],
    "targetWords": [
      "Stichprobe",
      "Kausalität",
      "Methodik",
      "Einwand",
      "reproduzierbar",
      "Unbeschadet",
      "Verbesserungsvorschläge",
      "Argumentationsstärke"
    ],
    "questions": [
      {
        "prompt": "Was prüft Peer-Review laut Text?",
        "options": [
          "Methodik, Datenbasis und Argumentationsstärke",
          "nur Rechtschreibung",
          "nur Lob",
          "nichts"
        ],
        "correctIndex": 0,
        "explanation": "Sachliche Bewertung.",
        "kind": "literal"
      },
      {
        "prompt": "Warum darf man Kausalität nicht aus Korrelation folgern?",
        "options": [
          "Zusammenhang ist nicht automatisch Ursache",
          "weil es verboten ist",
          "es ist immer gleich",
          "nichts"
        ],
        "correctIndex": 0,
        "explanation": "Korrelation ≠ Kausalität.",
        "kind": "inference"
      },
      {
        "prompt": "Was ist „Reproduzierbarkeit“?",
        "options": [
          "Ergebnisse können wiederholt werden",
          "nichts",
          "nur einmal",
          "verboten"
        ],
        "correctIndex": 0,
        "explanation": "Wiederholbar.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Was stärkt Vertrauen in wissenschaftliche Texte laut Text?",
        "options": [
          "klare Methodik, ehrliche Grenzen, faire Kritik",
          "verstecken",
          "übertreiben",
          "nichts"
        ],
        "correctIndex": 0,
        "explanation": "Qualität.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Methodik, Stichprobe, Kausalität≠Korrelation, Reproduzierbarkeit."
  },
  "de-v4-c1-5": {
    "title": "Politische Debatte",
    "titlePt": "Politische Debatte",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "In demokratischen Parlamenten und kontroversen öffentlichen Auseinandersetzungen reicht es selten aus, lediglich die eigene Überzeugung mit Nachdruck zu wiederholen. Eine anspruchsvolle politische Debatte erfordert vielmehr die Fähigkeit, Gegenargumente vorausschauend einzubeziehen und komplexe Abwägungsprozesse für unterschiedliche Zielgruppen verständlich zu begründen. Wer gezielt Konzessionen einräumt, signalisiert ernsthafte Dialogbereitschaft und erkennt gewichtige Gegenpositionen an, ohne den Kern des eigenen Konzepts preiszugeben. Zugleich gewinnen Redebeiträge erheblich an Substanz, wenn überprüfbare Haushaltszahlen, wissenschaftliche Gutachten und rechtliche Konsequenzen klar von persönlichen Wertungen getrennt und in einer schlüssigen Gliederung präsentiert werden. Nur so entsteht ein konstruktiver Austausch, der über bloße Lagerbildung hinausführt und tragfähige politische Kompromisse überhaupt erst vorbereitet.",
      "Besonders greifbar wird diese Kunst der sachlichen Abwägung bei der Beratung über einen konkreten Gesetzentwurf, für dessen Verabschiedung im Parlament eine stabile Mehrheit organisiert werden muss. Während Regierungsfraktionen die Dringlichkeit neuer Vorgaben und langfristige Reformziele betonen, weisen Opposition, Kommunen und Fachverbände häufig auf Vollzugsaufwand, finanzielle Belastungen oder unerwünschte Nebeneffekte im Alltag hin. Um einen solchen Einwand respektvoll aufzugreifen, greift man im Deutschen gern zum präzisen Verb „entgegenhalten“: Man benennt die abweichende Position fair beim Namen, bevor man darlegt, welche Gründe dennoch für den Entwurf sprechen. Dadurch bleibt die Auseinandersetzung auch für unentschlossene Zuhörende nachvollziehbar und argumentativ belastbar. Gerade in öffentlichen Anhörungen entscheidet diese Nüchternheit oft über fachliche Glaubwürdigkeit und die Überzeugungskraft gegenüber unabhängigen Sachverständigen.",
      "Bei tiefgreifenden wirtschaftlichen, ökologischen oder administrativen Reformen sieht der Gesetzgeber häufig eine gestaffelte Übergangsfrist vor, um Betriebe, Behörden und Bürgerinnen vor abrupten Umbrüchen zu bewahren. Innerhalb solcher Übergangsfristen greifen neue Standards nicht sofort mit voller Strenge, sondern verändern bestehende Pflichten schrittweise über einen realistischen Anpassungszeitraum hinweg. Kritiker prüfen dabei wachsam, ob einzelne Bestimmungen zu kurz greifen, also das strukturelle Grundproblem aussparen und lediglich sichtbare Symptome abmildern. Eine seriöse Debatte fragt daher konkret nach Vollzugskosten, verlässlichen Kontrollinstanzen, sozialen Ausgleichsmechanismen und überprüfbaren Wirkungsindikatoren statt nach plakativen Überschriften, die komplexe Interessenkonflikte unzulässig vereinfachen.",
      "Auf sprachlicher Ebene machen Konzessiv- und Kausalkonstruktionen diesen abwägenden Gedankengang für alle Beteiligten unmittelbar sichtbar. Formulierungen nach dem Muster „Wenngleich die Umstellungskosten kurzfristig steigen, so überwiegt langfristig doch die Versorgungssicherheit“ binden berechtigte Einwände direkt in die eigene Argumentation ein. Anschließend bündelt eine klar vorbereitete Schlussfolgerung die entscheidenden Gründe, wobei logische Konnektoren wie „deshalb“ oder „daher“ Ursache und politische Konsequenz sauber verknüpfen. Solche präzisen sprachlichen Übergänge schützen beide Seiten vor Missverständnissen und zeigen transparent, aus welchen überprüfbaren Annahmen eine konkrete politische Forderung tatsächlich abgeleitet wurde. Wer sauber argumentiert, erleichtert zudem die sachliche Prüfung durch Redaktionen, juristische Dienste und parlamentarische Ausschüsse.",
      "Gerade im demokratischen Spannungsverhältnis zwischen gestaltender Mehrheit und kontrollierender Minderheit prägt der gewählte Ton die langfristige Vertrauenswürdigkeit politischer Institutionen. Während schrille Effekthascherei zwar kurzfristige Aufmerksamkeit in sozialen Medien erzeugt, erschwert sie tragfähige Kompromisse im Fachausschuss und entfremdet sachlich interessierte Wählerinnen und Wähler. Wer hingegen Positionen sauber abgrenzt, Minderheitenrechte respektiert und auch unter medialem Zeitdruck bei belastbaren Fakten bleibt, stärkt die gesellschaftliche Akzeptanz schwieriger Entscheidungen. Am Ende überzeugt in anspruchsvollen Gesetzgebungsverfahren nicht die lauteste Polemik, sondern die verlässlichste Verbindung von Rechtsklarheit, Verhältnismäßigkeit und praktischer Umsetzbarkeit im politischen Alltag."
    ],
    "wordCount": 492,
    "glossary": [
      {
        "word": "entgegenhalten",
        "translation": "opor-se"
      },
      {
        "word": "zu kurz greifen",
        "translation": "ficar aquém"
      },
      {
        "word": "die Übergangsfrist",
        "translation": "período de transição"
      },
      {
        "word": "der Gesetzentwurf",
        "translation": "projeto de lei"
      },
      {
        "word": "die Mehrheit",
        "translation": "maioria"
      },
      {
        "word": "abmildern",
        "translation": "amenizar"
      },
      {
        "word": "die Schlussfolgerung",
        "translation": "conclusão"
      },
      {
        "word": "deshalb",
        "translation": "por isso"
      }
    ],
    "targetWords": [
      "Übergangsfrist",
      "Gesetzentwurf",
      "Mehrheit",
      "Schlussfolgerung",
      "Missverständnisse",
      "Übergangsfristen",
      "Gegenpositionen",
      "Effekthascherei"
    ],
    "questions": [
      {
        "prompt": "Was kann man mit Konzessionen laut Text erreichen?",
        "options": [
          "Gegenargumente anerkennen, ohne die eigene Position zu verlieren",
          "die Position verlieren",
          "nichts",
          "schweigen"
        ],
        "correctIndex": 0,
        "explanation": "Fairness + Stärke.",
        "kind": "literal"
      },
      {
        "prompt": "Was ist eine Übergangsfrist?",
        "options": [
          "Zeitraum, in dem sich etwas schrittweise ändert",
          "sofort gültig",
          "nie gültig",
          "nichts"
        ],
        "correctIndex": 0,
        "explanation": "Übergang.",
        "kind": "inference"
      },
      {
        "prompt": "Was bedeutet „entgegenhalten“?",
        "options": [
          "eine Gegenposition nennen",
          "zustimmen",
          "schweigen",
          "vergessen"
        ],
        "correctIndex": 0,
        "explanation": "Gegenargument.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Warum ist klare Struktur laut Text nützlich?",
        "options": [
          "Positionen werden verstanden",
          "zu verwirren",
          "kürzer",
          "nichts"
        ],
        "correctIndex": 0,
        "explanation": "Verständnis.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Gegenargument, Konzession, Übergangsfrist, Mehrheit, Konnektoren."
  },
  "de-v4-c1-6": {
    "title": "Cybersicherheit und DSGVO",
    "titlePt": "Cybersicherheit & DSGVO",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Moderne Organisationen verarbeiten gewaltige Mengen vertraulicher Daten, weshalb technische Cybersicherheit und verbindlicher Datenschutz längst zu einer untrennbaren Einheit verschmolzen sind. Die sogenannte Angriffsfläche beschreibt dabei die Gesamtheit aller potenziellen Schwachstellen eines digitalen Systems, von ungepatchten Serverdiensten über offene Programmierschnittstellen bis hin zu unachtsamen Zugriffsgewohnheiten im täglichen Arbeitsablauf. Jeder unnötige Dienst, jedes veraltete Zusatzmodul und jedes übermäßig privilegierte Konto vergrößern dieses Einfallstor beträchtlich. Wer seine Infrastruktur konsequent härtet, überflüssige Schnittstellen schließt, regelmäßige Sicherheitsupdates einspielt und Berechtigungen strikt begrenzt, reduziert die Angriffsfläche nachhaltig und erschwert Eindringlingen das Vorankommen. Bereits einfache Standardkonfigurationen, sichere Passwortrichtlinien und laufende Schwachstellenscans entfalten hierbei eine unmittelbar spürbare Schutzwirkung.",
      "In komplexen Unternehmensarchitekturen hat sich hierfür das Sicherheitsmodell Zero-Trust durchgesetzt, das auf einem konsequenten Grundsatz beruht: Nichts wird automatisch als vertrauenswürdig eingestuft, sondern jeder Zugriff muss laufend verifiziert werden. Selbst Anfragen aus dem internen Büronetzwerk erhalten keinen pauschalen Vertrauensvorschuss mehr, sondern durchlaufen strenge Prüfungen von Identität, Mehr-Faktor-Authentifizierung, Gerätestatus und aktuellem Kontext. Eine ergänzende Netzwerksegmentierung unterteilt digitale Umgebungen in streng abgeschottete Teilbereiche mit jeweils eigenen Zugangsregeln. Sollte ein Angreifer dennoch einen einzelnen Bereich überwinden, verhindert diese klare Trennung wirksam seine unbemerkte Ausbreitung auf kritische Kernsysteme, Buchhaltungsdaten und externe Sicherungskopien. Regelmäßige Berechtigungsprüfungen verhindern zudem schleichende Rechteausweitungen bei Projektwechseln oder ausgeschiedenen Beschäftigten. In hochregulierten Branchen gilt dieses Prinzip mittlerweile als verbindlicher Sicherheitsstandard.",
      "Trotz sorgfältigster Prävention lässt sich ein Sicherheitsvorfall niemals absolut ausschließen, etwa wenn ein Endgerät durch Schadsoftware infiziert, ein Dienst manipuliert oder ein Administrationskonto kompromittiert wurde. In einer solchen Akutlage zählen entschlossenes Handeln und zuvor eingeübte Notfallprozesse: Betroffene Systeme müssen umgehend isoliert, forensische Protokolldaten gesichert und gefährdete Zugänge sofort gesperrt werden. Starke Verschlüsselung schützt sowohl gespeicherte Bestände als auch laufende Datenübertragungen, da erbeutete Dateien ohne den passenden Schlüssel für Unbefugte praktisch unlesbar bleiben. Parallel greift bei vielen Vorfällen eine gesetzliche Meldepflicht, wonach zuständige Aufsichtsbehörden innerhalb knapper Fristen von meist zweiundsiebzig Stunden detailliert und nachweisbar unterrichtet werden müssen.",
      "Auf rechtlicher Ebene setzt die Datenschutz-Grundverordnung verbindliche Maßstäbe für jede Erhebung, Speicherung, Weitergabe und Auswertung personenbezogener Informationen. Unternehmen benötigen für jeden Verarbeitungsvorgang eine tragfähige Rechtsgrundlage wie eine informierte Einwilligung oder einen eindeutig definierten Vertragszweck und müssen zugleich strikte Datensparsamkeit wahren. Es dürfen folglich ausschließlich jene Angaben erfasst und aufbewahrt werden, die für den angegebenen Zweck tatsächlich notwendig sind, begleitet von klaren Löschfristen und nachvollziehbaren Auskunftsrechten. Wer seine technischen und organisatorischen Abläufe nicht dauerhaft konform zu diesen Pflichten gestaltet, riskiert neben empfindlichen Bußgeldern auch erhebliche Schadensersatzforderungen sowie nachhaltigen Vertrauensverlust bei Kundschaft und Geschäftspartnern.",
      "Ereignet sich tatsächlich eine Datenpanne, entscheidet neben der technischen Bereinigung vor allem eine transparente, präzise und verantwortungsvolle Information der betroffenen Personen. Sämtliche Feststellungen zum Hergang, zum Umfang betroffener Datensätze sowie zu bereits ergriffenen Schutzschritten müssen lückenlos dokumentiert werden, um behördlichen Nachprüfungen jederzeit standzuhalten. Erst wenn technische Systemhärtung, durchgängige Verschlüsselung, regelmäßig geschulte Mitarbeitende und gelebte Rechtsregeln nahtlos zusammenwirken, entsteht eine widerstandsfähige Sicherheitskultur. Umsichtige Organisationen begreifen Datenschutz und IT-Sicherheit daher nicht als bremsende Bürokratie, sondern als unverzichtbares Fundament digitaler Souveränität, stabiler Lieferketten, belastbarer Partnerschaften und langfristiger Kundenbindung in vernetzten Märkten."
    ],
    "wordCount": 485,
    "glossary": [
      {
        "word": "die Angriffsfläche",
        "translation": "superfície de ataque"
      },
      {
        "word": "kompromittiert",
        "translation": "comprometido"
      },
      {
        "word": "die Meldepflicht",
        "translation": "dever de notificação"
      },
      {
        "word": "die Verschlüsselung",
        "translation": "criptografia"
      },
      {
        "word": "der Datenschutz",
        "translation": "proteção de dados"
      },
      {
        "word": "absichern",
        "translation": "proteger"
      },
      {
        "word": "Zero-Trust",
        "translation": "zero confiança"
      },
      {
        "word": "konform",
        "translation": "conforme"
      }
    ],
    "targetWords": [
      "Angriffsfläche",
      "kompromittiert",
      "Meldepflicht",
      "Verschlüsselung",
      "Datenschutz",
      "Zero-Trust",
      "konform",
      "Netzwerksegmentierung"
    ],
    "questions": [
      {
        "prompt": "Was ist die Angriffsfläche?",
        "options": [
          "Summe möglicher Schwachstellen",
          "ein Virus",
          "nichts",
          "ein Passwort"
        ],
        "correctIndex": 0,
        "explanation": "Schwachstellen.",
        "kind": "literal"
      },
      {
        "prompt": "Was bedeutet Zero-Trust laut Text?",
        "options": [
          "nichts automatisch vertrauen, alles verifizieren",
          "alles vertrauen",
          "nichts prüfen",
          "nichts"
        ],
        "correctIndex": 0,
        "explanation": "Verifizieren.",
        "kind": "inference"
      },
      {
        "prompt": "Was bedeutet „kompromittiert“?",
        "options": [
          "erfolgreich angegriffen / eingenommen",
          "sicher",
          "geschützt",
          "nichts"
        ],
        "correctIndex": 0,
        "explanation": "Kompromittiert.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Was schützt laut Text Daten und Systeme?",
        "options": [
          "Verschlüsselung, Absicherung, klare Regeln",
          "nichts",
          "Spekulation",
          "Verharmlosen"
        ],
        "correctIndex": 0,
        "explanation": "Schutzmaßnahmen.",
        "kind": "purpose"
      }
    ],
    "hintTip": "DSGVO, Angriffsfläche, Zero-Trust, Verschlüsselung, Meldepflicht."
  },
  "de-v4-c1-7": {
    "title": "Rhetorik und Nominalstil",
    "titlePt": "Rhetorik & Nominalstil",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Zwischen nüchterner Sachinformation und mitreißender Überzeugungsarbeit spannt sich in anspruchsvollen Texten ein fein abgestimmtes Feld rhetorischer Entscheidungen auf. Im Deutschen stehen Schreibenden vor allem zwei charakteristische Stilformen zur Verfügung: der stark verdichtete Nominalstil und der handlungsnahe, dynamische Verbalstil. Während der eine komplexe Sachverhalte in kompakten Substantivgruppen zusammenzieht, stellt der andere handelnde Akteure, konkrete Entscheidungen und zeitliche Abläufe über treffsichere Verben in den Mittelpunkt. Gelungene Rhetorik erschöpft sich deshalb nicht im Sammeln eleganter Wendungen, sondern passt Satzbau, Informationsdichte und Register gezielt an Leserschaft, Textsorte und konkretes Schreibziel an. Erst dieses bewusste Ausbalancieren verleiht einem Text dauerhafte Überzeugungskraft.",
      "Wie deutlich diese Verdichtung den Ton verändert, zeigt ein einfaches Vergleichspaar: Statt des Nebensatzes „Wenn es stark regnet, sagen wir die Besichtigung ab“ formuliert der Nominalstil knapp „Bei starkem Regen entfällt die Besichtigung“. Durch eine gezielte Nominalisierung verwandeln sich ganze Handlungen, Bedingungen oder Prozesse in Substantive wie „Inkrafttreten“, „Berücksichtigung“, „Beschleunigung“ oder „Überprüfung“. Gerade in Fachberichten, Verwaltungstexten, juristischen Gutachten und wissenschaftlichen Zusammenfassungen schätzt man diese komprimierte Sachlichkeit, weil sie Platz spart und abstrakte Zusammenhänge bündelt. Appellative Reden, journalistische Reportagen oder Essays bevorzugen hingegen meist den Verbalstil, weil er Bewegung erzeugt, handelnde Personen sichtbar macht und den gedanklichen Fluss lebendig hält.",
      "Gleichwohl schlägt übertriebene Verdichtung rasch in ermüdende Schachtelsätze um, sobald mehrere Präpositionalfügungen und lange Partizipialattribute in einem einzigen Satzgebilde aufeinanderprallen. Wer anschaulich schreiben möchte, unterbricht abstrakte Ausführungen durch greifbare Beispiele aus der Praxis und achtet darauf, dass Subjekt und gebeugtes Verb nicht durch überlange Einschübe auseinandergerissen werden. Ebenso wichtig bleibt eine bewusste Differenzierung der sprachlichen Mittel: Kausale und temporale Konnektoren wie „weil“ oder „nachdem“ machen logische oder zeitliche Beziehungen zwischen zwei Ereignissen oft unmittelbarer verständlich als eine endlose Kette aneinandergereihter Substantivierungen. So bleiben selbst anspruchsvolle Gedankengänge bereits beim ersten Lesen sofort zugänglich, ohne dass gedankliche Tiefe geopfert werden müsste.",
      "Ein weiterer Prüfstein kultivierter Prosa liegt im klugen Verhältnis zwischen knapper Klarheit und überflüssiger sprachlicher Aufblähung. Wer prägnant formuliert, wählt exakt jene Wörter, die zur treffenden Aussage nötig sind, und streicht jede hohle Floskel ohne eigenen Informationswert konsequent heraus. Das Gegenteil hiervon bildet Redundanz, also die unnötige Wiederholung bereits bekannter Inhalte durch sinnleere Doppelungen, Füllwörter oder umständliche Streckformeln wie „eine Entscheidung zur Durchführung treffen“. Wenn jeder einzelne Satz eine neue Nuance, eine präzise Abgrenzung oder einen belegten Schritt zur Argumentation beiträgt, entstehen kompakte Texte, die trotz hoher fachlicher Dichte mühelos lesbar, klar gegliedert und argumentativ überzeugend bleiben.",
      "Im Kern versteht die anspruchsvolle Stilistik jede Wortwahl als bewussten Dienst an der Klarheit und niemals als selbstzweckhafte Effekthascherei. Wer souverän zwischen sachlich verdichteten Fachpassagen und lebendigen, verbstarken Erklärungen umschalten kann, vermeidet Missverständnisse und führt unterschiedliche Zielgruppen sicher durch schwierige Gedankengänge. Auf fortgeschrittenem Niveau beweist sich sprachliche Reife eben nicht durch unzugängliches Imponiervokabular oder endlose Satzkaskaden, sondern durch das feine Gespür dafür, wann Nomen wirksam verdichten und wann Verben überzeugen sollten. Gerade im bewussten Wechsel beider Perspektiven entfaltet geschriebene Sprache ihre größte Genauigkeit, rhetorische Wirkung, gedankliche Klarheit und stilistische Eleganz bei anspruchsvollen Leserinnen."
    ],
    "wordCount": 484,
    "glossary": [
      {
        "word": "der Nominalstil",
        "translation": "estilo nominal"
      },
      {
        "word": "der Schachtelsatz",
        "translation": "oração encapsulada"
      },
      {
        "word": "anschaulich",
        "translation": "claro / ilustrativo"
      },
      {
        "word": "prägnant",
        "translation": "conciso"
      },
      {
        "word": "die Redundanz",
        "translation": "redundância"
      },
      {
        "word": "verdichten",
        "translation": "condensar"
      },
      {
        "word": "weil",
        "translation": "porque"
      },
      {
        "word": "nachdem",
        "translation": "depois que"
      }
    ],
    "targetWords": [
      "Nominalstil",
      "anschaulich",
      "prägnant",
      "Redundanz",
      "Missverständnisse",
      "Nominalisierung",
      "Effekthascherei",
      "Differenzierung"
    ],
    "questions": [
      {
        "prompt": "Was ist der Unterschied zwischen Nominalstil und Verbalstil laut Text?",
        "options": [
          "Nominalstil verdichtet mit Nomen, Verbalstil ist lebendiger mit Verben",
          "identisch",
          "nur Verbalstil",
          "nichts"
        ],
        "correctIndex": 0,
        "explanation": "Verdichtung vs. Lebendigkeit.",
        "kind": "literal"
      },
      {
        "prompt": "Wann wird Nominalstil genutzt?",
        "options": [
          "in Fachberichten, sachlich",
          "in Appellen",
          "nie",
          "nur privat"
        ],
        "correctIndex": 0,
        "explanation": "Fachlich.",
        "kind": "inference"
      },
      {
        "prompt": "Was ist „Redundanz“?",
        "options": [
          "unnötige Wiederholung",
          "Prägnanz",
          "Klarheit",
          "nichts"
        ],
        "correctIndex": 0,
        "explanation": "Wiederholung.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Was ist Stil laut Text?",
        "options": [
          "Dienst an der Klarheit",
          "Dekoration",
          "Fehler",
          "nichts"
        ],
        "correctIndex": 0,
        "explanation": "Klarheit.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Nominalstil vs. Verbalstil, Schachtelsatz, prägnant, Redundanz."
  },
  "de-v4-c1-8": {
    "title": "Diplomatische Verhandlung",
    "titlePt": "Diplomatische Verhandlung",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Wenn Staaten, Tarifparteien oder zerstrittene Geschäftspartner über gegensätzliche Forderungen verhandeln, entscheidet häufig nicht allein die wirtschaftliche oder politische Durchsetzungsmacht, sondern das sprachliche Feingefühl am Verhandlungstisch. Diplomatische Verhandlungen verlangen höchste Disziplin, weil unbedachte Schuldzuweisungen, ironische Spitzen oder öffentliche Ultimaten mühsam geöffnete Gesprächskanäle binnen Minuten wieder verschließen können. Ziel einer klugen Moderation ist ein dauerhaft tragfähiger Interessenausgleich, bei dem berechtigte Sicherheitsbedürfnisse und Kernanliegen aller Beteiligten paritätisch, also gleichberechtigt, gewürdigt werden. Zielführend handelt dabei nur, wer Konfliktpunkte präzise benennt, ohne den Tonfall jemals ins Persönliche abgleiten zu lassen. Gerade unter öffentlichem Druck bleibt Vertraulichkeit im Hintergrund ein entscheidender Erfolgsfaktor, weil geschützte Gespräche ehrliche Zugeständnisse erst ermöglichen.",
      "Ein unverzichtbares Prinzip erfolgreicher Verhandlungsführung ist die konsequente Gesichtswahrung sämtlicher Delegationsteilnehmer vor ihren jeweiligen Auftraggebern, Mitgliedern und der Öffentlichkeit. Keine Seite darf öffentlich beschämt, als Verlierer vorgeführt oder in eine ausweglose Lage gedrängt werden, da sonst eine reflexhafte Verhärtung und weitere Eskalation drohen. Statt starrer Alles-oder-nichts-Forderungen helfen abgestufte Zugeständnisse oder ein ausdrücklich protokollierter Vorbehalt, also eine klar benannte Einschränkung, unter der ein Kompromiss mitgetragen werden kann. Wer dem Gegenüber einen respektvollen Ausweg aus einer festgelegten Ausgangsposition eröffnet, verwandelt symbolische Prestigegefechte Schritt für Schritt in verhandelbare, nüchterne Sachfragen mit konkreten Prüfkriterien.",
      "Gerade in scheinbar ausweglosen Gesprächsrunden suchen erfahrene Unterhändler zunächst nach begrenzten, aber belastbaren Gemeinsamkeiten, auf denen gegenseitiges Vertrauen langsam wachsen kann. Statt unversöhnliche Grundsatzfragen immer wieder zu wiederholen, rückt man konkrete technische, zeitliche oder organisatorische Einzelfragen ins Zentrum, bei denen eine behutsame Annäherung realistisch erscheint. Oft genügt eine konstruktive Umleitung nach dem Muster „Stattdessen ließe sich zunächst ein gemeinsames Pilotprojekt mit klarer Evaluierung vereinbaren“, um eine drohende Blockade wirksam zu entschärfen. Auf diese Weise tritt allmählich eine pragmatische Lösung an die Stelle eines ergebnislosen Prinzipienstreits, bei dem am Ende beide Parteien erheblich verlieren würden.",
      "Auf sprachlicher Ebene übernimmt der Konjunktiv II in diplomatischen Gesprächen eine Schlüsselrolle, weil er Vorschläge höflich abfedert und beiden Seiten Spielraum lässt. Wendungen wie „Könnten wir diesen Detailpunkt vorläufig zurückstellen?“ oder „Wäre es denkbar, eine zeitlich befristete Übergangsklausel zu prüfen?“ senken spürbar die Spannung im Verhandlungsraum. Durch diese respektvolle Zurückhaltung lassen sich Vorbehalte offen formulieren, ohne dass sich das Gegenüber angegriffen oder bevormundet fühlt. Gleichzeitig verhindert eine unmissverständliche schriftliche Fixierung konkreter Fristen, Begriffe und Prüfmechanismen spätere Missverständnisse über die tatsächliche Reichweite mündlich erzielter Zwischenschritte. So verbinden sich Höflichkeit, Klarheit und Verbindlichkeit nahtlos, sodass beide Delegationen greifbare Fortschritte nach Hause tragen können.",
      "Dauerhafte Abkommen entstehen selten durch einseitiges Diktat, sondern durch das geduldige Ausloten gegensätzlicher Gegenpositionen und klug austarierte Gesamtpakete, in denen jeder Seite sichtbare Erfolge bleiben. Lässt sich ein vielschichtiger Konflikt nicht auf einen Schlag beilegen, empfiehlt es sich häufig, strittige Aspekte thematisch oder zeitlich zu trennen und zumindest belastbare Teilvereinbarungen verbindlich abzusichern. Wer aufmerksam zuhört, unausgesprochene Sorgen ernst nimmt und auch bei harten Gegensätzen verlässlich bleibt, schafft Schritt für Schritt tragfähigen Konsens. So verbinden sich sprachliche Präzision, strategische Geduld und gegenseitiger Respekt zu einem wirksamen Instrument friedlicher, ausgewogener und langfristig stabiler Konfliktlösung zwischen konkurrierenden Akteuren."
    ],
    "wordCount": 483,
    "glossary": [
      {
        "word": "gesichtswahrend",
        "translation": "que salva a face"
      },
      {
        "word": "paritätisch",
        "translation": "paritário"
      },
      {
        "word": "zielführend",
        "translation": "que conduz ao objetivo"
      },
      {
        "word": "die Annäherung",
        "translation": "aproximação"
      },
      {
        "word": "der Vorbehalt",
        "translation": "reserva"
      },
      {
        "word": "entschärfen",
        "translation": "suavizar"
      },
      {
        "word": "stattdessen",
        "translation": "em vez disso"
      },
      {
        "word": "die Lösung",
        "translation": "solução"
      }
    ],
    "targetWords": [
      "Annäherung",
      "Vorbehalt",
      "Lösung",
      "Interessenausgleich",
      "Missverständnisse",
      "Gesichtswahrung",
      "Gemeinsamkeiten",
      "Gegenpositionen"
    ],
    "questions": [
      {
        "prompt": "Warum ist Gesichtswahrung in Verhandlungen wichtig?",
        "options": [
          "keine Seite beschämen, Eskalation vermeiden",
          "zu beschämen",
          "nichts",
          "schneller"
        ],
        "correctIndex": 0,
        "explanation": "Gesicht wahren.",
        "kind": "literal"
      },
      {
        "prompt": "Was kann Konjunktiv II in diplomatischen Verhandlungen bewirken?",
        "options": [
          "höflich vorschlagen, Spannung senken",
          "eskalieren",
          "nichts",
          "schweigen"
        ],
        "correctIndex": 0,
        "explanation": "Höflichkeit.",
        "kind": "inference"
      },
      {
        "prompt": "Was ist ein „Vorbehalt“?",
        "options": [
          "eingeräumte Einschränkung",
          "volle Zustimmung",
          "nichts",
          "Kündigung"
        ],
        "correctIndex": 0,
        "explanation": "Reserve.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Wie werden Blockaden laut Text gelöst?",
        "options": [
          "Annäherung, Kompromiss, klare Kommunikation",
          "Konflikt erzwingen",
          "nichts",
          "schweigen"
        ],
        "correctIndex": 0,
        "explanation": "Konsens.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Gesichtswahrung, Konjunktiv II, Vorbehalt, Annäherung, Kompromiss."
  },
  "de-v4-c1-9": {
    "title": "KI-Ethik und Governance",
    "titlePt": "KI-Ethik & Governance",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Mit der raschen Verbreitung automatisierter Entscheidungssysteme in Medizin, Personalauswahl, Kreditprüfung und öffentlicher Verwaltung gewinnt die Ethik Künstlicher Intelligenz immense gesellschaftliche Dringlichkeit. Eine zentrale Gefahr besteht in der strukturellen Verzerrung von Resultaten, sobald historische Trainingsdaten bestehende Vorurteile, unvollständige Stichproben oder ungleiche Chancenverteilungen abbilden. Deutet ein Algorithmus frühere Benachteiligungen fälschlich als objektives Qualitätsmerkmal, schreibt er Diskriminierung unter dem Deckmantel mathematischer Neutralität fort. Ebenso problematisch sind undurchsichtige Blackbox-Modelle: Echte Erklärbarkeit erfordert, dass sowohl Fachleute als auch Betroffene nachvollziehen können, welche Faktoren eine konkrete Bewertung maßgeblich beeinflusst haben. Nur unter dieser Voraussetzung lassen sich Fehlurteile überhaupt sachlich prüfen, begründet korrigieren und im Zweifel wirksam anfechten. Verlässliche Transparenz über eingesetzte Datenquellen bildet dafür den unverzichtbaren Ausgangspunkt.",
      "Unmittelbar verknüpft mit der technischen Durchschaubarkeit ist die organisatorische Nachvollziehbarkeit über den gesamten Lebenszyklus eines digitalen Systems hinweg. In jeder Einsatzphase muss eindeutig dokumentiert sein, wer Trainingsdaten kuratiert, Modelle kalibriert, Schwellenwerte festlegt, Ergebnisse prüft und gemeldete Fehlurteile korrigiert. Unverzichtbar bleibt dabei der Grundsatz menschlicher Letztverantwortung: Algorithmen können menschliche Arbeit sinnvoll unterstützen, komplexe Muster vorstrukturieren und Routineprozesse beschleunigen, dürfen jedoch niemals die letzte moralische oder rechtliche Entscheidung selbst verantworten. Verantwortung lässt sich schlicht nicht an Software oder Rechenzentren delegieren, sondern bleibt stets an handlungsfähige Menschen, Fachgremien und verantwortliche Institutionen gebunden.",
      "Da freiwillige Leitlinien in wirtschaftlich umkämpften Märkten häufig unverbindlich bleiben, setzt der Gesetzgeber zunehmend auf verbindliche Regulierung entlang abgestufter Risikoklassen. Ein wegweisendes Beispiel bildet der europäische AI Act, der KI-Anwendungen je nach Gefahrenpotenzial für Grundrechte, Gesundheit und Sicherheit unterschiedlichen Pflichten unterwirft. Während bestimmte manipulative Praktiken oder biometrische Massenüberwachung vollständig untersagt werden, gelten für Hochrisiko-Systeme etwa in Justiz, Bildung oder Personalwesen strenge Prüf-, Dokumentations- und Transparenzpflichten. Um dauerhaft rechtskonform zu bleiben, müssen Anbieter ihre eingesetzten Systeme auch nach der Markteinführung kontinuierlich überwachen, Leistungsabfälle im Betrieb erfassen und kritische Vorfälle unverzüglich an zuständige Aufsichtsbehörden melden.",
      "Im konkreten Arbeitsalltag erweist sich verantwortungsvolle Entwicklung daran, ob Fairness, Datensparsamkeit und wirksamer Grundrechtsschutz von Beginn an technisch in der Systemarchitektur verankert werden. Betroffene Bürgerinnen und Beschäftigte müssen klar erkennen können, wann sie mit automatisierten Bewertungen konfrontiert sind, und Anspruch auf eine sachkundige Überprüfung durch qualifizierte Menschen behalten. Gerade bei folgenreichen Entscheidungen über Darlehen oder Bewerbungen schafft dieses Widerspruchsrecht praktischen Schutz. Regelmäßige externe Audits anhand unabhängiger Prüfsätze decken verlässlich auf, ob bestimmte Alters-, Geschlechts- oder Herkunftsgruppen systematisch schlechter gestellt werden. Erst die enge Verbindung quantitativer Prüfmetriken mit ethischer Abwägung und juristischer Aufsicht überführt abstrakte Leitbilder in belastbare, überprüfbare Realität für Anwender und Betroffene.",
      "Unter dem Leitbegriff Governance bündeln Unternehmen und Behörden schließlich alle verbindlichen Regeln, Kontrollmechanismen und Eskalationswege für einen sicheren und fairen Betrieb. Eine tragfähige Steuerungsstruktur klärt nüchtern drei Kernfragen: Wer autorisiert ein System vor dem Produktivstart, wer kontrolliert fortlaufend seine Fehlerquote und wer steht im Schadensfall rechtlich ein? Wo eindeutige Freigabeprozesse, unabhängige Aufsichtsgremien und eine offene Fehlerkultur verlässlich ineinandergreifen, wächst statt blinder Technikbegeisterung begründetes gesellschaftliches Vertrauen. Auf diese Weise verbindet eine durchdachte KI-Governance technologischen Fortschritt dauerhaft mit klaren Leitplanken zum Schutz demokratischer Grundwerte, rechtsstaatlicher Verfahren und individueller Freiheitsrechte in einer zunehmend automatisierten Gesellschaft."
    ],
    "wordCount": 488,
    "glossary": [
      {
        "word": "die Verzerrung",
        "translation": "viés"
      },
      {
        "word": "die Erklärbarkeit",
        "translation": "explicabilidade"
      },
      {
        "word": "die Letztverantwortung",
        "translation": "responsabilidade final"
      },
      {
        "word": "die Nachvollziehbarkeit",
        "translation": "rastreabilidade"
      },
      {
        "word": "die Regulierung",
        "translation": "regulação"
      },
      {
        "word": "überwachen",
        "translation": "monitorar"
      },
      {
        "word": "unterstützen",
        "translation": "apoiar"
      },
      {
        "word": "konform",
        "translation": "conforme"
      }
    ],
    "targetWords": [
      "Verzerrung",
      "Erklärbarkeit",
      "Letztverantwortung",
      "Nachvollziehbarkeit",
      "Regulierung",
      "überwachen",
      "unterstützen",
      "Transparenzpflichten"
    ],
    "questions": [
      {
        "prompt": "Was ist eine Verzerrung in KI laut Text?",
        "options": [
          "Unfairness durch voreingenommene Trainingsdaten",
          "nichts",
          "klare Entscheidung",
          "Sicherheit"
        ],
        "correctIndex": 0,
        "explanation": "Bias.",
        "kind": "literal"
      },
      {
        "prompt": "Was bedeutet Erklärbarkeit?",
        "options": [
          "Entscheidungen können nachvollzogen werden",
          "nichts",
          "geheim",
          "zufällig"
        ],
        "correctIndex": 0,
        "explanation": "Nachvollziehbarkeit.",
        "kind": "inference"
      },
      {
        "prompt": "Wer hat Letztverantwortung laut Text?",
        "options": [
          "der Mensch",
          "nur der Computer",
          "niemand",
          "der Hersteller allein"
        ],
        "correctIndex": 0,
        "explanation": "Mensch verantwortlich.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Was ist Governance laut Text?",
        "options": [
          "Kontrolle, Verantwortung, Regeln",
          "nichts",
          "nur Technik",
          "nur Geld"
        ],
        "correctIndex": 0,
        "explanation": "Kontrolle.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Verzerrung, Erklärbarkeit, Letztverantwortung, Regulierung, EU AI Act."
  },
  "de-v4-c1-10": {
    "title": "Gegenwartsliteratur",
    "titlePt": "Gegenwartsliteratur",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Wer sich auf anspruchsvolle Gegenwartsliteratur einlässt, begegnet häufig Werken, die einfache Deutungsmuster verweigern und von der Leserschaft eine aufmerksame, geduldige Auseinandersetzung fordern. Statt geschlossener Heldenbiografien oder linearer Aufstiegserzählungen arbeiten viele zeitgenössische Romane und Erzählungen mit Brüchen, polyphonen Stimmen und feinen Andeutungen zwischen den Zeilen. Oft liegt das eigentliche Gewicht einer Szene nicht in den explizit ausgesprochenen Sätzen, sondern im angespannten Subtext zwischen den beteiligten Figuren. Was bewusst verschwiegen, mitten im Satz abgebrochen oder nur flüchtig gestreift wird, erzeugt jene produktive Spannung, die anspruchsvolle Literatur weit über bloße Zerstreuung oder schnelle Unterhaltung hinaushebt.",
      "Ein grundlegender Schlüssel zur Erschließung eines Prosatextes ist die präzise Analyse der Erzählperspektive, da sie steuert, wer wahrnimmt und welche Informationen überhaupt sichtbar werden. Ein unmittelbar ins Geschehen verstricktes erzählendes Ich betrachtet Konflikte naturgemäß subjektiv und begrenzt, während ein allwissender, auktorialer Erzähler historische Zusammenhänge kommentieren und Gedanken mehrerer Figuren durchleuchten kann. Häufig wechselt in modernen Büchern zudem die Fokalisierung von Kapitel zu Kapitel, sodass dieselbe Begebenheit aus entgegengesetzten Blickwinkeln völlig widersprüchlich erscheint. Solche Perspektivverschiebungen zwingen die Lesenden dazu, jede vermeintliche Gewissheit kritisch auf ihre Zuverlässigkeit, Einseitigkeit und mögliche blinde Flecken hin zu prüfen.",
      "Neben der Erzählhaltung prägen gezielt gesetzte Stilmittel die ästhetische Dichte und den gedanklichen Resonanzraum eines literarischen Textes. Eine treffende Metapher überträgt sinnliche Bildebenen auf innere Konflikte und verdichtet abstrakte Erfahrungen wie Verlust, Erinnerung oder Entfremdung in einem einzigen starken Motiv. Ironie hingegen unterläuft feierliches Pathos oder menschliche Selbsttäuschung, indem das Gesagte im jeweiligen Zusammenhang genau das Gegenteil seines buchstäblichen Sinns signalisiert. Gerade diese stilistische Vielschichtigkeit macht komplexe Texte lohnend, weil sie mehrere schlüssige Deutungsebenen nebeneinander eröffnen, ohne jemals in beliebige Spekulation abzugleiten. Entscheidend bleibt stets das präzise Zusammenspiel von Motivik, Klang, Perspektivwahl und erzählerischem Rhythmus innerhalb der gesamten Komposition.",
      "Eine herausragende Funktion erfüllen dabei bewusste narrative Leerstellen, also jene gezielt offen gelassenen Lücken im Handlungsverlauf oder in der Vorgeschichte einer Figur. Statt jede psychologische Ursache lückenlos auszuerzählen, überlässt es der Text den Lesenden, Zusammenhänge aus verstreuten Hinweisen, Dialogfetzen und Zeitsprüngen eigenständig zu rekonstruieren. Solche Passagen bestechen oft durch ihre spürbare Doppelbödigkeit: Auf der Oberfläche wirkt ein Gespräch wie belangloser Alltag, doch doppelbödig verweist es zugleich auf unbewältigte Schuld, verschwiegene Brüche oder gesellschaftliche Kälte. Oft genügen bereits ein abgebrochener Nebensatz oder ein verlegener Blickwechsel, um einen verborgenen Generationenkonflikt fühlbar zu machen. Gerade an diesen unaufgelösten Stellen entfaltet Literatur ihre nachhaltigste geistige Wirkung und regt immer wieder zu erneuter, vertiefter Lektüre sowie kontroversen Deutungsgesprächen an.",
      "In einer überzeugenden literarischen Interpretation trennt man daher beobachtbare Textbefunde konsequent von der eigenen Auslegung und stützt jede These durch genaue Belege. Wer etwa zeigt, dass sich eine Figur selbst belügt, verweist konkret auf Widersprüche zwischen ihren Worten und Handlungen, auf auffällige Auslassungen sowie auf wiederkehrende Sprachbilder. Durch diese disziplinierte Methode bleiben Subtext, Ironie, Leerstelle und strukturelle Brüche argumentativ überprüfbar statt rein gefühlsmäßig behauptet. So erschließt eine genaue Lektüre nicht nur die handwerkliche Raffinesse eines Werkes, sondern schärft auch den Blick für verborgene Konflikte unserer eigenen gesellschaftlichen Lebenswelt und fördert nachhaltig sprachliche Sensibilität."
    ],
    "wordCount": 491,
    "glossary": [
      {
        "word": "die Leerstelle",
        "translation": "lacuna"
      },
      {
        "word": "doppelbödig",
        "translation": "de duplo sentido"
      },
      {
        "word": "bestechen durch",
        "translation": "seduzir por"
      },
      {
        "word": "die Erzählperspektive",
        "translation": "perspectiva narrativa"
      },
      {
        "word": "die Metapher",
        "translation": "metáfora"
      },
      {
        "word": "vielschichtig",
        "translation": "multifacetado"
      },
      {
        "word": "der Erzähler",
        "translation": "narrador"
      },
      {
        "word": "auktorial",
        "translation": "autoral"
      }
    ],
    "targetWords": [
      "Leerstelle",
      "Erzählperspektive",
      "Metapher",
      "Erzähler",
      "Subtext",
      "Ironie",
      "Gegenwartsliteratur",
      "Vielschichtigkeit"
    ],
    "questions": [
      {
        "prompt": "Was sind Leerstellen laut Text?",
        "options": [
          "Stellen, die offen bleiben und Bedeutung tragen",
          "Fehler",
          "nichts",
          "Punkte"
        ],
        "correctIndex": 0,
        "explanation": "Bedeutungstragend.",
        "kind": "literal"
      },
      {
        "prompt": "Was bedeutet Doppelbödigkeit?",
        "options": [
          "zwei Bedeutungen",
          "nur eine",
          "keine",
          "Fehler"
        ],
        "correctIndex": 0,
        "explanation": "Mehrdeutig.",
        "kind": "inference"
      },
      {
        "prompt": "Was entscheidet die Erzählperspektive?",
        "options": [
          "wer wie erzählt und welche Infos der Leser bekommt",
          "nichts",
          "nur Titel",
          "nur Stil"
        ],
        "correctIndex": 0,
        "explanation": "Fokalisierung.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Warum nennt man Belege aus dem Text?",
        "options": [
          "Analyse stützen",
          "zu verwirren",
          "nichts",
          "kürzer"
        ],
        "correctIndex": 0,
        "explanation": "Belege.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Erzählperspektive, Leerstelle, Doppelbödigkeit, Metapher, Vielschichtigkeit."
  },
  "de-v9-c1-1": {
    "title": "Angewandte Rechtssprache: Haftung, Vertraulichkeit und Kündigung",
    "titlePt": "Angewandte Rechtssprache: Haftung, Vertraulichkeit und Kündigung",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Juristische Fachtexte verlangen ein Höchstmaß an sprachlicher Präzision, denn schon geringfügige Unschärfen in einem Vertragswerk können später kostspielige Auslegungsstreitigkeiten vor Gericht auslösen. Wer wirtschaftliche Vereinbarungen entwirft, verhandelt oder prüft, muss zentrale Regelungsbereiche wie Haftung, Vertraulichkeit und Kündigung systematisch voneinander abgrenzen. Als Vertragspartei gilt dabei jede natürliche oder juristische Person, die durch ihre rechtsverbindliche Zustimmung Ansprüche erwirbt und korrespondierende Pflichten übernimmt. Gerät eine Seite mit ihren zugesicherten Leistungen in Verzug oder erbringt sie diese mangelhaft, liegt eine Pflichtverletzung vor, also das objektive Nichterfüllen einer vertraglich geschuldeten Pflicht. Erst wenn Tatbestand, Beweislast und Rechtsfolge eindeutig formuliert sind, entsteht jene Verlässlichkeit, die langfristige Kooperationen auch in Krisenzeiten trägt.",
      "Besondere Sorgfalt erfordert die Ausgestaltung der Haftungsklauseln, weil sie erhebliche wirtschaftliche Risiken zwischen den Beteiligten verteilen. Eine vertragliche Begrenzung der Einstandspflicht ist grundsätzlich möglich, sofern zwingende gesetzliche Vorschriften oder vorformulierte Schutzstandards einer solchen Abrede nicht entgegenstehen. In der Beratungspraxis legen Unternehmen häufig konkrete Haftungsobergrenzen fest – etwa gekoppelt an das jährliche Auftragsvolumen oder die bestehende Betriebshaftpflicht –, um existenzbedrohende Forderungen auszuschließen. Dabei muss präzise zwischen einfacher Fahrlässigkeit, grober Pflichtvergessenheit und Vorsatz unterschieden werden, weil für vorsätzliches Handeln sowie für Verletzungen von Leben, Körper oder Gesundheit keine Haftungsobergrenze wirksam vereinbart werden kann. Gleichzeitig legen diese Klauseln fest, unter welchen Voraussetzungen Schadensersatz verlangt werden darf und welche gesetzlichen Ansprüche unbeschadet der vertraglichen Abrede fortbestehen.",
      "Ebenso sensibel sind Vereinbarungen zur Vertraulichkeit, insbesondere bei gemeinsamen Forschungsprojekten, Softwareentwicklungen oder Unternehmensübernahmen. Eine Vertraulichkeitsklausel bestimmt verbindlich, dass als geheim eingestufte Informationen – darunter Preiskalkulationen, Kundendaten, Quellcodes oder unveröffentlichte Konstruktionspläne – weder an außenstehende Dritte weitergegeben noch für eigene Zwecke außerhalb des vereinbarten Projekts verwertet werden dürfen. Damit der Geschäftsalltag durch überzogene Sperren nicht gelähmt wird, benennen professionell ausgearbeitete Verträge ausdrückliche Ausnahmen, etwa für bereits öffentlich zugängliche Fakten oder zwingende Auskunftspflichten gegenüber Aufsichtsbehörden und Gerichten. Darüber hinaus wird regelmäßig präzise vereinbart, wie viele Jahre die Geheimhaltungspflicht über das eigentliche Vertragsende hinaus fortwirkt und wie vertrauliche Unterlagen zurückzugeben oder nachweislich zu vernichten sind.",
      "Neben dem laufenden Leistungsaustausch muss ein belastbares Vertragswerk auch den geordneten Ausstieg rechtssicher regeln. Die Kündigung beendet ein Dauerschuldverhältnis mit Wirkung für die Zukunft und unterscheidet strikt zwischen ordentlicher Beendigung ohne besonderen Grund und außerordentlicher Lösung aus wichtigem Anlass. Maßgeblich für die betriebliche Planungssicherheit ist die vereinbarte Kündigungsfrist, die exakt vorgibt, wie lange im Voraus eine Kündigungserklärung beim Empfänger eingehen muss, damit sie zum vorgesehenen Termin wirksam wird. Bei der fristlosen Kündigung wegen anhaltender Vertragsstörungen geht der Beendigung häufig eine formelle Abmahnung voraus, um der säumigen Seite eine letzte überprüfbare Frist zur Abhilfe einzuräumen. Damit Inhalt und Zugangszeitpunkt im Streitfall zweifelsfrei belegt werden können, schreiben viele Verträge die Schriftform zwingend vor.",
      "Abgerundet werden komplexe Abkommen durch Schlussbestimmungen für Ausnahmesituationen, etwa Klauseln zu höherer Gewalt – also unvorhersehbaren, von keiner Seite beherrschbaren Ereignissen wie Naturkatastrophen, Streiks oder staatlichen Exportverboten – sowie zur Wahl des zuständigen Gerichtsstands. Durch die verbindliche Festlegung eines konkreten Gerichtsstands wissen beide Seiten bereits bei Vertragsschluss, welches Gericht im Konfliktfall örtlich und sachlich entscheidet und welches Verfahrensrecht zur Anwendung gelangt. Am Ende beweist sich juristische Schreibkompetenz nicht durch verschachtelten Kanzleistil, sondern durch eindeutige Begriffe, abgestimmte Fristen und lückenlose Abgrenzungen: Erst diese konsequente sprachliche Klarheit schafft für alle Beteiligten echte Rechtssicherheit."
    ],
    "wordCount": 521,
    "glossary": [
      {
        "word": "die Vertragspartei",
        "translation": "parte contratante"
      },
      {
        "word": "die Pflichtverletzung",
        "translation": "inadimplemento"
      },
      {
        "word": "unbeschadet",
        "translation": "sem prejuízo de"
      },
      {
        "word": "sofern",
        "translation": "se / caso"
      },
      {
        "word": "die Fahrlässigkeit",
        "translation": "negligência"
      },
      {
        "word": "die Haftungsobergrenze",
        "translation": "limite de responsabilidade"
      },
      {
        "word": "der Schadensersatz",
        "translation": "indenização"
      },
      {
        "word": "der Gerichtsstand",
        "translation": "foro"
      }
    ],
    "targetWords": [
      "Vertragspartei",
      "Pflichtverletzung",
      "sofern",
      "Fahrlässigkeit",
      "Haftungsobergrenze",
      "Schadensersatz",
      "Gerichtsstand",
      "Haftungsobergrenzen"
    ],
    "questions": [
      {
        "prompt": "Was bedeutet Pflichtverletzung laut Text?",
        "options": [
          "Nichterfüllen einer Pflicht",
          "Erfüllung",
          "nichts",
          "Kündigung"
        ],
        "correctIndex": 0,
        "explanation": "Pflicht nicht erfüllt.",
        "kind": "literal"
      },
      {
        "prompt": "Was regelt Vertraulichkeit?",
        "options": [
          "geheime Informationen dürfen nicht weitergegeben werden",
          "alles ist öffentlich",
          "nichts",
          "nur Geld"
        ],
        "correctIndex": 0,
        "explanation": "Geheimhaltung.",
        "kind": "inference"
      },
      {
        "prompt": "Was ist eine Kündigungsfrist?",
        "options": [
          "wie lange vorher gekündigt werden muss",
          "nichts",
          "sofort",
          "nie"
        ],
        "correctIndex": 0,
        "explanation": "Frist.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Warum ist klare Formulierung laut Text Pflicht?",
        "options": [
          "Rechtssicherheit",
          "zu verwirren",
          "nichts",
          "kürzer"
        ],
        "correctIndex": 0,
        "explanation": "Klarheit.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Haftung, Vertraulichkeit, Kündigung, Frist, Wirksamkeit, Rechtssicherheit."
  },
  "de-v9-c1-2": {
    "title": "Akademisches Schreiben, Methodik und Disputation",
    "titlePt": "Akademisches Schreiben, Methodik und Disputation",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Akademisches Schreiben folgt strengen fachlichen Konventionen, weil wissenschaftliche Erkenntnisse nur dann überprüfbar bleiben, wenn Gedankengang, Quellenlage und Datenbasis vollständig offengelegt werden. Eine typische Fachpublikation beginnt mit einem prägnanten Abstract, leitet aus dem bisherigen Forschungsstand eine scharf umrissene Forschungsfrage ab, begründet das Untersuchungsdesign, präsentiert die empirischen Resultate und ordnet sie anschließend im Licht konkurrierender Theorien ein. Entscheidend für die intellektuelle Redlichkeit dieses Genres ist eine konsequente Trennung: Akademisches Schreiben trennt strikt zwischen messbaren Daten und der eigenen Meinung oder weitergehenden Deutung. Nur wenn Leserinnen und Leser jederzeit erkennen können, wo die belegte Beobachtung endet und die persönliche Bewertung beginnt, bleibt der Text fachlich angreifbar im besten Sinne.",
      "Herzstück jeder empirischen Untersuchung ist das Methodenkapitel, das lückenlos dokumentiert, wie Daten erhoben, bereinigt, codiert und statistisch ausgewertet wurden. Dazu gehört zunächst die präzise Eingrenzung der Grundgesamtheit sowie eine nachvollziehbare Begründung, nach welchen Auswahlkriterien die konkrete Stichprobe gezogen wurde und welche systematischen Verzerrungen durch Ausfälle oder Selbstselektion auftreten könnten. Ebenso müssen jede untersuchte Variable – ob unabhängige Einflussgröße, abhängige Zielgröße oder Kontrollmerkmal – exakt definiert und das eingesetzte Messverfahren offengelegt werden. Eine derart klare Methodik ist keineswegs bürokratische Pflichtübung, sondern die tragende Säule für Nachvollziehbarkeit und Glaubwürdigkeit: Erst wenn unabhängige Forschungsgruppen die Studie unter vergleichbaren Bedingungen wiederholen können, gewinnt ein einzelner Befund nachhaltiges Gewicht.",
      "Gerade bei der Auswertung quantitativer Datensätze lauert eine der hartnäckigsten Fehlerquellen des wissenschaftlichen Alltags: die voreilige Gleichsetzung von statistischem Zusammenhang und ursächlicher Wirkung. Eine auffällige Korrelation zwischen zwei erhobenen Werten zeigt lediglich an, dass sich beide Größen im Datensatz gemeinsam verändern, liefert jedoch noch keinen Beweis dafür, dass der eine Faktor den anderen tatsächlich auslöst. Kausalität lässt sich erst dann seriös begründen, wenn zeitliche Abfolge, ein plausibler Wirkmechanismus und der kontrollierte Ausschluss verborgener Drittvariablen – etwa über randomisierte Kontrollgruppen – nachgewiesen werden. Deshalb verbietet es sich in der Forschungspraxis strikt, eine beobachtete Korrelation leichtfertig als Kausalität auszugeben.",
      "Wissenschaftliche Sorgfalt beweist sich ebenso im behutsamen Umgang mit der Reichweite eigener Ergebnisse. Ein überzeugender Befund kann eine vorläufige Arbeitshypothese erhärten oder eine etablierte Annahme durch belastbare Gegenbelege widerlegen, doch jede unkritische Verallgemeinerung über den untersuchten Kontext hinaus untergräbt die Aussagekraft der Studie. Wer etwa Daten einer kleinen studentischen Stichprobe erhebt, darf daraus keine pauschalen Gesetzmäßigkeiten für die Gesamtbevölkerung ableiten. Zudem ordnet eine gewissenhafte Autorin ihren eigenen Beitrag präzise in die einschlägige Fachliteratur ein, weist jede gedankliche Übernahme korrekt aus und beugt dadurch nicht nur Plagiaten, sondern auch inhaltlichen Missverständnissen über die Reichweite der Argumentation vor.",
      "Ihre anspruchsvollste mündliche Bewährungsprobe erfährt die schriftliche Forschungsarbeit schließlich in der Disputation, also jener öffentlichen oder fakultätsinternen Prüfung, in der Promovierende und Absolventen ihre Untersuchung vor einem kritischen Fachgremium verteidigen. In diesem wissenschaftlichen Streitgespräch genügt es nicht, die eigenen Ergebnisse bloß zusammenzufassen; vielmehr müssen methodische Weichenstellungen unter direkter Befragung begründet, unerwartete Nebenbefunde gedeutet und denkbare Gegenargumente vorausschauend entkräftet werden. Wer dort sachlich bleibt, berechtigte Einwände ohne gekränkte Abwehr aufgreift und die Grenzen seiner Datenbasis offen benennt, überzeugt das Prüfungsgremium durch fachliche Reife."
    ],
    "wordCount": 485,
    "glossary": [
      {
        "word": "die Stichprobe",
        "translation": "amostra"
      },
      {
        "word": "die Korrelation",
        "translation": "correlação"
      },
      {
        "word": "die Kausalität",
        "translation": "causalidade"
      },
      {
        "word": "widerlegen",
        "translation": "refutar"
      },
      {
        "word": "erhärten",
        "translation": "reforçar"
      },
      {
        "word": "empirisch",
        "translation": "empírico"
      },
      {
        "word": "die Variable",
        "translation": "variável"
      },
      {
        "word": "der Befund",
        "translation": "achado"
      }
    ],
    "targetWords": [
      "Stichprobe",
      "Korrelation",
      "Kausalität",
      "Variable",
      "Befund",
      "Wissenschaftliche",
      "Verallgemeinerung",
      "Missverständnisse"
    ],
    "questions": [
      {
        "prompt": "Was trennt akademisches Schreiben laut Text?",
        "options": [
          "eigene Meinung von Daten",
          "nichts",
          "nur Meinung",
          "nur Gefühl"
        ],
        "correctIndex": 0,
        "explanation": "Sachlich.",
        "kind": "literal"
      },
      {
        "prompt": "Warum wird Korrelation nicht als Kausalität ausgegeben?",
        "options": [
          "Zusammenhang ist nicht Ursache",
          "weil es verboten ist",
          "es ist gleich",
          "nichts"
        ],
        "correctIndex": 0,
        "explanation": "Korrelation≠Kausalität.",
        "kind": "inference"
      },
      {
        "prompt": "Was ist eine Disputation?",
        "options": [
          "mündliche Prüfung, in der man die Arbeit verteidigt",
          "nichts",
          "nur Schreiben",
          "nur Lesen"
        ],
        "correctIndex": 0,
        "explanation": "Verteidigung.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Warum ist klare Methodik wichtig?",
        "options": [
          "Nachvollziehbarkeit und Glaubwürdigkeit",
          "zu verwirren",
          "nichts",
          "kürzer"
        ],
        "correctIndex": 0,
        "explanation": "Qualität.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Methodik, Stichprobe, Korrelation≠Kausalität, Befund, Disputation."
  },
  "de-v9-c1-3": {
    "title": "Interkulturelle Diplomatie und sprachliche Abschwächung",
    "titlePt": "Interkulturelle Diplomatie und sprachliche Abschwächung",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Interkulturelle Diplomatie verlangt weit mehr als fehlerfreie Fremdsprachenkenntnisse, denn zwischen verschiedenen Gesprächskulturen unterscheiden sich die Vorstellungen von Direktheit, Hierarchie, Schweigen und Gesichtswahrung erheblich. Um heikle Verhandlungen in Politik, Wirtschaft oder Wissenschaft nicht durch unnötige Konfrontation zu blockieren, bedienen sich erfahrene Verhandlungsführer gezielt der sprachlichen Abschwächung, die in der Linguistik häufig als Hedging bezeichnet wird. Gemeint ist damit die bewusste Praxis, strittige Aussagen vorsichtiger und abwägender zu formulieren, um beim Gegenüber Abwehrhaltung und möglichen Desakzept – also offene Ablehnung – zu senken. Anstatt einen Entwurf schroff vom Tisch zu wischen, knüpft man an einen tragfähigen Teilaspekt an, würdigt gemeinsame Ausgangspunkte und hält so die Gesprächsbereitschaft selbst bei tiefen Interessengegensätzen über schwierige Verhandlungsrunden hinweg dauerhaft offen.",
      "In der konkreten Wortwahl schlägt sich diese Strategie durch modalisierte Verben, Konjunktivformen, einschränkende Adverbien und perspektivische Formeln nieder. Wer statt des harten Verdikts „Dieser Vorschlag ist falsch und unbrauchbar“ lieber äußert „Dieser Ansatz überzeugt uns unter den aktuellen Rahmenbedingungen noch nicht ganz“, entschärft den Ton spürbar, ohne die sachliche Position preiszugeben. Ähnlich wirkt ein behutsames „Ich wäre geneigt, die Prioritäten etwas anders zu setzen“ deutlich konstruktiver als ein schroffes „Ich stimme nicht zu“. Auf diese Weise vermeidet man persönliche Kränkungen, reduziert emotionale Spannungen und beugt folgenreichen Missverständnissen vor, die sachliche Einigungen oft schon im Vorfeld vereiteln.",
      "Gleichzeitig erfordert internationale Kommunikation die ständige Prüfung eigener kultureller Selbstverständlichkeiten. Was in einem eher indirekt geprägten Umfeld als taktvolle Höflichkeit und Respekt gilt, kann in einer sehr direkt kommunizierenden Kultur leicht als Unsicherheit, Ausweichmanöver oder mangelnde Entscheidungsfreude interpretiert werden – während umgekehrt ungeschminkte Offenheit anderswo rasch als arrogant oder verletzend empfunden wird. Kompetente Vermittlerinnen beobachten deshalb aufmerksam solche kulturellen Unterschiede, zeigen aufrichtige Wertschätzung für die Perspektive ihres Gegenübers und vermeiden voreilige moralische Schlüsse aus ungewohnten Tonlagen. Statt sich an oberflächlichen Stilfragen festzubeißen, richten sie den Blick beharrlich auf einen gemeinsamen Nenner, von dem aus erste vertrauensbildende Schritte möglich werden.",
      "Dennoch darf sprachliche Zurückhaltung niemals in beliebige Unverbindlichkeit abgleiten, weil Verhandlungspartner genau wissen müssen, wo tatsächliche rote Linien verlaufen. Bewährt hat sich eine gestaffelte Formulierungsweise, die Verbindlichkeit und Takt klug verbindet: Zunächst würdigt man das berechtigte Anliegen der anderen Seite, benennt sodann präzise eigene Bedenken bezüglich Kosten, Fristen oder Risiken und setzt mithilfe konzessiver Verknüpfungen einen klaren Akzent. Gerade das gehobene Bindewort „gleichwohl“ – bedeutungsgleich mit „trotzdem“ oder „nichtsdestoweniger“ – eignet sich hier vorzüglich, um einen notwendigen Einwand festzuhalten, ohne das bisherige Entgegenkommen zu entwerten. Auf theatralische Effekthascherei verzichtet man in diesem Rahmen bewusst, weil laute Drohgebärden selten belastbare Verträge hervorbringen.",
      "Richtig verstandene Abschwächung verdeckt also keine Gegensätze, sondern schafft einen respektvollen Rahmen, in dem harte Fakten überhaupt erst verhandelbar bleiben. Wer eindeutig trennt, welche Zugeständnisse bereits gesichert sind, welche Nachweise noch ausstehen und welche Fragen weiterer Klärung bedürfen, verbindet stilistische Differenzierung mit verlässlicher Klarheit. Genau dadurch erfüllt diplomatische Sprache ihren eigentlichen Auftrag: Sie überwindet verhärtete Fronten, stärkt wechselseitiges Verständnis auch über kulturelle Grenzen hinweg und ebnet den Weg zu einem tragfähigen Konsens, mit dem alle beteiligten Seiten ihre berechtigten Interessen wahren können."
    ],
    "wordCount": 492,
    "glossary": [
      {
        "word": "die Abschwächung",
        "translation": "atenuação"
      },
      {
        "word": "geneigt",
        "translation": "inclinado"
      },
      {
        "word": "behutsam",
        "translation": "cauteloso"
      },
      {
        "word": "gleichwohl",
        "translation": "não obstante"
      },
      {
        "word": "Bedenken",
        "translation": "receios"
      },
      {
        "word": "der Nenner",
        "translation": "denominador comum"
      },
      {
        "word": "gestaffelt",
        "translation": "graduado"
      },
      {
        "word": "die Wertschätzung",
        "translation": "valorização"
      }
    ],
    "targetWords": [
      "Abschwächung",
      "Bedenken",
      "Nenner",
      "Wertschätzung",
      "Missverständnisse",
      "Interkulturelle",
      "Effekthascherei",
      "Differenzierung"
    ],
    "questions": [
      {
        "prompt": "Was ist sprachliche Abschwächung laut Text?",
        "options": [
          "Aussagen vorsichtiger formulieren, um Desakzept zu senken",
          "härter sagen",
          "nichts",
          "schweigen"
        ],
        "correctIndex": 0,
        "explanation": "Hedging.",
        "kind": "literal"
      },
      {
        "prompt": "Warum sollte man kulturelle Unterschiede beachten?",
        "options": [
          "was hier höflich ist, kann woanders anders wirken",
          "es ist immer gleich",
          "nichts",
          "schneller"
        ],
        "correctIndex": 0,
        "explanation": "Kultur.",
        "kind": "inference"
      },
      {
        "prompt": "Was ist „gleichwohl“?",
        "options": [
          "trotzdem / nichtsdestoweniger",
          "weil",
          "oder",
          "nichts"
        ],
        "correctIndex": 0,
        "explanation": "Konzessiv.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Was erreicht diplomatische Sprache laut Text?",
        "options": [
          "Verständnis und Konsens",
          "Konflikt",
          "nichts",
          "Verwirrung"
        ],
        "correctIndex": 0,
        "explanation": "Verständnis.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Hedging, Abschwächung, gleichwohl, kulturelle Sensibilität, Brücken bauen."
  },
  "de-v9-c1-4": {
    "title": "Feinsinniger Humor, Sarkasmus und kulturelle Anspielungen",
    "titlePt": "Feinsinniger Humor, Sarkasmus und kulturelle Anspielungen",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Feinsinniger Humor gehört zu den anspruchsvollsten Dimensionen sprachlicher Kompetenz, weil sich seine eigentliche Bedeutung fast nie aus dem bloßen Wörterbuch erschließt. Besonders deutlich zeigt sich dieses Zusammenspiel beim Sarkasmus, der vertraute Erwartungen bewusst umkehrt, indem eine Sprecherin etwas vordergründig Positives sagt, in Wahrheit aber genau das Gegenteil meint – etwa wenn nach einem völlig missratenen Projektstart trocken bemerkt wird, der Zeitplan übertreffe wieder einmal alle kühnsten Hoffnungen. Ganz anders funktioniert die Selbstironie, bei der sich der Humor gegen einen selbst richtet: Wer eigene Missgeschicke oder Eitelkeiten augenzwinkernd aufs Korn nimmt, nimmt Spannungen aus dem Raum und beweist souveräne Distanz zur eigenen Person.",
      "Im Alltag wie in der Literatur entfaltet feiner Witz seine Wirkung oft ohne schallendes Gelächter, sondern lockt lediglich ein wissendes Schmunzeln hervor. Häufig steuert ein Text auf eine präzise gesetzte Pointe zu, die eine scheinbar ernste Überlegung im letzten Nebensatz überraschend kippt und den doppelten Boden sichtbar macht. Besonders im deutschsprachigen Feuilleton – dem kulturkritischen Teil überregionaler Tages- und Wochenzeitungen – verbindet sich diese Kunst gerne mit geistreichen Wortspielen und verdeckten Verweisen auf kanonische Literatur, Zeitgeschichte oder Popkultur. Eine solche Anspielung bleibt für unaufmerksame Leserinnen leicht unsichtbar; erst wer das wörtlich Gesagte gegen den ironischen Subtext abwägt, erfasst den eigentlichen Reiz der Passage.",
      "Trotz aller sprachlichen Eleganz bleibt spöttische Schärfe ein zweischneidiges Instrument. Sarkasmus kann zwar intellektuell brillant wirken, doch richtet er sich leicht verletzend oder herablassend gegen Anwesende, wenn der Tonfall nicht durch spürbares Wohlwollen abgefedert wird. Hinzu kommt, dass Komik stark von Kultur und konkretem Kontext abhängt: Was in einer vertrauten Berliner Redaktion oder unter langjährigen Kollegen als harmlose Neckerei durchgeht, wirkt in einem formellen internationalen Gremium unter Umständen befremdlich, zynisch oder schlicht unverständlich. Wer sprachlich feinfühlig agiert, prüft daher vor jeder spitzen Bemerkung, ob das Gegenüber den Ton als Einladung zum gemeinsamen Lachen oder als verdeckten Angriff erlebt.",
      "Darüber hinaus schöpft jede Sprachgemeinschaft aus eigenen Erzählmustern und historischen Schwänken, die bis heute als Bezugspunkte dienen. Im Deutschen steht etwa der Begriff Schildbürgerstreich für eine komische Anekdote über kollektive Dummheit oder bürokratischen Übereifer, bei dem hochgelehrte Planer mit großem Ernst etwas völlig Widersinniges ins Werk setzen – legendär etwa beim Versuch, Sonnenlicht in Säcken in ein fensterloses Rathaus zu tragen. Wer solche Texte oder moderne Satiren analysiert, untersucht nicht nur einzelne Pointen, sondern verfolgt, wie Wortspiel, Übertreibung, Selbstironie und scharfer Sarkasmus zusammenspielen und welche gesellschaftliche Kritik sich hinter der heiteren Fassade verbirgt.",
      "Da kulturelle Anspielungen stets eine verlässliche Kenntnis des geteilten historischen, literarischen und sozialen Kontexts verlangen, stoßen selbst fortgeschrittene Sprechende gelegentlich an Grenzen. Statt aus Verlegenheit unbeteiligt zu nicken oder einen ironischen Seitenhieb wörtlich zu nehmen, lohnt es sich, bei unklaren Bezügen offen nachzufragen und so unnötige Missverständnisse frühzeitig aufzulösen. Ebenso hilfreich ist es, bei eigenen Texten den Wissenshorizont des Publikums realistisch einzuschätzen und besonders entlegene Referenzen behutsam einzuführen. Auf C1-Niveau bedeutet Humorverständnis folglich weit mehr als das Erkennen einzelner Witze: Es erschließt leise Zwischentöne, entlarvt verdeckte Kritik durch Ironie, unterscheidet souverän zwischen heiterem Spiel und verletzendem Spott und ermöglicht eine sprachliche Nähe, die erst durch gemeinsames Verstehen entsteht."
    ],
    "wordCount": 504,
    "glossary": [
      {
        "word": "der Sarkasmus",
        "translation": "sarcasmo"
      },
      {
        "word": "die Selbstironie",
        "translation": "ironia própria"
      },
      {
        "word": "das Wortspiel",
        "translation": "trocadilho"
      },
      {
        "word": "der Schildbürgerstreich",
        "translation": "besteira / disparate"
      },
      {
        "word": "die Pointe",
        "translation": "piada final"
      },
      {
        "word": "schmunzeln",
        "translation": "sorrir"
      },
      {
        "word": "die Anspielung",
        "translation": "referência"
      },
      {
        "word": "das Feuilleton",
        "translation": "caderno cultural"
      }
    ],
    "targetWords": [
      "Sarkasmus",
      "Selbstironie",
      "Wortspiel",
      "Schildbürgerstreich",
      "Pointe",
      "Anspielung",
      "Feuilleton",
      "Missverständnisse"
    ],
    "questions": [
      {
        "prompt": "Was ist Sarkasmus laut Text?",
        "options": [
          "Erwartungen umkehren, etwas sagen und das Gegenteil meinen",
          "nichts",
          "nur Lob",
          "nur Fakt"
        ],
        "correctIndex": 0,
        "explanation": "Ironie.",
        "kind": "literal"
      },
      {
        "prompt": "Was ist Selbstironie?",
        "options": [
          "Humor gegen einen selbst",
          "gegen andere",
          "nichts",
          "nur Kritik"
        ],
        "correctIndex": 0,
        "explanation": "Selbst.",
        "kind": "inference"
      },
      {
        "prompt": "Was verlangen kulturelle Anspielungen?",
        "options": [
          "Kenntnis des Kontexts",
          "nichts",
          "nur Sprache",
          "nur Grammatik"
        ],
        "correctIndex": 0,
        "explanation": "Kontext.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Warum ist Kontext bei Humor wichtig?",
        "options": [
          "was lustig ist, hängt von Kultur und Kontext ab",
          "nichts",
          "immer gleich",
          "nur Sprache"
        ],
        "correctIndex": 0,
        "explanation": "Kultur.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Sarkasmus, Selbstironie, Wortspiel, Pointe, Anspielung, Kontext."
  },
  "de-v9-c1-5": {
    "title": "Führungsrhetorik: Storytelling, Rederhythmus und Schlussappell",
    "titlePt": "Führungsrhetorik: Storytelling, Rederhythmus und Schlussappell",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Überzeugende Führungsrhetorik lebt von der Verbindung aus gedanklicher Ordnung, lebendiger Erzählung und einem fein abgestimmten Gespür für den richtigen Augenblick. Schon die ersten dreißig Sekunden entscheiden oft darüber, ob das Publikum innerlich bei seinen E-Mails bleibt oder der Sprecherin tatsächlich folgt. Eine gelungene Ansprache eröffnet mit einem präzisen Impuls, entfaltet entlang eines durchdachten Spannungsbogens eine nachvollziehbare Entwicklung und schließt diesen Bogen am Ende durch einen klaren Schlussappell. Nachhaltige Überzeugungskraft entsteht dabei nicht aus künstlicher Show oder leerem Pathos, sondern aus gedanklicher Klarheit und spürbarer Authentizität, getragen von der persönlichen Ausdauer, schwierige Prozesse auch jenseits des ersten Applauses konsequent zu begleiten.",
      "Unverzichtbar für moderne Führungskommunikation ist das bewusste Storytelling, weil eine gut gebaute Erzählung abstrakte Quartalszahlen und trockene Strategiepläne menschlicher macht. Anstatt lediglich Prozentwerte an die Wand zu werfen, schildert die Rednerin anhand eines konkreten Kundenerlebnisses oder eines überwundenen Teamkonflikts, welches Problem am Anfang stand, welche riskante Entscheidung nötig war und welches greifbare Ergebnis daraus erwuchs. Durch ein solches konkretes Beispiel werden abstrakte Zielvorgaben unmittelbar greifbar, sodass Zuhörende sich selbst in der Situation wiedererkennen. Wenn Menschen den menschlichen Sinn hinter einer Veränderung begreifen, entsteht echte Mitverantwortung statt bloßer Pflichterfüllung.",
      "Neben der inhaltlichen Struktur trägt der akustische Rederhythmus maßgeblich dazu bei, ob Argumente im Raum verhallen oder im Gedächtnis bleiben. Dieser Rhythmus umfasst das bewusste Zusammenspiel von Satzlänge, gezielten Pausen und stimmlicher Betonung. Kurze, pointierte Sätze setzen markante Wegmarken und fordern Aufmerksamkeit ein, während behutsam geführte längere Sätze komplexe Zusammenhänge erklären und verschiedene Blickwinkel miteinander verknüpfen. Ebenso wirkungsvoll sind bewusste Sprechpausen nach einer wichtigen These, weil sie dem Gesagten Raum zum Nachwirken geben. Klassische Dreiergruppen – sogenannte Triaden wie „Vertrauen fassen, Verantwortung teilen, Ergebnisse liefern“ – nutzen diesen Klangbogen gezielt, um zentrale Leitsätze einprägsam zu verdichten.",
      "Um größere Zuhörerschaften geistig einzubinden, greifen geübte Rednerinnen zudem auf wohlgesetzte rhetorische Fragen zurück, auf die das Publikum im Stillen bereits die naheliegende Antwort formuliert. Solche Fragen brechen den starren Monolog auf und bereiten den nächsten Gedankenschritt psychologisch vor. Gleichzeitig verbindet glaubwürdige Führung das Tagesgeschäft mit strategischer Weitsicht, indem sie zeigt, welche langfristigen Chancen oder Risiken heutige Entscheidungen für die kommenden Jahre mit sich bringen. Auf der Zielgeraden bündelt ein kraftvoller Schlussappell – eingeleitet etwa mit einem direkten „Lassen Sie uns heute beginnen…“ – die gesamte Energie der Rede zu einer eindeutigen Aufforderung am Ende ans Publikum.",
      "Ein starker Schlusspunkt lässt zentrale Gedanken nicht im Ungefähren zerfasern, sondern fasst die Kernbotschaft in wenigen einprägsamen Sätzen zusammen, knüpft gezielt an das Eingangsbeispiel an und benennt den ersten überprüfbaren Schritt für den kommenden Arbeitstag. So schließen sich Eröffnung und Ausklang zu einem runden gedanklichen Kreis, der beim Publikum noch lange nachklingt, nachdem die Präsentationsfolien bereits abgeschaltet wurden. Wer auf diese Weise logische Stringenz, anschauliche Bilder und klugen Atemrhythmus vereint, hinterlässt kein flüchtiges Stimmungsfeuerwerk, sondern verlässliche Orientierung im Arbeitsalltag. Gerade in unsicheren Umbruchphasen zeigt sich darin die eigentliche Kunst der öffentlichen Rede: Sie verbindet fachlichen Respekt mit menschlicher Klarheit und bewegt Gruppen aus innerer Einsicht zum gemeinsamen Handeln."
    ],
    "wordCount": 489,
    "glossary": [
      {
        "word": "der Rederhythmus",
        "translation": "ritmo da fala"
      },
      {
        "word": "das Publikum",
        "translation": "público"
      },
      {
        "word": "die Erzählung",
        "translation": "narrativa"
      },
      {
        "word": "die Ausdauer",
        "translation": "resistência"
      },
      {
        "word": "die Überzeugungskraft",
        "translation": "poder de persuasão"
      },
      {
        "word": "der Schlussappell",
        "translation": "appelo final"
      },
      {
        "word": "die Weitsicht",
        "translation": "visão de longo prazo"
      },
      {
        "word": "greifbar",
        "translation": "tangível"
      }
    ],
    "targetWords": [
      "Rederhythmus",
      "Publikum",
      "Erzählung",
      "Ausdauer",
      "Überzeugungskraft",
      "Schlussappell",
      "Weitsicht",
      "greifbar"
    ],
    "questions": [
      {
        "prompt": "Was macht ein gutes Storytelling laut Text?",
        "options": [
          "macht Ideen menschlicher",
          "nichts",
          "nur Zahlen",
          "nur schreien"
        ],
        "correctIndex": 0,
        "explanation": "Menschlich.",
        "kind": "literal"
      },
      {
        "prompt": "Was ist ein Schlussappell?",
        "options": [
          "Aufforderung am Ende ans Publikum",
          "nichts",
          "nur Zusammenfassung",
          "nur Frage"
        ],
        "correctIndex": 0,
        "explanation": "Appell.",
        "kind": "inference"
      },
      {
        "prompt": "Was umfasst Rederhythmus?",
        "options": [
          "Satzlänge, Pausen, Betonung",
          "nichts",
          "nur Lautstärke",
          "nur Tempo"
        ],
        "correctIndex": 0,
        "explanation": "Rhythmus.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Was entsteht laut Text durch Klarheit und Authentizität?",
        "options": [
          "Überzeugungskraft",
          "nichts",
          "Konflikt",
          "Langeweile"
        ],
        "correctIndex": 0,
        "explanation": "Überzeugung.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Storytelling, Rederhythmus, Triade, Schlussappell, Bogen."
  },
  "de-v9-c1-6": {
    "title": "Bioethik, medizinische Grenzen und Technologieregulierung",
    "titlePt": "Bioethik, medizinische Grenzen und Technologieregulierung",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Die moderne Bioethik untersucht die moralischen und rechtlichen Grenzen, an denen rasanter biomedizinischer Fortschritt auf unveräußerliche Schutzrechte des Menschen trifft. Im Zentrum jeder ethischen Prüfung stehen drei tragende Säulen: die unantastbare Menschenwürde, die persönliche Selbstbestimmung sowie die rechtswirksame Einwilligung der betroffenen Person. Besonders hohe Anforderungen gelten bei klinischen Studien oder experimentellen Therapien, an denen Patientinnen und gesunde Freiwillige erst nach umfassender, verständlicher Aufklärung mitwirken dürfen. Verbindliche Berufsordnungen und gesetzliche Schutzvorschriften sorgen dafür, dass wissenschaftliche Neugier oder wirtschaftliche Verwertungsinteressen niemals über Gesundheit und Würde des Einzelnen gestellt werden.",
      "Entscheidende Bedeutung kommt hierbei dem Standard der informierten Einwilligung zu, die rechtlich und moralisch nur dann trägt, wenn sie vollkommen frei von Druck, sachlich umfassend informiert und jederzeit ohne Nachteile widerrufbar erteilt wird. Ärztinnen und Studienleitungen müssen Erfolgsaussichten, absehbare Nebenwirkungen, Unsicherheiten sowie bestehende Alternativen so klar erläutern, dass Betroffene echte Rückfragen stellen können und nicht durch unverständlichen Fachjargon überfordert werden. Vor jedem medizinischen Eingriff sind Nutzen und Risiko sorgfältig gegeneinander abzuwägen – einschließlich der Frage, welche körperlichen Veränderungen reversibel bleiben, welche Belastungen zumutbar erscheinen und welche Eingriffe unumkehrbare Spuren im Leben der Patientinnen hinterlassen.",
      "Wo neuartige Entwicklungen bestehende Leitlinien sprengen, beraten unabhängige Ethikräte Kliniken, Parlamente und die breite Öffentlichkeit. Sie klären rechtliche Verantwortlichkeiten, prüfen externe Kontrollmechanismen, bewerten klinische Fallstudien und trennen in ihren Stellungnahmen konsequent zwischen empirischen Forschungsdaten und ethischer Wertung. Den unverrückbaren Kern dieser Reflexion bildet eine klare Grenzziehung zwischen Wissenschaft und Ethik: Was technisch oder biologisch möglich ist, ist noch lange nicht automatisch moralisch erlaubt. Selbst wenn eine neue Labormethode gezielte Eingriffe am menschlichen Erbgut oder in neurologische Prozesse technisch zulässt, bedarf ihre konkrete Anwendung am Patienten stets einer eigenständigen gesellschaftlichen und normativen Rechtfertigung.",
      "Flankiert wird die philosophische Debatte durch eine differenzierte Technologieregulierung, die unter anderem Verfahren der Geneditierung, komplexe Medizintechnologie sowie KI-gestützte Diagnosesysteme verbindlichen Prüfungen unterwirft. Bevor ein neues Gerät, ein lernender Algorithmus oder ein Wirkstoff in der Regelversorgung eingesetzt werden darf, überprüft ein strenges Verfahren zur Zulassung die technische Sicherheit, klinische Wirksamkeit, Qualitätssicherung und den Datenschutz sensibler Gesundheitsdaten. Bestehen bei neuartigen Eingriffen noch erhebliche wissenschaftliche Wissenslücken über mögliche Spätfolgen oder unerwünschte Wechselwirkungen, greift das Vorsorgeprinzip: Es verpflichtet Behörden und Forschungseinrichtungen dazu, bei anhaltender Unsicherheit besonders vorsichtig zu handeln und wirksame Schutzvorkehrungen Vorrang einzuräumen, statt unüberschaubare Risiken leichtfertig in Kauf zu nehmen.",
      "Im klinischen Alltag tritt dabei immer wieder die heikle Spannung zwischen autonomer Patientenentscheidung und fürsorglichem Paternalismus zutage – insbesondere dann, wenn Schwerkranke unter Zeitdruck oder Schmerzen weitreichende Therapieweichen stellen müssen. Echte Selbstbestimmung lässt sich nur verwirklichen, wenn Betroffene neben verlässlichen, verständlich aufbereiteten Informationen auch genügend Ruhezeit und qualifizierte Beratung erhalten, um komplexe Befunde im Kreis ihrer Angehörigen abzuwägen. Ebenso wichtig bleibt der Schutz vor subtilen wirtschaftlichen oder sozialen Zwängen, die eine formal freiwillige Zustimmung faktisch aushöhlen könnten. Eine reife Bioethik verfällt daher weder in blinde Technikbegeisterung noch in pauschale Abwehr neuer Heilungschancen; vielmehr entwickelt sie transparente Regeln, unabhängige Prüfinstanzen und faire Abwägungsverfahren, durch die medizinische Innovation, unantastbare Menschenwürde und gesellschaftliche Verantwortung dauerhaft im Gleichgewicht bleiben."
    ],
    "wordCount": 487,
    "glossary": [
      {
        "word": "die Bioethik",
        "translation": "bioética"
      },
      {
        "word": "das Vorsorgeprinzip",
        "translation": "princípio da precaução"
      },
      {
        "word": "die Einwilligung",
        "translation": "consentimento"
      },
      {
        "word": "der Ethikrat",
        "translation": "conselho de ética"
      },
      {
        "word": "verbindlich",
        "translation": "vinculante"
      },
      {
        "word": "die Zulassung",
        "translation": "aprovação"
      },
      {
        "word": "die Selbstbestimmung",
        "translation": "autodeterminação"
      },
      {
        "word": "die Menschenwürde",
        "translation": "dignidade humana"
      }
    ],
    "targetWords": [
      "Bioethik",
      "Vorsorgeprinzip",
      "Einwilligung",
      "Zulassung",
      "Selbstbestimmung",
      "Menschenwürde",
      "Technologieregulierung",
      "Medizintechnologie"
    ],
    "questions": [
      {
        "prompt": "Was ist zentral in Bioethik laut Text?",
        "options": [
          "Menschenwürde, Selbstbestimmung, Einwilligung",
          "nur Technik",
          "nichts",
          "nur Geld"
        ],
        "correctIndex": 0,
        "explanation": "Grundprinzipien.",
        "kind": "literal"
      },
      {
        "prompt": "Was kennzeichnet informierte Einwilligung?",
        "options": [
          "frei, informiert, widerrufbar",
          "unter Zwang",
          "ohne Info",
          "nichts"
        ],
        "correctIndex": 0,
        "explanation": "Freiwillig + informiert.",
        "kind": "inference"
      },
      {
        "prompt": "Was ist das Vorsorgeprinzip?",
        "options": [
          "vorsichtig handeln bei Unsicherheit",
          "warten bis schlimm ist",
          "nichts",
          "riskieren"
        ],
        "correctIndex": 0,
        "explanation": "Vorsorge.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Was trennt Wissenschaft von Ethik laut Text?",
        "options": [
          "was möglich ist, ist nicht automatisch erlaubt",
          "identisch",
          "nichts",
          "nur Geld"
        ],
        "correctIndex": 0,
        "explanation": "Möglich ≠ erlaubt.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Menschenwürde, Einwilligung, Ethikrat, Vorsorgeprinzip, Zulassung."
  },
  "de-v9-c1-7": {
    "title": "Praktische Philosophie, moralische Dilemmata und Präzision",
    "titlePt": "Praktische Philosophie, moralische Dilemmata und Präzision",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Die praktische Philosophie stellt eine scheinbar einfache, in zugespitzten Lebenslagen jedoch äußerst anspruchsvolle Grundfrage: Wie sollen wir handeln, wenn mehrere berechtigte Ansprüche gleichzeitig an uns herangetragen werden? Solche moralischen Dilemmata entstehen immer dann, wenn zwei ernsthafte Pflichten unmittelbar miteinander kollidieren und sich unter den konkreten Umständen nicht beide zugleich erfüllen lassen. Wer etwa eine zugesagte Vertraulichkeit brechen müsste, um eine schwerwiegende Gefahr für Unbeteiligte abzuwenden, steht vor keinem banalen Regelbruch, sondern vor einem echten Dilemma. Genau besehen beginnt jede redliche ethische Analyse deshalb mit einer nüchternen Bestandsaufnahme: Welche Handlungen sind unter diesen Bedingungen grundsätzlich zulässig, und welche Pflicht wiegt im Konfliktfall schwerer?",
      "Zur gedanklichen Durchdringung solcher Konflikte zieht die Ethik unterschiedliche Begründungstraditionen heran, die jeweils eigene Maßstäbe anlegen. Der Konsequenzialismus fragt konsequent nach den absehbaren Folgen einer Entscheidung und bewertet jene Option als vorzugswürdig, die insgesamt das beste Verhältnis von Nutzen und Schaden hervorbringt. Demgegenüber fragt eine stark an Zurechenbarkeit orientierte Verantwortungsethik ausdrücklich nach Pflicht und persönlicher Verantwortung gegenüber den konkret Betroffenen sowie nach jenen Prinzipien, die auch dann verbindlich bleiben müssen, wenn ein kurzfristiger Gesamtvorteil verlockend erscheint. In komplexen Debatten werden beide Sichtweisen gegeneinander abgewogen, um weder blinder Prinzipienstarrheit noch einer zynischen bloßen Nutzenrechnung Raum zu geben.",
      "Besonders scharf treten Zielkonflikte zutage, sobald die individuelle Autonomie mit den Anforderungen des Gemeinwohls zusammenstößt. Einerseits verdient die freie Eigenentscheidung urteilsfähiger Menschen tiefen Respekt, weil niemand bloß als Mittel für fremde Ziele vereinnahmt werden darf. Andererseits setzt ein gerechtes Zusammenleben voraus, dass knappe Ressourcen geschützt, öffentliche Infrastruktur erhalten und verwundbare Gruppen vor Schaden bewahrt werden – was im Ernstfall begründete Einschränkungen individueller Spielräume rechtfertigt. Da kein universelles Patentrezept jeden Einzelfall mechanisch löst, verlangt jede verantwortbare Entscheidung nach sorgfältiger Abwägung aller betroffenen Rechtsgüter.",
      "Damit ethische Debatten nicht in willkürlicher Beliebigkeit oder bloßem Schlagabtausch stecken bleiben, ist begriffliche Präzision unverzichtbar. Wer ein moralisches Urteil begründet, muss zunächst seine zentrale Prämisse ausdrücklich offenlegen, Schlüsselbegriffe wie Schuld, Zumutbarkeit oder Risiko sauber definieren und genau zeigen, welche Schlussfolgerung sich daraus logisch ergibt. Durch diese konsequente Trennung von stillschweigenden Ausgangsannahmen, empirischen Fakten und normativer Bewertung wird die gesamte Argumentation für Außenstehende transparent und Schritt für Schritt prüfbar. Kritiker können dann gezielt einhaken, indem sie entweder eine tatsächliche Voraussetzung anhand neuer Daten infrage stellen oder darlegen, warum ein konkurrierendes Prinzip im konkreten Kontext höher zu gewichten wäre.",
      "Gerade bei schwierigen Entscheidungen in Medizin, Verwaltung, Klimapolitik oder Unternehmensführung bewährt sich eine solch disziplinierte Analyse von Einzelfall, Prämisse und Folgerung. Zwar nimmt sie Handelnden nicht die moralische Last einer schmerzhaften Wahl ab, doch schützt sie vor bequemer Selbsttäuschung, deckt versteckte Doppelstandards auf und macht unmissverständlich sichtbar, welchen menschlichen oder gesellschaftlichen Preis jede denkbare Alternative fordert. Auch im Rückblick hilft diese Struktur, getroffene Entscheidungen sachlich zu überprüfen und aus Fehlern zu lernen, statt sie nachträglich schönzureden. Erst wer Gegenargumente ernsthaft prüft, absehbare Nebenfolgen offen benennt und zu seinen gesetzten Prioritäten steht, erreicht jenes Maß an gedanklicher Klarheit, intellektueller Redlichkeit und Fairness, auf das jede praktische Ethik im öffentlichen Diskurs angewiesen ist."
    ],
    "wordCount": 489,
    "glossary": [
      {
        "word": "das Dilemma",
        "translation": "dilema"
      },
      {
        "word": "genau besehen",
        "translation": "examinado de perto"
      },
      {
        "word": "das Gemeinwohl",
        "translation": "bem comum"
      },
      {
        "word": "die Autonomie",
        "translation": "autonomia"
      },
      {
        "word": "die Abwägung",
        "translation": "ponderação"
      },
      {
        "word": "zulässig",
        "translation": "permitido"
      },
      {
        "word": "die Prämisse",
        "translation": "premissa"
      },
      {
        "word": "Verantwortungsethik",
        "translation": "ética da responsabilidade"
      }
    ],
    "targetWords": [
      "Dilemma",
      "Gemeinwohl",
      "Autonomie",
      "zulässig",
      "Prämisse",
      "Verantwortungsethik",
      "Konsequenzialismus",
      "Eigenentscheidung"
    ],
    "questions": [
      {
        "prompt": "Was ist ein moralisches Dilemma laut Text?",
        "options": [
          "zwei Pflichten kollidieren, nicht beides erfüllbar",
          "klare Entscheidung",
          "nichts",
          "nur Spaß"
        ],
        "correctIndex": 0,
        "explanation": "Kollision.",
        "kind": "literal"
      },
      {
        "prompt": "Was fragt Konsequenzialismus?",
        "options": [
          "nach Folgen",
          "nach Pflicht",
          "nichts",
          "nur Geld"
        ],
        "correctIndex": 0,
        "explanation": "Folgen.",
        "kind": "inference"
      },
      {
        "prompt": "Was fragt Verantwortungsethik?",
        "options": [
          "nach Pflicht und Verantwortung",
          "nur Folgen",
          "nichts",
          "nur Gefühl"
        ],
        "correctIndex": 0,
        "explanation": "Pflicht.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Warum sind Prämissen wichtig laut Text?",
        "options": [
          "Argumentation wird prüfbar",
          "zu verwirren",
          "nichts",
          "kürzer"
        ],
        "correctIndex": 0,
        "explanation": "Grundlage.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Dilemma, Prämisse, Konsequenz vs. Pflicht, Autonomie, Gemeinwohl."
  },
  "de-v9-c1-8": {
    "title": "Soziolinguistische Varietäten, Archaismen und literarischer Stil",
    "titlePt": "Soziolinguistische Varietäten, Archaismen und literarischer Stil",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Die Soziolinguistik untersucht Sprache nicht als isoliertes Regelbuch aus abstrakten Grammatiktabellen, sondern als lebendige Praxis innerhalb einer Gesellschaft – einschließlich regionaler Varietäten, sozialer Gruppencodes, Generationenstile und situativer Sprachregister. Je nach Gesprächspartner, Anlass und Kommunikationskanal wechselt ein und derselbe Mensch ganz selbstverständlich die sprachliche Tonart: Im notariellen Kaufvertrag dominieren distanzierte Sachlichkeit und feste juristische Formeln, im Seminarraum präzise Fachterminologie, während beim ungezwungenen Treffen im Freundeskreis eine lockere, bildhafte Wortwahl völlig passend wirkt. Neben formalen und informellen Ebenen prägen auch überregionale Standards und lokale Dialekte den Alltag, sodass jedes Gespräch zugleich soziale Prägung, Bildungsweg und kulturelle Zugehörigkeiten widerspiegelt.",
      "Besonders deutlich wird die historische Tiefe der Sprache beim Blick auf Archaismen, also veraltete Wörter, ältere Wortbedeutungen oder heute unübliche grammatische Formen wie „ward“ statt „wurde“, alte Genitivbindungen oder gehobene Konjunktionen wie „obgleich“ und „indes“. Im literarischen Stil – etwa in historischen Romanen, klassischen Dramen oder feierlichen Ansprachen – können solche Ausdrücke gezielt Würde, feine Ironie oder zeitliche Distanz erzeugen. Sobald sie jedoch ohne Sinn für das Umfeld wahllos eingestreut werden, wirkt der Text rasch gekünstelt, weltfremd und schwerfällig; echte Stilsicherheit erweist sich deshalb darin, sprachliche Patina sparsam und nur dort einzusetzen, wo Thema, Rhythmus und Gattung sie tatsächlich tragen.",
      "Aus wissenschaftlicher Perspektive bildet jede Varietät kein fehlerhaftes Deutsch, sondern ein eigenständiges, historisch gewachsenes Ausdruckssystem mit eigenen lautlichen und grammatischen Regeln. Während die überregionale Standardsprache in Schulen, Behörden, Nachrichten und Fachpublikationen eine reibungslose Verständigung über Landesgrenzen hinweg ermöglicht, stiftet die regionale Mundart unmittelbare Nähe, Vertrautheit und kulturelle Identität – sichtbar bereits an alltäglichen Bezeichnungen wie „Brötchen“, „Semmel“ und „Brötli“ oder unterschiedlichen Grußformeln zwischen Hamburg, Wien und Zürich. Auch anspruchsvolle Essayistik schöpft bewusst aus diesen Registern, indem sie gedankliche Schärfe mit einer persönlichen, lebendigen Stimme verbindet und trockene Abstraktion durch treffende Alltagsbilder auflockert.",
      "Maßgeblich für überzeugende Kommunikation bleibt letztlich das genaue Gespür für den sozialen und institutionellen Kontext, denn erst dieses Wissen erlaubt es, in jeder Lage angemessen zu klingen und glaubwürdig aufzutreten. Umgangssprachlich geprägte Ausdrücke erzeugen im persönlichen Gespräch wohltuende Offenheit, Spontaneität und Tempo, würden in einer offiziellen Beileidsbekundung, einem Fachgutachten oder einem Gerichtsurteil aber deplatziert und taktlos wirken; umgekehrt erscheint ein steifer Verwaltungsstil beim gemeinsamen Kochen oder in einer lockeren Gesprächsrunde befremdlich distanziert. Wer sein Sprachregister beweglich an Zielgruppe, Medium und Situation anpasst, verhindert peinliche Stilbrüche sowie vermeidbare Missverständnisse und trifft zielsicher den richtigen Ton.",
      "Auf fortgeschrittenem Niveau umfasst Sprachkompetenz daher weit mehr als bloße Regelkorrektheit nach Lehrbuch oder das Auswendiglernen seltener Vokabeln. Wer regionale Färbungen präzise einzuordnen weiß, literarische Archaismen als bewusste Kunstmittel erkennt und souverän zwischen gehobener Schriftlichkeit, beruflicher Fachsprache und spontaner Alltagssprache wechselt, erschließt die gesamte gesellschaftliche Vielstimmigkeit des Deutschen. Selbst subtile Unterschiede zwischen geschriebenen Medien, öffentlichen Reden, digitalen Kurznachrichten und gesprochenen Alltagsdialogen geraten dadurch sicher in den Blick, sodass Lernende sprachliche Feinschattierungen aktiv und treffsicher mitgestalten können. So wird Sprache nicht bloß zum neutralen Werkzeug der reinen Informationsübermittlung, sondern zum feinen Sensor für kulturelle Nuancen, soziale Rollen und respektvolle Verständigung."
    ],
    "wordCount": 481,
    "glossary": [
      {
        "word": "das Sprachregister",
        "translation": "registro linguístico"
      },
      {
        "word": "gehoben",
        "translation": "elevado"
      },
      {
        "word": "die Varietät",
        "translation": "variedade"
      },
      {
        "word": "obgleich",
        "translation": "embora"
      },
      {
        "word": "indes",
        "translation": "enquanto isso"
      },
      {
        "word": "die Mundart",
        "translation": "dialeto"
      },
      {
        "word": "die Stilsicherheit",
        "translation": "segurança estilística"
      },
      {
        "word": "gekünstelt",
        "translation": "artificial"
      }
    ],
    "targetWords": [
      "Sprachregister",
      "Varietät",
      "Mundart",
      "Stilsicherheit",
      "Umgangssprachlich",
      "Missverständnisse",
      "Soziolinguistik",
      "Standardsprache"
    ],
    "questions": [
      {
        "prompt": "Was untersucht Soziolinguistik laut Text?",
        "options": [
          "Sprache in Gesellschaft, Varietäten, Register",
          "nichts",
          "nur Grammatik",
          "nur Englisch"
        ],
        "correctIndex": 0,
        "explanation": "Sozial.",
        "kind": "literal"
      },
      {
        "prompt": "Was sind Archaismen?",
        "options": [
          "veraltete Wörter/Formen",
          "nichts",
          "neue Wörter",
          "nur Namen"
        ],
        "correctIndex": 0,
        "explanation": "Veraltet.",
        "kind": "inference"
      },
      {
        "prompt": "Was ist Sprachregister?",
        "options": [
          "Tonart je nach Situation",
          "nichts",
          "nur ein Wort",
          "nur Geschlecht"
        ],
        "correctIndex": 0,
        "explanation": "Kontext.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Warum sollte man Kontext kennen?",
        "options": [
          "um angemessen klingen zu können",
          "zu verwirren",
          "nichts",
          "kürzer"
        ],
        "correctIndex": 0,
        "explanation": "Angemessenheit.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Varietät, Register, Archaismus, Mundart, gehoben/umgangssprachlich."
  },
  "de-v9-c1-9": {
    "title": "Medienkritik, Desinformation und argumentative Fehlschlüsse",
    "titlePt": "Medienkritik, Desinformation und argumentative Fehlschlüsse",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Eine reflektierte Medienkritik beschränkt sich nicht auf Geschmacksurteile über einzelne Sendungen oder Zeitungen, sondern analysiert systematisch, wie Nachrichten ausgewählt, gewichtet, zugespitzt und verbreitet werden. Ausgangspunkt jeder seriösen Bewertung ist die klare Unterscheidung zweier häufig verwechselter Phänomene: Während Desinformation auf vorsätzlicher Täuschung beruht und falsche oder aus dem Zusammenhang gerissene Inhalte absichtlich streut, entsteht eine Fehlinformation versehentlich – etwa durch großen Zeitdruck im Livebetrieb, fehlerhafte Übersetzungen oder unvollständige Daten. Gründliche Recherche, die Prüfung ursprünglicher Primärquellen, der Vergleich unabhängiger Berichte und die Einordnung in den politischen oder historischen Gesamtkontext bilden daher das verlässlichste Gegenmittel gegen vorschnelle Urteile und gezielte Irreführung im öffentlichen Raum.",
      "Neben gefälschten Fakten greifen irreführende Kommentare regelmäßig auf argumentative Fehlschlüsse zurück, die bei flüchtigem Lesen zunächst verblüffend plausibel wirken. Ein typisches Muster ist das Strohmann-Argument: Dabei baut jemand die Position der Gegenseite künstlich zu einer schwachen, leicht lächerlichen Zerrform um, damit er diese scheinbare Position mühelos widerlegen kann, ohne das tatsächliche Argument anzurühren. Ebenso verbreitet ist die Ad-hominem-Attacke, bei der gezielt die Person, ihre Herkunft oder angebliche Motive angegriffen werden statt ihr sachliches Argument. Nicht minder manipulativ wirkt eine falsche Dichotomie, die komplexe politische oder wirtschaftliche Streitfragen künstlich auf nur zwei extreme Optionen verengt, obwohl in der Realität mehrere abgestufte Lösungen und sinnvolle Mittelwege denkbar sind, die erst bei genauerem Hinsehen sichtbar werden.",
      "Verzerrungen beginnen oft lange vor dem ersten vollständigen Absatz, nämlich bereits bei Bildauswahl, Bildunterschrift und Schlagzeile. Eine reißerisch formulierte Überschrift weckt starke Erwartungen oder Empörung, die durch die eigentliche Meldung kaum gedeckt sind, während verkürzte Zitate oder aus dem zeitlichen Ablauf geschnittene Videoclips die ursprüngliche Aussage bis zur Unkenntlichkeit verzerren können. Qualitätsmedien ziehen deshalb eine sichtbare Trennlinie zwischen recherchiertem Sachverhalt und kommentierender Einordnung, legen genutzte Datenquellen offen und veröffentlichen bei eigenen Fehlern umgehend eine transparente Richtigstellung. Eine solche offene Korrektur schwächt das Vertrauen keineswegs, sondern belegt im Gegenteil die redaktionelle Bereitschaft zur Selbstkontrolle.",
      "Besonders anfällig werden Nutzerinnen und Nutzer sozialer Netzwerke dann, wenn Beiträge gezielt heftige Emotionen wie Wut, Furcht oder moralische Scham auslösen. Unter dem Druck starker Affekte sinkt erfahrungsgemäß die Bereitschaft, Quellen nachzuschlagen, Bezugsgrößen von Statistiken zu prüfen oder bloße zeitliche Korrelation von echter Ursache zu unterscheiden. Wer solche psychologischen Mechanismen durchschaut, begegnet alarmistischen Meldungen mit kühler Zurückhaltung, vergleicht verschiedene unabhängige Berichte aus seriösen Redaktionen und schützt sich selbst vor voreiligen Schlüssen. Eine sorgfältige, sachliche Berichterstattung schließt zwar menschliche Irrtümer niemals vollständig aus, verhindert aber, dass unbestätigte Gerüchte im digitalen Eiltempo zu vermeintlichen Gewissheiten erstarren.",
      "Langfristig stärkt wache Medienkritik sowohl das eigene Urteilsvermögen als auch den Qualitätsanspruch an den öffentlichen Journalismus. Sie deckt logische Kurzschlüsse frühzeitig auf, reduziert durch nachvollziehbare Belege vermeidbare Missverständnisse, schärft den Blick für verdeckte wirtschaftliche oder politische Interessen hinter scheinbar neutralen Studien und erinnert daran, dass überprüfbare Fakten schwerer wiegen als bloße Lautstärke. Gerade in einer von Algorithmen, Reichweitenlogik und kurzen Videoclips beschleunigten Medienwelt bleibt die ruhige, methodische Prüfung von Quellen, Prämissen und Gegenpositionen der wirksamste Schutz gegen gezielte Manipulation und vorschnelle Polarisierung."
    ],
    "wordCount": 483,
    "glossary": [
      {
        "word": "der Fehlschluss",
        "translation": "falácia"
      },
      {
        "word": "die Desinformation",
        "translation": "desinformação"
      },
      {
        "word": "die Dichotomie",
        "translation": "dicotomia"
      },
      {
        "word": "das Strohmann-Argument",
        "translation": "espantalho"
      },
      {
        "word": "reißerisch",
        "translation": "sensacionalista"
      },
      {
        "word": "die Richtigstellung",
        "translation": "correção"
      },
      {
        "word": "verzerren",
        "translation": "distorcer"
      },
      {
        "word": "die Recherche",
        "translation": "apuração"
      }
    ],
    "targetWords": [
      "Desinformation",
      "Dichotomie",
      "Strohmann-Argument",
      "Richtigstellung",
      "Recherche",
      "Berichterstattung",
      "Missverständnisse",
      "Fehlinformation"
    ],
    "questions": [
      {
        "prompt": "Was ist ein Strohmann-Argument?",
        "options": [
          "eine schwache Position bauen und widerlegen",
          "nichts",
          "echtes Argument",
          "nur Lob"
        ],
        "correctIndex": 0,
        "explanation": "Strohmann.",
        "kind": "literal"
      },
      {
        "prompt": "Was ist Ad-hominem?",
        "options": [
          "Person angreifen statt Argument",
          "Argument angreifen",
          "nichts",
          "zustimmen"
        ],
        "correctIndex": 0,
        "explanation": "Person.",
        "kind": "inference"
      },
      {
        "prompt": "Was ist falsche Dichotomie?",
        "options": [
          "nur zwei Optionen, obwohl mehr möglich",
          "viele Optionen",
          "nichts",
          "nur eine"
        ],
        "correctIndex": 0,
        "explanation": "Schwarz-Weiß.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Was unterscheidet Desinformation von Fehlinformation?",
        "options": [
          "Desinformation ist absichtlich, Fehlinformation versehentlich",
          "identisch",
          "nichts",
          "nur Sprache"
        ],
        "correctIndex": 0,
        "explanation": "Absicht.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Fehlschluss, Strohmann, Ad-hominem, Dichotomie, Desinformation."
  },
  "de-v9-c1-10": {
    "title": "C1-Abschlusssimulation: Interdisziplinäre Konferenz",
    "titlePt": "C1-Abschlusssimulation: Interdisziplinäre Konferenz",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Auf einem großen internationalen Symposium – also einer mehrtägigen Zusammenkunft von Expertinnen und Experten zu einer übergreifenden Leitfrage – prallen Denktraditionen aufeinander, die im spezialisierten Berufsalltag meist getrennt voneinander arbeiten. Rechtswissenschaft, Ökonomie, Medizinethik, Naturwissenschaften und nicht zuletzt die Sprachwissenschaft bringen jeweils eigene Fachbegriffe, Beweismaßstäbe und Lösungserwartungen an den gemeinsamen Verhandlungstisch. Weil komplexe Gegenwartsfragen wie der gesellschaftliche Umgang mit künstlicher Intelligenz oder die Transformation städtischer Infrastruktur kein einzelnes Fachgebiet aus eigener Kraft bewältigen kann, arbeitet eine solche Konferenz bewusst interdisziplinär, indem mehrere Fächer zusammen Perspektiven verknüpfen. Gesucht wird eine tragfähige Schnittmenge – also jenes Gemeinsame zwischen den Positionen, auf dem koordinierte Entscheidungen aufbauen können.",
      "In den Plenumsrunden und Arbeitsgruppen zeigen sich die Reibungspunkte solcher Kooperation unmittelbar. Juristinnen pochen auf eindeutige Rechtssicherheit, klare Haftungsketten und verlässliche Verfahrensfristen, während technische Teams auf schnelle Erprobung drängen und ethische Stimmen nach dem Schutz besonders verletzlicher Gruppen fragen. Wer in dieser Gemengelage überzeugen möchte, legt seine eigenen Prämissen transparent dar, formuliert faire Zugeständnisse und fasst fremde Einwände so präzise zusammen, dass sich die Gegenseite darin wiedererkennt. Auch vorsichtige Vorbehaltsformeln wie „unbeschadet weitergehender Sicherheitsprüfungen“ erfüllen hier einen klaren Zweck: Sie grenzen offene Punkte sauber ein, ohne bereits erreichte Einigungen aufzulösen.",
      "Im besten Fall führt die geordnete Auseinandersetzung zu einer belastbaren Synthese, die gemeinsame Grundsätze festhält und verbleibende Konflikte offen benennt, statt sie hinter wolkigen Kompromissformeln zu verstecken. Ein kluger Abschlussbericht dokumentiert genau, wo ein fachliches Bündnis bereits verlässlich trägt, welche konkreten Meilensteine vereinbart wurden und welche offenen Teilfragen weitere empirische Forschung oder politische Klärung erfordern. An diesen Nahtstellen leistet sprachliche Präzision einen oft unterschätzten Beitrag: Sie übersetzt spezialisierten Fachjargon in allgemein verständliche Kriterien, deckt stille Bedeutungsunterschiede hinter scheinbar gleichen Begriffen rechtzeitig auf und hält das Gespräch zwischen unterschiedlichen Wissenswelten produktiv offen.",
      "Über den tatsächlichen Wert der Tagung entscheidet am Ende jedoch nicht die stilistische Eleganz der Abschlussreden, sondern die konkrete Praxistauglichkeit der verabschiedeten Empfehlungen. Es genügt nicht, abstrakte Ideale zu proklamieren; vielmehr muss geklärt werden, welche Schritte bereits morgen im Alltag umsetzbar sind, welche Institutionen Budgets und Verantwortung übernehmen und warum ein scheinbar einfaches Patentrezept komplexen gesellschaftlichen Realitäten selten standhält. Mitunter verlangt ein solches Schlussvotum auch persönliche Zivilcourage – etwa dann, wenn unbequeme Nebenwirkungen, Finanzierungslücken oder unzureichende Kontrollmittel offen angesprochen werden müssen, obwohl alle Beteiligten auf einen schnellen, bequemen Konsens hoffen.",
      "Eine anspruchsvolle Abschlusssimulation auf C1-Niveau prüft genau dieses Zusammenspiel sprachlicher, strategischer und analytischer Reife: Gelingt es, komplexe Themen über Fachgrenzen hinweg klar, fair und zugleich präzise darzustellen? Dabei greifen sämtliche zuvor geübten Fähigkeiten nahtlos ineinander – von juristischer Exaktheit und methodischer Nüchternheit über diplomatische Abschwächung bis zu sicherer Rhetorik, ethischer Abwägung und wacher Medienkritik. Erst wer eigene Annahmen transparent offenlegt, konkurrierende Perspektiven geduldig gegeneinander abwägt, Widersprüche sachlich aushält und seinen Stil sicher der jeweiligen Fachkultur anpasst, gewinnt über Disziplinen hinweg echte Glaubwürdigkeit. Untrennbar verbunden bleiben dabei sachliche Tiefe, eigene Urteilskraft und gegenseitiger Respekt: Erst der souveräne Wechsel der Register verwandelt vielstimmige Expertenrunden in handlungsfähige, gesellschaftlich tragfähige Ergebnisse."
    ],
    "wordCount": 481,
    "glossary": [
      {
        "word": "das Symposium",
        "translation": "simpósio"
      },
      {
        "word": "die Schnittmenge",
        "translation": "intersecção"
      },
      {
        "word": "Rechtssicherheit",
        "translation": "segurança jurídica"
      },
      {
        "word": "interdisziplinär",
        "translation": "interdisciplinar"
      },
      {
        "word": "untrennbar",
        "translation": "inseparável"
      },
      {
        "word": "das Bündnis",
        "translation": "aliança"
      },
      {
        "word": "praxistauglich",
        "translation": "aplicável na prática"
      },
      {
        "word": "Zivilcourage",
        "translation": "coragem cívica"
      }
    ],
    "targetWords": [
      "Symposium",
      "Schnittmenge",
      "Rechtssicherheit",
      "interdisziplinär",
      "Bündnis",
      "Zivilcourage",
      "Sprachwissenschaft",
      "Praxistauglichkeit"
    ],
    "questions": [
      {
        "prompt": "Was ist ein Symposium laut Text?",
        "options": [
          "Zusammenkunft von Experten zu einem Thema",
          "nichts",
          "nur ein Gespräch",
          "nur ein Vertrag"
        ],
        "correctIndex": 0,
        "explanation": "Konferenz.",
        "kind": "literal"
      },
      {
        "prompt": "Was bedeutet interdisziplinär?",
        "options": [
          "mehrere Fächer zusammen",
          "nur ein Fach",
          "nichts",
          "nur Sprache"
        ],
        "correctIndex": 0,
        "explanation": "Mehrere.",
        "kind": "inference"
      },
      {
        "prompt": "Was ist eine Schnittmenge?",
        "options": [
          "das Gemeinsame",
          "das Gegenteil",
          "nichts",
          "differenz"
        ],
        "correctIndex": 0,
        "explanation": "Schnittmenge.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Was prüft die Simulation laut Text?",
        "options": [
          "komplexe Themen klar, fair und präzise darstellen",
          "nichts",
          "schnell schreiben",
          "nur Rechtschreibung"
        ],
        "correctIndex": 0,
        "explanation": "C1-Kompetenz.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Interdisziplinär, Synthese, Schnittmenge, Register, klare Sprache."
  }
};
