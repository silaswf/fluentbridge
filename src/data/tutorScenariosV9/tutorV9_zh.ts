/**
 * @file src/data/tutorScenariosV9/tutorV9_zh.ts
 * @description Expansão v9.0 de +10 cenários de conversação para o Tutor IA em Chinês (Mandarim).
 * @exports ZH_TUTOR_SCENARIOS_V9
 */
import type { AITutorScenario } from '../../types/learning';

export const ZH_TUTOR_SCENARIOS_V9: AITutorScenario[] = [
  // ==================== A1 (2) ====================
  {
    id: 'tut-zh-v9-1',
    languageCode: 'zh',
    titlePt: 'Provando Roupas e Cores na Loja',
    titleEn: '在服装店试穿与挑选尺码',
    level: 'A1',
    personaName: '小美 (Xiǎoměi)',
    personaRole: 'Vendedora de loja de roupas em Xangai',
    settingPt: 'Você quer experimentar um casaco, perguntar se há tamanho M e ver outra cor.',
    goalsPt: [
      'Pedir para experimentar usando 「可以试穿一下吗？」',
      'Perguntar sobre tamanho e cor (中号 / 黑色)',
      'Dizer se ficou bom ou grande demais',
    ],
    openingEn: '欢迎光临！您想看看什么衣服？这件外套很受欢迎。',
    openingPt: 'Bem-vindo(a)! Que tipo de roupa gostaria de ver? Este casaco é bem popular.',
    initialSuggestions: [
      '请问这件外套可以试穿一下吗？',
      '有没有中号（M号）的？我想要黑色的。',
      '这件有点儿大，有小一点儿的吗？',
    ],
  },
  {
    id: 'tut-zh-v9-2',
    languageCode: 'zh',
    titlePt: 'Na Farmácia: Sintomas Simples',
    titleEn: '在药店买药与描述症状',
    level: 'A1',
    personaName: '王药师 (Farmacêutico Wáng)',
    personaRole: 'Farmacêutico em Pequim',
    settingPt: 'Você está com dor de cabeça e febre leve. Descreva os sintomas e pergunte como tomar o remédio.',
    goalsPt: [
      'Descrever sintomas simples (头疼 / 发烧)',
      'Perguntar qual remédio tomar e quantas vezes ao dia',
      'Confirmar se deve tomar após as refeições',
    ],
    openingEn: '你好，请问你哪里不舒服？需要买什么药？',
    openingPt: 'Olá, onde está sentindo desconforto? Que remédio precisa comprar?',
    initialSuggestions: [
      '我今天有点儿头疼，也有一点儿发烧。',
      '请问这个药一天吃几次，每次吃几片？',
      '饭后吃还是饭前吃？谢谢您！',
    ],
  },

  // ==================== A2 (2) ====================
  {
    id: 'tut-zh-v9-3',
    languageCode: 'zh',
    titlePt: 'Check-in e Troca de Quarto no Hotel',
    titleEn: '酒店入住与更换房间',
    level: 'A2',
    personaName: '陈经理 (Gerente Chén)',
    personaRole: 'Recepcionista de hotel em Hangzhou',
    settingPt: 'Você fez reserva, mas o quarto está muito barulhento e o Wi-Fi não conecta. Peça educadamente a troca de quarto.',
    goalsPt: [
      'Informar o nome da reserva e fazer o check-in',
      'Explicar o problema do barulho e do Wi-Fi',
      'Pedir um quarto mais silencioso em andar mais alto',
    ],
    openingEn: '您好，欢迎入住！请问您预订的是什么房型？可以看一下您的护照吗？',
    openingPt: 'Olá, bem-vindo(a)! Qual tipo de quarto reservou? Posso ver seu passaporte?',
    initialSuggestions: [
      '我预订了一间大床房，这是我的护照。',
      '不好意思，刚才那个房间靠马路太吵了，而且Wi-Fi连不上。',
      '请问可以帮我换一间高楼层安静一点儿的房间吗？',
    ],
  },
  {
    id: 'tut-zh-v9-4',
    languageCode: 'zh',
    titlePt: 'No Banco: Câmbio e Cartão Internacional',
    titleEn: '在银行兑换外币与办理业务',
    level: 'A2',
    personaName: '赵专员 (Atendente Zhào)',
    personaRole: 'Atendente bancário em Shenzhen',
    settingPt: 'Você precisa trocar dólares por yuans e perguntar sobre taxas de transferência e uso do cartão.',
    goalsPt: [
      'Pedir para trocar moeda e perguntar a cotação (汇率)',
      'Perguntar se há taxa de serviço (手续费)',
      'Confirmar o limite diário de saque no caixa eletrônico',
    ],
    openingEn: '您好，请问今天要办理什么业务？请先告诉我您想兑换多少。',
    openingPt: 'Olá, qual serviço gostaria de realizar hoje? Diga-me quanto deseja trocar.',
    initialSuggestions: [
      '我想把五百美元换成人民币，今天汇率是多少？',
      '请问兑换外币需要收手续费吗？',
      '我的银行卡在自动取款机每天最多可以取多少钱？',
    ],
  },

  // ==================== B1 (2) ====================
  {
    id: 'tut-zh-v9-5',
    languageCode: 'zh',
    titlePt: 'Entrevista de Emprego: Pontos Fortes e Projetos',
    titleEn: '求职面试：个人优势与项目经验',
    level: 'B1',
    personaName: '林总监 (Diretor Lín)',
    personaRole: 'Diretor de Produto em empresa de tecnologia',
    settingPt: 'Você está em uma entrevista em mandarim. Apresente sua experiência, pontos fortes e como resolveu um desafio em equipe.',
    goalsPt: [
      'Resumir trajetória profissional com conectores claros',
      'Explicar um projeto anterior e seu papel nele',
      'Fazer uma pergunta estratégica sobre a vaga',
    ],
    openingEn: '你好！感谢你今天来参加面试。请先简单介绍一下你的工作经历和最突出的优势。',
    openingPt: 'Olá! Obrigado por vir à entrevista hoje. Primeiro, apresente brevemente sua experiência e seu maior ponto forte.',
    initialSuggestions: [
      '我在上一家公司负责数据分析，有三年团队协作的经验。',
      '我的优势是学习能力强，而且善于在压力下解决问题。',
      '请问这个职位在入职前三个月的主要目标是什么？',
    ],
  },
  {
    id: 'tut-zh-v9-6',
    languageCode: 'zh',
    titlePt: 'Aluguel de Apartamento e Contrato',
    titleEn: '租房看房与沟通合同条款',
    level: 'B1',
    personaName: '周房东 (Proprietário Zhōu)',
    personaRole: 'Proprietário de apartamento em Chengdu',
    settingPt: 'Você visita um apartamento e precisa negociar o valor do aluguel, caução (押金) e manutenção de eletrodomésticos.',
    goalsPt: [
      'Perguntar o que está incluído no aluguel (condomínio, água, internet)',
      'Negociar o valor do caução e o prazo mínimo do contrato',
      'Confirmar quem paga por reparos de manutenção',
    ],
    openingEn: '这套房子采光很好，离地铁站只有五分钟。你觉得怎么样？有什么问题尽管问。',
    openingPt: 'Este apartamento tem ótima iluminação e fica a 5 minutos do metrô. O que achou? Pode perguntar o que quiser.',
    initialSuggestions: [
      '房子很不错，请问房租包含物业费和宽带费吗？',
      '通常押金是一个月还是两个月？可以签一年的合同吗？',
      '如果空调或洗衣机坏了，由谁来负责维修呢？',
    ],
  },

  // ==================== B2 (2) ====================
  {
    id: 'tut-zh-v9-7',
    languageCode: 'zh',
    titlePt: '企业中的数字隐私与人工智能伦理',
    titleEn: '企业中的数字隐私与人工智能伦理',
    level: 'B2',
    personaName: '孙顾问 (Sūn)',
    personaRole: '信息安全负责人',
    settingPt: '你的团队希望引入生成式人工智能工具，但存在客户数据泄露风险。请就切实可行的治理方案展开讨论。',
    goalsPt: [
      '使用让步与对比结构（尽管……但是…… / 一方面……另一方面……）',
      '平衡效率提升与数据隐私保护',
      '提出实用的数据治理与脱敏措施',
    ],
    openingEn: '大家都在讨论用生成式AI提高效率，但客户数据的隐私安全怎么保障？你认为我们应该全面禁止还是有条件开放？',
    openingPt: '大家都在讨论用生成式AI提高效率，但客户数据的隐私安全怎么保障？你认为我们应该全面禁止还是有条件开放？',
    initialSuggestions: [
      '尽管AI能大幅提升工作效率，但绝不能把未脱敏的客户信息输入外部系统。',
      '一方面我们需要鼓励技术创新，另一方面必须建立严格的数据分级与访问权限。',
      '我建议部署本地化模型，并对所有员工进行网络安全合规培训。',
    ],
  },
  {
    id: 'tut-zh-v9-8',
    languageCode: 'zh',
    titlePt: '企业危机公关与正式致歉声明',
    titleEn: '企业危机公关与正式致歉声明',
    level: 'B2',
    personaName: '郭主编 (Guō)',
    personaRole: '采访你的财经记者',
    settingPt: '一次物流延误影响了数千名客户订单。请以透明、克制且专业的态度回应媒体提问并说明补偿方案。',
    goalsPt: [
      '以正式、沉稳的措辞承担责任',
      '避免推诿并清晰说明整改措施',
      '公布对受影响客户的合理补偿方案',
    ],
    openingEn: '贵公司这次物流延误引发了不少消费者投诉，请问问题出在哪里？你们打算如何挽回用户信任？',
    openingPt: '贵公司这次物流延误引发了不少消费者投诉，请问问题出在哪里？你们打算如何挽回用户信任？',
    initialSuggestions: [
      '首先，我们对受影响的消费者致以诚挚的歉意，此次延误确实暴露了仓储调度的不足。',
      '目前我们已经增派了应急运力，预计在四十八小时内完成全部积压订单的配送。',
      '作为补偿，我们将为所有受影响用户提供运费全额退还及无门槛优惠券。',
    ],
  },

  // ==================== C1 (2) ====================
  {
    id: 'tut-zh-v9-9',
    languageCode: 'zh',
    titlePt: '商业合同条款谈判与违约责任',
    titleEn: '商业合同条款谈判与违约责任',
    level: 'C1',
    personaName: '何律师 (Hé)',
    personaRole: '北京律所合伙人',
    settingPt: '你正在谈判一份技术合作协议，需要限制间接损失赔偿责任并调整保密期限条款。',
    goalsPt: [
      '准确使用法律术语（不可抗力 / 违约金 / 间接损失）',
      '运用外交式缓和表达保持合作基调',
      '达成双方均可接受的条款文本',
    ],
    openingEn: '关于这份技术合作协议，贵方对第九条的违约责任和保密期限似乎还有保留意见，请具体谈谈。',
    openingPt: '关于这份技术合作协议，贵方对第九条的违约责任和保密期限似乎还有保留意见，请具体谈谈。',
    initialSuggestions: [
      '第九条中关于间接损失的赔偿范围过于宽泛，我们希望将其限定在直接经济损失之内。',
      '就保密义务而言，行业惯例通常在协议终止后维持三年，不知贵方是否可以接受？',
      '如果能把不可抗力的通知期限放宽至五个工作日，双方在执行层面会更加稳妥。',
    ],
  },
  {
    id: 'tut-zh-v9-10',
    languageCode: 'zh',
    titlePt: 'C1高峰论坛：能源转型与政策博弈',
    titleEn: 'C1高峰论坛：能源转型与政策博弈',
    level: 'C1',
    personaName: '陆院士 (Lù)',
    personaRole: '上海国际论坛主持人',
    settingPt: '你受邀参加关于工业脱碳、社会成本与国际合作的跨学科论坛，需要就转型挑战发表深度观点。',
    goalsPt: [
      '以C1级正式语体融合经济、环境与外交词汇',
      '运用设问与排比等高阶演讲修辞',
      '以有说服力的总结回应关于转型成本的质疑',
    ],
    openingEn: '在减碳目标与制造业竞争力之间，发展中经济体往往面临两难。您认为政策制定者该如何平衡短期阵痛与长期红利？',
    openingPt: '在减碳目标与制造业竞争力之间，发展中经济体往往面临两难。您认为政策制定者该如何平衡短期阵痛与长期红利？',
    initialSuggestions: [
      '如果只算眼前的账，绿色转型看似代价高昂；但从产业升级的维度来看，这恰恰是重塑核心竞争力的契机。',
      '关键在于建立精准的财政过渡机制，确保传统行业劳动者不会在转型浪潮中被边缘化。',
      '归根结底，气候治理不是零和博弈，唯有技术共享与制度协同，才能实现真正的共赢。',
    ],
  },
];
