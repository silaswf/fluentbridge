/**
 * @file src/data/interactiveVideosExtra.ts
 * @description Ciclo 7 (M5) — Expansão dos vídeos interativos de 3 para 5 clipes por idioma (+34 clipes nos 17 idiomas, total 85), com conceptKey e diálogos autênticos.
 * @exports INTERACTIVE_VIDEO_CLIPS_EXTRA
 */
import type { CEFRLevel, LanguageCode } from '../types/learning';
import type { InteractiveVideoClip } from './interactiveVideos';

interface ExtraVideoSeed {
  lang: LanguageCode;
  idx: 4 | 5;
  level: CEFRLevel;
  categoryPt: string;
  conceptKey: string;
  titleTarget: string;
  titlePt: string;
  sceneSettingPt: string;
  gradientClass: string;
  d1: string;
  s1: string;
  d2: string;
  s2: string;
  lines: Array<[1 | 2, string, string]>;
  tokenWord: [string, string, string, string, string];
}

function buildExtraClip(seed: ExtraVideoSeed): InteractiveVideoClip {
  const id = `vid-${seed.lang}-${seed.idx}`;
  return {
    id,
    languageCode: seed.lang,
    level: seed.level,
    categoryPt: seed.categoryPt,
    conceptKey: seed.conceptKey,
    titleTarget: seed.titleTarget,
    titlePt: seed.titlePt,
    durationLabel: '1:05',
    gradientClass: seed.gradientClass,
    sceneSettingPt: seed.sceneSettingPt,
    lines: seed.lines.map(([who, textTarget, textPt], i) => ({
      id: `${id}-l${i + 1}`,
      speaker: who === 1 ? seed.s1 : seed.s2,
      voice: who === 1 ? 'female' : 'male',
      dialectCode: who === 1 ? seed.d1 : seed.d2,
      textTarget,
      textPt,
      tokens:
        i === 0
          ? [
              {
                surface: seed.tokenWord[0],
                lemma: seed.tokenWord[0].toLowerCase(),
                translationPt: seed.tokenWord[1],
                ipa: seed.tokenWord[2],
                partOfSpeech: seed.tokenWord[3],
                notePt: seed.tokenWord[4],
              },
            ]
          : [],
    })),
  };
}

