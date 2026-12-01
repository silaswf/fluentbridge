/**
 * @file src/utils/pragmaticRegisterEngine.ts
 * @description Motor de contrastes pragmáticos e registro sociolinguístico (Formal vs Neutro vs Coloquial/Regional) nos 17 idiomas.
 * @exports PragmaticRegisterLevel, RegisterVariant, PragmaticContrastItem, getPragmaticContrastsByLanguage
 */
import type { CEFRLevel, LanguageCode } from '../types/learning';

export type PragmaticRegisterLevel = 'formal' | 'neutral' | 'colloquial';

export interface RegisterVariant {
  register: PragmaticRegisterLevel;
  labelPt: string;
  phrase: string;
  romanization?: string;
  translationPt: string;
  whenToUsePt: string;
}

export interface PragmaticContrastItem {
  id: string;
  languageCode: LanguageCode;
  situationPt: string;
  regionTag?: string;
  level: CEFRLevel;
  variants: [RegisterVariant, RegisterVariant, RegisterVariant];
  sociolinguisticNotePt: string;
}

const PRAGMATIC_BANK: Record<LanguageCode, PragmaticContrastItem[]> = {
  en: [
    {
      id: 'prag-en-1',
      languageCode: 'en',
      situationPt: 'Pedir um favor ou informação',
      regionTag: 'US / UK',
      level: 'B1',
      variants: [
        {
          register: 'formal',
          labelPt: 'Formal',
          phrase: 'Would you be so kind as to clarify this point?',
          translationPt: 'O(a) senhor(a) teria a gentileza de esclarecer este ponto?',
          whenToUsePt: 'E-mails executivos, atendimento institucional, reuniões com clientes.',
        },
        {
          register: 'neutral',
          labelPt: 'Neutro',
          phrase: 'Could you clarify this point for me, please?',
          translationPt: 'Você poderia esclarecer este ponto para mim, por favor?',
          whenToUsePt: 'Ambiente de trabalho cotidiano, colegas e atendimento geral.',
        },
        {
          register: 'colloquial',
          labelPt: 'Coloquial / Regional',
          phrase: 'Hey, mind breaking this down for me real quick?',
          translationPt: 'Ei, se importa de me explicar isso rapidinho?',
          whenToUsePt: 'Entre amigos ou colegas próximos (especialmente inglês americano).',
        },
      ],
      sociolinguisticNotePt:
        'Em inglês, pedidos diretos com imperativo ("Explain this") soam rudes mesmo com "please". Modalizadores como "Could you..." ou "Would you mind..." preservam a polidez.',
    },
    {
      id: 'prag-en-2',
      languageCode: 'en',
      situationPt: 'Responder a um agradecimento',
      regionTag: 'UK vs US',
      level: 'A2',
      variants: [
        {
          register: 'formal',
          labelPt: 'Formal',
          phrase: 'It is my pleasure. Please let me know if you need further assistance.',
          translationPt: 'É um prazer. Avise-me se precisar de mais auxílio.',
          whenToUsePt: 'Hospitalidade, suporte corporativo e correspondência formal.',
        },
        {
          register: 'neutral',
          labelPt: 'Neutro',
          phrase: "You're very welcome!",
          translationPt: 'De nada!',
          whenToUsePt: 'Qualquer situação cotidiana.',
        },
        {
          register: 'colloquial',
          labelPt: 'Coloquial / Regional',
          phrase: 'No worries, mate! / Anytime!',
          translationPt: 'Sem problemas, cara! / Quando precisar!',
          whenToUsePt: 'Austrália/Reino Unido ("No worries, mate") e EUA ("Anytime").',
        },
      ],
      sociolinguisticNotePt:
        '"No problem" e "No worries" são comuns entre jovens, mas em hotelaria tradicional ou com clientes mais velhos ainda se prefere "You\'re welcome" ou "My pleasure".',
    },
  ],
  es: [
    {
      id: 'prag-es-1',
      languageCode: 'es',
      situationPt: 'Cumprimentar e perguntar como a pessoa está',
      regionTag: 'Espanha vs América Latina',
      level: 'A2',
      variants: [
        {
          register: 'formal',
          labelPt: 'Formal',
          phrase: 'Buenos días, ¿cómo se encuentra usted hoy?',
          translationPt: 'Bom dia, como o(a) senhor(a) está hoje?',
          whenToUsePt: 'Pessoas mais velhas, autoridades, entrevistas formais.',
        },
        {
          register: 'neutral',
          labelPt: 'Neutro',
          phrase: 'Hola, ¿cómo estás? ¿Todo bien?',
          translationPt: 'Oi, como você está? Tudo bem?',
          whenToUsePt: 'Colegas, conhecidos e comércio em geral.',
        },
        {
          register: 'colloquial',
          labelPt: 'Coloquial / Regional',
          phrase: '¿Qué tal, tío? / ¿Qué onda, che?',
          translationPt: 'E aí, cara? (ES) / Qual é, parceiro? (AR/MX)',
          whenToUsePt: 'Amigos íntimos ("tío" na Espanha, "che" na Argentina, "qué onda" no México).',
        },
      ],
      sociolinguisticNotePt:
        'Na Espanha o "tú" é usado muito rápido até com desconhecidos jovens; na Colômbia e Costa Rica o "usted" pode aparecer até entre familiares como sinal de respeito ou carinho.',
    },
  ],
  fr: [
    {
      id: 'prag-fr-1',
      languageCode: 'fr',
      situationPt: 'Pedir licença ou desculpas na rua',
      regionTag: 'França / Quebec',
      level: 'A2',
      variants: [
        {
          register: 'formal',
          labelPt: 'Formal',
          phrase: 'Je vous prie de bien vouloir m’excuser.',
          translationPt: 'Peço-lhe que tenha a bondade de me desculpar.',
          whenToUsePt: 'Cartas formais, situações protocolares.',
        },
        {
          register: 'neutral',
          labelPt: 'Neutro',
          phrase: 'Excusez-moi, s’il vous plaît.',
          translationPt: 'Com licença / Desculpe-me, por favor.',
          whenToUsePt: 'Lojas, metrô, desconhecidos (usando vous).',
        },
        {
          register: 'colloquial',
          labelPt: 'Coloquial / Regional',
          phrase: 'Pardon, désolé(e) ! / Scuse-moi !',
          translationPt: 'Foi mal / Desculpa!',
          whenToUsePt: 'Entre amigos ou no Quebec ("Scuse-moi").',
        },
      ],
      sociolinguisticNotePt:
        'Na França, iniciar uma interação em loja sem dizer "Bonjour" antes de perguntar algo é visto como descortesia. O "vous" é obrigatório com adultos desconhecidos.',
    },
  ],
  it: [
    {
      id: 'prag-it-1',
      languageCode: 'it',
      situationPt: 'Discordar com educação em uma conversa',
      regionTag: 'Itália',
      level: 'B1',
      variants: [
        {
          register: 'formal',
          labelPt: 'Formal',
          phrase: 'Mi permetto di dissentire su questo punto.',
          translationPt: 'Permito-me discordar neste ponto.',
          whenToUsePt: 'Reuniões formais, debates acadêmicos ou jurídicos.',
        },
        {
          register: 'neutral',
          labelPt: 'Neutro',
          phrase: 'Capisco il tuo punto di vista, però la vedo diversamente.',
          translationPt: 'Entendo seu ponto de vista, porém vejo diferente.',
          whenToUsePt: 'Conversas de trabalho e discussões cotidianas.',
        },
        {
          register: 'colloquial',
          labelPt: 'Coloquial / Regional',
          phrase: 'Ma dai, non direi proprio così!',
          translationPt: 'Que nada, eu não diria bem assim!',
          whenToUsePt: 'Entre amigos e família em tom descontraído.',
        },
      ],
      sociolinguisticNotePt:
        'O uso de "Lei" (3ª pessoa singular) marca respeito formal. Trocar para "tu" sem convite prévio com pessoas mais velhas pode soar invasivo.',
    },
  ],
  de: [
    {
      id: 'prag-de-1',
      languageCode: 'de',
      situationPt: 'Agradecer e encerrar um atendimento',
      regionTag: 'Alemanha / Áustria / Suíça',
      level: 'A2',
      variants: [
        {
          register: 'formal',
          labelPt: 'Formal',
          phrase: 'Herzlichen Dank für Ihre Unterstützung. Auf Wiedersehen.',
          translationPt: 'Muito obrigado pelo seu apoio. Até logo.',
          whenToUsePt: 'Clientes, órgãos públicos, reuniões com "Sie".',
        },
        {
          register: 'neutral',
          labelPt: 'Neutro',
          phrase: 'Vielen Dank! Schönen Tag noch.',
          translationPt: 'Muito obrigado! Tenha um bom resto de dia.',
          whenToUsePt: 'Padarias, cafés, colegas.',
        },
        {
          register: 'colloquial',
          labelPt: 'Coloquial / Regional',
          phrase: 'Danke dir! Tschüssi / Servus!',
          translationPt: 'Valeu! Tchauzinho! ("Servus" no sul/Áustria)',
          whenToUsePt: 'Amigos e colegas próximos ("du").',
        },
      ],
      sociolinguisticNotePt:
        'A distinção "Sie" (formal) vs "du" (informal) é central na cultura germanófona. Em empresas tradicionais, espera-se o "das Du anbieten" (convite explícito para usar du).',
    },
  ],
  ru: [
    {
      id: 'prag-ru-1',
      languageCode: 'ru',
      situationPt: 'Pedir algo em restaurante ou balcão',
      regionTag: 'Rússia / Leste Europeu',
      level: 'A2',
      variants: [
        {
          register: 'formal',
          labelPt: 'Formal',
          phrase: 'Будьте добры, принесите, пожалуйста, меню.',
          romanization: 'Budte dobry, prinesite, pozhaluysta, menyu.',
          translationPt: 'Por gentileza, traga o cardápio, por favor.',
          whenToUsePt: 'Restaurantes finos ou atendimento formal.',
        },
        {
          register: 'neutral',
          labelPt: 'Neutro',
          phrase: 'Можно меню, пожалуйста?',
          romanization: 'Mozhno menyu, pozhaluysta?',
          translationPt: 'Pode trazer o cardápio, por favor?',
          whenToUsePt: 'Cafés e restaurantes do dia a dia.',
        },
        {
          register: 'colloquial',
          labelPt: 'Coloquial / Regional',
          phrase: 'Дай глянуть меню, ладно?',
          romanization: 'Day glyanut menyu, ladno?',
          translationPt: 'Deixa eu dar uma olhada no cardápio, beleza?',
          whenToUsePt: 'Apenas entre amigos muito próximos.',
        },
      ],
      sociolinguisticNotePt:
        'Em russo, sorrir para desconhecidos sem motivo não é padrão cultural, mas a polidez verbal ("пожалуйста", "будьте добры", tratamento por "Вы") é muito valorizada.',
    },
  ],
  ja: [
    {
      id: 'prag-ja-1',
      languageCode: 'ja',
      situationPt: 'Pedir desculpas por um atraso ou incômodo',
      regionTag: 'Japão',
      level: 'B1',
      variants: [
        {
          register: 'formal',
          labelPt: 'Formal (Keigo)',
          phrase: '大変申し訳ございません。',
          romanization: 'Taihen mōshiwake gozaimasen.',
          translationPt: 'Peço muitíssimas desculpas.',
          whenToUsePt: 'Clientes, superiores, erros profissionais.',
        },
        {
          register: 'neutral',
          labelPt: 'Neutro (Teineigo)',
          phrase: 'すみません、遅れました。',
          romanization: 'Sumimasen, okuremashita.',
          translationPt: 'Desculpe, eu me atrasei.',
          whenToUsePt: 'Colegas, professores e situações cotidianas.',
        },
        {
          register: 'colloquial',
          labelPt: 'Coloquial',
          phrase: 'ごめん、遅れた！',
          romanization: 'Gomen, okureta!',
          translationPt: 'Foi mal, atrasei!',
          whenToUsePt: 'Amigos íntimos e família.',
        },
      ],
      sociolinguisticNotePt:
        'O japonês estrutura a sociedade em "uchi" (grupo interno) e "soto" (externo). Usar linguagem casual com alguém de fora ("soto") quebra a etiqueta social.',
    },
  ],
  zh: [
    {
      id: 'prag-zh-1',
      languageCode: 'zh',
      situationPt: 'Convidar alguém para conversar ou tomar um chá',
      regionTag: 'China Continental / Taiwan',
      level: 'A2',
      variants: [
        {
          register: 'formal',
          labelPt: 'Formal',
          phrase: '请问您方便一起喝杯茶吗？',
          romanization: 'Qǐngwèn nín fāngbiàn yìqǐ hē bēi chá ma?',
          translationPt: 'Com licença, seria conveniente tomarmos um chá juntos?',
          whenToUsePt: 'Parceiros de negócios, professores, mais velhos.',
        },
        {
          register: 'neutral',
          labelPt: 'Neutro',
          phrase: '我们一起去喝杯茶吧？',
          romanization: 'Wǒmen yìqǐ qù hē bēi chá ba?',
          translationPt: 'Vamos tomar uma xícara de chá juntos?',
          whenToUsePt: 'Colegas e conhecidos.',
        },
        {
          register: 'colloquial',
          labelPt: 'Coloquial / Regional',
          phrase: '走，喝茶去！',
          romanization: 'Zǒu, hē chá qù!',
          translationPt: 'Bora tomar um chá!',
          whenToUsePt: 'Amigos próximos.',
        },
      ],
      sociolinguisticNotePt:
        'Na cultura chinesa, recusar diretamente com "não" pode causar constrangimento ("mianzi" / perder a face). Costuma-se suavizar com "talvez depois" ou "agora está difícil".',
    },
  ],
  ar: [
    {
      id: 'prag-ar-1',
      languageCode: 'ar',
      situationPt: 'Receber alguém com hospitalidade',
      regionTag: 'Árabe Padrão vs Levantino/Egípcio',
      level: 'A2',
      variants: [
        {
          register: 'formal',
          labelPt: 'Formal (Fusha)',
          phrase: 'أهلاً وسهلاً بكم، تفضلوا بالجلوس.',
          romanization: 'Ahlan wa sahlan bikum, tafaddalu bil-julus.',
          translationPt: 'Sejam muito bem-vindos, por favor sentem-se.',
          whenToUsePt: 'Eventos oficiais, recepções formais.',
        },
        {
          register: 'neutral',
          labelPt: 'Neutro',
          phrase: 'أهلاً وسهلاً، تفضل!',
          romanization: 'Ahlan wa sahlan, tafaddal!',
          translationPt: 'Bem-vindo, fique à vontade!',
          whenToUsePt: 'Uso amplo em todo o mundo árabe.',
        },
        {
          register: 'colloquial',
          labelPt: 'Coloquial / Regional',
          phrase: 'يا هلا والله! نورتونا!',
          romanization: 'Ya hala wallah! Nawwartuna!',
          translationPt: 'Que alegria! Vocês iluminaram nossa casa!',
          whenToUsePt: 'Família e amigos (Levante / Golfo / Egito).',
        },
      ],
      sociolinguisticNotePt:
        'A hospitalidade ("karam") é um valor central: é comum o anfitrião insistir educadamente para que o convidado aceite café, chá ou comida.',
    },
  ],
  nl: [
    {
      id: 'prag-nl-1',
      languageCode: 'nl',
      situationPt: 'Dar opinião direta em uma reunião',
      regionTag: 'Países Baixos vs Flandres (Bélgica)',
      level: 'B1',
      variants: [
        {
          register: 'formal',
          labelPt: 'Formal',
          phrase: 'Ik zou graag een ander perspectief willen inbrengen.',
          translationPt: 'Eu gostaria de trazer uma outra perspectiva.',
          whenToUsePt: 'Conselhos, clientes novos ou Flandres (Bélgica).',
        },
        {
          register: 'neutral',
          labelPt: 'Neutro',
          phrase: 'Ik denk dat we dit anders kunnen aanpakken.',
          translationPt: 'Acho que podemos abordar isso de outro jeito.',
          whenToUsePt: 'Reuniões de equipe nos Países Baixos.',
        },
        {
          register: 'colloquial',
          labelPt: 'Coloquial / Regional',
          phrase: 'Eerlijk gezegd werkt dat zo niet.',
          translationPt: 'Sinceramente, assim não funciona.',
          whenToUsePt: 'Entre colegas próximos na Holanda.',
        },
      ],
      sociolinguisticNotePt:
        'Os holandeses valorizam a franqueza direta ("directheid"), enquanto na Bélgica flamenga a comunicação tende a ser mais indireta e diplomática.',
    },
  ],
  af: [
    {
      id: 'prag-af-1',
      languageCode: 'af',
      situationPt: 'Cumprimentar e demonstrar respeito',
      regionTag: 'África do Sul',
      level: 'A2',
      variants: [
        {
          register: 'formal',
          labelPt: 'Formal',
          phrase: 'Goeiedag, Meneer/Mevrou. Hoe gaan dit met u?',
          translationPt: 'Bom dia, Senhor/Senhora. Como vai o(a) senhor(a)?',
          whenToUsePt: 'Pessoas mais velhas, professores, contexto formal.',
        },
        {
          register: 'neutral',
          labelPt: 'Neutro',
          phrase: 'Hallo! Hoe gaan dit met jou?',
          translationPt: 'Olá! Como vai você?',
          whenToUsePt: 'Colegas e conhecidos da mesma faixa etária.',
        },
        {
          register: 'colloquial',
          labelPt: 'Coloquial / Regional',
          phrase: 'Hoezit! Lekker dag, né?',
          translationPt: 'E aí! Dia bom, né?',
          whenToUsePt: 'Amigos e conversas informais.',
        },
      ],
      sociolinguisticNotePt:
        'Na cultura africâner, dirigir-se a pessoas bem mais velhas como "Oom" (tio) ou "Tannie" (tia) é sinal de respeito afetuoso, mesmo sem parentesco.',
    },
  ],
  sv: [
    {
      id: 'prag-sv-1',
      languageCode: 'sv',
      situationPt: 'Convidar para uma pausa ou reunião informal',
      regionTag: 'Suécia',
      level: 'A2',
      variants: [
        {
          register: 'formal',
          labelPt: 'Formal',
          phrase: 'Skulle vi kunna boka ett kort möte i eftermiddag?',
          translationPt: 'Poderíamos agendar uma breve reunião hoje à tarde?',
          whenToUsePt: 'E-mails formais e contatos externos.',
        },
        {
          register: 'neutral',
          labelPt: 'Neutro',
          phrase: 'Ska vi ta en fika och prata om det?',
          translationPt: 'Vamos fazer uma pausa para café e conversar sobre isso?',
          whenToUsePt: 'Ambiente de trabalho sueco.',
        },
        {
          register: 'colloquial',
          labelPt: 'Coloquial / Regional',
          phrase: 'Hänger du med på en kaffe?',
          translationPt: 'Bora tomar um café?',
          whenToUsePt: 'Amigos e colegas próximos.',
        },
      ],
      sociolinguisticNotePt:
        'A Suécia é altamente igualitária ("du-reformen"): quase todos se tratam por "du" (você), inclusive chefes e professores, evitando hierarquias rígidas.',
    },
  ],
  tr: [
    {
      id: 'prag-tr-1',
      languageCode: 'tr',
      situationPt: 'Parabenizar ou desejar bom trabalho',
      regionTag: 'Turquia',
      level: 'A2',
      variants: [
        {
          register: 'formal',
          labelPt: 'Formal',
          phrase: 'Çalışmalarınızda başarılar dilerim, iyi günler.',
          translationPt: 'Desejo sucesso em seus trabalhos, tenha um bom dia.',
          whenToUsePt: 'E-mails oficiais, superiores e clientes.',
        },
        {
          register: 'neutral',
          labelPt: 'Neutro',
          phrase: 'Kolay gelsin!',
          translationPt: 'Que o trabalho seja leve/fácil!',
          whenToUsePt: 'Para qualquer pessoa trabalhando (padaria, escritório, porteiro).',
        },
        {
          register: 'colloquial',
          labelPt: 'Coloquial / Regional',
          phrase: 'Eline sağlık, süper olmuş!',
          translationPt: 'Saúde às suas mãos, ficou ótimo!',
          whenToUsePt: 'Elogiar comida ou algo feito por amigos/família.',
        },
      ],
      sociolinguisticNotePt:
        '"Kolay gelsin" (que venha fácil) é uma das expressões mais queridas da Turquia para reconhecer o esforço de quem está trabalhando.',
    },
  ],
  he: [
    {
      id: 'prag-he-1',
      languageCode: 'he',
      situationPt: 'Pedir informação rápida na rua',
      regionTag: 'Israel',
      level: 'A2',
      variants: [
        {
          register: 'formal',
          labelPt: 'Formal',
          phrase: 'סליחה, האם תוכל לעזור לי בבקשה?',
          romanization: 'Slicha, ha-im tuchal laazor li bevakasha?',
          translationPt: 'Com licença, o senhor poderia me ajudar, por favor?',
          whenToUsePt: 'Atendimento institucional ou pessoas mais velhas.',
        },
        {
          register: 'neutral',
          labelPt: 'Neutro',
          phrase: 'סליחה, אפשר לשאול משהו?',
          romanization: 'Slicha, efshar lishol mashehu?',
          translationPt: 'Com licença, posso perguntar uma coisa?',
          whenToUsePt: 'Uso diário na rua, lojas e ônibus.',
        },
        {
          register: 'colloquial',
          labelPt: 'Coloquial / Regional',
          phrase: 'אחי, איפה התחנה?',
          romanization: 'Achi, eifo ha-tachana?',
          translationPt: 'Irmão/cara, onde fica a estação?',
          whenToUsePt: 'Informal entre jovens ("achi" = meu irmão).',
        },
      ],
      sociolinguisticNotePt:
        'A cultura israelense valoriza comunicação direta ("dugri"), sem rodeios excessivos, mas iniciar com "סליחה" (slicha) mantém a cordialidade.',
    },
  ],
  nb: [
    {
      id: 'prag-nb-1',
      languageCode: 'nb',
      situationPt: 'Agradecer após uma refeição ou encontro',
      regionTag: 'Noruega',
      level: 'A2',
      variants: [
        {
          register: 'formal',
          labelPt: 'Formal',
          phrase: 'Tusen takk for en svært hyggelig kveld.',
          translationPt: 'Muito obrigado por uma noite extremamente agradável.',
          whenToUsePt: 'Anfitriões formais, jantares corporativos.',
        },
        {
          register: 'neutral',
          labelPt: 'Neutro',
          phrase: 'Takk for maten! Det var kjempegodt.',
          translationPt: 'Obrigado pela comida! Estava delicioso.',
          whenToUsePt: 'Jantares em casa de conhecidos e família.',
        },
        {
          register: 'colloquial',
          labelPt: 'Coloquial / Regional',
          phrase: 'Takk for sist! Vi snakkes!',
          translationPt: 'Obrigado pela última vez! A gente se fala!',
          whenToUsePt: 'Ao reencontrar amigos ("Takk for sist" é clássico na Noruega).',
        },
      ],
      sociolinguisticNotePt:
        '"Takk for sist" (obrigado pela última vez que nos vimos) é uma regra social importante na Noruega ao reencontrar alguém após um encontro ou festa.',
    },
  ],
  da: [
    {
      id: 'prag-da-1',
      languageCode: 'da',
      situationPt: 'Agradecer e manter tom leve e acolhedor',
      regionTag: 'Dinamarca',
      level: 'A2',
      variants: [
        {
          register: 'formal',
          labelPt: 'Formal',
          phrase: 'Mange tak for Deres tid og venlighed.',
          translationPt: 'Muito obrigado pelo seu tempo e gentileza.',
          whenToUsePt: 'Correspondência cerimoniosa ou institucional.',
        },
        {
          register: 'neutral',
          labelPt: 'Neutro',
          phrase: 'Tusind tak for hjælpen!',
          translationPt: 'Mil obrigados pela ajuda!',
          whenToUsePt: 'Colegas, lojas e vizinhos.',
        },
        {
          register: 'colloquial',
          labelPt: 'Coloquial / Regional',
          phrase: 'Tak skal du ha’! Det var mega hyggeligt.',
          translationPt: 'Valeu mesmo! Foi super aconchegante/legal.',
          whenToUsePt: 'Amigos e encontros descontraídos.',
        },
      ],
      sociolinguisticNotePt:
        'Na Dinamarca, o pronome formal "De" caiu quase em desuso fora de contextos reais/jurídicos; o "du" é padrão até em ambientes profissionais.',
    },
  ],
  pt: [
    {
      id: 'prag-pt-1',
      languageCode: 'pt',
      situationPt: 'Pedir um café ou atendimento no balcão',
      regionTag: 'Brasil vs Portugal',
      level: 'A2',
      variants: [
        {
          register: 'formal',
          labelPt: 'Formal',
          phrase: 'Bom dia, gostaria de um café expresso, por gentileza.',
          translationPt: 'Solicitação cortês e padrão.',
          whenToUsePt: 'Reuniões, hotéis, atendimento formal.',
        },
        {
          register: 'neutral',
          labelPt: 'Neutro',
          phrase: 'Oi, pode me ver um café, por favor?',
          translationPt: 'Pedido educado comum no Brasil.',
          whenToUsePt: 'Padarias e cafés no dia a dia (BR).',
        },
        {
          register: 'colloquial',
          labelPt: 'Coloquial / Regional',
          phrase: 'Queria uma bica, se faz favor. (PT) / Me vê um cafezinho! (BR)',
          translationPt: 'Variantes regionais de Lisboa e do Brasil.',
          whenToUsePt: '"Bica" em Lisboa, "cimbalino" no Porto, "cafezinho" no Brasil.',
        },
      ],
      sociolinguisticNotePt:
        'Em Portugal usa-se muito o imperfeito de cortesia ("Queria uma bica") e o tratamento por "você" pode soar ríspido dependendo do tom, preferindo-se "o senhor / a senhora" ou o nome próprio.',
    },
  ],
};

export function getPragmaticContrastsByLanguage(
  languageCode: LanguageCode,
): PragmaticContrastItem[] {
  return PRAGMATIC_BANK[languageCode] ?? PRAGMATIC_BANK.en;
}
