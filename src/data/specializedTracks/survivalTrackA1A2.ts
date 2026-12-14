/**
 * @file src/data/specializedTracks/survivalTrackA1A2.ts
 * @description Ciclo 7 (M5) — Trilha Especializada Introdutória `survival` (A1–A2): 4 unidades essenciais por idioma nos 17 idiomas (68 unidades), sem colisão lexical ou de título com a trilha principal.
 * @exports SURVIVAL_A1A2_BY_LANG
 */
import type { LanguageCode } from '../../types/learning';
import type { RawUnitSpec, RawVocabSpec } from './builder';

interface SurvivalUnitSeed {
  idx: 1 | 2 | 3 | 4;
  level: 'A1' | 'A2';
  titlePt: string;
  titleEn: string;
  subtitle: string;
  concept: string;
  tipTitle: string;
  tipSummary: string;
  tipDetails: string;
  vocab: Array<[string, string, string, string, string, string]>;
  audioText: string;
  audioQ: string;
  audioOpts: [string, string, string, string];
  readText: string;
  readQ: string;
  readOpts: [string, string, string, string];
  speakSentence: string;
  speakPt: string;
  speakIpa: string;
  writeModel: string;
}

function hydrateSurvival(lang: LanguageCode, seeds: SurvivalUnitSeed[]): RawUnitSpec[] {
  return seeds.map((s) => ({
    trackId: 'survival',
    unitIndex: s.idx,
    level: s.level,
    titlePt: s.titlePt,
    titleEn: s.titleEn,
    subtitle: s.subtitle,
    estimatedMinutes: 8,
    coverConceptId: s.concept,
    tipCategory: 'culture',
    tipTitle: s.tipTitle,
    tipSummary: s.tipSummary,
    tipDetails: s.tipDetails,
    tipExamples: [
      { en: s.speakSentence, pt: s.speakPt },
      { en: s.vocab[0][3], pt: s.vocab[0][4] },
    ],
    vocab: s.vocab.map(
      ([word, translation, ipa, exampleTarget, examplePt, visualConceptId]): RawVocabSpec => ({
        word,
        translation,
        ipa,
        exampleTarget,
        examplePt,
        visualConceptId,
      }),
    ),
    listening: {
      speakerLabel: lang === 'pt' ? 'Clerk' : 'Atendente',
      contextPt: s.subtitle,
      audioText: s.audioText,
      question: s.audioQ,
      options: s.audioOpts,
      correctIndex: 0,
      explanation: s.tipSummary,
      hintTip: s.vocab[0][0],
    },
    reading: {
      title: s.titlePt,
      format: 'chat',
      text: s.readText,
      question: s.readQ,
      options: s.readOpts,
      correctIndex: 0,
      explanation: s.tipDetails,
      hintTip: s.vocab[1][0],
    },
    speaking: {
      promptPt: `Repita em voz alta a frase essencial para ${s.titlePt.toLowerCase()}.`,
      targetSentence: s.speakSentence,
      translationPt: s.speakPt,
      ipa: s.speakIpa,
      brPhoneticHint: s.speakSentence,
      focusTip: s.tipSummary,
    },
    writing: {
      promptPt: `Escreva uma mensagem curta prática sobre: ${s.titlePt}.`,
      scenarioPt: s.subtitle,
      minWords: s.level === 'A1' ? 6 : 10,
      checklist: [{ label: s.vocab[0][0], keywords: [s.vocab[0][0]] }],
      modelAnswer: s.writeModel,
      hintTip: s.tipSummary,
    },
  }));
}

interface CompactLangSurvival {
  lang: LanguageCode;
  u: Array<{
    tPt: string;
    tEn: string;
    tip: string;
    tipSum: string;
    words: Array<[string, string]>;
    audio: string;
    speak: string;
    speakPt: string;
  }>;
}

