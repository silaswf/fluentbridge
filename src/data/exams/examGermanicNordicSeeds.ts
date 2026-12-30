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
        'In mehreren Münchner Stadtteilen können Nachbarn Bohrmaschinen, Nähmaschinen oder Campingzelte gegen eine kleine Jahresgebühr ausleihen. So sparen Haushalte Geld und Platz, weil seltener genutzte Geräte gemeinschaftlich gepflegt werden.\n\nDie sogenannten Leihläden befinden sich meistens in kleinen Räumen von Nachbarschaftszentren, Kulturhäusern oder ehemaligen Ladenlokalen. Ehrenamtliche Helferinnen und Helfer prüfen jedes einzelne Gerät direkt nach der Rückgabe, reinigen bewegliche Teile und ersetzen kaputte Kleinteile, damit alles für die nächste Person sofort einsatzbereit bleibt. Wer beispielsweise nur einmal im Jahr ein schweres Regal an der Wand befestigen möchte, muss keine teure Schlagbohrmaschine kaufen und anschließend monatelang im Keller oder im Flurschrank lagern.\n\nBesonders beliebt ist das Angebot bei jungen Familien, Studierenden und älteren Menschen, die in kleinen Stadtwohnungen leben und wenig Stauraum haben. Neben klassischen Werkzeugen stehen in den Regalen oft auch Küchengeräte, hohe Leitern, Beamer für Filmabende sowie robuste Outdoor-Ausrüstung für Ausflüge in die Berge bereit. Über ein einfaches Online-System lässt sich vorab bequem nachsehen, ob der gewünschte Gegenstand am Wochenende noch frei ist. Durch die gemeinsame Nutzung entsteht ganz nebenbei neuer Kontakt im Viertel, denn beim Abholen und Zurückbringen geben sich Nachbarn häufig nützliche Tipps für eigene Projekte. Gleichzeitig freuen sich viele Mitglieder darüber, dass sie natürliche Ressourcen schonen und deutlich weniger Elektroschrott verursachen.',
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
        'Viele Berufstätige nutzen heute abendliche Online-Kurse, um neue Softwarekenntnisse zu erwerben. Besonders geschätzt wird die Möglichkeit, kurze Videolektionen flexibel nach der Arbeit anzusehen und Fragen einmal pro Woche live zu klären.\n\nGerade für Menschen mit wechselndem Schichtdienst, familiären Pflichten oder langen Arbeitswegen sind feste Präsenzseminare am späten Nachmittag oft kaum zu organisieren. Digitale Lernprogramme ermöglichen es hingegen, das eigene Lerntempo selbst zu bestimmen und anspruchsvolle Abschnitte bei Bedarf mehrfach zu wiederholen. Schon zwanzig bis dreißig Minuten am Abend reichen häufig aus, um eine neue Funktion für Tabellenkalkulation oder Bildbearbeitung Schritt für Schritt einzuüben und direkt am eigenen Laptop anhand konkreter Beispiele auszuprobieren.\n\nDamit die Teilnehmenden trotz der räumlichen Distanz nicht allein vor dem Bildschirm sitzen, bieten seriöse Kurse wöchentliche Sprechstunden per Videokonferenz an. In diesen regelmäßigen Live-Sitzungen bespricht eine erfahrene Lehrkraft typische Verständnisprobleme, beantwortet individuelle Fragen und zeigt praktische Kniffe für den Büroalltag. Zudem tauschen sich die Lernenden in kleinen Chatgruppen über Übungsaufgaben, passende Tastenkürzel und hilfreiche Vorlagen aus. Wer am Ende alle Module und einen kurzen Praxistest erfolgreich abschließt, erhält ein anerkanntes Teilnahmezertifikat für die nächste Bewerbung. Immer mehr Arbeitgeber begrüßen diese Form der Weiterbildung und übernehmen einen Teil der Kosten.',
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
        'In dicht bebauten Innenstädten wirken Kletterpflanzen an Hauswänden wie natürliche Klimaanlagen. Durch Verdunstung senken begrünte Fassaden die Oberflächentemperatur der Mauern um bis zu zehn Grad und bieten zugleich Lebensraum für Insekten und Singvögel.\n\nWenn im Hochsommer die Sonne viele Stunden lang auf dunklen Putz, Glas und Beton scheint, speichern die Gebäude enorme Wärmemengen und geben sie auch nach Sonnenuntergang nur zögerlich wieder an die Umgebung ab. Ein dichter Pflanzenmantel aus wildem Wein, Efeu oder Kletterhortensien fängt einen großen Teil dieser Sonneneinstrahlung ab, bevor sie das eigentliche Mauerwerk erreicht. Dadurch heizen sich angrenzende Wohn- und Büroräume spürbar weniger auf, was den Strombedarf für elektrische Ventilatoren oder Klimageräte deutlich senkt. Gleichzeitig schützt das dichte Laub die Bausubstanz vor starkem Schlagregen, Hagel und extremen Temperaturschwankungen zwischen Tag und Nacht, sodass teure Sanierungsarbeiten am Außenputz oft später fällig werden. Gerade in engen Hinterhöfen entsteht durch diesen kühlenden Effekt ein spürbar angenehmeres Mikroklima für alle Anwohnenden.\n\nStadtökologinnen beobachten zudem, dass begrünte Hauswände wertvolle Trittsteine in einem ansonsten stark versiegelten Umfeld bilden. Wildbienen, Hummeln und Schmetterlinge finden dort Nektar und Pollen in unerwarteter Höhe, während Spatzen, Zaunkönige und Amseln zwischen den verzweigten Trieben geschützte Nistplätze und Nahrung entdecken. Voraussetzung für diesen doppelten Nutzen ist allerdings eine sorgfältige fachliche Planung vor der Pflanzung. Je nach Beschaffenheit des Untergrunds wählt man selbstklimmende Arten mit Haftwurzeln oder stabile Rankgerüste aus verzinktem Stahl, die genügend Abstand zur Wand lassen und Fensterläden, Fugen sowie Regenrinnen dauerhaft freihalten.\n\nViele Kommunen fördern entsprechende Vorhaben mittlerweile mit finanziellen Zuschüssen, um ganze Straßenzüge widerstandsfähiger gegen zunehmende Hitzewellen zu machen. Hauseigentümerinnen und Hauseigentümer sowie Wohnungsbaugenossenschaften können Fördermittel beantragen, wenn sie zuvor eine Beratung durch zertifizierte Gartenbaubetriebe nachweisen. Auch die Frage der Wasserversorgung in trockenen Monaten wird zunehmend nachhaltig gelöst, etwa durch unterirdische Zisternen für gesammeltes Regenwasser im Innenhof oder sparsame Tröpfchenbewässerung direkt an den Wurzeln. Auf diese Weise verbinden moderne Städte effektiven Hitzeschutz, Energieeinsparung und praktische Förderung der Artenvielfalt auf engstem Raum, ohne dafür zusätzliche unbebaute Flächen versiegeln zu müssen.',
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
        'Überall in Österreich und Deutschland treffen sich Freiwillige wöchentlich mit Neuzugewanderten zum gemeinsamen Kaffeetrinken oder Behördengang. Im Mittelpunkt steht nicht trockene Grammatik, sondern alltagsnahe Gesprächspraxis und Orientierung im neuen Lebensumfeld.\n\nViele Menschen, die aus beruflichen oder persönlichen Gründen neu in ein deutschsprachiges Land ziehen, besuchen zwar rasch einen offiziellen Integrations- oder Sprachkurs, haben außerhalb des Klassenzimmers jedoch erstaunlich wenig Gelegenheit zum freien Sprechen. An der Supermarktkasse, in der Hausarztpraxis oder beim ersten Elterngespräch in der Grundschule zählen aber spontane Reaktionen, genaues Zuhören und ein sicheres Gespür für typische Redewendungen des Alltags. Genau hier setzen ehrenamtliche Sprachpatenschaften an, indem sie eine ruhige, freundliche Atmosphäre auf Augenhöhe schaffen, in der Nachfragen ausdrücklich erwünscht sind und kleine Fehler niemandem unangenehm sein müssen.\n\nNeben dem regelmäßigen sprachlichen Austausch spielt die praktische Unterstützung bei alltäglichen Herausforderungen eine ebenso wichtige Rolle. Erfahrene Patinnen und Paten erklären beispielsweise Schritt für Schritt, wie man einen Mietvertrag prüft, welche Fristen bei Meldebehörden oder Krankenkassen gelten und wie das regionale System der Mülltrennung funktioniert. Oft geht es auch um scheinbar einfache Dinge wie den Kauf einer Monatskarte für den Nahverkehr, die Anmeldung im Sportverein oder das Entziffern amtlicher Briefe. Aus solchen gemeinsamen Terminen entwickeln sich häufig verlässliche Freundschaften, von denen beide Seiten nachhaltig profitieren: Einheimische lernen neue Lebensgeschichten und kulturelle Sichtweisen kennen, während Zugewanderte spürbar schneller Selbstvertrauen und Eigenständigkeit im Alltag gewinnen.\n\nDamit die Zusammenarbeit nicht nach wenigen Wochen einschläft, koordinieren Wohlfahrtsverbände, Freiwilligenagenturen und kommunale Integrationsbüros die Tandems mit großer Sorgfalt. Interessierte beider Seiten füllen zunächst einen kurzen Fragebogen zu ihren beruflichen Hintergründen, Hobbys, Sprachinteressen und zeitlichen Möglichkeiten aus, damit menschlich passende Paare zusammenfinden. Vor dem ersten Kennenlernen erhalten die Freiwilligen zudem eine kompakte Einführung in interkulturelle Kommunikation und lernen professionelle Beratungsstellen kennen, an die sie bei komplexen rechtlichen oder sozialen Fragen verweisen können. Regelmäßige Austauschrunden stellen sicher, dass Engagierte mit schwierigen Situationen nicht alleingelassen werden und das Projekt dauerhaft lebendig bleibt.',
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
        'Langzeitmessungen der Wasserqualität kleiner Fließgewässer scheitern häufig an knappen Forschungsetats. Durch standardisierte Testkits können geschulte Freiwillige Nitratwerte und Makrozoobenthos zuverlässig erfassen, sofern ihre Stichproben regelmäßig im Labor kalibriert werden.\n\nWährend große Ströme wie der Rhein, die Donau oder die Elbe über ein vergleichsweise dichtes Netz automatisierter Messstationen verfügen, bleiben Bäche, Gräben und kleinere Zuflüsse in ländlichen Regionen vielfach untererfasst. Gerade in diesen verzweigten Oberläufen wirken sich jedoch landwirtschaftliche Nährstoffeinträge, Starkregenereignisse, sommerliche Trockenperioden oder lokale Baumaßnahmen unmittelbar auf das ökologische Gleichgewicht und die Artenvielfalt aus. Wenn behördliche Kontrollen aus personellen und finanziellen Gründen nur ein- bis zweimal jährlich an wenigen Referenzpunkten stattfinden, bleiben kurzfristige Belastungsspitzen nach Gewittern, Gülleausbringung oder Erntearbeiten leicht unbemerkt. Bürgerwissenschaftliche Initiativen schließen genau diese zeitliche und räumliche Beobachtungslücke, weil engagierte lokale Gruppen ihre Heimatgewässer in kurzen Abständen über viele Jahre hinweg systematisch im Blick behalten und Veränderungen lückenlos dokumentieren können. Selbst kleinste Verschiebungen bei Wassertemperatur, Leitfähigkeit oder Trübung fallen auf diese Weise frühzeitig auf, bevor ganze Populationen empfindlicher Organismen aus dem Gewässerabschnitt verschwinden.\n\nEntscheidend für die wissenschaftliche Verwertbarkeit der auf diese Weise gesammelten Daten ist allerdings ein transparentes und streng strukturiertes Qualitätsmanagement. Bevor Ehrenamtliche eigene Messreihen starten dürfen, absolvieren sie praxisnahe Workshops zur korrekten Probenahme am Gewässerufer, zum vorsichtigen Umgang mit feinmaschigen Keschern, zur Bestimmung wirbelloser Wasserinsekten sowie zur einheitlichen Dokumentation von Wassertiefe, Fließgeschwindigkeit und aktueller Wetterlage. Mithilfe digitaler Erfassungsbögen, präziser GPS-Markierungen und standardisierter Fotoprotokolle werden subjektive Einschätzungsfehler von vornherein deutlich reduziert. Parallel dazu überprüft ein beteiligtes Forschungsinstitut oder ein zertifiziertes Umweltlabor in festgelegten Abständen ausgewählte Rückstellproben mit hochpräzisen Analyseverfahren, um etwaige Abweichungen einzelner Teststreifen oder systematische Bestimmungsfehler einzelner Beobachtungsgruppen frühzeitig zu erkennen und rechnerisch zu korrigieren. Wo sich im direkten Vergleich Unstimmigkeiten zeigen, erhalten die jeweiligen Gruppen zeitnahe Rückmeldungen, gezielte Nachschulungen sowie aktualisierte Bestimmungshilfen für die weitere Feldarbeit im nächsten Quartal.\n\nDarüber hinaus verändert die aktive Einbindung interessierter Bürgerinnen und Bürger spürbar das gesellschaftliche Bewusstsein für den regionalen Gewässerschutz. Wer selbst mit Gummistiefeln im Bachbett gestanden und unter der Lupe beobachtet hat, wie empfindlich Steinfliegenlarven, Köcherfliegen oder Bachflohkrebse auf steigende Temperaturen und plötzlichen Sauerstoffmangel reagieren, beurteilt politische Debatten über breitere Uferrandstreifen, Pestizidverbote und gesetzliche Düngemittelgrenzwerte deutlich differenzierter. Kommunale Wasserverbände und Projektkoordinatorinnen berichten übereinstimmend, dass gemeinsame Auswertungsabende zwischen Limnologen, Landwirten, Anglervereinen und Anwohnerinnen häufig erstaunlich konstruktive Lösungen hervorbringen. Statt verhärteter Fronten entstehen vor Ort konkrete Vereinbarungen zur Wiederherstellung naturnaher Bachschleifen, zum Rückbau kleiner Querbauwerke oder zur Anlage schattenspendender Gehölzsäume entlang überhitzter Wiesenabschnitte. Gleichwohl warnen Umweltverbände nachdrücklich davor, Citizen Science als bequemen Ersatz für staatliche Überwachungspflichten oder reguläre Fachstellen zu betrachten. Freiwilliges Engagement schwankt saisonal, hängt stark von einzelnen aktiven Persönlichkeiten ab und konzentriert sich naturgemäß eher auf attraktive, leicht zugängliche Gewässerabschnitte nahe bewohnter Gebiete. Gelingt jedoch eine dauerhafte Verzahnung aus verlässlicher Laborkalibrierung, öffentlich zugänglichen Datenplattformen, klaren Zuständigkeiten und stabiler hauptamtlicher Koordination, entstehen wertvolle Langzeitreihen, die ökologische Trends über Jahrzehnte hinweg belastbar abbilden und umweltpolitische Entscheidungen auf lokaler wie nationaler Ebene fundiert unterstützen. Solche verlässlichen Kooperationen stärken langfristig sowohl die wissenschaftliche Datenbasis als auch die Akzeptanz konkreter Schutzmaßnahmen in den betroffenen Gemeinden vor Ort.',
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
        'Seit einigen Jahren verpflichten führende Fachzeitschriften Autorinnen und Autoren zur Veröffentlichung anonymisierter Rohdaten und Analyseskripte. Diese Open-Data-Praxis erleichtert nicht nur Replikationsstudien, sondern deckt auch statistische Verzerrungen frühzeitig auf.\n\nHintergrund dieses tiefgreifenden Wandels in der Publikationskultur ist eine seit über einem Jahrzehnt anhaltende Debatte über die sogenannte Replikationskrise in der Psychologie, Ökonomie, Politikwissenschaft und empirischen Soziologie. Mehrere groß angelegte Verbundprojekte hatten unabhängig voneinander gezeigt, dass sich scheinbar fest etablierte Befunde selbst unter sorgfältig nachgebildeten Versuchsbedingungen überraschend oft nicht im erwarteten Ausmaß wiederholen ließen. In den wenigsten Fällen lag die Ursache in bewusster Datenfälschung, sondern viel häufiger in stillschweigend akzeptierten Arbeitsroutinen und selektiver Berichterstattung: Unerwartete oder nicht signifikante Nebenergebnisse verschwanden unbemerkt in der Schublade, während zufällig auffällige Zusammenhänge nachträglich zur zentralen Hypothese erklärt und im Haupttext besonders prominent hervorgehoben wurden. Da die ursprünglichen Datensätze bislang unter Verschluss blieben, fehlte der Fachöffentlichkeit schlicht die Möglichkeit, alternative Erklärungen oder Robustheitsprüfungen am selben empirischen Material durchzuführen.\n\nWenn Forschende hingegen ihren vollständigen Programmcode, die dokumentierte Auswertungsreihenfolge und die zugrunde liegenden Datensätze in vertrauenswürdigen öffentlichen Repositorien hinterlegen, wird jeder analytische Schritt für die Fachwelt lückenlos nachvollziehbar. Gutachterinnen und Fachkollegen können anhand der bereitgestellten Dateien genau prüfen, wie fehlende Werte ersetzt, welche Extremwerte aus welchem Grund ausgeschlossen und wie komplexe Antwortskalen zu neuen Variablen zusammengefasst wurden. Zugleich ermöglicht der offene Zugang ergiebige Sekundäranalysen mit verfeinerten statistischen Modellen, ohne dass kostspielige Bevölkerungsumfragen oder aufwendige Laborexperimente unnötig doppelt finanziert werden müssen. Gerade Promovierende und junge Wissenschaftlerinnen profitieren enorm von dieser neuen Transparenz, weil sie reale Forschungsprojekte direkt nachrechnen, einzelne Modellannahmen variieren und methodische Entscheidungen kritisch miteinander vergleichen können. Zudem fördert die gemeinsame Nutzung sauber strukturierter Datensätze internationale Kooperationen zwischen Universitätsinstituten, die sonst kaum über ausreichende Drittmittel für eigene großskalige Längsschnitterhebungen verfügten.\n\nIn der empirischen Sozialforschung stößt der Ruf nach bedingungsloser Offenheit allerdings rasch auf berechtigte und komplexe datenschutzrechtliche Grenzen. Ausführliche qualitative Leitfadeninterviews, persönliche Tagebuchstudien oder detaillierte Haushaltspanels enthalten oft so viele spezifische Lebensdetails, dass sich einzelne Befragte selbst nach dem Entfernen von Klarnamen über Kombinationen aus Wohnregion, Berufsgruppe, Haushaltsgröße und Geburtsjahr mit geringem technischem Aufwand reidentifizieren ließen. Deshalb entwickeln spezialisierte Forschungsdatenzentren heute fein abgestufte Zugangsmodelle, die wissenschaftliche Transparenz und strenge Persönlichkeitsrechte miteinander versöhnen: Während stark aggregierte Tabellen frei heruntergeladen werden können, stehen sensible Mikrodaten erst nach Prüfung eines begründeten Antrags, einer verbindlichen Nutzungsvereinbarung und häufig ausschließlich an geschützten Arbeitsplätzen ohne Internetzugang zur Verfügung. Hinzu kommt der erhebliche zeitliche und personelle Aufwand für eine dauerhaft verständliche Aufbereitung. Skripte müssen sauber kommentiert, Variablenlisten zweisprachig gepflegt, Nutzungsrechte geklärt und Dateiformate über Jahrzehnte hinweg lesbar gehalten werden. Solange Berufungskommissionen bei der Vergabe von Professuren überwiegend die schiere Anzahl von Aufsätzen in renommierten Journalen bewerten, scheuen manche Forschungsgruppen diesen zusätzlichen Arbeitsaufwand verständlicherweise. Immer mehr Förderorganisationen erkennen sorgfältig kuratierte und dokumentierte Datensätze deshalb inzwischen ausdrücklich als eigenständige wissenschaftliche Leistung an und setzen damit wirksame Anreize für eine verlässlichere und offenere Forschungskultur. Langfristig profitieren davon sowohl junge Forschende als auch gesellschaftliche Entscheidungsträger, die auf nachprüfbare empirische Grundlagen angewiesen sind.',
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
        'Immer mehr Fachhochschulen integrieren ein verpflichtendes Praxissemester in Bachelorstudiengänge. Studierende wenden theoretische Berechnungsmethoden direkt in Entwicklungsabteilungen an und knüpfen frühzeitig Kontakte für ihre spätere Abschlussarbeit.\n\nIn den ersten drei oder vier Semestern steht in technischen Fächern meist ein anspruchsvolles Grundprogramm aus höherer Mathematik, technischer Mechanik, Thermodynamik und Werkstoffkunde auf dem Stundenplan. Viele junge Menschen fragen sich während dieser theoretischen Phase zu Recht, wofür komplexe Gleichungssysteme im späteren Berufsalltag konkret gebraucht werden. Während eines meist zwanzigwöchigen Praktikums in einem Maschinenbau-, Fahrzeugtechnik- oder Elektronikbetrieb erleben sie schließlich unmittelbar, wie digitale Simulationsmodelle und präzise Berechnungen dabei helfen, einzelne Bauteile leichter und sicherer zu konstruieren. Gleichzeitig achten sie dabei auf eine lange Lebensdauer und niedrige Produktionskosten.\n\nNeben dem fachlichen Training unter realen Bedingungen gewinnen die angehenden Ingenieurinnen und Ingenieure wertvolle Routine in der täglichen Zusammenarbeit innerhalb interdisziplinärer Teams. Sie nehmen regelmäßig an Projektbesprechungen teil, stimmen notwendige Konstruktionsänderungen eng mit der eigenen Fertigung oder externen Zulieferern ab und lernen, technische Prüfberichte für verschiedene Zielgruppen verständlich zu formulieren. Oft übernehmen sie bereits nach einer kurzen Einarbeitungszeit eigenständige Teilaufgaben unter der verlässlichen Anleitung erfahrener Mentorinnen. Wer dabei Neugier, Sorgfalt und Eigeninitiative zeigt, erhält am Ende des Semesters nicht selten ein konkretes Thema für die Bachelorarbeit angeboten, das unmittelbar aus einer aktuellen Entwicklungsaufgabe des Betriebs stammt und während des Schreibens weiterhin fachlich begleitet wird.\n\nAuch für die Hochschulen selbst bringt diese enge Verzahnung mit der regionalen Wirtschaft spürbare Vorteile mit sich. Regelmäßige Betreuungsbesuche in den Partnerunternehmen geben Professorinnen und Lehrbeauftragten wertvolle Rückmeldung darüber, welche modernen Softwarewerkzeuge, Prüfverfahren und Industrienormen auf dem Arbeitsmarkt aktuell besonders gefragt sind. Auf dieser Grundlage lassen sich Laborübungen, Seminare und Studienprojekte laufend an den technischen Fortschritt anpassen. Zwar verlängert ein verpflichtendes Praxissemester die gesamte Studiendauer unter Umständen um ein halbes Jahr, doch zeigen Absolventenbefragungen immer wieder, dass der anschließende Berufseinstieg deutlich reibungsloser gelingt und viele Studierende bereits vor der letzten Prüfung ein konkretes Jobangebot erhalten. Zudem können junge Fachkräfte nach solchen Erfahrungen meist viel realistischer einschätzen, welche Schwerpunkte ihnen im weiteren Studium besonders liegen.',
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
        'Moderne Niedertemperatur-Wärmenetze verknüpfen industrielle Abwärme, Geothermie und große Wärmepumpen zu einem flexiblen Verbund. Durch geringere Vorlauftemperaturen sinken Leitungsverluste erheblich, sodass selbst energieeffiziente Neubauquartiere wirtschaftlich angeschlossen werden können.\n\nHerkömmliche Fernwärmesysteme arbeiteten über viele Jahrzehnte hinweg mit extrem hohen Temperaturen von meist deutlich über hundert Grad Celsius, die überwiegend aus zentralen fossilen Heizkraftwerken oder Müllverbrennungsanlagen stammten. Auf dem langen Weg von der Erzeugungsanlage zu den einzelnen Haushalten ging ein beträchtlicher Teil der eingesetzten Primärenergie über schlecht gedämmte Rohrleitungen ungenutzt an das umliegende Erdreich verloren. Zudem passte dieses starre, auf maximale Spitzenlast ausgelegte Versorgungsprinzip immer schlechter zu modern sanierten Bestandsbauten und Passivhäusern, deren tatsächlicher Heizwärmebedarf pro Quadratmeter kontinuierlich sinkt. Wärmenetze der vierten Generation kehren diese traditionelle Logik gezielt um, indem sie mit Vorlauftemperaturen zwischen dreißig und sechzig Grad Celsius auskommen und auch kleinere, räumlich verteilte Wärmequellen flexibel in das Gesamtsystem einbinden. Selbst dort, wo einzelne gewerbliche Gebäude oder Wohnsiedlungen zeitweise überschüssige Energie einspeisen statt beziehen, bleibt das gesamte Leitungsnetz dank intelligenter hydraulischer Weichen und bidirektionaler Übergabestationen jederzeit stabil im Gleichgewicht.\n\nDurch dieses niedrigere Temperaturniveau lassen sich bislang ungenutzte Energieströme aus dem städtischen Alltag plötzlich sinnvoll verwerten. Rechenzentren, industrielle Kühlhäuser, Großbäckereien, Supermärkte oder kommunale Kläranlagen geben rund um die Uhr erhebliche Mengen Wärme auf moderatem Temperaturniveau ab, die früher schlicht über Kühltürme in die Atmosphäre entwichen sind. Mithilfe leistungsstarker Großwärmepumpen sowie tiefer, saisonaler Erdspeicher lässt sich diese Umwelt- und Abwärme gezielt auf das jeweils benötigte Niveau anheben und bedarfsgerecht auf ganze Wohnquartiere, Schulen und öffentliche Einrichtungen verteilen. Gleichzeitig können großflächige Solarthermieanlagen in den sonnenreichen Sommermonaten überschüssige Energie in isolierte Großspeicher einspeisen, sodass im Winter selbst bei anhaltend frostiger Witterung ausreichend thermische Reserven für die Raumheizung und hygienische Warmwasserbereitung bereitstehen. Durch digitale Sensorik an den Knotenpunkten lassen sich zudem kurzfristige Verbrauchsschwankungen einzelner Stadtteile frühzeitig prognostizieren und Engpässe vermeiden.\n\nDie erfolgreiche Umsetzung solcher Verbundprojekte erfordert allerdings eine vorausschauende kommunale Wärmeplanung und erhebliche Anfangsinvestitionen, die sich oft erst über mehrere Jahrzehnte amortisieren. Stadtwerke und private Versorgungsunternehmen müssen Straßenzüge schrittweise öffnen, dünnere und besser isolierte Kunststoffrohre verlegen, Übergabestationen digitalisieren und bestehende Heizungsanlagen in älteren Gebäuden behutsam optimieren, damit diese auch bei geringeren Systemtemperaturen zuverlässig arbeiten. Wo alte Heizkörper im Altbau zu klein dimensioniert sind, genügen in der Praxis häufig schon ein sorgfältiger hydraulischer Abgleich, verbesserte Fensterdichtungen oder der gezielte Austausch einzelner Heizflächen in besonders kalten Räumen, um den gewohnten Wohnkomfort ohne Einbußen zu erhalten. Darüber hinaus übernehmen automatisierte Steuerungssysteme eine zentrale Vermittlungsrolle zwischen dem schwankenden Strommarkt und dem lokalen Wärmesektor. Steht an besonders windreichen oder sonnigen Tagen reichlich günstiger Ökostrom im Netz zur Verfügung, laufen Großwärmepumpen und Elektroheizkessel mit voller Leistung und füllen die angeschlossenen thermischen Speicher systematisch auf. Bei anhaltender Dunkelflaute reduziert das Wärmenetz hingegen seinen Strombezug und greift vorrangig auf die zuvor gespeicherten Reserven sowie industrielle Grundlastwärme zurück. Auf diese Weise stabilisieren dezentrale Wärmenetze der vierten Generation nicht nur die langfristige Wärmeversorgung vor Ort, sondern entlasten zugleich das überregionale Stromnetz und beschleunigen den schrittweisen Abschied von Öl und Erdgas im gesamten Gebäudesektor. Für viele Städte bilden sie damit einen zentralen Baustein einer bezahlbaren und klimaneutralen Infrastruktur der Zukunft.',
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
        'In veel Nederlandse steden zijn openbare bibliotheken niet langer alleen plekken om boeken te lenen. Bezoekers volgen er gratis taallessen, krijgen hulp bij digitale overheidsformulieren en drinken samen koffie in de leeszaal. Daarmee vervult de buurtbibliotheek een steeds belangrijkere sociale rol voor bewoners van alle leeftijden en achtergronden.\n\nVoor mensen die net in de wijk zijn komen wonen of moeite hebben met de Nederlandse taal, biedt het taalcafé een laagdrempelige manier om te oefenen. Vrijwilligers praten er in kleine groepjes over alledaagse onderwerpen, zoals werk, school of boodschappen doen. Wie een brief van de gemeente of de belastingdienst niet begrijpt, kan op vaste dagen terecht bij het informatiepunt om samen een afspraak te maken of een aanvraag in te vullen.\n\nOok voor studenten, thuiswerkers en ouderen is de bibliotheek een aantrekkelijke plek geworden. Er zijn rustige werkplekken met gratis wifi, maar ook activiteiten zoals voorleesochtenden voor jonge kinderen, computercursussen en lezingen over lokale geschiedenis. Doordat de toegang gratis is en iedereen welkom is zonder iets te hoeven kopen, ontstaan er vanzelf ontmoetingen tussen buren die elkaar anders misschien nooit zouden spreken.',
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
        'Woningcorporaties in Utrecht testen modulaire gevelelementen die na dertig jaar schadevrij gedemonteerd en opnieuw gebruikt kunnen worden. Hoewel de aanschafprijs iets hoger ligt, daalt de totale afvalstroom op de bouwplaats met bijna de helft. Met dit proefproject willen de deelnemende partijen onderzoeken hoe circulair bouwen bij sociale huurwoningen op grotere schaal praktisch haalbaar en financieel betaalbaar kan worden.\n\nIn de traditionele woningbouw worden gevels, kozijnen en isolatiemateriaal vaak verlijmd of met cement aan elkaar bevestigd, waardoor een latere renovatie of sloop bijna altijd tot gemengd bouwafval leidt. Bij het modulaire systeem maken aannemers juist gebruik van droge, omkeerbare verbindingen, zoals roestvrijstalen schroeven en slimme klikprofielen. Dat vraagt in de ontwerpfase om nauwkeurige afspraken tussen architecten, leveranciers en monteurs over vaste maatvoering en toleranties. Tijdens de uitvoering op de bouwplaats levert die voorbereiding echter minder geluidsoverlast, minder vrachtverkeer in de wijk en een merkbaar kortere bouwtijd op.\n\nOm het toekomstige hergebruik betrouwbaar te waarborgen, krijgt elk gevelelement een eigen digitaal materialenpaspoort dat gekoppeld is aan een landelijke databank. Daarin staat precies welke houtsoorten, metalen, bevestigingsmiddelen en isolatielagen zijn verwerkt, wanneer het onderdeel is geplaatst en aan welke brand- en veiligheidsnormen het voldoet. Zodra een woonblok over enkele decennia wordt aangepast of vervangen, kunnen beheerders en slopers in één oogopslag zien welke componenten zonder kwaliteitsverlies geschikt zijn voor een tweede leven op een andere bouwlocatie.\n\nToch stuit circulair bouwen in de praktijk nog geregeld op financiële en juridische drempels die brede toepassing vertragen. Woningcorporaties moeten bij de start meer investeren, terwijl de restwaarde van herbruikbare materialen pas tientallen jaren later financieel zichtbaar wordt op de balans. Daarnaast zijn heldere afspraken nodig over productgarantie, verzekering en periodiek onderhoud wanneer oudere bouwdelen opnieuw worden toegepast in een ander gebouw. Als gemeenten, toezichthouders en banken die langere levensduur structureel meewegen in aanbestedingen en leningen, kan deze manier van bouwen de komende jaren snel uitgroeien tot de nieuwe standaard.',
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
        'Om extreme hoosbuien op te vangen, legt Rotterdam ondergrondse waterpleinen en poreuze parkeerplaatsen aan. Regenwater zakt tijdelijk weg in speciale bassins onder de bestrating en wordt tijdens droge zomers gebruikt om stadsparken te besproeien. Door de klimaatverandering krijgt de havenstad steeds vaker te maken met zowel korte, hevige regenval als langdurige periodes van hitte en droogte. Klassieke oplossingen met steeds dikkere rioolbuizen zijn in dichtbevolkte binnensteden vaak te duur of technisch lastig uit te voeren zonder straten maandenlang open te breken.\n\nIn versteende wijken waar bijna het hele straatbeeld uit asfalt en stoeptegels bestaat, raakt het riool tijdens een zware bui al snel overbelast. Het directe gevolg is dat kelders onderlopen, trams vertraging oplopen en drukke kruispunten urenlang slecht begaanbaar zijn voor hulpdiensten. Ondergrondse bergingskratten en waterdoorlatende stenen vertragen de afvoer naar het riool aanzienlijk, omdat het regenwater eerst op de plek zelf wordt vastgehouden en langzaam de bodem in kan zakken of gefilterd wordt opgeslagen voor later gebruik.\n\nBovengronds combineert de gemeente deze technische maatregelen steeds vaker met extra groen in de openbare ruimte. Verhoogde plantvakken, geveltuinen en schaduwrijke bomen zorgen ervoor dat de omgeving voelbaar koeler blijft op warme zomerdagen en bieden tegelijkertijd leefruimte aan bijen, vlinders en vogels. Op sommige waterpleinen zijn de bassins zo ontworpen dat buurtbewoners bij droog weer gebruikmaken van verlaagde sportveldjes en brede zitbanken, die bij extreme regenval tijdelijk mogen vollopen en daarna gecontroleerd leeglopen.\n\nDe aanleg van zulke multifunctionele straten vraagt om intensief overleg met omwonenden, ondernemers en nutsbedrijven, omdat kabels en leidingen onder de grond vaak verlegd moeten worden. Ook het dagelijks onderhoud is kostbaarder dan bij gewone bestrating, want poreuze voegen kunnen na verloop van tijd dichtslibben met zand, sigarettenpeuken en afgevallen bladeren en moeten daarom regelmatig worden gereinigd. Desondanks verwacht het stadsbestuur dat de investeringen zich op termijn ruimschoots terugbetalen door lagere schadeclaims en een aantrekkelijker leefklimaat in de wijk.',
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
        'Diverse Nederlandse thuiszorgorganisaties werken met kleine, zelfsturende wijkteams van acht tot twaalf verpleegkundigen. Doordat de teams zelf hun roosters en cliëntbezoeken plannen, blijft er meer tijd over voor persoonlijk contact en daalt het ziekteverzuim. Deze manier van werken ontstond als reactie op grootschalige zorgbedrijven waarin strakke tijdregistratie, vaste protocollen en lange overleglijnen het werkplezier en de betrokkenheid van medewerkers onder druk zetten.\n\nBinnen een zelfsturend team dragen de verpleegkundigen en verzorgenden gezamenlijk de verantwoordelijkheid voor alle zorgvragen in een afgebakend postcodegebied. Er is geen vaste teamleider op afstand die bepaalt wie welke route rijdt of hoeveel minuten een gesprek met een cliënt mag duren; in plaats daarvan verdelen collega\'s de taken onderling op basis van ervaring, beschikbaarheid en de actuele behoefte van de cliënt. Omdat ouderen meestal dezelfde vertrouwde gezichten over de vloer krijgen, merken medewerkers sneller op wanneer iemands gezondheid plotseling achteruitgaat of wanneer mantelzorgers thuis extra ondersteuning nodig hebben.\n\nToch vraagt dit organisatiemodel om een heel andere houding dan veel zorgmedewerkers uit traditionele instellingen gewend zijn. Naast medische en verzorgende handelingen regelen teamleden namelijk ook zelf de dagelijkse administratie, het opleidingsbudget, de werving van nieuwe collega\'s en het oplossen van onderlinge meningsverschillen. Zonder duidelijke afspraken over wie wanneer een knoop doorhakt, kunnen wekelijkse overleggen te veel kostbare tijd opslokken of kan het gevoel ontstaan dat iedereen overal verantwoordelijk voor is, wat juist nieuwe werkdruk veroorzaakt.\n\nDaarom kiezen veel zorgaanbieders tegenwoordig voor een doordachte tussenvorm met regionale coaches op de achtergrond die alleen bijspringen wanneer een team vastloopt of bij complexe juridische en financiële vragen. Uit interne evaluaties blijkt dat zelfsturing vooral slaagt wanneer teams overzichtelijk klein blijven, collega\'s onderling open en respectvolle feedback durven geven en de roosterplanning wordt ondersteund door gebruiksvriendelijke digitale systemen. Op die manier versterken de professionele zelfstandigheid van de zorgverlener en de kwaliteit van zorg aan huis elkaar in de dagelijkse praktijk. Cliënten ervaren bovendien meer rust doordat afspraken minder vaak op het laatste moment verschuiven.',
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
        'In verskeie woonbuurte van Kaapstad omskep vrywilligers ongebruikte stukke grond in vrugbare groentetuine. Gesinne leer hoe om kompos te maak en water te bespaar terwyl hulle vars tamaties en spinasie vir hul eie kombuise kweek. Hierdie groen ruimtes staan dikwels naby skole, biblioteke en klinieke, sodat mense maklik ná werk of oor naweke daarby kan uitkom.\n\nElke deelnemer kry ’n klein stukkie grond om te versorg, maar gereedskap soos grawe, gieterkanne en kruiwaens word deur die hele groep gedeel. Ervare tuiniers gee gereeld praktiese demonstrasies oor seisoenale aanplanting, wisselbou en hoe om plantpeste sonder harde chemikalieë te bestry. Kinders help graag om saad in netjiese rye te plant en kyk met groot opgewondenheid hoe die eerste groen blare binne enkele weke uitkom.\n\nDie voordeel van die tuine strek veel verder as net vars kos op die tafel. Bure wat mekaar vroeër skaars op straat gegroet het, ruil nou resepte uit en help bejaardes om swaar emmers water aan te dra. Wanneer die someroes besonder groot is, skenk die lede ’n deel van die groente aan ’n plaaslike sopkombuis. Op hierdie manier versterk die gemeenskapstuine sowel voedselsekerheid as samehorigheid regoor die stad.',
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
        'Op plase in die Karoo vervang sonkragwaterpompe geleidelik ou dieselpompe. Hoewel die aanvanklike koste hoër is, het boere binne twee jaar minder onderhoudskoste en geen uitgawes aan brandstof nie. Omdat hierdie droë streek byna die hele jaar deur helder sonskyn kry, lewer die sonpanele deurgaans betroubare energie sonder die geraas en uitlaatgasse van tradisionele enjins.\n\nVeral kleinboere wat skape aanhou of klein groentetonnels bedryf, merk die praktiese verskil dadelik. Vroeër moes hulle gereeld ver dorp toe ry om swaar dromme diesel aan te koop en kosbare tyd spandeer om lekkasies of gebreekte onderdele reg te maak. Nou word boorgatwater outomaties gedurende die warm middagure in groot opgaartenks gepomp terwyl die boer op ander belangrike plaastake kan fokus.\n\nPlaaslike landboukoöperasies help nuwe gebruikers om die regte pompgrootte te kies en bied kort kursusse oor die skoonmaak en versorging van sonpanele aan. Sommige boere verbind ook eenvoudige drupbesproeiingslyne aan hul tenks sodat elke druppel water regstreeks by die wortels van jong plante uitkom. Op lang termyn beskerm hierdie oorskakeling nie net die boer se maandelikse begroting nie, maar ook die kwesbare natuur van die binneland.',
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
        'Die Kaapse Floraryk huisves duisende inheemse plantspesies wat nêrens anders op aarde voorkom nie. Natuurbewaarders werk saam met grondeienaars om indringerplante te verwyder, aangesien hierdie vreemde bome enorme hoeveelhede grondwater opneem en veldbrande vererger. Selfs langs steil berghellings en kusvlaktes vorm hierdie uitsonderlike plantegroei ’n brose ekosisteem wat afhanklik is van noukeurige, volgehoue bestuur oor verskeie dekades.\n\nAnders as wat baie besoekers vermoed, is vuur ’n natuurlike en onmisbare deel van die fynbossiklus, mits dit nie te gereeld of te intens voorkom nie. Baie proteas, erikas en riete het juis matige hitte en rook nodig om hul harde sade vry te stel en ná ’n seisoenale brand te ontkiem. Wanneer digte stande denne, wattelbome en bloekoms egter tussen die fynbos posvat, skep hulle veel meer droë hout en blare as wat die natuur kan hanteer. Gevolglik word somerbrande so verskroeiend warm dat hulle die ondergrondse sade vernietig, die boonste grondlaag steriliseer en die herstel van inheemse plante met jare vertraag.\n\nOm hierdie bedreiging teen te werk, span bewaringsorganisasies opgeleide spanne in wat deur die hele jaar uitheemse bome afkap en jong saailinge met die hand uittrek. Hierdie program bied broodnodige werksgeleenthede in landelike dorpe en vereis gedissiplineerde opvolgwerk omdat slapende sade lank in die grond kan bly. Sodra die indringers egter uit ’n opvangsgebied verwyder is, styg die watervlak in plaaslike bergstrome dikwels binne enkele maande. Dit bevoordeel sowel varswaterlewe as naburige vrugteplase en dorpe wat op damme staatmaak.\n\nEkoturisme en burgerwetenskap speel eweneens ’n toenemende rol in die langtermynbeskerming van die streek. Besoekers wat veldblomme tydens die lente kom bewonder, gebruik vandag mobiele toepassings om skaars orgideë of verdagte indringerplante aan botanici te rapporteer. Daarbenewens betrek plaaslike skole en vrywilligersgroepe leerders by opvoedkundige staptoere sodat die volgende geslag vroeg besef hoe uniek hierdie natuurlike erfenis werklik is. Deur wetenskaplike navorsing, praktiese grondbestuur en aktiewe gemeenskapsbetrokkenheid te kombineer, kan die Wes-Kaap sy kosbare fynbos vir toekomstige geslagte behou.',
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
        'Jong joernaliste gebruik bekostigbare opnametoerusting om podsendings oor wetenskap, literatuur en plaaslike geskiedenis in Afrikaans en ander Suid-Afrikaanse tale te vervaardig. Luisteraars waardeer veral dat ingewikkelde onderwerpe in alledaagse, toeganklike taal verduidelik word. In plaas van duur uitsaai-ateljees werk baie onafhanklike skeppers vanuit klein slaapkamers, studeerkamers of gemeenskapsentrums met net ’n betroubare mikrofoon, oorfone en ’n gewone skootrekenaar.\n\nDie vinnige opkoms van hierdie oudioprogramme vul ’n belangrike leemte in die plaaslike digitale medialandskap. Vir baie jare was die meeste aanlyn inligting oor tegnologie, mediese navorsing, regte en ekonomie hoofsaaklik in Engels beskikbaar, wat sprekers van ander tale dikwels uitgesluit laat voel het. Wanneer ’n navorser, onderwyser of skrywer nou in isiXhosa, Sesotho, Setswana of Afrikaans oor nuwe boeke of klimaatverandering praat, word gespesialiseerde kennis onmiddellik meer inklusief en relevant vir die daaglikse lewe van gewone burgers.\n\nDie werk agter ’n geslaagde reeks verg steeds deeglike navorsing, beplanning en noukeurige klankredigering. Skeppers lees akademiese bronne, nooi sowel kundiges as ervare gemeenskapslede vir eerlike onderhoude uit en sorg dat die stemgehalte helder bly vir mense wat op besige treine of taxi’s luister. Verskeie vervaardigers publiseer ook kort geskrewe opsommings, skakels na verdere leesstof of tweetalige woordelyste saam met elke episode. Hierdie ekstra hulpmiddels maak dit makliker vir universiteitstudente en volwasse taalleerders om nuwe vakbegrippe stap vir stap baas te raak.\n\nFinansiële volhoubaarheid bly nietemin ’n ernstige uitdaging vir klein produksiespanne wat nismarkte maar toegewyde gehore bedien. Sommige programme steun op tydelike borgskappe van kulturele stigtings of universiteite, terwyl ander deur vrywillige maandelikse bydraes van getroue luisteraars aan die gang gehou word. Ten spyte van beperkte begrotings en lang ure se vrywillige arbeid toon die bestendige groei van hierdie inisiatiewe dat gehore smag na egte, betroubare stemme wat hul eie leefwêreld, humor en tale eerlik weerspieël. Namate skole en biblioteke begin om episodes as aanvullende luistermateriaal aan te beveel, kry plaaslike skeppers boonop ’n sterker motivering om die hoogste gehalte te handhaaf.',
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
        'På en fritidsbank kan vem som helst låna skidor, fotbollsskor och tält gratis i upp till två veckor. Utrustningen skänks av privatpersoner och föreningar, vilket gör att fler barn och vuxna kan prova nya sporter utan att köpa dyra saker.\n\nIdén fungerar ungefär som ett vanligt bibliotek, fast för sport och friluftsliv i vardagen. Besökare behöver varken medlemskort eller dyra försäkringar, utan lämnar bara sitt namn och telefonnummer när de lånar något. Personalen på plats hjälper gärna till att hitta rätt storlek på skridskor, flytvästar eller ryggsäckar och ser noga till att allt är helt och rent innan det lånas ut igen.\n\nMånga kommuner ser fritidsbanker som ett smart sätt att både stärka folkhälsan och minska mängden avfall. I stället för att gamla hjälmar, innebandyklubbor och tennisracketar samlar damm i förråd och källare kan de komma till nytta hos nya familjer varje säsong. Under skolloven är intresset särskilt stort när många barn vill testa nya aktiviteter tillsammans med sina vänner. På så sätt får fler ungdomar chans att röra på sig utomhus oavsett familjens ekonomi.',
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
        'Uppsala har byggt breda cykelvägar med belysning och snöröjning tidigt på morgonen under vintern. Många studenter och anställda väljer därför cykeln året runt i stället för att fastna i bilköer.\n\nFör att göra den dagliga pendlingen ännu enklare finns det gott om säkra cykelparkeringar nära tågstationen, universitetsbyggnaderna och de stora arbetsplatserna. Flera moderna kontor erbjuder också rymliga omklädningsrum med dusch och torkskåp så att den som cyklar långt kan byta om innan arbetsdagen börjar. Längs de största lederna i staden står dessutom små servicestationer där man snabbt kan pumpa däcken gratis, låna enkla verktyg eller skruva fast en lös sadel på väg till jobbet.\n\nNaturligtvis kräver vintercykling lite extra förberedelse när temperaturen sjunker under noll och gatorna blir hala. De flesta som cyklar regelbundet mellan november och mars använder dubbdäck för att få bättre grepp på isiga gator och tar på sig varma vantar samt en tydlig reflexväst. Tack vare den snabba snöröjningen, bra lampor på cykeln, separata filer från biltrafiken och tydliga skyltar vid korsningarna upplever många invånare ändå att cykeln är det smidigaste och snabbaste färdsättet i staden.',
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
        'När myndigheter och företag flyttar till nya lokaler hamnade tidigare tusentals skrivbord och stolar på tippen, trots att möblerna ofta var i mycket gott skick. Numera inventeras möblerna digitalt i god tid före flytten så att skolor, föreningar och andra förvaltningar kan beställa dem till en bråkdel av nypriset.\n\nProcessen bygger på gemensamma digitala plattformar där varje enskilt föremål fotograferas, mäts och beskrivs noggrant med uppgifter om slitage, material och tillgängligt antal. En rektor eller kontorschef kan därmed söka efter just höj- och sänkbara skrivbord, ergonomiska arbetsstolar eller bokhyllor i rätt mått utan att behöva lägga beställningar på nytillverkade produkter. Transporten samordnas mellan olika verksamheter i samma kommun, vilket minskar både de administrativa kostnaderna och antalet tomma lastbilar som rullar på vägarna.\n\nUtöver de direkta besparingarna i den offentliga budgeten ger återbruket en mycket tydlig klimatvinst. Produktionen av nya kontorsmöbler kräver stora mängder stål, trä, skumplast, textil och energi, och genom att förlänga livslängden på befintliga inventarier minskar verksamheternas totala koldioxidavtryck markant. I flera kommuner har man även börjat samarbeta med lokala tapetserare och möbelsnickare som klär om slitna sitsar, byter ut trasiga hjul eller slipar repiga bordsskivor innan möblerna levereras till sina nya ägare. Dessutom skapar sådana verkstäder nya lokala arbetstillfällen, stärker praktisk hantverkskunskap i regionen och gör det lättare att behålla samma höga standard i offentliga lokaler.\n\nVisst kräver ett sådant cirkulärt system noggrann planering, tydlig ansvarsfördelning och välfungerande rutiner för tillfällig lagerhållning när stora flyttar sker samtidigt. Äldre möbler uppfyller inte alltid dagens strängaste krav på ljuddämpning eller inbyggd kabeldragning, vilket ibland begränsar i vilka moderna kontorslandskap de kan placeras. Det behövs också enkel och pålitlig märkning så att varje avdelning vet exakt vad som finns tillgängligt vecka för vecka. Trots dessa praktiska utmaningar visar erfarenheten från flera svenska städer att systematiskt återbruk av kontorsmöbler snabbt lönar sig både ekonomiskt och miljömässigt, samtidigt som det höjer kvaliteten i både skolor och föreningslokaler.',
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
        'Flera sjukhus, äldreboenden och byggföretag utbildar nu erfarna kollegor till språkombud på arbetsplatsen. Genom att förklara facktermer och viktiga rutiner direkt i det dagliga arbetet hjälper språkombuden nyanställda att snabbt komma in i både yrkesrollen och gemenskapen på jobbet.\n\nTill skillnad från traditionell klassrumsundervisning sker detta stöd mitt i den praktiska vardagen, precis när konkreta frågor faktiskt uppstår. På en vårdavdelning kan det handla om att gå igenom hur man skriver tydliga och korrekta journalanteckningar eller tolkar medicinska förkortningar, medan det på en byggarbetsplats ofta gäller säkerhetsföreskrifter, ritningar och svenska namn på specialverktyg. Samtidigt får chefer och övriga medarbetare värdefull hjälp att reflektera över sitt eget språkbruk, så att skriftliga instruktioner, checklistor och mötesprotokoll formuleras mycket klarare för hela arbetslaget.\n\nUtbildningen till språkombud brukar omfatta några sammanhängande kursdagar där deltagarna lär sig om andraspråksinlärning, aktivt lyssnande och hur man ger konstruktiv återkoppling utan att skapa onödig stress. Ett mycket viktigt resultat i utvärderingar är att missförstånd som tidigare kunde påverka patientsäkerheten eller arbetsmiljön minskar tydligt redan efter några månader. Nyanställda vågar dessutom ställa frågor tidigt under introduktionen i stället för att gissa sig fram av rädsla för att verka osäkra inför kollegorna. Många beskriver att stämningen i fikarummet också blir öppnare när fler känner sig trygga med att delta i samtalen och ta egna initiativ under arbetspassen.\n\nFör att satsningen ska ge en hållbar och långvarig effekt krävs dock att ledningen avsätter särskild tid i schemat för språkombudens viktiga uppdrag. Om språkstödet bara blir en oavlönad extrauppgift vid sidan av full arbetsbelastning riskerar engagemanget snabbt att rinna ut i sanden under perioder med hög press. Det behövs även regelbundna träffar där språkombuden kan byta erfarenheter med varandra och få fortsatt stöd från chefer och HR-avdelningar. När organisationen däremot tar ansvaret på fullt allvar blir språkombuden en avgörande nyckel till lägre personalomsättning, tryggare team och en betydligt mer inkluderande arbetskultur.',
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
        'Hver vår samles beboere i norske borettslag til felles dugnad. Sammen raker de løv, maler benker og planter blomster i bakgården før alle spiser vafler og drikker kaffe sammen.\n\nOrdet dugnad betyr frivillig og ubetalt arbeid som folk gjør i fellesskap. Alle kan bidra etter evne, enten det handler om å feie gangstier, vaske sykkelboden eller sjekke at lekeplassen er trygg for barna. Mange borettslag bestiller også en stor container slik at beboerne kan rydde i kjeller og loft og kaste gamle ting som ikke lenger kan brukes. Arbeidet tar vanligvis bare noen timer på en lys ettermiddag eller en lørdag formiddag, og styret sørger for at alt nødvendig utstyr står klart.\n\nFor mange handler dugnaden like mye om det sosiale miljøet som om selve ryddingen. Når man arbeider side om side, er det lett å bli kjent med nye naboer og ta en uformell prat over kaffekoppen. Innflyttere som vil øve på norsk i trygge rammer, opplever ofte at dugnad er en fin døråpner til lokalmiljøet. Dessuten skaper felles innsats en følelse av ansvar for området der man bor, og bakgården blir både penere og triveligere for alle.',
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
        'Over sytti norske bilferger drives nå helt eller delvis av batterier som lades raskt mens passasjerene kjører om bord og i land. Dette kutter både klimagassutslipp og motorstøy i trange fjorder.\n\nAt elektriske ferger har slått så raskt gjennom langs norskekysten, henger tett sammen med landets tilgang på fornybar vannkraft og tydelige miljøkrav i offentlige anbud fra fylkeskommuner og staten. Da verdens første helelektriske bilferge, Ampere, ble satt i drift på Sognefjorden i 2015, viste den at teknologien fungerte stabilt i daglig rutetrafikk. Når tunge dieselmotorer byttes ut med elektrisk fremdrift, forsvinner størstedelen av de lokale utslippene på korte og mellomlange strekninger. På kaien kobles fergen automatisk til et kraftig ladesystem ved hjelp av en robotarm som overfører nok strøm på fem til ti minutter til å dekke neste overfart. Dermed trenger ikke fartøyene å ligge lenge til kai, og rutetabellen kan holdes like stram som før.\n\nOmleggingen krever likevel store investeringer i infrastruktur på land. Mange fergeleier ligger i små kystkommuner der det lokale strømnettet opprinnelig ikke var dimensjonert for slike plutselige effekttopper hver halvtime. Løsningen har flere steder vært å plassere store batteribanker i egne bygg på kaien, slik at disse kan lades jevnt mellom avgangene og deretter levere strøm raskt til fergen. Samtidig må både kabler, plugger og batteripakker tåle salte sjøsprøyt, lave vintertemperaturer og kraftig vind året rundt. På lengre og mer værharde strekninger kombineres batteriene fortsatt med biodrivstoff eller hybride løsninger av hensyn til sikkerheten og fremkommeligheten.\n\nFor reisende betyr utviklingen en merkbart roligere overfart uten sterk dieselduft, sot på dekket og vedvarende vibrasjoner i salongen. Dette verdsettes både av daglige pendlere og av turister som ønsker å oppleve fjordlandskapet i stillhet. Rederiene rapporterer også om lavere vedlikeholdskostnader og mindre mekanisk slitasje sammenlignet med tradisjonelle motorer, selv om de første investeringene i fartøy og ladetårn er høye. Erfaringene fra de norske fjordene følges nå nøye av maritime miljøer i andre land som ønsker å gjøre kysttrafikken grønnere og mer energieffektiv.',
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
        'Flere fagforeninger og kommuner arrangerer nå språkkafeer rettet mot helsearbeidere og håndverkere med annet morsmål. Deltakerne øver på fagord og pasientsamtaler i realistiske rollespill, noe som gir større trygghet på jobb.\n\nSelv om mange arbeidsinnvandrere og flyktninger fullfører generelle norskkurs, oppdager de ofte at arbeidshverdagen krever et langt mer presist og spesialisert ordforråd. På en byggeplass må man raskt forstå beskjeder om sikkerhetsutstyr, verktøy og arbeidsinstrukser, ofte i omgivelser med mye støy der det ikke er tid til lange forklaringer. Ansatte på sykehjem eller i hjemmetjenesten trenger på sin side nyanserte formuleringer for å trøste urolige beboere, forklare medisinske rutiner og rapportere endringer i helsetilstanden videre til kolleger. Misforståelser i slike situasjoner kan skape utrygghet både for brukerne og for teamet som jobber sammen.\n\nPå de yrkesrettede språkkafeene sitter deltakerne i små grupper sammen med erfarne veiledere og pensjonerte fagfolk fra samme bransje. I stedet for tradisjonell grammatikkundervisning trener de på konkrete situasjoner som vaktbytte, kundemøter, sikkerhetsrunder og gjennomgang av sjekklister. Ved hjelp av ekte verktøy, skjemaer eller medisinsk utstyr får deltakerne øve på å formulere seg klart under veiledning. De får umiddelbar og vennlig tilbakemelding på uttale og uttrykksmåte i en uformell atmosfære over en kopp kaffe. Terskelen for å stille spørsmål om lokale dialektord, forkortelser eller bransjeslang er lav, og mange opplever at de tør å snakke mer allerede etter noen få kvelder.\n\nArbeidsgivere som gir ansatte mulighet til å delta i arbeidstiden eller rett etter skiftet, ser ofte raske resultater i form av bedre samarbeid, færre feil og økt trivsel på arbeidsplassen. Når ansatte føler seg tryggere språklig, tar de også lettere initiativ i møter, stiller spørsmål når noe er uklart og deltar mer aktivt i lunsjpausene. Flere deltakere bruker dessuten språkkafeen som forberedelse til teoretiske prøver for fagbrev eller autorisasjon, noe som styrker både deres egen posisjon i arbeidslivet og kvaliteten på tjenestene i samfunnet.',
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
        'Når statlige etater erstatter tunge juridisk-byråkratiske formuleringer med presist klarspråk, sparer både innbyggere og saksbehandlere tid. Færre misforståelser fører til færre klagesaker og styrker tilliten til offentlige institusjoner.\n\nTradisjonelt har forvaltningsspråket vært preget av lange innskutte leddsetninger, upersonlige passivformer og tunge substantiveringer som ofte skygget for hvem som faktisk hadde ansvar for å handle. Bak dette stilidealet lå en forestilling om at komplekse og distanserte setninger signaliserte faglig autoritet og sikret juridisk nøyaktighet. Erfaringen viser imidlertid ofte det motsatte: Når rettigheter, plikter og klagefrister pakkes inn i ugjennomtrengelig prosa, øker risikoen for at mottakeren overser avgjørende vilkår eller tolker et vedtak feil. Klarspråk handler derfor ikke om å forenkle innholdet på bekostning av presisjon, men om å strukturere informasjonen slik at den juridiske kjernen og de praktiske konsekvensene blir tydelige allerede fra første avsnitt. En mottaker skal uten videre kunne se hva som er bestemt, hvorfor avgjørelsen er tatt, og hva vedkommende eventuelt må gjøre videre. I tillegg anbefaler språkforskere å bruke aktive verb og direkte tiltale, fordi det gjør ansvarsforholdet mellom borger og myndighet langt klarere.\n\nI løpet av det siste tiåret har flere store etater som NAV, Skatteetaten og ulike kommuner gjennomgått standardbrev, digitale skjemaer og veiledningstekster på nettsidene sine. Et sentralt grep i dette arbeidet har vært systematisk brukertesting der reelle mottakere leser utkast høyt og peker på ord, forkortelser eller logiske overganger som skaper tvil. Dette arbeidet har særlig stor betydning for innbyggere i sårbare livssituasjoner, personer med lesevansker eller borgere som ikke har norsk som førstespråk. I et demokratisk samfunn er reell tilgjengelighet en grunnleggende forutsetning for likeverd. Dersom folk ikke forstår hvilke muligheter de har til å søke om støtte, sende inn riktig dokumentasjon eller klage på et avslag innen fristen, svekkes rettssikkerheten i praksis, uavhengig av hvor gode lovene ser ut på papiret. Dessuten frigjør tydeligere informasjon betydelige ressurser på veiledningstelefoner og i publikumsmottak, ettersom færre trenger å ringe inn for å få oversatt innholdet i et brev de nettopp har mottatt.\n\nOvergangen til klarspråk møter likevel motstand enkelte steder, ofte fordi saksbehandlere og jurister frykter at et mer direkte og hverdagslig språk kan gjøre vedtak sårbare ved rettslig prøving eller skape utilsiktede presedenser. I tillegg kan tidspress i en travel arbeidshverdag føre til at ansatte heller kopierer gamle tekstmaler enn å formulere nye forklaringer fra bunnen av. Her spiller tverrfaglig samarbeid mellom jurister og språkrådgivere en avgjørende rolle. Når ledelsen prioriterer opplæring, belønner god kommunikasjon og setter av tid til å revidere maler, viser det seg at presis juss og klart språk lar seg forene uten tap av faglig tyngde. Tvert imot avslører arbeidet med klarere formuleringer ofte skjulte uklarheter i selve regelverket eller saksbehandlingen, slik at også interne rutiner blir bedre. Dermed fremstår klarspråk ikke som et overfladisk pynteprosjekt, men som et grunnleggende kvalitetskrav i moderne offentlig forvaltning som tjener både borgernes rettigheter og statens effektivitet på lang sikt.',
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
        'Flere boligforeninger i Aarhus har fjernet gammel asfalt i baggårdene og anlagt regnbede og legepladser. Beboerne oplever mindre oversvømmelse efter kraftig regn og bruger nu gården langt mere om sommeren.\n\nTidligere var mange af de ældre baggårde grå og kedelige med store skraldespande, gamle cykelskure og ujævne fliser langs murene. Da foreningerne besluttede at renovere områderne, blev beboerne inviteret med til planlægningsmøder i fælleshuset. Her kom de med konkrete ønsker om borde, bænke, krydderurter i højbede og bedre belysning om aftenen. De nye regnbede samler regnvandet fra tagene, så det langsomt siver ned i jorden i stedet for at belaste kloakken, når skybrud rammer byen.\n\nForandringen har ikke kun forbedret miljøet i kvarteret, men også styrket naboskabet mellem unge og ældre beboere. Børnene har fået et trygt sted at lege uden trafik, og forældrene kan nemt holde øje med dem, mens de drikker kaffe på bænkene. Flere gårde arrangerer nu fællesspisning i juni og praktiske arbejdsdage i september, hvor alle hjælper med at luge ukrudt, male træværk og plante blomsterløg. På den måde er den gamle baggård blevet et levende og grønt samlingspunkt for hele opgangen.',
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
        'På flere danske hospitaler tester afdelinger nu selvvalgte vagtplaner, hvor sygeplejersker selv bytter og koordinerer vagter via en digital platform. Erfaringerne viser større arbejdsglæde og færre ubesatte stillinger.\n\nTidligere blev vagtplanerne typisk lagt centralt af en afdelingssygeplejerske mange uger i forvejen uden mulighed for større individuelle tilpasninger. For mange medarbejdere betød det, at arbejdsliv og familieliv var svære at forene, særligt når man skulle dække skiftende aften-, natte- og weekendvagter. Med det nye system logger den enkelte medarbejder ind på sin telefon eller computer og angiver ønsker om fridage i god tid. Samtidig kan kolleger vælge at tage ekstra vagter i perioder, hvor der er overskud på hjemmefronten. Når en vagt skal byttes på grund af sygdom eller private aftaler, sker det direkte i platformen uden lange telefonkæder eller uoverskuelige papirlister på kontoret.\n\nOvergangen til mere fleksible arbejdstider kræver dog tydelige rammer, så patientsikkerheden aldrig bliver kompromitteret i en travl hverdag. Hver enkelt vagt skal fortsat rumme den rette kombination af erfarne specialister og nyuddannede kolleger, og ledelsen fører løbende tilsyn med, at ingen medarbejdere arbejder for mange timer i træk uden tilstrækkelig hvile. Hvis der opstår huller i planen op til højtider eller ferieperioder, træder en koordinator til og finder fælles løsninger. Desuden mødes personalegrupperne hver måned for at evaluere fordelingen af de mindre populære vagter, så byrden opleves som retfærdig og gennemsigtig for hele teamet.\n\nDe foreløbige resultater har vakt stor opmærksomhed i andre dele af sundhedssektoren, blandt andet på kommunale plejehjem, i hjemmeplejen og på landets akutmodtagelser. Flere afdelingsledere peger på, at øget medbestemmelse giver personalet en stærkere ansvarsfølelse over for driften og reducerer det kortvarige sygefravær markant. Samtidig fortæller nyansatte, at fleksibiliteten var en væsentlig grund til, at de valgte netop den afdeling frem for et andet jobtilbud. Selvom den digitale platform ikke i sig selv løser den strukturelle mangel på arbejdskraft, tyder meget på, at bedre indflydelse på egen arbejdstid er et effektivt redskab til at fastholde dygtige medarbejdere i et presset sundhedsvæsen.',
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
        'Efterspørgslen på elektrikere og VVS-montører med speciale i varmepumper og solceller stiger hurtigt. Derfor tilbyder erhvervsskoler nu korte, praksisnære moduler, som kan tages sideløbende med et fuldtidsarbejde.\n\nDen grønne omstilling i byggebranchen stiller helt nye tekniske krav til både erfarne håndværkere og mindre installatørvirksomheder over hele landet. Mange boligejere udskifter deres gamle gas- eller oliefyr med moderne varmepumper og ønsker samtidig samlede løsninger, hvor husets solcelleanlæg kan lagre strøm på batterier og lade elbilen op i indkørslen. For at kunne rådgive kunderne ordentligt og udføre installationerne efter gældende lovgivning og sikkerhedsstandarder må fagfolkene løbende opdatere deres viden om energistyring, dimensionering og nye digitale styresystemer.\n\nNetop fordi travle mestre sjældent har råd til at undvære deres dygtigste medarbejdere på skolebænken i flere måneder ad gangen, er efteruddannelsen tilrettelagt fleksibelt og målrettet. Kurserne varer typisk mellem tre og fem dage og foregår i specialindrettede værksteder, hvor deltagerne arbejder direkte med fungerende anlæg, avancerede måleinstrumenter og realistisk fejlsøgning. En væsentlig del af den teoretiske forberedelse kan desuden klares hjemmefra om aftenen via korte videolektioner og digitale opgaver, før kursisterne møder op til den praktiske træning på erhvervsskolen.\n\nFor mange faglærte giver efteruddannelsen både større tryghed i det daglige arbejde og spændende nye muligheder på arbejdsmarkedet. Når en lokal virksomhed har certificerede montører på holdet, kan den byde ind på større renoveringsopgaver for boligforeninger, skoler og kommuner, som ofte stiller strenge krav til dokumenteret grøn kompetence. Samtidig oplever arbejdsgiverne, at investeringen i kurser styrker loyaliteten og arbejdsglæden blandt medarbejderne, fordi de får mulighed for at udvikle deres faglighed i takt med den teknologiske udvikling. På længere sigt bliver løbende opkvalificering derfor ikke blot en fordel for den enkelte svend, men en helt afgørende faktor for hele branchens konkurrenceevne og tempoet i klimaindsatsen.',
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
        'Flere kommunale forvaltninger har reduceret mængden af detaljeret dokumentation i ældreplejen til fordel for tillidsbaseret ledelse. Når medarbejderne får større fagligt råderum, øges både kontinuiteten for borgerne og effektiviteten i hverdagen.\n\nBaggrunden for dette paradigmeskifte skal findes i mange års tiltagende kritik af, at omsorgspersonalet brugte en uforholdsmæssig stor del af arbejdstiden på at registrere minutpræcise ydelser i komplekse digitale skemaer. Tanken bag de stramme kontrolsystemer var oprindeligt at sikre ensartet kvalitet, juridisk dokumentation og fuld gennemsigtighed i brugen af skattekroner. I praksis oplevede både social- og sundhedshjælpere, sygeplejersker og ledere imidlertid, at det voksende bureaukrati stjal værdifuld tid fra den direkte kontakt med ældre borgere. Når en medarbejder eksempelvis opdagede, at en svækket borger havde brug for ekstra støtte en bestemt morgen, krævede det ofte formelle visitationer og skriftlige godkendelser, før indsatsen kunne tilpasses. Denne stive struktur skabte frustrationer hos personalet og efterlod indtrykket af, at kontrol havde forrang frem for faglig dømmekraft.\n\nMed den tillidsbaserede model arbejder mindre, tværfaglige teams nu langt mere selvstændigt i afgrænsede geografiske distrikter. De enkelte medarbejdere har bemyndigelse til at justere hjælpen fra dag til dag ud fra deres faglige skøn og tætte kendskab til borgerens aktuelle tilstand. Hvis en ældre beboer selv kan klare morgenmaden og påklædningen den ene dag, men har behov for en længere samtale, ro og praktisk hjælp den næste, kan teamet smidigt omfordele tiden internt uden at afvente centrale afgørelser fra rådhuset. Erfaringer fra de første forsøgskommuner dokumenterer, at denne fleksibilitet ikke blot skaber større tryghed for de ældre, som møder langt færre skiftende ansigter i deres eget hjem, men også forebygger uforudsete indlæggelser gennem tidlig opsporing af sygdomstegn. Samtidig rapporterer mange medarbejdere om lavere stressniveau og færre sygedage, fordi de igen oplever mening og sammenhæng i deres kerneopgave.\n\nOvergangen fra detailstyring til tillid stiller dog helt nye og krævende forventninger til både ledelse, arbejdskultur og politisk opfølgning. Forvaltningerne kan ikke længere måle kvaliteten alene gennem lange lister over afkrydsede opgaver, men må i stedet udvikle evalueringsformer, der bygger på løbende dialog, systematiske samtaler om borgertilfredshed og fælles faglig refleksion i teamet. Lederens rolle ændrer sig fra at kontrollere skemaer til at skabe retning, understøtte læring og træde til, når svære etiske dilemmaer opstår i praksis. Samtidig kræver det betydeligt mod fra kommunalpolitikere og embedsmænd at acceptere, at lokal selvforvaltning uundgåeligt fører til naturlige variationer fra område til område. I et tillidsbaseret system må man desuden anerkende, at enkeltstående fejl ikke altid kan eller bør forebygges gennem endnu flere regler og kontrolpunkter, men snarere gennem åbenhed og læring. Derudover peger forskere i offentlig forvaltning på, at modellen kun fungerer bæredygtigt, hvis rammerne omkring budgetter og normeringer er realistiske fra begyndelsen. Hvis personalet mangler tid og hænder i hverdagen, risikerer den øgede frihed at blive oplevet som et ekstra pres, hvor medarbejderne står alene med svære prioriteringer over for sårbare borgere. Når der derimod følger tilstrækkelig opbakning, klar ansvarsfordeling og løbende faglig sparring med reformen, tyder de danske erfaringer på, at mindre kontrol faktisk fører til en mere ansvarlig, menneskelig og effektiv velfærdssektor.',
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