const SEEDS: ExtraVideoSeed[] = [
  // EN
  {
    lang: 'en', idx: 4, level: 'A2', categoryPt: 'Viagem & Aeroporto', conceptKey: 'travel',
    titleTarget: 'Rebooking a Missed Connection', titlePt: 'Remarcando uma Conexão Perdida',
    sceneSettingPt: 'Chicago O’Hare · Balcão de atendimento da companhia aérea',
    gradientClass: 'from-sky-900 via-blue-950 to-slate-950',
    d1: 'en-US', s1: 'Agent Clara', d2: 'en-GB', s2: 'Oliver',
    lines: [
      [1, 'Good afternoon! Did your inbound flight arrive behind schedule?', 'Boa tarde! Seu voo de chegada aterrissou atrasado?'],
      [2, 'Yes, we landed forty minutes late and missed the connection to Boston.', 'Sim, pousamos quarenta minutos atrasados e perdemos a conexão para Boston.'],
      [1, 'I can place you on the next nonstop flight departing at seven thirty.', 'Posso colocá-lo no próximo voo direto saindo às sete e meia.'],
      [2, 'That works well. Does my checked luggage transfer automatically?', 'Funciona muito bem. Minha bagagem despachada é transferida automaticamente?'],
    ],
    tokenWord: ['inbound', 'de chegada / entrante', '/ˈɪn.baʊnd/', 'Adjetivo', 'Usado em aviação para o voo que chega ao aeroporto.'],
  },
  {
    lang: 'en', idx: 5, level: 'C1', categoryPt: 'Negócios & Estratégia', conceptKey: 'negotiation',
    titleTarget: 'Quarterly Risk & Roadmap Review', titlePt: 'Revisão Trimestral de Riscos e Roadmap',
    sceneSettingPt: 'Londres · Sala de diretoria com equipe híbrida',
    gradientClass: 'from-indigo-950 via-slate-900 to-zinc-950',
    d1: 'en-GB', s1: 'Director Hannah', d2: 'en-US', s2: 'Marcus',
    lines: [
      [1, 'Given the tighter compliance deadline, should we phase out the legacy endpoint sooner?', 'Dado o prazo mais curto de conformidade, deveríamos desativar o endpoint legado antes?'],
      [2, 'Arguably, yes—provided we notify enterprise tenants at least sixty days in advance.', 'Certamente sim — desde que notifiquemos os clientes corporativos com ao menos sessenta dias de antecedência.'],
      [1, 'Agreed. Let us pair the deprecation notice with an automated migration guide.', 'De acordo. Vamos acompanhar o aviso de descontinuação com um guia automatizado de migração.'],
      [2, 'That strikes a sensible balance between operational velocity and client trust.', 'Isso alcança um equilíbrio sensato entre velocidade operacional e confiança do cliente.'],
    ],
    tokenWord: ['compliance', 'conformidade regulatória', '/kəmˈplaɪ.əns/', 'Substantivo', 'Essencial em governança corporativa e tecnologia.'],
  },
  // ES
  {
    lang: 'es', idx: 4, level: 'A2', categoryPt: 'Transporte & Cidade', conceptKey: 'travel',
    titleTarget: 'En la estación de tren de Atocha', titlePt: 'Na Estação de Trem de Atocha',
    sceneSettingPt: 'Madri · Bilheteria do trem de alta velocidade AVE',
    gradientClass: 'from-amber-950 via-orange-950 to-slate-950',
    d1: 'es-ES', s1: 'Lucía', d2: 'es-MX', s2: 'Diego',
    lines: [
      [1, 'Buenas tardes, ¿qué billete necesita para su viaje a Sevilla?', 'Boa tarde, qual bilhete você precisa para sua viagem a Sevilha?'],
      [2, 'Quisiera uno de ida y vuelta para mañana por la mañana, si hay asiento junto a la ventanilla.', 'Gostaria de um de ida e volta para amanhã de manhã, se houver assento na janela.'],
      [1, 'Sí, el tren de las nueve tiene disponibilidad en la vía cuatro.', 'Sim, o trem das nove tem disponibilidade na plataforma quatro.'],
      [2, 'Perfecto, gracias. ¿Con cuánto tiempo conviene pasar el control?', 'Perfeito, obrigado. Com quanto tempo convém passar pelo controle?'],
    ],
    tokenWord: ['billete', 'bilhete / passagem', '/biˈʎe.te/', 'Substantivo', 'Na Espanha diz-se "billete"; na América Latina também "boleto".'],
  },
  {
    lang: 'es', idx: 5, level: 'B2', categoryPt: 'Sustentabilidade', conceptKey: 'argumentation',
    titleTarget: 'Ciudades verdes y movilidad urbana', titlePt: 'Cidades Verdes e Mobilidade Urbana',
    sceneSettingPt: 'Barcelona · Mesa-redonda de urbanismo',
    gradientClass: 'from-emerald-950 via-teal-950 to-slate-950',
    d1: 'es-ES', s1: 'Elena', d2: 'es-AR', s2: 'Tomás',
    lines: [
      [1, 'Ampliar las supermanzanas redujo el ruido, aunque algunos comerciantes temen perder clientes.', 'Ampliar as superquadras reduziu o ruído, embora alguns comerciantes temam perder clientes.'],
      [2, 'Si bien la transición genera dudas, las cifras muestran más peatones y ventas estables.', 'Embora a transição gere dúvidas, os números mostram mais pedestres e vendas estáveis.'],
      [1, 'La clave radica en mejorar el transporte público antes de restringir el tráfico privado.', 'A chave está em melhorar o transporte público antes de restringir o tráfego privado.'],
      [2, 'Exacto, así la medida cuenta con respaldo ciudadano duradero.', 'Exato, assim a medida conta com apoio cidadão duradouro.'],
    ],
    tokenWord: ['supermanzanas', 'superquadras urbanas', '/su.peɾ.manˈθa.nas/', 'Substantivo', 'Modelo urbanístico de Barcelona para priorizar pedestres.'],
  },
  // FR
  {
    lang: 'fr', idx: 4, level: 'A2', categoryPt: 'Saúde & Farmácia', conceptKey: 'health',
    titleTarget: 'À la pharmacie du quartier', titlePt: 'Na Farmácia do Bairro',
    sceneSettingPt: 'Lyon · Balcão da farmácia local',
    gradientClass: 'from-teal-950 via-cyan-950 to-slate-950',
    d1: 'fr-FR', s1: 'Claire', d2: 'fr-CA', s2: 'Marc',
    lines: [
      [1, 'Bonjour monsieur, que puis-je faire pour vous aujourd’hui ?', 'Bom dia senhor, o que posso fazer por você hoje?'],
      [2, 'J’ai un rhume et un peu de fièvre depuis deux jours. Qu’est-ce que vous me conseillez ?', 'Estou resfriado e com um pouco de febre há dois dias. O que você me recomenda?'],
      [1, 'Prenez ce sirop deux fois par jour après les repas et buvez beaucoup d’eau.', 'Tome este xarope duas vezes ao dia após as refeições e beba bastante água.'],
      [2, 'Merci beaucoup. Faut-il une ordonnance pour ce traitement ?', 'Muito obrigado. É necessária receita para este tratamento?'],
    ],
    tokenWord: ['ordonnance', 'receita médica', '/ɔʁ.dɔ.nɑ̃s/', 'Substantivo', 'Termo essencial em consultas e farmácias na França.'],
  },
  {
    lang: 'fr', idx: 5, level: 'B2', categoryPt: 'Cultura & Trabalho', conceptKey: 'argumentation',
    titleTarget: 'Télétravail et cohésion d’équipe', titlePt: 'Teletrabalho e Coesão de Equipe',
    sceneSettingPt: 'Paris · Estúdio de rádio corporativo',
    gradientClass: 'from-violet-950 via-slate-900 to-indigo-950',
    d1: 'fr-FR', s1: 'Sophie', d2: 'fr-CA', s2: 'Julien',
    lines: [
      [1, 'Le travail hybride séduit les talents, mais certains managers craignent une perte de lien.', 'O trabalho híbrido atrai talentos, mas alguns gestores temem perda de vínculo.'],
      [2, 'À condition d’instaurer des rituels clairs, la confiance progresse réellement.', 'Desde que se estabeleçam rituais claros, a confiança realmente aumenta.'],
      [1, 'Reste à savoir comment intégrer efficacement les nouvelles recrues à distance.', 'Resta saber como integrar eficazmente os novos contratados à distância.'],
      [2, 'Un parrainage structuré et deux jours communs au bureau font toute la différence.', 'Uma mentoria estruturada e dois dias comuns no escritório fazem toda a diferença.'],
    ],
    tokenWord: ['cohésion', 'coesão / união', '/kɔ.e.zjɔ̃/', 'Substantivo', 'Frequente em contextos corporativos e sociológicos.'],
  },
  // IT
  {
    lang: 'it', idx: 4, level: 'A2', categoryPt: 'Viagem & Hotel', conceptKey: 'travel',
    titleTarget: 'Check-in in un boutique hotel', titlePt: 'Check-in em um Hotel Boutique',
    sceneSettingPt: 'Florença · Recepção próxima à Ponte Vecchio',
    gradientClass: 'from-rose-950 via-amber-950 to-slate-950',
    d1: 'it-IT', s1: 'Giulia', d2: 'it-IT', s2: 'Lorenzo',
    lines: [
      [1, 'Buonasera e benvenuto! Ha una prenotazione a Suo nome?', 'Boa noite e bem-vindo! O senhor tem uma reserva em seu nome?'],
      [2, 'Sì, una camera doppia per tre notti con colazione inclusa.', 'Sim, um quarto duplo por três noites com café da manhã incluído.'],
      [1, 'Perfetto, ecco la chiave. La colazione viene servita dalle sette alle dieci.', 'Perfeito, aqui está a chave. O café da manhã é servido das sete às dez.'],
      [2, 'Ottimo, potrebbe indicarmi una trattoria tranquilla qui vicino?', 'Ótimo, poderia me indicar uma trattoria tranquila aqui perto?'],
    ],
    tokenWord: ['prenotazione', 'reserva', '/pre.no.tatˈtsjo.ne/', 'Substantivo', 'Use "fare una prenotazione" para reservar hotéis ou mesas.'],
  },
  {
    lang: 'it', idx: 5, level: 'B2', categoryPt: 'Design & Inovação', conceptKey: 'argumentation',
    titleTarget: 'Artigianato digitale e sostenibilità', titlePt: 'Artesanato Digital e Sustentabilidade',
    sceneSettingPt: 'Milão · Semana do Design',
    gradientClass: 'from-stone-900 via-amber-950 to-slate-950',
    d1: 'it-IT', s1: 'Chiara', d2: 'it-IT', s2: 'Matteo',
    lines: [
      [1, 'Come si concilia la tradizione artigiana con la stampa tridimensionale?', 'Como se concilia a tradição artesanal com a impressão tridimensional?'],
      [2, 'Purché il materiale sia riciclabile, la tecnologia riduce gli scarti senza perdere identità.', 'Desde que o material seja reciclável, a tecnologia reduz resíduos sem perder identidade.'],
      [1, 'I clienti europei apprezzano sempre più la tracciabilità dell’intera filiera.', 'Os clientes europeus valorizam cada vez mais a rastreabilidade de toda a cadeia.'],
      [2, 'È proprio questa trasparenza a distinguere il prodotto di qualità.', 'É exatamente essa transparência que distingue o produto de qualidade.'],
    ],
    tokenWord: ['filiera', 'cadeia produtiva', '/fiˈljɛ.ra/', 'Substantivo', 'Palavra-chave em economia e sustentabilidade na Itália.'],
  },
  // DE
  {
    lang: 'de', idx: 4, level: 'A2', categoryPt: 'Transporte & Cidade', conceptKey: 'travel',
    titleTarget: 'Verspätung am Hauptbahnhof', titlePt: 'Atraso na Estação Central',
    sceneSettingPt: 'Munique · Painel de partidas da Deutsche Bahn',
    gradientClass: 'from-slate-900 via-blue-950 to-zinc-950',
    d1: 'de-DE', s1: 'Anna', d2: 'de-AT', s2: 'Lukas',
    lines: [
      [1, 'Entschuldigung, fährt der Zug nach Wien heute von Gleis acht ab?', 'Com licença, o trem para Viena sai hoje da plataforma oito?'],
      [2, 'Nein, es gab eine Gleisänderung. Der ICE fährt jetzt von Gleis elf ab.', 'Não, houve mudança de plataforma. O ICE agora sai da plataforma onze.'],
      [1, 'Vielen Dank! Schaffe ich den Anschluss in Salzburg noch?', 'Muito obrigado! Ainda consigo pegar a conexão em Salzburgo?'],
      [2, 'Ja, der Anschlusszug wartet zehn Minuten auf Reisende.', 'Sim, o trem de conexão espera dez minutos pelos passageiros.'],
    ],
    tokenWord: ['Gleisänderung', 'mudança de plataforma', '/ˈɡlaɪ̯sˌʔɛndəʁʊŋ/', 'Substantivo', 'Composto de Gleis (trilho/plataforma) + Änderung (mudança).'],
  },
  {
    lang: 'de', idx: 5, level: 'C1', categoryPt: 'Tecnologia & Ética', conceptKey: 'negotiation',
    titleTarget: 'Datenschutz bei KI-Systemen', titlePt: 'Proteção de Dados em Sistemas de IA',
    sceneSettingPt: 'Berlim · Simpósio de governança digital',
    gradientClass: 'from-cyan-950 via-slate-900 to-zinc-950',
    d1: 'de-DE', s1: 'Dr. Weber', d2: 'de-CH', s2: 'Jonas',
    lines: [
      [1, 'Wenngleich Automatisierung Effizienz schafft, darf sie die Nachvollziehbarkeit nicht aushöhlen.', 'Embora a automação crie eficiência, ela não pode enfraquecer a rastreabilidade.'],
      [2, 'Genau deshalb plädieren wir für regelmäßige Audits und klare Löschfristen.', 'Exatamente por isso defendemos auditorias regulares e prazos claros de exclusão.'],
      [1, 'So bleibt Innovation im Einklang mit den europäischen Grundrechten.', 'Assim a inovação permanece em sintonia com os direitos fundamentais europeus.'],
      [2, 'Ein tragfähiges Modell stärkt letztlich auch das Vertrauen der Unternehmen.', 'Um modelo sustentável fortalece, em última instância, também a confiança das empresas.'],
    ],
    tokenWord: ['Nachvollziehbarkeit', 'rastreabilidade / auditabilidade', '/ˈnaːxfɔlt͡siːbaːʁkaɪ̯t/', 'Substantivo', 'Conceito central em conformidade técnica em alemão.'],
  },
  // RU
  {
    lang: 'ru', idx: 4, level: 'A2', categoryPt: 'Cidade & Transporte', conceptKey: 'travel',
    titleTarget: 'На вокзале: билет и платформа', titlePt: 'Na Estação: Bilhete e Plataforma',
    sceneSettingPt: 'São Petersburgo · Balcão da estação Moskovsky',
    gradientClass: 'from-blue-950 via-indigo-950 to-slate-950',
    d1: 'ru-RU', s1: 'Елена', d2: 'ru-RU', s2: 'Андрей',
    lines: [
      [1, 'Здравствуйте! Подскажите, с какого пути отправляется поезд в Москву?', 'Olá! Pode dizer de qual plataforma sai o trem para Moscou?'],
      [2, 'Добрый день! Скоростной поезд отправляется с третьего пути в девять пятнадцать.', 'Bom dia! O trem rápido sai da terceira plataforma às nove e quinze.'],
      [1, 'Спасибо. Мне нужно распечатать электронный билет?', 'Obrigada. Preciso imprimir o bilhete eletrônico?'],
      [2, 'Нет, достаточно показать паспорт и код на экране телефона.', 'Não, basta mostrar o passaporte e o código na tela do celular.'],
    ],
    tokenWord: ['отправляется', 'parte / sai', '/ɐtprɐˈvlʲæɪtsə/', 'Verbo', 'Verbo muito frequente em anúncios de trens e voos.'],
  },
  {
    lang: 'ru', idx: 5, level: 'B2', categoryPt: 'Trabalho & Projetos', conceptKey: 'argumentation',
    titleTarget: 'Обсуждение сроков проекта', titlePt: 'Discussão de Prazos do Projeto',
    sceneSettingPt: 'Kazan · Reunião híbrida de produto',
    gradientClass: 'from-slate-900 via-violet-950 to-indigo-950',
    d1: 'ru-RU', s1: 'Ольга', d2: 'ru-RU', s2: 'Дмитрий',
    lines: [
      [1, 'Если мы выпустим обновление в пятницу, успеем ли провести нагрузочное тестирование?', 'Se lançarmos a atualização na sexta, teremos tempo de fazer testes de carga?'],
      [2, 'Риск высокий. Лучше перенести релиз на вторник и закрыть критические замечания.', 'O risco é alto. Melhor adiar o lançamento para terça e fechar os pontos críticos.'],
      [1, 'Согласна, стабильность важнее скорости для корпоративных клиентов.', 'Concordo, estabilidade é mais importante que velocidade para clientes corporativos.'],
      [2, 'Тогда я сегодня отправлю обновлённый план команде.', 'Então hoje mesmo envio o plano atualizado para a equipe.'],
    ],
    tokenWord: ['нагрузочное', 'de carga (teste)', '/nɐˈɡruzətɕnəjə/', 'Adjetivo', 'Termo técnico usado em engenharia de software.'],
  },
  // JA
  {
    lang: 'ja', idx: 4, level: 'A2', categoryPt: 'Viagem & Shinkansen', conceptKey: 'travel',
    titleTarget: '京都駅で新幹線の切符を買う', titlePt: 'Comprando Bilhete do Shinkansen em Kyoto',
    sceneSettingPt: 'Quioto · Bilheteria JR',
    gradientClass: 'from-rose-950 via-slate-900 to-indigo-950',
    d1: 'ja-JP', s1: '佐藤さん', d2: 'ja-JP', s2: 'ケン',
    lines: [
      [1, 'いらっしゃいませ。どの新幹線をご利用ですか。', 'Bem-vindo. Qual Shinkansen você vai utilizar?'],
      [2, '東京行きの指定席を一枚お願いします。窓側がいいです。', 'Um assento reservado para Tóquio, por favor. Prefiro na janela.'],
      [1, '次ののぞみは十四番線から十時十分に出発します。', 'O próximo Nozomi parte da plataforma catorze às dez e dez.'],
      [2, 'ありがとうございます。とても分かりやすいです。', 'Muito obrigado. Está muito claro.'],
    ],
    tokenWord: ['指定席', 'assento reservado', '/ɕiteːseki/', 'Substantivo', 'Contrasta com 自由席 (jiyūseki, assento livre).'],
  },
  {
    lang: 'ja', idx: 5, level: 'B2', categoryPt: 'Negócios & Sociedade', conceptKey: 'negotiation',
    titleTarget: '会議での合意形成', titlePt: 'Construindo Consenso em Reunião',
    sceneSettingPt: 'Tóquio · Escritório em Shibuya',
    gradientClass: 'from-indigo-950 via-slate-900 to-zinc-950',
    d1: 'ja-JP', s1: '高橋課長', d2: 'ja-JP', s2: '中村',
    lines: [
      [1, '予算の制約を踏まえて、段階的な導入を検討すべきでしょうか。', 'Considerando a restrição orçamentária, deveríamos avaliar uma adoção em fases?'],
      [2, '賛成です。まずパイロット版で効果を測定してから拡大できます。', 'Concordo. Primeiro podemos medir o efeito com um piloto e depois expandir.'],
      [1, 'その方が関係部署の理解も得やすいですね。', 'Dessa forma também fica mais fácil obter o apoio dos outros departamentos.'],
      [2, '来週の定例までに具体的な日程案をまとめます。', 'Até a reunião semanal da próxima semana, vou organizar a proposta de cronograma.'],
    ],
    tokenWord: ['段階的', 'em fases / gradual', '/daŋkaiteki/', 'Adjetivo-na', 'Muito usado em planos corporativos no Japão.'],
  },
  // ZH
  {
    lang: 'zh', idx: 4, level: 'A2', categoryPt: 'Transporte & Cidade', conceptKey: 'travel',
    titleTarget: '在高铁站改签车票', titlePt: 'Alterando Bilhete na Estação de Trem-Bala',
    sceneSettingPt: 'Xangai · Estação Hongqiao',
    gradientClass: 'from-red-950 via-amber-950 to-slate-950',
    d1: 'zh-CN', s1: '王女士', d2: 'zh-CN', s2: '李明',
    lines: [
      [1, '你好，我想把去杭州的车票改签到下午三点。', 'Olá, gostaria de alterar minha passagem para Hangzhou para as três da tarde.'],
      [2, '好的，请出示您的护照或身份证。', 'Certo, por favor apresente seu passaporte ou documento de identidade.'],
      [1, '请问改签需要补差价吗？', 'Preciso pagar diferença de tarifa para alterar?'],
      [2, '同一等级不需要，已经为您办好了，请在六号检票口上车。', 'Na mesma categoria não precisa; já foi feito, embarque no portão seis.'],
    ],
    tokenWord: ['改签', 'remarcar bilhete', '/kài tɕʰjɛ́n/', 'Verbo', 'Essencial ao viajar de trem-bala (高铁) na China.'],
  },
  {
    lang: 'zh', idx: 5, level: 'B2', categoryPt: 'Sustentabilidade & Tecnologia', conceptKey: 'argumentation',
    titleTarget: '绿色能源与城市转型', titlePt: 'Energia Verde e Transição Urbana',
    sceneSettingPt: 'Shenzhen · Fórum de inovação urbana',
    gradientClass: 'from-emerald-950 via-cyan-950 to-slate-950',
    d1: 'zh-CN', s1: '陈博士', d2: 'zh-CN', s2: '林记者',
    lines: [
      [1, '电动公交全面普及后，市中心的空气质量有了明显改善。', 'Após a adoção ampla de ônibus elétricos, a qualidade do ar no centro melhorou claramente.'],
      [2, '不过充电设施的布局仍然是许多社区关注的重点。', 'Porém a distribuição dos pontos de recarga ainda é foco de atenção em muitos bairros.'],
      [1, '因此政府正与企业合作，加快夜间智能充电网络的建设。', 'Por isso o governo colabora com empresas para acelerar a rede inteligente de recarga noturna.'],
      [2, '这不仅降低了排放，也提升了市民的出行便利。', 'Isso não apenas reduz emissões, mas também aumenta a conveniência dos deslocamentos.'],
    ],
    tokenWord: ['普及', 'popularizar / difundir', '/pʰù tɕǐ/', 'Verbo', 'Frequente em notícias sobre tecnologia e políticas públicas.'],
  },
  // AR
  {
    lang: 'ar', idx: 4, level: 'A2', categoryPt: 'Hospitalidade & Hotel', conceptKey: 'travel',
    titleTarget: 'تسجيل الوصول في الفندق', titlePt: 'Check-in no Hotel',
    sceneSettingPt: 'Amã · Recepção do hotel',
    gradientClass: 'from-amber-950 via-stone-900 to-slate-950',
    d1: 'ar-SA', s1: 'نادية', d2: 'ar-EG', s2: 'طارق',
    lines: [
      [1, 'أهلاً بك! هل لديك حجز مسبق باسمك؟', 'Bem-vindo! Você tem uma reserva prévia em seu nome?'],
      [2, 'نعم، حجزت غرفة هادئة لثلاث ليالٍ مع وجبة الإفطار.', 'Sim, reservei um quarto silencioso por três noites com café da manhã.'],
      [1, 'تفضل بطاقة الغرفة. الإفطار من الساعة السابعة إلى العاشرة صباحاً.', 'Aqui está o cartão do quarto. O café da manhã é das sete às dez da manhã.'],
      [2, 'شكراً جزيلاً. أين تقع محطة الحافلات القريبة؟', 'Muito obrigado. Onde fica a parada de ônibus próxima?'],
    ],
    tokenWord: ['حجز', 'reserva', '/ħad͡ʒz/', 'Substantivo', 'Raiz ح-ج-ز usada em hotéis, restaurantes e voos.'],
  },
  {
    lang: 'ar', idx: 5, level: 'B2', categoryPt: 'Economia & Cultura', conceptKey: 'argumentation',
    titleTarget: 'العمل عن بعد ومستقبل المدن', titlePt: 'Trabalho Remoto e o Futuro das Cidades',
    sceneSettingPt: 'Dubai · Painel de carreira e inovação',
    gradientClass: 'from-indigo-950 via-amber-950 to-slate-950',
    d1: 'ar-SA', s1: 'سلمى', d2: 'ar-EG', s2: 'عمر',
    lines: [
      [1, 'يوفر العمل عن بعد مرونة كبيرة، لكنه يتطلب تواصلاً أكثر وضوحاً بين الفرق.', 'O trabalho remoto oferece grande flexibilidade, mas exige comunicação mais clara entre equipes.'],
      [2, 'بالفعل، لذا تعتمد كثير من الشركات نموذجاً هجيناً يجمع بين الحرية واللقاء المباشر.', 'De fato, por isso muitas empresas adotam modelo híbrido unindo liberdade e encontro presencial.'],
      [1, 'ويساعد ذلك أيضاً في تنشيط الاقتصاد المحلي خارج المراكز الكبرى.', 'Isso também ajuda a dinamizar a economia local fora dos grandes centros.'],
      [2, 'إن التوازن المدروس هو مفتاح النجاح على المدى الطويل.', 'O equilíbrio planejado é a chave do sucesso a longo prazo.'],
    ],
    tokenWord: ['هجيناً', 'híbrido', '/haˈd͡ʒiːnan/', 'Adjetivo', 'Usado hoje para trabalho híbrido (نموذج هجين).'],
  },
  // NL
  {
    lang: 'nl', idx: 4, level: 'A2', categoryPt: 'Cidade & Bicicleta', conceptKey: 'travel',
    titleTarget: 'Met de trein naar Utrecht', titlePt: 'De Trem para Utrecht',
    sceneSettingPt: 'Amsterdã · Estação Centraal',
    gradientClass: 'from-orange-950 via-blue-950 to-slate-950',
    d1: 'nl-NL', s1: 'Lotte', d2: 'nl-BE', s2: 'Bram',
    lines: [
      [1, 'Pardon, vertrekt de intercity naar Utrecht vanaf spoor vier?', 'Com licença, o intercity para Utrecht sai da plataforma quatro?'],
      [2, 'Ja, maar check even het bord want er is vandaag soms vertraging.', 'Sim, mas confira o painel porque hoje há atrasos ocasionais.'],
      [1, 'Dank je! Kan ik gewoon met mijn OV-chipkaart inchecken?', 'Obrigada! Posso simplesmente fazer check-in com meu cartão OV?'],
      [2, 'Zeker weten, vergeet alleen niet bij aankomst weer uit te checken.', 'Com certeza, só não esqueça de fazer check-out ao chegar.'],
    ],
    tokenWord: ['vertraging', 'atraso', '/vərˈtraːɣɪŋ/', 'Substantivo', 'Palavra onipresente nos avisos ferroviários da NS.'],
  },
  {
    lang: 'nl', idx: 5, level: 'B2', categoryPt: 'Trabalho & Reunião', conceptKey: 'negotiation',
    titleTarget: 'Direct maar constructief overleggen', titlePt: 'Reunião Direta e Construtiva',
    sceneSettingPt: 'Roterdã · Escritório de logística',
    gradientClass: 'from-slate-900 via-cyan-950 to-indigo-950',
    d1: 'nl-NL', s1: 'Sanne', d2: 'nl-NL', s2: 'Thijs',
    lines: [
      [1, 'Laten we eerlijk zijn: de huidige planning is te krap voor de veiligheidstests.', 'Sejamos honestos: o cronograma atual está apertado demais para os testes de segurança.'],
      [2, 'Goed dat je dat aankaart. Zullen we de lancering met vier dagen verschuiven?', 'Bom que você levantou isso. Vamos adiar o lançamento em quatro dias?'],
      [1, 'Ja hoor, dan kunnen we kwaliteit garanderen zonder extra overwerk.', 'Sim claro, assim podemos garantir qualidade sem horas extras excessivas.'],
      [2, 'Prima, ik informeer de klant vandaag nog met een helder tijdschema.', 'Ótimo, vou informar o cliente ainda hoje com um cronograma claro.'],
    ],
    tokenWord: ['aankaart', 'levanta / traz à pauta', '/ˈaːŋkaːrt/', 'Verbo', 'Do verbo separável "aankaarten" — muito comum em reuniões.'],
  },
  // AF
  {
    lang: 'af', idx: 4, level: 'A2', categoryPt: 'Viagem & Serviços', conceptKey: 'travel',
    titleTarget: 'By die lughawe in Kaapstad', titlePt: 'No Aeroporto da Cidade do Cabo',
    sceneSettingPt: 'Cidade do Cabo · Balcão de bagagem',
    gradientClass: 'from-sky-950 via-teal-950 to-slate-950',
    d1: 'af-ZA', s1: 'Anke', d2: 'af-ZA', s2: 'Pieter',
    lines: [
      [1, 'Goeiemiddag! My tas het nog nie by die bagasieband aangekom nie.', 'Boa tarde! Minha mala ainda não chegou na esteira de bagagens.'],
      [2, 'Dit spyt my baie. Mag ek asseblief u instapkaart en bagasietiket sien?', 'Sinto muito. Posso ver seu cartão de embarque e etiqueta de bagagem, por favor?'],
      [1, 'Natuurlik, hier is dit. Bly ek vanaand in die middestad.', 'Claro, aqui está. Fico esta noite no centro da cidade.'],
      [2, 'Ons lewer die tas môreoggend gratis by u hotel af.', 'Entregaremos a mala gratuitamente amanhã de manhã no seu hotel.'],
    ],
    tokenWord: ['instapkaart', 'cartão de embarque', '/ˈənstapkaːrt/', 'Substantivo', 'Formado por instap (embarcar) + kaart (cartão).'],
  },
  {
    lang: 'af', idx: 5, level: 'B2', categoryPt: 'Sustentabilidade', conceptKey: 'argumentation',
    titleTarget: 'Waterbesparing in moderne stede', titlePt: 'Economia de Água em Cidades Modernas',
    sceneSettingPt: 'Stellenbosch · Fórum ambiental',
    gradientClass: 'from-emerald-950 via-slate-900 to-cyan-950',
    d1: 'af-ZA', s1: 'Marelize', d2: 'af-ZA', s2: 'Johan',
    lines: [
      [1, 'Volhoubare waterbestuur vereis samewerking tussen inwoners en munisipaliteite.', 'A gestão sustentável da água exige cooperação entre moradores e municípios.'],
      [2, 'Ja, maar ons moet ook ou pype vervang om lekkasies vinnig te stop.', 'Sim, mas também precisamos substituir canos antigos para parar vazamentos rápido.'],
      [1, 'Deur slim meters te installeer, sien gesinne dadelik hul daaglikse verbruik.', 'Instalando medidores inteligentes, famílias veem na hora seu consumo diário.'],
      [2, 'So bou ons veerkragtigheid op vir toekomstige droogtes.', 'Assim construímos resiliência para secas futuras.'],
    ],
    tokenWord: ['veerkragtigheid', 'resiliência', '/ˈfeːrkraxtəxɦɛit/', 'Substantivo', 'Termo-chave em debates climáticos e urbanos.'],
  },
  // SV
  {
    lang: 'sv', idx: 4, level: 'A2', categoryPt: 'Saúde & Rotina', conceptKey: 'health',
    titleTarget: 'På apoteket i Göteborg', titlePt: 'Na Farmácia em Gotemburgo',
    sceneSettingPt: 'Gotemburgo · Balcão de atendimento',
    gradientClass: 'from-cyan-950 via-blue-950 to-slate-950',
    d1: 'sv-SE', s1: 'Astrid', d2: 'sv-SE', s2: 'Oskar',
    lines: [
      [1, 'Hej! Jag har ont i halsen och lite hosta sedan i går.', 'Oi! Estou com dor de garganta e um pouco de tosse desde ontem.'],
      [2, 'Vill du ha halstabletter eller receptfri hostmedicin?', 'Você quer pastilhas para garganta ou xarope sem receita?'],
      [1, 'Gärna något som hjälper mig att sova bättre i natt.', 'Por favor, algo que me ajude a dormir melhor esta noite.'],
      [2, 'Då rekommenderar jag den här; ta en dos före sänggåendet.', 'Então recomendo este; tome uma dose antes de dormir.'],
    ],
    tokenWord: ['receptfri', 'sem receita médica', '/reˈsɛptfriː/', 'Adjetivo', 'Contrasta com receptbelagd (exige receita).'],
  },
  {
    lang: 'sv', idx: 5, level: 'B2', categoryPt: 'Trabalho & Cultura', conceptKey: 'negotiation',
    titleTarget: 'Samarbete i ett platt team', titlePt: 'Colaboração em Equipe Horizontal',
    sceneSettingPt: 'Estocolmo · Reunião de sprint',
    gradientClass: 'from-indigo-950 via-blue-950 to-slate-950',
    d1: 'sv-SE', s1: 'Elin', d2: 'sv-SE', s2: 'Henrik',
    lines: [
      [1, 'Vi behöver nå samsyn kring vilka funktioner som ska lanseras först.', 'Precisamos alcançar consenso sobre quais funções serão lançadas primeiro.'],
      [2, 'Om vi fokuserar på kärnflödet minskar vi risken för förseningar.', 'Se focarmos no fluxo central, reduzimos o risco de atrasos.'],
      [1, 'Det låter klokt. Vi följer upp resultatet efter en veckas användning.', 'Parece sensato. Acompanhamos o resultado após uma semana de uso.'],
      [2, 'Perfekt, då tar vi beslutet i dag och dokumenterar det i chatten.', 'Perfeito, então tomamos a decisão hoje e documentamos no chat.'],
    ],
    tokenWord: ['samsyn', 'consenso / visão comum', '/ˈsamsyːn/', 'Substantivo', 'Palavra clássica da cultura corporativa sueca.'],
  },
  // TR
  {
    lang: 'tr', idx: 4, level: 'A2', categoryPt: 'Transporte & Cidade', conceptKey: 'travel',
    titleTarget: 'Vapurda ve iskelede', titlePt: 'Na Balsa e no Píer em Istambul',
    sceneSettingPt: 'Istambul · Píer de Karaköy',
    gradientClass: 'from-teal-950 via-sky-950 to-slate-950',
    d1: 'tr-TR', s1: 'Zeynep', d2: 'tr-TR', s2: 'Mert',
    lines: [
      [1, 'Afedersiniz, Kadıköy vapuru kaç dakika sonra kalkıyor?', 'Com licença, em quantos minutos sai a balsa para Kadıköy?'],
      [2, 'Yaklaşık on dakika sonra ikinci iskeleden kalkacak.', 'Vai sair em cerca de dez minutos do segundo píer.'],
      [1, 'Teşekkür ederim. Dönüş bileti almam gerekiyor mu?', 'Obrigada. Preciso comprar bilhete de volta?'],
      [2, 'Hayır, İstanbulkartınızı her geçişte okutmanız yeterli.', 'Não, basta passar o seu Istanbulkart em cada viagem.'],
    ],
    tokenWord: ['iskele', 'píer / cais', '/is.ce.ˈle/', 'Substantivo', 'Muito usado no transporte marítimo de Istambul.'],
  },
  {
    lang: 'tr', idx: 5, level: 'B2', categoryPt: 'Carreira & Tecnologia', conceptKey: 'negotiation',
    titleTarget: 'Ürün takvimini dengelemek', titlePt: 'Equilibrando o Cronograma de Produto',
    sceneSettingPt: 'Istambul · Reunião de liderança',
    gradientClass: 'from-rose-950 via-slate-900 to-indigo-950',
    d1: 'tr-TR', s1: 'Elif', d2: 'tr-TR', s2: 'Can',
    lines: [
      [1, 'Kullanıcı testlerinde birkaç kritik hata bulduk; lansmanı ertelememiz gerekir mi?', 'Encontramos alguns erros críticos nos testes; precisamos adiar o lançamento?'],
      [2, 'Evet, birkaç gün beklemek müşteri güvenini korumak için çok daha akıllıca.', 'Sim, esperar alguns dias é muito mais inteligente para proteger a confiança do cliente.'],
      [1, 'Öyleyse önce düzeltmeleri tamamlayıp ardından aşamalı yayın yapalım.', 'Então primeiro concluamos as correções e depois façamos um lançamento gradual.'],
      [2, 'Anlaştık, ekip içi sorumlulukları bugün netleştireceğim.', 'Combinado, vou esclarecer as responsabilidades da equipe ainda hoje.'],
    ],
    tokenWord: ['aşamalı', 'gradual / em etapas', '/a.ʃa.ma.ˈɫɯ/', 'Adjetivo', 'Termo comum em gestão de projetos e engenharia.'],
  },
  // HE
  {
    lang: 'he', idx: 4, level: 'A2', categoryPt: 'Cidade & Serviços', conceptKey: 'travel',
    titleTarget: 'בתחנת הרכבת בתל אביב', titlePt: 'Na Estação de Trem em Tel Aviv',
    sceneSettingPt: 'Tel Aviv · Estação Savidor Central',
    gradientClass: 'from-blue-950 via-cyan-950 to-slate-950',
    d1: 'he-IL', s1: 'נועה', d2: 'he-IL', s2: 'אבי',
    lines: [
      [1, 'סליחה, מאיזה רציף יוצאת הרכבת לחיפה?', 'Com licença, de qual plataforma sai o trem para Haifa?'],
      [2, 'מרציף שלוש, בעוד חמש עשרה דקות.', 'Da plataforma três, em quinze minutos.'],
      [1, 'אפשר לשלם כאן ברב-קו או באשראי?', 'Posso pagar aqui com Rav-Kav ou cartão de crédito?'],
      [2, 'אפשר בשניהם. נסיעה טובה ונעימה!', 'Pode com ambos. Boa e agradável viagem!'],
    ],
    tokenWord: ['רציף', 'plataforma', '/ʁaˈtsif/', 'Substantivo', 'Palavra essencial em estações de trem e ônibus.'],
  },
  {
    lang: 'he', idx: 5, level: 'B2', categoryPt: 'Inovação & Equipes', conceptKey: 'argumentation',
    titleTarget: 'עבודה היברידית וניהול זמן', titlePt: 'Trabalho Híbrido e Gestão de Tempo',
    sceneSettingPt: 'Tel Aviv · Hub de startups',
    gradientClass: 'from-indigo-950 via-slate-900 to-teal-950',
    d1: 'he-IL', s1: 'תמר', d2: 'he-IL', s2: 'גיל',
    lines: [
      [1, 'האם יומיים מהמשרד מספיקים כדי לשמור על יצירתיות ושיתוף פעולה?', 'Dois dias no escritório bastam para manter criatividade e colaboração?'],
      [2, 'כן, כל עוד מנצלים את הימים האלה לדיונים משמעותיים ולא לישיבות שגרתיות.', 'Sim, desde que aproveitemos esses dias para discussões relevantes e não reuniões rotineiras.'],
      [1, 'מסכימה, כך נשמר גם הריכוז בימי העבודה מהבית.', 'Concordo, assim também se preserva a concentração nos dias em casa.'],
      [2, 'נבחן את זה שוב בסוף הרבעון לפי משוב הצוות.', 'Vamos reavaliar no fim do trimestre conforme o feedback da equipe.'],
    ],
    tokenWord: ['היברידית', 'híbrida', '/hiˈbʁidit/', 'Adjetivo', 'Feminino de היברידי, concordando com עבודה.'],
  },
  // NB
  {
    lang: 'nb', idx: 4, level: 'A2', categoryPt: 'Viagem & Clima', conceptKey: 'travel',
    titleTarget: 'På flytoget i Oslo', titlePt: 'No Trem Expresso do Aeroporto em Oslo',
    sceneSettingPt: 'Oslo · Estação do aeroporto Gardermoen',
    gradientClass: 'from-slate-900 via-sky-950 to-indigo-950',
    d1: 'nb-NO', s1: 'Ingrid', d2: 'nb-NO', s2: 'Ola',
    lines: [
      [1, 'Hei, går dette toget direkte til Oslo Sentralstasjon?', 'Oi, este trem vai direto para a Estação Central de Oslo?'],
      [2, 'Ja, turen tar bare rundt tjue minutter.', 'Sim, a viagem leva apenas cerca de vinte minutos.'],
      [1, 'Kjøper jeg billett på forhånd, eller kan jeg bruke kort?', 'Compro bilhete antes ou posso usar cartão?'],
      [2, 'Du kan bare trekke bankkortet rett ved inngangen.', 'Você pode apenas passar o cartão direto na entrada.'],
    ],
    tokenWord: ['forhånd', 'antecipação (på forhånd)', '/ˈfɔr.hɔn/', 'Substantivo', 'Expressão fixa "på forhånd" = com antecedência.'],
  },
  {
    lang: 'nb', idx: 5, level: 'B2', categoryPt: 'Sociedade & Energia', conceptKey: 'argumentation',
    titleTarget: 'Grønn energi og lokale hensyn', titlePt: 'Energia Verde e Impactos Locais',
    sceneSettingPt: 'Bergen · Fórum de sustentabilidade',
    gradientClass: 'from-emerald-950 via-blue-950 to-slate-950',
    d1: 'nb-NO', s1: 'Astrid', d2: 'nb-NO', s2: 'Jonas',
    lines: [
      [1, 'Hvordan balanserer vi behovet for fornybar kraft mot hensynet til naturen?', 'Como equilibramos a necessidade de energia renovável com o respeito à natureza?'],
      [2, 'Vi må involvere lokalsamfunnet tidlig før vi vedtar nye prosjekter.', 'Precisamos envolver a comunidade local cedo antes de aprovar novos projetos.'],
      [1, 'Åpenhet om både fordeler og ulemper skaper større tillit.', 'Transparência sobre vantagens e desvantagens cria maior confiança.'],
      [2, 'Derfor bør konsekvensutredninger alltid være lett tilgjengelige for alle.', 'Por isso avaliações de impacto devem estar sempre acessíveis a todos.'],
    ],
    tokenWord: ['fornybar', 'renovável', '/fɔrˈnyːbɑːr/', 'Adjetivo', 'Usado em "fornybar energi" (energia renovável).'],
  },
  // DA
  {
    lang: 'da', idx: 4, level: 'A2', categoryPt: 'Cidade & Bicicleta', conceptKey: 'travel',
    titleTarget: 'Cykelregler i København', titlePt: 'Regras de Bicicleta em Copenhague',
    sceneSettingPt: 'Copenhague · Ciclovia em Nørrebro',
    gradientClass: 'from-red-950 via-slate-900 to-cyan-950',
    d1: 'da-DK', s1: 'Sofie', d2: 'da-DK', s2: 'Kasper',
    lines: [
      [1, 'Husker du at give tegn med hånden, før du drejer eller stopper?', 'Você se lembra de sinalizar com a mão antes de virar ou parar?'],
      [2, 'Ja, det er virkelig vigtigt her i myldretiden.', 'Sim, isso é muito importante aqui no horário de pico.'],
      [1, 'Og tænd lygterne, så snart det begynder at blive mørkt.', 'E acenda as luzes assim que começar a escurecer.'],
      [2, 'Tak for tippet — nu føler jeg mig meget mere tryg i trafikken.', 'Obrigado pela dica — agora me sinto muito mais seguro no trânsito.'],
    ],
    tokenWord: ['myldretiden', 'horário de pico', '/ˈmylʁəˌtiðən/', 'Substantivo', 'Muito comum ao falar de trânsito em Copenhague.'],
  },
  {
    lang: 'da', idx: 5, level: 'B2', categoryPt: 'Privacidade & IA', conceptKey: 'argumentation',
    titleTarget: 'Ansvarlig digitalisering i kommunen', titlePt: 'Digitalização Responsável no Município',
    sceneSettingPt: 'Aarhus · Seminário de inovação pública',
    gradientClass: 'from-indigo-950 via-slate-900 to-emerald-950',
    d1: 'da-DK', s1: 'Mette', d2: 'da-DK', s2: 'Rasmus',
    lines: [
      [1, 'Digitalisering sparer tid, men borgerne skal stadig kunne få personlig hjælp.', 'A digitalização poupa tempo, mas os cidadãos ainda devem poder receber ajuda pessoal.'],
      [2, 'Enig, især ældre brugere har gavn af en enkel og menneskelig indgang.', 'Concordo, especialmente usuários idosos se beneficiam de um canal simples e humano.'],
      [1, 'Klar datasikkerhed er desuden forudsætningen for høj tillid.', 'Segurança de dados clara é também pré-requisito para alta confiança.'],
      [2, 'Lad os indbygge begge principper fra start i det nye udbud.', 'Vamos incorporar ambos os princípios desde o início na nova licitação.'],
    ],
    tokenWord: ['forudsætningen', 'o pré-requisito', '/fɔʁuðˈsɛdnɪŋən/', 'Substantivo', 'Termo formal frequente em debates políticos e técnicos.'],
  },
  // PT (PLE — base EN→PT)
  {
    lang: 'pt', idx: 4, level: 'A2', categoryPt: 'Daily Life & Transit', conceptKey: 'travel',
    titleTarget: 'Pegando o metrô na Avenida Paulista', titlePt: 'Taking the Subway on Paulista Avenue',
    sceneSettingPt: 'São Paulo · Bilheteria da estação Consolação',
    gradientClass: 'from-emerald-950 via-green-950 to-slate-950',
    d1: 'pt-BR', s1: 'Beatriz', d2: 'pt-BR', s2: 'Sam',
    lines: [
      [1, 'Oi! Para ir ao Parque Ibirapuera, você pega a linha verde aqui mesmo.', 'Hi! To go to Ibirapuera Park, you take the green line right here.'],
      [2, 'Valeu! Preciso comprar um bilhete separado para o ônibus depois?', 'Thanks! Do I need to buy a separate ticket for the bus afterward?'],
      [1, 'Não, usando o mesmo cartão a integração sai mais barata.', 'No, using the same card makes the transfer cheaper.'],
      [2, 'Que ótimo, obrigado pela ajuda!', 'That is great, thank you for the help!'],
    ],
    tokenWord: ['integração', 'transit transfer', '/ĩteɡɾaˈsɐ̃w/', 'Substantivo', 'Term used in Brazilian cities for discounted transfers.'],
  },
  {
    lang: 'pt', idx: 5, level: 'B2', categoryPt: 'Workplace & Culture', conceptKey: 'negotiation',
    titleTarget: 'Alinhando expectativas em equipe', titlePt: 'Aligning Expectations on a Brazilian Team',
    sceneSettingPt: 'São Paulo · Reunião híbrida de produto',
    gradientClass: 'from-indigo-950 via-emerald-950 to-slate-950',
    d1: 'pt-BR', s1: 'Camila', d2: 'pt-BR', s2: 'Daniel',
    lines: [
      [1, 'Embora o prazo esteja apertado, prefiro priorizarmos a estabilidade antes de lançar.', 'Even though the deadline is tight, I prefer we prioritize stability before launching.'],
      [2, 'Concordo plenamente. Caso apareça algum erro crítico, o impacto seria bem maior.', 'I fully agree. If a critical bug appears, the impact would be much larger.'],
      [1, 'Então vamos alinhar com o cliente uma entrega em duas etapas claras.', 'Then let us align a delivery in two clear stages with the client.'],
      [2, 'Combinado! Já preparo o resumo objetivo para enviarmos hoje ainda.', 'Agreed! I will prepare the concise summary to send later today.'],
    ],
    tokenWord: ['Combinado', 'Agreed / Deal', '/kõbiˈnadu/', 'Expressão', 'Very natural Brazilian Portuguese way to confirm plans.'],
  },
];

export const INTERACTIVE_VIDEO_CLIPS_EXTRA: InteractiveVideoClip[] =
  SEEDS.map(buildExtraClip);