const COMPACT_SEEDS: CompactLangSurvival[] = [
  {
    lang: 'en',
    u: [
      {
        tPt: 'Sobrevivência: Portão de Embarque & Bagagem', tEn: 'Survival: Gate Check & Carry-On',
        tip: 'Frases curtas no aeroporto', tipSum: 'Use "Where is..." e "Could you check..." para confirmar portão e bagagem de mão.',
        words: [['bulkhead seat', 'assento da fileira frontal'], ['aisle seat', 'assento no corredor'], ['carousel belt', 'esteira de bagagens'], ['overhead bin', 'compartimento superior'], ['security tray', 'bandeja de segurança']],
        audio: 'Excuse me, please place your laptop in the security tray before heading to the boarding gate.',
        speak: 'Could I have a window seat near the front of the cabin?', speakPt: 'Poderia me dar um assento na janela perto da frente da cabine?',
      },
      {
        tPt: 'Sobrevivência: Água, Alergias & Cardápio', tEn: 'Survival: Drinking Water & Allergies',
        tip: 'Comunicar restrições alimentares', tipSum: 'Diga claramente "I am allergic to..." e peça "tap water" ou "sparkling water".',
        words: [['tap water', 'água da torneira'], ['sparkling water', 'água com gás'], ['peanut allergy', 'alergia a amendoim'], ['side salad', 'salada de acompanhamento'], ['gluten free', 'sem glúten']],
        audio: 'Hi, I have a peanut allergy. Does this soup contain nuts, and could I get sparkling water?',
        speak: 'Could we have tap water and one side salad, please?', speakPt: 'Poderíamos ter água da torneira e uma salada de acompanhamento, por favor?',
      },
      {
        tPt: 'Sobrevivência: Chip de Celular & Tomada', tEn: 'Survival: SIM Card & Power Adapter',
        tip: 'Conectividade rápida ao chegar', tipSum: 'Pergunte por "prepaid SIM", "roaming data" e "power adapter".',
        words: [['power adapter', 'adaptador de tomada'], ['prepaid SIM', 'chip pré-pago'], ['wall outlet', 'tomada de parede'], ['Wi-Fi password', 'senha do Wi-Fi'], ['portable charger', 'carregador portátil']],
        audio: 'Welcome! Here is the Wi-Fi password, and the wall outlet beside the desk takes a power adapter.',
        speak: 'Do you sell a prepaid SIM card and a universal power adapter?', speakPt: 'Vocês vendem um chip pré-pago e um adaptador universal de tomada?',
      },
      {
        tPt: 'Sobrevivência: Achados, Perdidos & Ajuda', tEn: 'Survival: Lost Items & Quick Help',
        tip: 'Pedir auxílio com calma', tipSum: 'Use "I lost my..." e "Where is the nearest..." em emergências leves.',
        words: [['lost luggage', 'bagagem extraviada'], ['receipt number', 'número do recibo'], ['emergency exit', 'saída de emergência'], ['concierge counter', 'balcão de recepção'], ['nearest pharmacy', 'farmácia mais próxima']],
        audio: 'Please go to the front desk with your receipt number to report lost luggage right away.',
        speak: 'Excuse me, where is the nearest pharmacy from this front desk?', speakPt: 'Com licença, onde fica a farmácia mais próxima desta recepção?',
      },
    ],
  },
  {
    lang: 'es',
    u: [
      {
        tPt: 'Sobrevivência ES: Assento & Bagagem', tEn: 'ES Survival: Seat & Carry-On',
        tip: 'Embarque sem estresse', tipSum: 'Use "Quisiera un asiento de ventanilla" para pedir assento específico.',
        words: [['asiento de ventanilla', 'assento na janela'], ['asiento de pasillo', 'assento no corredor'], ['maleta de cabina', 'mala de cabine'], ['pase de abordar', 'cartão de embarque'], ['cinta de equipaje', 'esteira de bagagens']],
        audio: 'Por favor, tenga lista su tarjeta de embarque y coloque su equipaje de mano en la bandeja.',
        speak: 'Quisiera un asiento de pasillo cerca de la puerta de salida.', speakPt: 'Gostaria de um assento no corredor perto da porta de saída.',
      },
      {
        tPt: 'Sobrevivência ES: Água & Restrições', tEn: 'ES Survival: Water & Allergies',
        tip: 'Pedidos seguros no restaurante', tipSum: 'Use "Soy alérgico a..." e "sin gluten" ao pedir comida.',
        words: [['agua con gas', 'água com gás'], ['agua sin gas', 'água sem gás'], ['alergia al maní', 'alergia a amendoim'], ['sin lactosa', 'sem lactose'], ['pedido para retirar', 'pedido para viagem']],
        audio: 'Buenas tardes, ¿me trae agua sin gas y una ensalada sin lactosa para llevar?',
        speak: 'Tengo alergia al maní, ¿este plato lleva frutos secos?', speakPt: 'Tenho alergia a amendoim, este prato leva castanhas?',
      },
      {
        tPt: 'Sobrevivência ES: Chip & Adaptador', tEn: 'ES Survival: SIM & Adapter',
        tip: 'Internet e energia em viagem', tipSum: 'Pergunte por "tarjeta SIM prepago" e "enchufe de pared".',
        words: [['adaptador de enchufe', 'adaptador de tomada'], ['tarjeta SIM prepago', 'chip pré-pago'], ['clave de wifi', 'senha do Wi-Fi'], ['cargador portátil', 'carregador portátil'], ['enchufe de pared', 'tomada de parede']],
        audio: 'En la esquina venden un adaptador de enchufe y una tarjeta SIM prepago con datos.',
        speak: '¿Cuál es la clave de wifi de la habitación, por favor?', speakPt: 'Qual é a senha do Wi-Fi do quarto, por favor?',
      },
      {
        tPt: 'Sobrevivência ES: Objetos Perdidos', tEn: 'ES Survival: Lost & Found',
        tip: 'Pedir ajuda rapidamente', tipSum: 'Use "He perdido..." + o objeto no balcão de atendimento.',
        words: [['objetos perdidos', 'achados e perdidos'], ['salida de emergencia', 'saída de emergência'], ['número de recibo', 'número do recibo'], ['farmacia de turno', 'farmácia de plantão'], ['recepción central', 'recepção central']],
        audio: 'Pase por objetos perdidos en la recepción central con su número de recibo.',
        speak: 'Disculpe, ¿dónde hay una farmacia de turno abierta hoy?', speakPt: 'Desculpe, onde há uma farmácia de plantão aberta hoje?',
      },
    ],
  },
  {
    lang: 'fr',
    u: [
      {
        tPt: 'Sobrevivência FR: Embarque & Cabine', tEn: 'FR Survival: Boarding & Cabin',
        tip: 'Polidez essencial no aeroporto', tipSum: 'Sempre comece com "Bonjour" e "Excusez-moi".',
        words: [['siège fenêtre', 'assento na janela'], ['siège couloir', 'assento no corredor'], ['bagage cabine', 'bagagem de mão'], ['carte d’embarquement', 'cartão de embarque'], ['tapis bagages', 'esteira de bagagens']],
        audio: 'Bonjour, veuillez présenter votre carte d’embarquement avant de monter en cabine.',
        speak: 'Excusez-moi, est-ce que je peux avoir un siège fenêtre ?', speakPt: 'Com licença, posso ter um assento na janela?',
      },
      {
        tPt: 'Sobrevivência FR: Água & Alergias', tEn: 'FR Survival: Water & Allergies',
        tip: 'Carafe d’eau gratuita', tipSum: 'Na França, "une carafe d’eau" é água filtrada gratuita na mesa.',
        words: [['carafe d’eau', 'jarra de água gratuita'], ['eau pétillante', 'água com gás'], ['régime sans gluten', 'dieta sem glúten'], ['allergie alimentaire', 'alergia alimentar'], ['commande à emporter', 'pedido para viagem']],
        audio: 'Bonsoir, nous voudrions une carafe d’eau fraîche et deux salades à emporter.',
        speak: 'J’ai une allergie alimentaire, ce plat est-il sans gluten ?', speakPt: 'Tenho alergia alimentar, este prato é sem glúten?',
      },
      {
        tPt: 'Sobrevivência FR: Chip & Tomada', tEn: 'FR Survival: SIM & Power',
        tip: 'Energia e Wi-Fi no hotel', tipSum: 'Pergunte por "code wifi" e "adaptateur secteur".',
        words: [['adaptateur secteur', 'adaptador de tomada'], ['carte SIM prépayée', 'chip pré-pago'], ['code wifi', 'senha do Wi-Fi'], ['batterie externe', 'carregador portátil'], ['prise murale', 'tomada de parede']],
        audio: 'Voici le code wifi affiché près de la prise murale à côté du bureau.',
        speak: 'Où puis-je acheter un adaptateur secteur et une carte SIM prépayée ?', speakPt: 'Onde posso comprar um adaptador de tomada e um chip pré-pago?',
      },
      {
        tPt: 'Sobrevivência FR: Ajuda & Achados', tEn: 'FR Survival: Lost Items & Help',
        tip: 'Localizar serviços úteis', tipSum: 'Use "Où se trouve..." para encontrar farmácia ou recepção.',
        words: [['objets trouvés', 'achados e perdidos'], ['sortie de secours', 'saída de emergência'], ['pharmacie de garde', 'farmácia de plantão'], ['numéro de reçu', 'número do recibo'], ['accueil principal', 'recepção principal']],
        audio: 'Présentez votre numéro de reçu au bureau des objets trouvés à l’accueil principal.',
        speak: 'Pardon, où se trouve la pharmacie de garde la plus proche ?', speakPt: 'Com licença, onde fica a farmácia de plantão mais próxima?',
      },
    ],
  },
  {
    lang: 'it',
    u: [
      {
        tPt: 'Sobrevivência IT: Embarque & Bagagem', tEn: 'IT Survival: Boarding & Luggage',
        tip: 'Check-in cordial na Itália', tipSum: 'Use "Vorrei..." para pedidos educados no aeroporto.',
        words: [['posto finestrino', 'assento na janela'], ['posto corridoio', 'assento no corredor'], ['bagaglio a mano', 'bagagem de mão'], ['titolo d’imbarco', 'cartão de embarque'], ['nastro bagagli', 'esteira de bagagens']],
        audio: 'Mostri per favore la carta d’imbarco e controlli il peso del bagaglio a mano.',
        speak: 'Vorrei un posto finestrino sul volo per Roma, per favore.', speakPt: 'Gostaria de um assento na janela no voo para Roma, por favor.',
      },
      {
        tPt: 'Sobrevivência IT: Água & Cardápio', tEn: 'IT Survival: Water & Menu',
        tip: 'Água com ou sem gás', tipSum: 'Distinga "acqua frizzante" (com gás) de "acqua naturale" (sem gás).',
        words: [['acqua frizzante', 'água com gás'], ['acqua naturale', 'água sem gás'], ['opzione senza glutine', 'opção sem glúten'], ['allergia alimentare', 'alergia alimentar'], ['da asporto', 'para viagem']],
        audio: 'Per favore, una bottiglia di acqua frizzante e una pizza senza glutine da asporto.',
        speak: 'Ho un’allergia alimentare: questo dolce contiene noci?', speakPt: 'Tenho alergia alimentar: este doce contém nozes?',
      },
      {
        tPt: 'Sobrevivência IT: Chip & Tomada', tEn: 'IT Survival: SIM & Plug',
        tip: 'Conectar celular rápido', tipSum: 'Use "adattatore elettrico" e "scheda SIM prepagata".',
        words: [['adattatore elettrico', 'adaptador de tomada'], ['scheda SIM prepagata', 'chip pré-pago'], ['password del wifi', 'senha do Wi-Fi'], ['caricatore portatile', 'carregador portátil'], ['presa a muro', 'tomada de parede']],
        audio: 'La password del wifi è scritta vicino alla presa a muro dietro la lampada.',
        speak: 'Dove posso trovare un adattatore elettrico qui vicino?', speakPt: 'Onde posso encontrar um adaptador de tomada aqui perto?',
      },
      {
        tPt: 'Sobrevivência IT: Ajuda & Farmácia', tEn: 'IT Survival: Lost & Pharmacy',
        tip: 'Pedir auxílio em emergência leve', tipSum: 'Use "Mi scusi, dov’è..." para orientações rápidas.',
        words: [['oggetti smarriti', 'achados e perdidos'], ['uscita di emergenza', 'saída de emergência'], ['farmacia di turno', 'farmácia de plantão'], ['numero di ricevuta', 'número do recibo'], ['banco accettazione', 'balcão de recepção']],
        audio: 'Si rivolga all’ufficio oggetti smarriti con il numero di ricevuta.',
        speak: 'Mi scusi, dov’è la farmacia di turno più vicina?', speakPt: 'Com licença, onde fica a farmácia de plantão mais próxima?',
      },
    ],
  },
  {
    lang: 'de',
    u: [
      {
        tPt: 'Sobrevivência DE: Embarque & Bagagem', tEn: 'DE Survival: Gate & Carry-On',
        tip: 'Compostos claros no aeroporto', tipSum: 'No alemão, o substantivo final define o gênero (die Bordkarte).',
        words: [['Fensterplatz', 'assento na janela'], ['Gangplatz', 'assento no corredor'], ['Handgepäckstück', 'bagagem de mão'], ['Bordkarte', 'cartão de embarque'], ['Gepäckausgabe', 'retirada de bagagem']],
        audio: 'Bitte zeigen Sie Ihre Bordkarte und legen Sie das Handgepäckstück aufs Band.',
        speak: 'Haben Sie noch einen Fensterplatz für diesen Flug frei?', speakPt: 'Vocês ainda têm um assento na janela livre para este voo?',
      },
      {
        tPt: 'Sobrevivência DE: Água & Restrições', tEn: 'DE Survival: Water & Allergies',
        tip: 'Pedir água na Alemanha', tipSum: 'Use "Leitungswasser" (torneira) ou "Sprudelwasser" (com gás).',
        words: [['Sprudelwasser', 'água com gás'], ['Leitungswasser', 'água da torneira'], ['Erdnussallergie', 'alergia a amendoim'], ['glutenfrei', 'sem glúten'], ['zum Mitnehmen', 'para viagem']],
        audio: 'Ich habe eine Erdnussallergie. Bitte ein Sprudelwasser und die Suppe zum Mitnehmen.',
        speak: 'Ist dieses Gericht glutenfrei und ohne Nüsse?', speakPt: 'Este prato é sem glúten e sem castanhas?',
      },
      {
        tPt: 'Sobrevivência DE: Chip & Tomada', tEn: 'DE Survival: SIM & Adapter',
        tip: 'Energia e internet em viagem', tipSum: 'Use "Reiseadapter" e "WLAN-Passwort".',
        words: [['Reiseadapter', 'adaptador de viagem'], ['Prepaid-SIM-Karte', 'chip pré-pago'], ['WLAN-Passwort', 'senha do Wi-Fi'], ['Powerbank', 'carregador portátil'], ['Wandsteckdose', 'tomada de parede']],
        audio: 'Das WLAN-Passwort liegt direkt neben der Wandsteckdose am Schreibtisch.',
        speak: 'Wo kann ich hier einen Reiseadapter kaufen?', speakPt: 'Onde posso comprar um adaptador de viagem aqui?',
      },
      {
        tPt: 'Sobrevivência DE: Achados & Emergência', tEn: 'DE Survival: Lost & Help',
        tip: 'Localizar serviços rápidos', tipSum: 'Pergunte por "Fundbüro" e "Notapotheke".',
        words: [['Fundbüro', 'achados e perdidos'], ['Notausgang', 'saída de emergência'], ['Notapotheke', 'farmácia de plantão'], ['Belegnummer', 'número do recibo'], ['Hauptrezeption', 'recepção principal']],
        audio: 'Bitte melden Sie verlorenes Gepäck mit Ihrer Belegnummer an der Hauptrezeption.',
        speak: 'Entschuldigung, wo befindet sich die nächste Notapotheke?', speakPt: 'Com licença, onde fica a farmácia de plantão mais próxima?',
      },
    ],
  },
  {
    lang: 'ru',
    u: [
      {
        tPt: 'Sobrevivência RU: Embarque & Cabine', tEn: 'RU Survival: Gate & Cabin',
        tip: 'Frases essenciais no aeroporto', tipSum: 'Use "Где находится..." para achar portão ou esteira.',
        words: [['место у окна', 'assento na janela'], ['место у прохода', 'assento no corredor'], ['ручная кладь', 'bagagem de mão'], ['посадочный талон', 'cartão de embarque'], ['выдача багажа', 'retirada de bagagem']],
        audio: 'Пожалуйста, покажите посадочный талон и поставьте ручную кладь на ленту.',
        speak: 'Можно мне место у окна на этот рейс?', speakPt: 'Posso ter um assento na janela neste voo?',
      },
      {
        tPt: 'Sobrevivência RU: Água & Alergias', tEn: 'RU Survival: Water & Allergies',
        tip: 'Pedidos simples em café', tipSum: 'Especifique "с газом" (com gás) ou "без газа" (sem gás).',
        words: [['газированная вода', 'água com gás'], ['вода без газа', 'água sem gás'], ['аллергия на орехи', 'alergia a nozes'], ['без глютена', 'sem glúten'], ['с собой', 'para viagem']],
        audio: 'Пожалуйста, одну бутылку воды без газа и салат с собой.',
        speak: 'У меня аллергия на орехи, это блюдо без глютена?', speakPt: 'Tenho alergia a nozes, este prato é sem glúten?',
      },
      {
        tPt: 'Sobrevivência RU: Chip & Tomada', tEn: 'RU Survival: SIM & Adapter',
        tip: 'Conectar-se ao chegar', tipSum: 'Pergunte por "пароль от вай-фая" e "переходник".',
        words: [['переходник для розетки', 'adaptador de tomada'], ['сим-карта', 'chip de celular'], ['пароль от вай-фая', 'senha do Wi-Fi'], ['внешний аккумулятор', 'carregador portátil'], ['настенная розетка', 'tomada de parede']],
        audio: 'Вот пароль от вай-фая, а настенная розетка находится слева от стола.',
        speak: 'Где можно купить переходник для розетки и сим-карту?', speakPt: 'Onde posso comprar um adaptador de tomada e um chip?',
      },
      {
        tPt: 'Sobrevivência RU: Achados & Ajuda', tEn: 'RU Survival: Lost & Help',
        tip: 'Buscar apoio com educação', tipSum: 'Use "Извините, где..." para serviços de emergência leve.',
        words: [['бюро находок', 'achados e perdidos'], ['запасной выход', 'saída de emergência'], ['дежурная аптека', 'farmácia de plantão'], ['номер чека', 'número do recibo'], ['главная стойка', 'recepção principal']],
        audio: 'Обратитесь в бюро находок на главной стойке и назовите номер чека.',
        speak: 'Извините, где ближайшая дежурная аптека?', speakPt: 'Com licença, onde fica a farmácia de plantão mais próxima?',
      },
    ],
  },
  {
    lang: 'ja',
    u: [
      {
        tPt: 'Sobrevivência JA: Embarque & Bagagem', tEn: 'JA Survival: Gate & Carry-On',
        tip: 'Polidez essencial no aeroporto', tipSum: 'Use "〜をお願いします" ao pedir assento ou assistência.',
        words: [['窓側の席', 'assento na janela'], ['通路側の席', 'assento no corredor'], ['機内持ち込み荷物', 'bagagem de mão'], ['搭乗券', 'cartão de embarque'], ['手荷物受取所', 'retirada de bagagem']],
        audio: '搭乗券をお見せいただき、機内持ち込み荷物をトレイにお置きください。',
        speak: '窓側の席をお願いできますか。', speakPt: 'Poderia me dar um assento na janela?',
      },
      {
        tPt: 'Sobrevivência JA: Água & Alergias', tEn: 'JA Survival: Water & Allergies',
        tip: 'Restrições alimentares no Japão', tipSum: 'Informe "アレルギーがあります" claramente antes de pedir.',
        words: [['炭酸水', 'água com gás'], ['常温の水', 'água em temperatura ambiente'], ['ピーナッツアレルギー', 'alergia a amendoim'], ['グルテンフリー', 'sem glúten'], ['テイクアウト', 'para viagem']],
        audio: 'ピーナッツアレルギーがあります。炭酸水を一つテイクアウトでお願いします。',
        speak: 'この料理はグルテンフリーですか。', speakPt: 'Este prato é sem glúten?',
      },
      {
        tPt: 'Sobrevivência JA: Chip & Tomada', tEn: 'JA Survival: SIM & Adapter',
        tip: 'Internet e energia em viagem', tipSum: 'Pergunte por "Wi-Fiのパスワード" e "変換プラグ".',
        words: [['変換プラグ', 'adaptador de tomada'], ['プリペイドSIM', 'chip pré-pago'], ['Wi-Fiのパスワード', 'senha do Wi-Fi'], ['モバイルバッテリー', 'carregador portátil'], ['壁のコンセント', 'tomada de parede']],
        audio: 'Wi-Fiのパスワードは壁のコンセントの横に書いてあります。',
        speak: '変換プラグとプリペイドSIMはどこで買えますか。', speakPt: 'Onde posso comprar um adaptador e um chip pré-pago?',
      },
      {
        tPt: 'Sobrevivência JA: Achados & Ajuda', tEn: 'JA Survival: Lost & Help',
        tip: 'Pedir ajuda com calma', tipSum: 'Use "すみません、〜はどこですか。" para localizar serviços.',
        words: [['遺失物取扱所', 'achados e perdidos'], ['非常口', 'saída de emergência'], ['夜間薬局', 'farmácia noturna'], ['レシート番号', 'número do recibo'], ['総合案内所', 'recepção principal']],
        audio: 'レシート番号をお持ちの上、総合案内所の遺失物取扱所へお越しください。',
        speak: 'すみません、一番近い夜間薬局はどこですか。', speakPt: 'Com licença, onde fica a farmácia noturna mais próxima?',
      },
    ],
  },
  {
    lang: 'zh',
    u: [
      {
        tPt: 'Sobrevivência ZH: Embarque & Bagagem', tEn: 'ZH Survival: Gate & Carry-On',
        tip: 'Frases diretas no aeroporto', tipSum: 'Use "请问……" para começar qualquer pergunta educada.',
        words: [['靠窗座位', 'assento na janela'], ['靠过道座位', 'assento no corredor'], ['随身行李', 'bagagem de mão'], ['电子登机凭证', 'cartão de embarque digital'], ['行李提取处', 'retirada de bagagem']],
        audio: '请出示您的登机牌，并把随身行李放在安检托盘里。',
        speak: '请问可以给我一个靠窗座位吗？', speakPt: 'Poderia me dar um assento na janela?',
      },
      {
        tPt: 'Sobrevivência ZH: Água & Alergias', tEn: 'ZH Survival: Water & Allergies',
        tip: 'Pedir água na China', tipSum: 'Distinga "气泡水" (com gás) de "温水" (água morna).',
        words: [['气泡水', 'água com gás'], ['温水', 'água morna'], ['花生过敏', 'alergia a amendoim'], ['无麸质', 'sem glúten'], ['打包带走', 'para viagem']],
        audio: '我对花生过敏，请给我一杯温水，这份沙拉打包带走。',
        speak: '请问这道菜是无麸质的吗？', speakPt: 'Este prato é sem glúten?',
      },
      {
        tPt: 'Sobrevivência ZH: Chip & Tomada', tEn: 'ZH Survival: SIM & Adapter',
        tip: 'Conectividade rápida', tipSum: 'Pergunte por "转换插头" e "无线网密码".',
        words: [['转换插头', 'adaptador de tomada'], ['预付费电话卡', 'chip pré-pago'], ['无线网密码', 'senha do Wi-Fi'], ['便携电源', 'carregador portátil'], ['墙壁插座', 'tomada de parede']],
        audio: '无线网密码写在墙壁插座旁边的卡片上。',
        speak: '请问哪里可以买到转换插头和充电宝？', speakPt: 'Onde posso comprar um adaptador e um carregador portátil?',
      },
      {
        tPt: 'Sobrevivência ZH: Achados & Ajuda', tEn: 'ZH Survival: Lost & Help',
        tip: 'Pedir assistência rápida', tipSum: 'Use "失物招领处" para itens esquecidos.',
        words: [['失物招领处', 'achados e perdidos'], ['紧急出口', 'saída de emergência'], ['值班药店', 'farmácia de plantão'], ['小票号码', 'número do recibo'], ['总服务台', 'recepção principal']],
        audio: '请带着小票号码到总服务台旁边的失物招领处登记。',
        speak: '请问最近的值班药店在哪里？', speakPt: 'Onde fica a farmácia de plantão mais próxima?',
      },
    ],
  },
  {
    lang: 'ar',
    u: [
      {
        tPt: 'Sobrevivência AR: Embarque & Bagagem', tEn: 'AR Survival: Gate & Carry-On',
        tip: 'Expressões úteis no aeroporto', tipSum: 'Use "من فضلك" ao pedir assento ou confirmar o portão.',
        words: [['مقعد بجانب النافذة', 'assento na janela'], ['مقعد بجانب الممر', 'assento no corredor'], ['حقيبة يد', 'bagagem de mão'], ['بطاقة صعود الطائرة', 'cartão de embarque'], ['استلام الأمتعة', 'retirada de bagagem']],
        audio: 'من فضلك أظهر بطاقة صعود الطائرة وضع حقيبة يدك على الحزام.',
        speak: 'هل يمكنني الحصول على مقعد بجانب النافذة؟', speakPt: 'Posso conseguir um assento na janela?',
      },
      {
        tPt: 'Sobrevivência AR: Água & Alergias', tEn: 'AR Survival: Water & Allergies',
        tip: 'Informar restrições alimentares', tipSum: 'Diga "لدي حساسية من..." antes de fazer o pedido.',
        words: [['مياه غازية', 'água com gás'], ['مياه عادية', 'água sem gás'], ['حساسية الفول السوداني', 'alergia a amendoim'], ['خالٍ من الغلوتين', 'sem glúten'], ['للأخذ خارجاً', 'para viagem']],
        audio: 'لدي حساسية الفول السوداني، أريد مياه عادية وطبقاً خالياً من الغلوتين.',
        speak: 'هل هذا الطبق خالٍ من الغلوتين ومن المكسرات؟', speakPt: 'Este prato é sem glúten e sem nozes?',
      },
      {
        tPt: 'Sobrevivência AR: Chip & Tomada', tEn: 'AR Survival: SIM & Adapter',
        tip: 'Wi-Fi e energia no hotel', tipSum: 'Pergunte por "كلمة مرور الواي فاي" e "محول كهرباء".',
        words: [['محول كهرباء', 'adaptador de tomada'], ['شريحة اتصال مسبقة الدفع', 'chip pré-pago'], ['كلمة مرور الواي فاي', 'senha do Wi-Fi'], ['شاحن متنقل', 'carregador portátil'], ['مقبس الحائط', 'tomada de parede']],
        audio: 'تجد كلمة مرور الواي فاي بجانب مقبس الحائط خلف المكتب.',
        speak: 'أين أستطيع شراء محول كهرباء وشاحن متنقل؟', speakPt: 'Onde posso comprar um adaptador de tomada e um carregador portátil?',
      },
      {
        tPt: 'Sobrevivência AR: Achados & Ajuda', tEn: 'AR Survival: Lost & Help',
        tip: 'Pedir auxílio educadamente', tipSum: 'Use "أين أقرب..." para localizar farmácia ou recepção.',
        words: [['مكتب المفقودات', 'achados e perdidos'], ['مخرج الطوارئ', 'saída de emergência'], ['صيدلية مناوبة', 'farmácia de plantão'], ['رقم الإيصال', 'número do recibo'], ['مكتب الاستقبال الرئيسي', 'recepção principal']],
        audio: 'توجه إلى مكتب المفقودات عند مكتب الاستقبال الرئيسي مع رقم الإيصال.',
        speak: 'لو سمحت، أين أقرب صيدلية مناوبة؟', speakPt: 'Com licença, onde fica a farmácia de plantão mais próxima?',
      },
    ],
  },
  {
    lang: 'nl',
    u: [
      {
        tPt: 'Sobrevivência NL: Embarque & Bagagem', tEn: 'NL Survival: Gate & Carry-On',
        tip: 'Check-in direto em holandês', tipSum: 'Use "Mag ik een..." para pedir assento na janela ou corredor.',
        words: [['raamstoel', 'assento na janela'], ['gangpadstoel', 'assento no corredor'], ['handbagagetas', 'bagagem de mão'], ['instapkaartnummer', 'número do cartão de embarque'], ['bagageband', 'esteira de bagagens']],
        audio: 'Houd uw instapkaartnummer gereed en leg uw handbagagetas op de band.',
        speak: 'Mag ik een raamstoel aan de voorkant van het vliegtuig?', speakPt: 'Posso ter um assento na janela na frente do avião?',
      },
      {
        tPt: 'Sobrevivência NL: Água & Alergias', tEn: 'NL Survival: Water & Allergies',
        tip: 'Pedir água na Holanda', tipSum: 'Use "kraanwater" (torneira) ou "bruiswater" (com gás).',
        words: [['bruiswater', 'água com gás'], ['kraanwater', 'água da torneira'], ['pinda-allergie', 'alergia a amendoim'], ['glutenvrij', 'sem glúten'], ['om mee te nemen', 'para viagem']],
        audio: 'Ik heb een pinda-allergie. Mag ik bruiswater en een salade om mee te nemen?',
        speak: 'Is deze soep volledig glutenvrij?', speakPt: 'Esta sopa é totalmente sem glúten?',
      },
      {
        tPt: 'Sobrevivência NL: Chip & Tomada', tEn: 'NL Survival: SIM & Adapter',
        tip: 'Conectividade prática', tipSum: 'Pergunte por "reisstekker" e "wifiwachtwoord".',
        words: [['reisstekker', 'adaptador de tomada'], ['prepaid simkaart', 'chip pré-pago'], ['wifiwachtwoord', 'senha do Wi-Fi'], ['draagbare oplader', 'carregador portátil'], ['wandcontactdoos', 'tomada de parede']],
        audio: 'Het wifiwachtwoord hangt naast de wandcontactdoos in de lobby.',
        speak: 'Waar kan ik een reisstekker kopen?', speakPt: 'Onde posso comprar um adaptador de tomada?',
      },
      {
        tPt: 'Sobrevivência NL: Achados & Ajuda', tEn: 'NL Survival: Lost & Help',
        tip: 'Serviços rápidos', tipSum: 'Procure por "gevonden voorwerpen" e "dienstapotheek".',
        words: [['gevonden voorwerpen', 'achados e perdidos'], ['nooduitgang', 'saída de emergência'], ['dienstapotheek', 'farmácia de plantão'], ['bonnummer', 'número do recibo'], ['hoofdreceptie', 'recepção principal']],
        audio: 'Meld vermiste spullen met uw bonnummer bij de hoofdreceptie.',
        speak: 'Pardon, waar is de dichtstbijzijnde dienstapotheek?', speakPt: 'Com licença, onde fica a farmácia de plantão mais próxima?',
      },
    ],
  },
  {
    lang: 'af',
    u: [
      {
        tPt: 'Sobrevivência AF: Embarque & Bagagem', tEn: 'AF Survival: Gate & Carry-On',
        tip: 'Cortesia no aeroporto', tipSum: 'Comece com "Verskoon my" e termine com "asseblief".',
        words: [['venstersitplek', 'assento na janela'], ['gangsitplek', 'assento no corredor'], ['handbagasietas', 'bagagem de mão'], ['instapkaartnommer', 'número do cartão de embarque'], ['bagasietoonbank', 'balcão de bagagens']],
        audio: 'Hou asseblief u instapkaartnommer gereed by die hek.',
        speak: 'Kan ek asseblief ’n venstersitplek kry?', speakPt: 'Posso conseguir um assento na janela, por favor?',
      },
      {
        tPt: 'Sobrevivência AF: Água & Alergias', tEn: 'AF Survival: Water & Allergies',
        tip: 'Restrições no restaurante', tipSum: 'Diga "Ek is allergies vir..." claramente.',
        words: [['vonkelwater', 'água com gás'], ['kraanwater', 'água da torneira'], ['grondboontjie-allergie', 'alergia a amendoim'], ['glutenvry', 'sem glúten'], ['om saam te neem', 'para viagem']],
        audio: 'Ek het ’n grondboontjie-allergie. Mag ek vonkelwater kry, asseblief?',
        speak: 'Is hierdie gereg glutenvry?', speakPt: 'Este prato é sem glúten?',
      },
      {
        tPt: 'Sobrevivência AF: Chip & Tomada', tEn: 'AF Survival: SIM & Adapter',
        tip: 'Internet e energia', tipSum: 'Pergunte por "kragadapter" e "wifi-wagwoord".',
        words: [['kragadapter', 'adaptador de tomada'], ['voorafbetaalde SIM', 'chip pré-pago'], ['wifi-wagwoord', 'senha do Wi-Fi'], ['draagbare laaier', 'carregador portátil'], ['muurprop', 'tomada de parede']],
        audio: 'Die wifi-wagwoord is langs die muurprop by die lessenaar.',
        speak: 'Waar kan ek ’n kragadapter koop?', speakPt: 'Onde posso comprar um adaptador de tomada?',
      },
      {
        tPt: 'Sobrevivência AF: Achados & Ajuda', tEn: 'AF Survival: Lost & Help',
        tip: 'Pedir ajuda rápida', tipSum: 'Use "verlore goedere" no balcão central.',
        words: [['verlore goedere', 'achados e perdidos'], ['nooduitgang', 'saída de emergência'], ['noodapteek', 'farmácia de plantão'], ['kwitansienommer', 'número do recibo'], ['hoofontvangs', 'recepção principal']],
        audio: 'Gaan met u kwitansienommer na die hoofontvangs vir verlore goedere.',
        speak: 'Verskoon my, waar is die naaste noodapteek?', speakPt: 'Com licença, onde fica a farmácia de plantão mais próxima?',
      },
    ],
  },
  {
    lang: 'sv',
    u: [
      {
        tPt: 'Sobrevivência SV: Embarque & Bagagem', tEn: 'SV Survival: Gate & Carry-On',
        tip: 'Frases diretas em sueco', tipSum: 'Use "Kan jag få..." para pedidos educados.',
        words: [['fönsterplats', 'assento na janela'], ['gångplats', 'assento no corredor'], ['handbagageväska', 'bagagem de mão'], ['boardingkort', 'cartão de embarque'], ['bagageband', 'esteira de bagagens']],
        audio: 'Visa ditt boardingkort och lägg din handbagageväska på bandet.',
        speak: 'Kan jag få en fönsterplats längre fram i planet?', speakPt: 'Posso ter um assento na janela mais à frente no avião?',
      },
      {
        tPt: 'Sobrevivência SV: Água & Alergias', tEn: 'SV Survival: Water & Allergies',
        tip: 'Água gratuita na Suécia', tipSum: 'Peça "kranvatten" (torneira) ou "kolsyrat vatten" (com gás).',
        words: [['kolsyrat vatten', 'água com gás'], ['kranvatten', 'água da torneira'], ['jordnötsallergi', 'alergia a amendoim'], ['glutenfri måltid', 'refeição sem glúten'], ['för avhämtning', 'para viagem']],
        audio: 'Jag har jordnötsallergi. Kan jag få kolsyrat vatten och soppa för avhämtning?',
        speak: 'Är den här rätten glutenfri?', speakPt: 'Este prato é sem glúten?',
      },
      {
        tPt: 'Sobrevivência SV: Chip & Tomada', tEn: 'SV Survival: SIM & Adapter',
        tip: 'Conectividade rápida', tipSum: 'Pergunte por "reseadapter" e "wifi-lösenord".',
        words: [['reseadapter', 'adaptador de tomada'], ['kontantkort SIM', 'chip pré-pago'], ['wifi-lösenord', 'senha do Wi-Fi'], ['portabel laddare', 'carregador portátil'], ['vägguttag', 'tomada de parede']],
        audio: 'Wifi-lösenordet står bredvid vägguttaget vid receptionen.',
        speak: 'Var kan jag köpa en reseadapter?', speakPt: 'Onde posso comprar um adaptador de tomada?',
      },
      {
        tPt: 'Sobrevivência SV: Achados & Ajuda', tEn: 'SV Survival: Lost & Help',
        tip: 'Auxílio imediato', tipSum: 'Pergunte por "hittegods" e "jourapotek".',
        words: [['hittegodskontor', 'achados e perdidos'], ['nödutgång', 'saída de emergência'], ['jourapotek', 'farmácia de plantão'], ['kvittonummer', 'número do recibo'], ['huvudreception', 'recepção principal']],
        audio: 'Ta med ditt kvittonummer till hittegods vid huvudreceptionen.',
        speak: 'Ursäkta, var ligger närmaste jourapotek?', speakPt: 'Com licença, onde fica a farmácia de plantão mais próxima?',
      },
    ],
  },
  {
    lang: 'tr',
    u: [
      {
        tPt: 'Sobrevivência TR: Embarque & Bagagem', tEn: 'TR Survival: Gate & Carry-On',
        tip: 'Pedidos educados em turco', tipSum: 'Use "alabilir miyim?" no final do pedido.',
        words: [['pencere kenarı', 'assento na janela'], ['koridor tarafı', 'assento no corredor'], ['el bagajı', 'bagagem de mão'], ['biniş kartı', 'cartão de embarque'], ['bagaj bandı', 'esteira de bagagens']],
        audio: 'Lütfen biniş kartınızı gösterin ve el bagajınızı sepete bırakın.',
        speak: 'Mümkünse pencere kenarı bir koltuk alabilir miyim?', speakPt: 'Se possível, posso pegar um assento na janela?',
      },
      {
        tPt: 'Sobrevivência TR: Água & Alergias', tEn: 'TR Survival: Water & Allergies',
        tip: 'Alergias no restaurante', tipSum: 'Use "... alerjim var" para informar restrições.',
        words: [['maden suyu', 'água mineral com gás'], ['musluk suyu', 'água da torneira'], ['fıstık alerjisi', 'alergia a amendoim'], ['glütensiz', 'sem glúten'], ['paket servis', 'para viagem']],
        audio: 'Fıstık alerjim var; bir maden suyu ve glütensiz salata rica ediyorum.',
        speak: 'Bu yemek glütensiz mi?', speakPt: 'Esta comida é sem glúten?',
      },
      {
        tPt: 'Sobrevivência TR: Chip & Tomada', tEn: 'TR Survival: SIM & Adapter',
        tip: 'Energia e dados móveis', tipSum: 'Pergunte por "priz adaptörü" e "wi-fi şifresi".',
        words: [['priz adaptörü', 'adaptador de tomada'], ['ön ödemeli hat', 'chip pré-pago'], ['wi-fi şifresi', 'senha do Wi-Fi'], ['taşınabilir şarj', 'carregador portátil'], ['duvar prizi', 'tomada de parede']],
        audio: 'Wi-fi şifresi duvar prizinin yanındaki kartta yazıyor.',
        speak: 'Priz adaptörü ve taşınabilir şarj nerede satılıyor?', speakPt: 'Onde se vende adaptador de tomada e carregador portátil?',
      },
      {
        tPt: 'Sobrevivência TR: Achados & Ajuda', tEn: 'TR Survival: Lost & Help',
        tip: 'Farmácia de plantão (Nöbetçi)', tipSum: 'Procure por "nöbetçi eczane" fora do horário comercial.',
        words: [['kayıp eşya', 'achados e perdidos'], ['acil çıkış', 'saída de emergência'], ['nöbetçi eczane', 'farmácia de plantão'], ['fiş numarası', 'número do recibo'], ['ana resepsiyon', 'recepção principal']],
        audio: 'Fiş numaranızla birlikte ana resepsiyondaki kayıp eşya bölümüne başvurun.',
        speak: 'Afedersiniz, en yakın nöbetçi eczane nerede?', speakPt: 'Com licença, onde fica a farmácia de plantão mais próxima?',
      },
    ],
  },
  {
    lang: 'he',
    u: [
      {
        tPt: 'Sobrevivência HE: Embarque & Bagagem', tEn: 'HE Survival: Gate & Carry-On',
        tip: 'Check-in simples em hebraico', tipSum: 'Use "אפשר בבקשה..." para pedidos educados.',
        words: [['מושב ליד החלון', 'assento na janela'], ['מושב ליד המעבר', 'assento no corredor'], ['תיק יד', 'bagagem de mão'], ['כרטיס עלייה למטוס', 'cartão de embarque'], ['מסוע כבודה', 'esteira de bagagens']],
        audio: 'בבקשה הציגו את כרטיס העלייה למטוס והניחו את תיק היד על המסוע.',
        speak: 'אפשר בבקשה מושב ליד החלון?', speakPt: 'Posso ter um assento na janela, por favor?',
      },
      {
        tPt: 'Sobrevivência HE: Água & Alergias', tEn: 'HE Survival: Water & Allergies',
        tip: 'Pedir água e alertar alergias', tipSum: 'Diga "יש לי אלרגיה ל..." com clareza.',
        words: [['מי סודה', 'água com gás'], ['מי ברז', 'água da torneira'], ['אלרגיה לבוטנים', 'alergia a amendoim'], ['ללא גלוטן', 'sem glúten'], ['לקחת לדרך', 'para viagem']],
        audio: 'יש לי אלרגיה לבוטנים, אפשר מי סודה וסלט ללא גלוטן?',
        speak: 'האם המנה הזאת ללא גלוטן?', speakPt: 'Este prato é sem glúten?',
      },
      {
        tPt: 'Sobrevivência HE: Chip & Tomada', tEn: 'HE Survival: SIM & Adapter',
        tip: 'Wi-Fi e adaptador elétrico', tipSum: 'Pergunte por "סיסמת הווייפיי" e "מתאם חשמל".',
        words: [['מתאם חשמל', 'adaptador de tomada'], ['סים מקומי', 'chip pré-pago local'], ['סיסמת ווייפיי', 'senha do Wi-Fi'], ['מטען נייד', 'carregador portátil'], ['שקע בקיר', 'tomada de parede']],
        audio: 'סיסמת הווייפיי נמצאת ליד השקע בקיר על השולחן.',
        speak: 'איפה אפשר לקנות מתאם חשמל ומטען נייד?', speakPt: 'Onde posso comprar um adaptador de tomada e um carregador portátil?',
      },
      {
        tPt: 'Sobrevivência HE: Achados & Ajuda', tEn: 'HE Survival: Lost & Help',
        tip: 'Pedir ajuda em emergência leve', tipSum: 'Procure por "אבידות ומציאות" na recepção.',
        words: [['אבידות ומציאות', 'achados e perdidos'], ['יציאת חירום', 'saída de emergência'], ['בית מרקחת תורן', 'farmácia de plantão'], ['מספר קבלה', 'número do recibo'], ['דלפק ראשי', 'recepção principal']],
        audio: 'גשו לדלפק הראשי עם מספר הקבלה לאגף אבידות ומציאות.',
        speak: 'סליחה, איפה בית המרקחת התורן הקרוב ביותר?', speakPt: 'Com licença, onde fica a farmácia de plantão mais próxima?',
      },
    ],
  },
  {
    lang: 'nb',
    u: [
      {
        tPt: 'Sobrevivência NB: Embarque & Bagagem', tEn: 'NB Survival: Gate & Carry-On',
        tip: 'Check-in em norueguês', tipSum: 'Use "Kan jeg få..." para pedir assento.',
        words: [['vindussete', 'assento na janela'], ['midtgangsete', 'assento no corredor'], ['håndbagasjeveske', 'bagagem de mão'], ['boardingkort', 'cartão de embarque'], ['bagasjebånd', 'esteira de bagagens']],
        audio: 'Vennligst vis boardingkortet og legg håndbagasjevesken på båndet.',
        speak: 'Kan jeg få et vindussete på denne avgangen?', speakPt: 'Posso ter um assento na janela neste voo?',
      },
      {
        tPt: 'Sobrevivência NB: Água & Alergias', tEn: 'NB Survival: Water & Allergies',
        tip: 'Restrições alimentares', tipSum: 'Peça "springvann" (torneira) ou "vann med kullsyre" (com gás).',
        words: [['vann med kullsyre', 'água com gás'], ['springvann', 'água da torneira'], ['peanøttallergi', 'alergia a amendoim'], ['glutenfri rett', 'prato sem glúten'], ['for å ta med', 'para viagem']],
        audio: 'Jeg har peanøttallergi. Kan jeg få vann med kullsyre og en glutenfri rett?',
        speak: 'Er denne suppen helt glutenfri?', speakPt: 'Esta sopa é totalmente sem glúten?',
      },
      {
        tPt: 'Sobrevivência NB: Chip & Tomada', tEn: 'NB Survival: SIM & Adapter',
        tip: 'Energia e Wi-Fi', tipSum: 'Pergunte por "reiseadapter" e "wifi-passord".',
        words: [['reiseadapter', 'adaptador de tomada'], ['forhåndsbetalt SIM', 'chip pré-pago'], ['wifi-passord', 'senha do Wi-Fi'], ['bærbar lader', 'carregador portátil'], ['stikkontakt', 'tomada de parede']],
        audio: 'Du finner wifi-passordet rett ved stikkontakten i gangen.',
        speak: 'Hvor kan jeg kjøpe en reiseadapter i nærheten?', speakPt: 'Onde posso comprar um adaptador de tomada aqui perto?',
      },
      {
        tPt: 'Sobrevivência NB: Achados & Ajuda', tEn: 'NB Survival: Lost & Help',
        tip: 'Serviços de apoio', tipSum: 'Procure por "hittegodskontor" e "vaktapotek".',
        words: [['hittegodskontor', 'achados e perdidos'], ['nødutgang', 'saída de emergência'], ['vaktapotek', 'farmácia de plantão'], ['kvitteringsnummer', 'número do recibo'], ['hovedresepsjon', 'recepção principal']],
        audio: 'Ta med kvitteringsnummeret ditt til hittegodskontoret ved hovedresepsjonen.',
        speak: 'Unnskyld, hvor ligger nærmeste vaktapotek?', speakPt: 'Com licença, onde fica a farmácia de plantão mais próxima?',
      },
    ],
  },
  {
    lang: 'da',
    u: [
      {
        tPt: 'Sobrevivência DA: Embarque & Bagagem', tEn: 'DA Survival: Gate & Carry-On',
        tip: 'Pedidos rápidos em dinamarquês', tipSum: 'Use "Må jeg få..." no balcão do aeroporto.',
        words: [['vinduesplads', 'assento na janela'], ['gangplads', 'assento no corredor'], ['håndbagagetaske', 'bagagem de mão'], ['boardingkort', 'cartão de embarque'], ['bagagebånd', 'esteira de bagagens']],
        audio: 'Vis venligst dit boardingkort og læg din håndbagagetaske på båndet.',
        speak: 'Må jeg få en vinduesplads til denne flyvning?', speakPt: 'Posso ter um assento na janela neste voo?',
      },
      {
        tPt: 'Sobrevivência DA: Água & Alergias', tEn: 'DA Survival: Water & Allergies',
        tip: 'Comunicar alergias', tipSum: 'Use "postevand" (torneira) ou "danskvand" (com gás).',
        words: [['danskvand', 'água com gás'], ['postevand', 'água da torneira'], ['jordnøddeallergi', 'alergia a amendoim'], ['glutenfri ret', 'prato sem glúten'], ['til at tage med', 'para viagem']],
        audio: 'Jeg har jordnøddeallergi. En danskvand og en glutenfri ret til at tage med, tak.',
        speak: 'Er denne ret helt uden nødder og gluten?', speakPt: 'Este prato é totalmente sem nozes e sem glúten?',
      },
      {
        tPt: 'Sobrevivência DA: Chip & Tomada', tEn: 'DA Survival: SIM & Adapter',
        tip: 'Internet e energia', tipSum: 'Pergunte por "rejseadapter" e "wifi-kode".',
        words: [['rejseadapter', 'adaptador de tomada'], ['taletaletid SIM', 'chip pré-pago'], ['wifi-kode', 'senha do Wi-Fi'], ['powerbank', 'carregador portátil'], ['stikkontakt', 'tomada de parede']],
        audio: 'Vores wifi-kode står lige over stikkontakten ved skrivebordet.',
        speak: 'Hvor kan jeg købe en rejseadapter her i byen?', speakPt: 'Onde posso comprar um adaptador de tomada aqui na cidade?',
      },
      {
        tPt: 'Sobrevivência DA: Achados & Ajuda', tEn: 'DA Survival: Lost & Help',
        tip: 'Apoio rápido na cidade', tipSum: 'Procure por "hittegodskontor" e "døgnapotek".',
        words: [['hittegodskontor', 'achados e perdidos'], ['nødudgang', 'saída de emergência'], ['døgnapotek', 'farmácia 24h'], ['kvitteringsnummer', 'número do recibo'], ['hovedreception', 'recepção principal']],
        audio: 'Henvend dig med dit kvitteringsnummer i hittegodskontoret ved hovedreceptionen.',
        speak: 'Undskyld, hvor ligger det nærmeste døgnapotek?', speakPt: 'Com licença, onde fica a farmácia 24h mais próxima?',
      },
    ],
  },
  {
    lang: 'pt',
    u: [
      {
        tPt: 'Survival PT: Gate & Carry-On', tEn: 'Survival PT: Gate & Carry-On',
        tip: 'Polite airport requests (EN→PT)', tipSum: 'Use "Você pode..." or "Eu queria..." at Brazilian airports.',
        words: [['assento na janela', 'window seat'], ['assento no corredor', 'aisle seat'], ['bagagem de mão', 'carry-on bag'], ['cartão de embarque', 'boarding pass'], ['esteira de bagagens', 'baggage carousel']],
        audio: 'Por favor, apresente seu cartão de embarque e coloque a bagagem de mão na bandeja.',
        speak: 'Você pode me dar um assento na janela, por favor?', speakPt: 'Could you give me a window seat, please?',
      },
      {
        tPt: 'Survival PT: Water & Allergies', tEn: 'Survival PT: Water & Allergies',
        tip: 'Ordering safely (EN→PT)', tipSum: 'Specify "água com gás" (sparkling) or "sem gás" (still) and "sou alérgico a...".',
        words: [['água com gás', 'sparkling water'], ['água sem gás', 'still water'], ['alergia a amendoim', 'peanut allergy'], ['sem glúten', 'gluten free'], ['pedido para levar', 'takeaway order']],
        audio: 'Sou alérgico a amendoim. Pode trazer água com gás e um lanche sem glúten para viagem?',
        speak: 'Esse prato é sem glúten e sem amendoim?', speakPt: 'Is this dish gluten free and peanut free?',
      },
      {
        tPt: 'Survival PT: SIM & Power Adapter', tEn: 'Survival PT: SIM & Power Adapter',
        tip: 'Connectivity in Brazil (EN→PT)', tipSum: 'Ask for "chip pré-pago", "senha do wi-fi", and "adaptador de tomada".',
        words: [['adaptador de tomada', 'power adapter'], ['chip pré-pago', 'prepaid SIM card'], ['senha do wi-fi', 'Wi-Fi password'], ['carregador portátil', 'portable charger'], ['tomada de parede', 'wall outlet']],
        audio: 'A senha do wi-fi está escrita ao lado da tomada de parede na recepção.',
        speak: 'Onde posso comprar um adaptador de tomada e um chip pré-pago?', speakPt: 'Where can I buy a power adapter and a prepaid SIM card?',
      },
      {
        tPt: 'Survival PT: Lost Items & Help', tEn: 'Survival PT: Lost Items & Help',
        tip: 'Getting help calmly (EN→PT)', tipSum: 'Use "Perdi..." and "Onde fica a farmácia de plantão?" for quick assistance.',
        words: [['achados e perdidos', 'lost and found'], ['saída de emergência', 'emergency exit'], ['farmácia de plantão', '24h / on-duty pharmacy'], ['número do comprovante', 'receipt number'], ['recepção principal', 'front desk']],
        audio: 'Por favor, leve o número do comprovante até o setor de achados e perdidos na recepção principal.',
        speak: 'Com licença, onde fica a farmácia de plantão mais próxima?', speakPt: 'Excuse me, where is the nearest on-duty pharmacy?',
      },
    ],
  },
];

