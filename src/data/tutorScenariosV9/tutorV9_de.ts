/**
 * @file src/data/tutorScenariosV9/tutorV9_de.ts
 * @description Expansão v9.0 de +10 cenários de conversação para o Tutor IA em Alemão.
 * @exports DE_TUTOR_SCENARIOS_V9
 */
import type { AITutorScenario } from '../../types/learning';

export const DE_TUTOR_SCENARIOS_V9: AITutorScenario[] = [
  // ==================== A1 (2) ====================
  {
    id: 'tut-de-v9-1',
    languageCode: 'de',
    titlePt: 'Na Loja de Roupas: Tamanhos e Cores',
    titleEn: 'Im Bekleidungsgeschäft: Größen und Farben',
    level: 'A1',
    personaName: 'Hannah',
    personaRole: 'Verkäuferin in einer Boutique in München',
    settingPt: 'Você quer comprar um casaco ou camisa em Munique, perguntar por outro tamanho, escolher uma cor e usar o provador.',
    goalsPt: [
      'Dizer qual peça de roupa e cor você procura',
      'Pedir um tamanho diferente (Größe M oder L)',
      'Perguntar onde fica o provador (die Umkleidekabine)',
    ],
    openingEn: 'Guten Tag! Kann ich Ihnen helfen? Suchen Sie etwas Bestimmtes?',
    openingPt: 'Bom dia! Posso ajudá-lo? Procura algo específico?',
    initialSuggestions: [
      'Hallo! Ich suche einen warmen Mantel in Schwarz.',
      'Haben Sie dieses Hemd auch in Größe M?',
      'Entschuldigung, wo ist bitte die Umkleidekabine?',
    ],
  },
  {
    id: 'tut-de-v9-2',
    languageCode: 'de',
    titlePt: 'Na Estação: Bilhete, Plataforma e Atraso',
    titleEn: 'Am Bahnhof: Fahrkarte, Gleis und Verspätung',
    level: 'A1',
    personaName: 'Stefan',
    personaRole: 'Mitarbeiter am DB-Schalter',
    settingPt: 'Você está na estação central de Berlim, precisa comprar uma passagem para Hamburgo, confirmar a plataforma e perguntar sobre atrasos.',
    goalsPt: [
      'Pedir uma passagem de ida ou ida e volta',
      'Perguntar de qual plataforma (Gleis) parte o trem',
      'Verificar se o trem está pontual ou atrasado',
    ],
    openingEn: 'Guten Tag! Wohin möchten Sie heute fahren? Einfach oder hin und zurück?',
    openingPt: 'Bom dia! Para onde gostaria de viajar hoje? Só ida ou ida e volta?',
    initialSuggestions: [
      'Ich möchte eine Fahrkarte nach Hamburg, einfach bitte.',
      'Auf welchem Gleis fährt der nächste Zug ab?',
      'Entschuldigung, hat der Zug heute Verspätung?',
    ],
  },

  // ==================== A2 (2) ====================
  {
    id: 'tut-de-v9-3',
    languageCode: 'de',
    titlePt: 'Check-in no Hotel e Troca de Quarto',
    titleEn: 'Check-in im Hotel und Zimmerwechsel',
    level: 'A2',
    personaName: 'Katrin',
    personaRole: 'Rezeptionistin in einem Hotel in Wien',
    settingPt: 'Você fez o check-in em Viena, mas o quarto está muito barulhento e o aquecimento não esquenta. Peça educadamente para trocar de quarto.',
    goalsPt: [
      'Confirmar a reserva e pegar o cartão do quarto',
      'Descrever o problema com barulho ou aquecimento',
      'Solicitar um quarto mais silencioso',
    ],
    openingEn: 'Grüß Gott und herzlich willkommen! Haben Sie schon eine Reservierung bei uns?',
    openingPt: 'Olá e seja muito bem-vindo! Já tem uma reserva conosco?',
    initialSuggestions: [
      'Ja, ich habe ein Einzelzimmer für drei Nächte gebucht.',
      'Entschuldigung, aber mein Zimmer ist zur Straße hin sehr laut.',
      'Könnte ich bitte ein ruhigeres Zimmer zum Innenhof bekommen?',
    ],
  },
  {
    id: 'tut-de-v9-4',
    languageCode: 'de',
    titlePt: 'Nos Correios: Enviando uma Encomenda',
    titleEn: 'Bei der Post: Ein Paket verschicken',
    level: 'A2',
    personaName: 'Tobias',
    personaRole: 'Mitarbeiter bei der Deutschen Post',
    settingPt: 'Você precisa enviar um pacote para o exterior, escolher entre envio padrão e expresso e saber quantos dias leva para chegar.',
    goalsPt: [
      'Informar o país de destino da encomenda',
      'Comparar o preço do envio padrão e expresso',
      'Perguntar o prazo estimado de entrega',
    ],
    openingEn: 'Hallo, der Nächste bitte! Was möchten Sie heute verschicken?',
    openingPt: 'Olá, o próximo por favor! O que gostaria de enviar hoje?',
    initialSuggestions: [
      'Ich möchte dieses Paket nach Brasilien schicken.',
      'Wie viel kostet der Standardversand im Vergleich zum Expressversand?',
      'Wie viele Werktage dauert die Lieferung ungefähr?',
    ],
  },

  // ==================== B1 (2) ====================
  {
    id: 'tut-de-v9-5',
    languageCode: 'de',
    titlePt: 'Entrevista de Emprego: Pontos Fortes e Projetos',
    titleEn: 'Vorstellungsgespräch: Stärken und Erfahrungen',
    level: 'B1',
    personaName: 'Frau Becker',
    personaRole: 'Personalleiterin in einem Technologieunternehmen',
    settingPt: 'Você está em uma entrevista em Frankfurt e precisa apresentar sua experiência anterior, seus pontos fortes e fazer uma pergunta sobre a equipe.',
    goalsPt: [
      'Resumir sua trajetória profissional relevante',
      'Destacar dois pontos fortes com exemplos concretos',
      'Perguntar sobre a rotina ou metas da equipe',
    ],
    openingEn: 'Guten Tag und danke, dass Sie heute hier sind. Erzählen Sie mir doch kurz etwas über Ihren bisherigen beruflichen Werdegang.',
    openingPt: 'Bom dia e obrigado por estar aqui hoje. Conte-me brevemente sobre sua trajetória profissional até agora.',
    initialSuggestions: [
      'Ich habe drei Jahre im digitalen Marketing gearbeitet und internationale Kampagnen geleitet.',
      'Meine Stärken sind strukturiertes Arbeiten und schnelle Problemlösung im Team.',
      'Wie ist das Team aufgebaut, mit dem ich täglich zusammenarbeiten würde?',
    ],
  },
  {
    id: 'tut-de-v9-6',
    languageCode: 'de',
    titlePt: 'Contrato de Aluguel e Manutenção do Apartamento',
    titleEn: 'Mietvertrag und Wohnungsreparaturen',
    level: 'B1',
    personaName: 'Herr Hoffmann',
    personaRole: 'Vermieter einer Wohnung in Hamburg',
    settingPt: 'Antes de assinar o contrato de aluguel, você quer confirmar despesas extras (Nebenkosten), caução (Kaution) e regras de manutenção.',
    goalsPt: [
      'Perguntar o que está incluído nas despesas adicionais',
      'Confirmar o valor da caução e o prazo de aviso prévio',
      'Esclarecer quem paga reparos maiores no apartamento',
    ],
    openingEn: 'Hier ist der Entwurf des Mietvertrags. Haben Sie vor der Unterschrift noch offene Fragen?',
    openingPt: 'Aqui está a minuta do contrato de aluguel. Tem alguma dúvida pendente antes da assinatura?',
    initialSuggestions: [
      'Sind Heizung und Wasser bereits in den monatlichen Nebenkosten enthalten?',
      'Wie hoch ist die Kaution und wie lange dauert die Kündigungsfrist?',
      'Wer übernimmt die Kosten, wenn zum Beispiel die Heizung ausfällt?',
    ],
  },

  // ==================== B2 (2) ====================
  {
    id: 'tut-de-v9-7',
    languageCode: 'de',
    titlePt: 'Gehaltsverhandlung und Leistungsziele',
    titleEn: 'Gehaltsverhandlung und Leistungsziele',
    level: 'B2',
    personaName: 'Dr. Markus Weber',
    personaRole: 'Abteilungsleiter',
    settingPt: 'Im Jahresgespräch präsentieren Sie Ihre messbaren Ergebnisse und verhandeln eine Gehaltsanpassung sowie flexible Arbeitsmodelle.',
    goalsPt: [
      'Konkrete Ergebnisse aus dem letzten Zyklus nennen',
      'Eine Gehaltserhöhung mit objektiver Begründung vorschlagen',
      'Leistungsziele oder Homeoffice-Tage verhandeln',
    ],
    openingEn: 'Schön, dass wir uns heute Zeit für Ihr Jahresgespräch nehmen. Wie bewerten Sie Ihre Ergebnisse im vergangenen Jahr?',
    openingPt: 'Schön, dass wir uns heute Zeit für Ihr Jahresgespräch nehmen. Wie bewerten Sie Ihre Ergebnisse im vergangenen Jahr?',
    initialSuggestions: [
      'Im letzten Jahr konnte ich unsere Prozesskosten um 15 Prozent senken und zwei neue Kunden gewinnen.',
      'Angesichts dieser zusätzlichen Verantwortung möchte ich über eine Gehaltsanpassung sprechen.',
      'Wäre neben dem Grundgehalt auch ein leistungsabhängiger Bonus für das nächste Quartal denkbar?',
    ],
  },
  {
    id: 'tut-de-v9-8',
    languageCode: 'de',
    titlePt: 'Datenschutz und KI am Arbeitsplatz',
    titleEn: 'Datenschutz und KI am Arbeitsplatz',
    level: 'B2',
    personaName: 'Anja Schäfer',
    personaRole: 'Datenschutzbeauftragte (DPO)',
    settingPt: 'In einem internen Ausschuss diskutieren Sie, wie Innovation durch künstliche Intelligenz mit der strikten Einhaltung der DSGVO vereinbart werden kann.',
    goalsPt: [
      'Ein konkretes Datenschutzrisiko beim Einsatz von KI benennen',
      'Konzessive Strukturen (obwohl / dennoch) zur Abwägung nutzen',
      'Eine praktische Governance-Maßnahme vorschlagen',
    ],
    openingEn: 'Viele Teams möchten generative KI sofort im Alltag nutzen. Wo sehen Sie die größten Risiken für unseren Datenschutz?',
    openingPt: 'Viele Teams möchten generative KI sofort im Alltag nutzen. Wo sehen Sie die größten Risiken für unseren Datenschutz?',
    initialSuggestions: [
      'Obwohl KI unsere Effizienz deutlich steigert, dürfen wir keine vertraulichen Kundendaten auf externe Server hochladen.',
      'Wir brauchen verbindliche Richtlinien und regelmäßige Schulungen für alle Mitarbeitenden.',
      'Ich schlage ein Pilotprojekt mit anonymisierten Daten vor, bevor wir das System breit ausrollen.',
    ],
  },

  // ==================== C1 (2) ====================
  {
    id: 'tut-de-v9-9',
    languageCode: 'de',
    titlePt: 'Vertragsprüfung: Haftungsklauseln und Kündigung',
    titleEn: 'Vertragsprüfung: Haftungsklauseln und Kündigung',
    level: 'C1',
    personaName: 'RA Dr. Martin Krug',
    personaRole: 'Unternehmensjurist',
    settingPt: 'Sie verhandeln die finalen Bedingungen eines B2B-Vertrags, fechten eine unbegrenzte Haftungsklausel an und passen die Kündigungsbedingungen an.',
    goalsPt: [
      'Eine asymmetrische Haftungsklausel hinterfragen',
      'Eine Haftungsobergrenze im Verhältnis zum Auftragswert vorschlagen',
      'Klare Kriterien für eine außerordentliche Kündigung festlegen',
    ],
    openingEn: 'Wir haben Ihren Vertragsentwurf geprüft, halten die unbegrenzte Haftung in Paragraf 9 jedoch für nicht akzeptabel. Welchen Kompromiss schlagen Sie vor?',
    openingPt: 'Wir haben Ihren Vertragsentwurf geprüft, halten die unbegrenzte Haftung in Paragraf 9 jedoch für nicht akzeptabel. Welchen Kompromiss schlagen Sie vor?',
    initialSuggestions: [
      'Wir verstehen Ihre Bedenken und sind bereit, die Haftung auf das jährliche Auftragsvolumen zu deckeln.',
      'Bei grober Fahrlässigkeit oder Verletzung der Vertraulichkeit sollte diese Begrenzung allerdings entfallen.',
      'Zudem schlagen wir ein außerordentliches Kündigungsrecht mit einer Frist von dreißig Tagen bei wiederholtem Verzug vor.',
    ],
  },
  {
    id: 'tut-de-v9-10',
    languageCode: 'de',
    titlePt: 'Podiumsdiskussion: Bioethik und medizinische Regulierung',
    titleEn: 'Podiumsdiskussion: Bioethik und medizinische Regulierung',
    level: 'C1',
    personaName: 'Prof. Dr. Sabine Richter',
    personaRole: 'Moderatorin eines Fachsymposiums in Zürich',
    settingPt: 'Als Podiumsgast in Zürich beantworten Sie eine kritische Frage zur Regulierung von Gentherapien und KI-gestützter Diagnostik.',
    goalsPt: [
      'Therapeutische Anwendungen von nicht-medizinischen Verbesserungen abgrenzen',
      'Auf einen Einwand mit diplomatischer Zurückhaltung (Hedging) reagieren',
      'Die Balance zwischen wissenschaftlichem Fortschritt und ethischer Vorsicht zusammenfassen',
    ],
    openingEn: 'Sie fordern strengere internationale Standards. Besteht nicht die Gefahr, dass übermäßige Regulierung lebensrettende Forschung unnötig ausbremst?',
    openingPt: 'Sie fordern strengere internationale Standards. Besteht nicht die Gefahr, dass übermäßige Regulierung lebensrettende Forschung unnötig ausbremst?',
    initialSuggestions: [
      'Dieser Einwand ist durchaus berechtigt; dennoch zeigt die Praxis, dass klare Leitplanken das gesellschaftliche Vertrauen erst ermöglichen.',
      'Entscheidend ist eine präzise Abgrenzung zwischen validierter Therapie und unkontrollierten Eingriffen.',
      'Kluge Regulierung verhindert Forschung nicht, sondern schafft verlässliche Rahmenbedingungen für nachhaltige Innovation.',
    ],
  },
];
