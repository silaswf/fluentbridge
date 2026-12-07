/**
 * @file src/data/gradedReaders/readersGroup2.ts
 * @description Leitores Graduados expandidos (Grupo 2: ru, ja, zh, ar, he) com 5 capítulos CEFR (A1–C1) por idioma,
 * textos autênticos multi-parágrafo, glossário com IPA/transliteração e 3 questões de compreensão por capítulo.
 * @exports GRADED_READERS_GROUP_2
 */
import type { CEFRLevel, LanguageCode } from '../../types/learning';

export interface ReaderSentence {
  target: string;
  pt: string;
}

export interface ReaderGlossaryWord {
  word: string;
  translation: string;
  ipa: string;
}

export interface ReaderQuestion {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface GradedChapter {
  id: string;
  chapterNumber: number;
  level: CEFRLevel;
  titleTarget: string;
  titlePt: string;
  sentences: ReaderSentence[];
  glossary: ReaderGlossaryWord[];
  questions: ReaderQuestion[];
}

export interface GradedReaderBook {
  id: string;
  languageCode: LanguageCode;
  seriesTitle: string;
  subtitlePt: string;
  chapters: GradedChapter[];
}

interface RawChapterInput {
  level: CEFRLevel;
  titleTarget: string;
  titlePt: string;
  sentences: Array<[string, string]>;
  glossary: Array<[string, string, string]>;
  questions: Array<{
    prompt: string;
    options: [string, string, string, string];
    correctIndex: 0 | 1 | 2 | 3;
    explanation: string;
  }>;
}

function buildBook(
  lang: LanguageCode,
  seriesTitle: string,
  subtitlePt: string,
  chapters: RawChapterInput[],
): GradedReaderBook {
  return {
    id: `reader-${lang}`,
    languageCode: lang,
    seriesTitle,
    subtitlePt,
    chapters: chapters.map((ch, idx) => ({
      id: `reader-${lang}-ch${idx + 1}`,
      chapterNumber: idx + 1,
      level: ch.level,
      titleTarget: ch.titleTarget,
      titlePt: ch.titlePt,
      sentences: ch.sentences.map(([target, pt]) => ({ target, pt })),
      glossary: ch.glossary.map(([word, translation, ipa]) => ({
        word,
        translation,
        ipa,
      })),
      questions: ch.questions,
    })),
  };
}

export const GRADED_READERS_GROUP_2: GradedReaderBook[] = [
  // =========================================================================
  // 1. RUSSIAN (ru)
  // =========================================================================
  buildBook('ru', 'Прогулка по Москве', 'Cinco capítulos de A1 a C1 entre Moscou e São Petersburgo', [
    {
      level: 'A1',
      titleTarget: 'Утро в метро',
      titlePt: 'Manhã no metrô',
      sentences: [
        ['Меня зовут Алексей, и я живу в Москве.', 'Meu nome é Aleksei e eu moro em Moscou.'],
        ['Моя сестра Анна тоже работает здесь в центре города.', 'Minha irmã Anna também trabalha aqui no centro da cidade.'],
        ['Каждое утро я пью горячий кофе и еду на метро.', 'Todas as manhãs eu tomo café quente e vou de metrô.'],
        ['Станция очень красивая, чистая и светлая.', 'A estação é muito bonita, limpa e iluminada.'],
        ['По дороге на работу я всегда читаю интересную книгу.', 'A caminho do trabalho eu sempre leio um livro interessante.'],
        ['В девять часов я прихожу в офис и начинаю день.', 'Às nove horas chego ao escritório e começo o dia.'],
      ],
      glossary: [
        ['метро', 'metrô', '/mʲɪˈtro/'],
        ['сестра', 'irmã', '/sʲɪˈstra/'],
        ['станция', 'estação', '/ˈstantsɨjə/'],
        ['книга', 'livro', '/ˈknʲiɡə/'],
        ['офис', 'escritório', '/ˈofʲɪs/'],
      ],
      questions: [
        {
          prompt: 'Como Aleksei vai para o trabalho todas as manhãs?',
          options: ['De metrô', 'De ônibus', 'De bicicleta', 'A pé'],
          correctIndex: 0,
          explanation: 'O texto diz "еду на метро" (vou de metrô).',
        },
        {
          prompt: 'O que podemos inferir sobre a rotina de Aleksei antes das nove horas?',
          options: [
            'Ele dorme até tarde e almoça no metrô',
            'Ele aproveita o trajeto para ler com calma',
            'Ele trabalha em outra cidade diferente da irmã',
            'Ele nunca toma café da manhã',
          ],
          correctIndex: 1,
          explanation: 'Ele toma café quente e lê um livro interessante no metrô antes de chegar às nove.',
        },
        {
          prompt: 'No texto, o que significa a palavra "светлая" ao descrever a estação?',
          options: ['Escura', 'Barulhenta', 'Antiga', 'Iluminada / clara'],
          correctIndex: 3,
          explanation: '"Светлая" significa clara ou bem iluminada.',
        },
      ],
    },
    {
      level: 'A2',
      titleTarget: 'Встреча с другом',
      titlePt: 'Encontro com um amigo',
      sentences: [
        ['Вчера вечером моя сестра Анна рано пришла домой после работы.', 'Ontem à noite minha irmã Anna chegou cedo em casa depois do trabalho.'],
        ['Она купила свежие овощи на рынке и быстро приготовила вкусный ужин.', 'Ela comprou legumes frescos no mercado e preparou rapidamente um jantar saboroso.'],
        ['Потом к нам в гости зашёл наш старый друг Дмитрий.', 'Depois, nosso velho amigo Dmitry passou lá em casa para nos visitar.'],
        ['Мы долго пили чёрный чай с лимоном и говорили о планах на выходные.', 'Tomamos chá preto com limão por um bom tempo e conversamos sobre os planos para o fim de semana.'],
        ['Дмитрий хотел пойти в парк, но прогноз погоды обещал сильный дождь.', 'Dmitry queria ir ao parque, mas a previsão do tempo prometia chuva forte.'],
        ['К сожалению, у меня сейчас почти нет свободного времени из-за нового проекта.', 'Infelizmente, agora quase não tenho tempo livre por causa de um novo projeto.'],
        ['Поэтому мы решили встретиться в субботу в тихом кафе возле дома.', 'Por isso, decidimos nos encontrar no sábado em um café tranquilo perto de casa.'],
      ],
      glossary: [
        ['ужин', 'jantar', '/ˈuʐɨn/'],
        ['овощи', 'legumes', '/ˈovəɕːɪ/'],
        ['выходные', 'fim de semana', '/vɨxɐdˈnɨjə/'],
        ['дождь', 'chuva', '/doʂtʲ/'],
        ['время', 'tempo', '/ˈvrʲemʲə/'],
        ['проект', 'projeto', '/prɐˈɛkt/'],
      ],
      questions: [
        {
          prompt: 'Por que eles desistiram de ir ao parque?',
          options: [
            'Porque o parque estava fechado para reforma',
            'Porque Dmitry não gosta de parques',
            'Porque a previsão indicava chuva forte',
            'Porque Anna precisava viajar',
          ],
          correctIndex: 2,
          explanation: 'O texto afirma que "прогноз погоды обещал сильный дождь" (a previsão prometia chuva forte).',
        },
        {
          prompt: 'Por que o grupo escolheu um café perto de casa para o sábado?',
          options: [
            'Para economizar tempo de deslocamento, já que o narrador está ocupado',
            'Porque o café fica dentro do mercado de legumes',
            'Porque Dmitry mora no mesmo prédio',
            'Porque não gostam de chá preto',
          ],
          correctIndex: 0,
          explanation: 'O narrador explica que quase não tem tempo livre por causa do projeto ("поэтому мы решили... возле дома").',
        },
        {
          prompt: 'O que significa a expressão "к сожалению" na sexta frase?',
          options: ['Com certeza', 'Por sorte', 'De repente', 'Infelizmente'],
          correctIndex: 3,
          explanation: '"К сожалению" é usada para lamentar algo: "infelizmente".',
        },
      ],
    },
    {
      level: 'B1',
      titleTarget: 'Деловое письмо',
      titlePt: 'E-mail profissional',
      sentences: [
        ['В понедельник утром я наконец написал подробное деловое письмо нашему партнёру в Петербурге.', 'Na segunda-feira de manhã finalmente escrevi um e-mail profissional detalhado ao nosso parceiro em Petersburgo.'],
        ['В прошлом месяце мы договорились провести совместный семинар для новых клиентов в октябре.', 'No mês passado combinamos de realizar um seminário conjunto para novos clientes em outubro.'],
        ['Однако на прошлой неделе неожиданно возникла проблема с расписанием главного спикера.', 'Contudo, na semana passada surgiu inesperadamente um problema com a agenda do palestrante principal.'],
        ['Его рейс из Казани перенесли на вечер, поэтому он не успевал приехать к открытию конференции.', 'O voo dele de Kazan foi remarcado para a noite, então ele não conseguiria chegar para a abertura da conferência.'],
        ['Чтобы не переносить всё мероприятие на следующий месяц, мне пришлось срочно искать достойную замену.', 'Para não adiar todo o evento para o mês seguinte, tive que procurar com urgência um substituto à altura.'],
        ['Я внимательно проверил три кандидатуры, сравнил их опыт и подготовил понятный план выступления.', 'Verifiquei atentamente três candidaturas, comparei a experiência deles e preparei um plano claro de apresentação.'],
        ['В письме я вежливо объяснил ситуацию, приложил резюме нового эксперта и предложил два варианта даты.', 'No e-mail expliquei educadamente a situação, anexei o currículo do novo especialista e propus duas opções de data.'],
        ['Через два часа партнёр ответил, что полностью поддерживает обновлённую программу и благодарит за оперативность.', 'Duas horas depois o parceiro respondeu que apoia totalmente o programa atualizado e agradece pela agilidade.'],
        ['Вечером я позвонил Анне, чтобы обсудить технические детали, проверить микрофоны и забронировать большой зал.', 'À noite liguei para Anna para discutir os detalhes técnicos, testar os microfones e reservar o salão grande.'],
        ['Кроме того, мы решили заранее отправить всем участникам краткую инструкцию по регистрации и карту проезда.', 'Além disso, decidimos enviar com antecedência a todos os participantes uma breve instrução de inscrição e o mapa de acesso.'],
        ['Анна также напомнила, что нужно подготовить печатные материалы и кофе-брейк для гостей.', 'Anna também lembrou que era preciso preparar materiais impressos e o coffee break para os convidados.'],
        ['Благодаря быстрой реакции вся команда теперь чувствует себя уверенно перед важным событием.', 'Graças à reação rápida, toda a equipe agora se sente confiante antes do grande evento.'],
      ],
      glossary: [
        ['письмо', 'carta / e-mail', '/pʲɪsʲˈmo/'],
        ['расписание', 'agenda / horário', '/rəspʲɪˈsanʲɪjə/'],
        ['замена', 'substituição', '/zɐˈmʲenə/'],
        ['вежливо', 'educadamente', '/ˈvʲeʐlʲɪvə/'],
        ['детали', 'detalhes', '/dʲɪˈtalʲɪ/'],
        ['участники', 'participantes', '/ʊˈtɕæsʲnʲɪkʲɪ/'],
      ],
      questions: [
        {
          prompt: 'Qual imprevisto motivou o envio do e-mail detalhado ao parceiro?',
          options: [
            'O cancelamento da reserva da sala em Moscou',
            'Um conflito na agenda do palestrante principal por causa do voo',
            'A falta de interesse dos novos clientes',
            'A ausência de microfones no salão',
          ],
          correctIndex: 1,
          explanation: 'O texto informa que surgiu um problema com a agenda ("расписание") do palestrante principal devido ao voo remarcado.',
        },
        {
          prompt: 'Como podemos descrever a postura do narrador diante do problema?',
          options: [
            'Passiva, pois esperou o parceiro resolver tudo',
            'Impulsiva, pois cancelou o evento imediatamente',
            'Proativa e organizada, pois avaliou candidatos e propôs soluções claras',
            'Desinteressada, pois delegou a tarefa a Anna',
          ],
          correctIndex: 2,
          explanation: 'Ele pesquisou três substitutos, comparou experiências, montou um plano e apresentou opções claras ao parceiro.',
        },
        {
          prompt: 'No contexto da quinta frase, qual é o sentido do verbo "переносить"?',
          options: ['Adiar / remarcar', 'Traduzir', 'Carregar', 'Cancelar definitivamente'],
          correctIndex: 0,
          explanation: '"Переносить мероприятие" significa adiar ou remarcar o evento para outra data.',
        },
      ],
    },
    {
      level: 'B2',
      titleTarget: 'Карьера и поездки',
      titlePt: 'Carreira e viagens',
      sentences: [
        ['Мой старший брат Михаил работает ведущим инженером и часто ездит в служебные командировки в Санкт-Петербург.', 'Meu irmão mais velho Mikhail trabalha como engenheiro líder e viaja frequentemente a trabalho para São Petersburgo.'],
        ['В этот раз я поехал вместе с ним, чтобы лично встретиться с разработчиками и оценить реальный темп работы над платформой.', 'Desta vez fui junto com ele para me reunir pessoalmente com os desenvolvedores e avaliar o ritmo real de trabalho na plataforma.'],
        ['Ранним утром скоростной поезд «Сапсан» быстро доставил нас на Московский вокзал, где нас уже ждал наш петербургский коллега.', 'De manhã cedo, o trem de alta velocidade Sapsan nos levou rapidamente à Estação Moskovsky, onde nosso colega de Petersburgo já nos aguardava.'],
        ['Первую половину дня мы провели в переговорной комнате, разбирая сложные технические задачи и уточняя сроки следующего релиза.', 'Passamos a primeira metade do dia na sala de reuniões, analisando tarefas técnicas complexas e definindo os prazos do próximo lançamento.'],
        ['Несмотря на плотный график переговоров, нам всё же удалось выделить два свободных часа для спокойной прогулки по историческому центру.', 'Apesar da agenda apertada de negociações, conseguimos reservar duas horas livres para uma caminhada tranquila pelo centro histórico.'],
        ['Если бы не холодный осенний дождь и резкий ветер со стороны залива, мы бы гораздо дольше гуляли по Дворцовой набережной вдоль Невы.', 'Se não fosse a chuva fria de outono e o vento forte vindo da baía, teríamos passeado por muito mais tempo pela orla do Palácio ao longo do Neva.'],
        ['Поэтому мы зашли в небольшую кофейню на углу, заказали горячий эспрессо и продолжили разговор в тёплой обстановке.', 'Por isso, entramos em uma pequena cafeteria na esquina, pedimos espresso quente e continuamos a conversa em um ambiente acolhedor.'],
        ['Во время беседы Михаил заметил, насколько сильно изменилась наша профессиональная культура за последние пять лет.', 'Durante a conversa, Mikhail observou o quanto nossa cultura profissional mudou nos últimos cinco anos.'],
        ['Раньше считалось, что серьёзные управленческие решения требуют постоянного присутствия всех сотрудников в одном большом кабинете.', 'Antes acreditava-se que decisões gerenciais sérias exigiam a presença constante de todos os funcionários em uma mesma sala grande.'],
        ['Сегодня гибридный формат позволяет распределённым командам эффективно сотрудничать из разных городов без потери качества и скорости.', 'Hoje o formato híbrido permite que equipes distribuídas colaborem com eficiência de cidades diferentes sem perda de qualidade ou velocidade.'],
        ['Тем не менее, живые встречи по-прежнему незаменимы, когда нужно укрепить взаимное доверие между новыми партнёрами или разрешить спорные вопросы.', 'Ainda assim, encontros presenciais continuam insubstituíveis quando é preciso fortalecer a confiança mútua entre novos parceiros ou resolver questões delicadas.'],
        ['За обедом к нам присоединились двое молодых программистов, которые поделились свежими идеями по оптимизации серверной части.', 'No almoço juntaram-se a nós dois jovens programadores, que compartilharam ideias frescas para otimizar o servidor.'],
        ['Их энтузиазм показал мне, как важно слушать специалистов, работающих непосредственно с продуктом каждый день.', 'O entusiasmo deles me mostrou o quanto é importante ouvir os especialistas que trabalham diretamente com o produto todos os dias.'],
        ['На обратном пути в Москву я составил подробный список приоритетных задач и понял, что эта короткая поездка дала проекту мощный импульс.', 'Na volta para Moscou elaborei uma lista detalhada de tarefas prioritárias e percebi que essa viagem curta deu ao projeto um impulso poderoso.'],
        ['В итоге именно разумный баланс между дистанционной автономией и личным общением стал главным преимуществом нашей компании.', 'No fim das contas, justamente o equilíbrio sensato entre autonomia remota e contato pessoal tornou-se a principal vantagem da nossa empresa.'],
      ],
      glossary: [
        ['инженер', 'engenheiro', '/ɪnʐɨˈnʲer/'],
        ['командировка', 'viagem a trabalho', '/kəmənʲdʲɪˈrofkə/'],
        ['набережная', 'orla / cais', '/ˈnabʲɪrʲɪʐnəjə/'],
        ['сотрудничать', 'colaborar', '/sɐˈtrudnʲɪtɕɪtʲ/'],
        ['доверие', 'confiança', '/dɐˈvʲerʲɪjə/'],
        ['преимущество', 'vantagem', '/prʲɪɪˈmuɕːɪstvə/'],
      ],
      questions: [
        {
          prompt: 'Почему автору и Михаилу пришлось сократить прогулку по набережной?',
          options: [
            'Из-за опоздания поезда «Сапсан»',
            'Из-за внезапного звонка из Москвы',
            'Из-за холодного осеннего дождя и ветра',
            'Из-за закрытия вокзала на ремонт',
          ],
          correctIndex: 2,
          explanation: 'В тексте говорится: «Если бы не холодный осенний дождь и резкий ветер со стороны залива, мы бы гораздо дольше гуляли по Дворцовой набережной».',
        },
        {
          prompt: 'Какой вывод делает автор о сочетании удалённой работы и личных встреч?',
          options: [
            'Удалённый формат полностью заменяет живое общение',
            'Личные встречи полезны только для инженеров',
            'Командировки мешают качеству работы из разных городов',
            'Их разумный баланс укрепляет доверие и повышает эффективность',
          ],
          correctIndex: 3,
          explanation: 'Автор подчёркивает, что гибридный формат эффективен, но личные встречи незаменимы для доверия, и их баланс — главное преимущество.',
        },
        {
          prompt: 'Что означает слово «незаменимы» в одиннадцатом предложении?',
          options: [
            'Которые невозможно заменить чем-то другим',
            'Которые стоят слишком дорого',
            'Которые происходят крайне редко',
            'Которые требуют долгой подготовки',
          ],
          correctIndex: 0,
          explanation: 'Прилагательное «незаменимый» означает «такой, который нельзя заменить; крайне важный».',
        },
      ],
    },
    {
      level: 'C1',
      titleTarget: 'Итоги проекта',
      titlePt: 'Resultados do projeto',
      sentences: [
        ['Закончив многомесячный аналитический отчёт, наша междисциплинарная команда наконец представила итоговые результаты наблюдательному совету компании.', 'Tendo concluído o relatório analítico de vários meses, nossa equipe multidisciplinar finalmente apresentou os resultados finais ao conselho supervisor da empresa.'],
        ['Подготовка этой презентации потребовала не только точных финансовых расчётов, но и глубокого переосмысления всей прежней производственной стратегии.', 'A preparação desta apresentação exigiu não apenas cálculos financeiros precisos, mas também uma profunda reavaliação de toda a estratégia produtiva anterior.'],
        ['В течение целого года мы систематически анализировали, каким образом внедрение энергосберегающих технологий влияет на текущие операционные расходы.', 'Ao longo de um ano inteiro analisamos sistematicamente de que maneira a implementação de tecnologias economizadoras de energia impacta os custos operacionais correntes.'],
        ['Мы собрали данные с двенадцати региональных площадок, сравнили динамику потребления электроэнергии и провели серию интервью с техническими руководителями.', 'Coletamos dados de doze unidades regionais, comparamos a dinâmica de consumo elétrico e realizamos uma série de entrevistas com líderes técnicos.'],
        ['На первый взгляд скептикам казалось, что первоначальные капитальные инвестиции окажутся чрезмерными и непосильными для небольших региональных филиалов.', 'À primeira vista parecia aos céticos que os investimentos iniciais de capital se mostrariam excessivos e inviáveis para as pequenas filiais regionais.'],
        ['Более того, некоторые менеджеры опасались, что модернизация оборудования временно замедлит выполнение квартальных производственных планов.', 'Além disso, alguns gerentes temiam que a modernização dos equipamentos desacelerasse temporariamente o cumprimento dos planos trimestrais de produção.'],
        ['Однако детальное сравнительное исследование убедительно показало, что уже через восемнадцать месяцев накопленная экономия полностью компенсирует все затраты.', 'Contudo, o estudo comparativo detalhado demonstrou de forma convincente que já após dezoito meses a economia acumulada compensa integralmente todos os gastos.'],
        ['Во время официального заседания члены совета задавали острые и вполне обоснованные вопросы о возможных рисках при резком колебании цен на сырьё.', 'Durante a sessão oficial, os membros do conselho fizeram perguntas incisivas e plenamente justificadas sobre possíveis riscos diante da oscilação brusca dos preços de matéria-prima.'],
        ['Анна спокойно привела три математически просчитанных сценария развития событий и продемонстрировала устойчивость модели даже при неблагоприятном прогнозе.', 'Anna apresentou com tranquilidade três cenários matematicamente calculados e demonstrou a resiliência do modelo mesmo sob uma previsão desfavorável.'],
        ['Отдельное внимание она уделила программе переквалификации сотрудников, чтобы технический персонал уверенно освоил новые цифровые системы контроля.', 'Ela dedicou atenção especial ao programa de requalificação dos colaboradores, para que a equipe técnica dominasse com segurança os novos sistemas digitais de controle.'],
        ['Председатель совета особо отметил, что убедительность наших аргументов опиралась на прозрачную методологию, открытые расчёты и проверенные факты.', 'O presidente do conselho destacou especialmente que a força persuasiva dos nossos argumentos se apoiava em metodologia transparente, cálculos abertos e fatos verificados.'],
        ['После короткого, но содержательного обсуждения совет единогласно утвердил план поэтапного перехода всех подразделений на новые экологические стандарты.', 'Após discussão breve, porém densa, o conselho aprovou por unanimidade o plano de transição gradual de todas as unidades para os novos padrões ambientais.'],
        ['Мы, в свою очередь, полностью согласились с конструктивными замечаниями независимых экспертов относительно реалистичных сроков обучения персонала.', 'Nós, por nossa vez, concordamos plenamente com as observações construtivas dos especialistas independentes quanto aos prazos realistas de capacitação da equipe.'],
        ['Кроме того, для координации работы между центральным офисом и регионами было решено создать ежемесячный комитет по контролю качества.', 'Além disso, para coordenar o trabalho entre o escritório central e as regiões, decidiu-se criar um comitê mensal de controle de qualidade.'],
        ['Каждый руководитель филиала получил чёткие показатели эффективности, которые позволят объективно отслеживать прогресс без излишней бюрократии.', 'Cada gerente de filial recebeu indicadores claros de desempenho, que permitirão acompanhar o progresso objetivamente sem burocracia excessiva.'],
        ['Особое внимание в обновлённом регламенте уделили открытой обратной связи от инженеров на местах, поскольку именно они первыми замечают технические сбои.', 'Atenção especial no regulamento atualizado foi dada ao feedback aberto dos engenheiros em campo, pois são justamente eles que percebem primeiro as falhas técnicas.'],
        ['В течение первого полугодия результаты пилотного запуска будут публиковаться на внутреннем портале компании, чтобы все подразделения могли обмениваться опытом.', 'Durante o primeiro semestre, os resultados do lançamento piloto serão publicados no portal interno da empresa, para que todas as divisões possam trocar experiências.'],
        ['Такая открытость заметно снизила напряжение среди сотрудников, которые раньше сомневались в необходимости столь масштабных перемен.', 'Essa abertura reduziu visivelmente a tensão entre os colaboradores, que antes duvidavam da necessidade de mudanças tão amplas.'],
        ['Теперь перед нами стоит ответственная задача превратить одобренные аналитические выводы в конкретные управленческие шаги на ближайший квартал.', 'Agora temos diante de nós a tarefa responsável de transformar as conclusões analíticas aprovadas em passos gerenciais concretos para o próximo trimestre.'],
        ['Успех этого сложного этапа наглядно доказал, что системный подход способен гармонично объединить экономическую выгоду и долгосрочную ответственность.', 'O sucesso desta etapa complexa provou claramente que uma abordagem sistêmica é capaz de unir harmonicamente benefício econômico e responsabilidade de longo prazo.'],
        ['В конечном счёте именно способность команды слушать критику, опираться на факты и сохранять стратегическое единство определила положительный исход всего проекта.', 'Em última análise, foi justamente a capacidade da equipe de ouvir críticas, apoiar-se em fatos e manter unidade estratégica que determinou o desfecho positivo de todo o projeto.'],
      ],
      glossary: [
        ['отчёт', 'relatório', '/ɐtˈtɕɵt/'],
        ['переосмысление', 'reavaliação / ressignificação', '/pʲɪrʲɪɐsmɨˈslʲenʲɪjə/'],
        ['устойчивость', 'resiliência / estabilidade', '/ʊˈstojtɕɪvəsʲtʲ/'],
        ['единогласно', 'por unanimidade', '/jɪdʲɪnɐˈɡlasnə/'],
        ['выводы', 'conclusões', '/ˈvɨvədɨ/'],
        ['подход', 'abordagem', '/pɐtˈxot/'],
      ],
      questions: [
        {
          prompt: 'Что доказало сравнительное исследование относительно первоначальных инвестиций?',
          options: [
            'Что они никогда не окупятся в региональных филиалах',
            'Что экономия компенсирует затраты через восемнадцать месяцев',
            'Что совет должен отложить проект на пять лет',
            'Что цены на сырьё не влияют на модель',
          ],
          correctIndex: 1,
          explanation: 'В тексте указано, что «уже через восемнадцать месяцев накопленная экономия полностью компенсирует все затраты».',
        },
        {
          prompt: 'Почему совет единогласно одобрил план перехода на новые стандарты?',
          options: [
            'Потому что команда избегала обсуждения рисков',
            'Потому что обучение персонала уже завершилось заранее',
            'Потому что презентация опиралась на прозрачную методологию и сценарии устойчивости',
            'Потому что председатель запретил задавать вопросы',
          ],
          correctIndex: 2,
          explanation: 'Председатель подчеркнул прозрачную методологию и проверенные факты, а Анна показала три сценария устойчивости.',
        },
        {
          prompt: 'Каково значение слова «поэтапного» в двенадцатом предложении?',
          options: [
            'Мгновенного и внезапного',
            'Временного и необязательного',
            'Скрытого от сотрудников',
            'Постепенного, разделённого на этапы',
          ],
          correctIndex: 3,
          explanation: '«Поэтапный» означает осуществляемый последовательно, шаг за шагом (по этапам).',
        },
      ],
    },
  ]),

  // =========================================================================
  // 2. JAPANESE (ja)
  // =========================================================================
  buildBook('ja', '東京の一週間', 'Cinco capítulos progressivos (N5–N1) em Tóquio e Osaka', [
    {
      level: 'A1',
      titleTarget: '朝のカフェ',
      titlePt: 'Café da manhã',
      sentences: [
        ['私の名前はさくらです。東京に住んでいます。', 'Meu nome é Sakura. Eu moro em Tóquio.'],
        ['毎朝、駅の前の小さいカフェでコーヒーを飲みます。', 'Todas as manhãs tomo café em uma pequena cafeteria em frente à estação.'],
        ['それから、おいしいパンも食べます。', 'Depois, também como um pão gostoso.'],
        ['今日は大学の図書館で日本語を勉強しています。', 'Hoje estou estudando japonês na biblioteca da universidade.'],
        ['友達の健太さんも一緒に来ます。', 'Meu amigo Kenta também vem junto.'],
        ['午後は二人で公園を歩きます。', 'À tarde nós dois caminhamos pelo parque.'],
      ],
      glossary: [
        ['駅', 'estação', '/eki/'],
        ['毎朝', 'todas as manhãs', '/maiasa/'],
        ['図書館', 'biblioteca', '/toɕokaɴ/'],
        ['友達', 'amigo', '/tomodatɕi/'],
        ['公園', 'parque', '/koːeɴ/'],
      ],
      questions: [
        {
          prompt: 'Onde Sakura toma café todas as manhãs?',
          options: [
            'Na biblioteca da universidade',
            'Em uma pequena cafeteria em frente à estação',
            'Dentro do parque',
            'Em casa com Kenta',
          ],
          correctIndex: 1,
          explanation: 'A segunda frase diz "駅の前の小さいカフェでコーヒーを飲みます".',
        },
        {
          prompt: 'O que podemos concluir sobre a tarde de Sakura?',
          options: [
            'Ela vai passar um tempo ao ar livre com seu amigo',
            'Ela vai estudar sozinha até a noite',
            'Ela vai viajar para outra cidade',
            'Ela vai trabalhar no café',
          ],
          correctIndex: 0,
          explanation: 'Ela e Kenta vão caminhar juntos pelo parque à tarde ("二人で公園を歩きます").',
        },
        {
          prompt: 'Qual é o significado da palavra "一緒" (いっしょ) na quinta frase?',
          options: ['Sozinho', 'Depressa', 'Junto / juntos', 'Longe'],
          correctIndex: 2,
          explanation: '"一緒に" (issho ni) significa "junto(s)".',
        },
      ],
    },
    {
      level: 'A2',
      titleTarget: '京都への旅',
      titlePt: 'Viagem para Kyoto',
      sentences: [
        ['先週の土曜日、私は健太さんと新幹線で京都へ行きました。', 'No sábado passado, fui para Kyoto de trem-bala com o Kenta.'],
        ['駅に着いてから、まず地図を見てバスに乗りました。', 'Depois de chegar à estação, primeiro olhamos o mapa e pegamos o ônibus.'],
        ['道が少し分かりにくかったので、親切な人に聞きました。', 'Como o caminho era um pouco difícil de entender, perguntamos a uma pessoa gentil.'],
        ['古いお寺の庭はとても静かで、紅葉がきれいでした。', 'O jardim do templo antigo era muito silencioso, e as folhas de outono estavam lindas.'],
        ['昼ご飯に温かいそばを食べて、家族にお土産も買いました。', 'No almoço comemos soba quente e também compramos lembrancinhas para a família.'],
        ['夕方、ホテルへ帰る前に、きれいな絵葉書を二枚書きました。', 'No fim da tarde, antes de voltar ao hotel, escrevi dois cartões-postais bonitos.'],
        ['昨日の日本語のテストはあまり難しくなかったですから、本当に安心しました。', 'A prova de japonês de ontem não foi muito difícil, então fiquei realmente aliviada.'],
      ],
      glossary: [
        ['新幹線', 'trem-bala (Shinkansen)', '/ɕiŋkaɴseɴ/'],
        ['親切', 'gentil / atencioso', '/ɕiɴsetsu/'],
        ['お寺', 'templo budista', '/otera/'],
        ['お土産', 'lembrancinha / souvenir', '/omijage/'],
        ['難しい', 'difícil', '/muzukasii/'],
      ],
      questions: [
        {
          prompt: 'Como Sakura e Kenta chegaram até Kyoto?',
          options: ['De avião', 'De trem-bala (Shinkansen)', 'De carro alugado', 'De bicicleta'],
          correctIndex: 1,
          explanation: 'O texto afirma: "新幹線で京都へ行きました" (fomos para Kyoto de Shinkansen).',
        },
        {
          prompt: 'Em que época do ano provavelmente aconteceu a viagem?',
          options: [
            'No verão, por causa da praia',
            'Na primavera, por causa da neve',
            'No inverno, por causa do vento gelado',
            'No outono, por causa das folhas coloridas no jardim do templo',
          ],
          correctIndex: 3,
          explanation: 'A menção a "紅葉" (kouyou, folhagem de outono) indica a estação do outono.',
        },
        {
          prompt: 'O que significa "安心しました" na última frase?',
          options: ['Fiquei aliviada', 'Fiquei preocupada', 'Fiquei atrasada', 'Fiquei cansada'],
          correctIndex: 0,
          explanation: '"安心する" (anshin suru) significa sentir alívio / ficar tranquilo.',
        },
      ],
    },
    {
      level: 'B1',
      titleTarget: '新しい経験',
      titlePt: 'Nova experiência',
      sentences: [
        ['去年、私は会社の研修で初めて北海道へ行ったことがあります。', 'No ano passado, tive a experiência de ir a Hokkaido pela primeira vez para um treinamento da empresa.'],
        ['東京とは違って、空気がとても澄んでいて、道も驚くほど広かったです。', 'Diferente de Tóquio, o ar era muito puro e as ruas também eram surpreendentemente largas.'],
        ['初日は少し緊張していましたが、現地のチームが笑顔で温かく迎えてくれました。', 'No primeiro dia eu estava um pouco tensa, mas a equipe local me recebeu calorosamente com sorrisos.'],
        ['会議室のドアが開いていますから、どうぞ入ってくださいと先輩が優しく言いました。', 'Um colega sênior disse gentilmente: "A porta da sala de reunião está aberta, por favor entre."'],
        ['午後の会議では、新しいサービスの改善点について活発に意見を交換しました。', 'Na reunião da tarde, trocamos opiniões ativamente sobre os pontos de melhoria do novo serviço.'],
        ['私は前の晩に準備してきた資料を見せながら、自分の考えを丁寧に説明しました。', 'Enquanto mostrava os materiais que havia preparado na noite anterior, expliquei minhas ideias com cuidado.'],
        ['最初は言葉に詰まることもありましたが、皆がメモを取りながら最後まで真剣に聞いてくれました。', 'No início houve momentos em que travei nas palavras, mas todos ouviram com seriedade até o fim fazendo anotações.'],
        ['会議の後で、支店長から「分かりやすい発表だったよ」と褒められて、とても嬉しかったです。', 'Depois da reunião, fiquei muito feliz ao ser elogiada pelo gerente da filial: "Foi uma apresentação fácil de entender."'],
        ['夜は同僚たちと一緒に地元の海鮮料理を食べながら、地域の働き方について語り合いました。', 'À noite, comendo frutos do mar locais com os colegas, conversamos sobre o estilo de trabalho da região.'],
        ['この一週間の出張のおかげで、人前で話す自信が少しついたと思います。', 'Graças a essa viagem de negócios de uma semana, acho que ganhei um pouco de confiança para falar em público.'],
      ],
      glossary: [
        ['経験', 'experiência', '/keikeɴ/'],
        ['研修', 'treinamento', '/keɴɕuː/'],
        ['会議室', 'sala de reunião', '/kaigisitsu/'],
        ['意見', 'opinião', '/ikeɴ/'],
        ['資料', 'materiais / documentos', '/ɕirjoː/'],
        ['自信', 'autoconfiança', '/dʑiɕiɴ/'],
      ],
      questions: [
        {
          prompt: 'Qual foi o motivo da viagem de Sakura para Hokkaido?',
          options: [
            'Férias com a família',
            'Um casamento de um amigo',
            'Um treinamento da empresa',
            'Uma prova da universidade',
          ],
          correctIndex: 2,
          explanation: 'A primeira frase explica que ela foi "会社の研修で" (para um treinamento da empresa).',
        },
        {
          prompt: 'Por que Sakura ganhou mais confiança ao final da viagem?',
          options: [
            'Porque não precisou falar nada na reunião',
            'Porque a equipe local ouviu com atenção e o gerente elogiou sua clareza',
            'Porque ela cancelou a apresentação da tarde',
            'Porque voltou para Tóquio no mesmo dia',
          ],
          correctIndex: 1,
          explanation: 'Mesmo nervosa no início, todos ouviram até o fim e o gerente elogiou a apresentação.',
        },
        {
          prompt: 'O que significa a expressão "意見を交換しました"?',
          options: [
            'Trocamos opiniões',
            'Escondemos nossas opiniões',
            'Cancelamos o debate',
            'Escrevemos uma carta',
          ],
          correctIndex: 0,
          explanation: '"意見" (opinião) + "交換する" (trocar/intercambiar) significa trocar opiniões.',
        },
      ],
    },
    {
      level: 'B2',
      titleTarget: '会社での会話',
      titlePt: 'Conversa na empresa',
      sentences: [
        ['月曜日の午後、私は大阪支社との重要な打ち合わせを控えていました。', 'Na segunda-feira à tarde, eu tinha uma reunião importante marcada com a filial de Osaka.'],
        ['この打ち合わせでは、来月から始まる全国キャンペーンの最終スケジュールを決定する予定でした。', 'Nessa reunião, estava previsto decidir o cronograma final da campanha nacional que começa no mês que vem.'],
        ['ところが、季節外れの台風の影響で朝から新幹線のダイヤが大幅に乱れてしまいました。', 'No entanto, devido à influência de um tufão fora de época, os horários do trem-bala ficaram severamente desregulados desde a manhã.'],
        ['大阪から東京へ向かう予定だった担当者が途中の駅で足止めされたという連絡が入り、社内は一瞬慌ただしくなりました。', 'Chegou a notícia de que o responsável que viria de Osaka para Tóquio havia ficado retido em uma estação no meio do caminho, e o escritório ficou agitado por um instante.'],
        ['私はすぐに直属の上司に連絡し、「社長はもうお帰りになりましたか」と丁寧な敬語で確認しました。', 'Contatei imediatamente meu superior direto e confirmei com linguagem honorífica educada: "O presidente já foi para casa?"'],
        ['上司によると、社長は午後の会議に備えてまだ役員室に残っているとのことでしたので、少し安心しました。', 'Segundo meu superior, o presidente ainda permanecia na sala da diretoria preparando-se para a reunião da tarde, então fiquei um pouco mais aliviada.'],
        ['そこで私は「駅に着いたら、すぐメッセージを送ってください」と大阪の担当者に伝え、移動状況をこまめに把握するようにしました。', 'Então avisei ao responsável de Osaka: "Quando chegar à estação, mande uma mensagem logo", passando a acompanhar seu deslocamento de perto.'],
        ['同時に、対面での集合が難しい場合に備えて、オンライン会議のリンクと共有画面のテストも事前に準備しておきました。', 'Ao mesmo tempo, prevenindo o caso de ser difícil reunir todos presencialmente, deixei preparado com antecedência um link de reunião online e o teste de compartilhamento de tela.'],
        ['三十分後、大阪の担当者が無事に東京駅へ到着したという連絡が入り、会議室の全員がほっと胸をなでおろしました。', 'Trinta minutos depois, chegou a notícia de que o responsável de Osaka havia chegado em segurança à estação de Tóquio, e todos na sala respiraram aliviados.'],
        ['予定より十五分ほど遅れて始まった会議でしたが、事前に配布しておいた資料のおかげで議論は驚くほど順調に進みました。', 'A reunião começou cerca de quinze minutos depois do previsto, mas graças aos materiais distribuídos antes, a discussão avançou surpreendentemente bem.'],
        ['特に予算配分や広告の表現については、両支社の意見が早い段階で一致し、合意形成に時間がかかりませんでした。', 'Especialmente sobre alocação de orçamento e linguagem dos anúncios, as opiniões das duas filiais convergiram cedo, não levando tempo para formar consenso.'],
        ['社長は最後に「危機の時こそ、冷静な判断と迅速な連携が大切だ」とチーム全体の対応を高く評価してくださいました。', 'Ao final, o presidente elogiou muito a resposta de toda a equipe: "Justamente em momentos de crise, julgamento calmo e coordenação rápida são essenciais."'],
        ['私はこの経験を通じて、予期せぬトラブルに対して常に複数の選択肢を用意しておく重要性を改めて深く学びました。', 'Por meio dessa experiência, aprendi novamente de forma profunda a importância de manter sempre múltiplas alternativas preparadas para imprevistos.'],
      ],
      glossary: [
        ['打ち合わせ', 'reunião / alinhamento', '/utɕiawase/'],
        ['社長', 'presidente da empresa', '/ɕatɕoː/'],
        ['到着', 'chegada', '/toːtɕaku/'],
        ['連携', 'coordenação / cooperação', '/reŋkei/'],
        ['選択肢', 'alternativas / opções', '/seɴtakuɕi/'],
      ],
      questions: [
        {
          prompt: '新幹線のダイヤが乱れた直接の原因は何でしたか。',
          options: [
            '大阪支社のシステム障害',
            '季節外れの台風の影響',
            '駅での点検作業',
            '社長の急な出張',
          ],
          correctIndex: 1,
          explanation: '本文には「季節外れの台風の影響で朝から新幹線のダイヤが大幅に乱れてしまいました」と明記されています。',
        },
        {
          prompt: 'オンライン会議のリンクを準備したことから、語り手のどのような姿勢が分かりますか。',
          options: [
            '対面会議を中止したいと考えていた',
            '大阪の担当者の到着を待つつもりがなかった',
            '資料を共有するのを忘れていた',
            '不測の事態に備えて先手を打つ危機管理能力がある',
          ],
          correctIndex: 3,
          explanation: '対面が難しい場合に備えて代替手段を用意しており、冷静で先見的な対応と言えます。',
        },
        {
          prompt: '「迅速な連携」の「迅速」に最も近い意味はどれですか。',
          options: [
            '素早く手際がよいこと',
            '非常に遅いこと',
            '秘密にすること',
            '形式にこだわること',
          ],
          correctIndex: 0,
          explanation: '「迅速（じんそく）」は、物事の進み方が非常に速く、対応が素早いことを意味します。',
        },
      ],
    },
    {
      level: 'C1',
      titleTarget: '未来への提案',
      titlePt: 'Proposta para o futuro',
      sentences: [
        ['悪天候にもかかわらず、東京で開かれた国際会議は予定通り無事に開催され、国内外から多くの専門家が参加した。', 'Apesar do mau tempo, a conferência internacional realizada em Tóquio ocorreu sem imprevistos conforme planejado, com participação de muitos especialistas do país e do exterior.'],
        ['今回の主な議題は、今後五年間の環境負荷の削減と老朽化したデジタル基盤の全面的な刷新であった。', 'O principal tema desta vez era a redução do impacto ambiental e a renovação completa da infraestrutura digital envelhecida para os próximos cinco anos.'],
        ['しかし、近年の急激な物価高騰と予算の制約により、従来の計画をそのまま維持することは極めて困難になっていた。', 'Contudo, devido à recente alta acentuada dos preços e às restrições orçamentárias, havia se tornado extremamente difícil manter o plano original tal como estava.'],
        ['会議の冒頭、企画部長は「限られた資源を最大限に活かすため、現行の計画を根本から見直さざるを得ない」と率直に述べた。', 'Na abertura da reunião, o diretor de planejamento declarou com franqueza: "Para aproveitar ao máximo os recursos limitados, somos obrigados a revisar o plano atual pela raiz."'],
        ['これに対し、若手メンバーからは高額な外部委託を減らし、社内の技術力を段階的に育成すべきだという建設的な提案が相次いだ。', 'Em resposta, sucederam-se propostas construtivas de membros mais jovens defendendo reduzir a terceirização cara e cultivar gradualmente a capacidade técnica interna.'],
        ['彼らはさらに、他部門とのデータ共有を標準化することで重複作業を省き、年間運用費を二割近く圧縮できる試算を示した。', 'Eles apresentaram ainda uma estimativa mostrando que, ao padronizar o compartilhamento de dados entre setores, seria possível eliminar retrabalho e reduzir quase vinte por cento do custo operacional anual.'],
        ['一方で、短期的な収益性を重視する投資家の期待との均衡をいかに保つかという慎重な意見も金融部門から出された。', 'Por outro lado, também surgiram do setor financeiro opiniões cautelosas sobre como manter o equilíbrio com as expectativas de investidores que priorizam rentabilidade de curto prazo.'],
        ['また、急ピッチのシステム移行が現場の業務に過度な負担をかけないよう、十分な移行期間と研修体制を設けるべきだという指摘もあった。', 'Houve também a observação de que, para uma migração acelerada não sobrecarregar a operação diária, seria preciso estabelecer período de transição e capacitação adequados.'],
        ['白熱した議論の末、私たちは初期投資を最小限に抑えつつ、効果測定の客観的指標を四半期ごとに公開する折衷案をまとめた。', 'Após um debate acalorado, consolidamos uma proposta conciliatória que contém o investimento inicial ao mínimo e divulga indicadores objetivos de eficácia a cada trimestre.'],
        ['透明性の高い情報開示を徹底することで、社内外の信頼を損なうことなく構造改革を着実に進められるという現実的な判断だった。', 'Foi uma decisão realista baseada na ideia de que, ao garantir ampla transparência, seria possível avançar de forma sólida na reforma estrutural sem abalar a confiança interna e externa.'],
        ['さらに、成果が確認された段階で次の投資枠を解放する段階的承認プロセスを導入したことで、慎重派の懸念も和らいだ。', 'Além disso, a introdução de um processo de aprovação por etapas — liberando novos recursos apenas após comprovação de resultados — amenizou as preocupações dos mais cautelosos.'],
        ['最終的に、この修正案は出席者全員の全会一致で承認され、来月からパイロット事業として始動することが正式に決まった。', 'Por fim, essa proposta revisada foi aprovada por unanimidade por todos os presentes, decidindo-se oficialmente que começará no próximo mês como projeto-piloto.'],
        ['会議後、各部門の責任者は具体的な実行計画の細部を詰め、初回の進捗確認会を三週間後に設定した。', 'Após a reunião, os responsáveis de cada setor ajustaram os detalhes do plano de execução concreto e marcaram a primeira reunião de acompanhamento para daqui a três semanas.'],
        ['こうして長時間の議論は、単なる理念の共有にとどまらず、測定可能な責任体制を伴う実践的な合意へと結実したのである。', 'Assim, o longo debate não se limitou a compartilhar ideais, mas frutificou em um acordo prático acompanhado de um sistema mensurável de responsabilidades.'],
        ['変化の激しい時代において、既存の枠組みに固執せず柔軟に軌道修正できる組織こそが長期的に生き残るのだと私は確信した。', 'Convenci-me de que, em uma era de mudanças intensas, apenas organizações capazes de corrigir a rota com flexibilidade, sem se apegar a estruturas rígidas, sobrevivem no longo prazo.'],
      ],
      glossary: [
        ['悪天候', 'mau tempo', '/akuteɴkoː/'],
        ['見直す', 'revisar / reavaliar', '/minaosu/'],
        ['折衷案', 'proposta conciliatória', '/settɕuːaɴ/'],
        ['透明性', 'transparência', '/toːmeiseː/'],
        ['全会一致', 'unanimidade', '/zeŋkaiittɕi/'],
        ['軌道修正', 'correção de rota', '/kidoːɕuːseː/'],
      ],
      questions: [
        {
          prompt: '従来の計画を見直す必要が生じた主な理由は何ですか。',
          options: [
            '国際会議が中止になったから',
            '物価高騰と予算の制約があるため',
            '若手メンバーが会議を欠席したから',
            'デジタル基盤がすでに完成していたから',
          ],
          correctIndex: 1,
          explanation: '本文には「急激な物価高騰と予算の制約により、従来の計画をそのまま維持することは極めて困難になっていた」と述べられています。',
        },
        {
          prompt: 'まとめられた折衷案は、どのような二つの要請を両立させようとしていますか。',
          options: [
            '会議の短縮と海外支社の閉鎖',
            '外部委託の拡大と完全な秘密主義',
            '初期投資の抑制と透明性による信頼の維持',
            '環境対策の中止と短期利益のみの追求',
          ],
          correctIndex: 2,
          explanation: '初期投資を抑えつつ、四半期ごとの指標公開によって透明性と信頼を保つ点が両立の工夫です。',
        },
        {
          prompt: '最終文の「固執せず」が表す意味として最も適切なものはどれですか。',
          options: [
            '無理やりにでも守り続けること',
            '完全に無視して忘れること',
            '他社にすべて任せること',
            '柔軟に手放し、こだわらないこと',
          ],
          correctIndex: 3,
          explanation: '「固執（こしつ）する」は自分の考えや古い枠組みに頑なにこだわる意味で、「固執せず」はその否定です。',
        },
      ],
    },
  ]),

  // =========================================================================
  // 3. SIMPLIFIED CHINESE (zh)
  // =========================================================================
  buildBook('zh', '北京的一天', 'Cinco capítulos progressivos (HSK 1–6) em Pequim e Taipei', [
    {
      level: 'A1',
      titleTarget: '书店与咖啡',
      titlePt: 'Livraria e café',
      sentences: [
        ['今天上午天气很好，我和好朋友小美一起坐车去市中心。', 'Hoje de manhã o tempo está muito bom, e eu e minha boa amiga Xiaomei fomos juntas ao centro de ônibus.'],
        ['我们在一家安静的书店买了两本很有意思的中文书。', 'Compramos dois livros de chinês muito interessantes em uma livraria tranquila.'],
        ['书店旁边有一家小咖啡馆，那里的花茶也非常好喝。', 'Ao lado da livraria há uma pequena cafeteria, onde o chá floral também é muito gostoso.'],
        ['我喝了一杯热茶，小美吃了一块水果蛋糕，我们聊得很开心。', 'Eu tomei uma xícara de chá quente e Xiaomei comeu um pedaço de bolo de frutas; conversamos muito felizes.'],
        ['我今天下午没有时间去银行，明天早上再去吧。', 'Hoje à tarde não tenho tempo de ir ao banco; vou amanhã de manhã.'],
      ],
      glossary: [
        ['书店', 'livraria', '/ʂūdiàn/'],
        ['安静', 'tranquilo', '/ānjìng/'],
        ['旁边', 'ao lado', '/pángbiān/'],
        ['热茶', 'chá quente', '/rèchá/'],
        ['银行', 'banco', '/yínháng/'],
      ],
      questions: [
        {
          prompt: 'O que a narradora e Xiaomei compraram na livraria?',
          options: [
            'Dois livros de chinês',
            'Dois cafés quentes',
            'Um mapa do centro',
            'Um pedaço de bolo',
          ],
          correctIndex: 0,
          explanation: 'O texto diz "买了两本很有意思的中文书" (compramos dois livros de chinês muito interessantes).',
        },
        {
          prompt: 'Por que a narradora vai ao banco somente amanhã?',
          options: [
            'Porque o banco está fechado hoje',
            'Porque não tem tempo hoje à tarde',
            'Porque esqueceu o dinheiro em casa',
            'Porque Xiaomei não quer ir',
          ],
          correctIndex: 1,
          explanation: 'Ela afirma: "我今天下午没有时间去银行" (hoje à tarde não tenho tempo de ir ao banco).',
        },
        {
          prompt: 'Qual é o significado da palavra "旁边" na terceira frase?',
          options: ['Em frente', 'Longe', 'Ao lado', 'Dentro'],
          correctIndex: 2,
          explanation: '"旁边" (pángbiān) significa "ao lado".',
        },
      ],
    },
    {
      level: 'A2',
      titleTarget: '坐地铁去机场',
      titlePt: 'De metrô ao aeroporto',
      sentences: [
        ['昨天晚上我看了一部很有意思的中国电影，所以睡得比平时晚了一点儿。', 'Ontem à noite assisti a um filme chinês muito interessante, por isso dormi um pouco mais tarde do que o habitual.'],
        ['今天早上七点我起床的时候，窗外已经开始下小雨了，空气有点儿凉。', 'Hoje de manhã, quando acordei às sete, já tinha começado a garoar lá fora e o ar estava um pouco fresco.'],
        ['因为上午十点我要去机场接一位从台北来的老朋友，所以我很快收拾好了背包。', 'Como às dez da manhã preciso ir ao aeroporto buscar um velho amigo de Taipei, arrumei minha mochila rapidamente.'],
        ['雨天路上的出租车和私家车特别多，坐地铁比坐公共汽车快得多，也不会堵车。', 'Em dias de chuva há muitos táxis e carros particulares na rua; ir de metrô é muito mais rápido do que de ônibus e não pega trânsito.'],
        ['结果我九点半就顺利到了机场，还在咖啡店买了两杯热拿铁，一边看新闻一边等他。', 'No fim, cheguei ao aeroporto sem problemas já às nove e meia e ainda comprei dois lattes quentes na cafeteria, esperando-o enquanto lia notícias.'],
      ],
      glossary: [
        ['电影', 'filme', '/diànyǐng/'],
        ['机场', 'aeroporto', '/jīchǎng/'],
        ['地铁', 'metrô', '/dìtiě/'],
        ['公共汽车', 'ônibus', '/gōnggòng qìchē/'],
        ['堵车', 'engarrafamento', '/dǔchē/'],
      ],
      questions: [
        {
          prompt: 'Quem o narrador foi buscar no aeroporto?',
          options: [
            'Sua irmã mais nova',
            'Um colega de escritório',
            'Um velho amigo vindo de Taipei',
            'Sua professora de chinês',
          ],
          correctIndex: 2,
          explanation: 'O texto menciona "接一位从台北来的老朋友" (buscar um velho amigo vindo de Taipei).',
        },
        {
          prompt: 'Por que o narrador escolheu ir de metrô em vez de ônibus?',
          options: [
            'Porque estava chovendo e o metrô evita o trânsito e é mais rápido',
            'Porque o metrô é gratuito quando chove',
            'Porque o ônibus não vai até o centro',
            'Porque o aeroporto fica dentro da estação de metrô',
          ],
          correctIndex: 0,
          explanation: 'Ele explica que em dia de chuva há muitos carros, e o metrô é bem mais rápido e sem congestionamento.',
        },
        {
          prompt: 'O que significa "堵车" na quarta frase?',
          options: ['Fazer compras', 'Comprar bilhete', 'Chegar atrasado', 'Engarrafamento / trânsito parado'],
          correctIndex: 3,
          explanation: '"堵车" (dǔchē) significa trânsito congestionado / engarrafamento.',
        },
      ],
    },
    {
      level: 'B1',
      titleTarget: '整理行李',
      titlePt: 'Organizando a bagagem',
      sentences: [
        ['这次去南方出差的时间比较长，需要拜访三家合作公司，所以我提前一天就开始认真整理行李。', 'Desta vez a viagem a trabalho para o sul é mais longa, precisando visitar três empresas parceiras, então comecei a arrumar a bagagem com atenção um dia antes.'],
        ['细心的同事提醒我说：“请把你的护照、身份证和登机牌放在桌子上，免得明天早上慌慌张张地找不到。”', 'Um colega atencioso me lembrou: "Por favor, coloque seu passaporte, documento e cartão de embarque na mesa, para não perder na correria amanhã cedo."'],
        ['我觉得他的建议很有道理，于是把所有重要文件和合同副本都放进了一个透明的文件夹里。', 'Achei o conselho dele muito sensato, então coloquei todos os documentos importantes e cópias de contratos dentro de uma pasta transparente.'],
        ['第二天清晨，我们提前两个小时顺利到达了出发大厅，大厅里人山人海，到处都是拖着箱子的旅客。', 'Na madrugada seguinte, chegamos sem problemas com duas horas de antecedência ao saguão de embarque, que estava lotado de passageiros puxando malas.'],
        ['办理完托运手续以后，我们想先确认一下登机口的位置，再去买点儿早饭。', 'Depois de despachar a bagagem, quisemos confirmar primeiro a localização do portão de embarque antes de comprar café da manhã.'],
        ['不过，电子屏幕上的字写得很小，灯光又有点暗，我站在远处实在看不清楚具体信息。', 'Porém, as letras no painel eletrônico estavam bem pequenas e a luz um pouco fraca, então de longe eu realmente não conseguia ver os detalhes com clareza.'],
        ['幸好一位穿着制服的工作人员热情地走过来帮忙，不但指出了正确的方向，还告诉我们登机时间提前了十分钟。', 'Por sorte, um funcionário uniformizado se aproximou gentilmente para ajudar; não só indicou a direção correta, como avisou que o embarque fora adiantado em dez minutos.'],
        ['我们连忙向他道谢，迅速买好三明治和豆浆，然后不慌不忙地走向安检通道，心里觉得踏实多了。', 'Agradecemos rapidamente a ele, compramos sanduíches e leite de soja depressa e seguimos com calma para a inspeção de segurança, sentindo-nos muito mais tranquilos.'],
      ],
      glossary: [
        ['护照', 'passaporte', '/hùzhào/'],
        ['登机牌', 'cartão de embarque', '/dēngjīpái/'],
        ['清楚', 'claro / nítido', '/qīngchu/'],
        ['工作人员', 'funcionário / equipe', '/gōngzuò rényuán/'],
        ['安检', 'inspeção de segurança', '/ānjiǎn/'],
        ['踏实', 'tranquilo / seguro', '/tāshi/'],
      ],
      questions: [
        {
          prompt: 'O que o narrador fez para não perder seus documentos antes da viagem?',
          options: [
            'Deixou tudo no carro do colega',
            'Colocou todos em uma pasta transparente',
            'Mandou fotos dos documentos por correio',
            'Pediu ao funcionário do aeroporto para guardar',
          ],
          correctIndex: 1,
          explanation: 'Ele colocou os documentos importantes e contratos em uma pasta transparente seguindo o conselho do colega.',
        },
        {
          prompt: 'Por que a ajuda do funcionário do aeroporto foi decisiva?',
          options: [
            'Porque ele carregou as malas pesadas',
            'Porque ele imprimiu um novo passaporte',
            'Porque além de mostrar o portão, avisou que o embarque fora adiantado',
            'Porque o painel eletrônico estava desligado',
          ],
          correctIndex: 2,
          explanation: 'Sem esse aviso, poderiam se atrasar, pois o embarque havia sido adiantado em dez minutos.',
        },
        {
          prompt: 'Na quarta frase, o que significa a expressão idiomática "人山人海"?',
          options: [
            'Uma multidão enorme',
            'Um lugar vazio e silencioso',
            'Uma paisagem de montanhas e mar',
            'Um dia de chuva forte',
          ],
          correctIndex: 0,
          explanation: '"人山人海" (literalmente "montanhas e mares de gente") significa um lugar lotado de pessoas.',
        },
      ],
    },
    {
      level: 'B2',
      titleTarget: '高效的软件',
      titlePt: 'Software eficiente',
      sentences: [
        ['最近半年，为了准备高级汉语水平考试，我一直在寻找一款真正高效、实用的数字学习工具。', 'Nos últimos seis meses, para me preparar para o exame avançado de proficiência em chinês, tenho procurado uma ferramenta digital de estudo realmente eficiente e prática.'],
        ['此前我试用过不少软件，但它们往往界面杂乱，或者每隔几分钟就弹出广告，让人很难集中注意力。', 'Antes disso testei vários softwares, mas eles costumavam ter interfaces confusas ou exibir anúncios a cada poucos minutos, dificultando a concentração.'],
        ['经过一位学长推荐，我上周下载了一个新的学习应用，发现它不但完全免费，而且界面非常清晰。', 'Por recomendação de um veterano, baixei semana passada um novo aplicativo de estudos e descobri que ele não só é totalmente gratuito, como também tem uma interface bem nítida.'],
        ['与过去那些功能繁琐的软件不同，这个应用把重点放在了沉浸式阅读和即时反馈上，设计十分克制。', 'Diferente daqueles softwares antigos cheios de funções pesadas, este app foca na leitura imersiva e no feedback imediato, com um design bem contido.'],
        ['每当我遇到不熟悉的成语、近义词或专业词汇时，只需轻轻点击屏幕，就能看到精准的例句、词源和标准发音。', 'Sempre que encontro um provérbio, sinônimo ou vocabulário técnico desconhecido, basta tocar suavemente na tela para ver exemplos precisos, origem e pronúncia padrão.'],
        ['更让我惊喜的是，系统会根据我平时的错题记录和遗忘曲线自动调整复习频率，大大节省了盲目刷题的时间。', 'O que mais me surpreendeu foi que o sistema ajusta automaticamente a frequência de revisão conforme meus erros e a curva de esquecimento, economizando muito tempo de prática cega.'],
        ['它还内置了一个简短的跟读模块，能指出声调不够准确的地方，让我一个人练习口语时也有明确方向。', 'Ele também traz embutido um módulo curto de repetição guiada capaz de apontar tons imprecisos, dando direção clara mesmo quando pratico fala sozinho.'],
        ['昨晚复习到一段关于古代建筑史的短文时，屏幕上的批注让我脑海里突然闪过一个熟悉的声音。', 'Ontem à noite, ao revisar um texto curto sobre história da arquitetura antiga, uma anotação na tela fez uma voz familiar passar de repente pela minha mente.'],
        ['我终于想起来那位大学老师的名字了！他当年在课堂上总强调“少而精”的刻意练习原则。', 'Finalmente lembrei o nome daquele professor da faculdade! Na época, em aula, ele sempre enfatizava o princípio de prática deliberada "menos, porém melhor".'],
        ['老师常说，与其泛泛地背一百个孤立的生词，不如在真实语境里彻底掌握十个核心表达。', 'O professor costumava dizer que, em vez de decorar superficialmente cem palavras isoladas, vale mais dominar por completo dez expressões-chave em contexto real.'],
        ['如今有了人工智能辅助，技术并没有取代个人的独立思考，反而让老师当年的教学理念变得更容易坚持。', 'Hoje, com o auxílio da inteligência artificial, a tecnologia não substituiu o pensamento independente; pelo contrário, tornou o ideal pedagógico daquele professor mais fácil de manter.'],
        ['更重要的是，这套系统还允许学习者把每日的阅读笔记导出整理，方便在周末进行系统性的专题回顾。', 'Mais importante ainda, esse sistema também permite que o estudante exporte e organize suas notas diárias de leitura, facilitando uma revisão temática sistemática no fim de semana.'],
        ['经过一个月的持续使用，我明显感觉到自己在阅读长篇报道时不再轻易被生词打断思路。', 'Após um mês de uso contínuo, senti claramente que ao ler reportagens longas já não tenho o raciocínio interrompido com facilidade por palavras desconhecidas.'],
        ['我相信，只要把科学的工具、及时的复盘和每天稳定的阅读习惯结合起来，我的语言表达能力一定会稳步提升。', 'Acredito que, contanto que se combinem ferramentas científicas, revisão oportuna e um hábito diário estável de leitura, minha capacidade de expressão linguística certamente evoluirá de forma sólida.'],
      ],
      glossary: [
        ['界面', 'interface', '/jièmiàn/'],
        ['清晰', 'nítido / claro', '/qīngxī/'],
        ['反馈', 'feedback / retorno', '/fǎnkuì/'],
        ['复习', 'revisar', '/fùxí/'],
        ['刻意练习', 'prática deliberada', '/kèyì liànxí/'],
        ['稳步', 'de forma constante/sólida', '/wěnbù/'],
      ],
      questions: [
        {
          prompt: '这款新的学习应用在设计上有什么突出特点？',
          options: [
            '免费、界面清晰，注重沉浸式阅读与即时反馈',
            '收费昂贵但功能极其复杂',
            '只提供视频广告，没有文字例句',
            '完全不需要用户进行日常复习',
          ],
          correctIndex: 0,
          explanation: '文中明确提到该应用“不但完全免费，而且界面非常清晰”，并聚焦沉浸式阅读和即时反馈。',
        },
        {
          prompt: '作者为什么认为技术没有取代个人思考？',
          options: [
            '因为智能系统把所有练习都自动完成了',
            '因为老师禁止学生在课堂上使用软件',
            '因为工具只是帮助落实“少而精”的刻意练习和稳定习惯',
            '因为应用无法识别建筑史词汇',
          ],
          correctIndex: 2,
          explanation: '作者指出，技术让老师的“少而精”刻意练习理念更容易坚持，仍需要每日稳定的阅读习惯来配合。',
        },
        {
          prompt: '第六句中的“盲目”最贴近下列哪种含义？',
          options: [
            '非常有计划地',
            '缺乏明确目标和方法的',
            '速度非常缓慢的',
            '与他人合作进行的',
          ],
          correctIndex: 1,
          explanation: '“盲目刷题”指没有针对性、缺乏明确方向和方法地大量做题。',
        },
      ],
    },
    {
      level: 'C1',
      titleTarget: '年度战略会议',
      titlePt: 'Reunião estratégica anual',
      sentences: [
        ['本周五上午，公司总部召开了年度战略会议，来自北京与台北两地的高管及核心项目负责人齐聚一堂。', 'Na sexta-feira de manhã, a matriz da empresa realizou a reunião estratégica anual, reunindo executivos e líderes de projetos-chave de Pequim e Taipei.'],
        ['本次会议将以讨论明年可持续发展预算为主，旨在平衡技术升级、海外扩张与碳排放控制三大目标。', 'Esta reunião terá como foco principal o orçamento de desenvolvimento sustentável do próximo ano, visando equilibrar atualização tecnológica, expansão externa e controle de emissões de carbono.'],
        ['起初，财务部门提交的预算方案看似完美无缺，各项数据详实严谨，且中长期收益预测也十分乐观。', 'Inicialmente, a proposta orçamentária submetida pelo departamento financeiro parecia impecável, com dados detalhados e rigorosos, além de projeções de retorno bastante otimistas.'],
        ['然而，运营总监在发言中一针见血地指出，实际执行必然需要跨部门的深度协作，绝非单一团队所能独立胜任。', 'Contudo, o diretor de operações apontou com precisão em sua fala que a execução prática exigirá necessariamente colaboração profunda entre departamentos, não podendo ser cumprida isoladamente por uma única equipe.'],
        ['她举例说明，如果供应链无法按期提供可追溯的环保原材料，研发部门精心设计的绿色产品上市时间表就会全面受阻。', 'Ela exemplificou que, se a cadeia de suprimentos não conseguir fornecer matérias-primas ecológicas rastreáveis no prazo, o cronograma de lançamento de produtos verdes desenhado por P&D será totalmente bloqueado.'],
        ['与此同时，法务合规团队也提醒大家，不同地区的环保披露标准正在迅速收紧，前期认证成本必须提前纳入核算。', 'Ao mesmo tempo, a equipe jurídica de compliance lembrou que os padrões de divulgação ambiental em diferentes regiões estão se tornando mais rígidos rapidamente, devendo os custos prévios de certificação entrar no cálculo antecipadamente.'],
        ['此外，部分区域市场对低碳产品的接受度尚处于培育阶段，短期内可能难以带来立竿见影的利润增长，这需要股东具备耐心。', 'Além disso, a aceitação de produtos de baixo carbono em certos mercados regionais ainda está em fase de amadurecimento, podendo ser difícil gerar crescimento imediato de lucro no curto prazo, o que exige paciência dos acionistas.'],
        ['面对这些现实挑战，与会者并未刻意回避分歧，而是围绕资源分配、技术优先级与风险共担机制展开了长达两小时的坦诚磋商。', 'Diante desses desafios concretos, os participantes não evitaram divergências, mas conduziram duas horas de negociações francas sobre alocação de recursos, prioridades tecnológicas e compartilhamento de riscos.'],
        ['经过反复权衡利弊，各方最终同意设立一个跨区域的联合工作组，并按季度严格评估减排指标与阶段性成本效益。', 'Após cuidadosa ponderação de prós e contras, as partes concordaram em criar um grupo de trabalho conjunto inter-regional e avaliar rigorosamente, a cada trimestre, as metas de redução e a relação custo-benefício.'],
        ['工作组还决定率先在两个示范工厂试行新流程，待收集到可靠的一手运营数据后，再决定是否向全集团推广。', 'O grupo decidiu ainda testar o novo fluxo primeiro em duas fábricas-modelo e, somente após coletar dados operacionais confiáveis em primeira mão, decidir se expande para todo o grupo.'],
        ['这一务实的调整不仅打消了基层执行团队的顾虑，也为公司战略的稳步落地提供了清晰透明的问责框架。', 'Esse ajuste pragmático não apenas dissipou as preocupações das equipes de execução na base, como também forneceu uma estrutura clara e transparente de responsabilização para a implementação estratégica.'],
        ['与此同时，人力资源部门也受命制定配套的激励机制，把跨部门协作成果纳入年度绩效考核的核心维度。', 'Ao mesmo tempo, o departamento de recursos humanos também foi encarregado de elaborar um mecanismo de incentivos complementar, incorporando os resultados da colaboração interdepartamental como dimensão central da avaliação anual de desempenho.'],
        ['技术团队则承诺建立统一的数据看板，每周向各分公司同步能源消耗与物流效率的实时变化。', 'Já a equipe de tecnologia comprometeu-se a construir um painel unificado de dados, sincronizando semanalmente com cada filial as variações em tempo real do consumo energético e da eficiência logística.'],
        ['值得一提的是，北京与台北两地的年轻骨干还在会后自发组建了学习小组，以便交流绿色供应链的最佳实践。', 'Vale destacar que os jovens talentos de Pequim e Taipei também formaram espontaneamente um grupo de estudos após a reunião, a fim de trocar melhores práticas de cadeia de suprimentos verde.'],
        ['这种自下而上的积极响应，让原本充满压力的预算审议变成了一次凝聚共识、激发创新的重要契机。', 'Essa resposta positiva de baixo para cima transformou uma análise orçamentária originalmente tensa em uma oportunidade importante para consolidar consenso e estimular inovação.'],
        ['会议结束时，董事长总结道，唯有把宏观愿景转化为可量化、可落地的日常协作，企业才能在复杂变局中行稳致远。', 'Ao encerrar a reunião, o presidente do conselho resumiu que somente transformando a visão macro em colaboração diária mensurável e executável a empresa poderá avançar com firmeza em meio às mudanças complexas.'],
      ],
      glossary: [
        ['预算', 'orçamento', '/yùsuàn/'],
        ['协作', 'colaboração', '/xiézuò/'],
        ['一针见血', 'ir direto ao ponto', '/yìzhēn jiànxuè/'],
        ['磋商', 'negociação / consulta', '/cuōshāng/'],
        ['问责', 'responsabilização', '/wènzé/'],
        ['行稳致远', 'avançar com firmeza e visão de longo prazo', '/xíngwěn zhìyuǎn/'],
      ],
      questions: [
        {
          prompt: '运营总监认为财务部门提交的方案存在什么潜在难点？',
          options: [
            '数据计算有严重错误',
            '台北方面拒绝参加会议',
            '研发部门没有兴趣开发绿色产品',
            '实际执行高度依赖跨部门协作与供应链配合',
          ],
          correctIndex: 3,
          explanation: '运营总监指出“实际执行必然需要跨部门的深度协作”，并以供应链提供环保材料为例说明单一团队无法胜任。',
        },
        {
          prompt: '设立“跨区域联合工作组”并按季度评估的主要作用是什么？',
          options: [
            '消除顾虑并提供清晰的执行与问责框架',
            '彻底取消明年的环保预算',
            '减少财务部门的日常工作量',
            '推迟所有区域市场的销售计划',
          ],
          correctIndex: 0,
          explanation: '文中说明这一调整“打消了基层执行团队的顾虑，也为公司战略的稳步落地提供了清晰透明的问责框架”。',
        },
        {
          prompt: '第四句中的成语“一针见血”在语境中表达什么意思？',
          options: [
            '说话冗长而没有重点',
            '发言简短却直接切中问题核心',
            '态度强硬且拒绝倾听意见',
            '只关注表面数字而忽略细节',
          ],
          correctIndex: 1,
          explanation: '“一针见血”比喻说话或评论简短而深刻，直接触及事物的本质和要害。',
        },
      ],
    },
  ]),

  // =========================================================================
  // 4. ARABIC (ar)
  // =========================================================================
  buildBook('ar', 'رحلة إلى القاهرة', 'Cinco capítulos de A1 a C1 em Árabe Padrão (RTL)', [
    {
      level: 'A1',
      titleTarget: 'في المطار',
      titlePt: 'No aeroporto',
      sentences: [
        ['اسمي طارق وأنا سعيد جداً بالسفر إلى القاهرة اليوم.', 'Meu nome é Tariq e estou muito feliz em viajar para o Cairo hoje.'],
        ['وصلت طائرتي في الصباح الباكر وكانت السماء صافية وجميلة.', 'Meu avião chegou bem cedo pela manhã e o céu estava limpo e bonito.'],
        ['هذا مكتب الاستعلامات الكبير بجانب البوابة الرئيسية للمطار.', 'Este é o grande balcão de informações ao lado do portão principal do aeroporto.'],
        ['أخذت حقيبتي الزرقاء وسألت الموظف اللطيف عن مكان سيارة الأجرة.', 'Peguei minha mala azul e perguntei ao funcionário gentil sobre o lugar do táxi.'],
        ['الفندق الجديد قريب من نهر النيل، والغرفة هادئة ومريحة.', 'O hotel novo fica perto do rio Nilo, e o quarto é tranquilo e confortável.'],
        ['الطقس لطيف جداً، وأنا مستعد لبداية يوم رائع هنا.', 'O clima está muito agradável, e estou pronto para começar um ótimo dia aqui.'],
      ],
      glossary: [
        ['سعيد', 'feliz', '/saʕiːd/'],
        ['مكتب', 'escritório / balcão', '/maktab/'],
        ['حقيبة', 'mala', '/ħaqiːba/'],
        ['فندق', 'hotel', '/funduq/'],
        ['قريب', 'perto', '/qariːb/'],
      ],
      questions: [
        {
          prompt: 'Em que período do dia o avião de Tariq chegou ao Cairo?',
          options: ['À noite', 'Ao meio-dia', 'Bem cedo pela manhã', 'No fim da tarde'],
          correctIndex: 2,
          explanation: 'O texto diz "في الصباح الباكر" (bem cedo pela manhã).',
        },
        {
          prompt: 'Por que Tariq foi até o balcão de informações?',
          options: [
            'Para perguntar onde pegar um táxi',
            'Para comprar outra passagem',
            'Para trocar dinheiro',
            'Para encontrar sua irmã',
          ],
          correctIndex: 0,
          explanation: 'Ele perguntou ao funcionário sobre o lugar do táxi ("سألت الموظف اللطيف عن مكان سيارة الأجرة").',
        },
        {
          prompt: 'O que significa a palavra "البوابة" na terceira frase?',
          options: ['A janela', 'O portão', 'A rua', 'A cadeira'],
          correctIndex: 1,
          explanation: '"البوابة" (al-bawwāba) significa "o portão".',
        },
      ],
    },
    {
      level: 'A2',
      titleTarget: 'زيارة المتحف',
      titlePt: 'Visita ao museu',
      sentences: [
        ['أمس ذهبنا مع صديقتي سلمى إلى المتحف الوطني في الصباح الباكر.', 'Ontem fomos com minha amiga Salma ao Museu Nacional bem cedo pela manhã.'],
        ['اشترينا التذاكر من الشباك ودخلنا القاعة الأولى المليئة بالآثار الفرعونية القديمة.', 'Compramos os ingressos na bilheteria e entramos na primeira sala cheia de antiguidades faraônicas.'],
        ['أعجبتني التماثيل الحجرية الكبيرة والرسوم الملونة على الجدران كثيراً.', 'Gostei muito das grandes estátuas de pedra e das pinturas coloridas nas paredes.'],
        ['شرح لنا المرشد السياحي قصة كل قطعة أثرية بلغة عربية واضحة وبسيطة.', 'O guia turístico explicou para nós a história de cada peça antiga em um árabe claro e simples.'],
        ['بعد الزيارة الطويلة جلسنا في حديقة قريبة وشربنا الشاي الساخن بالنعناع.', 'Depois da longa visita sentamos em um jardim próximo e tomamos chá quente com hortelã.'],
        ['قالت سلمى إن الجولة كانت ممتعة ومفيدة جداً لكل الزوار من مختلف البلدان.', 'Salma disse que o passeio foi muito divertido e útil para todos os visitantes de diferentes países.'],
        ['في المساء تناولنا وجبة خفيفة وتحدثنا عن الكتب التي قرأناها مؤخراً.', 'À noite fizemos uma refeição leve e conversamos sobre os livros que lemos recentemente.'],
        ['غداً لن أستطيع الحضور إلى المقهى لأن لدي اجتماعاً مهماً مع الفريق في المكتب.', 'Amanhã não poderei comparecer ao café porque tenho uma reunião importante com a equipe no escritório.'],
      ],
      glossary: [
        ['المتحف', 'o museu', '/almatħaf/'],
        ['تذاكر', 'ingressos', '/taðaːkir/'],
        ['آثار', 'antiguidades / vestígios', '/ʔaːθaːr/'],
        ['نعناع', 'hortelã', '/naʕnaːʕ/'],
        ['اجتماع', 'reunião', '/idʒtimaːʕ/'],
      ],
      questions: [
        {
          prompt: 'O que Tariq e Salma fizeram logo após a visita ao museu?',
          options: [
            'Foram direto para o aeroporto',
            'Participaram de uma reunião com a equipe',
            'Visitaram outro museu à tarde',
            'Sentaram em um jardim próximo e tomaram chá com hortelã',
          ],
          correctIndex: 3,
          explanation: 'O texto diz: "جلسنا في حديقة قريبة وشربنا الشاي الساخن بالنعناع".',
        },
        {
          prompt: 'O que podemos inferir sobre a agenda de Tariq para amanhã?',
          options: [
            'Ele tem um compromisso de trabalho que o impede de ir ao café',
            'Ele estará livre o dia inteiro',
            'Ele voltará ao museu sozinho',
            'Ele vai viajar de volta para casa',
          ],
          correctIndex: 0,
          explanation: 'Ele tem uma reunião importante com a equipe ("لدي اجتماعاً مهماً مع الفريق").',
        },
        {
          prompt: 'O que significa a palavra "ممتعة" na sexta frase?',
          options: ['Cansativa', 'Divertida / agradável', 'Cara', 'Curta'],
          correctIndex: 1,
          explanation: '"ممتعة" (mumtiʿa) significa agradável ou divertida.',
        },
      ],
    },
    {
      level: 'B1',
      titleTarget: 'الرسالة المهمة',
      titlePt: 'A mensagem importante',
      sentences: [
        ['في بداية الأسبوع، استلمت رسالة إلكترونية مهمة من مدير المشروع في المكتب الإقليمي.', 'No início da semana, recebi uma mensagem eletrônica importante do gerente de projetos no escritório regional.'],
        ['إنّ الكتابَ الإرشادي الذي قرأته قبل السفر مفيد جداً للطلاب والباحثين الجدد في مجالنا.', 'Certamente o livro-guia que li antes da viagem é muito útil para estudantes e novos pesquisadores na nossa área.'],
        ['والرسالة التي وصلت اليوم تشرح خطة العمل الجديدة للشهور الثلاثة القادمة بالتفصيل.', 'E a mensagem que chegou hoje explica o novo plano de trabalho para os próximos três meses em detalhes.'],
        ['لقد طلب المدير منا مراجعة الجدول الزمني وتحديد المهام الأساسية لكل عضو في الفريق.', 'O gerente nos pediu para revisar o cronograma e definir as tarefas essenciais de cada membro da equipe.'],
        ['كما أشار إلى ضرورة تحديث قائمة الموارد المتاحة قبل انعقاد الاجتماع العام يوم الخميس.', 'Também apontou a necessidade de atualizar a lista de recursos disponíveis antes da realização da reunião geral na quinta-feira.'],
        ['خلال استراحة الغداء، اجتمعت مع سلمى لمناقشة النقاط التي تحتاج إلى توضيح سريع ومباشر.', 'Durante a pausa do almoço, reuni-me com Salma para discutir os pontos que precisavam de esclarecimento rápido e direto.'],
        ['لاحظنا أن الموعد النهائي للتسليم قريب، ولذلك اقترحنا تقسيم العمل إلى مراحل واضحة وقابلة للقياس.', 'Notamos que o prazo final de entrega está próximo e, por isso, propusemos dividir o trabalho em etapas claras e mensuráveis.'],
        ['تطوعت سلمى لمراجعة الجداول المالية، بينما توليت أنا إعداد العرض التقديمي وكتابة الملخص التنفيذي.', 'Salma se voluntariou para revisar as planilhas financeiras, enquanto eu assumi a preparação da apresentação e a redação do resumo executivo.'],
        ['في المساء، كتبت رداً منظماً يشمل أسئلتنا واقتراحاتنا العملية لتحسين التنسيق بين المدن المختلفة.', 'À noite, escrevi uma resposta organizada incluindo nossas perguntas e sugestões práticas para melhorar a coordenação entre as diferentes cidades.'],
        ['وقد رحب المدير بهذه المبادرة سريعاً وأكد أن التواصل المبكر يمنع الأخطاء قبل وقوعها ويوفر الجهد.', 'O gerente acolheu rapidamente essa iniciativa e afirmou que a comunicação antecipada evita erros antes que aconteçam e poupa esforço.'],
        ['في نهاية اليوم، شعرت بارتياح كبير لأن الجميع يعملون بروح التعاون والالتزام المشترك.', 'Ao final do dia, senti grande alívio porque todos trabalham com espírito de cooperação e compromisso mútuo.'],
      ],
      glossary: [
        ['الرسالة', 'a mensagem', '/arrisaːla/'],
        ['خطة', 'plano', '/xuṭṭa/'],
        ['الجدول الزمني', 'o cronograma', '/aldʒadwal azzamaniː/'],
        ['مراحل', 'etapas / fases', '/maraːħil/'],
        ['التنسيق', 'a coordenação', '/attansiːq/'],
        ['المبادرة', 'a iniciativa', '/almubaːdara/'],
      ],
      questions: [
        {
          prompt: 'O que a mensagem recebida por Tariq explicava?',
          options: [
            'Os horários de abertura do museu',
            'O cancelamento da viagem ao Cairo',
            'O novo plano de trabalho para os próximos três meses',
            'As férias dos pesquisadores',
          ],
          correctIndex: 2,
          explanation: 'O texto diz que a mensagem explica "خطة العمل الجديدة للشهور الثلاثة القادمة".',
        },
        {
          prompt: 'Por que Tariq e Salma propuseram dividir o trabalho em etapas claras?',
          options: [
            'Porque o prazo final de entrega estava próximo',
            'Porque o gerente não tinha cronograma',
            'Porque queriam trabalhar menos horas por dia',
            'Porque o livro-guia recomendava isso',
          ],
          correctIndex: 0,
          explanation: 'Eles perceberam que o prazo final estava próximo ("الموعد النهائي للتسليم قريب") e organizaram etapas.',
        },
        {
          prompt: 'Na décima frase, qual é o sentido de "يمنع الأخطاء"?',
          options: [
            'Aumenta os erros',
            'Esconde os erros',
            'Repete os erros',
            'Evita / previne os erros',
          ],
          correctIndex: 3,
          explanation: '"يمنع" significa impede ou evita ("التواصل المبكر يمنع الأخطاء").',
        },
      ],
    },
    {
      level: 'B2',
      titleTarget: 'إعداد التقرير',
      titlePt: 'Preparando o relatório',
      sentences: [
        ['شهد الأسبوع الماضي نشاطاً مكثفاً في مكتبنا بالقاهرة بينما كنا نستعد لتسليم الدراسة الفصلية الشاملة.', 'A semana passada testemunhou intensa atividade em nosso escritório no Cairo enquanto nos preparávamos para entregar o estudo trimestral abrangente.'],
        ['كُتِبَ التقريرُ النهائي في الصباح الباكر بعد مراجعة البيانات الميدانية والتحقق بدقة من صحة كل رقم وارد فيه.', 'O relatório final foi escrito bem cedo pela manhã após revisar os dados de campo e verificar com precisão a exatidão de cada número nele contido.'],
        ['قرأتُ عشرين صفحةً من المرجع الاقتصادي هذا الأسبوع لفهم التحولات العميقة التي طرأت على التجارة الإقليمية.', 'Li vinte páginas da referência econômica esta semana para compreender as transformações profundas ocorridas no comércio regional.'],
        ['ولم يكن جمع الأرقام وحده كافياً لإقناع الإدارة، بل كان علينا مقارنة النتائج مع توقعات العام السابق بدقة.', 'Não bastava apenas coletar os números para convencer a diretoria; tivemos também de comparar os resultados com as previsões do ano anterior com precisão.'],
        ['في البداية، بدت بعض المؤشرات متناقضة تماماً، مما أثار نقاشاً جاداً بين المحللين حول الأسباب الحقيقية لهذا التباين.', 'No início, alguns indicadores pareciam totalmente contraditórios, o que gerou um debate sério entre os analistas sobre as causas reais dessa discrepância.'],
        ['وبعد فحص السجلات الشهرية وتوزيعها الجغرافي، اكتشفنا أن اختلاف المواسم السياحية يفسر الجزء الأكبر من هذا الفارق.', 'Após examinar os registros mensais e sua distribuição geográfica, descobrimos que a variação das temporadas turísticas explica a maior parte dessa diferença.'],
        ['كما تبين لنا أن قطاع الخدمات الرقمية قد نمى بشكل متسارع خلال الربع الثالث، وهو ما عوض تراجع الأنشطة التقليدية.', 'Também ficou claro para nós que o setor de serviços digitais cresceu de forma acelerada durante o terceiro trimestre, compensando o recuo das atividades tradicionais.'],
        ['أضافت سلمى رسوماً بيانية واضحة وأنيقة تساعد القارئ غير المتخصص على استيعاب الاتجاهات العامة بسرعة وسهولة.', 'Salma acrescentou gráficos claros e elegantes que ajudam o leitor não especializado a assimilar rapidamente e com facilidade as tendências gerais.'],
        ['كما حرصنا على صياغة التوصيات العملية بلغة عربية رصينة ومباشرة، بعيدة عن التعقيد النظري غير الضروري.', 'Também cuidamos de redigir as recomendações práticas em linguagem árabe sóbria e direta, distante da complexidade teórica desnecessária.'],
        ['وعندما راجعنا المسودة النهائية قبل الطباعة، أدرجنا ملحقاً يوضح منهجية الحساب ومصادر الإحصاءات الرسمية المعتمدة.', 'E quando revisamos o rascunho final antes da impressão, incluímos um anexo explicando a metodologia de cálculo e as fontes estatísticas oficiais adotadas.'],
        ['عندما عرضنا المسودة على المدير العام، أشاد بتوازنها اللافت بين العمق التحليلي وسهولة العرض ووضوح الاستنتاجات.', 'Quando apresentamos o rascunho ao diretor-geral, ele elogiou o equilíbrio notável entre profundidade analítica, facilidade de exposição e clareza das conclusões.'],
        ['وطلب منا تقديم عرض مختصر أمام رؤساء الأقسام الأخرى في الأسبوع القادم لتوحيد الرؤية التشغيلية.', 'E pediu que fizéssemos uma breve apresentação diante dos chefes dos outros departamentos na próxima semana para unificar a visão operacional.'],
        ['وبعد انتهاء الاجتماع، بدأنا فوراً بتجهيز الشرائح التوضيحية وتحديد الأسئلة المتوقعة من فرق المبيعات والتسويق.', 'Após o término da reunião, começamos imediatamente a preparar os slides explicativos e a mapear as perguntas esperadas das equipes de vendas e marketing.'],
        ['كما اتفقنا على إجراء مراجعة دورية كل أربعة أسابيع لقياس أثر التوصيات المقترحة على الأداء الفعلي في الفروع.', 'Também concordamos em realizar uma revisão periódica a cada quatro semanas para medir o impacto das recomendações propostas sobre o desempenho real nas filiais.'],
        ['لقد أدركنا من هذه التجربة أن جودة أي تقرير لا تقاس بعدد صفحاته، وإنما بقدرته على دعم القرار الصحيح في الوقت المناسب.', 'Percebemos com essa experiência que a qualidade de qualquer relatório não se mede pelo número de páginas, mas pela capacidade de apoiar a decisão certa no momento oportuno.'],
        ['إن التعاون الدقيق بين التحليل المالي والسرد الواضح هو ما يمنح أي دراسة مهنية قيمتها الحقيقية داخل المؤسسة.', 'A cooperação precisa entre análise financeira e narrativa clara é o que confere a qualquer estudo profissional seu verdadeiro valor dentro da instituição.'],
      ],
      glossary: [
        ['التقرير', 'o relatório', '/attaqriːr/'],
        ['البيانات', 'os dados', '/albajaːnaːt/'],
        ['المؤشرات', 'os indicadores', '/almuʔaʃʃiraːt/'],
        ['التباين', 'a discrepância / variação', '/attabaːjun/'],
        ['رسوم بيانية', 'gráficos', '/rusuːm bajaːniːja/'],
        ['المسودة', 'o rascunho', '/almuswadda/'],
      ],
      questions: [
        {
          prompt: 'ما السبب الذي فسر التباين في المؤشرات الاقتصادية بعد فحص السجلات؟',
          options: [
            'نقص عدد صفحات المرجع الاقتصادي',
            'اختلاف المواسم السياحية',
            'تأخر تسليم المسودة إلى المدير',
            'أخطاء في الرسوم البيانية',
          ],
          correctIndex: 1,
          explanation: 'أوضح النص أن «اختلاف المواسم السياحية يفسر الجزء الأكبر من هذا الفارق».',
        },
        {
          prompt: 'لماذا أضافت سلمى رسوماً بيانية إلى التقرير؟',
          options: [
            'لزيادة عدد صفحات التقرير النهائي',
            'لإخفاء التناقض في بيانات العام السابق',
            'لمساعدة القارئ غير المتخصص على فهم الاتجاهات بسرعة',
            'لتجنب كتابة التوصيات العملية',
          ],
          correctIndex: 2,
          explanation: 'جاء في النص أنها تساعد القارئ غير المتخصص على استيعاب الاتجاهات العامة بسرعة وسهولة.',
        },
        {
          prompt: 'ما معنى كلمة «استيعاب» في الجملة الثامنة؟',
          options: [
            'فهم وإدراك',
            'نسيان وإهمال',
            'تأجيل ومماطلة',
            'طباعة وتوزيع',
          ],
          correctIndex: 0,
          explanation: 'كلمة «استيعاب» تعني الفهم والإدراك الكامل للفكرة أو المعلومة.',
        },
      ],
    },
    {
      level: 'C1',
      titleTarget: 'جودة التعليم',
      titlePt: 'Qualidade da educação',
      sentences: [
        ['اختُتمت في القاهرة الأسبوع الماضي فعاليات الملتقى الإقليمي حول مستقبل المعرفة، بمشاركة واسعة من باحثين ومختصين من عدة جامعات ومراكز دراسات.', 'Foram encerradas no Cairo na semana passada as atividades do fórum regional sobre o futuro do conhecimento, com ampla participação de pesquisadores e especialistas de várias universidades e centros de estudo.'],
        ['يهدف هذا المشروع الطموح إلى تحسين جودة التعليم الرقمي في المدارس الثانوية والمناطق البعيدة على حد سواء دون إهمال الخصوصية الثقافية.', 'Este projeto ambicioso visa melhorar a qualidade da educação digital nas escolas secundárias e nas regiões remotas igualmente, sem negligenciar a especificidade cultural.'],
        ['وقد عاد الباحثُ طارق إلى وطنه سالماً حاملاً نتائج ميدانية مشجعة حول أثر المنصات التفاعلية في تحفيز الطلبة على التعلم الذاتي.', 'O pesquisador Tariq retornou à sua pátria em segurança trazendo resultados de campo animadores sobre o impacto das plataformas interativas na motivação dos estudantes para a autoaprendizagem.'],
        ['أظهرت البيانات الإحصائية أن دمج المحتوى المرئي التفاعلي مع التغذية الراجعة الفورية يرفع معدلات الاستيعاب لدى المتعلمين بنسبة ملحوظة.', 'Os dados estatísticos mostraram que integrar conteúdo visual interativo com feedback imediato eleva as taxas de assimilação dos aprendizes em proporção notável.'],
        ['مع ذلك، شدد المشاركون في الجلسات النقاشية على أن التكنولوجيا وحدها لا تصنع نهضة تعليمية ما لم تُواكَب بتأهيل مستمر للمعلمين.', 'Ainda assim, os participantes enfatizaram nas sessões de debate que a tecnologia por si só não cria um renascimento educacional a menos que seja acompanhada por capacitação contínua dos professores.'],
        ['فالمعلم المتمكن يظل حجر الزاوية في توجيه النقاش النقدي وبناء بيئة صفية آمنة تشجع على التساؤل والاكتشاف المستقل.', 'Pois o professor capacitado continua sendo a pedra angular na condução do debate crítico e na construção de um ambiente de sala seguro que incentive o questionamento e a descoberta independente.'],
        ['كما تناول الملتقى بعمق مسألة الفجوة الرقمية، محذراً من أن غياب البنية التحتية العادلة قد يعمق التفاوت الاجتماعي بدلاً من تقليصه.', 'O fórum também abordou profundamente a questão da exclusão digital, alertando que a falta de infraestrutura justa pode aprofundar a desigualdade social em vez de reduzi-la.'],
        ['وأشارت أوراق بحثية عدة إلى أن الطلاب في المناطق الريفية غالباً ما يواجهون صعوبات مزدوجة تتعلق بتكلفة الأجهزة وسرعة الشبكة.', 'Vários artigos científicos apontaram que estudantes em áreas rurais frequentemente enfrentam dificuldades duplas ligadas ao custo dos dispositivos e à velocidade da rede.'],
        ['لذلك، أوصت اللجنة العلمية بتطوير تطبيقات تعليمية خفيفة تعمل بكفاءة عالية دون انقطاع حتى مع ضعف الاتصال بالإنترنت في القرى.', 'Por isso, a comissão científica recomendou desenvolver aplicativos educacionais leves que funcionem com alta eficiência e sem interrupção mesmo com conexão fraca à internet nas aldeias.'],
        ['واقترحت كذلك توفير محتوى قابل للتحميل المسبق يتيح للطلبة مراجعة الدروس والمشاركة في الاختبارات القصيرة خارج أوقات الذروة.', 'E propôs ainda disponibilizar conteúdo pré-carregável que permita aos alunos revisar as lições e participar de testes rápidos fora dos horários de pico.'],
        ['وقد لاقت هذه الرؤية الواقعية المتوازنة استحسان الجهات الممولة التي تعهدت بدعم المرحلة التجريبية في خمسين مدرسة خلال العام المقبل.', 'Essa visão realista e equilibrada recebeu aprovação das entidades financiadoras, que se comprometeram a apoiar a fase experimental em cinquenta escolas durante o próximo ano.'],
        ['وسيتولى فريق مستقل من المقيمين التربويين متابعة هذه المرحلة على مدار فصلين دراسيين لقياس التقدم الفعلي في مهارات القراءة والتفكير المنطقي.', 'Uma equipe independente de avaliadores educacionais ficará responsável por acompanhar essa fase ao longo de dois semestres letivos para medir o progresso real nas habilidades de leitura e raciocínio lógico.'],
        ['كما تقرر إنشاء منصة مفتوحة لتبادل التجارب الناجحة بين المعلمين في المحافظات المختلفة، بحيث لا تبقى المبادرات الفردية معزولة عن السياق الوطني.', 'Decidiu-se também criar uma plataforma aberta para troca de experiências bem-sucedidas entre professores de diferentes províncias, de modo que iniciativas individuais não permaneçam isoladas do contexto nacional.'],
        ['وأكد المتحدثون في الجلسة الختامية أن نجاح التحول الرقمي يتطلب كذلك إشراك أولياء الأمور وتوعيتهم بكيفية دعم أبنائهم داخل المنزل.', 'Os palestrantes enfatizaram na sessão de encerramento que o sucesso da transformação digital exige igualmente envolver os pais e conscientizá-los sobre como apoiar seus filhos em casa.'],
        ['وبينما تتسارع التحولات المعرفية والتقنية عالمياً، يبقى الاستثمار الواعي في قدرات الإنسان هو الضمانة الحقيقية لاستدامة أي إصلاح تربوي.', 'Enquanto as transformações do conhecimento e da técnica se aceleram globalmente, o investimento consciente nas capacidades humanas permanece como a verdadeira garantia de sustentabilidade de qualquer reforma educacional.'],
        ['فالتعليم الجيد ليس ترفاً مؤقتاً، بل هو الأساس المتين الذي يبني مجتمعات قادرة على الابتكار ومواجهة تحديات المستقبل بثقة واقتدار.', 'Pois uma educação de qualidade não é um luxo passageiro, mas a base sólida que constrói sociedades capazes de inovar e enfrentar os desafios do futuro com confiança e competência.'],
        ['وعلى هذا الأساس، اتفق الجميع على عقد لقاء متابعة بعد ستة أشهر لمراجعة مؤشرات الأداء وتوسيع نطاق المشروع وفق النتائج الموثقة.', 'Com base nisso, todos concordaram em realizar um encontro de acompanhamento após seis meses para revisar os indicadores de desempenho e ampliar o alcance do projeto conforme os resultados documentados.'],
        ['كما تقرر نشر تقرير سنوي موجز باللغتين العربية والإنجليزية لإطلاع المؤسسات البحثية الشريكة على الدروس المستفادة والتحديات الميدانية.', 'Decidiu-se também publicar um relatório anual resumido em árabe e inglês para informar as instituições de pesquisa parceiras sobre as lições aprendidas e os desafios de campo.'],
        ['وهكذا انتهت أعمال الملتقى برسالة واضحة تؤكد أن الإصلاح التعليمي الحقيقي يبدأ بالإنصات لاحتياجات الميدان قبل اعتماد أي حلول تقنية.', 'Assim encerraram-se os trabalhos do fórum com uma mensagem clara afirmando que a verdadeira reforma educacional começa pela escuta das necessidades de campo antes da adoção de quaisquer soluções técnicas.'],
      ],
      glossary: [
        ['تحسين', 'melhoria', '/taħsiːn/'],
        ['نتائج', 'resultados', '/nataːʔidʒ/'],
        ['تأهيل', 'capacitação / formação', '/taʔhiːl/'],
        ['حجر الزاوية', 'pedra angular', '/ħadʒar azzaːwija/'],
        ['الفجوة الرقمية', 'exclusão / lacuna digital', '/alfadʒwa arraqamiːja/'],
        ['استدامة', 'sustentabilidade', '/istidaːma/'],
      ],
      questions: [
        {
          prompt: 'ما الشرط الأساسي الذي ذكره المشاركون لكي تحقق التكنولوجيا نهضة تعليمية؟',
          options: [
            'الاستغناء الكامل عن الكتب الورقية',
            'تأهيل المعلمين بشكل مستمر وتطوير مهاراتهم',
            'تخصيص المنصات للجامعات فقط دون المدارس',
            'زيادة ساعات الاختبارات النهائية',
          ],
          correctIndex: 1,
          explanation: 'أكد المشاركون أن التكنولوجيا لا تصنع نهضة «ما لم تُواكَب بتأهيل مستمر للمعلمين».',
        },
        {
          prompt: 'لماذا أوصت اللجنة العلمية بتطوير تطبيقات خفيفة؟',
          options: [
            'لتقليل تكلفة أجهزة المعلمين في المدن الكبرى',
            'لأن الباحثين لم يجمعوا بيانات كافية',
            'لإلغاء التغذية الراجعة الفورية',
            'لكي تعمل بكفاءة في القرى ذات الاتصال الضعيف وتقلص الفجوة الرقمية',
          ],
          correctIndex: 3,
          explanation: 'جاءت التوصية لمعالجة الفجوة الرقمية وضمان عمل التطبيقات رغم ضعف الإنترنت في القرى.',
        },
        {
          prompt: 'ما المقصود بعبارة «حجر الزاوية» في الجملة السادسة؟',
          options: [
            'العنصر الأساسي الذي يقوم عليه البناء',
            'العائق الذي يؤخر تنفيذ المشروع',
            'الأداة التقنية الأحدث في الصف',
            'المبنى التاريخي للمدرسة',
          ],
          correctIndex: 0,
          explanation: '«حجر الزاوية» تعبير مجازي يدل على الركيزة الأساسية والأكثر أهمية في أي عمل أو منظومة.',
        },
      ],
    },
  ]),

  // =========================================================================
  // 5. HEBREW (he)
  // =========================================================================
  buildBook('he', 'יום בתל אביב', 'Cinco capítulos de A1 a C1 em Hebraico Moderno (RTL)', [
    {
      level: 'A1',
      titleTarget: 'בוקר בבית הקפה',
      titlePt: 'Manhã no café',
      sentences: [
        ['שלום, שמי נועה ואני גרה בתל אביב.', 'Olá, meu nome é Noa e eu moro em Tel Aviv.'],
        ['כל בוקר אני שותה קפה הפוך גדול בבית קפה קטן ליד הים.', 'Toda manhã tomo um café com leite grande em uma pequena cafeteria perto do mar.'],
        ['הספר החדש שלי נמצא על השולחן ליד החלון הפתוח.', 'Meu livro novo está sobre a mesa perto da janela aberta.'],
        ['היום אני לומדת עברית וקוראת סיפור קצר ונעים עם חברה.', 'Hoje estudo hebraico e leio uma história curta e agradável com uma amiga.'],
        ['הרחוב שקט מאוד, והשמש החמה מאירה את העיר היפה בבוקר.', 'A rua está muito tranquila, e o sol quente ilumina a bela cidade pela manhã.'],
        ['אחרי הקפה אנחנו הולכות ברגל לים.', 'Depois do café nós vamos a pé até o mar.'],
      ],
      glossary: [
        ['קפה', 'café', '/kaˈfe/'],
        ['ספר', 'livro', '/ˈsefeʁ/'],
        ['שולחן', 'mesa', '/ʃulˈχan/'],
        ['חלון', 'janela', '/χaˈlon/'],
        ['ים', 'mar', '/jam/'],
      ],
      questions: [
        {
          prompt: 'Onde fica a cafeteria que Noa frequenta todas as manhãs?',
          options: [
            'Dentro da estação de trem',
            'Perto do mar',
            'Ao lado do museu',
            'Em Jerusalém',
          ],
          correctIndex: 1,
          explanation: 'O texto afirma "ליד הים" (perto do mar).',
        },
        {
          prompt: 'Como está o ambiente enquanto Noa estuda hebraico?',
          options: [
            'Barulhento e chuvoso',
            'Escuro e frio',
            'Tranquilo e ensolarado',
            'Lotado e agitado',
          ],
          correctIndex: 2,
          explanation: 'A rua está tranquila ("שקט") e o sol ilumina a cidade ("השמש החמה מאירה").',
        },
        {
          prompt: 'O que significa a palavra "חלון" na terceira frase?',
          options: ['Janela', 'Porta', 'Cadeira', 'Rua'],
          correctIndex: 0,
          explanation: '"חלון" (khalon) significa "janela".',
        },
      ],
    },
    {
      level: 'A2',
      titleTarget: 'ברכבת לירושלים',
      titlePt: 'No trem para Jerusalém',
      sentences: [
        ['אתמול בבוקר נסענו ברכבת המהירה מתחנת תל אביב לירושלים.', 'Ontem de manhã viajamos no trem rápido da estação de Tel Aviv para Jerusalém.'],
        ['פגשתי את חבר שלי דניאל בכניסה לתחנה, ושנינו קנינו כרטיסים מראש באפליקציה.', 'Encontrei meu amigo Daniel na entrada da estação, e nós dois compramos passagens com antecedência no aplicativo.'],
        ['הנסיעה בין ההרים הירוקים הייתה קצרה, שקטה ונוחה מאוד לכולם.', 'A viagem entre as montanhas verdes foi muito curta, silenciosa e confortável para todos.'],
        ['בירושלים טיילנו בשוק הצבעוני, דיברנו עם מוכרים נחמדים ואכלנו לחם טרי וגבינה.', 'Em Jerusalém passeamos pelo mercado colorido, conversamos com vendedores simpáticos e comemos pão fresco e queijo.'],
        ['בצהריים ישבנו בבית קפה עתיק וכתבנו הודעות למשפחה על הטיול היפה.', 'Ao meio-dia sentamos em um café antigo e escrevemos mensagens para a família sobre o belo passeio.'],
        ['בערב חזרנו הביתה עייפים אך שמחים מאוד מכל מה שראינו.', 'À noite voltamos para casa cansados, porém muito felizes com tudo o que vimos.'],
        ['מחר אנחנו נבקר במוזיאון ישראל בבוקר ונצלם תמונות יפות בגן הפסלים.', 'Amanhã visitaremos o Museu de Israel pela manhã e tiraremos lindas fotos no jardim das esculturas.'],
      ],
      glossary: [
        ['רכבת', 'trem', '/ʁaˈkevet/'],
        ['כרטיסים', 'passagens / bilhetes', '/kaʁtiˈsim/'],
        ['הרים', 'montanhas', '/haˈʁim/'],
        ['שוק', 'mercado / feira', '/ʃuk/'],
        ['מוזיאון', 'museu', '/muzeˈon/'],
      ],
      questions: [
        {
          prompt: 'O que Noa e Daniel compraram com antecedência na estação?',
          options: ['Livros', 'Ingressos de museu', 'Passagens de trem', 'Café e pão'],
          correctIndex: 2,
          explanation: 'O texto diz "שנינו קנינו כרטיסים מראש" (nós dois compramos passagens com antecedência).',
        },
        {
          prompt: 'Qual é o plano deles para o dia seguinte pela manhã?',
          options: [
            'Visitar o Museu de Israel',
            'Voltar para a praia em Tel Aviv',
            'Trabalhar no escritório',
            'Ir ao mercado comprar queijo',
          ],
          correctIndex: 0,
          explanation: 'A última frase diz que amanhã de manhã visitarão o Museu de Israel ("מוזיאון ישראל").',
        },
        {
          prompt: 'Qual é o significado da palavra "נוחה" na terceira frase?',
          options: ['Longa', 'Caríssima', 'Barulhenta', 'Confortável'],
          correctIndex: 3,
          explanation: '"נוחה" (nokha) significa confortável / agradável.',
        },
      ],
    },
    {
      level: 'B1',
      titleTarget: 'תחנת הרכבת החדשה',
      titlePt: 'A nova estação de trem',
      sentences: [
        ['בחודש שעבר נפתחה סוף סוף תחנת הרכבת החדשה של העיר, והיא נמצאת קרוב מאוד למרכז העסקים.', 'No mês passado foi inaugurada finalmente a nova estação de trem da cidade, e ela fica muito perto do centro comercial.'],
        ['לפני הפתיחה נאלצנו להמתין לאוטובוס העמוס במשך חצי שעה לפחות בכל בוקר חם.', 'Antes da inauguração éramos obrigados a esperar pelo ônibus lotado durante pelo menos meia hora todas as manhãs quentes.'],
        ['עכשיו הדרך למשרד אורכת רק חמש עשרה דקות נעימות, וזה משנה לטובה את כל השגרה היומית שלנו.', 'Agora o caminho até o escritório leva apenas quinze minutos agradáveis, e isso muda para melhor toda a nossa rotina diária.'],
        ['באולם הכניסה המודרני התקינו שלטים דיגיטליים ברורים שמראים את זמני ההגעה בזמן אמת.', 'No saguão de entrada moderno instalaram painéis digitais claros que mostram os horários de chegada em tempo real.'],
        ['ביום שישי האחרון יצאנו מהתחנה החדשה ופגשנו כמה חברים ותיקים ליד הגינה הציבורית.', 'Na última sexta-feira saímos da nova estação e encontramos alguns velhos amigos perto do jardim público.'],
        ['למרות שמזג האוויר היה חם למדי, טיילנו בנחת בפארק הגדול, שתינו מים קרים ודיברנו על העבודה.', 'Embora o clima estivesse bastante quente, passeamos tranquilamente pelo grande parque, bebemos água gelada e conversamos sobre o trabalho.'],
        ['דניאל סיפר לנו בהתלהבות שהוא מתכנן לעבור בחודש הבא לדירה שקטה יותר קרוב לתחנה.', 'Daniel nos contou com entusiasmo que planeja se mudar no próximo mês para um apartamento mais silencioso perto da estação.'],
        ['הוא הסביר שכך יוכל לוותר על המכונית הפרטית ולחסוך כסף רב על דלק וחניה בעיר.', 'Ele explicou que assim poderá abrir mão do carro particular e economizar bastante dinheiro com combustível e estacionamento na cidade.'],
        ['הסכמתי איתו מיד שתחבורה ציבורית יעילה ואמינה חוסכת זמן יקר ומשפרת משמעותית את איכות החיים.', 'Concordei com ele imediatamente que o transporte público eficiente e confiável economiza tempo precioso e melhora significativamente a qualidade de vida.'],
        ['בסוף המפגש הבטחנו זה לזה להיפגש באותו פארק מדי חודש כדי לשמור על קשר קרוב.', 'Ao final do encontro prometemos uns aos outros nos reunir no mesmo parque todo mês para manter contato próximo.'],
        ['בדרך חזרה הביתה קנינו ירקות טריים בשוק הסמוך ותכננו ארוחת ערב משותפת בסוף השבוע.', 'No caminho de volta para casa compramos legumes frescos no mercado próximo e planejamos um jantar juntos no fim de semana.'],
        ['היום הזה הוכיח לנו ששינוי קטן בתחבורה יכול להביא לשיפור גדול בשקט הנפשי שלנו.', 'Esse dia nos provou que uma pequena mudança no transporte pode trazer uma grande melhora para nossa tranquilidade.'],
      ],
      glossary: [
        ['תחנה', 'estação', '/taχaˈna/'],
        ['מרכז', 'centro', '/meʁˈkaz/'],
        ['שגרה', 'rotina', '/ʃiɡˈʁa/'],
        ['מזג האוויר', 'o clima / tempo', '/ˈmezeɡ haʔaˈviʁ/'],
        ['תחבורה ציבורית', 'transporte público', '/taχbuˈʁa tsibuˈʁit/'],
        ['איכות החיים', 'qualidade de vida', '/eˈχut haχaˈjim/'],
      ],
      questions: [
        {
          prompt: 'Quanto tempo leva agora o trajeto de trem até o escritório?',
          options: ['Meia hora', 'Quinze minutos', 'Uma hora', 'Cinco minutos'],
          correctIndex: 1,
          explanation: 'O texto informa: "אורכת רק חמש עשרה דקות" (leva apenas quinze minutos).',
        },
        {
          prompt: 'Por que Daniel quer se mudar para perto da nova estação?',
          options: [
            'Porque o parque antigo fechou',
            'Para usar transporte eficiente, abrir mão do carro e morar em lugar mais silencioso',
            'Porque ele vai trabalhar em outra cidade',
            'Porque o apartamento atual não tem janela',
          ],
          correctIndex: 1,
          explanation: 'Ele quer um apartamento mais silencioso perto da estação para dispensar o carro e economizar tempo e dinheiro.',
        },
        {
          prompt: 'Na segunda frase, o que significa o verbo "להמתין"?',
          options: ['Correr', 'Pagar', 'Esperar / aguardar', 'Chegar'],
          correctIndex: 2,
          explanation: '"להמתין" (lehamtin) significa esperar ou aguardar.',
        },
      ],
    },
    {
      level: 'B2',
      titleTarget: 'תרבות ההייטק',
      titlePt: 'Cultura de startups',
      sentences: [
        ['בחודשים האחרונים עבד הצוות ההנדסי שלנו בתל אביב באינטנסיביות על פיתוח כלי חדש לניהול משימות צוותיות.', 'Nos últimos meses nossa equipe de engenharia em Tel Aviv trabalhou intensamente no desenvolvimento de uma nova ferramenta para gestão de tarefas em equipe.'],
        ['הגרסה החדשה של האפליקציה תושק רשמית בשבוע הבא, לאחר סדרת בדיקות מקיפה שכללה מאות תרחישי שימוש.', 'A nova versão do aplicativo será lançada oficialmente na semana que vem, após uma série abrangente de testes que incluiu centenas de cenários de uso.'],
        ['במהלך חודשי הפיתוח גילינו כי תקשורת ישירה ופתוחה בצוות חוסכת זמן יקר ומונעת אי הבנות מיותרות.', 'Durante os meses de desenvolvimento descobrimos que a comunicação direta e aberta na equipe economiza tempo precioso e evita mal-entendidos desnecessários.'],
        ['במקום לשלוח עשרות הודעות ארוכות ומפוזרות, אנו מקיימים שיחת סנכרון קצרה בת עשר דקות בכל בוקר בשעה קבועה.', 'Em vez de enviar dezenas de mensagens longas e dispersas, realizamos uma conversa rápida de alinhamento de dez minutos toda manhã em horário fixo.'],
        ['בנוסף לכך, קבענו כלל ברור שלפיו כל מפתח מתעד את ההחלטות הטכניות המרכזיות במאגר משותף ונגיש לכולם.', 'Além disso, estabelecemos uma regra clara segundo a qual cada desenvolvedor documenta as principais decisões técnicas em um repositório compartilhado e acessível a todos.'],
        ['באחת מישיבות הבוקר הצביע דניאל על תקלה קטנה בזיכרון שעלולה הייתה להאט את המערכת תחת עומס גבוה של משתמשים.', 'Em uma das reuniões matinais, Daniel apontou uma pequena falha de memória que poderia deixar o sistema lento sob alta carga de usuários.'],
        ['תחילה שקלנו לשחרר תיקון זמני בלבד, אולם הבדיקות הראו שהבעיה עשויה לפגוע בחוויית המשתמש כבר ביום הראשון.', 'Inicialmente cogitamos liberar apenas uma correção temporária, porém os testes mostraram que o problema poderia prejudicar a experiência do usuário já no primeiro dia.'],
        ['אף שהיינו קרובים מאוד לתאריך היעד המתוכנן, החלטנו פה אחד לדחות את ההשקה ביומיים כדי לתקן את הבעיה מהשורש.', 'Embora estivéssemos muito perto da data-alvo planejada, decidimos por unanimidade adiar o lançamento em dois dias para corrigir o problema pela raiz.'],
        ['ניצלנו את היומיים הנוספים גם כדי לשפר את בהירות המסכים הראשיים ולקצר את תהליך ההרשמה למשתמשים חדשים.', 'Aproveitamos os dois dias extras também para melhorar a clareza das telas principais e encurtar o processo de cadastro para novos usuários.'],
        ['הלקוחות הראשונים שקיבלו גישה מוקדמת למערכת ציינו שהמהירות והיציבות הן היתרונות הבולטים ביותר של המוצר.', 'Os primeiros clientes que receberam acesso antecipado ao sistema destacaram que a velocidade e a estabilidade são as vantagens mais marcantes do produto.'],
        ['מנהלת המוצר הדגישה בפגישת הסיכום שפתיחות אמיתית למשוב מהמשתמשים חשובה לא פחות מאיכות הקוד עצמו.', 'A gerente de produto enfatizou na reunião de encerramento que a abertura genuína ao feedback dos usuários é tão importante quanto a qualidade do próprio código.'],
        ['היא ביקשה מאיתנו להמשיך לעקוב מקרוב אחר נתוני השימוש בשבועיים הראשונים ולתעד כל הצעה לשיפור שעולה מצד הלקוחות.', 'Ela nos pediu para continuar acompanhando de perto os dados de uso nas primeiras duas semanas e documentar cada sugestão de melhoria vinda dos clientes.'],
        ['באופן מפתיע, דווקא השיחות הקצרות והישירות יצרו אווירה רגועה יותר של אמון הדדי ושיתוף פעולה בין הצוותים השונים.', 'De forma surpreendente, justamente as conversas curtas e diretas criaram um clima mais calmo de confiança mútua e cooperação entre as diferentes equipes.'],
        ['ביום ההשקה עצמו הצלחנו לטפל בשתי פניות דחופות בתוך דקות ספורות בלי להפריע לשטף העבודה של המשתמשים.', 'No próprio dia do lançamento conseguimos atender a dois chamados urgentes em poucos minutos sem interromper o fluxo de trabalho dos usuários.'],
        ['בסופו של דבר, השילוב המאוזן בין תכנון גמיש לאחריות אישית של כל חבר צוות הפך את הפרויקט להצלחה אמיתית.', 'No fim das contas, a combinação equilibrada entre planejamento flexível e responsabilidade pessoal de cada membro transformou o projeto em um sucesso real.'],
        ['הניסיון שצברנו בתל אביב ילווה אותנו גם בפרויקטים הבאים, שבהם נשאף לשמור על אותה בהירות ומהירות תגובה.', 'A experiência que acumulamos em Tel Aviv nos acompanhará também nos próximos projetos, nos quais buscaremos manter a mesma clareza e agilidade de resposta.'],
      ],
      glossary: [
        ['גרסה', 'versão', '/ɡiʁˈsa/'],
        ['צוות', 'equipe', '/ˈtsevet/'],
        ['תקלה', 'falha / defeito', '/takaˈla/'],
        ['יציבות', 'estabilidade', '/jatsiˈvut/'],
        ['משוב', 'feedback / retorno', '/maˈʃov/'],
        ['גמיש', 'flexível', '/ɡaˈmiʃ/'],
      ],
      questions: [
        {
          prompt: 'מדוע החליט הצוות לדחות את השקת האפליקציה ביומיים?',
          options: [
            'כדי להוסיף הודעות ארוכות יותר ללקוחות',
            'כדי לתקן מהשורש תקלה שדניאל גילה בעומס גבוה',
            'כי מנהלת המוצר הייתה בחופשה',
            'כי הגישה המוקדמת בוטלה',
          ],
          correctIndex: 1,
          explanation: 'הצוות דחה את ההשקה ביומיים כדי לתקן מהשורש תקלה שעלולה הייתה להאט את המערכת בעומס גבוה.',
        },
        {
          prompt: 'מה היתרון המרכזי של השיחה הקצרה בכל בוקר לפי הטקסט?',
          options: [
            'היא מחליפה את בדיקות המערכת',
            'היא מאפשרת לבטל פגישות עם לקוחות',
            'היא חוסכת זמן ומונעת אי הבנות לעומת הודעות ארוכות',
            'היא מקצרת את שעות העבודה בחצי',
          ],
          correctIndex: 2,
          explanation: 'הטקסט מדגיש שתקשורת ישירה וקצרה חוסכת זמן יקר ומונעת אי הבנות מיותרות.',
        },
        {
          prompt: 'מה פירוש הביטוי «מהשורש» במשפט השמיני?',
          options: [
            'באופן יסודי ומעמיק',
            'באופן שטחי וזמני',
            'בלי לבדוק את הקוד',
            'לאחר ההשקה הרשמית',
          ],
          correctIndex: 0,
          explanation: 'הביטוי «לתקן מהשורש» משמעותו לפתור בעיה באופן יסודי ומלא, מן היסוד.',
        },
      ],
    },
    {
      level: 'C1',
      titleTarget: 'חדשנות אקלימית',
      titlePt: 'Inovação climática',
      sentences: [
        ['בשנים האחרונות הפכה ישראל לזירה בינלאומית מרכזית לפיתוח פתרונות טכנולוגיים מתקדמים להתמודדות עם משבר המים והאקלים.', 'Nos últimos anos, Israel tornou-se um palco internacional central para o desenvolvimento de soluções tecnológicas avançadas de enfrentamento à crise hídrica e climática.'],
        ['במעבדת המחקר האקדמית שבה אני עובדת, הוטלה עלינו המשימה המאתגרת לייעל את תהליכי ההתפלה תוך צמצום ניכר בצריכת האנרגיה.', 'No laboratório de pesquisa acadêmica onde trabalho, foi atribuída a nós a tarefa desafiadora de otimizar os processos de dessalinização com redução expressiva no consumo de energia.'],
        ['התקציב השנתי שהוקצה לפרויקט היה מצומצם למדי; אף על פי כן, המחקר המשותף הניב תוצאות מרשימות הרבה מעבר למצופה.', 'O orçamento anual alocado ao projeto era bastante limitado; ainda assim, a pesquisa conjunta rendeu resultados impressionantes muito além do esperado.'],
        ['במקום להסתמך על ציוד תעשייתי יקר ומיובא, פיתחנו ממברנות חכמות המבוססות על חומרים מקומיים, זמינים וזולים יותר להפקה.', 'Em vez de depender de equipamentos industriais caros e importados, desenvolvemos membranas inteligentes baseadas em materiais locais, disponíveis e mais baratos de produzir.'],
        ['במהלך הניסויים הממושכים התגברנו על שחיקה מואצת של המסננים באמצעות שינוי עדין ומדויק בהרכב הכימי של הציפוי המגן.', 'Durante os experimentos prolongados superamos o desgaste acelerado dos filtros por meio de uma alteração sutil e precisa na composição química do revestimento protetor.'],
        ['כדי לוודא שהפתרון עמיד גם בתנאי שטח קיצוניים, הרצנו הדמיות חוזרות של מליחות משתנה ושל טמפרטורות קיץ גבוהות.', 'Para garantir que a solução resistisse também a condições extremas de campo, executamos simulações repetidas de salinidade variável e altas temperaturas de verão.'],
        ['הממצאים הראשונים זכו להכרה רחבה בכתב עת מדעי מוביל, והביאו להתעניינות מיידית מצד רשויות מוניציפליות בדרום הארץ.', 'Os primeiros achados receberam amplo reconhecimento em um periódico científico de destaque e despertaram interesse imediato de autoridades municipais no sul do país.'],
        ['שתיים מהרשויות אף הציעו להקצות מתקן ניסוי קטן שיאפשר לבחון את הטכנולוגיה בקנה מידה חצי-תעשייתי כבר בסתיו הקרוב.', 'Duas das autoridades chegaram a oferecer uma pequena instalação piloto que permitirá testar a tecnologia em escala semi-industrial já no próximo outono.'],
        ['לדברי ראש המעבדה, הצלחת הפרויקט מדגימה היטב כיצד אילוצים כלכליים עשויים דווקא לעודד חשיבה יצירתית ופריצות דרך הנדסיות.', 'Segundo o chefe do laboratório, o sucesso do projeto demonstra claramente como restrições econômicas podem, na verdade, estimular o pensamento criativo e avanços de engenharia.'],
        ['במקביל להתקדמות המדעית המבטיחה, הרפורמה הירוקה של המשרד להגנת הסביבה תיכנס לתוקף מחייב בתחילת השנה הקרובה.', 'Paralelamente ao avanço científico promissor, a reforma verde do Ministério da Proteção Ambiental entrará em vigor obrigatório no início do próximo ano.'],
        ['התקנות החדשות יחייבו מפעלים גדולים לעמוד ביעדי מחזור מים מחמירים ולדווח על פליטות גזי חממה בשקיפות ציבורית מלאה.', 'Os novos regulamentos obrigarão grandes fábricas a cumprir metas rigorosas de reciclagem de água e relatar emissões de gases de efeito estufa com total transparência pública.'],
        ['חברות שישכילו לאמץ טכנולוגיות נקיות מוקדם יותר ייהנו לא רק מעמידה בדרישות החוק, אלא גם מחיסכון תפעולי משמעותי לאורך זמן.', 'Empresas que souberem adotar tecnologias limpas mais cedo desfrutarão não apenas de conformidade legal, mas também de economia operacional significativa ao longo do tempo.'],
        ['בנוסף לכך, גופי מימון בינלאומיים כבר מעניקים עדיפות ברורה למיזמים שמציגים מדדים שקופים של הפחתת אנרגיה וצמצום פסולת תעשייתית.', 'Além disso, instituições financeiras internacionais já concedem prioridade clara a empreendimentos que apresentam indicadores transparentes de redução energética e diminuição de resíduos industriais.'],
        ['במעבדה שלנו אנו מכשירים כעת דור חדש של סטודנטים לתארים מתקדמים, המשלבים ידע בהנדסת חומרים עם ניתוח נתונים מתקדם.', 'Em nosso laboratório estamos capacitando agora uma nova geração de estudantes de pós-graduação, combinando conhecimento em engenharia de materiais com análise avançada de dados.'],
        ['שילוב זה מאפשר לזהות אנומליות בתהליך הסינון בזמן אמת ולחזות מתי יש צורך בתחזוקה מונעת עוד לפני שמתרחשת ירידה בתפוקה.', 'Essa combinação permite identificar anomalias no processo de filtragem em tempo real e prever quando há necessidade de manutenção preventiva antes mesmo de ocorrer queda na produção.'],
        ['אין ספק כי שיתוף פעולה הדוק ומתמשך בין אקדמיה, תעשייה ורגולציה הוא המפתח להבטחת עתיד בר-קיימא לדורות הבאים.', 'Não há dúvida de que a cooperação estreita e contínua entre academia, indústria e regulação é a chave para garantir um futuro sustentável às próximas gerações.'],
        ['כאשר המחקר המדעי פוגש מדיניות ציבורית אחראית ויוזמה עסקית אמיצה, משבר סביבתי עלול להפוך להזדמנות היסטורית להתחדשות אזורית.', 'Quando a pesquisa científica encontra políticas públicas responsáveis e iniciativa empresarial corajosa, uma crise ambiental pode se transformar em oportunidade histórica de renovação regional.'],
        ['לכן אנו מביטים אל השנה הקרובה באופטימיות זהירה, מתוך הבנה שהפתרונות שנבנים היום יעצבו את איכות החיים של מחר.', 'Por isso olhamos para o próximo ano com otimismo cauteloso, compreendendo que as soluções construídas hoje moldarão a qualidade de vida de amanhã.'],
        ['כבר בחודש הבא נציג את הדוח המלא בפני ועדת ההיגוי הלאומית כדי לקדם שיתופי פעולה אזוריים נוספים במזרח התיכון.', 'Já no próximo mês apresentaremos o relatório completo ao comitê diretor nacional para promover novas cooperações regionais no Oriente Médio.'],
        ['הדרך לקיימות אמיתית עוד ארוכה, אך כל פריצת דרך מדעית מקרבת אותנו צעד נוסף לעבר משק מים יציב ובטוח.', 'O caminho para a sustentabilidade real ainda é longo, mas cada avanço científico nos aproxima mais um passo de uma economia hídrica estável e segura.'],
      ],
      glossary: [
        ['תקציב', 'orçamento', '/takˈtsiv/'],
        ['התפלה', 'dessalinização', '/hatpaˈla/'],
        ['שחיקה', 'desgaste / erosão', '/ʃχiˈka/'],
        ['אילוצים', 'restrições / limitações', '/ilutˈsim/'],
        ['תוקף', 'vigor / validade', '/ˈtokef/'],
        ['בר-קיימא', 'sustentável', '/baʁ kajˈma/'],
      ],
      questions: [
        {
          prompt: 'כיצד הצליח צוות המחקר להתגבר על המגבלה התקציבית?',
          options: [
            'באמצעות הפסקת הניסויים במעבדה',
            'באמצעות קיצוץ שעות העבודה של החוקרים',
            'באמצעות פנייה למפעלים בחו״ל בלבד',
            'באמצעות פיתוח ממברנות חכמות מחומרים מקומיים במקום ציוד מיובא יקר',
          ],
          correctIndex: 3,
          explanation: 'במשפט הרביעי נאמר שפותחו ממברנות חכמות מחומרים מקומיים וזמינים במקום ציוד מיובא ויקר.',
        },
        {
          prompt: 'מה טוען ראש המעבדה לגבי הקשר בין אילוצים כלכליים ליצירתיות?',
          options: [
            'שאילוצים כלכליים עשויים דווקא לעודד חשיבה יצירתית',
            'שאילוצים כלכליים מונעים כל חדשנות מדעית',
            'שיצירתיות תלויה אך ורק בתקציבים גדולים',
            'שהרפורמה הירוקה תבטל את הצורך במחקר',
          ],
          correctIndex: 0,
          explanation: 'ראש המעבדה ציין כי אילוצים כלכליים עשויים דווקא לעודד חשיבה יצירתית ופריצות דרך הנדסיות.',
        },
        {
          prompt: 'מהי משמעות המילה «הדוק» במשפט האחרון?',
          options: [
            'רופף ומרוחק',
            'קרוב, אינטנסיבי ומשמעותי',
            'זמני וקצר טווח',
            'חסוי ובלתי פורמלי',
          ],
          correctIndex: 1,
          explanation: '«שיתוף פעולה הדוק» מתאר שיתוף פעולה קרוב, צמוד ואפקטיבי מאוד.',
        },
      ],
    },
  ]),
];