function expandCompact(entry: CompactLangSurvival): RawUnitSpec[] {
  const seeds: SurvivalUnitSeed[] = entry.u.map((item, i) => ({
    idx: (i + 1) as 1 | 2 | 3 | 4,
    level: i < 2 ? 'A1' : 'A2',
    titlePt: item.tPt,
    titleEn: item.tEn,
    subtitle: item.tipSum,
    concept: i === 0 ? 'airplane' : i === 1 ? 'water' : i === 2 ? 'smartphone' : 'help',
    tipTitle: item.tip,
    tipSummary: item.tipSum,
    tipDetails: `${item.tipSum} (${item.words.map((w) => w[0]).join(', ')}).`,
    vocab: item.words.map(([w, tr], wi) => [
      w,
      tr,
      '/',
      `${item.audio}`,
      `${item.speakPt}`,
      wi % 2 === 0 ? 'compass' : 'plane',
    ]),
    audioText: item.audio,
    audioQ: `Qual expressão aparece nesta situação: "${item.tPt}"?`,
    audioOpts: [item.words[0][0], 'cap table', 'telemetry', 'sla'],
    readText: `${item.audio} ${item.speak}`,
    readQ: `Qual é o pedido principal em "${item.tPt}"?`,
    readOpts: [item.words[1][1], 'Relatório trimestral', 'Contrato societário', 'Revisão de código'],
    speakSentence: item.speak,
    speakPt: item.speakPt,
    speakIpa: '/',
    writeModel: item.speak,
  }));
  return hydrateSurvival(entry.lang, seeds);
}

export const SURVIVAL_A1A2_BY_LANG: Record<LanguageCode, RawUnitSpec[]> = Object.fromEntries(
  COMPACT_SEEDS.map((entry) => [entry.lang, expandCompact(entry)]),
) as Record<LanguageCode, RawUnitSpec[]>;
