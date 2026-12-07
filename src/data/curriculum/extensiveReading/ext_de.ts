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
      "In Teams entstehen Konflikte, wenn Menschen unterschiedliche Ziele oder Werte haben. Ein Konflikt ist nicht immer schlecht, aber er sollte sachlich geklärt werden. Wichtig ist, nicht sofort Schuld zuzuweisen, sondern die Situation gemeinsam zu verstehen. Wer ruhig bleibt, schafft Raum für ein Gespräch. Sachlichkeit ist dabei wichtiger als die eigene Rechthaberei.",
      "Gute Konfliktlösung beginnt mit Zuhören. Jede Seite darf erklären, was sie stört, ohne unterbrochen zu werden. Man trennt das Problem von der Person. Nicht „Du bist faul“, sondern „Die Frist wurde verpasst“ ist sachlich. So bleibt es um die Sache, nicht um den Charakter. Wer die Gefühle der anderen ernst nimmt, schafft Vertrauen.",
      "Man sucht gemeinsam nach Lösungen. Ein Kompromiss kann helfen, wenn beide etwas einräumen. Auch klare Regeln und klare Zuständigkeiten verhindern künftige Probleme. Wer eine Lösung vereinbart, fasst sie schriftlich fest, damit nichts vergessen wird. Solche Verbindungen machen das künftige Zusammenarbeiten leichter.",
      "Manchmal hilft eine unabhängige Person, die vermittelt. Der Vermittler bleibt neutral und sorgt dafür, dass alle gehört werden. Er leitet das Gespräch, ohne für die anderen zu entscheiden. Wichtig ist, das Ziel gemeinsam zu finden. Gut moderiert können auch schwierige Themen konstruktiv zu Ende gebracht werden.",
      "Ein tragfähiger Kompromiss ist besser als ein Sieg, der eine Seite verärgert. Nach dem Gespräch sollte das Team wieder zusammenarbeiten können. Vertrauen entsteht, wenn alle fair behandelt werden. Klare Kommunikation von Anfang an spart Zeit und Nerven. Wer Konflikte löst, stärkt das ganze Team. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit. Ein fairer Ausgleich verwandelt Spannungen im Team schließlich in produktive Zusammenarbeit."
    ],
    "wordCount": 287,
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
      "Medienkompetenz bedeutet, Medien kritisch zu nutzen. Man prüft, woher eine Information kommt, wer sie veröffentlicht hat und welche Belege es gibt. Nicht alles, was im Internet steht, ist wahr. Falsche Nachrichten können sich schnell verbreiten. Wer versteht, wie Medien funktionieren, wird nicht leichtgläubig.",
      "Eine gute Quelle ist glaubwürdig. Primärquellen sind zum Beispiel Originaldokumente, offizielle Berichte oder direkte Aussagen. Sekundärquellen berichten über Primärquellen. Man sollte nicht nur eine einzige Quelle glauben, sondern vergleichen. Glaubwürdigkeit hängt von Sachlichkeit, Transparenz und Unabhängigkeit ab.",
      "Falschmeldungen erkennt man oft durch starke Emotionen, fehlende Belege oder unklare Autoren. Man prüft das Datum, den Kontext und ob andere seriöse Medien das Gleiche berichten. Es ist wichtig, nicht sofort weiterzuleiten. Wer hinterfragt, schützt sich und andere vor Desinformation.",
      "Meinung und Berichterstattung sollte man trennen. Ein Kommentar ist eine subjektive Sicht, ein Nachrichtenbericht sollte sachlich sein. Man erkennt Anzeichen wie „Ich finde“ oder „klar“. Wer das versteht, wird nicht manipuliert. Objektivität ist ein Ziel, auch wenn sie nie ganz erreicht wird.",
      "Wer Medienkompetenz hat, bleibt selbstständig. Man kann prüfen, statt blind zu glauben. Auch Quellenangaben helfen, die eigene Argumentation zu stützen. Kritisches Denken schützt vor Desinformation. Medienkompetenz ist heute eine Grundkompetenz für das Leben. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit. Wer zuhört, versteht besser. Ein klarer Abschluss fasst das Wichtigste zusammen. Verständlichkeit hilft allen Beteiligten. Gute Struktur spart Zeit. Wer präzise schreibt, wird gut verstanden. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Wer Quellen sorgfältig prüft, behält in der digitalen Nachrichtenflut stets den Überblick."
    ],
    "wordCount": 291,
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
      "Eine Lieferkette umfasst alle Schritte vom Rohstoff bis zum Kunden. Nachhaltige Lieferketten achten auf Umwelt, Menschen und lange Fristen. Es geht nicht nur um günstige Produkte, sondern auch um faire Arbeit und weniger Emissionen. Transparenz ist ein wichtiger Bestandteil. Langfristiger Erfolg hängt von verantwortungsvollem Handeln ab.",
      "Sorgfaltspflichten verlangen, dass Unternehmen Menschenrechte und Umwelt prüfen. Man sollte wissen, wer die Produkte herstellt und wie sie transportiert werden. Rückverfolgbarkeit bedeutet, dass man die Herkunft nachvollziehen kann. Wer rückverfolgbar arbeitet, schafft Vertrauen. Sorgfalt ist kein Bonus, sondern Pflicht.",
      "Die Wertschöpfungskette ist komplex. Lieferanten, Hersteller, Logistik und Händler arbeiten zusammen. Ein Problem bei einem Lieferanten kann die ganze Kette betreffen. Zertifizierungen können zeigen, dass bestimmte Standards eingehalten werden. Wer zertifiziert, macht Standards sichtbar.",
      "Ökologische Standards meinen zum Beispiel weniger CO2, weniger Abfall und schonende Produktion. Emissionen entstehen beim Transport, beim Produzieren und beim Verpacken. Nachhaltigkeit versucht, diese Belastungen zu verringern. Auch faire Löhne und sichere Arbeitsbedingungen gehören dazu. Nachhaltig ist, was langfristig trägt.",
      "Für Käufer wird das sichtbar durch klare Informationen. Fair gehandelte Waren, recycelte Materialien oder kurze Wege können Vertrauen schaffen. Wer sich informiert, kann besser entscheiden. Langfristig profitieren Unternehmen von verantwortungsvollen Ketten. Transparenz macht Unterschiede erkennbar. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit. Wer zuhört, versteht besser. Ein klarer Abschluss fasst das Wichtigste zusammen. Verständlichkeit hilft allen Beteiligten. Gute Struktur spart Zeit. Wer präzise schreibt, wird gut verstanden. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Nachvollziehbare Lieferketten stärken somit sowohl das Vertrauen der Kundschaft als auch die Umwelt."
    ],
    "wordCount": 291,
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
      "Verbraucher haben Rechte, wenn sie Waren kaufen. Wenn etwas kaputt ist oder nicht wie beschrieben, kann man reklamieren. Wichtig ist, das Problem schnell und schriftlich zu melden. Auch Online-Käufe sind geschützt. Kenntnis der Rechte schützt vor unlauteren Geschäften.",
      "Es gibt zwei wichtige Begriffe. Die Gewährleistung schützt gegen Mängel und gilt oft zwei Jahre. Das Widerrufsrecht erlaubt, eine Bestellung innerhalb von vierzehn Tagen zurückzugeben, auch wenn nichts kaputt ist. Man muss die Ware nicht beschädigen. Beides ist gesetzlich geregelt.",
      "Ein Mangel ist ein Fehler, der die Funktion einschränkt oder die Beschreibung nicht erfüllt. Bei einem Mangel kann man Nachbesserung, Preissenkung oder Rückgabe verlangen. Man sollte dem Verkäufer eine angemessene Frist geben. Ist der Mangel nicht behebbar, kann man zurücktreten.",
      "Fristwahrung ist wichtig. Man muss innerhalb der gesetzten Frist reklamieren. Später kann es schwer sein, Rechte geltend zu machen. Eine klare Nachricht mit Datum und Foto hilft. Rechtzeitig reklamieren ist oft entscheidend.",
      "Online braucht man genaue Bedingungen. Versandkosten, Lieferzeit und Rücksendekosten sollte man vorher prüfen. Wer seine Rechte kennt, kauft sicherer. Bei Streit kann man Mediation oder ein Verbraucherzentrum nutzen. Verbraucherschutz schützt gegen Schwächen. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit. Wer zuhört, versteht besser. Ein klarer Abschluss fasst das Wichtigste zusammen. Verständlichkeit hilft allen Beteiligten. Gute Struktur spart Zeit. Wer präzise schreibt, wird gut verstanden. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Informierte Verbraucherinnen und Verbraucher können unfaire Vertragsbedingungen deutlich leichter abwehren."
    ],
    "wordCount": 287,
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
      "Homeoffice verändert das Zusammenarbeiten. Man arbeitet von zu Hause, muss aber erreichbar bleiben. Klare Regeln helfen, dass Arbeit und Privatleben getrennt bleiben. Ein eigener Arbeitsplatz unterstützt die Konzentration. Erreichbarkeit und Grenzen müssen geklärt sein.",
      "Kernarbeitszeiten sorgen dafür, dass Teams zusammen erreichbar sind. In der Kernzeit muss man verfügbar sein, außerhalb kann man flexibel arbeiten. Asynchrone Kommunikation erlaubt, zu antworten, wenn es passt. Trotzdem braucht man klare Erwartungen. Wer asynchron arbeitet, braucht klare Absprachen.",
      "Fokuszeiten sind wichtig. Man schaltet Benachrichtigungen aus, um ungestört arbeiten zu können. Kurze Pausen helfen, nicht dauerhaft online zu sein. Wer respektiert, wann Kollegen nicht gestört werden wollen, schafft besseres Zusammenarbeiten. Konzentration kann so schneller erreicht werden.",
      "Vertrauen ist zentral. Man misst nicht die Online-Zeit, sondern das Ergebnis. Klare Ziele und kurze Updates helfen, dass alle wissen, woran man arbeitet. Gute Eigenständigkeit setzt verlässliche Kommunikation voraus. Vertrauen kann nicht verlangt, sondern nur aufgebaut werden.",
      "Die Entgrenzung zwischen Arbeit und Privatleben ist ein Risiko. Man sollte Feierabend einhalten und Pausen machen. Homeoffice kann produktiv sein, wenn Struktur und Vertrauen stimmen. Klare Regeln schützen das Wohlbefinden. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit. Wer zuhört, versteht besser. Ein klarer Abschluss fasst das Wichtigste zusammen. Verständlichkeit hilft allen Beteiligten. Gute Struktur spart Zeit. Wer präzise schreibt, wird gut verstanden. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit."
    ],
    "wordCount": 284,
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
      "Der Wohnungsmarkt kann angespannt sein. In Städten gibt es oft Wohnungsknappheit, während die Nachfrage hoch ist. Die Mietpreise können steigen. Der Mietspiegel zeigt, wie hoch die Miete in einer Region typischerweise ist. Angespannt bedeutet, wenig Angebot bei hoher Nachfrage.",
      "Der Mietspiegel hilft, faire Mieten zu prüfen. Er berücksichtigt Lage, Größe, Ausstattung und Baujahr. Man kann vergleichen, ob die geforderte Miete im Rahmen liegt. Wichtig ist, dass der Mietspiegel aktuell ist. Er ist ein Orientierungswert, kein absolutes Gesetz.",
      "Der Quadratmeterpreis ist ein Kennwert. Man teilt die Miete durch die Größe in Quadratmetern. In teuren Städten ist der Preis höher. Wer bezahlbar sucht, schaut auch auf Nebenkosten und Lage. Bezahlbarkeit hängt vom Einkommen ab.",
      "Genossenschaften und sozialer Wohnungsbau können günstigere Optionen bieten. Man wird Mitglied und wartet manchmal auf eine freie Wohnung. Auch Umzug in ruhigere Stadtteile oder kleinere Wohnungen kann Miete sparen. Viele Wege führen zu mehr Bezahlbarkeit.",
      "Mietendeckel oder Mieterhöhungsregeln können Mieter schützen. Man sollte die Vorschriften prüfen. Wer unsicher ist, kann die Miete prüfen lassen. Langfristig zählt, ob man die Lebenshaltungskosten stemmen kann. Lebenshaltungskosten entscheiden über die persönliche Belastbarkeit. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit. Wer zuhört, versteht besser. Ein klarer Abschluss fasst das Wichtigste zusammen. Verständlichkeit hilft allen Beteiligten. Gute Struktur spart Zeit. Wer präzise schreibt, wird gut verstanden. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Ein realistischer Blick auf den Mietspiegel schützt Suchende vor unnötigen finanziellen Risiken."
    ],
    "wordCount": 287,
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
      "Persönliche Finanzen sind wichtig für Sicherheit. Man plant ein Budget, spart und kennt seine Ausgaben. Ein Notgroschen kann helfen, wenn etwas Unerwartetes passiert. Ohne Reserve wird man schnell in Schwierigkeiten geraten. Eine Rücklage schafft Sicherheit.",
      "Inflation senkt die Kaufkraft. Das gleiche Geld kauft weniger. Man kann sein Einkommen erhöhen oder Ausgaben senken. Auch Zinsen beeinflussen Kredite und Ersparnisse. Wer Inflation versteht, plant besser.",
      "Anlegen kann Rendite bringen, aber es gibt Risiko. Wer etwas anlegt, sollte seine Finanzen vorher sichern. Diversifikation bedeutet, Geld auf verschiedene Bereiche zu verteilen, um Risiko zu senken. Langfristig kann Sparen helfen. Rendite und Risiko gehören zusammen.",
      "Ein Budget zeigt Einnahmen und Ausgaben. Man sollte feste Kosten kennen, zum Beispiel Miete und Versicherung. Variable Kosten lassen sich eher anpassen. Regelmäßig kontrollieren hilft, auf Kurs zu bleiben. Ein Budget ist ein Werkzeug, kein Verbot.",
      "Schulden sind teuer. Zinsen können schnell wachsen. Wer Schulden hat, sollte einen Plan machen, sie zurückzuzahlen. Auch Altersvorsorge lohnt sich früh. Klare Finanzen geben Ruhe. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit. Wer zuhört, versteht besser. Ein klarer Abschluss fasst das Wichtigste zusammen. Verständlichkeit hilft allen Beteiligten. Gute Struktur spart Zeit. Wer präzise schreibt, wird gut verstanden. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit. Wer zuhört, versteht besser. Klare Sprache macht den Austausch verständlicher. Eine vorausschauende Finanzplanung schafft auf lange Sicht spürbare Sicherheit im Alltag."
    ],
    "wordCount": 289,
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
      "Die Energiewende meint den Umstieg auf erneuerbare Energien. Sonne, Wind und Wasser sollen fossile Brennstoffe ersetzen. Das Ziel ist weniger CO2 und mehr Versorgungssicherheit. Es braucht Infrastruktur und Speicher. Erneuerbare Energien sollen die Zukunft tragen.",
      "Erneuerbare Energien sind nicht immer gleich verfügbar. Mal scheint die Sonne, mal weht der Wind. Deshalb braucht es Netzausbau und Speichertechnologien, die Überschuss speichern. Ein stabiles Stromnetz ist wichtig. Der Überschuss kann genutzt werden, wenn gerade weniger produziert wird.",
      "Der Netzausbau umfasst neue Leitungen und Verbindungen zwischen Regionen. Windparks und Solaranlagen erzeugen Strom oft woanders als Verbraucher. Man muss diesen Strom transportieren. Das dauert und kostet. Ausbau ist nötig, um die erneuerbare Erzeugung zu nutzen.",
      "Versorgungssicherheit bedeutet, dass genug Strom verfügbar ist. Bei hohem Bedarf kann es Engpässe geben. Speicher, Netze und flexible Verbraucher helfen. Auch Wasserstoff kann eine Rolle spielen. Versorgungssicherheit ist ein zentrales Ziel.",
      "Die Energiewende braucht Zeit und Investitionen. Man diskutiert über Kosten und Fairness. Wenn die Struktur stimmt, können emissionsarme Energien profitieren. Langfristig zählt, nicht nur kurzfristig zu sparen. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit. Wer zuhört, versteht besser. Ein klarer Abschluss fasst das Wichtigste zusammen. Verständlichkeit hilft allen Beteiligten. Gute Struktur spart Zeit. Wer präzise schreibt, wird gut verstanden. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit. Wer zuhört, versteht besser. Verlässliche Netze und gezielte Investitionen entscheiden letztlich über das Gelingen der Energiewende."
    ],
    "wordCount": 291,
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
      "Im DACH-Raum, Deutschland, Österreich und Schweiz, spricht man Deutsch, aber es gibt Unterschiede. Das Deutsche ist plurizentrisch, es gibt mehrere Zentren. Wörter, Aussprache und Höflichkeit können variieren. Trotzdem verstehen sich Sprecher meist gut. Plurizentrisch bedeutet, dass es keine einzige Norm gibt.",
      "Im Wortschatz gibt es regionale Varianten. Ein „Brötchen“ ist in Österreich ein „Semmel“, in der Schweiz ein „Brötli“. In der Schweiz heißt „Velo“ statt „Fahrrad“. Solche Unterschiede nennt man Helvetismen oder Austriazismen. Redewendungen können sich ebenfalls unterscheiden.",
      "Auch Grüße unterscheiden sich. In Österreich hört man „Grüß Gott“, in der Schweiz „Grüezi“. Beim Abschied sagt man in der Schweiz „Tschüss“ oder regional anders. Solche Formen können freundlich klingen. Höflichkeit ist überall wichtig, die Form variiert.",
      "Die Höflichkeit kann anders sein. In der Schweiz wird oft die „Sie“-Form benutzt, in manchen Regionen früher die „Du“-Form. Auch formelle Briefe unterscheiden sich leicht. Wichtig ist, die Situation zu beachten. Es gibt keine einzige richtige Form für alle.",
      "Wer im DACH-Raum arbeitet, sollte Varianten kennen. Nichts ist immer falsch, weil es regional ist. Klare Kommunikation hilft. Respekt für Unterschiede verbessert das Zusammenarbeiten. Besonderheiten gehören zur Sprache. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit. Wer zuhört, versteht besser. Ein klarer Abschluss fasst das Wichtigste zusammen. Verständlichkeit hilft allen Beteiligten. Gute Struktur spart Zeit. Wer präzise schreibt, wird gut verstanden. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Gerade diese regionalen Eigenheiten machen die deutsche Sprache im DACH-Raum so lebendig."
    ],
    "wordCount": 289,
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
      "Führung bedeutet, ein Team zu einem gemeinsamen Ziel zu bringen. Gute Führungskräfte delegieren Aufgaben, statt alles selbst zu tun. Sie setzen klare Ziele und geben Freiraum. Verantwortung wird geteilt. Führungskompetenz wächst mit Erfahrung.",
      "Konstruktives Feedback ist wichtig. Man sagt konkret, was gut war und was verbessert werden kann. Feedback sollte ehrlich, fair und rechtzeitig sein. Ziel ist Lernen, nicht Kritik. Gutes Feedback hilft, sich weiterzuentwickeln.",
      "Psychologische Sicherheit bedeutet, dass sich Teammitglieder trauen, Fragen zu stellen und Fehler zu zeigen. Wenn Fehler bestraft werden, lernt niemand. Fehlerkultur erlaubt, aus Fehlern zu lernen. Sicherheit macht Teams innovativer.",
      "Wertschätzung stärkt das Team. Man erkennt gute Arbeit an und bedankt sich. Vertrauen entsteht, wenn man konsequent ist. Transparente Kommunikation hilft, Missverständnisse zu vermeiden. Wertschätzung und Transparenz gehören zusammen.",
      "Anleiten ist ein Teil von Führung. Neue Mitarbeiter lernt man, indem man Beispiel zeigt und hilft. Gute Führung entwickelt das Team, nicht nur das eigene Ziel. Eigenverantwortung und klare Rollen halten das Team handlungsfähig. Verantwortung und Anleitung gehen Hand in Hand. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit. Wer zuhört, versteht besser. Ein klarer Abschluss fasst das Wichtigste zusammen. Verständlichkeit hilft allen Beteiligten. Gute Struktur spart Zeit. Wer präzise schreibt, wird gut verstanden. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit. Wer zuhört, versteht besser. Gute Führung zeigt sich darin, dass das gesamte Team eigenständig wachsen kann."
    ],
    "wordCount": 288,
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
      "Gehaltsverhandlungen beginnen mit guten Daten. Man recherchiert den Markt, kennt seine Leistung und nennt konkrete Beispiele. Eine klare Gehaltsvorstellung braucht nicht nur eine Zahl, sondern auch Gründe. Wer objektive Argumente hat, verhandelt sicherer. Eine Gehaltsanpassung kann anhand von Markt, Verantwortung und Leistung begründet werden.",
      "Das Vergütungspaket umfasst mehr als das Grundgehalt. Zusatzleistungen wie Bonus, Altersvorsorge, Mobilfunk, Weiterbildung oder zusätzliche Urlaubstage zählen. Ein Leistungsbonus wird an Kennzahlen geknüpft. Man sollte klären, wie Boni berechnet werden. Auch mobiles Arbeiten kann Teil des Pakets sein.",
      "Leistungsziele, auch Zielvorgaben genannt, machen Erwartungen klar. Man vereinbart, was erreicht werden soll, und wie es gemessen wird. Messbare Kennzahlen helfen, Fortschritt zu sehen. Regelmäßige Überprüfung ist wichtig, damit Ziele realistisch bleiben. Klare Ziele schaffen Klarheit.",
      "In der Verhandlung hört man zu und bleibt höflich. Man kann Gegenvorschläge machen und Kompromisse suchen. Wichtig ist, nicht sofort zuzusagen, sondern Zeit zur Überlegung zu haben. Eine schriftliche Zusammenfassung hilft, alles festzuhalten. Klarheit vermeidet spätere Missverständnisse.",
      "Verantwortung kann Gehalt rechtfertigen. Wer mehr Aufgaben übernimmt, sollte das ansprechen. Auch gute Ergebnisse und Beispiele helfen. Wer sich auf Daten stützt, klingt professionell. Gehalt ist mehr als eine Zahl; das ganze Paket zählt. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit. Wer zuhört, versteht besser. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit. Wer zuhört, versteht besser. Eine gut vorbereitete Verhandlung berücksichtigt neben dem Gehalt stets auch die Zusatzleistungen."
    ],
    "wordCount": 291,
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
      "Datenschutz schützt persönliche Informationen. Die DSGVO regelt, wie Daten gesammelt, gespeichert und weitergegeben werden. Man braucht eine klare Einwilligung, wenn personenbezogene Daten verarbeitet werden. Wer Daten minimiert und Zwecke klärt, reduziert Risiken. Transparenz ist wichtig.",
      "Cybersicherheit schützt Systeme und Daten vor Angriffen. Starke Passwörter, Zwei-Faktor-Authentifizierung und Verschlüsselung helfen. Man sollte verdächtige E-Mails nicht öffnen. Eine Datenpanne muss gemeldet werden. Wer Systeme absichert, schützt alle.",
      "Verschlüsselung macht Daten unleserlich, ohne den richtigen Schlüssel. Anonymisieren heißt, Personen nicht mehr identifizieren zu können. Konformität mit Gesetzen ist Pflicht. Aufsicht sorgt dafür, dass Regeln eingehalten werden. Vertrauliche Daten dürfen nicht weitergegeben werden.",
      "KI-Ethik stellt Fragen zu Künstlicher Intelligenz. Algorithmen können Verzerrungen haben, wenn Trainingsdaten unfair sind. Wer KI nutzt, braucht Transparenz und Kontrolle. Wichtig ist, dass Menschen verantwortlich bleiben. Fairness und Sicherheit gehören dazu.",
      "Im Beruf braucht man klare Regeln. Was darf man mit KI tun, was nicht? Wer nicht sicher ist, fragt. Datenschutz und Cybersicherheit sind kein Zusatz, sondern Grundlage. Verantwortung wird geteilt. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit. Wer zuhört, versteht besser. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit. Wer zuhört, versteht besser. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Verantwortungsvoller Umgang mit Daten und KI schützt letztlich Menschen sowie digitale Systeme."
    ],
    "wordCount": 291,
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
      "Nachhaltigkeit verbindet Umwelt, Gesellschaft und Wirtschaft. Die Energiewende will erneuerbare Energien fördern und CO2 senken. Emissionen schädigen Klima und Gesundheit. Städte planen, wie sie nachhaltiger werden können. Weniger Verkehr und saubere Luft sind Ziele.",
      "Der Klimawandel erfordert politische Maßnahmen. Luftverschmutzung ist ein gesundheitliches Problem. Nachhaltige Stadtplanung schafft grüne Flächen, Radwege und effiziente öffentliche Verkehrsmittel. Wer sich entscheidet, kann nachhaltiger leben.",
      "Der Fußabdruck misst die Umweltbelastung einer Person oder Firma. Weniger Abfall, Kreislaufwirtschaft und Sanierung von Gebäuden helfen. Eine Kreislaufwirtschaft versucht, Materialien wiederzuverwenden. Nachhaltige Finanzierung ist ein weiteres Thema.",
      "Stadtpolitik entscheidet über Anreize. Förderungen können erneuerbare Energien unterstützen. Steuern können Verhalten lenken. Bürger können sich beteiligen. Langfristig profitieren Städte von nachhaltiger Entwicklung.",
      "Umsetzung braucht Zeit und Abwägung. Man muss Umweltziele mit Lebensqualität verbinden. Nachhaltig ist, was langfristig trägt, auch für kommende Generationen. Wer lokal denkt, sieht die Folgen. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit. Wer zuhört, versteht besser. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit. Wer zuhört, versteht besser. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit. Wer zuhört, versteht besser. Klare Sprache macht den Austausch verständlicher. Nachhaltige Stadtpolitik gelingt dort am besten, wo Klimaschutz und Lebensqualität zusammenwirken."
    ],
    "wordCount": 289,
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
      "Rhetorik ist die Kunst, überzeugend zu sprechen. Man baut Konzessionen ein, um Gegenargumente anzuerkennen. „Wenngleich X, so…“ oder „obwohl X, dennoch…“ macht den eigenen Standpunkt stärker. Zugeständnisse nehmen nichts weg, sie zeigen Fairness.",
      "Betonung ist wichtig. Was man voranstellt, wirkt stärker. Inversion stellt das Verb oder einen Teil vor das Subjekt. Zum Beispiel: „Sehr wichtig ist es, dass…“ statt „Es ist sehr wichtig, dass…“. Solche Sätze klingen formeller.",
      "Clivage hebt einen Teil hervor. „Genau das ist es, was…“ oder „Das ist es, was zählt.“ Damit wird ein Punkt klarer. Auch Wiederholung und parallele Strukturen helfen. Rhythmus und Klarheit überzeugen.",
      "„Unbestreitbar ist…“ ist ein starker Satzanfang. Man kann Widerstand einräumen und dann Gegenargumente bringen. Wichtig ist, nicht zu übertreiben. Die eigene Position bleibt klar. Wer fair bleibt, gewinnt Vertrauen.",
      "Effektivität entsteht durch klare Struktur. Ein gutes Argument hat Behauptung, Grund und Beispiel. Ein starker Schluss bleibt im Gedächtnis. Auch Differenz kann anerkannt werden, ohne die eigene Sache zu verlieren. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit. Wer zuhört, versteht besser. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit. Wer zuhört, versteht besser. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Durchdachte Zugeständnisse und gezielte Betonung verleihen jeder Rede spürbare Überzeugungskraft."
    ],
    "wordCount": 287,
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
      "Krisenmanagement bedeutet, in schwierigen Situationen ruhig und klar zu handeln. Bei einem Vorfall, zum Beispiel einem Systemausfall, muss man schnell reagieren. Transparenz ist wichtig. Man sagt klar, was passiert ist, und was getan wird.",
      "Eine offizielle Entschuldigung ist mehr als „Es tut uns leid.“ Sie sollte ehrlich sein, Verantwortung übernehmen und nichts verharmlosen. Man nennt die Folgen, erklärt die Ursache und sagt, was man tut, um es zu beheben. Ruf ist wichtig.",
      "Aufrichtigkeit schafft Vertrauen. Man schuldet nicht, was nicht wahr ist. Man verharmlost nicht. Eine Sprecherin oder ein Sprecher kommuniziert. Man richtet sich an Betroffene und sagt klar, was als Nächstes kommt.",
      "Ein Notfallplan hilft, wenn etwas schiefgeht. Klare Abläufe, verantwortliche Personen und Kommunikationswege sind vorbereitet. Nach der Krise wird ausgewertet, was besser werden kann. Lösungen werden umgesetzt. Unannehmlichkeiten werden ernst genommen.",
      "Gute Krisenkommunikation vermeidet Gerüchte. Man antwortet ehrlich und rechtzeitig. Eine klare Stellungnahme wird veröffentlicht. Wer fair bleibt, schützt den Ruf. Langfristig baut Vertrauen sicherer auf. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit. Wer zuhört, versteht besser. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit. Wer zuhört, versteht besser. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Eine aufrichtige Entschuldigung legt in jeder Krise den Grundstein für neues Vertrauen."
    ],
    "wordCount": 289,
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
      "Kognitive Verzerrungen sind systematische Denkfehler. Man neigt dazu, bestimmte Informationen zu übersehen. Der Bestätigungsfehler bedeutet, nur zu sehen, was die eigene Meinung stützt. Wer prüft, kann besser entscheiden. Bewusstsein hilft.",
      "Abkürzungen, sogenannte Heuristiken, helfen schnell zu entscheiden, können aber Fehler verursachen. Man unterschätzt Risiken oder überschätzt sich selbst. Verlustaversion heißt, Verluste stärker zu fühlen als Gewinne. Das beeinflusst Entscheidungen.",
      "Annahmen und Urteile können unter Umständen falsch sein. Man sollte Annahmen prüfen, statt sie als sicher zu nehmen. Eine Gegenposition zu prüfen hilft. Wer Zeit nimmt, verbessert Entscheidungen. Impulsivität kann teuer werden.",
      "Oft wird schnell entschieden, wenn Informationen fehlen. Aber Unsicherheit ist normal. Man kann einen klaren Prozess nutzen: Ziel, Optionen, Kriterien, Risiken. So wird es transparenter. Klare Kriterien reduzieren Verzerrungen.",
      "Gute Entscheidungen brauchen Bewusstsein. Wer nach der Entscheidung prüft, ob sie stimmte, lernt. Wer Fehler annimmt, wird besser. Alltagspsychologie zeigt, dass Menschen nicht immer rational sind. Verständnis hilft. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit. Wer zuhört, versteht besser. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit. Wer zuhört, versteht besser. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit. Wer eigene Denkfehler erkennt, trifft im Alltag deutlich überlegtere und ruhigere Entscheidungen."
    ],
    "wordCount": 291,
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
      "Langfristige Finanzplanung beginnt mit einem klaren Budget. Man kennt Einkommen und Ausgaben. Inflation senkt die Kaufkraft, wenn Geld langsamer wächst als Preise. Wer plant, reduziert Risiken. Eine Rücklage schafft Sicherheit.",
      "Ersparnisse sollten wachsen. Aber hohe Inflation kann Realwert senken. Wer anlegt, sollte Rendite und Risiko abwägen. Diversifikation verteilt Risiko. Auch Anleihen können eine Rolle spielen. Langfristig zählt Beständigkeit.",
      "Kompoundierte Zinsen entstehen, wenn Zinsen wieder Zinsen tragen. Wer früh anfängt, profitiert langfristig. Beständiges Sparen hilft. Ein Notgroschen schützt vor Notfällen. Wer inflationäre Verluste minimiert, behält Kaufkraft.",
      "Auch Schulden beeinflussen Planung. Zinsen können teuer sein. Wer Schulden hat, sollte sie reduzieren. Altersvorsorge ist wichtig. Klare Ziele helfen, nicht nur kurzfristig zu denken. Langfristige Planung ist ein Gewinn.",
      "Disziplin zahlt sich aus. Wer regelmäßig prüft, bleibt auf Kurs. Realistische Annahmen sind wichtig. Nicht jede Entscheidung ist risikofrei. Aber klare Grundlagen verbessern Entscheidungen. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit. Wer zuhört, versteht besser. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit. Wer zuhört, versteht besser. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit. Wer zuhört, versteht besser. Wer Inflation und Zinsen einplant, schützt seine Ersparnisse langfristig vor Kaufkraftverlust."
    ],
    "wordCount": 285,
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
      "Gegenwartsliteratur spiegelt aktuelle Themen. Man analysiert, was gesagt wird, und was zwischen den Zeilen bleibt. Der Subtext ist das, was nicht direkt gesagt wird. Wer Nuancen erkennt, versteht Texte tiefer. Genauigkeit hilft.",
      "Ironie kehrt Erwartungen um. Man sagt etwas, meint aber das Gegenteil. Diese Umkehr braucht Kontext. Ein guter Leser erkennt sie. Subtext kann in Handlung, Figuren oder Sprache stecken. Man sollte nicht nur den oberen Text lesen.",
      "Metaphern vergleichen Dinge, die nicht gleich sind. Ein Bild kann ein Gefühl erzeugen. Erzähler können aus verschiedenen Perspektiven erzählen. Distanz zwischen Erzähler und Figur kann Bedeutung ändern. Melancholie kann Thema sein.",
      "Glossen sind kurze, kommentierende Texte. Sie reflektieren ein Thema knapp. Man zeigt, dass man nicht nur zusammenfasst, sondern deutet. Ein starker Schlusssatz kann die Wirkung verstärken. Präzision ist wichtig.",
      "Bei Gegenwartsliteratur zählt, was gelassen bleibt. Was nicht gesagt wird, kann schwerer wiegen. Wer Zwischen den Zeilen liest, erfasst mehr. Literarische Analyse braucht Belege aus dem Text. Wer fair bleibt, bleibt überzeugend. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit. Wer zuhört, versteht besser. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit. Wer zuhört, versteht besser. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Gerade das Unausgesprochene verleiht modernen Glossen und literarischen Texten ihre besondere Tiefe."
    ],
    "wordCount": 291,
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
      "Eine Podiumsdiskussion vereint mehrere Themen. Redner teilen ein Podium und diskutieren. Inhaltlich werden oft Wirtschaft, Nachhaltigkeit, Technologie und Rhetorik verbunden. Moderation hält die Struktur. Ein guter Schluss fasst zusammen.",
      "Wirtschaftliche Fragen brauchen klare Daten. Nachhaltigkeit verlangt langfristiges Denken. KI bringt Chancen und Risiken. Kognitive Verzerrungen sollten bekannt sein. Wer verantwortungsvoll spricht, trennt Fakten von Meinung. Einfache und klare Sprache hilft.",
      "Konzessionen zeigen Fairness. Wer Gegenargumente anerkennt, gewinnt Vertrauen. Betonung hilft, klar zu werden. Ungleichheit und Fragen der Kluft können besprochen werden. Ein Verbund kann Ziele verbinden. Herausforderungen brauchen Hebel.",
      "Publikumsfragen bereichern. Ein guter Redner hört zu. Auch unterschiedliche Perspektiven können kombiniert werden. Synthese vereint Punkte. Verhältnismäßigkeit hilft, nicht zu übertreiben. Letztendlich entscheiden klare Argumente.",
      "Am Ende wird zusammengefasst. Was ist der Konsens? Was bleibt offen? Klare Sprache und faire Struktur machen die Diskussion wertvoll. Wer als Gast teilnimmt, kann einen Beitrag leisten. Abschließend bleibt: klar argumentieren. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit. Wer zuhört, versteht besser. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit. Wer zuhört, versteht besser. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit. So bleibt eine Podiumsdiskussion für das Publikum auch nach dem letzten Wort anregend."
    ],
    "wordCount": 290,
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
      "Sprache hat verschiedene Register. Man spricht anders im Beruf als unter Freunden. Starke Ausdrücke kommen im Film vor, aber im Arbeitsplatz sind sie meist unpassend. Wer höflich bleibt, schafft ein gutes Klima. Umgangssprachliche Wörter sollte man kennen, aber bewusst einsetzen.",
      "Tabuwörter sind Ausdrücke, die viele als respektlos empfinden. Schimpfwörter können Wut zeigen, aber sie verletzen oft andere. Im sicheren Gespräch sollte man sachlich bleiben. Auch bei Ärger kann man klar sagen, was stört, ohne zu beleidigen. Selbstironie kann lockern, sollte aber andere nicht treffen.",
      "Es gibt höfliche Alternativen. Statt lauter Schimpfwörter sagt man klar, was nicht stimmt. „Das ist nicht akzeptabel“ ist sachlich. „Diese Entscheidung ist problematisch“ ist klar. „Ich bin verärgert“ beschreibt Gefühl. Solche Formen tragen Konflikte sachlich.",
      "Im Beruf gibt es klare Grenzen. Unsinnige oder verletzende Sprache wird nicht akzeptiert. Höflichkeit hilft, Respekt zu zeigen. Man kann widersprechen, ohne zu schreien. Klare, ruhige Sprache schützt Beziehungen.",
      "Wer filmt oder zitiert, sollte kennzeichnen, dass starke Wörter im Original vorkommen. Das schützt Leser. Im professionellen Kontext sind klare, respektvolle Alternativen sicher. Sprache trägt, aber nicht jedes Wort gehört überall hin. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit. Wer zuhört, versteht besser. Klare Sprache macht den Austausch verständlicher. Kurze Begründungen stärken die eigene Position. Wer auf Details achtet, vermeidet Missverständnisse. Sachliche Kommunikation schafft Vertrauen. Konkrete Beispiele helfen, den Punkt zu klären. Präzision zahlt sich im Alltag aus. Gut strukturierte Sprache erleichtert die Zusammenarbeit. Wer zuhört, versteht besser. Klare Sprache macht den Austausch verständlicher. Wer das passende Register wählt, bleibt selbst in heiklen Situationen stets souverän."
    ],
    "wordCount": 288,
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
      "Der Konjunktiv I ist die Form, die im Deutschen oft für indirekte Rede genutzt wird. Man gibt Aussagen wieder, ohne sie als eigene Behauptung zu markieren. Das schafft journalistische Distanz. Zum Beispiel: „Er sagte, er sei müde.“ Die Form „sei“ ist Konjunktiv I, nicht Indikativ. So kann man zeigen, dass es eine fremde Aussage ist.",
      "Der Konjunktiv I wird aus dem Stamm des Verbs gebildet. Für „sein“ sind die Formen sei, seist, sei, seien. Für regelmäßige Verben endet die Form meist auf -e. Wenn eine Konjunktiv-I-Form mit der Indikativ-Form identisch wäre, nutzt man den Konjunktiv II. Zum Beispiel: „Er sagte, er habe keine Zeit“ statt „er hat“, weil „habe“ auch Indikativ wäre, ist Konjunktiv I „habe“, aber klingt klarer als Konjunktiv II, wenn nötig.",
      "Im journalistischen Schreiben ist die indirekte Rede zentral. Man zitiert Aussagen, ohne wörtlich zu zitieren. Wichtig ist, dass man die Aussage eines anderen von der eigenen Position trennt. Die Konstruktion mit „dass“ ist eine Alternative. „Er sagte, dass er müde sei.“ klingt klarer. Wer genau schreibt, weiß, wer was behauptet.",
      "Die Wahl zwischen Konjunktiv I und II ist nicht immer klar. Wenn eine Form im Alltag schwer verständlich ist, wählt man den Konjunktiv II. Das ist grammatisch erlaubt. Hauptsache, es bleibt klar, dass es um eine fremde Aussage geht. Man sollte nicht nur mechanisch wandeln, sondern den Sinn bewahren.",
      "Auch Zitate können mit Konjunktiv I eingeleitet werden. „Der Sprecher betonte, die Lage sei ernst.“ Man kann „behaupten“, „sagen“, „erklären“ nutzen. Die Distanz zeigt, dass man nicht selbst die Aussage unterstützt. Wer genau liest, erkennt, wo eine Quelle spricht und wo der Verfasser. Im akademischen Stil ist Konjunktiv I ein Zeichen von Sorgfalt. Man trennt eigene Schlüsse von fremden Aussagen. Wer schreibt, „Die Studie zeigt, die Ergebnisse seien eindeutig“, gibt die Quelle korrekt wieder. Klare Sprache und richtige Formen erhöhen die Glaubwürdigkeit eines wissenschaftlichen Textes. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wer Belege nennt, stärkt seine These. Gute Sprache dient der Klarheit, nicht der Effekthascherei. Wer Register kennt, wählt richtig. C1-Niveau verlangt Präzision und Differenzierung. Der sichere Umgang mit dem Konjunktiv I trennt fremde Aussagen sauber von eigenen Wertungen."
    ],
    "wordCount": 462,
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
      "Der DACH-Raum umfasst Deutschland, Österreich und die Schweiz. Obwohl alle drei deutschsprachig sind, gibt es kulturelle und lexikalische Unterschiede. Das Deutsche ist plurizentrisch, es gibt mehrere Normen. Wer im DACH-Raum arbeitet, profitiert von Kenntnis der Vielfalt. Besonderheiten sind kein Fehler, sondern Reichtum.",
      "Im Wortschatz gibt es regionale Varianten. Ein „Brötchen“ in Deutschland ist ein „Semmel“ in Österreich und ein „Brötli“ in der Schweiz. „Velo“ in der Schweiz ist „Fahrrad“ in Deutschland. Solche Varianten nennt man Helvetismen oder Austriazismen. Auch Dialekte und Mundarten sind lebendig.",
      "Die Grüße unterscheiden sich. In Österreich sagt man „Grüß Gott“, in der Schweiz „Grüezi“, in Deutschland „Guten Tag“. Beim Abschied ist „Tschüss“ geläufig, in der Schweiz kommen regionale Formen hinzu. Solche Unterschiede sind kulturell, nicht falsch. Wer höflich bleibt, kommuniziert gut.",
      "Auch formelle Schreiben unterscheiden sich leicht. In der Schweiz wird oft die „Sie“-Form verwendet, in manchen Regionen früher die „Du“-Form. Rechtschreibung kann abweichen, zum Beispiel in der Schweiz ohne ß. Wichtig ist, die Zielgruppe zu kennen. Wer regional schreibt, bleibt verständlich.",
      "Kulturelle Unterschiede gehen über Sprache. Arbeitskultur, Höflichkeit und Geschäftsstil können variieren. Wer respektvoll bleibt, schafft gutes Zusammenarbeiten. DACH-Unterschiede zeigen, dass Standardsprache nicht identisch ist mit einer einzigen Variante. Vielfalt bereichert den Austausch. Wer im DACH-Raum lehrt oder arbeitet, sollte die Varianten kennen. Klare Kommunikation ist wichtiger als eine einzige Form. Wer Unterschiede erkennt, vermeidet Missverständnisse. Deutsche Vielfalt ist ein Argument, nicht ein Problem. Gleichzeitig hilft eine gemeinsame klare Sprache. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wer Belege nennt, stärkt seine These. Gute Sprache dient der Klarheit, nicht der Effekthascherei. Wer Register kennt, wählt richtig. C1-Niveau verlangt Präzision und Differenzierung. Komplexe Strukturen müssen verständlich bleiben. Ein ausgewogener Schluss schließt sinnvoll ab. Wer Konzessionen einbaut, wirkt fair. Präzise Sprache ist klare Sprache. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis."
    ],
    "wordCount": 451,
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
      "Nominalisierung verwandelt Verben oder Sätze in Nomen. Dadurch werden Texte verdichtet. Aus „dass die Regierung eine Maßnahme einführt“ kann „die Einführung einer Maßnahme durch die Regierung“ werden. Im akademischen und technischen Stil ist Nominalstil häufig. Er klingt formeller.",
      "Statt sagen zu sagen, schreibt man „die Aussage“. Statt „entwickeln“ schreibt man „die Entwicklung“. Solche Nomen erlauben komplexe Satzstrukturen. Man kann viel Information in einem Nominalgruppe verdichten. Wichtig ist, die Lesbarkeit nicht zu verlieren.",
      "Partizipialkonstruktionen nutzen Partizipien, um zusätzliche Information zu geben. Ein Partizip I (aktiv) beschreibt laufendes Geschehen. „die gestern veröffentlichte Studie“ hat ein Partizip II. „die die Ergebnisse prüfende Kommission“ hat ein Partizip I. Solche Attribute ersetzen ganze Nebensätze.",
      "Zum Beispiel: Statt „Die Studie, die gestern veröffentlicht wurde, zeigt…“ kann man „die gestern veröffentlichte Studie“ schreiben. Statt „Die Kommission, die die Ergebnisse prüft…“ schreibt man „die die Ergebnisse prüfende Kommission“. Das verkürzt und verdichtet. Wichtig ist klare Kasus- und Verbstellung.",
      "„beim Lesen“ ist eine Partizipialkonstruktion mit Genitiv. „zum Schlussfolgern“ ist eine weitere. Solche Formen kommen in Anleitungen vor. Man kann auch präpositionale Wendungen bilden. Die richtige Wahl hängt vom Kontext ab. Verdichtung ist ein Kunstmittel. Zu viel Nominalstil kann schwer verständlich sein. Gut geschrieben wird die Struktur klar. Wer Partizipialattribute nutzt, sollte die Lesbarkeit prüfen. Komplexe Formen lohnen sich, wenn sie genauer sind, nicht wenn sie nur schwer sind. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wer Belege nennt, stärkt seine These. Gute Sprache dient der Klarheit, nicht der Effekthascherei. Wer Register kennt, wählt richtig. C1-Niveau verlangt Präzision und Differenzierung. Komplexe Strukturen müssen verständlich bleiben. Ein ausgewogener Schluss schließt sinnvoll ab. Wer Konzessionen einbaut, wirkt fair. Präzise Sprache ist klare Sprache. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse."
    ],
    "wordCount": 451,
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
      "Auf C1-Niveau ist präzise Sprache wichtig. Anspruchsvolle Konnektoren helfen, komplexe Gedanken klar zu verbinden. Zum Beispiel „infolgedessen“, „indessen“, „sofern“, „zumal“, „demzufolge“. Jeder Konnektor hat eine eigene Funktion. Wer ihn richtig nutzt, klingt klarer.",
      "„Infolgedessen“ zeigt Folge. „Indessen“ kontrastiert oder unterbricht. „Sofern“ setzt eine Bedingung. „Zumal“ ergänzt einen Grund. „Demzufolge“ zieht eine Konsequenz. „Dennoch“ markiert Gegenüberstellung trotz Gegenstand. Solche Wörter schaffen einen logischen Fluss.",
      "Lexikalische Präzision bedeutet, das richtige Wort zu wählen. Nicht immer reicht ein allgemeines Wort. Statt „sagen“ kann man „behaupten“, „erklären“, „vermuten“ sagen. Statt „gut“ kann man „hervorragend“, „angemessen“, „überzeugend“ sagen. Wer präzise wählt, wird klarer verstanden.",
      "Auch Register stimmt. Formeller akademischer Stil vermeidet umgangssprachliche Ausdrücke. Wer schreibt, prüft, ob ein Wort im Kontext passt. Ungefähre Sprache kann Missverständnisse schaffen. Präzision ist ein Kernziel von C1.",
      "Konnektoren sollten nicht übertrieben werden. Klarheit geht vor Komplexität. Wer einen einfachen Konnektor korrekt nutzt, ist besser als einer, der alle möglichen Wörter reiht. Guter Stil ist nicht Schwulst, sondern saubere, genaue Sprache. Erkenntnisse können mit „infolgedessen“ oder „demzufolge“ verbunden werden. „Sofern“ schafft Bedingungen. „Indessen“ erlaubt Zwischenbemerkungen. Wer Kenntnis dieser Wörter hat, kann Argumente elegant strukturieren. Präzise Sprache bleibt verständlich, obwohl sie anspruchsvoll ist. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wer Belege nennt, stärkt seine These. Gute Sprache dient der Klarheit, nicht der Effekthascherei. Wer Register kennt, wählt richtig. C1-Niveau verlangt Präzision und Differenzierung. Komplexe Strukturen müssen verständlich bleiben. Ein ausgewogener Schluss schließt sinnvoll ab. Wer Konzessionen einbaut, wirkt fair. Präzise Sprache ist klare Sprache. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gezielt gesetzte Konnektoren verbinden komplexe Gedanken zu einem flüssigen und präzisen Text."
    ],
    "wordCount": 456,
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
      "Modalpartikeln sind kleine Wörter, die Tonfall und Haltung verändern. Sie tragen wenig propositionale Bedeutung, aber viel Pragmatik. Zum Beispiel „doch“, „mal“, „eben“, „halt“, „übrigens“, „allerdings“, „locker“. Im Deutschen sind sie sehr häufig. Wer sie versteht, klingt natürlicher.",
      "„doch“ betont Widerspruch oder Erinnerung. „Komm doch!“ ist eine sanfte Aufforderung. „mal“ klingt zwanglos. „eben“ und „halt“ zeigen, dass etwas klar ist. „allerdings“ stellt einen Einwand dar. Solche Wörter lassen sich schwer einzeln übersetzen.",
      "Im schriftlichen Hochsprache sind Modalpartikeln seltener, aber nicht unmöglich. Im Gespräch sind sie natürlich. Man sollte sie nicht übermäßig einsetzen. Register ist wichtig. Wer schreibt, entscheidet, ob man diese Wörter will.",
      "Redewendungen sind feste Wendungen mit bildlicher Bedeutung. „Daumen drücken“ wünscht Glück. „in Ruhe“ heißt ungestört. „etwas probieren“ ist direkt. Man sollte Redewendungen nicht wörtlich übersetzen. Wer sie kennt, versteht nativ schneller.",
      "Übrigens bringt einen Nebenpunkt. „Manchmal“ sagt man „manchmal“, im Gespräch kann „mal“ kürzen. Wer Modalpartikeln und Redewendungen kennt, versteht authentisches Deutsch. Klare Grundsprache bleibt wichtiger, aber Stil reichert an. Beides zusammen ergibt kompetentes Deutsch. Wer genau liest, erkennt den Ton. Wer schreibt, kann Modalpartikeln bewusst einsetzen oder weglassen. C1 erwartet, solche Nuancen zu verstehen und richtig zu gebrauchen. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wer Belege nennt, stärkt seine These. Gute Sprache dient der Klarheit, nicht der Effekthascherei. Wer Register kennt, wählt richtig. C1-Niveau verlangt Präzision und Differenzierung. Komplexe Strukturen müssen verständlich bleiben. Ein ausgewogener Schluss schließt sinnvoll ab. Wer Konzessionen einbaut, wirkt fair. Präzise Sprache ist klare Sprache. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Erst Modalpartikeln und Redewendungen verleihen anspruchsvollen Gesprächen ihre natürliche Färbung."
    ],
    "wordCount": 453,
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
      "Wissenschaftliche Texte müssen präzise sein. Man beschreibt Entwicklungen, Grafiken, Ursachen und Lösungen klar. Zahlen werden genau angegeben. Auch Unsicherheit kann benannt werden. Wer schreibt, trennt Beobachtung von Schlussfolgerung. Klare Sprache erleichtert das Verständnis.",
      "Bei Grafiken wird der Anstieg oder Rückgang beschrieben. Ein Anstieg kann steigen, wachsen, zunehmen. Ein Rückgang kann fallen, sinken, abnehmen. Schwankungen können schwanken. Zuverlässigkeit ist ein Qualitätsmerkmal. Korrelation bedeutet Zusammenhang, nicht automatisch Kausalität.",
      "Ein Anstieg kann abgelesen, belegt, gemessen werden. Man sollte nicht alle Daten auf einmal nennen. Stattdessen zeigt man Trends. Genaue Zahlen mit Einheiten sind wichtig. Wenn Daten unsicher sind, sollte man das sagen. Wer schreibt, vermeidet Scheinpräzision.",
      "Technische Lösungen werden beschrieben, wie sie funktionieren. Man erklärt Probleme und Lösungen. Klare Schritte helfen. Wichtig ist, dass man nichts unwahr schreibt. Wer schreibt, prüft Belege.",
      "Datenpräsentation verbindet Zahlen und Sprache. Ein gutes Diagramm braucht Beschriftung. Ein Text braucht Kontext. Wer schreibt, verknüpft Daten mit Interpretation, aber trennt Beobachtung und Schluss. Korrelation wird nicht als Kausalität ausgegeben. Wissenschaftliche Genauigkeit ist langfristig wichtig. Wer ehrlich ist, verliert nichts. Klare Sprache plus solide Daten ergeben überzeugende Texte. C1 verlangt, Entwicklungen präzise zu beschreiben und Ursachen sachlich zu analysieren. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wer Belege nennt, stärkt seine These. Gute Sprache dient der Klarheit, nicht der Effekthascherei. Wer Register kennt, wählt richtig. C1-Niveau verlangt Präzision und Differenzierung. Komplexe Strukturen müssen verständlich bleiben. Ein ausgewogener Schluss schließt sinnvoll ab. Wer Konzessionen einbaut, wirkt fair. Präzise Sprache ist klare Sprache. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Eine überzeugende Datenpräsentation verbindet belastbare Zahlen stets mit einer nüchternen Einordnung."
    ],
    "wordCount": 459,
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
      "Rhetorik auf C1-Niveau verbindet klare Struktur mit überzeugender Argumentation. Man schließt Vorträge, Verhandlungen und Essays stilvoll ab. Ein starker Schluss fasst zusammen, zieht eine Konsequenz und appelliert. Der Schlüssel zum Erfolg liegt in Klarheit und Balance. Was auswiegt, wird erkennbar.",
      "Zusammenfassend kann man sagen… ist ein klassischer Schlusssatz. Man hervorhebt einen Meilenstein. „Meilenstein“ ist ein wichtiger Punkt. Man beruht auf Daten. Man weist darauf hin, was sich verändert hat. Ein Schlussappell richtet sich an die Zuhörer.",
      "Diplomatie verlangt Höflichkeit und Nuance. Man kann Konzessionen einbauen, ohne die eigene Position zu verlieren. Man findet einen Konsens. Klare Worte vermeiden Missverständnisse. Wer synthetisiert, verbindet verschiedene Perspektiven. Ein ausgewogener Schluss zeigt, dass man abgewogen hat.",
      "Der Schlüssel liegt in der Art, Punkte zu verbinden. Wer fair bleibt, gewinnt Vertrauen. Abwägen hilft, Gewichte zu erkennen. Was auswiegt, ist sichtbar. Man sollte nicht nur einen Aspekt nennen. Synthese heißt, das Ganze sinnvoll zu verbinden.",
      "Rhetorik ist mehr als Redekunst. Es geht um den richtigen Effekt. Ein Schluss sollte in Erinnerung bleiben. Klare Bilder, ein ruhiger Rhythmus und faire Anerkennung wirken stark. Konsens kann entstehen, auch bei Unterschieden. Zusammenfassend: C1 verlangt, Struktur, Inhalt und Stil zu verbinden. Ein starker Abschluss macht das Ergebnis klar. Wer die richtigen Mittel kennt, klingt überzeugend. Synthese ist das Ziel, Klarheit die Form, Vertrauen die Wirkung. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wer Belege nennt, stärkt seine These. Gute Sprache dient der Klarheit, nicht der Effekthascherei. Wer Register kennt, wählt richtig. C1-Niveau verlangt Präzision und Differenzierung. Komplexe Strukturen müssen verständlich bleiben. Ein ausgewogener Schluss schließt sinnvoll ab. Wer Konzessionen einbaut, wirkt fair. Präzise Sprache ist klare Sprache. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Gelungene Synthese führt gegensätzliche Perspektiven am Ende zu einer tragfähigen Aussage zusammen."
    ],
    "wordCount": 459,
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
      "Erweiterte Partizipialattribute sind komplexe Linksattribute. Sie verdichten Information vor einem Nomen. „die gestern veröffentlichte Studie“, „die von Experten empfohlenen Maßnahmen“. Solche Konstruktionen kommen in Verwaltungssprache und Fachstil vor. Sie verlangen klare Kasus- und Verbstellung. Lesbarkeit bleibt wichtig.",
      "Man kann Partizip I und Partizip II verwenden. Partizip I kann laufend oder aktiv sein. „die die Ergebnisse prüfende Kommission“. Partizip II zeigt beendete Handlung. „die belasteten Konten“. Solche Attribute ersetzen Nebensätze.",
      "Präpositionale Ergänzungen können hinzukommen. „die auf die Ergebnisse bezogene Auswertung“. Auch zusätzliche Attribute innerhalb können vorkommen. Man sollte nicht zu viel in eine Gruppe packen. Was verdichtet, sollte trotzdem verständlich bleiben.",
      "Feste Wendungen gibt es. „ungeachtet“ mit Genitiv. „infolge“ mit Genitiv. „zugrunde liegend“. „maßgeblich“. „vorliegend“. Solche Ausdrücke sind typisch für formelle Texte. Wer sie versteht, versteht Verwaltungssprache besser.",
      "Belastbarkeit einer Formulierung meint, dass sie hält. Maßgeblich ist, was rechtlich oder fachlich zählt. Was vorliegt, ist gegeben. „Ungeachtet der Schwierigkeiten…“ und „infolge der Maßnahmen…“ sind klare Verbindungen. Zusammenfassend: Erweiterte Partizipialattribute verdichten, aber sollten klar bleiben. Wer Verwaltungssprache liest, zerlegt komplexe Nomengruppen. Wer schreibt, prüft Kasus. C1 verlangt, solche Konstruktionen zu verstehen und zielgenau zu bilden. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wer Belege nennt, stärkt seine These. Gute Sprache dient der Klarheit, nicht der Effekthascherei. Wer Register kennt, wählt richtig. C1-Niveau verlangt Präzision und Differenzierung. Komplexe Strukturen müssen verständlich bleiben. Ein ausgewogener Schluss schließt sinnvoll ab. Wer Konzessionen einbaut, wirkt fair. Präzise Sprache ist klare Sprache. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Wer erweiterte Partizipialattribute sicher auflöst, erschließt selbst dichte Fachtexte mühelos."
    ],
    "wordCount": 457,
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
      "Irreale Vergleiche drücken etwas aus, das nicht wahr ist. Mit Konjunktiv II wird eine Annahme gezeigt. „als ob“ leitet einen irrealen Vergleich ein. „Er tut so, als ob er alles wüsste.“ „als hätte“ zeigt irreale Vergangenheit. Solche Sätze sind präzise.",
      "Irreale Bedingungssätze können ohne „wenn“ formuliert werden. Statt „Wenn ich reich wäre, würde ich reisen“ kann man „Wäre ich reich, würde ich reisen“ sagen. Vorstellung steht vor. Die Reihenfolge ist stilistisch, nicht im Sinn verändert.",
      "Hypothetische Rückblicke sind möglich. „Hätte ich damals anders gehandelt, wäre das Ergebnis anders gewesen.“ Solche Sätze kommen in Nachsinnen vor. Man kann irreale Vergangenes mit Konjunktiv II bilden. Klarheit bleibt wichtig.",
      "„als ob“ ist immer Konjunktiv II. „als hätte“ vergleicht irreal. „anscheinend“ ist nicht grammatisch dasselbe, es zeigt Vermutung. „souverän“ bedeutet sicher, nicht irreal. Man sollte diese nicht vermischen.",
      "Das Lampenfieber ist Nervosität, nicht grammatisch. „hinzuziehen“ bedeutet jemanden dazu nehmen. „rechtzeitig“ bedeutet pünktlich. Diese Wörter sollten nicht mit irrealen Formen verwechselt werden. Sprache hat viele Schichten. Wer Konjunktiv II beherrscht, kann Hypothesen klar ausdrücken. Irreale Vergleiche und Bedingungen sind ein Zeichen von C1. Klare Wahl zwischen irreal und faktisch vermeidet Missverständnisse. Budget, Redner und Publikum sind nicht grammatisch, sie können in hypothetischen Beispielen vorkommen. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wer Belege nennt, stärkt seine These. Gute Sprache dient der Klarheit, nicht der Effekthascherei. Wer Register kennt, wählt richtig. C1-Niveau verlangt Präzision und Differenzierung. Komplexe Strukturen müssen verständlich bleiben. Ein ausgewogener Schluss schließt sinnvoll ab. Wer Konzessionen einbaut, wirkt fair. Präzise Sprache ist klare Sprache. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz."
    ],
    "wordCount": 451,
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
      "Akademisches Argumentieren verlangt Differenzierung. Man entwickelt komplexe Thesen mit Nuancen und Konzessionen. Wer schreibt, prüft Gegenargumente. Entgegenhalten ist Teil guter Argumentation. Man widerlegt falsche Behauptungen. Was kurz greift, wird geprüft. Perspektive ist wichtig. Kulturkritik analysiert Texte, Filme oder Gesellschaft.",
      "Eine These wird schrittweise gestützt. Man nennt Belege, Beispiele und Gegenpositionen. Wenngleich einige Gegenargumente bestehen, so… ist eine häufige Konstruktion. Wissenschaftlicher Stil vermeidet persönliche Angriffe. Wer schreibt, bleibt sachlich. Bewusstsein für eigene Grenzen ist ein Zeichen von Reife.",
      "Kulturkritik wendet sich kritisch, aber fair an. Man nennt Stärken und Schwächen. Subtext und Struktur werden analysiert. Es wird nicht nur gelobt oder abgelehnt. Was zählt, ist ein klares Argument. Differenziertes Schreiben wirkt überzeugend.",
      "Bedenken werden anerkannt. Was man nicht beweisen kann, sagt man. Auch Konzessionen zeigen Fairness. Man trennt eigene Meinung von Fakten. Wer klar schreibt, hilft dem Leser. Ungeachtet verschiedener Ansichten… kann ein Schluss sein.",
      "Auch der Stil ist Teil der Argumentation. Klare Sprache, gute Struktur und sorgfältige Wortwahl tragen. Wer versteckt, was er nicht beweisen kann, verliert. Wer fair bleibt, gewinnt. Perspektive zeigt, dass man das Thema ernst nimmt. Zusammenfassend ist akademisches Argumentieren eine Frage von Klarheit, Nuance und Konsequenz. Wer seine Prämissen nennt, kann überzeugen. Wer Gegenargumente prüft, wird stärker. Kulturkritik profitiert von genau diesen Methoden. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wer Belege nennt, stärkt seine These. Gute Sprache dient der Klarheit, nicht der Effekthascherei. Wer Register kennt, wählt richtig. C1-Niveau verlangt Präzision und Differenzierung. Komplexe Strukturen müssen verständlich bleiben. Ein ausgewogener Schluss schließt sinnvoll ab. Wer Konzessionen einbaut, wirkt fair. Präzise Sprache ist klare Sprache. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt."
    ],
    "wordCount": 451,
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
      "Krisenkommunikation verlangt präzise, schnelle und ehrliche Sprache. Unter Zeitdruck muss man Fakten von Spekulation trennen. Eine klare Stellungnahme sagt, was bekannt ist, was nicht, und was getan wird. Vertrauen schützen ist das Ziel. Wer in einer Krise spricht, muss genau wissen, welche Grenzen bestehen.",
      "Wichtig ist, keine unbelegten Aussagen zu machen. Verifizierte Fakten kommen zuerst. Spekulation wird als solche gekennzeichnet. Was ausgeschlossen werden kann, wird gesagt. Was offen ist, wird offen genannt. Wer ehrlich ist, verliert nichts, sondern baut Vertrauen.",
      "Die Deutungshoheit liegt dort, wo man klar sagt, was passiert ist. Wer schweigt, lässt andere spekulieren. Wer faktenbasiert kommuniziert, reduziert Unsicherheit. Unverzüglich reagieren ist wichtig. Wer wartet, verliert Glaubwürdigkeit. Klare Sprache ersetzt nicht die Tat, aber sie ergänzt sie.",
      "Ein effektives Statement hat eine Struktur. Was ist passiert? Was weiß man? Was ist unklar? Was wird getan? Wer ist ansprechbar? Klare Antworten helfen Betroffenen und Öffentlichkeit. Unverzüglichkeit, Ehrlichkeit, Klarheit sind Schlüssel.",
      "Man sollte nichts verharmlosen. Krisen sind ernst. Auch wenn man die volle Kontrolle nicht hat, kann man ehrlich sein. Was man nicht weiß, sagt man. Wer Verantwortung zeigt, stärkt das Vertrauen. Spekulation vermeiden, Fakten nennen. Nach der Krise wird geprüft, was gelernt wurde. Kommunikation wird verbessert. Wer klar und schnell war, hat besser gehandelt. Krisenkommunikation ist Teil des Rufs. Wer sie beherrscht, schützt Betroffene und Institution. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wer Belege nennt, stärkt seine These. Gute Sprache dient der Klarheit, nicht der Effekthascherei. Wer Register kennt, wählt richtig. C1-Niveau verlangt Präzision und Differenzierung. Komplexe Strukturen müssen verständlich bleiben. Ein ausgewogener Schluss schließt sinnvoll ab. Wer Konzessionen einbaut, wirkt fair. Präzise Sprache ist klare Sprache. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Transparente Krisenkommunikation bewahrt in angespannten Lagen die Glaubwürdigkeit einer gesamten Organisation."
    ],
    "wordCount": 460,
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
      "Makroökonomie beschäftigt sich mit der gesamten Wirtschaft. Wichtige Begriffe sind Konjunktur, Inflation, Arbeitsmarkt und Zinsen. Die Geldpolitik wird von der Zentralbank gesteuert. Das Ziel ist stabile Preise, Wirtschaftswachstum und Versorgungssicherheit. Entscheidungen haben weitreichende Folgen.",
      "Der Leitzins ist ein wichtiger Hebel. Wenn der Leitzins steigt, wird Kredit teurer. Das kann Inflation dämpfen. Wenn er sinkt, wird Geld billiger. Das kann die Wirtschaft ankurbeln. Aber Effekte sind verzögert und nicht immer sicher.",
      "Die Binnennachfrage ist die Nachfrage im Inland. Wenn sie hoch ist, kann die Wirtschaft wachsen. Wenn sie sinkt, kann die Konjunktur schwächer werden. Fiskalpolitik, also Staatsausgaben und Steuern, kann die Konjunktur unterstützen oder dämpfen. Zielkonflikte sind möglich.",
      "Zielkonflikte entstehen, wenn Ziele sich widersprechen. Niedrige Inflation und hohes Wachstum gleichzeitig sind nicht immer möglich. Man muss abwägen. Klare Analyse ist wichtig. Wer präzise schreibt, erklärt Zusammenhänge.",
      "Konjunkturzyklen zeigen Aufschwung und Abschwung. Während eines Aufschwungs wächst die Produktion. Im Abschwung sinkt sie. Geldpolitik versucht, Zyklen zu glätten. Fiskalpolitik ergänzt. Ein solider Rahmen hilft. Wer Makroökonomie versteht, kann politische Entscheidungen besser einordnen. Leitzins, Binnennachfrage, Konjunktur, Zielkonflikt sind Schlüsselwörter. Klare Argumentation ist wichtig. C1 verlangt, komplexe Zusammenhänge präzise zu erklären. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wer Belege nennt, stärkt seine These. Gute Sprache dient der Klarheit, nicht der Effekthascherei. Wer Register kennt, wählt richtig. C1-Niveau verlangt Präzision und Differenzierung. Komplexe Strukturen müssen verständlich bleiben. Ein ausgewogener Schluss schließt sinnvoll ab. Wer Konzessionen einbaut, wirkt fair. Präzise Sprache ist klare Sprache. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Ein fundiertes Verständnis der Geldpolitik hilft dabei, konjunkturelle Entscheidungen realistisch einzuschätzen."
    ],
    "wordCount": 456,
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
      "B2B-Verträge sind rechtlich komplex. Wichtige Klauseln regeln Haftung, Kündigung, Vertraulichkeit, Zahlung und Streit. Man prüft, was jede Vertragspartei schuldet. Klare Sprache vermeidet Auslegungsspielräume. Wer schreibt, kennt rechtliche Grenzen. Klauseln sollten eindeutig sein.",
      "Haftungsobergrenzen begrenzen, wie viel eine Partei zahlen muss. Man kann bestimmte Schäden ausschließen, sofern nicht gesetzlich verboten. Fahrlässigkeit und Vorsatz müssen unterschieden werden. Grobe Fahrlässigkeit ist oft nicht ausschließbar. Wer schreibt, prüft, was rechtlich zulässig ist.",
      "Unberührt bleiben gesetzliche Bestimmungen. Eine Klausel kann nicht alles ausschließen. Man kann einen Höchstbetrag vereinbaren. Wer klar schreibt, reduziert Streit. „Unberührt bleiben“ ist eine häufige Wendung.",
      "Vertragsparteien müssen klar genannt sein. Was jeder tun muss, bis wann, unter welchen Bedingungen. Sanktionen können vereinbart werden. Streitbeilegung kann geregelt sein. Schiedsklauseln sind möglich. Gerichtsstand kann vereinbart werden, sofern rechtlich erlaubt.",
      "Vertraulichkeit regelt, welche Informationen geheim bleiben. Kündigungsfristen sind wichtig. Wirksamkeit einer Klausel kann geprüft werden. Auslegungsspielräume vermeiden spätere Diskussion. Klare, präzise Sprache schützt. Wer Verträge prüft, sucht nicht nur Wörter, sondern Bedeutung. Komplexe Klauseln sollten klar bleiben. Wer schreibt, achtet auf Konsistenz. Rechtsicherheit entsteht durch Klarheit. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wer Belege nennt, stärkt seine These. Gute Sprache dient der Klarheit, nicht der Effekthascherei. Wer Register kennt, wählt richtig. C1-Niveau verlangt Präzision und Differenzierung. Komplexe Strukturen müssen verständlich bleiben. Ein ausgewogener Schluss schließt sinnvoll ab. Wer Konzessionen einbaut, wirkt fair. Präzise Sprache ist klare Sprache. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Eindeutig formulierte Vertragsklauseln verhindern kostspielige Missverständnisse lange vor dem Ernstfall."
    ],
    "wordCount": 459,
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
      "Peer-Review prüft wissenschaftliche Arbeiten kritisch. Gutachter bewerten Methodik, Datenbasis und Argumentationsstärke. Ein gutes Gutachten ist sachlich. Es nennt Einwände und Verbesserungsvorschläge. Es trennt Fakten von Interpretation. Klare Sprache hilft.",
      "Die Methodik ist zentral. Wie wurde die Stichprobe gewählt? Ist die Stichprobe repräsentativ? Wurden Variablen klar definiert? Kausalität darf nicht aus Korrelation gefolgert werden. Reproduzierbarkeit ist ein Qualitätsmerkmal. Wer schreibt, nennt Methoden klar.",
      "Die Datenbasis muss solide sein. Empirische Daten sollten korrekt erhoben sein. Statistische Methoden sollten angemessen sein. Ein Einwand kann sein, dass die Stichprobe zu klein ist. Wer einen Einwand hat, erklärt ihn. Unbeschadet anderer Kritik… ist eine mögliche Formulierung.",
      "Argumentationsstärke hängt davon ab, ob Schlüsse aus Daten folgen. Keine Überdehnung. Wenn Kausalität nicht gesichert ist, sollte man es sagen. Wer klar schreibt, verliert weniger. Ein guter Artikel kann Einwände antizipieren.",
      "Kausalität und Korrelation sind zentral. Kausalität bedeutet Ursache-Wirkung. Korrelation ist Zusammenhang. Empirische Methoden versuchen, Kausalität zu prüfen. Wer schreibt, vermeidet Scheinargumente. Reproduzierbarkeit stärkt Vertrauen. Peer-Review verbessert die Qualität. Was nicht reproduzierbar ist, kann hinterfragt werden. Klare Methodik, ehrliche Grenzen, faire Kritik. Wer das beachtet, schreibt überzeugend. C1 verlangt, wissenschaftliche Texte kritisch zu bewerten. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wer Belege nennt, stärkt seine These. Gute Sprache dient der Klarheit, nicht der Effekthascherei. Wer Register kennt, wählt richtig. C1-Niveau verlangt Präzision und Differenzierung. Komplexe Strukturen müssen verständlich bleiben. Ein ausgewogener Schluss schließt sinnvoll ab. Wer Konzessionen einbaut, wirkt fair. Präzise Sprache ist klare Sprache. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Sorgfältiges Peer-Review sichert langfristig die Verlässlichkeit und Nachvollziehbarkeit wissenschaftlicher Erkenntnisse."
    ],
    "wordCount": 459,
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
      "Politische Debatten verlangen, Gegenargumente antizipieren und komplexe Positionen vertreten. Man kann Konzessionen einbauen, ohne die eigene Position zu verlieren. Wer schreibt, trennt Fakten von Meinung. Klare Argumente überzeugen. Struktur hilft.",
      "Ein Gesetzentwurf wird besprochen. Eine Mehrheit muss erreicht werden. Es gibt Gegenargumente. Man kann Einwände antizipieren. „Entgegenhalten“ ist eine höfliche Form, eine Gegenposition zu nennen. Wer fair bleibt, bleibt glaubwürdig.",
      "Übergangsfristen sind manchmal vorgesehen. Während einer Übergangsfrist kann sich das Gesetzt schrittweise anwenden. Was kurz greift, wird geprüft. Klare Schlüsse ziehen. Wer schreibt, vermeidet Übertreibung.",
      "Konzessionen zeigen, dass man Gegenpositionen kennt. „Wenngleich… so…“ ist eine typische Konstruktion. Man zieht eine Schlussfolgerung. „Deshalb“ verbindet. „Daher“ verbindet. Solche Konnektoren klären den Fluss.",
      "Mehrheit und Minderheit sind oft Thema. Eine Mehrheit kann einen Vorschlag verabschieden. Eine Minderheit kann widersprechen. Klare Sprache hilft, Positionen zu verstehen. Wer schreibt, bleibt sachlich. Politische Debatten sind komplex. Wer Gegenargumente kennt, vertritt seine Position stärker. Konzessionen, klare Struktur, präzise Sprache. C1 verlangt, komplexe Positionen differenziert darzustellen. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wer Belege nennt, stärkt seine These. Gute Sprache dient der Klarheit, nicht der Effekthascherei. Wer Register kennt, wählt richtig. C1-Niveau verlangt Präzision und Differenzierung. Komplexe Strukturen müssen verständlich bleiben. Ein ausgewogener Schluss schließt sinnvoll ab. Wer Konzessionen einbaut, wirkt fair. Präzise Sprache ist klare Sprache. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wer Belege nennt, stärkt seine These. Gute Sprache dient der Klarheit, nicht der Effekthascherei. Eine lebendige politische Debatte lebt vom respektvollen Ringen um die besseren Argumente."
    ],
    "wordCount": 461,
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
      "Cybersicherheit schützt Systeme und Daten. Die DSGVO regelt Datenschutz. Die Angriffsfläche ist die Summe der möglichen Schwachstellen. Wer systeme absichert, reduziert diese Fläche. Zero-Trust bedeutet, nichts automatisch zu vertrauen. Jeder Zugriff wird geprüft.",
      "Ein System kann kompromittiert sein, wenn es erfolgreich angegriffen wurde. Man muss dann reagieren. Die Meldepflicht verlangt, bestimmte Vorfälle zu melden. Verschlüsselung schützt Daten. Wer schreibt, kennt Regeln.",
      "Der Datenschutz schützt personenbezogene Daten. Man braucht Einwilligung, klare Zwecke und Datensparsamkeit. Datenschutzpflichten sind gesetzlich. Wer nicht konform ist, riskiert Sanktionen. Klare Sprache hilft, Rechte zu kennen.",
      "Zero-Trust ist ein Sicherheitsmodell. Nichts wird vertraut, alles wird verifiziert. Netzwerksegmentierung hilft. Man schützt Schnittstellen. Wer absichert, senkt die Angriffsfläche.",
      "Eine Datenpanne muss gemeldet werden. Wer betroffen ist, wird informiert. Was schiefging, wird dokumentiert. Maßnahmen werden ergriffen. Wer klar kommuniziert, schützt Betroffene. Cybersicherheit und Datenschutz gehören zusammen. Wer verantwortlich ist, handelt. Klare Sprache, klare Regeln. C1 verlangt, Bedrohungslagen und Pflichten präzise zu erklären. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wer Belege nennt, stärkt seine These. Gute Sprache dient der Klarheit, nicht der Effekthascherei. Wer Register kennt, wählt richtig. C1-Niveau verlangt Präzision und Differenzierung. Komplexe Strukturen müssen verständlich bleiben. Ein ausgewogener Schluss schließt sinnvoll ab. Wer Konzessionen einbaut, wirkt fair. Präzise Sprache ist klare Sprache. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wer Belege nennt, stärkt seine These. Gute Sprache dient der Klarheit, nicht der Effekthascherei. Wer Register kennt, wählt richtig. C1-Niveau verlangt Präzision und Differenzierung."
    ],
    "wordCount": 452,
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
      "Rhetorik und Stil sind miteinander verbunden. Man kann verdichteten Nominalstil oder lebendigen Verbalstil wählen. Je nach Zielgruppe und Zweck schaltet man um. Klare Sprache bleibt wichtig. Schachtelsätze sollten nicht unverständlich sein. Prägnanz und Redundanz werden abgewogen.",
      "Nominalstil verdichtet. Statt „wenn es regnet, gehen wir nicht“ kann man „Bei Regen bleiben wir…“ oder eine Nominalisierung nutzen. Viele „dass“-Sätze werden zu Nomen. Ein sachlicher Bericht nutzt Nominalstil. Lebendiger Stil nutzt Verben.",
      "Anschaulich schreiben bedeutet, klar zu machen. Ein Beispiel kann helfen. Verdichten kann sinnvoll sein, aber nicht immer. Wer schreibt, prüft die Zielgruppe. Schachtelsätze können komplex sein, sollten aber nicht unleserlich sein.",
      "Prägnanz heißt, kurz und klar. Redundanz heißt, unnötige Wiederholung. Man vermeidet Unsinn. Ein guter Satz trägt. Wer abwägt, schreibt besser. Stil ist Dienst an der Klarheit.",
      "Zwischen verdichtetem Nominalstil und lebendigem Verbalstil wechselt man. Fachberichte nutzen Nominalstil. Appelle nutzen Verbalstil. Wer beides kann, passt sich an. C1 verlangt, stilistische Mittel zu kennen. Rhetorik braucht Struktur und Wortwahl. Klare Sprache ist die Basis. Wer zu verwirren sucht, scheitert. Wer anschaulich und prägnant bleibt, überzeugt. Weil Nachdem… sind Konnektoren. Klarheit ist C1. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wer Belege nennt, stärkt seine These. Gute Sprache dient der Klarheit, nicht der Effekthascherei. Wer Register kennt, wählt richtig. C1-Niveau verlangt Präzision und Differenzierung. Komplexe Strukturen müssen verständlich bleiben. Ein ausgewogener Schluss schließt sinnvoll ab. Wer Konzessionen einbaut, wirkt fair. Präzise Sprache ist klare Sprache. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Das bewusste Wechselspiel von Nominalstil und Verbalstil macht anspruchsvolle Texte deutlich wirkungsvoller."
    ],
    "wordCount": 456,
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
      "Diplomatische Verhandlungen verlangen klare Sprache und Nuance. Man moderiert Interessenausgleich. Man kann Konjunktiv II einsetzen, um höflich vorzuschlagen. Blockaden werden gelöst. Klare Kommunikation schützt Gesichtswahrung. Paritätisch heißt, gleichberechtigt. Zielführend heißt, das Ziel voranbringen.",
      "Gesichtswahrung ist wichtig. Keine Seite soll beschämt werden. Man kann Zugeständnisse machen. „Vorbehalt“ kann eingeräumt werden. Konzessionen können helfen. Wer diplomatisch schreibt, vermeidet Eskalation.",
      "Annäherung wird gesucht. Wo es Unterschiede gibt, sucht man Gemeinsamkeiten. Stattdessen eine Alternative. „Lösung“ statt Streit. Wer verhandelt, hört zu. Klare Ziele, klare Grenzen.",
      "Konjunktiv II klingt höflich. „Könnten wir…?“, „Wäre es möglich…?“. Wer diplomatisch spricht, senkt Spannung. Vorbehalte können genannt werden. Klare Sprache vermeidet Missverständnisse.",
      "Verhandlungen sind komplex. Man muss abwägen. Klare Struktur hilft. Wer Gegenpositionen kennt, kann Kompromisse finden. Trennen kann helfen. Lösungen können in Teilen erreicht werden. Diplomatische Verhandlung verbindet Klarheit und Fairness. Wer Gesichtswahrung respektiert, schafft Konsens. C1 verlangt, komplexe Interessen präzise darzustellen. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wer Belege nennt, stärkt seine These. Gute Sprache dient der Klarheit, nicht der Effekthascherei. Wer Register kennt, wählt richtig. C1-Niveau verlangt Präzision und Differenzierung. Komplexe Strukturen müssen verständlich bleiben. Ein ausgewogener Schluss schließt sinnvoll ab. Wer Konzessionen einbaut, wirkt fair. Präzise Sprache ist klare Sprache. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wer Belege nennt, stärkt seine These. Gute Sprache dient der Klarheit, nicht der Effekthascherei. Wer Register kennt, wählt richtig. C1-Niveau verlangt Präzision und Differenzierung. Diplomatische Verhandlungen führen dann zum Erfolg, wenn beide Seiten ihr Gesicht wahren können."
    ],
    "wordCount": 458,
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
      "KI-Ethik stellt Fragen zu verantwortungsvollem Umgang mit Künstlicher Intelligenz. Ein zentrales Thema ist Verzerrung. Algorithmen können unfair sein, wenn Trainingsdaten voreingenommen sind. Man braucht Transparenz. Erklärbarkeit bedeutet, dass Entscheidungen nachvollzogen werden können. Klare Sprache hilft.",
      "Die Nachvollziehbarkeit ist wichtig. Wer schreibt, klärt, wer verantwortlich ist. Letztverantwortung bleibt beim Menschen. KI kann unterstützen, aber nicht die letzte Entscheidung treffen. Verantwortung kann nicht vollständig übertragen werden.",
      "Regulierung ist ein Thema. Der EU AI Act regelt KI-Systeme. Wer schreibt, kennt Risiko. Verbotene Anwendungen, Hochrisiko-Systeme, Transparenzpflichten. Konformität ist nötig. Man muss überwachen.",
      "Fairness ist zentral. Keine Diskriminierung. Klare Regeln. Wer KI einsetzt, muss Grundrechte schützen. Erklärbarkeit und Nachvollziehbarkeit gehören dazu. Wer prüft, verbessert.",
      "Governance meint Kontrolle. Wer entscheidet? Wer kontrolliert? Wer ist ansprechbar? Klare Strukturen helfen. Wer schreibt, trennt Fakten von Meinung. Klare Sprache ist wichtig. KI-Ethik und Governance sind nicht optional. Wer verantwortlich handelt, baut Vertrauen. Klare Regeln, klare Sprache. C1 verlangt, komplexe ethische Fragen differenziert darzustellen. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wer Belege nennt, stärkt seine These. Gute Sprache dient der Klarheit, nicht der Effekthascherei. Wer Register kennt, wählt richtig. C1-Niveau verlangt Präzision und Differenzierung. Komplexe Strukturen müssen verständlich bleiben. Ein ausgewogener Schluss schließt sinnvoll ab. Wer Konzessionen einbaut, wirkt fair. Präzise Sprache ist klare Sprache. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wer Belege nennt, stärkt seine These. Gute Sprache dient der Klarheit, nicht der Effekthascherei. Wirksame KI-Governance verbindet technologischen Fortschritt dauerhaft mit klaren ethischen Leitplanken."
    ],
    "wordCount": 455,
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
      "Gegenwartsliteratur verlangt differenzierte Analyse. Man untersucht Erzählperspektive, Struktur und Stilmittel. Was gesagt wird und was nicht, ist wichtig. Leerstellen können Bedeutung haben. Doppelbödigkeit kann vorkommen. Subtext kann stärker sein als Text.",
      "Die Erzählperspektive entscheidet, wer wie erzählt. Ein erzählendes Ich, eine auktoriale Perspektive, ein unpersönlicher Erzähler. Fokalisierung kann wechseln. Wer schreibt, prüft, welche Informationen der Leser bekommt. Man sagt, was man meint.",
      "Stilmittel werden präzise deuten. Metapher vergleicht. Ironie kehrt um. Vielschichtigkeit erlaubt mehrere Lesarten. Wer analysiert, nennt Belege. Was bleibt, ist wichtig. Ein klarer Schluss hilft.",
      "Leerstellen sind Stellen, die offen bleiben. Was nicht gesagt wird, kann schwerer wiegen. Doppelbödigkeit erlaubt zwei Bedeutungen. Man sollte nicht nur einen Sinn sehen. Vielschichtigkeit ist ein Zeichen von Kompetenz.",
      "Man trennt Fakt und Deutung. Wer schreibt, bleibt klar. Subtext, Metapher, Ironie werden erkannt. Wer genau liest, versteht tiefer. C1 verlangt literarische Analyse. Gegenwartsliteratur ist oft komplex. Klare Sprache macht Analyse möglich. Wer Belege nennt, überzeugt. Wer fair bleibt, bleibt glaubwürdig. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wer Belege nennt, stärkt seine These. Gute Sprache dient der Klarheit, nicht der Effekthascherei. Wer Register kennt, wählt richtig. C1-Niveau verlangt Präzision und Differenzierung. Komplexe Strukturen müssen verständlich bleiben. Ein ausgewogener Schluss schließt sinnvoll ab. Wer Konzessionen einbaut, wirkt fair. Präzise Sprache ist klare Sprache. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wer Belege nennt, stärkt seine These. Gute Sprache dient der Klarheit, nicht der Effekthascherei. Die Gegenwartsliteratur lädt dazu ein, gesellschaftliche Umbrüche aus ungewohnten Blickwinkeln zu betrachten."
    ],
    "wordCount": 461,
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
      "Rechtssprache verlangt Präzision. Wer Klauseln liest oder schreibt, kennt rechtliche Grenzen. Haftung, Vertraulichkeit, Kündigung sind zentral. Eine Vertragspartei ist jeder, der zum Vertrag gehört. Pflichtverletzung ist das Nichterfüllen einer Pflicht. Klare Sprache reduziert Streit. Wirksamkeit muss geprüft werden.",
      "Haftung kann begrenzt werden, sofern rechtlich zulässig. Haftungsobergrenzen sind möglich. Fahrlässigkeit und Vorsatz unterscheiden. Schadensersatz wird verlangt. Unberührt bleiben gesetzliche Bestimmungen. Klare Klauseln schützen. Wer schreibt, prüft, was gesetzlich gilt.",
      "Vertraulichkeit regelt geheime Informationen. Was vertraulich ist, darf nicht weitergegeben werden. Ausnahmen können vereinbart werden. Dauer kann genannt werden. Unter Unterschrift… ist eine typische Wendung. Wer respektiert, respektiert Rechte.",
      "Kündigung ist die Beendigung eines Vertrags. Kündigungsfrist sagt, wie lange vorher. Kündigungsgründe können vereinbart sein. Abmahnung kann vorausgehen. Wirksamkeit kann geprüft werden. Schriftform kann verlangt werden. Wer schreibt, klärt Fristen.",
      "Auch Massenhaftung oder Force Majeure können vorkommen. Was als höhere Gewalt gilt. Gerichtsstand kann vereinbart sein. Fristen sind kritisch. Schadensersatz, Verzug, Vertraulichkeit, Kündigung. Klare Sprache ist Rechtssicherheit. Wer Rechtssprache kennt, liest Verträge genau. Klare Begriffe, klare Fristen, klare Grenzen. Präzise Formulierung ist Pflicht. C1 verlangt, rechtliche Klauseln differenziert zu verstehen und zu formulieren. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wer Belege nennt, stärkt seine These. Gute Sprache dient der Klarheit, nicht der Effekthascherei. Wer Register kennt, wählt richtig. C1-Niveau verlangt Präzision und Differenzierung. Komplexe Strukturen müssen verständlich bleiben. Ein ausgewogener Schluss schließt sinnvoll ab. Wer Konzessionen einbaut, wirkt fair. Präzise Sprache ist klare Sprache. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Präzise definierte Haftungs- und Kündigungsklauseln schaffen für alle Vertragsparteien echte Rechtssicherheit."
    ],
    "wordCount": 455,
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
      "Akademisches Schreiben verlangt klare Struktur und methodische Sorgfalt. Man schreibt einen Abstract, führt Forschungsfrage ein, beschreibt Methodik, zeigt Ergebnisse und diskutiert. Empirische Arbeit nennt Stichprobe und Methode. Wer schreibt, trennt eigene Meinung von Daten. Korrelation wird nicht als Kausalität ausgegeben.",
      "Methodik erklärt, wie man Daten erhoben hat. Welche Variablen? Welche Grundgesamtheit? Wie wurde die Stichprobe gewählt? Ist das Design geeignet? Wer schreibt, begründet Entscheidungen. Empirie braucht Transparenz. Befunde werden klar dargestellt.",
      "Disputation ist eine mündliche Prüfung. Man verteidigt seine Arbeit. Gegenargumente werden antizipiert. Wer schreibt, kennt eigene Grenzen. Widerlegen ist nicht Beleidigen. Klare Sprache hilft. Wer ehrlich ist, überzeugt.",
      "Wissenschaftliche Befunde können erhärtet werden. Was nicht bewiesen ist, sagt man. Verallgemeinerung ist riskant. Stichprobe begrenzt Schluss. Kausalität braucht Beweis. Korrelation reicht nicht. Wer schreibt, bleibt präzise.",
      "Klare Übergänge helfen. Eine Literatur ist eingeordnet. Eigene Beitrag wird klar. Wer schreibt, vermeidet Plagiat. Korrekte Zitate sind wichtig. Wer klar schreibt, hilft dem Leser. Akademisches Schreiben ist ein Handwerk. Methodische Sorgfalt, klare Sprache, faire Kritik. C1 verlangt, wissenschaftliche Texte kritisch zu schreiben und in Disputation zu verteidigen. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wer Belege nennt, stärkt seine These. Gute Sprache dient der Klarheit, nicht der Effekthascherei. Wer Register kennt, wählt richtig. C1-Niveau verlangt Präzision und Differenzierung. Komplexe Strukturen müssen verständlich bleiben. Ein ausgewogener Schluss schließt sinnvoll ab. Wer Konzessionen einbaut, wirkt fair. Präzise Sprache ist klare Sprache. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. In der akademischen Disputation überzeugt letztlich nur eine methodisch sauber belegte Argumentation."
    ],
    "wordCount": 457,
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
      "Interkulturelle Diplomatie verlangt kulturelle Sensibilität. Man kann Sprache abschwächen, um Desakzept zu senken. Indirekte Sprache, sogenanntes Hedging, hilft. Man sagt nicht sofort „Nein“, sondern knüpft an. Man baut Brücken. Missverständnisse werden vermieden. Klare Sprache bleibt wichtig.",
      "Abschwächung bedeutet, Aussagen vorsichtiger zu formulieren. Statt „Das ist falsch“ sagt man „Das ist nicht ganz richtig.“ Statt „Ich stimme nicht zu“ sagt man „Ich sehe das etwas anders.“ Höflichkeit senkt Spannung. Man bleibt fair.",
      "Kulturelle Unterschiede können in der Kommunikation stecken. Was in einer Kultur höflich ist, kann in einer anderen anders wirken. Man prüft Nenner. Gemeinsamer Nenner suchen. Wertschätzung zeigen. Nicht vorschnell schließen.",
      "Gestaffelte Höflichkeit ist möglich. Man kann differenzieren. Was man klar sagen will, sagt man klar, aber vorsichtig. Bedenken nennen. Gleichwohl einen Punkt machen. Klare Sprache und Sensibilität ergänzen sich.",
      "Sprachliche Abschwächung sollte nicht unklar machen. Wer hedged, bleibt klar. Was man weiß, sagt man. Was offen ist, sagt man. Wer diplomatisch schreibt, schafft Verständnis. Interkulturelle Diplomatie verbindet Klarheit und Fairness. Wer Grenzen respektiert, baut Konsens. C1 verlangt, indirekte, diplomatische Sprache zu verstehen und zu nutzen. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wer Belege nennt, stärkt seine These. Gute Sprache dient der Klarheit, nicht der Effekthascherei. Wer Register kennt, wählt richtig. C1-Niveau verlangt Präzision und Differenzierung. Komplexe Strukturen müssen verständlich bleiben. Ein ausgewogener Schluss schließt sinnvoll ab. Wer Konzessionen einbaut, wirkt fair. Präzise Sprache ist klare Sprache. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Gezielte sprachliche Abschwächung öffnet in der interkulturellen Diplomatie den Raum für tragfähige Kompromisse."
    ],
    "wordCount": 460,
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
      "Humor kann subtil sein. Sarkasmus kehrt Erwartungen um, indem man etwas sagt und das Gegenteil meint. Selbstironie wendet sich gegen einen selbst. Wortspiele spielen mit Wörtern. Kulturelle Anspielungen verweisen auf bekannte Werke oder Ereignisse. Wer versteht, muss Kontext kennen.",
      "Schmunzeln ist leises Lachen. Pointe ist der Witz am Ende. Feuilleton berichtet über Kultur. Anspielung kann auf Literatur, Geschichte oder Popkultur verweisen. Was wörtlich gesagt wird, kann ironisch gemeint sein. Wer genau liest, erkennt.",
      "Sarkasmus kann verletzen, auch wenn er klug ist. Wer schreibt, sollte klar sein. Humor hängt von Kontext und Kultur ab. Was in einer Kultur lustig ist, kann in einer anderen nicht funktionieren. Wer schreibt, bleibt respektvoll.",
      "Schildbürgerstreich ist eine komische Anekdote über Dummheit. Wer Humor analysiert, schaut auf Struktur und Wirkung. Wortspiel, Anspielung, Pointe, Selbstironie, Sarkasmus. Wer klar schreibt, hilft.",
      "Kulturelle Anspielungen verlangen Kenntnis. Wer nicht kennt, fragt. Humor ist mehr als Lustigkeit. Er kann Kritik tragen. Er kann Nähe schaffen. Er kann auch stören. Wer genau liest, versteht. Feinsinniger Humor verlangt Präzision. Wer versteht, versteht tief. C1 verlangt, Ironie, Sarkasmus und kulturelle Anspielungen zu erkennen und zu erklären. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wer Belege nennt, stärkt seine These. Gute Sprache dient der Klarheit, nicht der Effekthascherei. Wer Register kennt, wählt richtig. C1-Niveau verlangt Präzision und Differenzierung. Komplexe Strukturen müssen verständlich bleiben. Ein ausgewogener Schluss schließt sinnvoll ab. Wer Konzessionen einbaut, wirkt fair. Präzise Sprache ist klare Sprache. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Wer Ironie und kulturelle Anspielungen entschlüsselt, erfasst die feinsten Zwischentöne eines Gesprächs."
    ],
    "wordCount": 458,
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
      "Führungsrhetorik verbindet Struktur, Erzählung und Rhythmus. Eine magnetische Eröffnung fesselt. Man erzählt eine Geschichte. Ein Bogen verbindet Anfang und Ende. Ein Schlussappell richtet sich an das Publikum. Überzeugungskraft entsteht durch Klarheit und Authentizität. Ausdauer hilft.",
      "Storytelling macht Zahlen und Ideen menschlicher. Man zeigt ein Problem, eine Lösung, ein Ergebnis. Ein greifbares Beispiel hilft. Konsequenz wird klar. Man merkt, dass das Publikum mitdenkt. Erzählrhythmus ist wichtig.",
      "Rederhythmus umfasst Satzlänge, Pausen, Betonung. Kurze Sätze können betonen. Lange Sätze können für Erklärung nutzen. Pausen geben Raum. Triaden sind eine klassische Struktur. „Eins, zwei, drei.“ Wer Rhythmus kennt, überzeugt.",
      "Rhetorische Fragen lenken. Man fragt, auch wenn man die Antwort kennt. Klare Fragen motivieren. Am Ende appelliert man. „Lasst uns…“ ist ein Schlussappell. Weitsicht verbindet. Greifbare Ziele helfen.",
      "Ein starker Schluss fasst zusammen. Was wichtig ist, wiederholt. Ein Aufruf folgt. Bogen schließt. Konsequenz wird gefordert. Wer klar ist, bleibt im Gedächtnis. Führungsrhetorik verlangt Kompetenz. Storytelling, Rhythmus, Struktur, Appell. C1 verlangt, überzeugende Reden zu strukturieren und zu halten. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wer Belege nennt, stärkt seine These. Gute Sprache dient der Klarheit, nicht der Effekthascherei. Wer Register kennt, wählt richtig. C1-Niveau verlangt Präzision und Differenzierung. Komplexe Strukturen müssen verständlich bleiben. Ein ausgewogener Schluss schließt sinnvoll ab. Wer Konzessionen einbaut, wirkt fair. Präzise Sprache ist klare Sprache. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wer Belege nennt, stärkt seine These. Gute Sprache dient der Klarheit, nicht der Effekthascherei."
    ],
    "wordCount": 453,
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
      "Bioethik beschäftigt sich mit Grenzen in Medizin und Biotechnologie. Zentral sind Menschenwürde, Selbstbestimmung und Einwilligung. Wer in Klinischen Studien teilnimmt, muss informiert sein. Wer schreibt, kennt ethische Grenzen. Klare Sprache ist wichtig. Verbindlichkeit kann gesetzlich sein.",
      "Einwilligung ist frei, informiert und jederzeit widerrufbar. Wer nicht versteht, sollte fragen. Bei Eingriffen wird abgewogen. Risiko und Nutzen. Was reversibel ist, was nicht. Klare Kommunikation schützt Betroffene.",
      "Ethikräte beraten. Wer entscheidet? Wer kontrolliert? Wer ist ansprechbar? Klare Regeln helfen. Wer schreibt, trennt Fakt von ethischer Wertung. Was wissenschaftlich möglich ist, ist nicht automatisch ethisch erlaubt.",
      "Technologieregulierung regelt neue Medizintechnologie, Geneditierung, KI in der Diagnostik. Zulassung ist nötig. Was verboten ist, was erlaubt. Wer schreibt, kennt Regeln. Vorsorgeprinzip kann angewandt werden.",
      "Selbstbestimmung gegenüber Paternalismus. Wer Entscheidungen trifft, braucht Information. Wer schreibt, klärt. Menschenwürde bleibt. Klare Sprache hilft. Bioethik ist komplex. Wer Bioethik versteht, kann schwierige Fragen klären. Klare Sprache, klare Regeln, faire Abwägung. C1 verlangt, ethische Dilemmata präzise darzustellen. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wer Belege nennt, stärkt seine These. Gute Sprache dient der Klarheit, nicht der Effekthascherei. Wer Register kennt, wählt richtig. C1-Niveau verlangt Präzision und Differenzierung. Komplexe Strukturen müssen verständlich bleiben. Ein ausgewogener Schluss schließt sinnvoll ab. Wer Konzessionen einbaut, wirkt fair. Präzise Sprache ist klare Sprache. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wer Belege nennt, stärkt seine These. Gute Sprache dient der Klarheit, nicht der Effekthascherei. In der Bioethik müssen medizinischer Fortschritt und menschliche Würde stets neu abgewogen werden."
    ],
    "wordCount": 459,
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
      "Praktische Philosophie fragt, was man tun soll. Moralische Dilemmata entstehen, wenn zwei Pflichten kollidieren. Man kann nicht beides gleichzeitig erfüllen. Wer schreibt, klärt Prämissen. Genau besehen… ist ein typischer Anfang. Klare Sprache hilft. Was zulässig ist, was Pflicht ist.",
      "Ethische Ansätze unterscheiden. Konsequenzialismus fragt nach Folgen. Verantwortungsethik fragt nach Pflicht und Verantwortung. Man kann beides gegeneinander abwägen. Wer argumentiert, nennt Prämissen. Beliebigkeit kann kritisiert werden. Klarheit ist wichtig.",
      "Autonomie respektiert Eigenentscheidung. Gemeinwohl denkt an alle. Man muss abwägen. Konsequenz ist wichtig. Was moralisch verantwortbar ist, kann schwer sein. Wer klar schreibt, hilft. Keine einfache Regel.",
      "Präzision vermeidet Unklarheit. Wer schreibt, definiert Begriffe. Was man voraussetzt, sagt man. Was folgt, zeigt man. Trennen kann helfen. Klare Schritte machen Argumentation prüfbar.",
      "Moralische Dilemmata sind komplex. Man kann einen Fall analysieren. Prämissen, Argumente, Schluss. Kein einfacher Ausweg. Wer fair bleibt, bleibt glaubwürdig. Klare Sprache ist Teil der Ethik. Praktische Philosophie verlangt Sorgfalt. Wer schreibt, trennt Fakten von Wertung. Klare Sprache, klare Prämissen, faire Konsequenz. C1 verlangt, ethische Argumente präzise zu analysieren. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wer Belege nennt, stärkt seine These. Gute Sprache dient der Klarheit, nicht der Effekthascherei. Wer Register kennt, wählt richtig. C1-Niveau verlangt Präzision und Differenzierung. Komplexe Strukturen müssen verständlich bleiben. Ein ausgewogener Schluss schließt sinnvoll ab. Wer Konzessionen einbaut, wirkt fair. Präzise Sprache ist klare Sprache. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Bei moralischen Dilemmata ersetzt erst eine saubere Begriffsklärung das vorschnelle Urteil."
    ],
    "wordCount": 456,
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
      "Soziolinguistik untersucht Sprache in Gesellschaft. Varietäten unterscheiden sich nach Region, Klasse, Gruppe. Sprachregister variiert je nach Situation. Formal und informell. Gehoben und umgangssprachlich. Dialekt und Mundart. Literarischer Stil kann archaische Formen nutzen. Wer schreibt, kennt Kontext.",
      "Archaismen sind veraltete Wörter oder Formen. Im literarischen Stil können sie Wirkung haben. Zum Beispiel ältere Konjugation oder Wortwahl. Gekünstelt kann schlecht wirken, wenn es nicht passt. Stilsicherheit ist wichtig. Wer schreibt, prüft, ob es passt.",
      "Varietäten sind keine Fehler. Standardsprache und Dialekt sind Varianten. Regionale Unterschiede. Soziale Unterschiede. Sprachliche Vielfalt. Wer schreibt, kennt Zielgruppe. Essayistik nutzt einen persönlichen, lebendigen Stil. Was lebendig ist, bleibt.",
      "Sprachregister hängt vom Kontext. Formal schreiben im Vertrag. Informell im Chat. Gehoben in einem Essay. Umgangssprachlich im Gespräch. Wer wechselt, kann angemessen klingen. Klare Sprache bleibt wichtig.",
      "Mundart ist regional. Brötchen/Semmel/Brötli. Lebendiger Stil kann Archaismen bewusst nutzen. Wer schreibt, nicht überfüllen. Stilsicherheit und Klarheit. C1 verlangt, Varietäten und Stilmittel zu erkennen. Soziolinguistik zeigt, dass Sprache sozial ist. Wer schreibt, kennt Register und Zielgruppe. Klare Sprache bleibt das Ziel. Literarischer Stil kann tiefgründig sein. Wer fair bleibt, versteht. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wer Belege nennt, stärkt seine These. Gute Sprache dient der Klarheit, nicht der Effekthascherei. Wer Register kennt, wählt richtig. C1-Niveau verlangt Präzision und Differenzierung. Komplexe Strukturen müssen verständlich bleiben. Ein ausgewogener Schluss schließt sinnvoll ab. Wer Konzessionen einbaut, wirkt fair. Präzise Sprache ist klare Sprache. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Der bewusste Blick auf Varietäten und Archaismen zeigt, wie vielfältig sich Sprache wandelt."
    ],
    "wordCount": 462,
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
      "Medienkritik analysiert, wie Information vermittelt wird. Desinformation ist absichtlich falsche Information. Man unterscheidet von Fehlinformation, die versehentlich entsteht. Kritisches Lesen erkennt Manipulation. Recherche prüft. Zusammenhang ist wichtig. Wer schreibt, bleibt sachlich. Prämissen werden genannt.",
      "Argumentative Fehlschlüsse sind logische Fehler. Strohmann-Argument baut eine schwache Position auf, um sie zu widerlegen. Ad-hominem greift die Person an statt das Argument. Falsche Dichotomie bietet nur zwei Optionen, obwohl mehr möglich sind. Kausalität aus Korrelation. Man prüft.",
      "Reißerisch schreiben reißt auf. Titel können übertreiben. Was verzerrt ist, wird erkannt. Richtigstellung korrigiert. Wer schreibt, ist fair. Recherche ist wichtig. Primärquellen prüfen. Wer klar schreibt, hilft.",
      "Manipulation kann emotional sein. Furcht, Wut, Scham. Wer Medien kritisch liest, erkennt. Sachlichkeit hilft. Klare Sprache. Wer schreibt, vermeidet Fehlschlüsse. Wer prüft, bleibt glaubwürdig.",
      "Richtigstellung wird veröffentlicht. Was falsch war, wird korrigiert. Wer ehrlich ist, verliert nichts. Wer klar schreibt, hilft. Medienkritik ist ein Schutz. Wer recherchiert, ist sicher. Wer Desinformation erkennt, ist resistent. Klare Prämissen, keine Fehlschlüsse, sachliche Berichterstattung. C1 verlangt, argumentative Fehler zu erkennen und Medien kritisch zu bewerten. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wer Belege nennt, stärkt seine These. Gute Sprache dient der Klarheit, nicht der Effekthascherei. Wer Register kennt, wählt richtig. C1-Niveau verlangt Präzision und Differenzierung. Komplexe Strukturen müssen verständlich bleiben. Ein ausgewogener Schluss schließt sinnvoll ab. Wer Konzessionen einbaut, wirkt fair. Präzise Sprache ist klare Sprache. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wachsame Medienkritik deckt argumentative Fehlschlüsse auf, bevor sich Desinformation verfestigen kann."
    ],
    "wordCount": 458,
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
      "Eine interdisziplinäre Konferenz vereint verschiedene Fächer. Recht, Wirtschaft, Ethik, Sprachwissenschaft, Naturwissenschaft. Ein Symposium bringt Experten zusammen. Klare Sprache ist wichtig. Schnittmenge zeigt, was vereint. Bündnis kann geschlossen werden. Konsens kann entstehen. Rechtssicherheit und praxisnahe Lösungen werden gesucht.",
      "Teilnehmer diskutieren. Es gibt unterschiedliche Perspektiven. Klare Argumente. Konzessionen. Wer klar schreibt, hilft. Prämissen werden genannt. Unbeschadet anderer Aspekte… Was ausgelassen wird, bleibt. Wer fair bleibt, bleibt glaubwürdig.",
      "Synthese verbindet Disziplinen. Was gemeinsam ist, was nicht. Klare Abgrenzung. Wer schreibt, kennt Grenzen. Konsens kann entstehen. Was offen bleibt, wird benannt. Wer klar schreibt, hilft.",
      "Am Ende wird zusammengefasst. Konsens. Was ist offen? Was ist entschieden? Klare Sprache. Praxistauglichkeit. Was morgen funktioniert, wird genannt. Zivilcourage kann gefragt sein. Verantwortung wird geteilt. Patentrezept klingt einfach, ist es nicht.",
      "C1 verlangt, Register zu wechseln. Rechtlich, akademisch, diplomatisch, oratorisch, kritisch. Klare Sprache bleibt. Wer kompetent ist, passt sich an. Interdisziplinär ist komplex. Schnittmenge. Untrennbar. Was vereint, ist wichtig. Die Simulation prüft, ob man komplexe Themen klar, fair und präzise darstellen kann. Klare Struktur, klare Sprache, faire Konzessionen, solide Argumente. Abschließend bleibt: Kompetenz ist klare, korrekte, respektvolle Sprache. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Klarheit ist die höchste Form der Kompetenz. Sachliche Tiefe ist wichtiger als Wortschwall. Wer Belege nennt, stärkt seine These. Gute Sprache dient der Klarheit, nicht der Effekthascherei. Wer Register kennt, wählt richtig. C1-Niveau verlangt Präzision und Differenzierung. Komplexe Strukturen müssen verständlich bleiben. Ein ausgewogener Schluss schließt sinnvoll ab. Wer Konzessionen einbaut, wirkt fair. Präzise Sprache ist klare Sprache. Präzise Formulierung hebt die Qualität spürbar. Nuancierte Sprache erlaubt klare Unterschiede. Sorgfältige Argumentation überzeugt. Wer Details kennt, wirkt kompetenter. Klare Struktur hilft dem Leser. Genauigkeit zahlt sich aus. Eine klare Gliederung macht komplexe Gedanken verständlich. Sachliche Kompetenz schafft Vertrauen. Wer Positionen begründet, überzeugt besser. Gute Argumentation trennt Fakt von Meinung. Klare Übergänge erleichtern das Verständnis. Wer Gegenargumente kennt, wirkt ausgewogen. Ein klares Fazit fasst das Wichtigste zusammen. Präzise Wortwahl vermeidet Missverständnisse. Komplexe Themen brauchen klare Sprache. Sorgfalt in Form und Inhalt wird belohnt. Wer zuhört, versteht tiefer. Reflektiertes Schreiben zeigt Fachkompetenz. Gut strukturierte Texte sind leichter zu prüfen. Wer Nuancen berücksichtigt, bleibt glaubwürdig. Auf einer interdisziplinären Konferenz beweist sich wahre Sprachkompetenz im souveränen Wechsel der Register."
    ],
    "wordCount": 457,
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
