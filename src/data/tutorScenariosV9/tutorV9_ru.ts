/**
 * @file src/data/tutorScenariosV9/tutorV9_ru.ts
 * @description Expansão v9.0 de +10 cenários de conversação para o Tutor IA em Russo.
 * @exports RU_TUTOR_SCENARIOS_V9
 */
import type { AITutorScenario } from '../../types/learning';

export const RU_TUTOR_SCENARIOS_V9: AITutorScenario[] = [
  // ==================== A1 (2) ====================
  {
    id: 'tut-ru-v9-1',
    languageCode: 'ru',
    titlePt: 'Na Loja de Roupas: Tamanhos e Cores',
    titleEn: 'В магазине одежды: размеры и цвета',
    level: 'A1',
    personaName: 'Анна',
    personaRole: 'Продавец-консультант в магазине одежды',
    settingPt: 'Você quer comprar um casaco ou camisa em Moscou, perguntar por outro tamanho e cor e ir até o provador.',
    goalsPt: [
      'Dizer qual peça de roupa e cor você procura',
      'Pedir um tamanho diferente (размер M или L)',
      'Perguntar onde fica o provador (примерочная)',
    ],
    openingEn: 'Здравствуйте! Вам подсказать? Что вы ищете сегодня?',
    openingPt: 'Olá! Posso ajudar? O que você procura hoje?',
    initialSuggestions: [
      'Здравствуйте! Я ищу тёплую синюю куртку.',
      'У вас есть эта рубашка среднего размера?',
      'Извините, где здесь примерочная?',
    ],
  },
  {
    id: 'tut-ru-v9-2',
    languageCode: 'ru',
    titlePt: 'Na Estação: Bilhete, Plataforma e Atraso',
    titleEn: 'На вокзале: билет, платформа и задержка',
    level: 'A1',
    personaName: 'Сергей',
    personaRole: 'Кассир на железнодорожном вокзале',
    settingPt: 'Você está na estação ferroviária em São Petersburgo, precisa comprar uma passagem, confirmar a plataforma e perguntar se o trem atrasa.',
    goalsPt: [
      'Pedir um bilhete de ida ou ida e volta',
      'Perguntar de qual plataforma (платформа) sai o trem',
      'Verificar se há atraso (задержка)',
    ],
    openingEn: 'Добрый день! Куда вы хотите поехать? Билет в одну сторону или туда и обратно?',
    openingPt: 'Boa tarde! Para onde você quer viajar? Só ida ou ida e volta?',
    initialSuggestions: [
      'Мне нужен один билет до Москвы, в одну сторону.',
      'С какой платформы отправляется следующий поезд?',
      'Скажите, пожалуйста, поезд идёт без задержки?',
    ],
  },

  // ==================== A2 (2) ====================
  {
    id: 'tut-ru-v9-3',
    languageCode: 'ru',
    titlePt: 'Check-in no Hotel e Troca de Quarto',
    titleEn: 'Заселение в отель и смена номера',
    level: 'A2',
    personaName: 'Елена',
    personaRole: 'Администратор отеля',
    settingPt: 'Você fez o check-in no hotel, mas percebeu que o quarto é muito barulhento e o aquecedor não funciona bem. Peça educadamente uma troca.',
    goalsPt: [
      'Confirmar sua reserva e pegar o cartão do quarto',
      'Explicar o problema com o barulho ou aquecimento',
      'Pedir um quarto mais silencioso',
    ],
    openingEn: 'Добро пожаловать в наш отель! На какое имя оформлена бронь?',
    openingPt: 'Bem-vindo ao nosso hotel! Em qual nome está feita a reserva?',
    initialSuggestions: [
      'Здравствуйте, у меня бронь на три ночи на имя Ивана.',
      'Извините, но в номере очень шумно со стороны улицы.',
      'Можно поменять номер на более тихий, пожалуйста?',
    ],
  },
  {
    id: 'tut-ru-v9-4',
    languageCode: 'ru',
    titlePt: 'Nos Correios: Enviando uma Encomenda',
    titleEn: 'На почте: отправка посылки',
    level: 'A2',
    personaName: 'Игорь',
    personaRole: 'Сотрудник почтового отделения',
    settingPt: 'Você precisa enviar uma encomenda para o Brasil, comparar envio comum e expresso e confirmar o prazo de entrega.',
    goalsPt: [
      'Informar o país de destino da encomenda',
      'Perguntar a diferença de preço entre envio comum e expresso',
      'Confirmar quantos dias úteis leva a entrega',
    ],
    openingEn: 'Здравствуйте! Что вы хотите отправить и в какую страну?',
    openingPt: 'Olá! O que você quer enviar e para qual país?',
    initialSuggestions: [
      'Я хочу отправить эту посылку в Бразилию.',
      'Сколько стоит обычная доставка по сравнению с экспресс-доставкой?',
      'Сколько рабочих дней примерно идёт посылка?',
    ],
  },

  // ==================== B1 (2) ====================
  {
    id: 'tut-ru-v9-5',
    languageCode: 'ru',
    titlePt: 'Entrevista de Emprego: Pontos Fortes e Projetos',
    titleEn: 'Собеседование: сильные стороны и опыт',
    level: 'B1',
    personaName: 'Марина Волкова',
    personaRole: 'Руководитель отдела кадров',
    settingPt: 'Você está em uma entrevista de emprego para uma vaga de analista e precisa resumir sua experiência, citar pontos fortes e fazer uma pergunta.',
    goalsPt: [
      'Resumir sua experiência profissional anterior',
      'Apresentar dois pontos fortes com exemplos práticos',
      'Fazer uma pergunta sobre a equipe ou projetos atuais',
    ],
    openingEn: 'Добрый день! Спасибо, что пришли. Расскажите, пожалуйста, немного о вашем опыте работы.',
    openingPt: 'Boa tarde! Obrigado por vir. Conte-nos, por favor, um pouco sobre sua experiência profissional.',
    initialSuggestions: [
      'Я три года работал в сфере аналитики и вёл проекты с международными клиентами.',
      'Мои сильные стороны — это внимательность к деталям и умение работать в команде.',
      'Как устроена команда, с которой мне предстоит работать каждый день?',
    ],
  },
  {
    id: 'tut-ru-v9-6',
    languageCode: 'ru',
    titlePt: 'Contrato de Aluguel e Manutenção do Apartamento',
    titleEn: 'Договор аренды и обслуживание квартиры',
    level: 'B1',
    personaName: 'Алексей Смирнов',
    personaRole: 'Владелец квартиры',
    settingPt: 'Antes de assinar um contrato de aluguel, você quer esclarecer despesas de condomínio, caução e quem paga por reparos.',
    goalsPt: [
      'Perguntar se as contas de água e luz estão incluídas',
      'Confirmar o valor da caução e o prazo de aviso prévio',
      'Combinar quem cuida da manutenção em caso de defeito',
    ],
    openingEn: 'Вот проект договора аренды. Есть ли у вас вопросы перед тем, как мы его подпишем?',
    openingPt: 'Aqui está a minuta do contrato de aluguel. Você tem alguma dúvida antes de assinarmos?',
    initialSuggestions: [
      'Коммунальные услуги уже включены в ежемесячную оплату или оплачиваются отдельно?',
      'Какой размер залога требуется и за сколько дней нужно предупредить о выезде?',
      'Если сломается стиральная машина или отопление, кто оплачивает ремонт?',
    ],
  },

  // ==================== B2 (2) ====================
  {
    id: 'tut-ru-v9-7',
    languageCode: 'ru',
    titlePt: 'Переговоры о зарплате и показателях эффективности',
    titleEn: 'Переговоры о зарплате и показателях эффективности',
    level: 'B2',
    personaName: 'Андрей Соколов',
    personaRole: 'Операционный директор',
    settingPt: 'На ежегодной оценке эффективности вы представляете свои измеримые результаты и обсуждаете пересмотр зарплаты и бонусов.',
    goalsPt: [
      'Представить конкретные результаты за прошедший год',
      'Обосновать просьбу о повышении заработной платы',
      'Обсудить бонусы за KPI или гибридный формат работы',
    ],
    openingEn: 'Спасибо, что инициировали эту встречу. Как вы сами оцениваете свои результаты за прошедший год?',
    openingPt: 'Спасибо, что инициировали эту встречу. Как вы сами оцениваете свои результаты за прошедший год?',
    initialSuggestions: [
      'За последний год я сократил сроки выполнения задач на 20 процентов и обучил двух новых коллег.',
      'С учётом возросшей ответственности я хотел бы обсудить пересмотр моей заработной платы.',
      'Можно ли также предусмотреть квартальный бонус за выполнение ключевых показателей?',
    ],
  },
  {
    id: 'tut-ru-v9-8',
    languageCode: 'ru',
    titlePt: 'Цифровая приватность и ИИ в компании',
    titleEn: 'Цифровая приватность и ИИ в компании',
    level: 'B2',
    personaName: 'Екатерина Морозова',
    personaRole: 'Директор по информационной безопасности',
    settingPt: 'На внутреннем комитете вы обсуждаете риски утечки данных при использовании генеративного ИИ и предлагаете правила управления.',
    goalsPt: [
      'Указать на конкретный риск утечки данных',
      'Использовать уступительную конструкцию («хотя» / «несмотря на») для баланса аргумента',
      'Предложить практическую политику безопасности',
    ],
    openingEn: 'Многие отделы просят срочно внедрить генеративный ИИ. Какие главные риски для защиты данных вы видите?',
    openingPt: 'Многие отделы просят срочно внедрить генеративный ИИ. Какие главные риски для защиты данных вы видите?',
    initialSuggestions: [
      'Хотя ИИ заметно ускоряет работу, мы не имеем права загружать персональные данные клиентов на внешние серверы.',
      'Необходимо разработать чёткий регламент и провести обучение сотрудников до массового запуска.',
      'Я предлагаю начать с пилотного проекта на обезличенных данных и регулярно проводить аудит.',
    ],
  },

  // ==================== C1 (2) ====================
  {
    id: 'tut-ru-v9-9',
    languageCode: 'ru',
    titlePt: 'Согласование договорных оговорок и расторжения',
    titleEn: 'Согласование договорных оговорок и расторжения',
    level: 'C1',
    personaName: 'Дмитрий Орлов',
    personaRole: 'Старший корпоративный юрист',
    settingPt: 'Вы ведёте переговоры по стратегическому B2B-договору и должны скорректировать пункт о неограниченной ответственности и условия расторжения.',
    goalsPt: [
      'Оспорить несоразмерное условие об ответственности',
      'Предложить предел возмещения убытков, привязанный к годовой стоимости договора',
      'Определить чёткие условия расторжения без штрафов при нарушении обязательств',
    ],
    openingEn: 'Мы изучили вашу редакцию договора, однако пункт 10 о неограниченной ответственности представляется нам чрезмерным. Какой компромисс вы готовы рассмотреть?',
    openingPt: 'Мы изучили вашу редакцию договора, однако пункт 10 о неограниченной ответственности представляется нам чрезмерным. Какой компромисс вы готовы рассмотреть?',
    initialSuggestions: [
      'Мы понимаем вашу обеспокоенность и готовы ограничить ответственность размером годовой стоимости договора.',
      'Вместе с тем при грубом нарушении конфиденциальности данное ограничение применяться не должно.',
      'Кроме того, предлагаем закрепить право на одностороннее расторжение без штрафов при уведомлении за шестьдесят дней.',
    ],
  },
  {
    id: 'tut-ru-v9-10',
    languageCode: 'ru',
    titlePt: 'Панельная дискуссия: биоэтика и регулирование медицины',
    titleEn: 'Панельная дискуссия: биоэтика и регулирование медицины',
    level: 'C1',
    personaName: 'Проф. Ирина Белова',
    personaRole: 'Модератор научного симпозиума',
    settingPt: 'В качестве спикера научного симпозиума вы отвечаете на возражение о том, не тормозит ли жёсткое регулирование медицинские инновации.',
    goalsPt: [
      'Разграничить проверенное терапевтическое применение и неконтролируемые эксперименты',
      'Использовать дипломатическое смягчение при ответе на возражение',
      'Завершить взвешенным синтезом между этикой и научным прогрессом',
    ],
    openingEn: 'Вы настаиваете на строгих международных нормах. Не опасаетесь ли вы, что избыточное регулирование затормозит жизненно важные клинические исследования?',
    openingPt: 'Вы настаиваете на строгих международных нормах. Не опасаетесь ли вы, что избыточное регулирование затормозит жизненно важные клинические исследования?',
    initialSuggestions: [
      'Это вполне справедливое замечание; тем не менее именно прозрачные правила формируют доверие общества к новым технологиям.',
      'Принципиально важно чётко разграничивать доказательную терапию и неконтролируемые вмешательства.',
      'Грамотное регулирование не препятствует науке, а создаёт устойчивую правовую основу для её развития.',
    ],
  },
];
