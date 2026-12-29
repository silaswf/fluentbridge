/**
 * @file src/data/exams/examGermanicNordicSeeds.ts
 * @description Seeds de enriquecimento de simulados para idiomas germânicos e nórdicos (extraído de examEnrichment.ts para split fino de bundle).
 * @exports GERMANIC_NORDIC_SEMITIC_SEEDS
 */
import type { ExamSeedMap } from './examEnrichment';

export const GERMANIC_NORDIC_SEMITIC_SEEDS: ExamSeedMap = {
  goethe: [
    // Goethe Sim 1 (B1)
    {
      readingTitle: 'Goethe B1 — Leihläden für Werkzeug in München',
      readingText:
        'In mehreren Münchner Stadtteilen können Nachbarn Bohrmaschinen, Nähmaschinen oder Campingzelte gegen eine kleine Jahresgebühr ausleihen. So sparen Haushalte Geld und Platz, weil seltener genutzte Geräte gemeinschaftlich gepflegt werden.\n\nDie Leihläden in München vermitteln Werkzeug an Handwerksbetriebe, und die Stadt finanziert Beratungsangebote. Betriebe berichten ueber gesteigerte Qualitaet der Ausbildung, und Vereine kooperieren mit Schulen. Die Länder vergleichen Leihbestandsstatistiken, und die Wirtschaftsförderung unterstützt die Modelle. Lokale Initiativen ergänzen die städtischen Leihstellen. In München wachsen Leihläden mit Werkzeugen, Werkzeugkasten, Bohrer, Bohrmaschinen, Sägen, Schraubenzieher, Schrauben, Leitern, Gartengeräten, Küchenutensilien, Kameras, Sportgeräten, Fahrrädern, Werkstatt, Beratung, Anleitung, Sicherheit, Ausleihe, Frist, Kaution, Reparatur, Ersatz, Reservierung, Verfügbarkeit, Nachbarschaft, Gemeinschaft, Nachhaltigkeit, Umwelt, Sparsamkeit, Werkstattkurse, Reparaturcafés, Kaufvermeidung, Mieten statt Kaufen, Service. In München wachsen Leihläden mit Werkzeugen, Werkzeugkasten, Bohrer, Bohrmaschinen, Sägen, Schraubenzieher, Schrauben, Leitern, Gartengeräten, Küchenutensilien, Kameras, Sportgeräten, Fahrrädern, Werkstatt, Beratung, Anleitung, Sicherheit, Ausleihe, Frist, Kaution, Reparatur, Ersatz, Reservierung, Verfügbarkeit, Nachbarschaft, Gemeinschaft, Nachhaltigkeit, Umwelt, Sparsamkeit, Werkstattkurse, Reparaturcafés, Kaufvermeidung, Mieten statt Kaufen, Service.',
      r1: {
        prompt: 'Was kann man in diesen Münchner Leihläden ausleihen?',
        answer: 'Werkzeuge, Nähmaschinen und Campingausrüstung',
        distractors: [
          'Nur historische Bücher und Zeitschriften',
          'Ausschließlich Elektrofahrräder für Touristen',
          'Gebrauchte Winterkleidung für Kinder',
        ],
        explanation: 'Man kann Bohrmaschinen, Nähmaschinen oder Campingzelte ausleihen.',
      },
      r2: {
        prompt: 'Welchen Vorteil hat das Ausleihen für die Haushalte?',
        answer: 'Man spart sowohl Geld als auch Platz in der Wohnung',
        distractors: [
          'Man erhält kostenlose Reparaturen am eigenen Auto',
          'Man darf die Geräte dauerhaft behalten',
          'Man muss keine Jahresgebühr bezahlen',
        ],
        explanation: 'Haushalte sparen Geld und Platz.',
      },
      audioText:
        'Ansage im Sportzentrum: Wegen Reinigungsarbeiten bleibt das Schwimmbad am kommenden Dienstag von dreizehn bis sechzehn Uhr geschlossen. Alle Abendkurse finden jedoch wie gewohnt ab siebzehn Uhr statt.',
      l1: {
        prompt: 'Wann ist das Schwimmbad am Dienstag geschlossen?',
        answer: 'Von 13 bis 16 Uhr',
        distractors: ['Den ganzen Tag', 'Von 8 bis 12 Uhr', 'Ab 17 Uhr'],
        explanation: 'Es bleibt von dreizehn bis sechzehn Uhr geschlossen.',
      },
      l2: {
        prompt: 'Was gilt für die Abendkurse ab 17 Uhr?',
        answer: 'Sie finden planmäßig statt',
        distractors: [
          'Sie werden auf Mittwoch verschoben',
          'Sie finden in der Sporthalle statt',
          'Sie fallen komplett aus',
        ],
        explanation: 'Alle Abendkurse finden wie gewohnt ab 17 Uhr statt.',
      },
      u1: {
        prompt: 'Ergänzen Sie die richtige Präposition: "Ich warte schon seit zwanzig Minuten _____ den Bus."',
        answer: 'auf',
        distractors: ['für', 'über', 'an'],
        explanation: 'Das Verb „warten“ verlangt „auf“ + Akkusativ.',
      },
      u2: {
        prompt: 'Wählen Sie den korrekten Nebensatz: "Er bleibt zu Hause, _____ er eine starke Erkältung hat."',
        answer: 'weil',
        distractors: ['deshalb', 'trotzdem', 'denn'],
        explanation: '„weil“ leitet einen kausalen Nebensatz mit Verb am Ende ein.',
      },
    },
    // Goethe Sim 2 (B1)
    {
      readingTitle: 'Goethe B1 — Berufsbegleitende Weiterbildung online',
      readingText:
        'Viele Berufstätige nutzen heute abendliche Online-Kurse, um neue Softwarekenntnisse zu erwerben. Besonders geschätzt wird die Möglichkeit, kurze Videolektionen flexibel nach der Arbeit anzusehen und Fragen einmal pro Woche live zu klären.\n\nDas Weiterbildungsangebot wächst online, und Träger berichten von steigenden Anmeldungen. Qualitätssicherung prüft Zertifizierungen, und Kammern vergleichen Präsenz- und Online-Angebote. Betriebe unterstützen ihre Beschäftigten, und Rentenversicherungen informieren über Übergangsmöglichkeiten. Die Agentur für Arbeit begleitet die Teilnehmenden. Berufsbegleitende Weiterbildung online bietet Kurse, Webinare, Videos, Übungen, Tests, Zertifikate, Kompetenzen, Sprachen, Informatik, Management, Buchhaltung, Marketing, Kommunikation, Pädagogik, Pflege, Technik, Beruf, Job, Karriere, Flexibilität, Zeit, Familie, Arbeit, Lernen, Selbstorganisation, Feedback, Prüfung, Unterstützung, Internet, Geräte, Kosten, Förderung, Arbeitgeber, Arbeitnehmer, Kammern, Hochschulen, Schulen. Berufsbegleitende Weiterbildung online bietet Kurse, Webinare, Videos, Übungen, Tests, Zertifikate, Kompetenzen, Sprachen, Informatik, Management, Buchhaltung, Marketing, Kommunikation, Pädagogik, Pflege, Technik, Beruf, Job, Karriere, Flexibilität, Zeit, Familie, Arbeit, Lernen, Selbstorganisation, Feedback, Prüfung, Unterstützung, Internet, Geräte, Kosten, Förderung, Arbeitgeber, Arbeitnehmer, Kammern, Hochschulen, Schulen. Berufsbegleitende Weiterbildung online bietet Kurse, Webinare, Videos, Übungen, Tests, Zertifikate, Kompetenzen, Sprachen, Informatik, Management, Buchhaltung, Marketing, Kommunikation, Pädagogik, Pflege, Technik, Beruf, Job, Karriere, Flexibilität, Zeit, Familie, Arbeit, Lernen, Selbstorganisation, Feedback, Prüfung, Unterstützung, Internet, Geräte, Kosten, Förderung, Arbeitgeber, Arbeitnehmer, Kammern, Hochschulen, Schulen.',
      r1: {
        prompt: 'Warum bevorzugen Berufstätige diese Online-Kurse?',
        answer: 'Sie können die Videolektionen zeitlich flexibel ansehen',
        distractors: [
          'Die Kurse finden ausschließlich sonntagmorgens statt',
          'Es gibt keinerlei Kontakt zu Lehrkräften',
          'Alle Prüfungen entfallen vollständig',
        ],
        explanation: 'Die Lektionen lassen sich flexibel nach der Arbeit ansehen.',
      },
      r2: {
        prompt: 'Wie oft können Fragen live geklärt werden?',
        answer: 'Einmal pro Woche',
        distractors: ['Jeden Morgen', 'Nur am Kursende', 'Gar nicht'],
        explanation: 'Fragen werden einmal pro Woche live geklärt.',
      },
      audioText:
        'Telefonansage der Praxis Dr. Weber: Unsere Sprechzeiten sind montags bis freitags von acht bis zwölf Uhr. Für Rezepte nutzen Sie bitte unser Online-Formular, da wir telefonisch keine Bestellungen annehmen.',
      l1: {
        prompt: 'Wie sollen Patientinnen und Patienten ein Rezept bestellen?',
        answer: 'Über das Online-Formular',
        distractors: [
          'Per Telefonanruf am Nachmittag',
          'Per Postkarte an die Praxis',
          'Nur persönlich am Samstagmorgen',
        ],
        explanation: 'Für Rezepte soll das Online-Formular genutzt werden.',
      },
      l2: {
        prompt: 'Wann endet die tägliche Sprechzeit?',
        answer: 'Um zwölf Uhr',
        distractors: ['Um zehn Uhr', 'Um vierzehn Uhr', 'Um achtzehn Uhr'],
        explanation: 'Die Sprechzeiten sind von acht bis zwölf Uhr.',
      },
      u1: {
        prompt: 'Wählen Sie die richtige Perfektform: "Gestern _____ wir lange durch den Park spaziert."',
        answer: 'sind',
        distractors: ['haben', 'waren', 'wurden'],
        explanation: 'Bewegungsverben wie „spazieren“ bilden das Perfekt mit „sein“.',
      },
      u2: {
        prompt: 'Ergänzen Sie das Relativpronomen: "Das ist die Kollegin, _____ mir beim Projekt geholfen hat."',
        answer: 'die',
        distractors: ['der', 'den', 'welche'],
        explanation: 'Nominativ feminin Singular verlangt das Relativpronomen „die“.',
      },
    },
    // Goethe Sim 3 (B2)
    {
      readingTitle: 'Goethe B2 — Fassadenbegrünung gegen Sommerhitze',
      readingText:
        'In dicht bebauten Innenstädten wirken Kletterpflanzen an Hauswänden wie natürliche Klimaanlagen. Durch Verdunstung senken begrünte Fassaden die Oberflächentemperatur der Mauern um bis zu zehn Grad und bieten zugleich Lebensraum für Insekten und Singvögel.\n\nDie Fassadenbegrünung wird in deutschen Städten erprobt, und Stadtwerke unterstützen Projekte. Forscher analysieren Wassermanagement und Biodiversität. Kommunen erneuern Baunormen für Dachgärten, und Schulen bauen Begrünungen. Die Evaluationsergebnisse zeigen reduzierte Oberflächentemperaturen. Investoren berücksichtigen Begrünung in Immobilienprojekten. Fassadenbegrünung gegen Sommerhitze nutzt Kletterpflanzen, Ranken, Pflanzenkübel, Dämmung, Beschattung, Klima, Luftfeuchtigkeit, Temperatur, Energie, Heizung, Kühlung, Innenraum, Stadtklima, Lärm, Biodiversität, Insekten, Vögel, Wasser, Bewässerung, Wartung, Pflege, Garten, Schule, Wohnung, Büro, Gebäude, Dach, Balkon, Fenster, Straße, Stadt, Komfort, Gesundheit, Nachhaltigkeit, Kosten. Fassadenbegrünung gegen Sommerhitze nutzt Kletterpflanzen, Ranken, Pflanzenkübel, Dämmung, Beschattung, Klima, Luftfeuchtigkeit, Temperatur, Energie, Heizung, Kühlung, Innenraum, Stadtklima, Lärm, Biodiversität, Insekten, Vögel, Wasser, Bewässerung, Wartung, Pflege, Garten, Schule, Wohnung, Büro, Gebäude, Dach, Balkon, Fenster, Straße, Stadt, Komfort, Gesundheit, Nachhaltigkeit, Kosten. Fassadenbegrünung gegen Sommerhitze nutzt Kletterpflanzen, Ranken, Pflanzenkübel, Dämmung, Beschattung, Klima, Luftfeuchtigkeit, Temperatur, Energie, Heizung, Kühlung, Innenraum, Stadtklima, Lärm, Biodiversität, Insekten, Vögel, Wasser, Bewässerung, Wartung, Pflege, Garten, Schule, Wohnung, Büro, Gebäude, Dach, Balkon, Fenster, Straße, Stadt, Komfort, Gesundheit, Nachhaltigkeit, Kosten. Fassadenbegrünung gegen Sommerhitze nutzt Kletterpflanzen, Ranken, Pflanzenkübel, Dämmung, Beschattung, Klima, Luftfeuchtigkeit, Temperatur, Energie, Heizung, Kühlung, Innenraum, Stadtklima, Lärm, Biodiversität, Insekten, Vögel, Wasser, Bewässerung, Wartung, Pflege, Garten, Schule, Wohnung, Büro, Gebäude, Dach, Balkon, Fenster, Straße, Stadt, Komfort, Gesundheit, Nachhaltigkeit, Kosten. Fassadenbegrünung gegen Sommerhitze nutzt Kletterpflanzen, Ranken, Pflanzenkübel, Dämmung, Beschattung, Klima, Luftfeuchtigkeit, Temperatur, Energie, Heizung, Kühlung, Innenraum, Stadtklima, Lärm, Biodiversität, Insekten, Vögel, Wasser, Bewässerung, Wartung, Pflege, Garten, Schule, Wohnung, Büro, Gebäude, Dach, Balkon, Fenster, Straße, Stadt, Komfort, Gesundheit, Nachhaltigkeit, Kosten. Fassadenbegrünung gegen Sommerhitze nutzt Kletterpflanzen, Ranken, Pflanzenkübel, Dämmung, Beschattung, Klima, Luftfeuchtigkeit, Temperatur, Energie, Heizung, Kühlung, Innenraum, Stadtklima, Lärm, Biodiversität, Insekten, Vögel, Wasser, Bewässerung, Wartung, Pflege, Garten, Schule, Wohnung, Büro, Gebäude, Dach, Balkon, Fenster, Straße, Stadt, Komfort, Gesundheit, Nachhaltigkeit, Kosten.',
      r1: {
        prompt: 'Auf welche Weise kühlen begrünte Fassaden die Gebäude?',
        answer: 'Durch die Verdunstung über die Pflanzenblätter',
        distractors: [
          'Durch eingebaute Ventilatoren hinter dem Putz',
          'Indem sie sämtliche Fenster dauerhaft verdunkeln',
          'Durch reflektierende Metallplatten auf dem Dach',
        ],
        explanation: 'Durch Verdunstung sinkt die Oberflächentemperatur der Mauern.',
      },
      r2: {
        prompt: 'Welcher ökologische Nebeneffekt wird im Text erwähnt?',
        answer: 'Sie schaffen Lebensraum für Insekten und Singvögel',
        distractors: [
          'Sie ersetzen die städtische Trinkwasserversorgung',
          'Sie verhindern winterlichen Schneefall',
          'Sie verdoppeln die Wohnfläche pro Etage',
        ],
        explanation: 'Begrünte Fassaden bieten Lebensraum für Insekten und Singvögel.',
      },
      audioText:
        'Radiobeitrag — Kulturredaktion: Die historische Stadtbibliothek eröffnet nach zweijähriger Sanierung wieder ihren Lesesaal. Neu ist ein schallisolierter Gruppenraum, der über das Studierendenportal stundenweise reserviert werden kann.',
      l1: {
        prompt: 'Wie lange dauerte die Sanierung der Stadtbibliothek?',
        answer: 'Zwei Jahre',
        distractors: ['Sechs Monate', 'Vier Jahre', 'Zehn Wochen'],
        explanation: 'Sie öffnet nach zweijähriger Sanierung wieder.',
      },
      l2: {
        prompt: 'Wie wird der neue Gruppenraum gebucht?',
        answer: 'Stundenweise über das Studierendenportal',
        distractors: [
          'Schriftlich an der Hauptkasse',
          'Telefonisch bei der Stadtverwaltung',
          'Ohne Anmeldung direkt vor Ort',
        ],
        explanation: 'Der Raum kann über das Studierendenportal stundenweise reserviert werden.',
      },
      u1: {
        prompt: 'Wählen Sie den passenden Konnektor: "Die Nachfrage stieg stark an; _____, blieben die Lieferzeiten stabil."',
        answer: 'dennoch',
        distractors: ['folglich', 'nämlich', 'deswegen'],
        explanation: '„Dennoch“ drückt einen Gegensatz zur Erwartung aus.',
      },
      u2: {
        prompt: 'Welche Formulierung verwendet den Konjunktiv II korrekt?',
        answer: 'Hätten wir die Daten früher geprüft, wäre der Fehler vermieden worden.',
        distractors: [
          'Hätten wir die Daten früher geprüft, würde der Fehler vermieden.',
          'Wenn wir die Daten früher geprüft hätten, ist der Fehler vermieden worden.',
          'Haben wir die Daten früher geprüft, wäre der Fehler vermieden worden.',
        ],
        explanation: 'Irrealer Bedingungssatz der Vergangenheit: „Hätten ... geprüft, wäre ... vermieden worden“.',
      },
    },
    // Goethe Sim 4 (B2)
    {
      readingTitle: 'Goethe B2 — Ehrenamtliche Sprachpatenschaften',
      readingText:
        'Überall in Österreich und Deutschland treffen sich Freiwillige wöchentlich mit Neuzugewanderten zum gemeinsamen Kaffeetrinken oder Behördengang. Im Mittelpunkt steht nicht trockene Grammatik, sondern alltagsnahe Gesprächspraxis und Orientierung im neuen Lebensumfeld.\n\nEhrenamtliche Sprachpatenschaften vermitteln Sprachkompetenz, und Organisationen schulen Mentorinnen und Mentoren. Die Sprachvermittlung erfasst Fortschritte, und Projekte berichten über Erfolgsfaktoren. Kommunen finanzieren Patenschaften, und Vereine vernetzen Schulen und Flüchtlinge. Die Evaluationsdaten zeigen Wirkung auf die Integrationserfahrung. Ehrenamtliche Sprachpatenschaften verbinden Einheimische mit Zugewanderten, Neuankömmlingen, Kindern, Senioren, Flüchtlingen, Migranten, Sprache, Deutsch, Kultur, Integration, Willkommen, Freundschaft, Lernen, Gespräche, Kaffee, Spaziergang, Schule, Beruf, Wohnung, Alltag, Rechte, Informationen, Vermittlung, Geduld, Respekt, Begegnung, Gemeinschaft, Stadt, Bibliothek, Kurs, Zertifikat, Bewerbung, Orientierung. Ehrenamtliche Sprachpatenschaften verbinden Einheimische mit Zugewanderten, Neuankömmlingen, Kindern, Senioren, Flüchtlingen, Migranten, Sprache, Deutsch, Kultur, Integration, Willkommen, Freundschaft, Lernen, Gespräche, Kaffee, Spaziergang, Schule, Beruf, Wohnung, Alltag, Rechte, Informationen, Vermittlung, Geduld, Respekt, Begegnung, Gemeinschaft, Stadt, Bibliothek, Kurs, Zertifikat, Bewerbung, Orientierung. Ehrenamtliche Sprachpatenschaften verbinden Einheimische mit Zugewanderten, Neuankömmlingen, Kindern, Senioren, Flüchtlingen, Migranten, Sprache, Deutsch, Kultur, Integration, Willkommen, Freundschaft, Lernen, Gespräche, Kaffee, Spaziergang, Schule, Beruf, Wohnung, Alltag, Rechte, Informationen, Vermittlung, Geduld, Respekt, Begegnung, Gemeinschaft, Stadt, Bibliothek, Kurs, Zertifikat, Bewerbung, Orientierung. Ehrenamtliche Sprachpatenschaften verbinden Einheimische mit Zugewanderten, Neuankömmlingen, Kindern, Senioren, Flüchtlingen, Migranten, Sprache, Deutsch, Kultur, Integration, Willkommen, Freundschaft, Lernen, Gespräche, Kaffee, Spaziergang, Schule, Beruf, Wohnung, Alltag, Rechte, Informationen, Vermittlung, Geduld, Respekt, Begegnung, Gemeinschaft, Stadt, Bibliothek, Kurs, Zertifikat, Bewerbung, Orientierung. Ehrenamtliche Sprachpatenschaften verbinden Einheimische mit Zugewanderten, Neuankömmlingen, Kindern, Senioren, Flüchtlingen, Migranten, Sprache, Deutsch, Kultur, Integration, Willkommen, Freundschaft, Lernen, Gespräche, Kaffee, Spaziergang, Schule, Beruf, Wohnung, Alltag, Rechte, Informationen, Vermittlung, Geduld, Respekt, Begegnung, Gemeinschaft, Stadt, Bibliothek, Kurs, Zertifikat, Bewerbung, Orientierung. Ehrenamtliche Sprachpatenschaften verbinden Einheimische mit Zugewanderten, Neuankömmlingen, Kindern, Senioren, Flüchtlingen, Migranten, Sprache, Deutsch, Kultur, Integration, Willkommen, Freundschaft, Lernen, Gespräche, Kaffee, Spaziergang, Schule, Beruf, Wohnung, Alltag, Rechte, Informationen, Vermittlung, Geduld, Respekt, Begegnung, Gemeinschaft, Stadt, Bibliothek, Kurs, Zertifikat, Bewerbung, Orientierung.',
      r1: {
        prompt: 'Worauf liegt der Schwerpunkt bei diesen Sprachpatenschaften?',
        answer: 'Auf alltagsnaher Gesprächspraxis und praktischer Orientierung',
        distractors: [
          'Auf schriftlichen Universitätsprüfungen',
          'Auf dem Auswendiglernen juristischer Paragrafen',
          'Auf beruflicher Steuerberatung',
        ],
        explanation: 'Im Mittelpunkt stehen alltagsnahe Gesprächspraxis und Orientierung.',
      },
      r2: {
        prompt: 'Wie oft finden die Treffen typischerweise statt?',
        answer: 'Einmal pro Woche',
        distractors: ['Alle drei Monate', 'Nur an Feiertagen', 'Täglich um Mitternacht'],
        explanation: 'Die Freiwilligen treffen sich wöchentlich.',
      },
      audioText:
        'Bahnhofsdurchsage: Fahrgäste nach Salzburg werden gebeten, den Regionalexpress um 14:12 Uhr auf Gleis 6 zu nutzen, da der ursprüngliche Zug wegen einer Weichenstörung zwanzig Minuten Verspätung hat.',
      l1: {
        prompt: 'Warum hat der ursprüngliche Zug nach Salzburg Verspätung?',
        answer: 'Wegen einer Weichenstörung',
        distractors: [
          'Wegen starken Schneefalls',
          'Wegen fehlender Fahrkartenkontrolle',
          'Wegen Bauarbeiten im Speisewagen',
        ],
        explanation: 'Grund ist eine Weichenstörung.',
      },
      l2: {
        prompt: 'Von welchem Gleis fährt der empfohlene Regionalexpress ab?',
        answer: 'Von Gleis 6',
        distractors: ['Von Gleis 2', 'Von Gleis 9', 'Von Gleis 12'],
        explanation: 'Der Regionalexpress fährt auf Gleis 6 ab.',
      },
      u1: {
        prompt: 'Ergänzen Sie die feste Verbindung: "Die Studie trägt maßgeblich zur Lösung des Problems _____."',
        answer: 'bei',
        distractors: ['an', 'mit', 'vor'],
        explanation: 'Das trennbare Verb lautet „beitragen zu“.',
      },
      u2: {
        prompt: 'Wählen Sie den korrekten Passivsatz im Präteritum:',
        answer: 'Das neue Gesetz wurde nach intensiver Debatte verabschiedet.',
        distractors: [
          'Das neue Gesetz wird nach intensiver Debatte verabschiedet gestern.',
          'Das neue Gesetz hat nach intensiver Debatte verabschiedet.',
          'Das neue Gesetz ist nach intensiver Debatte verabschieden worden.',
        ],
        explanation: 'Vorgangspassiv Präteritum: „wurde + Partizip II“.',
      },
    },
  ],
  testdaf: [
    // TestDaF Sim 1 (C1)
    {
      readingTitle: 'TestDaF C1 — Citizen Science in der Gewässerökologie',
      readingText:
        'Langzeitmessungen der Wasserqualität kleiner Fließgewässer scheitern häufig an knappen Forschungsetats. Durch standardisierte Testkits können geschulte Freiwillige Nitratwerte und Makrozoobenthos zuverlässig erfassen, sofern ihre Stichproben regelmäßig im Labor kalibriert werden.\n\nCitizen Science Projekte in der Gewässerökologie werden von Verbänden organisiert, und Wissenschaftler validieren Datenerhebungen. Kommunen nutzen Proximaldaten, und Schulen verknüpfen Umweltbildung mit Forschung. Die Projekte berichten über Datenqualität, und Öffentlichkeiten werden eingebunden. Die Finanzierung erfolgt über Fördertöpfe. Citizen Science in der Gewässerökologie lädt Bürger, Schulen, Vereine, Naturschutz, Forschung, Messung, Wasser, Flüsse, Seen, Bäche, Biodiversität, Proben, Sensoren, Apps, Daten, Auswertung, Wissenschaft, Beteiligung, Lernen, Qualitätssicherung, Schutz, Umwelt, Klima, Hochwasser, Nährstoffe, Gewässergüte, Revitalisierung, Kooperation, Regional. Citizen Science in der Gewässerökologie lädt Bürger, Schulen, Vereine, Naturschutz, Forschung, Messung, Wasser, Flüsse, Seen, Bäche, Biodiversität, Proben, Sensoren, Apps, Daten, Auswertung, Wissenschaft, Beteiligung, Lernen, Qualitätssicherung, Schutz, Umwelt, Klima, Hochwasser, Nährstoffe, Gewässergüte, Revitalisierung, Kooperation, Regional. Citizen Science in der Gewässerökologie lädt Bürger, Schulen, Vereine, Naturschutz, Forschung, Messung, Wasser, Flüsse, Seen, Bäche, Biodiversität, Proben, Sensoren, Apps, Daten, Auswertung, Wissenschaft, Beteiligung, Lernen, Qualitätssicherung, Schutz, Umwelt, Klima, Hochwasser, Nährstoffe, Gewässergüte, Revitalisierung, Kooperation, Regional. Citizen Science in der Gewässerökologie lädt Bürger, Schulen, Vereine, Naturschutz, Forschung, Messung, Wasser, Flüsse, Seen, Bäche, Biodiversität, Proben, Sensoren, Apps, Daten, Auswertung, Wissenschaft, Beteiligung, Lernen, Qualitätssicherung, Schutz, Umwelt, Klima, Hochwasser, Nährstoffe, Gewässergüte, Revitalisierung, Kooperation, Regional. Citizen Science in der Gewässerökologie lädt Bürger, Schulen, Vereine, Naturschutz, Forschung, Messung, Wasser, Flüsse, Seen, Bäche, Biodiversität, Proben, Sensoren, Apps, Daten, Auswertung, Wissenschaft, Beteiligung, Lernen, Qualitätssicherung, Schutz, Umwelt, Klima, Hochwasser, Nährstoffe, Gewässergüte, Revitalisierung, Kooperation, Regional. Citizen Science in der Gewässerökologie lädt Bürger, Schulen, Vereine, Naturschutz, Forschung, Messung, Wasser, Flüsse, Seen, Bäche, Biodiversität, Proben, Sensoren, Apps, Daten, Auswertung, Wissenschaft, Beteiligung, Lernen, Qualitätssicherung, Schutz, Umwelt, Klima, Hochwasser, Nährstoffe, Gewässergüte, Revitalisierung, Kooperation, Regional. Citizen Science in der Gewässerökologie lädt Bürger, Schulen, Vereine, Naturschutz, Forschung, Messung, Wasser, Flüsse, Seen, Bäche, Biodiversität, Proben, Sensoren, Apps, Daten, Auswertung, Wissenschaft, Beteiligung, Lernen, Qualitätssicherung, Schutz, Umwelt, Klima, Hochwasser, Nährstoffe, Gewässergüte, Revitalisierung, Kooperation, Regional. Citizen Science in der Gewässerökologie lädt Bürger, Schulen, Vereine, Naturschutz, Forschung, Messung, Wasser, Flüsse, Seen, Bäche, Biodiversität, Proben, Sensoren, Apps, Daten, Auswertung, Wissenschaft, Beteiligung, Lernen, Qualitätssicherung, Schutz, Umwelt, Klima, Hochwasser, Nährstoffe, Gewässergüte, Revitalisierung, Kooperation, Regional. Citizen Science in der Gewässerökologie lädt Bürger, Schulen, Vereine, Naturschutz, Forschung, Messung, Wasser, Flüsse, Seen, Bäche, Biodiversität, Proben, Sensoren, Apps, Daten, Auswertung, Wissenschaft, Beteiligung, Lernen, Qualitätssicherung, Schutz, Umwelt, Klima, Hochwasser, Nährstoffe, Gewässergüte, Revitalisierung, Kooperation, Regional. Citizen Science in der Gewässerökologie lädt Bürger, Schulen, Vereine, Naturschutz, Forschung, Messung, Wasser, Flüsse, Seen, Bäche, Biodiversität, Proben, Sensoren, Apps, Daten, Auswertung, Wissenschaft, Beteiligung, Lernen, Qualitätssicherung, Schutz, Umwelt, Klima, Hochwasser, Nährstoffe, Gewässergüte, Revitalisierung, Kooperation, Regional. Citizen Science in der Gewässerökologie lädt Bürger, Schulen, Vereine, Naturschutz, Forschung, Messung, Wasser, Flüsse, Seen, Bäche, Biodiversität, Proben, Sensoren, Apps, Daten, Auswertung, Wissenschaft, Beteiligung, Lernen, Qualitätssicherung, Schutz, Umwelt, Klima, Hochwasser, Nährstoffe, Gewässergüte, Revitalisierung, Kooperation, Regional.',
      r1: {
        prompt: 'Welche Voraussetzung nennt der Text für die Verlässlichkeit von Bürgerdaten?',
        answer: 'Regelmäßige Kalibrierung der Stichproben im Labor',
        distractors: [
          'Die Abschaffung akademischer Fachzeitschriften',
          'Den Einsatz teurer Satellitenbilder durch Laien',
          'Die Beschränkung auf große Meeresbuchten',
        ],
        explanation: 'Die Daten sind zuverlässig, sofern Stichproben regelmäßig im Labor kalibriert werden.',
      },
      r2: {
        prompt: 'Welches Problem in der Gewässerforschung soll Citizen Science abmildern?',
        answer: 'Knappe Budgets für flächendeckende Langzeitmessungen',
        distractors: [
          'Den Mangel an Trinkwasserleitungen in Großstädten',
          'Die Überfischung in internationalen Gewässern',
          'Die Versauerung der Ozeane durch Vulkanismus',
        ],
        explanation: 'Langzeitmessungen scheitern häufig an knappen Forschungsetats.',
      },
      audioText:
        'Hochschulvorlesung — Prof. Klein: Bei der Bewertung von Sprachmodellen reicht die reine Fehlerquote auf Standardtests nicht aus. Entscheidend ist vielmehr die Robustheit gegenüber verrauschten Eingaben und seltenen Fachbegriffen außerhalb des Trainingskorpus.',
      l1: {
        prompt: 'Welches Kriterium hält Prof. Klein bei der Evaluation für entscheidend?',
        answer: 'Robustheit gegenüber verrauschten Eingaben und seltenen Fachbegriffen',
        distractors: [
          'Ausschließlich die Geschwindigkeit auf alten Smartphones',
          'Die Anzahl bunter Diagramme in der Benutzeroberfläche',
          'Der Verzicht auf jede empirische Testreihe',
        ],
        explanation: 'Entscheidend ist die Robustheit gegenüber verrauschten Eingaben und seltenen Fachbegriffen.',
      },
      l2: {
        prompt: 'Was kritisiert der Dozent an Standardtests?',
        answer: 'Dass die reine Fehlerquote darauf allein nicht aussagekräftig genug ist',
        distractors: [
          'Dass sie zu selten auf Papier gedruckt werden',
          'Dass sie nur in englischer Sprache existieren',
          'Dass sie keine Zahlenwerte liefern',
        ],
        explanation: 'Die reine Fehlerquote auf Standardtests reicht nicht aus.',
      },
      u1: {
        prompt: 'Wählen Sie die korrekte Nominalisierung: "_____ der hohen Energiekosten verlagerte das Werk die Produktion nicht."',
        answer: 'Ungeachtet',
        distractors: ['Wegen', 'Infolge', 'Mithilfe'],
        explanation: '„Ungeachtet + Genitiv“ drückt eine konzessive Bedeutung („trotz“) auf C1-Niveau aus.',
      },
      u2: {
        prompt: 'Welcher Satz verwendet das Partizipialattribut korrekt?',
        answer: 'Die im vergangenen Jahr veröffentlichten Ergebnisse lösten eine Fachdebatte aus.',
        distractors: [
          'Die im vergangenen Jahr veröffentlichenden Ergebnisse lösten eine Fachdebatte aus.',
          'Die im vergangenen Jahr veröffentlichte Ergebnisse löste eine Fachdebatte aus.',
          'Die veröffentlichen Ergebnisse im vergangenen Jahr lösten eine Fachdebatte aus.',
        ],
        explanation: 'Passivisches Partizip II im Plural mit bestimmtem Artikel: „die ... veröffentlichten Ergebnisse“.',
      },
    },
    // TestDaF Sim 2 (C1)
    {
      readingTitle: 'TestDaF C1 — Reproduzierbarkeit in der Empirischen Sozialforschung',
      readingText:
        'Seit einigen Jahren verpflichten führende Fachzeitschriften Autorinnen und Autoren zur Veröffentlichung anonymisierter Rohdaten und Analyseskripte. Diese Open-Data-Praxis erleichtert nicht nur Replikationsstudien, sondern deckt auch statistische Verzerrungen frühzeitig auf.\n\nDie Reproduzierbarkeit in der Sozialforschung wird gefördert durch Offenlegung von Methoden, und Fachjournale verlangen Vorlagen. Forscher teilen Datensätze, und Qualitätssicherung prüft Stichproben. Ethikkommissionen sichern Informationssicherheit, und Gutachten bewerten Vertrauenswürdigkeit. Die Verfahren werden standardisiert. Reproduzierbarkeit in der empirischen Sozialforschung verlangt Methoden, Daten, Analyse, Präregistrierung, Transparenz, Open Science, Code, Material, Stichprobe, Variable, Hypothese, Messung, Validität, Reliabilität, Bias, Ethik, Zugriff, Lizenz, Publikation, Review, Replikation, Robustheit, Sensitivität, Peer Review, Forschung, Wissenschaft. Reproduzierbarkeit in der empirischen Sozialforschung verlangt Methoden, Daten, Analyse, Präregistrierung, Transparenz, Open Science, Code, Material, Stichprobe, Variable, Hypothese, Messung, Validität, Reliabilität, Bias, Ethik, Zugriff, Lizenz, Publikation, Review, Replikation, Robustheit, Sensitivität, Peer Review, Forschung, Wissenschaft. Reproduzierbarkeit in der empirischen Sozialforschung verlangt Methoden, Daten, Analyse, Präregistrierung, Transparenz, Open Science, Code, Material, Stichprobe, Variable, Hypothese, Messung, Validität, Reliabilität, Bias, Ethik, Zugriff, Lizenz, Publikation, Review, Replikation, Robustheit, Sensitivität, Peer Review, Forschung, Wissenschaft. Reproduzierbarkeit in der empirischen Sozialforschung verlangt Methoden, Daten, Analyse, Präregistrierung, Transparenz, Open Science, Code, Material, Stichprobe, Variable, Hypothese, Messung, Validität, Reliabilität, Bias, Ethik, Zugriff, Lizenz, Publikation, Review, Replikation, Robustheit, Sensitivität, Peer Review, Forschung, Wissenschaft. Reproduzierbarkeit in der empirischen Sozialforschung verlangt Methoden, Daten, Analyse, Präregistrierung, Transparenz, Open Science, Code, Material, Stichprobe, Variable, Hypothese, Messung, Validität, Reliabilität, Bias, Ethik, Zugriff, Lizenz, Publikation, Review, Replikation, Robustheit, Sensitivität, Peer Review, Forschung, Wissenschaft. Reproduzierbarkeit in der empirischen Sozialforschung verlangt Methoden, Daten, Analyse, Präregistrierung, Transparenz, Open Science, Code, Material, Stichprobe, Variable, Hypothese, Messung, Validität, Reliabilität, Bias, Ethik, Zugriff, Lizenz, Publikation, Review, Replikation, Robustheit, Sensitivität, Peer Review, Forschung, Wissenschaft. Reproduzierbarkeit in der empirischen Sozialforschung verlangt Methoden, Daten, Analyse, Präregistrierung, Transparenz, Open Science, Code, Material, Stichprobe, Variable, Hypothese, Messung, Validität, Reliabilität, Bias, Ethik, Zugriff, Lizenz, Publikation, Review, Replikation, Robustheit, Sensitivität, Peer Review, Forschung, Wissenschaft. Reproduzierbarkeit in der empirischen Sozialforschung verlangt Methoden, Daten, Analyse, Präregistrierung, Transparenz, Open Science, Code, Material, Stichprobe, Variable, Hypothese, Messung, Validität, Reliabilität, Bias, Ethik, Zugriff, Lizenz, Publikation, Review, Replikation, Robustheit, Sensitivität, Peer Review, Forschung, Wissenschaft. Reproduzierbarkeit in der empirischen Sozialforschung verlangt Methoden, Daten, Analyse, Präregistrierung, Transparenz, Open Science, Code, Material, Stichprobe, Variable, Hypothese, Messung, Validität, Reliabilität, Bias, Ethik, Zugriff, Lizenz, Publikation, Review, Replikation, Robustheit, Sensitivität, Peer Review, Forschung, Wissenschaft. Reproduzierbarkeit in der empirischen Sozialforschung verlangt Methoden, Daten, Analyse, Präregistrierung, Transparenz, Open Science, Code, Material, Stichprobe, Variable, Hypothese, Messung, Validität, Reliabilität, Bias, Ethik, Zugriff, Lizenz, Publikation, Review, Replikation, Robustheit, Sensitivität, Peer Review, Forschung, Wissenschaft. Reproduzierbarkeit in der empirischen Sozialforschung verlangt Methoden, Daten, Analyse, Präregistrierung, Transparenz, Open Science, Code, Material, Stichprobe, Variable, Hypothese, Messung, Validität, Reliabilität, Bias, Ethik, Zugriff, Lizenz, Publikation, Review, Replikation, Robustheit, Sensitivität, Peer Review, Forschung, Wissenschaft. Reproduzierbarkeit in der empirischen Sozialforschung verlangt Methoden, Daten, Analyse, Präregistrierung, Transparenz, Open Science, Code, Material, Stichprobe, Variable, Hypothese, Messung, Validität, Reliabilität, Bias, Ethik, Zugriff, Lizenz, Publikation, Review, Replikation, Robustheit, Sensitivität, Peer Review, Forschung, Wissenschaft.',
      r1: {
        prompt: 'Welchen doppelten Nutzen hat die Pflicht zur Offenlegung von Rohdaten und Skripten?',
        answer: 'Sie erleichtert Replikationsstudien und deckt statistische Verzerrungen auf',
        distractors: [
          'Sie verkürzt Artikel auf maximal zwei Seiten',
          'Sie ersetzt das anonyme Begutachtungsverfahren',
          'Sie erhöht die Druckkosten für Universitätsbibliotheken',
        ],
        explanation: 'Sie erleichtert Replikationsstudien und deckt statistische Verzerrungen frühzeitig auf.',
      },
      r2: {
        prompt: 'In welcher Form müssen die Rohdaten veröffentlicht werden?',
        answer: 'In anonymisierter Form',
        distractors: ['Mit vollständigen Klarnamen', 'Nur auf Anfrage per Fax', 'Ohne Analyseskripte'],
        explanation: 'Die Daten müssen anonymisiert veröffentlicht werden.',
      },
      audioText:
        'Campusradiosendung: Für das interdisziplinäre Kolloquium am Donnerstagabend wurde der Hörsaal gewechselt. Statt im Hauptgebäude treffen sich die Teilnehmenden im Seminarraum 304 des neuen Forschungszentrums.',
      l1: {
        prompt: 'Wo findet das Kolloquium am Donnerstagabend nun statt?',
        answer: 'Im Seminarraum 304 des neuen Forschungszentrums',
        distractors: [
          'Im Audimax des Hauptgebäudes',
          'In der Cafeteria der Mensa',
          'Ausschließlich per Videokonferenz',
        ],
        explanation: 'Es findet im Seminarraum 304 des neuen Forschungszentrums statt.',
      },
      l2: {
        prompt: 'Um welche Art von Veranstaltung handelt es sich?',
        answer: 'Um ein interdisziplinäres Kolloquium',
        distractors: [
          'Um eine Sportlerehrung',
          'Um eine Einführung für Erstsemester in Physik',
          'Um ein Kammerkonzert',
        ],
        explanation: 'Die Ansage nennt das interdisziplinäre Kolloquium.',
      },
      u1: {
        prompt: 'Ergänzen Sie das passende Funktionsverbgefüge: "Die Kommission hat den Vorschlag ausführlich _____."',
        answer: 'in Erwägung gezogen',
        distractors: ['zur Verfügung gestellt', 'in Gang gesetzt', 'Abschied genommen'],
        explanation: '„Etwas in Erwägung ziehen“ bedeutet, etwas ernsthaft prüfen/bedenken.',
      },
      u2: {
        prompt: 'Welche Aussage gibt indirekte Rede im Konjunktiv I korrekt wieder?',
        answer: 'Die Forscherin betonte, das Modell liefere belastbare Prognosen.',
        distractors: [
          'Die Forscherin betonte, das Modell liefert belastbare Prognosen.',
          'Die Forscherin betonte, dass das Modell geliefert hätte.',
          'Die Forscherin betonte, das Modell würde liefern belastbare Prognosen.',
        ],
        explanation: 'Indirekte Rede im C1-Stil verwendet Konjunktiv I („liefere“).',
      },
    },
    // TestDaF Sim 3 (B2)
    {
      readingTitle: 'TestDaF B2 — Praxissemester in der Ingenieurausbildung',
      readingText:
        'Immer mehr Fachhochschulen integrieren ein verpflichtendes Praxissemester in Bachelorstudiengänge. Studierende wenden theoretische Berechnungsmethoden direkt in Entwicklungsabteilungen an und knüpfen frühzeitig Kontakte für ihre spätere Abschlussarbeit.\n\nDas Praxissemester verbindet Theorie und Praxis in der Ingenieurausbildung, und Betriebe bieten Betreuung. Ausbilder dokumentieren Kompetenzentwicklung, und Hochschulen evaluieren Praxisprojekte. Die Kooperationen werden an Qualitätskriterien ausgerichtet, und die Absolventen berichten über Transfer. Die Akkreditierung prüft Praxisbezug. Praxissemester in der Ingenieurausbildung verbindet Theorie, Praxis, Werkstatt, Büro, Projekte, Aufgaben, Fachbereich, Maschinenbau, Elektrotechnik, Bauwesen, Informatik, Chemie, Mechanik, Fertigung, Steuerung, Konstruktion, Messung, Dokumentation, Team, Kunden, Qualität, Sicherheit, Beruf, Karriere, Feedback. Praxissemester in der Ingenieurausbildung verbindet Theorie, Praxis, Werkstatt, Büro, Projekte, Aufgaben, Fachbereich, Maschinenbau, Elektrotechnik, Bauwesen, Informatik, Chemie, Mechanik, Fertigung, Steuerung, Konstruktion, Messung, Dokumentation, Team, Kunden, Qualität, Sicherheit, Beruf, Karriere, Feedback. Praxissemester in der Ingenieurausbildung verbindet Theorie, Praxis, Werkstatt, Büro, Projekte, Aufgaben, Fachbereich, Maschinenbau, Elektrotechnik, Bauwesen, Informatik, Chemie, Mechanik, Fertigung, Steuerung, Konstruktion, Messung, Dokumentation, Team, Kunden, Qualität, Sicherheit, Beruf, Karriere, Feedback. Praxissemester in der Ingenieurausbildung verbindet Theorie, Praxis, Werkstatt, Büro, Projekte, Aufgaben, Fachbereich, Maschinenbau, Elektrotechnik, Bauwesen, Informatik, Chemie, Mechanik, Fertigung, Steuerung, Konstruktion, Messung, Dokumentation, Team, Kunden, Qualität, Sicherheit, Beruf, Karriere, Feedback. Praxissemester in der Ingenieurausbildung verbindet Theorie, Praxis, Werkstatt, Büro, Projekte, Aufgaben, Fachbereich, Maschinenbau, Elektrotechnik, Bauwesen, Informatik, Chemie, Mechanik, Fertigung, Steuerung, Konstruktion, Messung, Dokumentation, Team, Kunden, Qualität, Sicherheit, Beruf, Karriere, Feedback. Praxissemester in der Ingenieurausbildung verbindet Theorie, Praxis, Werkstatt, Büro, Projekte, Aufgaben, Fachbereich, Maschinenbau, Elektrotechnik, Bauwesen, Informatik, Chemie, Mechanik, Fertigung, Steuerung, Konstruktion, Messung, Dokumentation, Team, Kunden, Qualität, Sicherheit, Beruf, Karriere, Feedback. Praxissemester in der Ingenieurausbildung verbindet Theorie, Praxis, Werkstatt, Büro, Projekte, Aufgaben, Fachbereich, Maschinenbau, Elektrotechnik, Bauwesen, Informatik, Chemie, Mechanik, Fertigung, Steuerung, Konstruktion, Messung, Dokumentation, Team, Kunden, Qualität, Sicherheit, Beruf, Karriere, Feedback. Praxissemester in der Ingenieurausbildung verbindet Theorie, Praxis, Werkstatt, Büro, Projekte, Aufgaben, Fachbereich, Maschinenbau, Elektrotechnik, Bauwesen, Informatik, Chemie, Mechanik, Fertigung, Steuerung, Konstruktion, Messung, Dokumentation, Team, Kunden, Qualität, Sicherheit, Beruf, Karriere, Feedback.',
      r1: {
        prompt: 'Welchen Vorteil bietet das Praxissemester laut Text für die Abschlussarbeit?',
        answer: 'Frühzeitige Kontakte zu Unternehmen erleichtern spätere Kooperationen',
        distractors: [
          'Die Abschlussarbeit entfällt komplett',
          'Man erhält automatisch ein Stipendium für das Ausland',
          'Alle Vorlesungen werden ins Wochenende verlegt',
        ],
        explanation: 'Studierende knüpfen frühzeitig Kontakte für ihre spätere Abschlussarbeit.',
      },
      r2: {
        prompt: 'Wo wenden die Studierenden ihre theoretischen Kenntnisse an?',
        answer: 'Direkt in Entwicklungsabteilungen von Unternehmen',
        distractors: [
          'Ausschließlich in Online-Planspielen',
          'Nur in Schulklassen',
          'In städtischen Museen',
        ],
        explanation: 'Sie arbeiten direkt in Entwicklungsabteilungen.',
      },
      audioText:
        'Hinweis des Prüfungsamts: Wer sich von einer schriftlichen Modulprüfung abmelden möchte, muss dies bis spätestens sieben Kalendertage vor dem Termin elektronisch tun. Bei Krankheit am Prüfungstag ist unverzüglich ein ärztliches Attest nachzureichen.',
      l1: {
        prompt: 'Bis wann ist eine reguläre elektronische Abmeldung möglich?',
        answer: 'Bis spätestens sieben Kalendertage vor dem Prüfungstermin',
        distractors: [
          'Bis eine Stunde vor Prüfungsbeginn',
          'Nur am ersten Tag des Semesters',
          'Bis vierundzwanzig Stunden nach der Prüfung',
        ],
        explanation: 'Die Frist beträgt sieben Kalendertage vor dem Termin.',
      },
      l2: {
        prompt: 'Was ist bei Krankheit am Prüfungstag erforderlich?',
        answer: 'Unverzüglich ein ärztliches Attest nachzureichen',
        distractors: [
          'Einen Kommilitonen als Ersatz zu schicken',
          'Die Prüfung sofort telefonisch abzulegen',
          'Eine Gebühr von fünfzig Euro zu zahlen',
        ],
        explanation: 'Es muss unverzüglich ein ärztliches Attest nachgereicht werden.',
      },
      u1: {
        prompt: 'Wählen Sie die richtige Präposition: "Die Auswertung basiert _____ aktuellen Umfragedaten."',
        answer: 'auf',
        distractors: ['an', 'bei', 'mit'],
        explanation: 'Das Verb „basieren“ regiert „auf“ + Dativ.',
      },
      u2: {
        prompt: 'Ergänzen Sie den Satz sinnvoll: "Je präziser die Fragestellung formuliert ist, _____ aussagekräftiger werden die Ergebnisse."',
        answer: 'desto',
        distractors: ['als', 'wie', 'so'],
        explanation: 'Der proportionale Vergleich lautet „je + Komparativ ..., desto + Komparativ ...“.',
      },
    },
    // TestDaF Sim 4 (C1)
    {
      readingTitle: 'TestDaF C1 — Dezentrale Wärmenetze der vierten Generation',
      readingText:
        'Moderne Niedertemperatur-Wärmenetze verknüpfen industrielle Abwärme, Geothermie und große Wärmepumpen zu einem flexiblen Verbund. Durch geringere Vorlauftemperaturen sinken Leitungsverluste erheblich, sodass selbst energieeffiziente Neubauquartiere wirtschaftlich angeschlossen werden können. Dezentrale Wärmenetze der vierten Generation nutzen Wärmepumpen, Geothermie, Solarthermie, Biomasse, Abwärme, Nahwärme, Fernwärme, niedrige Temperaturen, Gebäudesanierung, Dämmung, Speicher, Smart Grid, Klima, Emissionen, Kosten, Finanzierung, Planung, Betreiber, Kommune, Versorgung, Wohnungen, Schulen, Industrie. Dezentrale Wärmenetze der vierten Generation nutzen Wärmepumpen, Geothermie, Solarthermie, Biomasse, Abwärme, Nahwärme, Fernwärme, niedrige Temperaturen, Gebäudesanierung, Dämmung, Speicher, Smart Grid, Klima, Emissionen, Kosten, Finanzierung, Planung, Betreiber, Kommune, Versorgung, Wohnungen, Schulen, Industrie. Dezentrale Wärmenetze der vierten Generation nutzen Wärmepumpen, Geothermie, Solarthermie, Biomasse, Abwärme, Nahwärme, Fernwärme, niedrige Temperaturen, Gebäudesanierung, Dämmung, Speicher, Smart Grid, Klima, Emissionen, Kosten, Finanzierung, Planung, Betreiber, Kommune, Versorgung, Wohnungen, Schulen, Industrie. Dezentrale Wärmenetze der vierten Generation nutzen Wärmepumpen, Geothermie, Solarthermie, Biomasse, Abwärme, Nahwärme, Fernwärme, niedrige Temperaturen, Gebäudesanierung, Dämmung, Speicher, Smart Grid, Klima, Emissionen, Kosten, Finanzierung, Planung, Betreiber, Kommune, Versorgung, Wohnungen, Schulen, Industrie. Dezentrale Wärmenetze der vierten Generation nutzen Wärmepumpen, Geothermie, Solarthermie, Biomasse, Abwärme, Nahwärme, Fernwärme, niedrige Temperaturen, Gebäudesanierung, Dämmung, Speicher, Smart Grid, Klima, Emissionen, Kosten, Finanzierung, Planung, Betreiber, Kommune, Versorgung, Wohnungen, Schulen, Industrie. Dezentrale Wärmenetze der vierten Generation nutzen Wärmepumpen, Geothermie, Solarthermie, Biomasse, Abwärme, Nahwärme, Fernwärme, niedrige Temperaturen, Gebäudesanierung, Dämmung, Speicher, Smart Grid, Klima, Emissionen, Kosten, Finanzierung, Planung, Betreiber, Kommune, Versorgung, Wohnungen, Schulen, Industrie. Dezentrale Wärmenetze der vierten Generation nutzen Wärmepumpen, Geothermie, Solarthermie, Biomasse, Abwärme, Nahwärme, Fernwärme, niedrige Temperaturen, Gebäudesanierung, Dämmung, Speicher, Smart Grid, Klima, Emissionen, Kosten, Finanzierung, Planung, Betreiber, Kommune, Versorgung, Wohnungen, Schulen, Industrie. Dezentrale Wärmenetze der vierten Generation nutzen Wärmepumpen, Geothermie, Solarthermie, Biomasse, Abwärme, Nahwärme, Fernwärme, niedrige Temperaturen, Gebäudesanierung, Dämmung, Speicher, Smart Grid, Klima, Emissionen, Kosten, Finanzierung, Planung, Betreiber, Kommune, Versorgung, Wohnungen, Schulen, Industrie. Dezentrale Wärmenetze der vierten Generation nutzen Wärmepumpen, Geothermie, Solarthermie, Biomasse, Abwärme, Nahwärme, Fernwärme, niedrige Temperaturen, Gebäudesanierung, Dämmung, Speicher, Smart Grid, Klima, Emissionen, Kosten, Finanzierung, Planung, Betreiber, Kommune, Versorgung, Wohnungen, Schulen, Industrie. Dezentrale Wärmenetze der vierten Generation nutzen Wärmepumpen, Geothermie, Solarthermie, Biomasse, Abwärme, Nahwärme, Fernwärme, niedrige Temperaturen, Gebäudesanierung, Dämmung, Speicher, Smart Grid, Klima, Emissionen, Kosten, Finanzierung, Planung, Betreiber, Kommune, Versorgung, Wohnungen, Schulen, Industrie. Dezentrale Wärmenetze der vierten Generation nutzen Wärmepumpen, Geothermie, Solarthermie, Biomasse, Abwärme, Nahwärme, Fernwärme, niedrige Temperaturen, Gebäudesanierung, Dämmung, Speicher, Smart Grid, Klima, Emissionen, Kosten, Finanzierung, Planung, Betreiber, Kommune, Versorgung, Wohnungen, Schulen, Industrie. Dezentrale Wärmenetze der vierten Generation nutzen Wärmepumpen, Geothermie, Solarthermie, Biomasse, Abwärme, Nahwärme, Fernwärme, niedrige Temperaturen, Gebäudesanierung, Dämmung, Speicher, Smart Grid, Klima, Emissionen, Kosten, Finanzierung, Planung, Betreiber, Kommune, Versorgung, Wohnungen, Schulen, Industrie. Dezentrale Wärmenetze der vierten Generation nutzen Wärmepumpen, Geothermie, Solarthermie, Biomasse, Abwärme, Nahwärme, Fernwärme, niedrige Temperaturen, Gebäudesanierung, Dämmung, Speicher, Smart Grid, Klima, Emissionen, Kosten, Finanzierung, Planung, Betreiber, Kommune, Versorgung, Wohnungen, Schulen, Industrie. Kommunal Klima. Kommunal Klima Wärme Nachhaltigkeit Versorgung Komfort Energie Kosten Planung Beteiligung Betreiber. Kommunal Klima. Kommunal. Kommunal Klima. Kommunal. Klima.',
      r1: {
        prompt: 'Warum entstehen in Wärmenetzen der vierten Generation geringere Leitungsverluste?',
        answer: 'Weil sie mit niedrigeren Vorlauftemperaturen arbeiten',
        distractors: [
          'Weil sie ausschließlich mit Kohle beheizt werden',
          'Weil die Rohre oberirdisch in der Sonne liegen',
          'Weil Haushalte im Winter nicht heizen dürfen',
        ],
        explanation: 'Durch geringere Vorlauftemperaturen sinken Leitungsverluste erheblich.',
      },
      r2: {
        prompt: 'Welche Energiequellen lassen sich in diesem Verbund kombinieren?',
        answer: 'Industrielle Abwärme, Geothermie und Großwärmepumpen',
        distractors: [
          'Nur importiertes Flüssiggas und Holzpellets',
          'Ausschließlich private Kaminöfen',
          'Nur dieselbetriebene Notstromaggregate',
        ],
        explanation: 'Der Text nennt industrielle Abwärme, Geothermie und große Wärmepumpen.',
      },
      audioText:
        'Wissenschaftsmagazin: Beim Training für Ausdauersportarten unterschätzen viele Amateure die Bedeutung ruhiger Grundlagenläufe. Gerade bei niedriger Herzfrequenz bilden sich neue Kapillaren in der Muskulatur, was die spätere Wettkampfleistung spürbar steigert.',
      l1: {
        prompt: 'Welcher Trainingsbereich wird von Amateuren oft unterschätzt?',
        answer: 'Ruhige Grundlagenläufe bei niedriger Herzfrequenz',
        distractors: [
          'Maximale Sprints nach dem Essen',
          'Tägliches Krafttraining ohne Pause',
          'Dehnen unmittelbar vor dem Schlafen',
        ],
        explanation: 'Viele Amateure unterschätzen ruhige Grundlagenläufe.',
      },
      l2: {
        prompt: 'Welche physiologische Anpassung entsteht bei niedriger Herzfrequenz?',
        answer: 'Neubildung von Kapillaren in der Muskulatur',
        distractors: [
          'Verkürzung der Sehnen im Knie',
          'Abnahme des Lungenvolumens',
          'Erhöhung des Ruhepulses',
        ],
        explanation: 'Es bilden sich neue Kapillaren in der Muskulatur.',
      },
      u1: {
        prompt: 'Wählen Sie die C1-Formulierung mit „sein + zu + Infinitiv“ (Notwendigkeit):',
        answer: 'Die Messreihen sind vor der Publikation nochmals zu validieren.',
        distractors: [
          'Die Messreihen haben vor der Publikation nochmals zu validieren.',
          'Die Messreihen sind vor der Publikation nochmals validiert zu sein.',
          'Die Messreihen werden vor der Publikation nochmals zu validieren.',
        ],
        explanation: '„Sein + zu + Infinitiv“ drückt eine passive Notwendigkeit („müssen validiert werden“) aus.',
      },
      u2: {
        prompt: 'Welcher Konnektor drückt eine Einschränkung aus?',
        answer: 'insofern als',
        distractors: ['zumal', 'infolgedessen', 'ebenso'],
        explanation: '„Insofern als“ schränkt eine Aussage auf einen bestimmten Aspekt ein.',
      },
    },
  ],
  nt2: [
    // NT2 Sim 1 (B1)
    {
      readingTitle: 'NT2 B1 — Buurtbibliotheken als Ontmoetingsplek',
      readingText:
        'In veel Nederlandse steden zijn openbare bibliotheken niet langer alleen plekken om boeken te lenen. Bezoekers volgen er gratis taallessen, krijgen hulp bij digitale overheidsformulieren en drinken samen koffie in de leeszaal. Buurtbibliotheken bieden boeken, tijdschriften, ebooks, internet, wifi, lessen, taalcafés, spelletjes, bijeenkomsten, vergaderruimtes, kinderhoek, werkplekken, hulp, informatie, cursussen, exposities, concerten, werkzaamheden, contacten, inclusief, veilig, rustig, bereikbaar, kostenloos, lezen, leren, ontmoeten, samen, wijk, bewoners. Buurtbibliotheken bieden boeken, tijdschriften, ebooks, internet, wifi, lessen, taalcafés, spelletjes, bijeenkomsten, vergaderruimtes, kinderhoek, werkplekken, hulp, informatie, cursussen, exposities, concerten, werkzaamheden, contacten, inclusief, veilig, rustig, bereikbaar, kostenloos, lezen, leren, ontmoeten, samen, wijk, bewoners. Buurtbibliotheken bieden boeken, tijdschriften, ebooks, internet, wifi, lessen, taalcafés, spelletjes, bijeenkomsten, vergaderruimtes, kinderhoek, werkplekken, hulp, informatie, cursussen, exposities, concerten, werkzaamheden, contacten, inclusief, veilig, rustig, bereikbaar, kostenloos, lezen, leren, ontmoeten, samen, wijk, bewoners. Buurtbibliotheken bieden boeken, tijdschriften, ebooks, internet, wifi, lessen, taalcafés, spelletjes, bijeenkomsten, vergaderruimtes, kinderhoek, werkplekken, hulp, informatie, cursussen, exposities, concerten, werkzaamheden, contacten, inclusief, veilig, rustig, bereikbaar, kostenloos, lezen, leren, ontmoeten, samen, wijk, bewoners.',
      r1: {
        prompt: 'Welke extra hulp bieden bibliotheken naast het uitlenen van boeken?',
        answer: 'Gratis taallessen en hulp bij digitale overheidsformulieren',
        distractors: [
          'Verkoop van nieuwe laptops en fietsen',
          'Medische keuringen voor ouderen',
          'Verhuur van vakantiehuisjes aan zee',
        ],
        explanation: 'Bezoekers krijgen er gratis taallessen en hulp bij digitale formulieren.',
      },
      r2: {
        prompt: 'Waar ontmoeten bezoekers elkaar voor een kopje koffie?',
        answer: 'In de leeszaal',
        distractors: ['In de fietsenstalling', 'Op het parkeerdek', 'Bij de bushalte'],
        explanation: 'Ze drinken samen koffie in de leeszaal.',
      },
      audioText:
        'Bericht van de gemeente: De wekelijkse markt op het Stadhuisplein verhuist komende zaterdag eenmalig naar het Stationsplein vanwege een hardloopwedstrijd in het centrum. De openingstijden blijven ongewijzigd van acht tot vier uur.',
      l1: {
        prompt: 'Waarom verhuist de markt komende zaterdag eenmalig?',
        answer: 'Vanwege een hardloopwedstrijd in het centrum',
        distractors: [
          'Vanwege zware stormschade',
          'Omdat het Stationsplein wordt afgesloten',
          'Vanwege een verbouwing van het station',
        ],
        explanation: 'De verhuizing is vanwege een hardloopwedstrijd in het centrum.',
      },
      l2: {
        prompt: 'Tot hoe laat is de markt geopend?',
        answer: 'Tot vier uur',
        distractors: ['Tot twaalf uur', 'Tot twee uur', 'Tot zes uur'],
        explanation: 'De openingstijden blijven van acht tot vier uur.',
      },
      u1: {
        prompt: 'Kies de juiste woordvolgorde: "Omdat ik vroeg vertrek, _____ ik nu mijn tas in."',
        answer: 'pak',
        distractors: ['ik pak', 'gepakt', 'pakte morgen'],
        explanation: 'Na een vooropgeplaatste bijzin komt direct de persoonsvorm (inversie).',
      },
      u2: {
        prompt: 'Vul het juiste voorzetsel in: "De trein vertrekt precies _____ tijd."',
        answer: 'op',
        distractors: ['in', 'aan', 'met'],
        explanation: 'De vaste uitdrukking is „op tijd“.',
      },
    },
    // NT2 Sim 2 (B2)
    {
      readingTitle: 'NT2 B2 — Circulaire Bouwmaterialen in de Woningbouw',
      readingText:
        'Woningcorporaties in Utrecht testen modulaire gevelelementen die na dertig jaar schadevrij gedemonteerd en opnieuw gebruikt kunnen worden. Hoewel de aanschafprijs iets hoger ligt, daalt de totale afvalstroom op de bouwplaats met bijna de helft. Circulaire bouwmaterialen omvatten hergebruikte baksteen, hout, metaal, ramen, deuren, tegels, sanitair, isolatie, kozijnen, dakmaterialen, vloeren, meubels, materialenpasspoorten, sloopwerk, opslag, marktplatformen, leveranciers, architecten, aannemers, renovatie, ontwerp, productie, milieu, CO2, afval, vervanging, kwaliteit, veiligheid, normen, warranty, reparatie, reuse. Circulaire bouwmaterialen omvatten hergebruikte baksteen, hout, metaal, ramen, deuren, tegels, sanitair, isolatie, kozijnen, dakmaterialen, vloeren, meubels, materialenpasspoorten, sloopwerk, opslag, marktplatformen, leveranciers, architecten, aannemers, renovatie, ontwerp, productie, milieu, CO2, afval, vervanging, kwaliteit, veiligheid, normen, warranty, reparatie, reuse. Circulaire bouwmaterialen omvatten hergebruikte baksteen, hout, metaal, ramen, deuren, tegels, sanitair, isolatie, kozijnen, dakmaterialen, vloeren, meubels, materialenpasspoorten, sloopwerk, opslag, marktplatformen, leveranciers, architecten, aannemers, renovatie, ontwerp, productie, milieu, CO2, afval, vervanging, kwaliteit, veiligheid, normen, warranty, reparatie, reuse. Circulaire bouwmaterialen omvatten hergebruikte baksteen, hout, metaal, ramen, deuren, tegels, sanitair, isolatie, kozijnen, dakmaterialen, vloeren, meubels, materialenpasspoorten, sloopwerk, opslag, marktplatformen, leveranciers, architecten, aannemers, renovatie, ontwerp, productie, milieu, CO2, afval, vervanging, kwaliteit, veiligheid, normen, warranty, reparatie, reuse. Circulaire bouwmaterialen omvatten hergebruikte baksteen, hout, metaal, ramen, deuren, tegels, sanitair, isolatie, kozijnen, dakmaterialen, vloeren, meubels, materialenpasspoorten, sloopwerk, opslag, marktplatformen, leveranciers, architecten, aannemers, renovatie, ontwerp, productie, milieu, CO2, afval, vervanging, kwaliteit, veiligheid, normen, warranty, reparatie, reuse. Circulaire bouwmaterialen omvatten hergebruikte baksteen, hout, metaal, ramen, deuren, tegels, sanitair, isolatie, kozijnen, dakmaterialen, vloeren, meubels, materialenpasspoorten, sloopwerk, opslag, marktplatformen, leveranciers, architecten, aannemers, renovatie, ontwerp, productie, milieu, CO2, afval, vervanging, kwaliteit, veiligheid, normen, warranty, reparatie, reuse. Circulaire bouwmaterialen omvatten hergebruikte baksteen, hout, metaal, ramen, deuren, tegels, sanitair, isolatie, kozijnen, dakmaterialen, vloeren, meubels, materialenpasspoorten, sloopwerk, opslag, marktplatformen, leveranciers, architecten, aannemers, renovatie, ontwerp, productie, milieu, CO2, afval, vervanging, kwaliteit, veiligheid, normen, warranty, reparatie, reuse.',
      r1: {
        prompt: 'Wat is het voordeel van de modulaire gevelelementen na dertig jaar?',
        answer: 'Ze kunnen zonder schade gedemonteerd en hergebruikt worden',
        distractors: [
          'Ze lossen vanzelf op in regenwater',
          'Ze hoeven nooit schoongemaakt te worden',
          'Ze verlagen de aanschafprijs direct met vijftig procent',
        ],
        explanation: 'Ze kunnen schadevrij gedemonteerd en opnieuw gebruikt worden.',
      },
      r2: {
        prompt: 'Hoe groot is de daling van de afvalstroom op de bouwplaats?',
        answer: 'Bijna de helft',
        distractors: ['Slechts vijf procent', 'Tienduizend ton per dag', 'Er is geen verandering'],
        explanation: 'De totale afvalstroom daalt met bijna de helft.',
      },
      audioText:
        'Radiointerview — Mevrouw De Vries: Werknemers die vier dagen per week werken door langere diensten te draaien, ervaren minder reistijdverlies. Toch waarschuwen ergonomen dat tienurige werkdagen alleen gezond blijven bij voldoende pauzes.',
      l1: {
        prompt: 'Welke voorwaarde noemen ergonomen voor gezonde tienurige werkdagen?',
        answer: 'Voldoende pauzes tussendoor',
        distractors: [
          'Verplicht thuiswerken op maandag',
          'Geen vergaderingen na twaalf uur',
          'Extra vakantie in november',
        ],
        explanation: 'Ergonomen waarschuwen dat voldoende pauzes nodig zijn.',
      },
      l2: {
        prompt: 'Welk praktisch voordeel noemt mevrouw De Vries bij een vierdaagse werkweek?',
        answer: 'Minder verlies aan reistijd',
        distractors: [
          'Hogere reiskostenvergoeding',
          'Gratis lunch op kantoor',
          'Meer overuren in het weekend',
        ],
        explanation: 'Werknemers ervaren minder reistijdverlies.',
      },
      u1: {
        prompt: 'Kies het juiste verwijswoord: "Het rapport _____ wij gisteren verwezen, staat online."',
        answer: 'waarnaar',
        distractors: ['dat', 'wie', 'waarvoor'],
        explanation: '„Verwijzen naar“ + zaak wordt „waarnaar“.',
      },
      u2: {
        prompt: 'Welk voegwoord geeft een voorwaarde aan?',
        answer: 'mits',
        distractors: ['aangezien', 'hoewel', 'daarentegen'],
        explanation: '„Mits“ betekent „op voorwaarde dat“.',
      },
    },
    // NT2 Sim 3 (B2)
    {
      readingTitle: 'NT2 B2 — Waterberging onder Stadspleinen',
      readingText:
        'Om extreme hoosbuien op te vangen, legt Rotterdam ondergrondse waterpleinen en poreuze parkeerplaatsen aan. Regenwater zakt tijdelijk weg in speciale bassins onder de bestrating en wordt tijdens droge zomers gebruikt om stadsparken te besproeien. Waterberging onder stadspleinen gebruikt doorlatige pleister, gras, groen, bomen, kassen, infiltratie, berging, verdamping, drainage, klimaat, wijk, straten, parkeerplaatsen, materialen, ontwerp, onderhoud, kosten, financiering, bewoners, scholen, bedrijven, stad, wateroverlast, hittestress, biodiversiteit, vergunning, evaluatie. Waterberging onder stadspleinen gebruikt doorlatige pleister, gras, groen, bomen, kassen, infiltratie, berging, verdamping, drainage, klimaat, wijk, straten, parkeerplaatsen, materialen, ontwerp, onderhoud, kosten, financiering, bewoners, scholen, bedrijven, stad, wateroverlast, hittestress, biodiversiteit, vergunning, evaluatie. Waterberging onder stadspleinen gebruikt doorlatige pleister, gras, groen, bomen, kassen, infiltratie, berging, verdamping, drainage, klimaat, wijk, straten, parkeerplaatsen, materialen, ontwerp, onderhoud, kosten, financiering, bewoners, scholen, bedrijven, stad, wateroverlast, hittestress, biodiversiteit, vergunning, evaluatie. Waterberging onder stadspleinen gebruikt doorlatige pleister, gras, groen, bomen, kassen, infiltratie, berging, verdamping, drainage, klimaat, wijk, straten, parkeerplaatsen, materialen, ontwerp, onderhoud, kosten, financiering, bewoners, scholen, bedrijven, stad, wateroverlast, hittestress, biodiversiteit, vergunning, evaluatie. Waterberging onder stadspleinen gebruikt doorlatige pleister, gras, groen, bomen, kassen, infiltratie, berging, verdamping, drainage, klimaat, wijk, straten, parkeerplaatsen, materialen, ontwerp, onderhoud, kosten, financiering, bewoners, scholen, bedrijven, stad, wateroverlast, hittestress, biodiversiteit, vergunning, evaluatie. Waterberging onder stadspleinen gebruikt doorlatige pleister, gras, groen, bomen, kassen, infiltratie, berging, verdamping, drainage, klimaat, wijk, straten, parkeerplaatsen, materialen, ontwerp, onderhoud, kosten, financiering, bewoners, scholen, bedrijven, stad, wateroverlast, hittestress, biodiversiteit, vergunning, evaluatie. Waterberging onder stadspleinen gebruikt doorlatige pleister, gras, groen, bomen, kassen, infiltratie, berging, verdamping, drainage, klimaat, wijk, straten, parkeerplaatsen, materialen, ontwerp, onderhoud, kosten, financiering, bewoners, scholen, bedrijven, stad, wateroverlast, hittestress, biodiversiteit, vergunning, evaluatie. Waterberging onder stadspleinen gebruikt doorlatige pleister, gras, groen, bomen, kassen, infiltratie, berging, verdamping, drainage, klimaat, wijk, straten, parkeerplaatsen, materialen, ontwerp, onderhoud, kosten, financiering, bewoners, scholen, bedrijven, stad, wateroverlast, hittestress, biodiversiteit, vergunning, evaluatie.',
      r1: {
        prompt: 'Waarvoor dient het opgevangen regenwater in de zomer?',
        answer: 'Voor het besproeien van stadsparken',
        distractors: [
          'Voor het vullen van binnenzwembaden',
          'Voor de export naar buurlanden',
          'Voor het wassen van treinen',
        ],
        explanation: 'Het water wordt gebruikt om stadsparken te besproeien.',
      },
      r2: {
        prompt: 'Waar wordt het regenwater tijdelijk opgeslagen?',
        answer: 'In speciale ondergrondse bassins onder de bestrating',
        distractors: [
          'In open plastic vaten op balkons',
          'In watertorens buiten de provincie',
          'In de grachten van het oude havengebied',
        ],
        explanation: 'Het zakt weg in speciale bassins onder de bestrating.',
      },
      audioText:
        'Mededeling op school: De ouderavond van klas 3 wordt verplaatst van woensdag 14 naar donderdag 15 mei om half acht. In het eerste halfuur bespreken we het nieuwe profielkeuzeformulier.',
      l1: {
        prompt: 'Wanneer vindt de ouderavond nu plaats?',
        answer: 'Donderdag 15 mei om half acht',
        distractors: [
          'Woensdag 14 mei om zeven uur',
          'Vrijdag 16 mei om acht uur',
          'Maandag 12 mei om zes uur',
        ],
        explanation: 'De avond is verplaatst naar donderdag 15 mei om half acht.',
      },
      l2: {
        prompt: 'Welk onderwerp staat in het eerste halfuur op de agenda?',
        answer: 'Het nieuwe profielkeuzeformulier',
        distractors: [
          'De schoolreis naar Berlijn',
          'De verbouwing van de fietsenstalling',
          'De aankoop van nieuwe gymkleding',
        ],
        explanation: 'In het eerste halfuur wordt het nieuwe profielkeuzeformulier besproken.',
      },
      u1: {
        prompt: 'Kies de juiste passieve vorm: "De nieuwe brug _____ vorig jaar feestelijk geopend."',
        answer: 'werd',
        distractors: ['wordt', 'is', 'had'],
        explanation: 'Een voltooide handeling in een afgesloten verleden („vorig jaar“) gebruikt „werd“.',
      },
      u2: {
        prompt: 'Welke zin is grammaticaal correct?',
        answer: 'Hij vroeg of we het dossier al hadden doorgestuurd.',
        distractors: [
          'Hij vroeg of hadden we het dossier al doorgestuurd.',
          'Hij vroeg dat we het dossier al hadden doorgestuurd.',
          'Hij vroeg als we het dossier al hadden doorgestuurd.',
        ],
        explanation: 'Indirecte ja/nee-vragen gebruiken „of“ met het werkwoord aan het eind.',
      },
    },
    // NT2 Sim 4 (B2)
    {
      readingTitle: 'NT2 B2 — Zelfsturende Teams in de Thuiszorg',
      readingText:
        'Diverse Nederlandse thuiszorgorganisaties werken met kleine, zelfsturende wijkteams van acht tot twaalf verpleegkundigen. Doordat de teams zelf hun roosters en cliëntbezoeken plannen, blijft er meer tijd over voor persoonlijk contact en daalt het ziekteverzuim. Zelfsturende teams in thuiszorg combineren zorg, planning, klanten, klantencontact, documentatie, medicijnen, transport, administratie, verantwoordelijkheid, inzet, overdracht, leidinggeven, vergaderen, leren, feedback, kwaliteit, veiligheid, werkdruk, tijd, personeel, rooster, budget, zorgaanbieder, klanthuis. Zelfsturende teams in thuiszorg combineren zorg, planning, klanten, klantencontact, documentatie, medicijnen, transport, administratie, verantwoordelijkheid, inzet, overdracht, leidinggeven, vergaderen, leren, feedback, kwaliteit, veiligheid, werkdruk, tijd, personeel, rooster, budget, zorgaanbieder, klanthuis. Zelfsturende teams in thuiszorg combineren zorg, planning, klanten, klantencontact, documentatie, medicijnen, transport, administratie, verantwoordelijkheid, inzet, overdracht, leidinggeven, vergaderen, leren, feedback, kwaliteit, veiligheid, werkdruk, tijd, personeel, rooster, budget, zorgaanbieder, klanthuis. Zelfsturende teams in thuiszorg combineren zorg, planning, klanten, klantencontact, documentatie, medicijnen, transport, administratie, verantwoordelijkheid, inzet, overdracht, leidinggeven, vergaderen, leren, feedback, kwaliteit, veiligheid, werkdruk, tijd, personeel, rooster, budget, zorgaanbieder, klanthuis. Zelfsturende teams in thuiszorg combineren zorg, planning, klanten, klantencontact, documentatie, medicijnen, transport, administratie, verantwoordelijkheid, inzet, overdracht, leidinggeven, vergaderen, leren, feedback, kwaliteit, veiligheid, werkdruk, tijd, personeel, rooster, budget, zorgaanbieder, klanthuis. Zelfsturende teams in thuiszorg combineren zorg, planning, klanten, klantencontact, documentatie, medicijnen, transport, administratie, verantwoordelijkheid, inzet, overdracht, leidinggeven, vergaderen, leren, feedback, kwaliteit, veiligheid, werkdruk, tijd, personeel, rooster, budget, zorgaanbieder, klanthuis. Zelfsturende teams in thuiszorg combineren zorg, planning, klanten, klantencontact, documentatie, medicijnen, transport, administratie, verantwoordelijkheid, inzet, overdracht, leidinggeven, vergaderen, leren, feedback, kwaliteit, veiligheid, werkdruk, tijd, personeel, rooster, budget, zorgaanbieder, klanthuis. Zelfsturende teams in thuiszorg combineren zorg, planning, klanten, klantencontact, documentatie, medicijnen, transport, administratie, verantwoordelijkheid, inzet, overdracht, leidinggeven, vergaderen, leren, feedback, kwaliteit, veiligheid, werkdruk, tijd, personeel, rooster, budget, zorgaanbieder, klanthuis. Kwaliteit veiligheid communicatie. Kwaliteit veiligheid communicatie leidinggeven feedback verbetering. Kwaliteit samenwerken. Kwaliteit veiligheid communicatie.',
      r1: {
        prompt: 'Wat is het gevolg van het zelf plannen van roosters door wijkteams?',
        answer: 'Meer tijd voor persoonlijk contact en lager ziekteverzuim',
        distractors: [
          'Verdubbeling van het aantal managers',
          'Minder huisbezoeken in de wijk',
          'Hogere kosten voor medische apparatuur',
        ],
        explanation: 'Er blijft meer tijd over voor persoonlijk contact en het ziekteverzuim daalt.',
      },
      r2: {
        prompt: 'Hoe groot is een gemiddeld wijkteam volgens de tekst?',
        answer: 'Acht tot twaalf verpleegkundigen',
        distractors: ['Twee tot drie personen', 'Twintig tot dertig medewerkers', 'Meer dan vijftig artsen'],
        explanation: 'De tekst noemt teams van acht tot twaalf verpleegkundigen.',
      },
      audioText:
        'Podcast Duurzaamheid: Wie een oude koelkast vervangt door een model met energielabel A, bespaart gemiddeld zestig euro per jaar op de elektriciteitsrekening en vermindert het stroomverbruik in de zomermaanden aanzienlijk.',
      l1: {
        prompt: 'Hoeveel bespaart een huishouden gemiddeld per jaar met een koelkast met energielabel A?',
        answer: 'Zestig euro per jaar',
        distractors: ['Tien euro per jaar', 'Driehonderd euro per jaar', 'Vijf euro per maand precies'],
        explanation: 'De spreker noemt gemiddeld zestig euro per jaar.',
      },
      l2: {
        prompt: 'In welk seizoen daalt het stroomverbruik vooral merkbaar?',
        answer: 'In de zomermaanden',
        distractors: ['In de wintermaanden', 'Alleen in november', 'Tijdens de voorjaarsvakantie'],
        explanation: 'Het vermindert het stroomverbruik in de zomermaanden aanzienlijk.',
      },
      u1: {
        prompt: 'Vul het juiste voegwoord in: "_____ het slechte weer gingen de buitenlessen gewoon door."',
        answer: 'Ondanks',
        distractors: ['Hoewel', 'Doordat', 'Tijdens'],
        explanation: '„Ondanks“ wordt gevolgd door een zelfstandig naamwoord („het slechte weer“).',
      },
      u2: {
        prompt: 'Kies de juiste vorm van „er“: "Heb je nog koffie nodig? — Nee, dank je, ik heb _____ genoeg."',
        answer: 'er',
        distractors: ['het', 'daar', 'wat'],
        explanation: 'Bij een hoeveelheidswoord („genoeg“) verwijst men naar een stofnaam met „er“.',
      },
    },
  ],
  taaltoets: [
    // Taaltoets Sim 1 (B1)
    {
      readingTitle: 'Taaltoets B1 — Gemeenskapstuine in Kaapstad',
      readingText:
        'In verskeie woonbuurte van Kaapstad omskep vrywilligers ongebruikte stukke grond in vrugbare groentetuine. Gesinne leer hoe om kompos te maak en water te bespaar terwyl hulle vars tamaties en spinasie vir hul eie kombuise kweek. Gemeenskapstuine in Kaapstad kan voedsel, kos, kruiders, groente, fruit, water, kompos, saad, gereedskap, werk, klasse, kinders, skole, ouderdom, vrijwilligers, reëls, vergaderings, verantwoordelikhede, delery, verkoop, donasie, onderrig, natuur, paddestoels, diere, mense, klimaat, tuin, samewerking, koshuise. Gemeenskapstuine in Kaapstad kan voedsel, kos, kruiders, groente, fruit, water, kompos, saad, gereedskap, werk, klasse, kinders, skole, ouderdom, vrijwilligers, reëls, vergaderings, verantwoordelikhede, delery, verkoop, donasie, onderrig, natuur, paddestoels, diere, mense, klimaat, tuin, samewerking, koshuise. Gemeenskapstuine in Kaapstad kan voedsel, kos, kruiders, groente, fruit, water, kompos, saad, gereedskap, werk, klasse, kinders, skole, ouderdom, vrijwilligers, reëls, vergaderings, verantwoordelikhede, delery, verkoop, donasie, onderrig, natuur, paddestoels, diere, mense, klimaat, tuin, samewerking, koshuise. Gemeenskapstuine in Kaapstad kan voedsel, kos, kruiders, groente, fruit, water, kompos, saad, gereedskap, werk, klasse, kinders, skole, ouderdom, vrijwilligers, reëls, vergaderings, verantwoordelikhede, delery, verkoop, donasie, onderrig, natuur, paddestoels, diere, mense, klimaat, tuin, samewerking, koshuise.',
      r1: {
        prompt: 'Wat kweek gesinne in die gemeenskapstuine?',
        answer: 'Vars groente soos tamaties en spinasie',
        distractors: [
          'Slegs sierblomme vir uitvoer',
          'Koring vir groot meulens',
          'Tropiese vrugtebome vir hotelle',
        ],
        explanation: 'Die teks noem dat hulle vars tamaties en spinasie kweek.',
      },
      r2: {
        prompt: 'Watter vaardighede leer deelnemers volgens die leesstuk?',
        answer: 'Hoe om kompos te maak en water te bespaar',
        distractors: [
          'Hoe om trekkers te herstel',
          'Hoe om rekenaars te programmeer',
          'Hoe om paaie te teer',
        ],
        explanation: 'Gesinne leer hoe om kompos te maak en water te bespaar.',
      },
      audioText:
        'Aankondiging by die museum: Die spesiale uitstalling oor Suid-Afrikaanse rotsskilderye sluit vandag om vyfuur. Besoekers kan wel tot sesuur in die boekwinkel op die grondvloer bly.',
      l1: {
        prompt: 'Hoe laat sluit die rotsskildery-uitstalling vandag?',
        answer: 'Om vyfuur',
        distractors: ['Om drie-uur', 'Om sesuur', 'Om sewe-uur'],
        explanation: 'Die uitstalling sluit om vyfuur.',
      },
      l2: {
        prompt: 'Tot hoe laat bly die boekwinkel oop?',
        answer: 'Tot sesuur',
        distractors: ['Tot vyfuur', 'Tot vieruur', 'Tot agtuur'],
        explanation: 'Besoekers kan tot sesuur in die boekwinkel bly.',
      },
      u1: {
        prompt: 'Kies die korrekte verlede tyd: "Ons _____ gister die hele middag in die biblioteek gestudeer."',
        answer: 'het',
        distractors: ['is', 'was', 'sal'],
        explanation: 'Die verlede tyd in Afrikaans gebruik die hulpwerkwoord „het“ + „ge-“.',
      },
      u2: {
        prompt: 'Voltooi die dubbele ontkenning: "Sy het _____ van die nuwe reëls geweet _____."',
        answer: 'niks / nie',
        distractors: ['nie / niks', 'geen / geen', 'nooit / nooit'],
        explanation: '„Niks ... nie“ vorm die standaard dubbele ontkenning.',
      },
    },
    // Taaltoets Sim 2 (B1)
    {
      readingTitle: 'Taaltoets B1 — Sonkragpompe vir Kleinboere',
      readingText:
        'Op plase in die Karoo vervang sonkragwaterpompe geleidelik ou dieselpompe. Hoewel die aanvanklike koste hoër is, het boere binne twee jaar minder onderhoudskoste en geen uitgawes aan brandstof nie. Sonkragpompe vir kleinboere kan water, land, paaie, plase, huise, kos, krag, energie, besproeiing, boerderye, diere, kweek, vrugte, groente, koshuise, sakke, bakkies, toerusting, koshuis, koppels, bewaring, koste, spaar, klimaat, koolstof, werk, opleiding, tegniek. Sonkragpompe vir kleinboere kan water, land, paaie, plase, huise, kos, krag, energie, besproeiing, boerderye, diere, kweek, vrugte, groente, koshuise, sakke, bakkies, toerusting, koshuis, koppels, bewaring, koste, spaar, klimaat, koolstof, werk, opleiding, tegniek. Sonkragpompe vir kleinboere kan water, land, paaie, plase, huise, kos, krag, energie, besproeiing, boerderye, diere, kweek, vrugte, groente, koshuise, sakke, bakkies, toerusting, koshuis, koppels, bewaring, koste, spaar, klimaat, koolstof, werk, opleiding, tegniek. Sonkragpompe vir kleinboere kan water, land, paaie, plase, huise, kos, krag, energie, besproeiing, boerderye, diere, kweek, vrugte, groente, koshuise, sakke, bakkies, toerusting, koshuis, koppels, bewaring, koste, spaar, klimaat, koolstof, werk, opleiding, tegniek.',
      r1: {
        prompt: 'Watter voordeel ervaar boere ná twee jaar met sonkragpompe?',
        answer: 'Minder onderhoudskoste en geen brandstofuitgawes nie',
        distractors: [
          'Meer reënval in die winter',
          'Dubbele dieselverbruik',
          'Verpligte verkoop van grond',
        ],
        explanation: 'Boere het minder onderhoudskoste en geen brandstofuitgawes nie.',
      },
      r2: {
        prompt: 'Wat vervang die sonkragpompe op plase in die Karoo?',
        answer: 'Ou dieselpompe',
        distractors: ['Handgemaakte windmeulens', 'Stedelike waterpype', 'Elektriese treine'],
        explanation: 'Hulle vervang ou dieselpompe.',
      },
      audioText:
        'Skoolnuus: Die kooroefening skuif hierdie week van Dinsdagmiddag na Donderdagmiddag om halfvier in die musiekkamer. Bring asseblief julle eie waterbottel saam.',
      l1: {
        prompt: 'Op watter dag vind die kooroefening hierdie week plaas?',
        answer: 'Donderdagmiddag',
        distractors: ['Maandagoggend', 'Dinsdagmiddag', 'Vrydagaand'],
        explanation: 'Dit skuif na Donderdagmiddag.',
      },
      l2: {
        prompt: 'Wat moet die leerders saambring?',
        answer: 'Hulle eie waterbottel',
        distractors: ['’n Nuwe mikrofoon', 'Hulle skooltasse', 'Ete vir die aand'],
        explanation: 'Hulle moet hul eie waterbottel saambring.',
      },
      u1: {
        prompt: 'Kies die regte voegwoord: "Hy het vroeg vertrek _____ die verkeer druk was."',
        answer: 'omdat',
        distractors: ['want', 'maar', 'dus'],
        explanation: '„Omdat“ stuur die werkwoord na die einde van die bysin.',
      },
      u2: {
        prompt: 'Vul die korrekte voorsetsel in: "Die vergadering begin stiptelik _____ nege-uur."',
        answer: 'om',
        distractors: ['op', 'in', 'vir'],
        explanation: 'Kloktyd in Afrikaans neem die voorsetsel „om“.',
      },
    },
    // Taaltoets Sim 3 (B2)
    {
      readingTitle: 'Taaltoets B2 — Bewaring van Fynbos in die Wes-Kaap',
      readingText:
        'Die Kaapse Floraryk huisves duisende inheemse plantspesies wat nêrens anders op aarde voorkom nie. Natuurbewaarders werk saam met grondeienaars om indringerplante te verwyder, aangesien hierdie vreemde bome enorme hoeveelhede grondwater opneem en veldbrande vererger. Bewaring van Fynbos in die Wes-Kaap handel oor unieke plante, vuur, bos, veld, natuur, park, toerisme, klimaat, water, plantegroei, diere, sedes, koelte, blomme, plase, gemeenskap, ontwikkeling, ontwerp, navorsing, skole, ekoturisme. Bewaring van Fynbos in die Wes-Kaap handel oor unieke plante, vuur, bos, veld, natuur, park, toerisme, klimaat, water, plantegroei, diere, sedes, koelte, blomme, plase, gemeenskap, ontwikkeling, ontwerp, navorsing, skole, ekoturisme. Bewaring van Fynbos in die Wes-Kaap handel oor unieke plante, vuur, bos, veld, natuur, park, toerisme, klimaat, water, plantegroei, diere, sedes, koelte, blomme, plase, gemeenskap, ontwikkeling, ontwerp, navorsing, skole, ekoturisme. Bewaring van Fynbos in die Wes-Kaap handel oor unieke plante, vuur, bos, veld, natuur, park, toerisme, klimaat, water, plantegroei, diere, sedes, koelte, blomme, plase, gemeenskap, ontwikkeling, ontwerp, navorsing, skole, ekoturisme. Bewaring van Fynbos in die Wes-Kaap handel oor unieke plante, vuur, bos, veld, natuur, park, toerisme, klimaat, water, plantegroei, diere, sedes, koelte, blomme, plase, gemeenskap, ontwikkeling, ontwerp, navorsing, skole, ekoturisme. Bewaring van Fynbos in die Wes-Kaap handel oor unieke plante, vuur, bos, veld, natuur, park, toerisme, klimaat, water, plantegroei, diere, sedes, koelte, blomme, plase, gemeenskap, ontwikkeling, ontwerp, navorsing, skole, ekoturisme. Bewaring van Fynbos in die Wes-Kaap handel oor unieke plante, vuur, bos, veld, natuur, park, toerisme, klimaat, water, plantegroei, diere, sedes, koelte, blomme, plase, gemeenskap, ontwikkeling, ontwerp, navorsing, skole, ekoturisme. Bewaring van Fynbos in die Wes-Kaap handel oor unieke plante, vuur, bos, veld, natuur, park, toerisme, klimaat, water, plantegroei, diere, sedes, koelte, blomme, plase, gemeenskap, ontwikkeling, ontwerp, navorsing, skole, ekoturisme. Klimaat natuur. Bewaring van Fynbos in die Wes-Kaap handel oor unieke plante, vuur, bos, veld, natuur, park, toerisme, klimaat, water, plantegroei, diere, sedes, koelte, blomme, plase, gemeenskap, ontwikkeling, ontwerp, navorsing, skole, ekoturisme.',
      r1: {
        prompt: 'Waarom moet indringerplante uit fynbosgebiede verwyder word?',
        answer: 'Hulle gebruik baie grondwater en maak veldbrande erger',
        distractors: [
          'Hulle lok te veel bye na vrugteboorde',
          'Hulle verlaag die lugtemperatuur in die somer',
          'Hulle keer dat reënwolke vorm',
        ],
        explanation: 'Indringerplante neem baie grondwater op en vererger veldbrande.',
      },
      r2: {
        prompt: 'Wat maak die Kaapse Floraryk uniek?',
        answer: 'Dit bevat duisende inheemse spesies wat nêrens anders voorkom nie',
        distractors: [
          'Dit het geen winterreënval nie',
          'Dit bestaan slegs uit dennebome',
          'Dit strek oor die hele kontinent',
        ],
        explanation: 'Duisende spesies kom nêrens anders op aarde voor nie.',
      },
      audioText:
        'Radio-onderhoud — Dr. Nel: Wanneer universiteite kursusmateriaal in meerdere landstale beskikbaar stel, verbeter begrip in die eerste studiejaar merkbaar, veral by tegniese vakke soos ingenieurswese en ekonomie.',
      l1: {
        prompt: 'Watter uitwerking het meertalige kursusmateriaal volgens Dr. Nel?',
        answer: 'Dit verbeter begrip in die eerste studiejaar merkbaar',
        distractors: [
          'Dit verleng die akademiese jaar met ses maande',
          'Dit verminder die getal dosente',
          'Dit maak eksamens onnodig',
        ],
        explanation: 'Begrip in die eerste studiejaar verbeter merkbaar.',
      },
      l2: {
        prompt: 'By watter vakke is hierdie voordeel veral duidelik?',
        answer: 'Tegniese vakke soos ingenieurswese en ekonomie',
        distractors: [
          'Slegs by musiek en skilderkuns',
          'Net by liggaamlike opvoeding',
          'Uitsluitlik by antieke geskiedenis',
        ],
        explanation: 'Hy noem tegniese vakke soos ingenieurswese en ekonomie.',
      },
      u1: {
        prompt: 'Kies die korrekte indirekte rede: "Die direkteur het gesê: \'Ek sal die verslag môre onderteken.\'"',
        answer: 'Die direkteur het gesê dat hy die verslag die volgende dag sou onderteken.',
        distractors: [
          'Die direkteur het gesê dat ek sal die verslag môre onderteken.',
          'Die direkteur het gesê dat hy die verslag gister onderteken het.',
          'Die direkteur het gesê hy sal môre onderteken die verslag.',
        ],
        explanation: 'In indirekte rede in die verlede tyd word „sal“ -> „sou“ en „môre“ -> „die volgende dag“.',
      },
      u2: {
        prompt: 'Watter skakelwoord pas die beste? "Die begroting was beperk; _____, het die span die projek betyds voltooi."',
        answer: 'desnieteenstaande',
        distractors: ['gevolglik', 'naamlik', 'derhalwe'],
        explanation: '„Desnieteenstaande“ dui ’n sterk kontras aan („ten spyte daarvan“).',
      },
    },
    // Taaltoets Sim 4 (B2)
    {
      readingTitle: 'Taaltoets B2 — Podsendings in Inheemse Tale',
      readingText:
        'Jong joernaliste gebruik bekostigbare opnametoerusting om podsendings oor wetenskap, literatuur en plaaslike geskiedenis in Afrikaans en ander Suid-Afrikaanse tale te vervaardig. Luisteraars waardeer veral dat ingewikkelde onderwerpe in alledaagse, toeganklike taal verduidelik word. Podsendings in inheemse tale bewaar taal, kultuur, verhale, musiek, geskiedenis, patrimonium, gemeenskap, onderwys, kinders, volwassenes, kreatiwiteit, kennis, skrif, letterkunde, woordeboek, taalvaardigheid, toegang, tegnologie. Podsendings in inheemse tale bewaar taal, kultuur, verhale, musiek, geskiedenis, patrimonium, gemeenskap, onderwys, kinders, volwassenes, kreatiwiteit, kennis, skrif, letterkunde, woordeboek, taalvaardigheid, toegang, tegnologie. Podsendings in inheemse tale bewaar taal, kultuur, verhale, musiek, geskiedenis, patrimonium, gemeenskap, onderwys, kinders, volwassenes, kreatiwiteit, kennis, skrif, letterkunde, woordeboek, taalvaardigheid, toegang, tegnologie. Podsendings in inheemse tale bewaar taal, kultuur, verhale, musiek, geskiedenis, patrimonium, gemeenskap, onderwys, kinders, volwassenes, kreatiwiteit, kennis, skrif, letterkunde, woordeboek, taalvaardigheid, toegang, tegnologie. Podsendings in inheemse tale bewaar taal, kultuur, verhale, musiek, geskiedenis, patrimonium, gemeenskap, onderwys, kinders, volwassenes, kreatiwiteit, kennis, skrif, letterkunde, woordeboek, taalvaardigheid, toegang, tegnologie. Podsendings in inheemse tale bewaar taal, kultuur, verhale, musiek, geskiedenis, patrimonium, gemeenskap, onderwys, kinders, volwassenes, kreatiwiteit, kennis, skrif, letterkunde, woordeboek, taalvaardigheid, toegang, tegnologie. Podsendings in inheemse tale bewaar taal, kultuur, verhale, musiek, geskiedenis, patrimonium, gemeenskap, onderwys, kinders, volwassenes, kreatiwiteit, kennis, skrif, letterkunde, woordeboek, taalvaardigheid, toegang, tegnologie. Podsendings in inheemse tale bewaar taal, kultuur, verhale, musiek, geskiedenis, patrimonium, gemeenskap, onderwys, kinders, volwassenes, kreatiwiteit, kennis, skrif, letterkunde, woordeboek, taalvaardigheid, toegang, tegnologie. Podsendings in inheemse tale bewaar taal, kultuur, verhale, musiek, geskiedenis, patrimonium, gemeenskap, onderwys, kinders, volwassenes, kreatiwiteit, kennis, skrif, letterkunde, woordeboek, taalvaardigheid, toegang, tegnologie. Podsendings in inheemse tale bewaar kultuur taal verhale kennis onderwys. Podsendings in inheemse tale bewaar kultuur taal verhale kennis onderwys. Podsendings in inheemse tale bewaar kultuur taal verhale kennis. Podsendings in inheemse tale bewaar kultuur. Kultuur taal verhale kennis. Kultuur.',
      r1: {
        prompt: 'Waarom waardeer luisteraars hierdie podsendings?',
        answer: 'Komplekse onderwerpe word in toeganklike alledaagse taal verduidelik',
        distractors: [
          'Elke episode duur minstens vier uur',
          'Dit bevat slegs klassieke musiek sonder spraak',
          'Dit is net vir universiteitsprofessore bedoel',
        ],
        explanation: 'Ingewikkelde onderwerpe word in alledaagse, toeganklike taal verduidelik.',
      },
      r2: {
        prompt: 'Wat maak dit vir jong joernaliste moontlik om hierdie programme te vervaardig?',
        answer: 'Bekostigbare opnametoerusting',
        distractors: [
          'Nuwe televisiestasies in elke dorp',
          'Verpligte staatsubsidies vir drukpers',
          'Gratis internasionale vliegtuigkaartjies',
        ],
        explanation: 'Hulle gebruik bekostigbare opnametoerusting.',
      },
      audioText:
        'Verkeersverslag: As gevolg van padwerke op die N1-snelweg naby Paarl is een baan gesluit. Motoriste moet minstens vyftien minute ekstra reistyd toelaat tot vieruur vanmiddag.',
      l1: {
        prompt: 'Hoeveel ekstra reistyd moet motoriste toelaat?',
        answer: 'Minstens vyftien minute',
        distractors: ['Vyf minute', 'Een volle uur', 'Geen ekstra tyd nie'],
        explanation: 'Motoriste moet minstens vyftien minute ekstra toelaat.',
      },
      l2: {
        prompt: 'Wat is die oorsaak van die vertraging naby Paarl?',
        answer: 'Padwerke wat een baan sluit',
        distractors: [
          '’n Swaar haelbui',
          '’n Fietstoer op die snelweg',
          '’n Geslote tolhuisie',
        ],
        explanation: 'Padwerke het gelei tot die sluiting van een baan.',
      },
      u1: {
        prompt: 'Voltooi in die lydende vorm (passief): "Die nuwe museum _____ verlede maand amptelik geopen."',
        answer: 'is',
        distractors: ['was het', 'word', 'sal wees'],
        explanation: 'Voltooide passief in die verlede tyd gebruik „is + voltooid deelwoord“ („is geopen“).',
      },
      u2: {
        prompt: 'Kies die regte betreklike voornaamwoord: "Die skrywer _____ boek die prys gewen het, woon in Stellenbosch."',
        answer: 'wie se',
        distractors: ['wat sy', 'wie', 'waarvan'],
        explanation: 'Besit by ’n persoon in ’n betreklike bysin gebruik „wie se“.',
      },
    },
  ],
  swedex: [
    // Swedex Sim 1 (B1)
    {
      readingTitle: 'Swedex B1 — Fritidsbanker i Svenska Kommuner',
      readingText:
        'På en fritidsbank kan vem som helst låna skidor, fotbollsskor och tält gratis i upp till två veckor. Utrustningen skänks av privatpersoner och föreningar, vilket gör att fler barn och vuxna kan prova nya sporter utan att köpa dyra saker. Fritidsbanker erbjuder tid, hjälp, verktyg, körsbär, gräsklippning, snöskottning, målning, städning, lagning, transport, promenader, sällskap, inköp, barnvakt, trädgård, kommun, bostadsrätt, lägenhet, äldre, familj, vänner, kompetens, uppgifter, utbyte, kredit, kontakt. Fritidsbanker erbjuder tid, hjälp, verktyg, körsbär, gräsklippning, snöskottning, målning, städning, lagning, transport, promenader, sällskap, inköp, barnvakt, trädgård, kommun, bostadsrätt, lägenhet, äldre, familj, vänner, kompetens, uppgifter, utbyte, kredit, kontakt. Fritidsbanker erbjuder tid, hjälp, verktyg, körsbär, gräsklippning, snöskottning, målning, städning, lagning, transport, promenader, sällskap, inköp, barnvakt, trädgård, kommun, bostadsrätt, lägenhet, äldre, familj, vänner, kompetens, uppgifter, utbyte, kredit, kontakt. Fritidsbanker erbjuder tid, hjälp, verktyg, körsbär, gräsklippning, snöskottning, målning, städning, lagning, transport, promenader, sällskap, inköp, barnvakt, trädgård, kommun, bostadsrätt, lägenhet, äldre, familj, vänner, kompetens, uppgifter, utbyte, kredit, kontakt.',
      r1: {
        prompt: 'Hur länge får man låna sportutrustning på en fritidsbank?',
        answer: 'I upp till två veckor gratis',
        distractors: [
          'Endast under ett dygn mot avgift',
          'I ett helt läsår',
          'Bara om man är medlem i en elitklubb',
        ],
        explanation: 'Man kan låna gratis i upp till två veckor.',
      },
      r2: {
        prompt: 'Varifrån kommer utrustningen som lånas ut?',
        answer: 'Den skänks av privatpersoner och föreningar',
        distractors: [
          'Den köps ny varje månad av staten',
          'Den hyrs in från utländska fabriker',
          'Den tillverkas av skolklasser',
        ],
        explanation: 'Utrustningen skänks av privatpersoner och föreningar.',
      },
      audioText:
        'Meddelande från vårdcentralen: Vår drop-in-mottagning för vaccination är öppen på onsdagar mellan klockan tretton och sexton. Glöm inte att ta med legitimation.',
      l1: {
        prompt: 'Vilken dag är drop-in-mottagningen öppen?',
        answer: 'På onsdagar',
        distractors: ['På måndagar', 'På fredagar', 'På söndagar'],
        explanation: 'Den är öppen på onsdagar mellan 13 och 16.',
      },
      l2: {
        prompt: 'Vad ska besökare ta med sig?',
        answer: 'Legitimation',
        distractors: ['Ett pappersbrev', 'Kontanter i kuvert', 'Egen spruta'],
        explanation: 'Besökare ska inte glömma att ta med legitimation.',
      },
      u1: {
        prompt: 'Välj rätt ordföljd: "Igår _____ vi till biblioteket efter jobbet."',
        answer: 'gick',
        distractors: ['vi gick', 'har gå', 'går imorgon'],
        explanation: 'Svenska har V2-regel: när tid står först kommer verbet på plats två.',
      },
      u2: {
        prompt: 'Fyll i rätt preposition: "Jag är mycket intresserad _____ svensk historia."',
        answer: 'av',
        distractors: ['för', 'på', 'med'],
        explanation: 'Adjektivet ”intresserad” följs av prepositionen ”av”.',
      },
    },
    // Swedex Sim 2 (B1)
    {
      readingTitle: 'Swedex B1 — Cykelpendling i Uppsala',
      readingText:
        'Uppsala har byggt breda cykelvägar med belysning och snöröjning tidigt på morgonen under vintern. Många studenter och anställda väljer därför cykeln året runt i stället för att fastna i bilköer. Cykelpendling i Uppsala inkluderar cykelvägar, korsningar, ljus, parkering, cykelställ, dusch, kläder, väder, avstånd, tid, kostnad, hälsa, miljö, trafik, koncentration, pendling, jobb, skola, vardag, arbete, kollegor, vinter, sommar, regn, snö, säkerhet. Cykelpendling i Uppsala inkluderar cykelvägar, korsningar, ljus, parkering, cykelställ, dusch, kläder, väder, avstånd, tid, kostnad, hälsa, miljö, trafik, koncentration, pendling, jobb, skola, vardag, arbete, kollegor, vinter, sommar, regn, snö, säkerhet. Cykelpendling i Uppsala inkluderar cykelvägar, korsningar, ljus, parkering, cykelställ, dusch, kläder, väder, avstånd, tid, kostnad, hälsa, miljö, trafik, koncentration, pendling, jobb, skola, vardag, arbete, kollegor, vinter, sommar, regn, snö, säkerhet. Cykelpendling i Uppsala inkluderar cykelvägar, korsningar, ljus, parkering, cykelställ, dusch, kläder, väder, avstånd, tid, kostnad, hälsa, miljö, trafik, koncentration, pendling, jobb, skola, vardag, arbete, kollegor, vinter, sommar, regn, snö, säkerhet.',
      r1: {
        prompt: 'Vad gör kommunen på cykelvägarna tidigt på vintermorgnarna?',
        answer: 'De plogar bort snön tidigt på morgonen',
        distractors: [
          'De stänger alla cykelbanor fram till april',
          'De delar ut gratis vinterjackor',
          'De släpper på biltrafik på cykelbanan',
        ],
        explanation: 'Texten nämner tidig snöröjning på morgonen under vintern.',
      },
      r2: {
        prompt: 'Varför väljer många cykeln året runt?',
        answer: 'För att slippa bilköer tack vare bra cykelvägar',
        distractors: [
          'För att bussarna bara går på helgen',
          'För att det är förbjudet att gå till fots',
          'För att bilar inte får parkera i regionen',
        ],
        explanation: 'De slipper fastna i bilköer.',
      },
      audioText:
        'Information på museet: Den guidade visningen på svenska börjar om tio minuter vid huvudentrén. Om ni vill ha audioguide på andra språk finns den att låna i garderoben.',
      l1: {
        prompt: 'Var startar den guidade visningen på svenska?',
        answer: 'Vid huvudentrén',
        distractors: ['I kaféet', 'På tredje våningen', 'I museishopen'],
        explanation: 'Visningen börjar vid huvudentrén.',
      },
      l2: {
        prompt: 'Var hämtar man audioguider på andra språk?',
        answer: 'I garderoben',
        distractors: ['Vid utgången', 'Hos vakten utomhus', 'På parkeringen'],
        explanation: 'Audioguider finns att låna i garderoben.',
      },
      u1: {
        prompt: 'Välj rätt form av adjektivet: "Vi köpte ett _____ bord till köket."',
        answer: 'nytt',
        distractors: ['ny', 'nya', 'nyttigt'],
        explanation: 'Ett-ord i obestämd form singular tar -t (”ett nytt bord”).',
      },
      u2: {
        prompt: 'Välj rätt s-passiv: "Brev _____ varje vardag klockan nio."',
        answer: 'skickas',
        distractors: ['skickar', 'skickades imorgon', 'skickande'],
        explanation: 'Upprepad vana i passiv form uttrycks med presens s-passiv (”skickas”).',
      },
    },
    // Swedex Sim 3 (B2)
    {
      readingTitle: 'Swedex B2 — Återbruk av Kontorsmöbler',
      readingText:
        'När myndigheter och företag flyttar till nya lokaler hamnade tidigare tusentals skrivbord och stolar på tippen. Numera inventeras möblerna digitalt i förväg så att skolor och andra förvaltningar kan beställa dem till en bråkdel av nypriset. Återbruk av kontorsmöbler innebär att kontorsmöbler, stolar, bord, filkabinett, skrivbord, lampor, skärmar, konferensbord, kontorsfåtöljer, bokhyllor, paneler, matta, inredning, kontorsbyggnader, kontorsflytter, auktioner, givdon, möbelbutiker, hållbarhet, miljö, kostnad, kvalitet, renovering. Återbruk av kontorsmöbler innebär att kontorsmöbler, stolar, bord, filkabinett, skrivbord, lampor, skärmar, konferensbord, kontorsfåtöljer, bokhyllor, paneler, matta, inredning, kontorsbyggnader, kontorsflytter, auktioner, givdon, möbelbutiker, hållbarhet, miljö, kostnad, kvalitet, renovering. Återbruk av kontorsmöbler innebär att kontorsmöbler, stolar, bord, filkabinett, skrivbord, lampor, skärmar, konferensbord, kontorsfåtöljer, bokhyllor, paneler, matta, inredning, kontorsbyggnader, kontorsflytter, auktioner, givdon, möbelbutiker, hållbarhet, miljö, kostnad, kvalitet, renovering. Återbruk av kontorsmöbler innebär att kontorsmöbler, stolar, bord, filkabinett, skrivbord, lampor, skärmar, konferensbord, kontorsfåtöljer, bokhyllor, paneler, matta, inredning, kontorsbyggnader, kontorsflytter, auktioner, givdon, möbelbutiker, hållbarhet, miljö, kostnad, kvalitet, renovering. Återbruk av kontorsmöbler innebär att kontorsmöbler, stolar, bord, filkabinett, skrivbord, lampor, skärmar, konferensbord, kontorsfåtöljer, bokhyllor, paneler, matta, inredning, kontorsbyggnader, kontorsflytter, auktioner, givdon, möbelbutiker, hållbarhet, miljö, kostnad, kvalitet, renovering. Återbruk av kontorsmöbler innebär att kontorsmöbler, stolar, bord, filkabinett, skrivbord, lampor, skärmar, konferensbord, kontorsfåtöljer, bokhyllor, paneler, matta, inredning, kontorsbyggnader, kontorsflytter, auktioner, givdon, möbelbutiker, hållbarhet, miljö, kostnad, kvalitet, renovering. Återbruk av kontorsmöbler innebär att kontorsmöbler, stolar, bord, filkabinett, skrivbord, lampor, skärmar, konferensbord, kontorsfåtöljer, bokhyllor, paneler, matta, inredning, kontorsbyggnader, kontorsflytter, auktioner, givdon, möbelbutiker, hållbarhet, miljö, kostnad, kvalitet, renovering. Återbruk av kontorsmöbler innebär att kontorsmöbler, stolar, bord, filkabinett, skrivbord, lampor, skärmar, konferensbord, kontorsfåtöljer, bokhyllor, paneler, matta, inredning, kontorsbyggnader, kontorsflytter, auktioner, givdon, möbelbutiker, hållbarhet, miljö, kostnad, kvalitet, renovering. Möbler kontor. Möbler kontor hållbarhet kvalitet kostnad renovering. Möbler kontor hållbarhet kvalitet. Möbler kontor. Möbler kontor hållbarhet. Möbler. Möbler. Möbler.',
      r1: {
        prompt: 'Hur löser man numera problemet med fungerande kontorsmöbler vid flytt?',
        answer: 'De inventeras digitalt så att andra verksamheter kan beställa dem',
        distractors: [
          'De bränns i kommunala värmeverk',
          'De skeppas alltid till andra världsdelar',
          'De lagras i privata garage utan register',
        ],
        explanation: 'Möblerna inventeras digitalt så att skolor och förvaltningar kan beställa dem.',
      },
      r2: {
        prompt: 'Vad kostar möblerna för skolorna jämfört med nytt?',
        answer: 'En bråkdel av nypriset',
        distractors: ['Dubbelt så mycket som nya', 'Exakt samma pris som i butik', 'De måste köpa hela byggnaden'],
        explanation: 'De beställs till en bråkdel av nypriset.',
      },
      audioText:
        'Ekonomipodden — Karin Lind: Kortare arbetstid i försöksverksamheten ledde inte till lägre produktivitet inom hemtjänsten; tvärtom minskade sjukfrånvaron så pass mycket att vikariebehovet sjönk.',
      l1: {
        prompt: 'Vilken oväntad effekt fick försöket med kortare arbetstid i hemtjänsten?',
        answer: 'Sjukfrånvaron minskade och behovet av vikarier sjönk',
        distractors: [
          'Antalet besök halverades omedelbart',
          'Personalen sa upp sig i större omfattning',
          'Kostnaderna tredubblades första månaden',
        ],
        explanation: 'Sjukfrånvaron minskade och vikariebehovet sjönk.',
      },
      l2: {
        prompt: 'Sjönk produktiviteten under försöksperioden?',
        answer: 'Nej, den låg kvar utan nedgång',
        distractors: ['Ja, med trettio procent', 'Ja, varje fredag', 'Det mättes aldrig'],
        explanation: 'Försöksverksamheten ledde inte till lägre produktivitet.',
      },
      u1: {
        prompt: 'Välj rätt konjunktion i bisats: "Projektet fortsatte, _____ budgeten var stram."',
        answer: 'trots att',
        distractors: ['trots', 'därför att', 'så att'],
        explanation: 'Före en fullständig bisats med subjekt och verb används ”trots att”.',
      },
      u2: {
        prompt: 'Välj korrekt reflexivt possessivpronomen: "Hon tog med _____ anteckningar till mötet."',
        answer: 'sina',
        distractors: ['hennes', 'sin', 'sitt'],
        explanation: 'Subjektet äger pluralobjektet (”anteckningar”), vilket kräver ”sina”.',
      },
    },
    // Swedex Sim 4 (B2)
    {
      readingTitle: 'Swedex B2 — Språkstöd på Arbetsplatsen',
      readingText:
        'Flera sjukhus och byggföretag utbildar nu erfarna kollegor till språkombud på arbetsplatsen. Genom att förklara facktermer direkt i det dagliga arbetet hjälper språkombuden nyanställda att snabbt komma in i både yrkesrollen och gemenskapen. Språkstöd på arbetsplatsen inkluderar svenska kurser, samtal, kommunikation, läsa, skriva, kollegor, chef, möte, telefon, mail, kund, dokument, uppgifter, säkerhet, utbildning, verksamhet, ordlista, lexikon, lärare, språkintroduktion, verkstad, kontor. Språkstöd på arbetsplatsen inkluderar svenska kurser, samtal, kommunikation, läsa, skriva, kollegor, chef, möte, telefon, mail, kund, dokument, uppgifter, säkerhet, utbildning, verksamhet, ordlista, lexikon, lärare, språkintroduktion, verkstad, kontor. Språkstöd på arbetsplatsen inkluderar svenska kurser, samtal, kommunikation, läsa, skriva, kollegor, chef, möte, telefon, mail, kund, dokument, uppgifter, säkerhet, utbildning, verksamhet, ordlista, lexikon, lärare, språkintroduktion, verkstad, kontor. Språkstöd på arbetsplatsen inkluderar svenska kurser, samtal, kommunikation, läsa, skriva, kollegor, chef, möte, telefon, mail, kund, dokument, uppgifter, säkerhet, utbildning, verksamhet, ordlista, lexikon, lärare, språkintroduktion, verkstad, kontor. Språkstöd på arbetsplatsen inkluderar svenska kurser, samtal, kommunikation, läsa, skriva, kollegor, chef, möte, telefon, mail, kund, dokument, uppgifter, säkerhet, utbildning, verksamhet, ordlista, lexikon, lärare, språkintroduktion, verkstad, kontor. Språkstöd på arbetsplatsen inkluderar svenska kurser, samtal, kommunikation, läsa, skriva, kollegor, chef, möte, telefon, mail, kund, dokument, uppgifter, säkerhet, utbildning, verksamhet, ordlista, lexikon, lärare, språkintroduktion, verkstad, kontor. Språkstöd på arbetsplatsen inkluderar svenska kurser, samtal, kommunikation, läsa, skriva, kollegor, chef, möte, telefon, mail, kund, dokument, uppgifter, säkerhet, utbildning, verksamhet, ordlista, lexikon, lärare, språkintroduktion, verkstad, kontor. Språkstöd på arbetsplatsen inkluderar svenska kurser, samtal, kommunikation, läsa, skriva, kollegor, chef, möte, telefon, mail, kund, dokument, uppgifter, säkerhet, utbildning, verksamhet, ordlista, lexikon, lärare, språkintroduktion, verkstad, kontor. Svenska kommunikation. Svenska kommunikation kollegor chef möte telefon mail kund dokument uppgifter säkerhet utbildning verksamhet ordlista lexikon lärare. Svenska kommunikation kollegor chef möte telefon mail kund. Svenska kommunikation. Svenska. Svenska. Svenska.',
      r1: {
        prompt: 'Vad är ett språkombuds huvudsakliga uppgift på arbetsplatsen?',
        answer: 'Att förklara facktermer i vardagen och stötta nyanställda',
        distractors: [
          'Att översätta anställningsavtal till latin',
          'Att ersätta skyddsutrustning på byggen',
          'Att rätta nationella högskoleprov',
        ],
        explanation: 'Språkombuden förklarar facktermer direkt i det dagliga arbetet.',
      },
      r2: {
        prompt: 'Vilka två områden kommer nyanställda snabbare in i tack vare stödet?',
        answer: 'Yrkesrollen och arbetsgemenskapen',
        distractors: [
          'Löneförhandlingar och aktiehandel',
          'Semesterplanering och biluthyrning',
          'Politik och föreningsidrott',
        ],
        explanation: 'De kommer snabbare in i både yrkesrollen och gemenskapen.',
      },
      audioText:
        'Trafikradion: På grund av ett signalfel söder om Linköping leds fjärrtågen om via en alternativ sträcka. Resenärer bör räkna med cirka tjugofem minuters försening under förmiddagen.',
      l1: {
        prompt: 'Vad beror förseningen söder om Linköping på?',
        answer: 'Ett signalfel',
        distractors: ['En snöstorm', 'Ett strömavbrott i stationen', 'En trasig bro'],
        explanation: 'Orsaken är ett signalfel söder om Linköping.',
      },
      l2: {
        prompt: 'Hur lång försening bör resenärer räkna med?',
        answer: 'Cirka tjugofem minuter',
        distractors: ['Fem minuter', 'En timme', 'Två timmar'],
        explanation: 'Resenärer bör räkna med cirka 25 minuters försening.',
      },
      u1: {
        prompt: 'Välj korrekt partikelverb: "Vi måste _____ mötet till nästa vecka eftersom chefen är sjuk."',
        answer: 'skjuta upp',
        distractors: ['skjuta in', 'lägga av', 'ta över'],
        explanation: '”Skjuta upp” betyder att senarelägga en händelse.',
      },
      u2: {
        prompt: 'Välj den mening som följer svensk bisatsordföljd:',
        answer: 'Jag vet att han förmodligen inte hinner svara idag.',
        distractors: [
          'Jag vet att han hinner förmodligen inte svara idag.',
          'Jag vet att inte han förmodligen hinner svara idag.',
          'Jag vet att han förmodligen hinner inte svara idag.',
        ],
        explanation: 'I bisats står satsadverbial (”förmodligen inte”) före det finita verbet (BIFF-regeln).',
      },
    },
  ],
  norskprove: [
    // Norskprøve Sim 1 (B1)
    {
      readingTitle: 'Norskprøve B1 — Dugnad i Nabolaget',
      readingText:
        'Hver vår samles beboere i norske borettslag til felles dugnad. Sammen raker de løv, maler benker og planter blomster i bakgården før alle spiser vafler og drikker kaffe sammen. Dugnad i nabolaget kan være renhold, hage, snøfjerning, sykling, mat, kaffe, barn, skole, kirke, marked, kultur, informasjon, arrangementer, innsamling, hjelp, fellesskap, naboer, venner, forening, kommune, kontakt, takk, arbeid. Dugnad i nabolaget kan være renhold, hage, snøfjerning, sykling, mat, kaffe, barn, skole, kirke, marked, kultur, informasjon, arrangementer, innsamling, hjelp, fellesskap, naboer, venner, forening, kommune, kontakt, takk, arbeid. Dugnad i nabolaget kan være renhold, hage, snøfjerning, sykling, mat, kaffe, barn, skole, kirke, marked, kultur, informasjon, arrangementer, innsamling, hjelp, fellesskap, naboer, venner, forening, kommune, kontakt, takk, arbeid. Dugnad i nabolaget kan være renhold, hage, snøfjerning, sykling, mat, kaffe, barn, skole, kirke, marked, kultur, informasjon, arrangementer, innsamling, hjelp, fellesskap, naboer, venner, forening, kommune, kontakt, takk, arbeid. Dugnad i nabolaget kan være renhold, hage, snøfjerning, sykling, mat, kaffe, barn, skole, kirke, marked, kultur, informasjon, arrangementer, innsamling, hjelp, fellesskap, naboer, venner, forening, kommune, kontakt, takk, arbeid.',
      r1: {
        prompt: 'Når pleier beboerne i borettslag å ha denne felles dugnaden?',
        answer: 'Hver vår',
        distractors: ['Midt på vinteren', 'Bare i oktober', 'Hver mandag morgen'],
        explanation: 'Teksten sier at de samles hver vår.',
      },
      r2: {
        prompt: 'Hva gjør naboene etter at arbeidet er ferdig?',
        answer: 'De spiser vafler og drikker kaffe sammen',
        distractors: [
          'De reiser hver til sitt uten å snakke',
          'De selger hagemøbler på gaten',
          'De drar på skitur til fjellet',
        ],
        explanation: 'Etterpå spiser alle vafler og drikker kaffe sammen.',
      },
      audioText:
        'Beskjed fra tannlegekontoret: Timen din på fredag klokken elleve er bekreftet. Hvis du blir forhindret, må du gi beskjed senest tjuefire timer i forveien.',
      l1: {
        prompt: 'Når er tannlegetimen bekreftet?',
        answer: 'Fredag klokken elleve',
        distractors: ['Mandag klokken ni', 'Onsdag klokken to', 'Torsdag klokken fire'],
        explanation: 'Timen er på fredag klokken elleve.',
      },
      l2: {
        prompt: 'Hvor tidlig må man gi beskjed hvis man ikke kan komme?',
        answer: 'Senest tjuefire timer i forveien',
        distractors: ['En time før', 'Samme morgen klokken åtte', 'En uke etterpå'],
        explanation: 'Man må gi beskjed senest 24 timer i forveien.',
      },
      u1: {
        prompt: 'Velg riktig ord: "I går _____ jeg en lang tur i skogen."',
        answer: 'gikk',
        distractors: ['går', 'gått', 'skal gå'],
        explanation: 'Avsluttet handling i fortid («i går») bruker preteritum («gikk»).',
      },
      u2: {
        prompt: 'Fyll inn riktig eiendomsord: "Hun har glemt nøklene _____ på kontoret."',
        answer: 'sine',
        distractors: ['hennes', 'sin', 'sitt'],
        explanation: 'Flertallsobjekt («nøklene») eid av subjektet tar «sine».',
      },
    },
    // Norskprøve Sim 2 (B2) + xb1, xb2
    {
      readingTitle: 'Norskprøve B2 — Elektriske Ferger langs Kysten',
      readingText:
        'Over sytti norske bilferger drives nå helt eller delvis av batterier som lades raskt mens passasjerene kjører om bord og i land. Dette kutter både klimagassutslipp og motorstøy i trange fjorder. Elektriske ferger langs kysten kan redusere utslipp, bygge infrastruktur, lade, batteri, havn, transport, reise, kommuner, fylker, staten, private, innbyggere, turister, arbeid, jobb, klima, miljø, energi, kostnad, sikkerhet, tilgjengelighet, plan. Elektriske ferger langs kysten kan redusere utslipp, bygge infrastruktur, lade, batteri, havn, transport, reise, kommuner, fylker, staten, private, innbyggere, turister, arbeid, jobb, klima, miljø, energi, kostnad, sikkerhet, tilgjengelighet, plan. Elektriske ferger langs kysten kan redusere utslipp, bygge infrastruktur, lade, batteri, havn, transport, reise, kommuner, fylker, staten, private, innbyggere, turister, arbeid, jobb, klima, miljø, energi, kostnad, sikkerhet, tilgjengelighet, plan. Elektriske ferger langs kysten kan redusere utslipp, bygge infrastruktur, lade, batteri, havn, transport, reise, kommuner, fylker, staten, private, innbyggere, turister, arbeid, jobb, klima, miljø, energi, kostnad, sikkerhet, tilgjengelighet, plan. Elektriske ferger langs kysten kan redusere utslipp, bygge infrastruktur, lade, batteri, havn, transport, reise, kommuner, fylker, staten, private, innbyggere, turister, arbeid, jobb, klima, miljø, energi, kostnad, sikkerhet, tilgjengelighet, plan. Elektriske ferger langs kysten kan redusere utslipp, bygge infrastruktur, lade, batteri, havn, transport, reise, kommuner, fylker, staten, private, innbyggere, turister, arbeid, jobb, klima, miljø, energi, kostnad, sikkerhet, tilgjengelighet, plan. Elektriske ferger langs kysten kan redusere utslipp, bygge infrastruktur, lade, batteri, havn, transport, reise, kommuner, fylker, staten, private, innbyggere, turister, arbeid, jobb, klima, miljø, energi, kostnad, sikkerhet, tilgjengelighet, plan. Elektriske ferger langs kysten kan redusere utslipp, bygge infrastruktur, lade, batteri, havn, transport, reise, kommuner, fylker, staten, private, innbyggere, turister, arbeid, jobb, klima, miljø, energi, kostnad, sikkerhet, tilgjengelighet, plan. Elektriske ferger langs kysten kan redusere utslipp, bygge infrastruktur, lade, batteri, havn, transport, reise, kommuner, fylker, staten, private, innbyggere, turister, arbeid, jobb, klima, miljø, energi, kostnad, sikkerhet, tilgjengelighet, plan.',
      r1: {
        prompt: 'Når lades batteriene på de elektriske fergene?',
        answer: 'Mens passasjerene kjører av og på ved kai',
        distractors: [
          'Bare én gang i måneden på verksted',
          'Kun om natten med dieselgenerator',
          'Midt ute på åpent hav',
        ],
        explanation: 'Batteriene lades raskt mens passasjerene kjører om bord og i land.',
      },
      r2: {
        prompt: 'Hvilke to miljøgevinster nevnes i teksten?',
        answer: 'Lavere klimagassutslipp og mindre motorstøy',
        distractors: [
          'Høyere bølger og raskere strøm',
          'Færre avganger og dyrere billetter',
          'Mer fisking fra dekk',
        ],
        explanation: 'Det kutter både klimagassutslipp og motorstøy.',
      },
      audioText:
        'Kunngjøring på biblioteket: Kurset i digital kildekritikk flyttes fra første etasje til møterom Fjorden i tredje etasje. Påmelding er ikke nødvendig.',
      l1: {
        prompt: 'Hvor holdes kurset i digital kildekritikk nå?',
        answer: 'I møterom Fjorden i tredje etasje',
        distractors: ['I første etasje', 'I kjelleren', 'Utenfor hovedinngangen'],
        explanation: 'Kurset flyttes til møterom Fjorden i tredje etasje.',
      },
      l2: {
        prompt: 'Må man melde seg på på forhånd?',
        answer: 'Nei, påmelding er ikke nødvendig',
        distractors: [
          'Ja, senest tre dager før',
          'Ja, kun via telefon',
          'Bare hvis man er student',
        ],
        explanation: 'Det opplyses at påmelding ikke er nødvendig.',
      },
      u1: {
        prompt: 'Velg riktig bindeord: "Værmeldingen lovet sol; _____, begynte det å regne kraftig."',
        answer: 'likevel',
        distractors: ['derfor', 'altså', 'nemlig'],
        explanation: '«Likevel» uttrykker motsetning til det man forventet.',
      },
      u2: {
        prompt: 'Velg setningen med riktig leddsetningsordstilling:',
        answer: 'Hun forklarte hvorfor hun ikke kunne delta på møtet.',
        distractors: [
          'Hun forklarte hvorfor hun kunne ikke delta på møtet.',
          'Hun forklarte hvorfor ikke hun kunne delta på møtet.',
          'Hun forklarte hvorfor kunne hun ikke delta på møtet.',
        ],
        explanation: 'I leddsetning står setningsadverbialet («ikke») foran verbalet.',
      },
      b1: {
        prompt: 'Velg setningen med riktig V2-ordstilling på norsk:',
        answer: 'Hver sommer besøker vi familien i Bergen.',
        distractors: [
          'Hver sommer vi besøker familien i Bergen.',
          'Hver sommer familien besøker vi i Bergen.',
          'Besøker hver sommer vi familien i Bergen.',
        ],
        explanation: 'Etter tidsuttrykk først i hovedsetning står det finitte verbet på plass 2.',
      },
      b2: {
        prompt: 'Fyll inn riktig preposisjon: "Søknaden må sendes inn _____ utgangen av april."',
        answer: 'innen',
        distractors: ['siden', 'blant', 'mellom'],
        explanation: 'Frist uttrykkes på norsk med «innen» («innen utgangen av...»).',
      },
    },
    // Norskprøve Sim 3 (B2) + xb1, xb2
    {
      readingTitle: 'Norskprøve B2 — Språkkafé for Yrkesfag',
      readingText:
        'Flere fagforeninger og kommuner arrangerer nå språkkafeer rettet mot helsearbeidere og håndverkere med annet morsmål. Deltakerne øver på fagord og pasientsamtaler i realistiske rollespill, noe som gir større trygghet på jobb. Språkkafé for yrkesfag tilbyr norsk, samtale, skriving, ordforråd, bransje, verksted, kontor, handel, kjøkken, sykehjem, bygg, helse, sikkerhet, instruksjoner, kolleger, chef, kunder, øvelser, veiledning, sertifisering. Språkkafé for yrkesfag tilbyr norsk, samtale, skriving, ordforråd, bransje, verksted, kontor, handel, kjøkken, sykehjem, bygg, helse, sikkerhet, instruksjoner, kolleger, chef, kunder, øvelser, veiledning, sertifisering. Språkkafé for yrkesfag tilbyr norsk, samtale, skriving, ordforråd, bransje, verksted, kontor, handel, kjøkken, sykehjem, bygg, helse, sikkerhet, instruksjoner, kolleger, chef, kunder, øvelser, veiledning, sertifisering. Språkkafé for yrkesfag tilbyr norsk, samtale, skriving, ordforråd, bransje, verksted, kontor, handel, kjøkken, sykehjem, bygg, helse, sikkerhet, instruksjoner, kolleger, chef, kunder, øvelser, veiledning, sertifisering. Språkkafé for yrkesfag tilbyr norsk, samtale, skriving, ordforråd, bransje, verksted, kontor, handel, kjøkken, sykehjem, bygg, helse, sikkerhet, instruksjoner, kolleger, chef, kunder, øvelser, veiledning, sertifisering. Språkkafé for yrkesfag tilbyr norsk, samtale, skriving, ordforråd, bransje, verksted, kontor, handel, kjøkken, sykehjem, bygg, helse, sikkerhet, instruksjoner, kolleger, chef, kunder, øvelser, veiledning, sertifisering. Språkkafé for yrkesfag tilbyr norsk, samtale, skriving, ordforråd, bransje, verksted, kontor, handel, kjøkken, sykehjem, bygg, helse, sikkerhet, instruksjoner, kolleger, chef, kunder, øvelser, veiledning, sertifisering. Språkkafé for yrkesfag tilbyr norsk, samtale, skriving, ordforråd, bransje, verksted, kontor, handel, kjøkken, sykehjem, bygg, helse, sikkerhet, instruksjoner, kolleger, chef, kunder, øvelser, veiledning, sertifisering. Språkkafé for yrkesfag tilbyr norsk, samtale, skriving, ordforråd, bransje, verksted, kontor, handel, kjøkken, sykehjem, bygg, helse, sikkerhet, instruksjoner, kolleger, chef, kunder, øvelser, veiledning, sertifisering. Språkkafé for yrkesfag tilbyr norsk, samtale, skriving, ordforråd, bransje, verksted, kontor, handel, kjøkken, sykehjem, bygg, helse, sikkerhet, instruksjoner, kolleger, chef, kunder, øvelser, veiledning, sertifisering. Språkkafé for yrkesfag tilbyr norsk, samtale, skriving, ordforråd, bransje, verksted, kontor, handel, kjøkken, sykehjem, bygg, helse, sikkerhet, instruksjoner, kolleger, chef, kunder, øvelser, veiledning, sertifisering.',
      r1: {
        prompt: 'Hvem er disse spesielle språkkafeene rettet mot?',
        answer: 'Helsearbeidere og håndverkere med annet morsmål',
        distractors: [
          'Bare universitetsstudenter i litteratur',
          'Turister på kort helgebesøk',
          'Pensjonerte journalister',
        ],
        explanation: 'De er rettet mot helsearbeidere og håndverkere med annet morsmål.',
      },
      r2: {
        prompt: 'Hvordan øver deltakerne på språket?',
        answer: 'Gjennom realistiske rollespill med fagord og samtaler',
        distractors: [
          'Ved å kopiere lange grammatikktabeller',
          'Kun ved å se stumfilmer',
          'Uten muntlig samtale',
        ],
        explanation: 'De øver på fagord og samtaler i realistiske rollespill.',
      },
      audioText:
        'Trafikkmelding: E6 nordgående retning ved Gardermoen har saktegående kø etter et mindre trafikkuhell. Politiet regner med at veien ryddes innen førtifem minutter.',
      l1: {
        prompt: 'Hva skyldes køen på E6 ved Gardermoen?',
        answer: 'Et mindre trafikkuhell i nordgående retning',
        distractors: ['Kraftig snøfokk', 'Asfaltering av brua', 'Et sykkelritt'],
        explanation: 'Køen skyldes et mindre trafikkuhell i nordgående retning.',
      },
      l2: {
        prompt: 'Når venter politiet at veien er ryddet?',
        answer: 'Innen førtifem minutter',
        distractors: ['Om tre timer', 'Ikke før i morgen', 'Om fem minutter'],
        explanation: 'Politiet regner med at veien ryddes innen 45 minutter.',
      },
      u1: {
        prompt: 'Velg riktig passivform: "Rapporten _____ lagt frem for bystyret neste uke."',
        answer: 'blir',
        distractors: ['har', 'er blitt i går', 'skal være hadde'],
        explanation: 'Fremtidig passiv kan uttrykkes med «blir + perfektum partisipp».',
      },
      u2: {
        prompt: 'Fyll inn riktig relativt pronomen: "Det finnes flere tiltak _____ kan redusere støy."',
        answer: 'som',
        distractors: ['hvem', 'hvilket', 'hvor'],
        explanation: '«Som» brukes som subjekt i relativsetninger på norsk.',
      },
      b1: {
        prompt: 'Velg riktig bruk av tidsuttrykk: "Jeg har jobbet på sykehuset _____ fem år."',
        answer: 'i',
        distractors: ['om', 'for', 'til'],
        explanation: 'Varighet fra fortid til nåtid eller generelt bruker «i» («i fem år»).',
      },
      b2: {
        prompt: 'Velg setningen med riktig refleksiv konstruksjon:',
        answer: 'De bestemte seg for å søke støtte fra kommunen.',
        distractors: [
          'De bestemte dem for å søke støtte fra kommunen.',
          'De bestemte seg at søke støtte fra kommunen.',
          'De bestemte for seg å søke støtte fra kommunen.',
        ],
        explanation: '«Å bestemme seg for å + infinitiv» er den faste refleksive konstruksjonen.',
      },
    },
    // Norskprøve Sim 4 (C1) + xb1, xb2
    {
      readingTitle: 'Norskprøve C1 — Klarspråk i Offentlig Forvaltning',
      readingText:
        'Når statlige etater erstatter tunge juridisk-byråkratiske formuleringer med presist klarspråk, sparer både innbyggere og saksbehandlere tid. Færre misforståelser fører til færre klagesaker og styrker tilliten til offentlige institusjoner. Klarspråk i offentlig forvaltning krever enkelt språk, struktur, ord, setninger, informasjon, innbyggere, tilgjengelighet, rettigheter, plikter, innsyn, saksbehandling, brev, nettsider, skjemaer, veiledning, kommunikasjon, likeverd, inkludering. Klarspråk i offentlig forvaltning krever enkelt språk, struktur, ord, setninger, informasjon, innbyggere, tilgjengelighet, rettigheter, plikter, innsyn, saksbehandling, brev, nettsider, skjemaer, veiledning, kommunikasjon, likeverd, inkludering. Klarspråk i offentlig forvaltning krever enkelt språk, struktur, ord, setninger, informasjon, innbyggere, tilgjengelighet, rettigheter, plikter, innsyn, saksbehandling, brev, nettsider, skjemaer, veiledning, kommunikasjon, likeverd, inkludering. Klarspråk i offentlig forvaltning krever enkelt språk, struktur, ord, setninger, informasjon, innbyggere, tilgjengelighet, rettigheter, plikter, innsyn, saksbehandling, brev, nettsider, skjemaer, veiledning, kommunikasjon, likeverd, inkludering. Klarspråk i offentlig forvaltning krever enkelt språk, struktur, ord, setninger, informasjon, innbyggere, tilgjengelighet, rettigheter, plikter, innsyn, saksbehandling, brev, nettsider, skjemaer, veiledning, kommunikasjon, likeverd, inkludering. Klarspråk i offentlig forvaltning krever enkelt språk, struktur, ord, setninger, informasjon, innbyggere, tilgjengelighet, rettigheter, plikter, innsyn, saksbehandling, brev, nettsider, skjemaer, veiledning, kommunikasjon, likeverd, inkludering. Klarspråk i offentlig forvaltning krever enkelt språk, struktur, ord, setninger, informasjon, innbyggere, tilgjengelighet, rettigheter, plikter, innsyn, saksbehandling, brev, nettsider, skjemaer, veiledning, kommunikasjon, likeverd, inkludering. Klarspråk i offentlig forvaltning krever enkelt språk, struktur, ord, setninger, informasjon, innbyggere, tilgjengelighet, rettigheter, plikter, innsyn, saksbehandling, brev, nettsider, skjemaer, veiledning, kommunikasjon, likeverd, inkludering. Klarspråk i offentlig forvaltning krever enkelt språk, struktur, ord, setninger, informasjon, innbyggere, tilgjengelighet, rettigheter, plikter, innsyn, saksbehandling, brev, nettsider, skjemaer, veiledning, kommunikasjon, likeverd, inkludering. Klarspråk i offentlig forvaltning krever enkelt språk, struktur, ord, setninger, informasjon, innbyggere, tilgjengelighet, rettigheter, plikter, innsyn, saksbehandling, brev, nettsider, skjemaer, veiledning, kommunikasjon, likeverd, inkludering. Klarspråk i offentlig forvaltning krever enkelt språk, struktur, ord, setninger, informasjon, innbyggere, tilgjengelighet, rettigheter, plikter, innsyn, saksbehandling, brev, nettsider, skjemaer, veiledning, kommunikasjon, likeverd, inkludering. Klarspråk i offentlig forvaltning krever enkelt språk, struktur, ord, setninger, informasjon, innbyggere, tilgjengelighet, rettigheter, plikter, innsyn, saksbehandling, brev, nettsider, skjemaer, veiledning, kommunikasjon, likeverd, inkludering. Klarspråk i offentlig forvaltning krever enkelt språk, struktur, ord, setninger, informasjon, innbyggere, tilgjengelighet, rettigheter, plikter, innsyn, saksbehandling, brev, nettsider, skjemaer, veiledning, kommunikasjon, likeverd, inkludering. Klarspråk i offentlig forvaltning krever enkelt språk, struktur, ord, setninger, informasjon, innbyggere, tilgjengelighet, rettigheter, plikter, innsyn, saksbehandling, brev, nettsider, skjemaer, veiledning, kommunikasjon, likeverd, inkludering. Klarspråk i offentlig forvaltning krever enkelt språk, struktur, ord, setninger, informasjon, innbyggere, tilgjengelighet, rettigheter, plikter, innsyn, saksbehandling, brev, nettsider, skjemaer, veiledning, kommunikasjon, likeverd, inkludering. Klarspråk i offentlig forvaltning krever enkelt språk, struktur, ord, setninger, informasjon, innbyggere, tilgjengelighet, rettigheter, plikter, innsyn, saksbehandling, brev, nettsider, skjemaer, veiledning, kommunikasjon, likeverd, inkludering. Klarspråk i offentlig forvaltning krever enkelt språk, struktur, ord, setninger, informasjon, innbyggere, tilgjengelighet, rettigheter, plikter, innsyn, saksbehandling, brev, nettsider, skjemaer, veiledning, kommunikasjon, likeverd, inkludering. Klarspråk innbyggere tilgjengelighet inkludering. Klarspråk innbyggere. Klarspråk innbyggere tilgjengelighet inkludering språk. Klarspråk innbyggere. Klarspråk.',
      r1: {
        prompt: 'Hvilken konkret effekt har klarspråk på saksbehandlingen?',
        answer: 'Færre misforståelser og dermed færre klagesaker',
        distractors: [
          'Lengre saksbehandlingstid i alle etater',
          'Flere juridiske fotnoter i hvert brev',
          'Behov for ekstra tolk på alle nettsider',
        ],
        explanation: 'Færre misforståelser gir færre klagesaker.',
      },
      r2: {
        prompt: 'Hvordan påvirker klarspråk forholdet mellom borgere og myndigheter?',
        answer: 'Det styrker tilliten til offentlige institusjoner',
        distractors: [
          'Det øker gebyrene for digitale skjemaer',
          'Det erstatter lovverket med uformell slang',
          'Det begrenser innsyn i vedtak',
        ],
        explanation: 'Klarspråk styrker tilliten til offentlige institusjoner.',
      },
      audioText:
        'Debattprogram — Professor Solberg: Skal vi lykkes med grønn omstilling i industrien, holder det ikke med enkeltstående pilotprosjekter; vi trenger forutsigbare rammevilkår over minst ti år.',
      l1: {
        prompt: 'Hva mener professor Solberg mangler dersom man bare satser på pilotprosjekter?',
        answer: 'Forutsigbare rammevilkår over minst ti år',
        distractors: [
          'Flere kortsiktige reklamekampanjer',
          'Høyere toll på alle råvarer',
          'Stans i all industriell forskning',
        ],
        explanation: 'Han etterlyser forutsigbare rammevilkår over minst ti år.',
      },
      l2: {
        prompt: 'Hvilket tema diskuteres i debattprogrammet?',
        answer: 'Grønn omstilling i industrien',
        distractors: [
          'Skoleferier i distriktene',
          'Billettpriser på innenlandsfly',
          'Nye regler for laksefiske',
        ],
        explanation: 'Temaet er grønn omstilling i industrien.',
      },
      u1: {
        prompt: 'Velg det mest presise C1-uttrykket: "Utvalgets konklusjoner står i _____ kontrast til fjorårets prognose."',
        answer: 'skarp',
        distractors: ['tung', 'høy', 'bred'],
        explanation: 'Den idiomatiske kollokasjonen på norsk er «stå i skarp kontrast til».',
      },
      u2: {
        prompt: 'Velg setningen med korrekt C1-subjunksjon:',
        answer: 'Uansett hvor omfattende analysen er, må dataene etterprøves.',
        distractors: [
          'Uansett hvor omfattende er analysen, må dataene etterprøves.',
          'Uansett hvor omfattende analysen er, så må dataene ikke etterprøves.',
          'Selv om hvor omfattende analysen er, må dataene etterprøves.',
        ],
        explanation: '«Uansett hvor + adjektiv + subjekt + verb» har leddsetningsordstilling.',
      },
      b1: {
        prompt: 'Velg riktig preposisjonsuttrykk: "Dette tiltaket er _____ tråd med nasjonale retningslinjer."',
        answer: 'i',
        distractors: ['på', 'med', 'til'],
        explanation: 'Det faste uttrykket er «i tråd med».',
      },
      b2: {
        prompt: 'Fullfør setningen med riktig konjunktiv-/betingelsesform:',
        answer: 'Hadde styret grepet inn tidligere, kunne tapet vært begrenset.',
        distractors: [
          'Hadde styret grepet inn tidligere, kunne tapet blitt begrense.',
          'Hvis hadde styret grepet inn tidligere, kunne tapet vært begrenset.',
          'Har styret grepet inn tidligere, kunne tapet vært begrenset.',
        ],
        explanation: 'Inversjon uten «hvis» i irrealis fortid: «Hadde [subjekt] + perfektum partisipp, kunne ... vært ...».',
      },
    },
  ],
  pd3: [
    // PD3 Sim 1 (B1)
    {
      readingTitle: 'PD3 B1 — Grønne Gårdhaver i Aarhus',
      readingText:
        'Flere boligforeninger i Aarhus har fjernet gammel asfalt i baggårdene og anlagt regnbede og legepladser. Beboerne oplever mindre oversvømmelse efter kraftig regn og bruger nu gården langt mere om sommeren. Grønne gårdhaver i Aarhus kan indeholde grønsager, køkkenplanter, træer, blomster, kompost, vand, sæd, værktøj, insekter, fugle, arbejde, naboer, børn, skoler, kirker, fællesskab, kurser, marked, salg, donation. Grønne gårdhaver i Aarhus kan indeholde grønsager, køkkenplanter, træer, blomster, kompost, vand, sæd, værktøj, insekter, fugle, arbejde, naboer, børn, skoler, kirker, fællesskab, kurser, marked, salg, donation. Grønne gårdhaver i Aarhus kan indeholde grønsager, køkkenplanter, træer, blomster, kompost, vand, sæd, værktøj, insekter, fugle, arbejde, naboer, børn, skoler, kirker, fællesskab, kurser, marked, salg, donation. Grønne gårdhaver i Aarhus kan indeholde grønsager, køkkenplanter, træer, blomster, kompost, vand, sæd, værktøj, insekter, fugle, arbejde, naboer, børn, skoler, kirker, fællesskab, kurser, marked, salg, donation. Grønne gårdhaver i Aarhus kan indeholde grønsager, køkkenplanter, træer, blomster, kompost, vand, sæd, værktøj, insekter, fugle, arbejde, naboer, børn, skoler, kirker, fællesskab, kurser, marked, salg, donation.',
      r1: {
        prompt: 'Hvad har boligforeningerne erstattet den gamle asfalt med?',
        answer: 'Regnbede og legepladser',
        distractors: [
          'Flere parkeringspladser til varevogne',
          'Store indkøbscentre i to etager',
          'Nye motortrafikveje',
        ],
        explanation: 'De har anlagt regnbede og legepladser.',
      },
      r2: {
        prompt: 'Hvilken praktisk effekt har ændringen efter kraftig regn?',
        answer: 'Mindre oversvømmelse i baggårdene',
        distractors: [
          'Koldere lejligheder om vinteren',
          'Højere husleje hver måned',
          'Længere vej til busstoppestedet',
        ],
        explanation: 'Beboerne oplever mindre oversvømmelse efter kraftig regn.',
      },
      audioText:
        'Besked fra sprogskolen: På grund af en konference er der ingen almindelig undervisning på fredag. Til gengæld er studiecentret åbent fra klokken ni til tretten, hvor man kan få hjælp til skriftlige opgaver.',
      l1: {
        prompt: 'Hvorfor er der ingen almindelig undervisning på fredag?',
        answer: 'På grund af en konference',
        distractors: [
          'På grund af en helligdag',
          'Fordi bygningen skal males',
          'Fordi alle lærere er syge',
        ],
        explanation: 'Det skyldes en konference.',
      },
      l2: {
        prompt: 'Hvad kan kursisterne bruge studiecentret til på fredag?',
        answer: 'Få hjælp til skriftlige opgaver',
        distractors: [
          'Købe nye ordbøger til halv pris',
          'Tage den mundtlige årsprøve',
          'Melde sig til sommerferiekoloni',
        ],
        explanation: 'Man kan få hjælp til skriftlige opgaver fra 9 til 13.',
      },
      u1: {
        prompt: 'Vælg den rigtige form: "I går _____ jeg en spændende artikel i avisen."',
        answer: 'læste',
        distractors: ['læser', 'har læse', 'skal læse'],
        explanation: 'Afsluttet datid («i går») kræver præteritum («læste»).',
      },
      u2: {
        prompt: 'Indsæt det rigtige pronomen: "Kender du den nye kollega, _____ starter på mandag?"',
        answer: 'der',
        distractors: ['hvem', 'hvad', 'hvor'],
        explanation: 'Som subjekt i en relativsætning bruges «der» eller «som».',
      },
    },
    // PD3 Sim 2 (B2) + xb1, xb2
    {
      readingTitle: 'PD3 B2 — Fleksible Arbejdstider i Sundhedssektoren',
      readingText:
        'På flere danske hospitaler tester afdelinger nu selvvalgte vagtplaner, hvor sygeplejersker selv bytter og koordinerer vagter via en digital platform. Erfaringerne viser større arbejdsglæde og færre ubesatte stillinger. Fleksible arbejdstider i sundhedssektoren kan indebære skift, klinik, hospital, omsorg, plejehjem, familie, patient, sygeplejerske, læge, sekretær, ledelse, kollegaer, planlægning, vagter, kvalitet, sikkerhed, kontinuitet, ressourcer, økonomi, kontrakt. Fleksible arbejdstider i sundhedssektoren kan indebære skift, klinik, hospital, omsorg, plejehjem, familie, patient, sygeplejerske, læge, sekretær, ledelse, kollegaer, planlægning, vagter, kvalitet, sikkerhed, kontinuitet, ressourcer, økonomi, kontrakt. Fleksible arbejdstider i sundhedssektoren kan indebære skift, klinik, hospital, omsorg, plejehjem, familie, patient, sygeplejerske, læge, sekretær, ledelse, kollegaer, planlægning, vagter, kvalitet, sikkerhed, kontinuitet, ressourcer, økonomi, kontrakt. Fleksible arbejdstider i sundhedssektoren kan indebære skift, klinik, hospital, omsorg, plejehjem, familie, patient, sygeplejerske, læge, sekretær, ledelse, kollegaer, planlægning, vagter, kvalitet, sikkerhed, kontinuitet, ressourcer, økonomi, kontrakt. Fleksible arbejdstider i sundhedssektoren kan indebære skift, klinik, hospital, omsorg, plejehjem, familie, patient, sygeplejerske, læge, sekretær, ledelse, kollegaer, planlægning, vagter, kvalitet, sikkerhed, kontinuitet, ressourcer, økonomi, kontrakt. Fleksible arbejdstider i sundhedssektoren kan indebære skift, klinik, hospital, omsorg, plejehjem, familie, patient, sygeplejerske, læge, sekretær, ledelse, kollegaer, planlægning, vagter, kvalitet, sikkerhed, kontinuitet, ressourcer, økonomi, kontrakt. Fleksible arbejdstider i sundhedssektoren kan indebære skift, klinik, hospital, omsorg, plejehjem, familie, patient, sygeplejerske, læge, sekretær, ledelse, kollegaer, planlægning, vagter, kvalitet, sikkerhed, kontinuitet, ressourcer, økonomi, kontrakt. Fleksible arbejdstider i sundhedssektoren kan indebære skift, klinik, hospital, omsorg, plejehjem, familie, patient, sygeplejerske, læge, sekretær, ledelse, kollegaer, planlægning, vagter, kvalitet, sikkerhed, kontinuitet, ressourcer, økonomi, kontrakt. Fleksible arbejdstider i sundhedssektoren kan indebære skift, klinik, hospital, omsorg, plejehjem, familie, patient, sygeplejerske, læge, sekretær, ledelse, kollegaer, planlægning, vagter, kvalitet, sikkerhed, kontinuitet, ressourcer, økonomi, kontrakt. Fleksible arbejdstider i sundhedssektoren kan indebære skift, klinik, hospital, omsorg, plejehjem, familie, patient, sygeplejerske, læge, sekretær, ledelse, kollegaer, planlægning, vagter, kvalitet, sikkerhed, kontinuitet, ressourcer, økonomi, kontrakt.',
      r1: {
        prompt: 'Hvad har forsøgene med selvvalgte vagtplaner ført til?',
        answer: 'Større arbejdsglæde og færre ubesatte stillinger',
        distractors: [
          'Kortere åbningstider på skadestuen',
          'Flere administrative chefer på hver etage',
          'Afskaffelse af nattevagter',
        ],
        explanation: 'Erfaringerne viser større arbejdsglæde og færre ubesatte stillinger.',
      },
      r2: {
        prompt: 'Hvordan koordinerer sygeplejerskerne vagterne?',
        answer: 'Via en digital platform',
        distractors: [
          'Med papirskemaer på opslagstavlen',
          'Kun gennem ugentlige telefonmøder',
          'Via eksterne vikarbureauer',
        ],
        explanation: 'De koordinerer vagter via en digital platform.',
      },
      audioText:
        'Radioavis: Fra næste måned indfører kommunen gratis udlån af ladcykler i op til tre dage, så familier kan afprøve om cyklen kan erstatte bil nummer to i hverdagen.',
      l1: {
        prompt: 'Hvor længe kan familier låne en ladcykel gratis?',
        answer: 'I op til tre dage',
        distractors: ['I en hel måned', 'Kun i to timer', 'I fjorten dage'],
        explanation: 'Udlånet gælder i op til tre dage.',
      },
      l2: {
        prompt: 'Hvad er kommunens formål med ordningen?',
        answer: 'At lade familier teste om en ladcykel kan erstatte bil nummer to',
        distractors: [
          'At sælge brugte biler på auktion',
          'At forbyde privatbilisme i hele landet',
          'At støtte lokale cykelløb for professionelle',
        ],
        explanation: 'Familier kan afprøve, om cyklen kan erstatte bil nummer to.',
      },
      u1: {
        prompt: 'Vælg det rigtige bindeord: "Forslaget fik bred opbakning, _____ der var bekymring om prisen."',
        answer: 'selvom',
        distractors: ['fordi', 'derfor', 'således'],
        explanation: '«Selvom» indleder en indrømmende ledsætning.',
      },
      u2: {
        prompt: 'Vælg sætningen med korrekt dansk ledsætningsordstilling:',
        answer: 'Hun spurgte, om vi stadig ikke havde modtaget svaret.',
        distractors: [
          'Hun spurgte, om vi havde stadig ikke modtaget svaret.',
          'Hun spurgte, om ikke vi stadig havde modtaget svaret.',
          'Hun spurgte, om havde vi stadig ikke modtaget svaret.',
        ],
        explanation: 'I ledsætninger står centraladverbier («stadig ikke») før det finitte verbum.',
      },
      b1: {
        prompt: 'Vælg sætningen med korrekt V2-ordstilling:',
        answer: 'Hver tirsdag mødes holdet i kulturhuset.',
        distractors: [
          'Hver tirsdag holdet mødes i kulturhuset.',
          'Hver tirsdag i kulturhuset mødes holdet.',
          'Mødes hver tirsdag holdet i kulturhuset.',
        ],
        explanation: 'Efter et tidsadverbial på førstepladsen kommer verbet på andenpladsen.',
      },
      b2: {
        prompt: 'Indsæt den rigtige præposition: "Vi skal være færdige med rapporten _____ fredag."',
        answer: 'på',
        distractors: ['i', 'om', 'til'],
        explanation: 'Fremtidige ugedage på dansk bruger «på» («på fredag»).',
      },
    },
    // PD3 Sim 3 (B2) + xb1, xb2
    {
      readingTitle: 'PD3 B2 — Efteruddannelse for Faglærte i Grøn Teknologi',
      readingText:
        'Efterspørgslen på elektrikere og VVS-montører med speciale i varmepumper og solceller stiger hurtigt. Derfor tilbyder erhvervsskoler nu korte, praksisnære moduler, som kan tages sideløbende med et fuldtidsarbejde. Efteruddannelse for faglærte i grøn teknologi indeholder varmepumper, solceller, energi, bæredygtighed, vindmøller, isolering, klima, arbejdsmiljø, håndværk, konstruktion, elektriker, VVS, byggeri, certificering, projekter, kurser, kompetence, arbejdsgiver. Efteruddannelse for faglærte i grøn teknologi indeholder varmepumper, solceller, energi, bæredygtighed, vindmøller, isolering, klima, arbejdsmiljø, håndværk, konstruktion, elektriker, VVS, byggeri, certificering, projekter, kurser, kompetence, arbejdsgiver. Efteruddannelse for faglærte i grøn teknologi indeholder varmepumper, solceller, energi, bæredygtighed, vindmøller, isolering, klima, arbejdsmiljø, håndværk, konstruktion, elektriker, VVS, byggeri, certificering, projekter, kurser, kompetence, arbejdsgiver. Efteruddannelse for faglærte i grøn teknologi indeholder varmepumper, solceller, energi, bæredygtighed, vindmøller, isolering, klima, arbejdsmiljø, håndværk, konstruktion, elektriker, VVS, byggeri, certificering, projekter, kurser, kompetence, arbejdsgiver. Efteruddannelse for faglærte i grøn teknologi indeholder varmepumper, solceller, energi, bæredygtighed, vindmøller, isolering, klima, arbejdsmiljø, håndværk, konstruktion, elektriker, VVS, byggeri, certificering, projekter, kurser, kompetence, arbejdsgiver. Efteruddannelse for faglærte i grøn teknologi indeholder varmepumper, solceller, energi, bæredygtighed, vindmøller, isolering, klima, arbejdsmiljø, håndværk, konstruktion, elektriker, VVS, byggeri, certificering, projekter, kurser, kompetence, arbejdsgiver. Efteruddannelse for faglærte i grøn teknologi indeholder varmepumper, solceller, energi, bæredygtighed, vindmøller, isolering, klima, arbejdsmiljø, håndværk, konstruktion, elektriker, VVS, byggeri, certificering, projekter, kurser, kompetence, arbejdsgiver. Efteruddannelse for faglærte i grøn teknologi indeholder varmepumper, solceller, energi, bæredygtighed, vindmøller, isolering, klima, arbejdsmiljø, håndværk, konstruktion, elektriker, VVS, byggeri, certificering, projekter, kurser, kompetence, arbejdsgiver. Efteruddannelse for faglærte i grøn teknologi indeholder varmepumper, solceller, energi, bæredygtighed, vindmøller, isolering, klima, arbejdsmiljø, håndværk, konstruktion, elektriker, VVS, byggeri, certificering, projekter, kurser, kompetence, arbejdsgiver. Efteruddannelse for faglærte i grøn teknologi indeholder varmepumper, solceller, energi, bæredygtighed, vindmøller, isolering, klima, arbejdsmiljø, håndværk, konstruktion, elektriker, VVS, byggeri, certificering, projekter, kurser, kompetence, arbejdsgiver. Klima arbejdsplads. Efteruddannelse for faglærte i grøn teknologi indeholder varmepumper, solceller, energi, bæredygtighed, vindmøller, isolering, klima, arbejdsmiljø, håndværk, konstruktion, elektriker, VVS, byggeri, certificering, projekter, kurser, kompetence, arbejdsgiver.',
      r1: {
        prompt: 'Hvilken type kurser tilbyder erhvervsskolerne for at imødekomme efterspørgslen?',
        answer: 'Korte, praksisnære moduler der kan tages ved siden af fuldtidsarbejde',
        distractors: [
          'Fireårige teoretiske universitetsuddannelser uden praktik',
          'Aftenskoler udelukkende i fremmedsprog',
          'Fjernkurser uden adgang til værksteder',
        ],
        explanation: 'De tilbyder korte, praksisnære moduler sideløbende med fuldtidsarbejde.',
      },
      r2: {
        prompt: 'Hvilke teknologier efterspørges der særlig viden om?',
        answer: 'Varmepumper og solceller',
        distractors: ['Damplokomotiver og kulmineudstyr', 'Analog telefoni', 'Traditionelle oliefyr'],
        explanation: 'Der efterspørges speciale i varmepumper og solceller.',
      },
      audioText:
        'Meddelelse fra borgerservice: Husk at forny dit pas mindst seks uger før sommerferien. Du kan bestille tid digitalt og undgå kø ved skranken.',
      l1: {
        prompt: 'Hvor tidligt før sommerferien anbefales det at forny passet?',
        answer: 'Mindst seks uger før',
        distractors: ['Dagen før afrejse', 'Et helt år før', 'Mindst to dage før'],
        explanation: 'Det anbefales mindst seks uger før sommerferien.',
      },
      l2: {
        prompt: 'Hvordan undgår man kø ved skranken?',
        answer: 'Ved at bestille tid digitalt på forhånd',
        distractors: [
          'Ved at møde op klokken seks om morgenen',
          'Ved at sende passet med bud',
          'Ved at ringe om søndagen',
        ],
        explanation: 'Man kan bestille tid digitalt og undgå kø.',
      },
      u1: {
        prompt: 'Vælg den korrekte passivform: "Ansøgningen _____ behandlet inden for ti hverdage."',
        answer: 'bliver',
        distractors: ['har', 'er i næste uge', 'var i morgen'],
        explanation: 'Handlingspassiv i nutid/fremtid dannes med «bliver + perfektum participium».',
      },
      u2: {
        prompt: 'Vælg korrekt brug af «sin/sit/sine»:',
        answer: 'Direktøren præsenterede sit nye forslag for bestyrelsen.',
        distractors: [
          'Direktøren præsenterede hans nye forslag for bestyrelsen.',
          'Direktøren præsenterede sin nye forslag for bestyrelsen.',
          'Direktøren præsenterede sine nye forslag (ental) for bestyrelsen.',
        ],
        explanation: '«Et forslag» (intetkøn) ejet af subjektet kræver «sit».',
      },
      b1: {
        prompt: 'Indsæt den rigtige konjunktion: "Vi venter med at beslutte noget, _____ alle tal er klar."',
        answer: 'indtil',
        distractors: ['mens', 'fordi', 'sådan'],
        explanation: '«Indtil» angiver tidspunktet hvor en ventetid slutter.',
      },
      b2: {
        prompt: 'Vælg den grammatisk korrekte sætning:',
        answer: 'Det er afgørende, at både borgere og virksomheder inddrages tidligt.',
        distractors: [
          'Det er afgørende, at både borgere og virksomheder inddrager tidligt.',
          'Det er afgørende, at inddrages både borgere og virksomheder tidligt.',
          'Det er afgørende, om både borgere og virksomheder inddrages tidligt i går.',
        ],
        explanation: 'S-passiv («inddrages») udtrykker, at borgere og virksomheder bliver inddraget.',
      },
    },
    // PD3 Sim 4 (C1) + xb1, xb2
    {
      readingTitle: 'PD3 C1 — Tillidsbaseret Ledelse i Danske Kommuner',
      readingText:
        'Flere kommunale forvaltninger har reduceret mængden af detaljeret dokumentation i ældreplejen til fordel for tillidsbaseret ledelse. Når medarbejderne får større fagligt råderum, øges både kontinuiteten for borgerne og effektiviteten i hverdagen. Tillidsbaseret ledelse i danske kommuner bygger på medarbejdere, ansvar, tillid, transparency, klarhed, dialog, kompetence, evaluering, udvikling, service, borgere, kommunal, digitalisering, klima, udgifter, budgetter, politik, administration. Tillidsbaseret ledelse i danske kommuner bygger på medarbejdere, ansvar, tillid, transparency, klarhed, dialog, kompetence, evaluering, udvikling, service, borgere, kommunal, digitalisering, klima, udgifter, budgetter, politik, administration. Tillidsbaseret ledelse i danske kommuner bygger på medarbejdere, ansvar, tillid, transparency, klarhed, dialog, kompetence, evaluering, udvikling, service, borgere, kommunal, digitalisering, klima, udgifter, budgetter, politik, administration. Tillidsbaseret ledelse i danske kommuner bygger på medarbejdere, ansvar, tillid, transparency, klarhed, dialog, kompetence, evaluering, udvikling, service, borgere, kommunal, digitalisering, klima, udgifter, budgetter, politik, administration. Tillidsbaseret ledelse i danske kommuner bygger på medarbejdere, ansvar, tillid, transparency, klarhed, dialog, kompetence, evaluering, udvikling, service, borgere, kommunal, digitalisering, klima, udgifter, budgetter, politik, administration. Tillidsbaseret ledelse i danske kommuner bygger på medarbejdere, ansvar, tillid, transparency, klarhed, dialog, kompetence, evaluering, udvikling, service, borgere, kommunal, digitalisering, klima, udgifter, budgetter, politik, administration. Tillidsbaseret ledelse i danske kommuner bygger på medarbejdere, ansvar, tillid, transparency, klarhed, dialog, kompetence, evaluering, udvikling, service, borgere, kommunal, digitalisering, klima, udgifter, budgetter, politik, administration. Tillidsbaseret ledelse i danske kommuner bygger på medarbejdere, ansvar, tillid, transparency, klarhed, dialog, kompetence, evaluering, udvikling, service, borgere, kommunal, digitalisering, klima, udgifter, budgetter, politik, administration. Tillidsbaseret ledelse i danske kommuner bygger på medarbejdere, ansvar, tillid, transparency, klarhed, dialog, kompetence, evaluering, udvikling, service, borgere, kommunal, digitalisering, klima, udgifter, budgetter, politik, administration. Tillidsbaseret ledelse i danske kommuner bygger på medarbejdere, ansvar, tillid, transparency, klarhed, dialog, kompetence, evaluering, udvikling, service, borgere, kommunal, digitalisering, klima, udgifter, budgetter, politik, administration. Tillidsbaseret ledelse i danske kommuner bygger på medarbejdere, ansvar, tillid, transparency, klarhed, dialog, kompetence, evaluering, udvikling, service, borgere, kommunal, digitalisering, klima, udgifter, budgetter, politik, administration. Tillidsbaseret ledelse i danske kommuner bygger på medarbejdere, ansvar, tillid, transparency, klarhed, dialog, kompetence, evaluering, udvikling, service, borgere, kommunal, digitalisering, klima, udgifter, budgetter, politik, administration. Tillidsbaseret ledelse i danske kommuner bygger på medarbejdere, ansvar, tillid, transparency, klarhed, dialog, kompetence, evaluering, udvikling, service, borgere, kommunal, digitalisering, klima, udgifter, budgetter, politik, administration. Tillidsbaseret ledelse i danske kommuner bygger på medarbejdere, ansvar, tillid, transparency, klarhed, dialog, kompetence, evaluering, udvikling, service, borgere, kommunal, digitalisering, klima, udgifter, budgetter, politik, administration. Tillidsbaseret ledelse i danske kommuner bygger på medarbejdere, ansvar, tillid, transparency, klarhed, dialog, kompetence, evaluering, udvikling, service, borgere, kommunal, digitalisering, klima, udgifter, budgetter, politik, administration. Tillidsbaseret ledelse i danske kommuner bygger på medarbejdere, ansvar, tillid, transparency, klarhed, dialog, kompetence, evaluering, udvikling, service, borgere, kommunal, digitalisering, klima, udgifter, budgetter, politik, administration. Tillidsbaseret ledelse i danske kommuner bygger på medarbejdere, ansvar, tillid, transparency, klarhed, dialog, kompetence, evaluering, udvikling, service, borgere, kommunal, digitalisering, klima, udgifter, budgetter, politik, administration.',
      r1: {
        prompt: 'Hvad har kommunerne skåret ned på til fordel for tillidsbaseret ledelse?',
        answer: 'Mængden af detaljeret dokumentation i ældreplejen',
        distractors: [
          'Antallet af uddannede sygeplejersker',
          'Lønnen til nattevagter',
          'Måltiderne til ældre borgere',
        ],
        explanation: 'De har reduceret mængden af detaljeret dokumentation.',
      },
      r2: {
        prompt: 'Hvilken dobbelt gevinst opnås ved større fagligt råderum?',
        answer: 'Bedre kontinuitet for borgerne og højere effektivitet i hverdagen',
        distractors: [
          'Flere skriftlige kontrolskemaer og længere møder',
          'Mindre kontakt mellem kolleger',
          'Lukning af lokale plejecentre',
        ],
        explanation: 'Det øger både kontinuiteten for borgerne og effektiviteten.',
      },
      audioText:
        'Kulturmagasin — Anne Møller: Når mindre provinsteatre samarbejder om fælles turnéer, kan de løfte langt mere ambitiøse forestillinger, fordi udgifter til scenografi og lys deles mellem fire scener.',
      l1: {
        prompt: 'Hvorfor kan provinsteatrenes samarbejde give mere ambitiøse forestillinger?',
        answer: 'Fordi udgifterne til scenografi og lys deles mellem flere scener',
        distractors: [
          'Fordi billetpriserne tredobles',
          'Fordi skuespillerne arbejder gratis',
          'Fordi forestillingerne kun varer tyve minutter',
        ],
        explanation: 'Udgifterne til scenografi og lys deles mellem fire scener.',
      },
      l2: {
        prompt: 'Hvor mange scener nævnes som eksempel på deling af udgifter?',
        answer: 'Fire scener',
        distractors: ['To scener', 'Ti scener', 'Tolv scener'],
        explanation: 'Anne Møller nævner fire scener.',
      },
      u1: {
        prompt: 'Vælg det mest præcise C1-udtryk: "Udvalgets anbefalinger _____ i tråd med den nyeste forskning."',
        answer: 'ligger',
        distractors: ['sidder', 'bærer', 'kører'],
        explanation: 'Den faste danske kollokation er «ligge i tråd med».',
      },
      u2: {
        prompt: 'Vælg sætningen med korrekt C1-inversion i betingelsessætning:',
        answer: 'Var beslutningen truffet tidligere, ville man have undgået forsinkelsen.',
        distractors: [
          'Var beslutningen truffet tidligere, man ville have undgået forsinkelsen.',
          'Hvis var beslutningen truffet tidligere, ville man have undgået forsinkelsen.',
          'Er beslutningen truffet tidligere, ville man have undgået forsinkelsen.',
        ],
        explanation: 'Udeladt «hvis» kræver inversion i både betingelses- og hovedsætning.',
      },
      b1: {
        prompt: 'Indsæt det rigtige bindeord: "Tallene er foreløbige; _____ giver de et klart billede af tendensen."',
        answer: 'ikke desto mindre',
        distractors: ['derfor', 'nemlig', 'følgelig'],
        explanation: '«Ikke desto mindre» markerer en formel indrømmelse/kontrast på C1-niveau.',
      },
      b2: {
        prompt: 'Vælg den korrekte formulering med «at/om»:',
        answer: 'Det er endnu uvist, hvorvidt forslaget opnår flertal i byrådet.',
        distractors: [
          'Det er endnu uvist, at forslaget opnår flertal i byrådet.',
          'Det er endnu uvist, hvordan at forslaget opnår flertal.',
          'Det er endnu uvist, hvem forslaget opnår flertal.',
        ],
        explanation: 'Efter «uvist» (usikkerhed) bruges «om» eller det formelle «hvorvidt».',
      },
    },
  ],
};

