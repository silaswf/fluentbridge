/**
 * @file src/data/curriculum/extensiveReading/ext_zh.ts
 * @description F5 (Wave C) — Leitura extensiva autoral em chinês mandarim (B1/B2/C1): 1 passagem genuína por unidade com 3-5 parágrafos conectados em chinês natural sem espaços artificiais e com pontuação chinesa (`。，！？、`), wordCount real via equivalência lexical CJK (`countWords`), glossário (8, tradução PT), targetWords verbatim e 4 questões (literal, inference, vocab_in_context, purpose) em mandarim respondíveis a partir do texto. Níveis B2/C1 100% no idioma-alvo (somente glossário/título PT fora do texto pedagógico). Criado pela FluentBridge (fonte 'FluentBridge autoral').
 * @exports EXTENSIVE_READING_ZH, ExtensiveReadingData
 */
import type { ExtensiveReadingStep } from '../../../types/learning';

/** Conteúdo autoral de `extensive_reading` (sem `id`/`type`, preenchidos pelo merge). */
export type ExtensiveReadingData = Omit<ExtensiveReadingStep, 'id' | 'type'>;

export const EXTENSIVE_READING_ZH: Record<string, ExtensiveReadingData> = {
  "zh-b1-1": {
    "title": "“把”字句的核心用法",
    "titlePt": "A Construção 把 (bǎ): Movendo Objetos com Precisão",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "周六早上，搬家公司的货车快到小区了，小雨赶紧把客厅里的书都装进纸箱，明则把冬天的衣服整齐地叠好，再放进另一个大箱子。他们还把厨房里的碗盘用厚纸包住，因为这些东西在路上很容易碰坏。",
      "收拾到一半时，明发现桌上有一杯咖啡不小心被他碰洒了，他马上拿来纸巾把桌面擦干净，又顺手把窗户关上，免得外面的雨水飘进来。小雨把重要的文件和护照放进自己的背包里，这样在新家还没有整理好之前，这些贵重物品也不容易弄丢。她还把新家的详细地址写在纸上交给搬家师傅，免得司机找错小区。",
      "货车到楼下后，师傅把箱子一件件搬上车，又把书桌和椅子拆好装进车厢。小雨负责在楼下看着行李，明则跟着师傅上楼检查，确认有没有落下的东西。离开旧家前，他们把空调和灯都关掉，再把门锁好。到了新家以后，两人先安排好床和书桌的位置，然后才开始慢慢整理房间。那些提前单独装进小箱子的厨房易碎品，等师傅把大件物品从旧家拿走并送到新家后，两人再一件件拿出来摆放整齐。"
    ],
    "wordCount": 185,
    "glossary": [
      {
        "word": "整理",
        "translation": "arrumar; organizar"
      },
      {
        "word": "装进",
        "translation": "colocar dentro"
      },
      {
        "word": "关上",
        "translation": "fechar"
      },
      {
        "word": "放进",
        "translation": "colocar"
      },
      {
        "word": "拿走",
        "translation": "levar embora"
      },
      {
        "word": "安排",
        "translation": "programar; arrumar"
      },
      {
        "word": "纸箱",
        "translation": "caixa de papelão"
      },
      {
        "word": "易碎品",
        "translation": "itens frágeis"
      }
    ],
    "targetWords": [
      "装进",
      "关上",
      "整理",
      "放进",
      "安排",
      "拿走"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "小雨先把什么装进纸箱？",
        "options": [
          "书和冬季衣服",
          "空调和电灯",
          "咖啡杯和碗盘",
          "护照和重要文件"
        ],
        "correctIndex": 0,
        "explanation": "第一段写她把客厅的书装进纸箱，又把冬衣放进大箱子。"
      },
      {
        "kind": "inference",
        "prompt": "为什么小雨把文件和护照放在自己的背包里？",
        "options": [
          "因为背包比纸箱更轻",
          "因为新家还没有收拾好，这样不容易丢失",
          "因为她打算当天去银行",
          "因为师傅没有带背包"
        ],
        "correctIndex": 1,
        "explanation": "原文说新家未整理好之前，贵重物品放在背包里不会弄丢。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“装进”在文中是什么意思？",
        "options": [
          "从箱子里拿出来",
          "放进容器里面",
          "把箱子封好",
          "把东西搬上车"
        ],
        "correctIndex": 1,
        "explanation": "“把书装进纸箱”就是把书放进容器里面。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "搬家当天两人如何收拾和搬运物品",
          "一家咖啡店如何打扫桌面",
          "小雨如何申请新的护照",
          "司机如何找到小区地址"
        ],
        "correctIndex": 0,
        "explanation": "全文围绕搬家当天的打包、关门窗和在新家安置家具展开。"
      }
    ],
    "hintTip": "“把”字句表示对一个具体对象采取动作，常把对象放在动词前：把书装进箱子、把灯关上。"
  },
  "zh-b1-2": {
    "title": "被动句“被 / 让 / 叫”",
    "titlePt": "Voz Passiva com 被 (bèi), 让 & 叫",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "早上出门前，天空还很晴朗，明拿着新买的伞走在去地铁站的路上。没想到走到半路，乌云突然聚拢过来，天上紧接着下起倾盆大雨，风也吹得很大。他的新鞋很快被雨水淋湿了，裤脚也被地面的积水弄脏了，他只好站在路边商铺的屋檐下等雨小一点再继续走。",
      "好不容易走到地铁站，却听说地铁因为设备故障被临时停运了。站台上的广播不停地通知大家，可以到出口处办理退票手续。很多上班族被堵在站里，心里都非常着急。就在这时，明收到公司的消息，说今天可以先在家线上办公。他赶忙给领导发消息说明情况，又提醒还没出门的同事不要冒雨赶路。",
      "中午雨停以后，明回到家赶紧洗了热水脚，换上干爽的袜子，再把湿鞋放在通风的阳台上慢慢晾干。下午他虽然没有去公司，却在书桌前认真地把负责的季度报告全部完成了。领导看过报告以后，在工作群里表扬他处理突发情况十分冷静。明笑着回复说，幸好手机没有被雨水淋坏，要不然今天的重要工作真的会被耽误了。"
    ],
    "wordCount": 179,
    "glossary": [
      {
        "word": "被",
        "translation": "ser (voz passiva)"
      },
      {
        "word": "淋湿",
        "translation": "molhar"
      },
      {
        "word": "停运",
        "translation": "interromper operação"
      },
      {
        "word": "退票",
        "translation": "devolver bilhete"
      },
      {
        "word": "线上办公",
        "translation": "trabalho remoto"
      },
      {
        "word": "突发情况",
        "translation": "situação inesperada"
      },
      {
        "word": "表扬",
        "translation": "elogiar"
      },
      {
        "word": "耽误",
        "translation": "atrasar"
      }
    ],
    "targetWords": [
      "被",
      "淋湿",
      "停运",
      "线上办公",
      "表扬",
      "耽误"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "明的新鞋为什么被淋湿？",
        "options": [
          "因为他忘记带伞出门",
          "因为半路突然下起大雨",
          "因为地铁站漏水",
          "因为积水太深"
        ],
        "correctIndex": 1,
        "explanation": "第二句说走到半路突然下大雨，新鞋被雨水淋湿。"
      },
      {
        "kind": "inference",
        "prompt": "地铁停运后，明为什么没有继续等车？",
        "options": [
          "公司通知他可以先在家线上办公",
          "他已经买到了退票",
          "雨很快就停了",
          "领导让他马上赶到公司"
        ],
        "correctIndex": 0,
        "explanation": "文中说公司通知今天可先在家线上办公，他随即发消息说明情况。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“停运”在这里指什么？",
        "options": [
          "列车暂时停止运行",
          "商店关门休息",
          "员工提前下班",
          "车站开始检修"
        ],
        "correctIndex": 0,
        "explanation": "“地铁因为故障被临时停运”就是列车暂时停止运行。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要讲述了什么？",
        "options": [
          "明在下雨和地铁停运时如何调整工作安排",
          "明如何修理一双湿鞋",
          "公司如何处理地铁故障",
          "同事如何办理退票手续"
        ],
        "correctIndex": 0,
        "explanation": "全文讲述明遇到大雨和地铁停运后改为在家办公并完成报告。"
      }
    ],
    "hintTip": "“被”字句常强调承受者不希望发生的事，如鞋被淋湿、地铁被停运；在口语里也可用“让、叫”代替“被”。"
  },
  "zh-b1-3": {
    "title": "趋向补语",
    "titlePt": "Complementos Direcionais (上来, 下去, 进来, 出去)",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "小李第一次去一家新公司参加正式面试，心里既期待又有点紧张。出门前，他把要用的个人简历和相关资料都放进文件夹里，还在手机地图上仔细查好了乘车路线。到达公司后，他先走进宽敞的一楼大厅，向前台工作人员说明来意。等前台帮他完成来访登记以后，他才拿着访客证乘电梯上去。",
      "推门走进会议室，经理和主管已经在里面等着了。面试时，经理问了他不少专业问题，小李一边认真听，一边把对方常用的地道表达记下来。经理还让他把以前做过的项目介绍清楚，小李没有紧张，而是有条理地说出自己的想法，还主动把当时遇到的困难和解决办法都讲了出来。",
      "面试结束后，经理陪他走出会议室，又热情地把他送到电梯口告别。小李礼貌地向大家道谢，随后快步走出大楼，乘车回家静候通知。在回家的路上，他回想刚才的对话，发现自己学到了不少实用的趋向表达，比如进来、出去、上去和下来。他决定晚上把这些词再读熟，以后真的进了公司工作，就不会弄错说话的方向感了。"
    ],
    "wordCount": 180,
    "glossary": [
      {
        "word": "记下来",
        "translation": "anotar"
      },
      {
        "word": "上去",
        "translation": "subir"
      },
      {
        "word": "进来",
        "translation": "entrar"
      },
      {
        "word": "出去",
        "translation": "sair"
      },
      {
        "word": "表达",
        "translation": "expressão"
      },
      {
        "word": "前台",
        "translation": "recepção"
      },
      {
        "word": "登记",
        "translation": "registrar"
      },
      {
        "word": "文件夹",
        "translation": "pasta de arquivos"
      }
    ],
    "targetWords": [
      "记下来",
      "上去",
      "进来",
      "出去",
      "登记",
      "表达"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "小李到了公司大厅后先做什么？",
        "options": [
          "直接乘电梯上楼",
          "向经理介绍项目",
          "向听前台说明来意并登记",
          "在楼下等面试官"
        ],
        "correctIndex": 2,
        "explanation": "原文写他向大厅前台说明来意，登记后才乘电梯上去。"
      },
      {
        "kind": "inference",
        "prompt": "为什么小李面试时记下经理的表达？",
        "options": [
          "因为他想学习这样的说法",
          "因为经理让他做笔记",
          "因为他忘记了问题",
          "因为面试要检查笔记"
        ],
        "correctIndex": 0,
        "explanation": "他一边听一边把好的表达记下来，之后还想复习这些词。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“记下来”在这里是什么意思？",
        "options": [
          "把写错的词改掉",
          "把听到的内容写下保存",
          "把资料放进文件夹",
          "把问题背诵一遍"
        ],
        "correctIndex": 1,
        "explanation": "“把好的表达记下来”就是把听到的话语写下留存。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "小李第一次面试的经过和学习",
          "前台如何登记访客",
          "经理如何安排面试问题",
          "小李如何复习汉字"
        ],
        "correctIndex": 0,
        "explanation": "全文讲述小李去新公司面试、登记、回答问题并学习表达的过程。"
      }
    ],
    "hintTip": "趋向补语表示动作的方向：上、下来到说话者这边，去表示离开；进、来常用于进入某处，如走进来、送出去。"
  },
  "zh-b1-4": {
    "title": "职场沟通与表达观点",
    "titlePt": "Trabalho, Entrevista & Expressando Opinião",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "王先生昨天参加了一家跨国公司的最终面试。为了表示重视，他提前十分钟到了办公室，先礼貌地向助理介绍了自己。正式开始后，面试官不仅问了他的工作经验，还问他对团队合作的看法。王先生沉稳地回答，在我看来，团队里解决问题的能力比什么都重要。",
      "谈到过去的项目时，他详细讲述了自己如何带领小组提高工作效率。在他负责的那段时间里，团队不仅每次都按时完成了任务，还减少了很多不必要的会议，让大家能把精力放在核心业务上。面试官听后点头表示认可，接着又问，如果队员之间的意见不一样，他会怎么处理。",
      "王先生回答说，他会先耐心听完大家的理由，再一起寻找对双方都有利的解决办法。面试结束前，他真诚地感谢面试官给他这个机会，并表示很想加入贵团队，发挥自己的专业优势。回家后，王先生立刻给公司写了一封感谢信，简单回顾了当天的谈话内容。幸好他事先听从了朋友的建议，提前准备了几个具体例子，因为面试官往往更相信真实的故事，而不是空泛的自我评价。"
    ],
    "wordCount": 184,
    "glossary": [
      {
        "word": "经验",
        "translation": "experiência"
      },
      {
        "word": "团队",
        "translation": "equipe"
      },
      {
        "word": "效率",
        "translation": "eficiência"
      },
      {
        "word": "负责",
        "translation": "responsável por"
      },
      {
        "word": "专业",
        "translation": "profissional"
      },
      {
        "word": "往往",
        "translation": "frequentemente"
      },
      {
        "word": "建议",
        "translation": "sugestão"
      },
      {
        "word": "感谢",
        "translation": "agradecer"
      }
    ],
    "targetWords": [
      "经验",
      "效率",
      "负责",
      "专业",
      "感谢",
      "建议"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "面试官除了问经验，还问了王先生什么看法？",
        "options": [
          "对薪资的看法",
          "对团队合作的看法",
          "对加班的看法",
          "对新办公室的看法"
        ],
        "correctIndex": 1,
        "explanation": "第一段说面试官还问他对团队合作的看法。"
      },
      {
        "kind": "inference",
        "prompt": "从王先生的回答可以看出他怎样处理意见不一致？",
        "options": [
          "先听大家的理由，再找对双方有利的办法",
          "直接决定，不听别人说",
          "把问题交给领导处理",
          "让团队投票决定"
        ],
        "correctIndex": 0,
        "explanation": "他回答先听大家理由，再一起找对双方都有利的办法。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“在我看来”在文中起什么作用？",
        "options": [
          "表示时间已经到了",
          "表示个人观点",
          "表示感谢对方",
          "表示过去的经验"
        ],
        "correctIndex": 1,
        "explanation": "“在我看来，解决问题能力重要”是在表达个人观点。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要讲了什么？",
        "options": [
          "王先生如何准备一次考试",
          "王先生参加面试并表达观点",
          "公司如何提高工作效率",
          "团队如何减少会议"
        ],
        "correctIndex": 1,
        "explanation": "全文围绕王先生的面试过程、观点表达和感谢信展开。"
      }
    ],
    "hintTip": "表达观点可用“在……看来”“我认为”“不仅……而且……”让回答更有条理，也更得体。"
  },
  "zh-b1-5": {
    "title": "变化趋势与可能补语",
    "titlePt": "Tendências com 越来越, 一…就… & Complemento de Possibilidade",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "这两年，城市里的共享单车越来越多。以前上班族走出地铁站，还要走很远的路才能到公司，遇上赶时间的时候非常焦急；现在一打开手机软件，就能在路边找到车，骑完以后停在公司门口非常方便，顺利解决了日常出行最后一公里的难题。",
      "在学习方面，人们的生活方式变化也很大。越来越多年轻人喜欢用手机软件学外语，只要一打开软件，就能随时随地练习听力和口语。如今学习变得高效多了，以前怎么背也背不下来的生词，现在每天跟着例句看得懂几遍，慢慢也就记熟了。",
      "不过，科技带来的方便也有代价。共享单车数量太多时，有些路口会被乱停的车辆堵住，有些小公司甚至因为成本太高而买不起新的维修配件，后期维护起来很麻烦。市政部门表示，以后会划出专门的停车区域，希望大家都能把车停整齐。这种出行方式的普及节省了大家的时间，也让城市空间得到更合理的利用；只有共同遵守规则，城市才会越来越干净方便，共享单车也才能真正成为生活的帮手。"
    ],
    "wordCount": 178,
    "glossary": [
      {
        "word": "越来越",
        "translation": "cada vez mais"
      },
      {
        "word": "随时随地",
        "translation": "a qualquer hora e lugar"
      },
      {
        "word": "高效",
        "translation": "eficiente"
      },
      {
        "word": "看得懂",
        "translation": "conseguir entender"
      },
      {
        "word": "买不起",
        "translation": "não conseguir comprar"
      },
      {
        "word": "普及",
        "translation": "popularizar-se"
      },
      {
        "word": "方便",
        "translation": "conveniente"
      },
      {
        "word": "维护",
        "translation": "manutenção"
      }
    ],
    "targetWords": [
      "越来越",
      "随时随地",
      "高效",
      "看得懂",
      "买不起",
      "方便"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "共享单车解决了什么问题？",
        "options": [
          "最后一公里的出行问题",
          "停车收费的问题",
          "手机信号的问题",
          "地铁拥挤的问题"
        ],
        "correctIndex": 0,
        "explanation": "第一段明说共享单车解决了最后一公里难题。"
      },
      {
        "kind": "inference",
        "prompt": "为什么越来越多年轻人用手机学外语？",
        "options": [
          "因为手机软件打开就能随时随地练习，很高效",
          "因为学校取消了英语课",
          "因为老师不再布置作业",
          "因为书店关门了"
        ],
        "correctIndex": 0,
        "explanation": "文中说只要打开软件就能随时随地练习，学习变得高效。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“看得懂”在文中表示什么？",
        "options": [
          "能够理解内容",
          "愿意购买",
          "可以免费使用",
          "需要别人帮助"
        ],
        "correctIndex": 0,
        "explanation": "句子说单词每天看得懂几遍，慢慢就熟悉了，即能够理解。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要讨论什么？",
        "options": [
          "共享单车的维修方法",
          "城市生活越来越方便的变化及问题",
          "地铁站的建设过程",
          "年轻人如何买新自行车"
        ],
        "correctIndex": 1,
        "explanation": "全文谈城市出行和手机学习的变化，也提到停车和维护问题。"
      }
    ],
    "hintTip": "“越来越”表示持续变化；“一……就……”强调动作紧接着发生；“看得懂、买不起”是可能补语。"
  },
  "zh-b1-6": {
    "title": "数字生活与科技应用",
    "titlePt": "Tecnologia, Aplicativos Chineses & Vida Digital",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "周一早上，小雨打开电脑，准备参加部门的线上会议。可就在这时，她发现系统提示软件版本过旧，同事发来的附件怎么也打不开。眼看会议快开始了，她没有慌张，先退出账号，再抓紧时间更新客户端，然后重新登录试了一次，终于顺利看到了里面的文件。",
      "会议开始后，负责技术的同事在屏幕上共享了新版系统的操作流程，一步步演示重点功能。小雨一边仔细看，一边在聊天区写下自己不懂的问题，请同事帮忙解答。会后，她又及时下载了演示文稿，把重要的账号密码设置要求记在笔记本上。同时，她还提醒自己，以后登录任何办公软件都要注意检查隐私设置。",
      "下午，领导通知大家准时参加线上培训，强调每个人都要学会用云盘安全地传递文件。小雨提前把相关资料整理好，确认格式无误后上传到指定文件夹。上传成功后，她马上给同事发消息说附件已经发过去了，如果有问题可以随时联系她。这次经历让她明白，遇到技术问题时先更新再重试，往往能最快解决。"
    ],
    "wordCount": 176,
    "glossary": [
      {
        "word": "共享",
        "translation": "compartilhar"
      },
      {
        "word": "附件",
        "translation": "anexo"
      },
      {
        "word": "密码",
        "translation": "senha"
      },
      {
        "word": "下载",
        "translation": "baixar"
      },
      {
        "word": "线上会议",
        "translation": "reunião online"
      },
      {
        "word": "准时",
        "translation": "pontual"
      },
      {
        "word": "屏幕",
        "translation": "tela"
      },
      {
        "word": "隐私设置",
        "translation": "configurações de privacidade"
      }
    ],
    "targetWords": [
      "共享",
      "附件",
      "下载",
      "线上会议",
      "准时",
      "屏幕"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "小雨打不开附件时先做了什么？",
        "options": [
          "重新安装电脑系统",
          "退出账号并更新客户端",
          "给同事打电话",
          "删除所有文件"
        ],
        "correctIndex": 1,
        "explanation": "她先退出账号，更新客户端，再重新登录重试。"
      },
      {
        "kind": "inference",
        "prompt": "小雨从这次经历中学到了什么？",
        "options": [
          "遇到技术问题先更新再重试，常能快速解决",
          "附件只能用云盘发送",
          "密码应该写在纸上",
          "会议必须在办公室开"
        ],
        "correctIndex": 0,
        "explanation": "最后一段说遇到技术问题先更新再重试往往能最快解决。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“准时”在这里是什么意思？",
        "options": [
          "提前很多天",
          "按规定的时间",
          "慢慢地",
          "认真地"
        ],
        "correctIndex": 1,
        "explanation": "领导通知大家准时参加培训，就是按规定时间到。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "小雨如何解决软件问题并参加线上培训",
          "公司如何设计新版系统",
          "同事如何设置隐私密码",
          "云盘如何储存文件"
        ],
        "correctIndex": 0,
        "explanation": "全文讲述小雨更新软件、参加线上会议并上传资料的经历。"
      }
    ],
    "hintTip": "谈数字生活可用“登录、下载、共享屏幕、附件、更新客户端”等词，遇到问题先退出重试或更新版本。"
  },
  "zh-b1-7": {
    "title": "时间顺序与叙事表达",
    "titlePt": "Contando Histórias & Sequência Temporal (先…再…然后…最后)",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "昨天，明要坐早班飞机去外地出差。出门前，他先把行李箱仔细检查了一遍，然后拿着证件匆忙赶去机场。没想到走到半路，前方路段突然发生交通事故而严重堵车，出租车司机只能慢慢地绕小路行驶。到了航站楼后，明背着包一路小跑，最终赶在舱门关闭前五分钟顺利登机，真是惊险极了。",
      "其实，一路上的麻烦还不止这一桩。他先是刚出门就发现忘带护照，只好回家取；拿完护照后，走到小区门口又想起电脑包没带，不得不又跑回去拿。时间就这样一点点被耽误了。好在遇到堵车时他继续保持冷静，先给航空公司打电话确认登机口位置，然后提前在手机上查好安检通道，才没有错过航班。",
      "坐上飞机后，明长长地出了一口气，总算安下心来。回想这次仓促的经历，他决定以后每次出差前一定要先列出物品清单。首先，要把护照、手机和充电器放进背包最外面的口袋；接着，再对照清单逐一核对电脑和其他重要物件；最后，还要预留出足够的时间提前出发，这样才能从容不迫地完成安检和登机。"
    ],
    "wordCount": 181,
    "glossary": [
      {
        "word": "然后",
        "translation": "depois"
      },
      {
        "word": "突然",
        "translation": "de repente"
      },
      {
        "word": "继续",
        "translation": "continuar"
      },
      {
        "word": "首先",
        "translation": "primeiro"
      },
      {
        "word": "接着",
        "translation": "em seguida"
      },
      {
        "word": "最终",
        "translation": "finalmente"
      },
      {
        "word": "护照",
        "translation": "passaporte"
      },
      {
        "word": "登机",
        "translation": "embarcar"
      }
    ],
    "targetWords": [
      "然后",
      "突然",
      "继续",
      "首先",
      "最终",
      "登机"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "明去机场前遇到了什么麻烦？",
        "options": [
          "忘记护照和电脑包，路上又堵车",
          "飞机临时取消",
          "行李箱丢失",
          "手机没有电"
        ],
        "correctIndex": 0,
        "explanation": "文中写他忘带护照和电脑包，路上又堵车。"
      },
      {
        "kind": "inference",
        "prompt": "明最后为什么能赶上飞机？",
        "options": [
          "他提前三小时到了机场",
          "他保持冷静并一路赶到安检登机",
          "朋友开车送他去机场",
          "航空公司为他延误了起飞"
        ],
        "correctIndex": 1,
        "explanation": "他确认登机口后一路小跑赶到安检，最终提前五分钟登机。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“接着”在这里表示什么？",
        "options": [
          "动作在前面的后面发生",
          "动作同时发生",
          "动作没有发生",
          "动作比前面重要"
        ],
        "correctIndex": 0,
        "explanation": "“先……然后……接着……”表示按顺序发生的动作。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要讲述了什么？",
        "options": [
          "明赶飞机时一连串的麻烦和教训",
          "航空公司如何办理登机",
          "明如何整理行李箱",
          "司机如何绕路去机场"
        ],
        "correctIndex": 0,
        "explanation": "全文讲述明赴机场的波折，并总结出门前检查的教训。"
      }
    ],
    "hintTip": "叙述顺序可用“先……再……然后……最后……”把步骤说清楚，时间顺序常常就是故事的线索。"
  },
  "zh-b1-8": {
    "title": "售后服务与沟通解决",
    "titlePt": "Reclamações, Trocas & Atendimento ao Cliente",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "林女士前天在一家网店买了一台新咖啡机。昨天下午收到包裹后，她满怀期待地拆开箱子，插上电源一试，却发现机器根本开不了机。她赶紧拍了视频和照片保存证据，然后打开购物软件给客服发消息，说明了遇到的情况，希望能尽快安排免费退换货。",
      "客服很快回复说，非常抱歉给您带来不便，请您先别担心。对方耐心指导她先在订单页面填写退货单，把咖啡机按原样装回原来的箱子里，再等快递员上门取件。客服同时承诺，仓库收到退回的机器并检查确认属于质量问题后，店里会立刻为她换一台全新的机器，或者按她的要求办理全额退款。",
      "林女士按照客服的要求，把插头和电线整理好放进包裹里，又在纸箱外面工整地写上订单号。两天后，快递员顺利把故障机器取走，新换的咖啡机也很快送到了她家。她试用之后发现运行很稳定，这才放心地给了五星好评，称赞商家售后处理得又快又礼貌。她也总结出经验，网购遇到破损或故障时，先保留照片再冷静沟通，比直接投诉更容易解决问题。"
    ],
    "wordCount": 183,
    "glossary": [
      {
        "word": "退款",
        "translation": "reembolso"
      },
      {
        "word": "包裹",
        "translation": "pacote; encomenda"
      },
      {
        "word": "抱歉",
        "translation": "desculpe"
      },
      {
        "word": "换货",
        "translation": "trocar produto"
      },
      {
        "word": "客服",
        "translation": "atendimento ao cliente"
      },
      {
        "word": "破损",
        "translation": "danificado"
      },
      {
        "word": "投诉",
        "translation": "reclamar"
      },
      {
        "word": "安排",
        "translation": "arranjar; providenciar"
      }
    ],
    "targetWords": [
      "退款",
      "包裹",
      "换货",
      "客服",
      "抱歉",
      "安排"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "林女士的咖啡机有什么问题？",
        "options": [
          "颜色不对",
          "无法开机",
          "声音太大",
          "缺少说明书"
        ],
        "correctIndex": 1,
        "explanation": "第一段说打开一试发现机器根本开不了机。"
      },
      {
        "kind": "inference",
        "prompt": "客服承诺怎样处理这台机器？",
        "options": [
          "直接让她修理",
          "确认质量问题后换新或全额退款",
          "只提供使用说明",
          "让她等一个月"
        ],
        "correctIndex": 1,
        "explanation": "客服说确认质量问题后会换新机或全额退款。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“退换货”在这里是什么意思？",
        "options": [
          "把商品退回去或换一台新的",
          "把钱借给商店",
          "把快递改地址",
          "把包装打开检查"
        ],
        "correctIndex": 0,
        "explanation": "文中安排免费退换货，就是退回或换新商品。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要讲述了什么？",
        "options": [
          "林女士遇到质量问题后顺利退换咖啡机",
          "网店如何销售咖啡机",
          "快递员如何送货上门",
          "林女士如何填写订单"
        ],
        "correctIndex": 0,
        "explanation": "全文讲述林女士联系客服、退回故障机器并收到新机的过程。"
      }
    ],
    "hintTip": "售后沟通先说明问题和证据，再询问退换或退款方案；语气礼貌坚定，比只说投诉更有效。"
  },
  "zh-b1-9": {
    "title": "中国文化与社交礼仪",
    "titlePt": "Cultura, Costumes Chineses & Etiqueta Social",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "外国朋友第一次来中国朋友家做客时，最关心的往往不是礼物的价格，而是送礼物的各种讲究。小雨耐心地告诉他，拜访别人时不要送钟表，因为“送钟”和“送终”同音，在传统文化里听起来不太吉利。相比之下，数字六和八反而最受欢迎，分别代表事事顺利和吉祥发财。",
      "在餐桌上吃饭时，也有许多值得注意的习惯。热情的东道主通常会先给客人倒茶或敬酒，这时客人不用急着把杯子里的酒一口喝干，可以轻轻抿一口，以此表示对主人的尊重。到了结账买单的时候，大家常常会抢着付钱，这并不是为了争面子，而是真心诚意的热情表达。客人如果非要把钱硬塞回去，主人反而会觉得彼此不够亲近。",
      "小雨还提醒说，到别人家做客最好入乡随俗，出发前可以先问清楚是否需要带水果或小点心。进门以后，应当主动向家里的长辈微笑问好。吃饭时切记不要把筷子竖着插在米饭上，也不要在餐桌上大声喧哗。这样做既显得很有礼貌，又能让主人感到被充分尊重。朋友听完连连点头，表示下次做客一定牢记这些细节。"
    ],
    "wordCount": 185,
    "glossary": [
      {
        "word": "礼貌",
        "translation": "educado; cortesia"
      },
      {
        "word": "尊重",
        "translation": "respeitar"
      },
      {
        "word": "习惯",
        "translation": "costume; hábito"
      },
      {
        "word": "面子",
        "translation": "aparência; reputação"
      },
      {
        "word": "敬酒",
        "translation": "brindar"
      },
      {
        "word": "讲究",
        "translation": "cuidado com etiqueta"
      },
      {
        "word": "入乡随俗",
        "translation": "adaptar-se aos costumes locais"
      },
      {
        "word": "买单",
        "translation": "pagar a conta"
      }
    ],
    "targetWords": [
      "礼貌",
      "尊重",
      "习惯",
      "面子",
      "敬酒",
      "入乡随俗"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "文中说送礼物时不要送什么？",
        "options": [
          "水果",
          "钟表",
          "鲜花",
          "茶叶"
        ],
        "correctIndex": 1,
        "explanation": "第二句提醒不要送钟表，因为送钟与送终同音。"
      },
      {
        "kind": "inference",
        "prompt": "大家在买单时抢着付钱说明了什么？",
        "options": [
          "大家想占便宜",
          "这是一种热情的表达",
          "大家忘记带钱包",
          "主人没有钱付款"
        ],
        "correctIndex": 1,
        "explanation": "原文说抢着付钱是一种热情的表达，不是争面子。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“入乡随俗”在这里是什么意思？",
        "options": [
          "回到自己的家乡",
          "按照当地的习惯行事",
          "只和熟人吃饭",
          "把礼物带回家"
        ],
        "correctIndex": 1,
        "explanation": "小雨建议做客时入乡随俗，就是按当地习惯行事。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "中国送礼和做客的礼仪习惯",
          "如何挑选钟表作礼物",
          "年轻人怎样请朋友吃饭",
          "数字六和八的发音"
        ],
        "correctIndex": 0,
        "explanation": "全文介绍送礼禁忌、敬酒买单和做客细节等社交礼仪。"
      }
    ],
    "hintTip": "社交礼仪常和声音、数字的寓意相关；做客时先问好、尊重主人习惯，比准备贵重礼物更重要。"
  },
  "zh-b1-10": {
    "title": "条件句与让步句",
    "titlePt": "Condicionais B1: 只要…就… vs. 只有…才… & 不管",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "今年春天，社区举办了一场面向青少年的演讲比赛。比赛的报名通知写得很清楚：无论是经验丰富的专业选手，还是平时热爱朗诵的业余爱好者，只要年满十八岁就可以报名参加。不过，主办方也明确规定，只有顺利通过初赛的选手，才能正式进入后面的决赛，这样公平的条件让大家都很有干劲。",
      "小雨是一名普通大学生，从小就喜欢读诗和演讲。听到比赛的消息后，她立刻填写资料完成了报名。虽然她以前从未参加过这么大型的比赛，心里难免有些紧张，但她鼓励自己，只要认真准备讲稿并反复练习，就一定能发挥出应有的水平，哪怕最后没有获奖，也能在舞台上收获宝贵的成长。",
      "初赛那天，小雨选择的主题是读书的意义。在台上，她不仅深情地讲述了自己与书籍结缘的故事，还恰当地引用了一句名人名言。尽管刚开始声音还有一点发颤，但评委还是被她的真诚打动，给了很高的分数。后来，她顺利进入了决赛，面对更多的观众，她决定更加努力地打磨细节，并把练习视频发给朋友帮忙提建议，证明只要敢于开口表达，就一定会不断进步。"
    ],
    "wordCount": 192,
    "glossary": [
      {
        "word": "只要",
        "translation": "desde que; se"
      },
      {
        "word": "只有",
        "translation": "só se; somente"
      },
      {
        "word": "无论",
        "translation": "independentemente de"
      },
      {
        "word": "才",
        "translation": "só então"
      },
      {
        "word": "尽管",
        "translation": "apesar de"
      },
      {
        "word": "哪怕",
        "translation": "mesmo que"
      },
      {
        "word": "爱好",
        "translation": "hobby; interesse"
      },
      {
        "word": "报名",
        "translation": "inscrever-se"
      }
    ],
    "targetWords": [
      "只要",
      "只有",
      "无论",
      "尽管",
      "哪怕",
      "报名"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "参加演讲比赛报名的基本条件是什么？",
        "options": [
          "年满十八岁即可报名",
          "必须是专业选手",
          "必须获过奖",
          "必须通过初赛"
        ],
        "correctIndex": 0,
        "explanation": "通知说只要年满十八岁即可报名。"
      },
      {
        "kind": "inference",
        "prompt": "小雨为什么能进入决赛？",
        "options": [
          "她运气很好",
          "她认真准备并在初赛获得高分",
          "评委认识她的老师",
          "她是专业选手"
        ],
        "correctIndex": 1,
        "explanation": "她认真准备，引用名言，评委给了很高的分数。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“只有……才……”在这里强调什么？",
        "options": [
          "条件比较容易满足",
          "这是进入决赛的必要条件",
          "时间已经到了",
          "结果并不重要"
        ],
        "correctIndex": 1,
        "explanation": "只有通过初赛才能进入决赛，说明通过初赛是必要条件。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要讲述了什么？",
        "options": [
          "小雨如何凭借准备进入演讲决赛",
          "社区如何组织报名系统",
          "评委如何给参赛者打分",
          "大学生如何选择演讲题材"
        ],
        "correctIndex": 0,
        "explanation": "全文以小雨参加演讲比赛为例，说明条件句和她的准备过程。"
      }
    ],
    "hintTip": "“只要……就……”表示充分条件，“只有……才……”表示必要条件；“无论、哪怕、尽管”引出让步关系。"
  },
  "zh-v4-b1-1": {
    "title": "专科挂号与处方",
    "titlePt": "Agendamento de Especialista & Receita Médica",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "今天早上，赵先生的肩膀突然疼得厉害，连抬起胳膊都很困难。家人不敢耽误，连忙陪他前往医院，打算先挂号看骨科。到达医院后，他们先凭护照和医保卡在一楼服务大厅办理了挂号手续，接着又走到旁边的分诊台，向护士询问应该前往哪个具体科室候诊。",
      "分诊台的护士查看情况后告诉他，今天下午骨科的专家号已经全部约满了，目前只剩普通号，不过可以先请医生开单做一个肩部检查。赵先生听完点头同意，随即拿着号单来到骨科候诊区耐心等待叫号。轮到他进去看诊时，医生仔细问清了疼痛的具体部位和持续时间，随后开了检查单，让他先去放射科拍片，等片子出来再回来复诊。",
      "拍片检查结束后，医生根据影像结果判断他是肌肉拉伤，不需要做化验，于是直接为他开了电子处方，让他先去窗口缴费，再去药房取药。医生还细心叮嘱，这几天千万不要提重物，每天可以适当热敷，但不能用力活动肩膀。赵先生把处方和缴费发票仔细收好，离开医院时还感慨，以后身体不舒服一定要先挂号并经过分诊再看病，这样才不会走冤枉路。"
    ],
    "wordCount": 191,
    "glossary": [
      {
        "word": "挂号",
        "translation": "marcar consulta"
      },
      {
        "word": "处方",
        "translation": "receita médica"
      },
      {
        "word": "分诊台",
        "translation": "triagem"
      },
      {
        "word": "专家号",
        "translation": "consulta com especialista"
      },
      {
        "word": "取药",
        "translation": "pegar remédio"
      },
      {
        "word": "化验",
        "translation": "exames laboratoriais"
      },
      {
        "word": "缴费",
        "translation": "pagar taxa"
      },
      {
        "word": "候诊",
        "translation": "aguardar atendimento"
      }
    ],
    "targetWords": [
      "挂号",
      "处方",
      "分诊台",
      "专家号",
      "取药",
      "缴费"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "赵先生去医院先办了什么手续？",
        "options": [
          "拍肩部片子",
          "凭证件挂号",
          "领取电子处方",
          "做化验检查"
        ],
        "correctIndex": 1,
        "explanation": "他们凭护照和医保卡在一楼大厅办理挂号手续。"
      },
      {
        "kind": "inference",
        "prompt": "为什么赵先生最后看的是普通号？",
        "options": [
          "专家号已经约满了",
          "普通号收费更低",
          "医生建议先检查",
          "骨科当天没有专家"
        ],
        "correctIndex": 0,
        "explanation": "护士说今天下午的专家号已经约满，只剩普通号。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“分诊”在这里指什么？",
        "options": [
          "医生亲自治疗",
          "先判断应去哪个科室",
          "直接去药房取药",
          "在候诊区休息"
        ],
        "correctIndex": 1,
        "explanation": "在分诊台询问应到哪个科室，就是先判断分流。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "赵先生到医院挂号、检查和取药的经过",
          "医生如何治疗肩膀拉伤",
          "医院如何安排专家值班",
          "医保卡如何办理"
        ],
        "correctIndex": 0,
        "explanation": "全文讲述就诊流程：挂号、分诊、检查、处方和取药。"
      }
    ],
    "hintTip": "看病常用词有挂号、分诊、候诊、检查、处方、缴费、取药；先说明症状和科室能少走弯路。"
  },
  "zh-v4-b1-2": {
    "title": "求职面试与谈薪",
    "titlePt": "Entrevista de Emprego & Negociação Salarial",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "王先生最近参加了一家互联网公司的终面，整个交流过程十分顺利。几天后，他如愿收到了正式的录用通知书。通知书上清楚地写着，录用岗位是高级运营专员，税前月薪一万八，年底还有十三薪和季度绩效奖金。此外，公司规定试用期为三个月，正式入职第一天起就享受完整的五险一金保障。",
      "他仔细阅读完通知书的每一项条款，随后把自己的期望和顾虑一一写了下来，准备约人力资源部门再深入沟通一次。他最想确认的，是季度奖金具体怎么计算，入职后的培训机会多不多，以及试用期需要达成的工作目标是什么，因为这些实际细节都会直接影响他接下来的工作规划。",
      "再次沟通时，对方负责人非常坦率，详细解释说薪资以后会根据季度考核结果进行调整，各项福利待遇也都会明确写入劳动合同里。王先生听完感到十分安心，当天就回复同意入职，并再次感谢之前的面试官给他这个宝贵的机会。回家后，他重新梳理了个人简历，仔细总结了自己的专业优势和过去取得的成果，准备在入职后的第一次工作汇报上展现最佳状态。"
    ],
    "wordCount": 192,
    "glossary": [
      {
        "word": "面试",
        "translation": "entrevista"
      },
      {
        "word": "薪资",
        "translation": "salário"
      },
      {
        "word": "试用期",
        "translation": "período de experiência"
      },
      {
        "word": "简历",
        "translation": "currículo"
      },
      {
        "word": "福利待遇",
        "translation": "benefícios"
      },
      {
        "word": "绩效",
        "translation": "desempenho"
      },
      {
        "word": "岗位",
        "translation": "cargo; função"
      },
      {
        "word": "优势",
        "translation": "vantagem; ponto forte"
      }
    ],
    "targetWords": [
      "面试",
      "薪资",
      "试用期",
      "福利待遇",
      "绩效",
      "优势"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "录用通知里王先生的月薪是多少？",
        "options": [
          "税前一万八",
          "税前两万二",
          "税后一万二",
          "每月八千"
        ],
        "correctIndex": 0,
        "explanation": "通知写月薪一万八，税前。"
      },
      {
        "kind": "inference",
        "prompt": "王先生再次沟通最想确认什么？",
        "options": [
          "奖金计算、培训和试用期目标",
          "新办公室的位置",
          "午餐补助的金额",
          "同事的姓名"
        ],
        "correctIndex": 0,
        "explanation": "他写下奖金计算、培训机会和试用期目标等问题。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“试用期”在这里指什么？",
        "options": [
          "正式退休前的阶段",
          "刚入职先观察工作的阶段",
          "请假休息的时间",
          "面试准备的时间"
        ],
        "correctIndex": 1,
        "explanation": "试用期三个月，是刚入职先观察和证明自己的阶段。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要讲述了什么？",
        "options": [
          "王先生收到录用通知后确认条件并接受岗位",
          "公司如何计算季度奖金",
          "人力资源部门如何招聘",
          "王先生如何写简历"
        ],
        "correctIndex": 0,
        "explanation": "全文讲述王先生收到通知、沟通条件并同意入职的过程。"
      }
    ],
    "hintTip": "谈薪时除了月薪，还要问清奖金、试用期目标、培训和福利，写进合同才有保障。"
  },
  "zh-v4-b1-3": {
    "title": "银行卡冻结处理",
    "titlePt": "Cartão Bancário Bloqueado: Como Resolver",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "周五下午，小林在超市买完东西，想用手机扫码付款时，却突然发现绑定的银行卡被冻结了。手机页面上明确显示“非柜面交易已暂停”，他连续试了两次都无法完成支付。小林心里顿时着急起来，担心自己的卡片信息是不是在不知情的情况下被泄露，甚至遇到了不法分子的盗刷。",
      "他急忙站到一旁，拨通了银行的官方客服电话。客服人员查询后台记录后告诉他，卡片是因为触发了安全风控系统才被临时限制使用的，系统监测到账户近期有连续输错密码的异常交易。为了切实保护资金安全，系统自动先冻结了账户功能，需要他本人携带有效身份证件，到任意银行网点柜台核实情况后再办理解冻。",
      "当天下午，小林带上护照和银行卡赶到附近的网点。在向柜台工作人员说明来意后，他按照要求填写了申请表并完成身份验证，随后在设备上重新设置了新密码。全部手续办完，银行卡立刻恢复了正常使用，小林这才彻底放下心来。经历这次虚惊，他决定以后把密码妥善记在安全的地方，万一挂失或被锁也要及时办理密码重置，平时遇到异常交易先冻结再核实才最稳妥。"
    ],
    "wordCount": 198,
    "glossary": [
      {
        "word": "冻结",
        "translation": "congelar (conta)"
      },
      {
        "word": "解冻",
        "translation": "descongelar"
      },
      {
        "word": "盗刷",
        "translation": "uso fraudulento"
      },
      {
        "word": "异常交易",
        "translation": "transação anormal"
      },
      {
        "word": "身份验证",
        "translation": "verificação de identidade"
      },
      {
        "word": "挂失",
        "translation": "bloqueio por perda"
      },
      {
        "word": "网点",
        "translation": "agência; ponto de atendimento"
      },
      {
        "word": "重置",
        "translation": "redefinir"
      }
    ],
    "targetWords": [
      "冻结",
      "解冻",
      "盗刷",
      "异常交易",
      "身份验证",
      "重置"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "小林的卡为什么被暂停交易？",
        "options": [
          "因为余额不足",
          "因为触发安全风控，有异常交易",
          "因为卡已经过期",
          "因为银行系统升级"
        ],
        "correctIndex": 1,
        "explanation": "客服说是触发安全风控，连续输错密码出现异常交易。"
      },
      {
        "kind": "inference",
        "prompt": "银行要求小林本人到网点做什么？",
        "options": [
          "存入更多现金",
          "核实身份并重置密码解冻",
          "更换一张新卡",
          "办理贷款手续"
        ],
        "correctIndex": 1,
        "explanation": "客服请他本人带证件到网点核实解冻，柜台重置了密码。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“冻结”在银行语境中是什么意思？",
        "options": [
          "把卡放在冰箱里",
          "暂时停止账户交易",
          "把钱全部取出",
          "把密码告诉别人"
        ],
        "correctIndex": 1,
        "explanation": "页面显示交易暂停，就是账户被暂时停止交易。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要讲述了什么？",
        "options": [
          "小林发现卡被冻结后到银行解冻",
          "银行如何收取手续费",
          "小林如何办理新银行卡",
          "客服如何回答问题"
        ],
        "correctIndex": 0,
        "explanation": "全文讲述小林卡被冻结的原因和到网点核实解冻的过程。"
      }
    ],
    "hintTip": "银行卡异常时先别慌，确认是风控还是盗刷；本人带证件到网点验证，往往可以重置解决。"
  },
  "zh-v4-b1-4": {
    "title": "旅行保险理赔",
    "titlePt": "Reembolso de Seguro Viagem",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "陈小姐上个月去外地旅行时，因为吃坏了肚子，突然得了急性肠胃炎，只好在当地医院看了急诊。回到家休养好以后，她想向保险公司申请旅行保险理赔，却不太清楚具体要准备哪些文件。于是，她先找出电子保单，认真把上面的保障范围和理赔条款通读了一遍。",
      "随后，她联系了保险公司客服。工作人员告诉她，申请医疗理赔需要提供护照首页照片、医院出具的完整病历和正规发票；如果在旅途中遇到航班延误，还必须附上航空公司开具的延误证明，以及当时的登机牌和行程单。听完说明，陈小姐立刻把手里所有的单据逐一拍照保存，并将收款银行账户信息准确填在了申请表上。",
      "提交理赔申请后的第三天，客服打来回访电话，确认她提供的证明材料非常齐全，公司已经正式开始审核。没过几天，她就顺利收到了全额报销款，心里感到特别高兴。这次亲身经历让她深刻明白，出门前不仅要买好保险，旅途中遇到看病或航班延误时更要妥善保留单据。她还特意在旅行笔记里记下这份材料清单，方便以后申请时随时对照核查。"
    ],
    "wordCount": 189,
    "glossary": [
      {
        "word": "理赔",
        "translation": "reivindicar seguro"
      },
      {
        "word": "延误",
        "translation": "atraso"
      },
      {
        "word": "发票",
        "translation": "nota fiscal; recibo"
      },
      {
        "word": "保单",
        "translation": "apólice"
      },
      {
        "word": "证明材料",
        "translation": "documentos comprobatórios"
      },
      {
        "word": "报销",
        "translation": "reembolso"
      },
      {
        "word": "病历",
        "translation": "prontuário médico"
      },
      {
        "word": "行程单",
        "translation": "itinerário de viagem"
      }
    ],
    "targetWords": [
      "理赔",
      "延误",
      "发票",
      "保单",
      "报销",
      "证明材料"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "陈小姐理赔时需要提供哪种证明？",
        "options": [
          "医院病历和发票",
          "朋友的介绍信",
          "酒店的宣传册",
          "手机通话记录"
        ],
        "correctIndex": 0,
        "explanation": "客服列出病历、发票、行程单等材料需要提供。"
      },
      {
        "kind": "inference",
        "prompt": "陈小姐的申请为什么顺利通过？",
        "options": [
          "因为她保留了所有发票和齐全材料",
          "因为她认识客服经理",
          "因为保险公司自动批准",
          "因为她没有生病"
        ],
        "correctIndex": 0,
        "explanation": "她把所有单据保存齐全，客服确认材料齐全后审核。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“报销”在这里是什么意思？",
        "options": [
          "向朋友借钱",
          "由保险公司偿还已付费用",
          "取消原来的订单",
          "重新购买机票"
        ],
        "correctIndex": 1,
        "explanation": "几天后她收到报销款，就是保险公司偿还费用。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "旅行保险理赔需要准备哪些材料",
          "急性肠胃炎如何治疗",
          "航班延误如何改签",
          "如何购买旅行保险"
        ],
        "correctIndex": 0,
        "explanation": "全文介绍陈小姐准备材料、提交申请并收到报销款的过程。"
      }
    ],
    "hintTip": "理赔关键是留全证据：保单、病历、发票、行程和延误证明，缺一项常常就要补交。"
  },
  "zh-v4-b1-5": {
    "title": "签证与居留登记",
    "titlePt": "Visto & Registro de Residência",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "玛丽亚上个月刚刚搬到新的小区，租了一套安静整洁的小公寓。按照当地的管理规定，外籍人员在搬入新居后，必须及时办理外国人临时住宿登记。为了少跑冤枉路，她提前准备好个人护照、正式的租房合同，以及房东提供并签字的房产证复印件，然后拿着材料来到附近的派出所填写登记表。",
      "窗口的工作人员认真核对了所有证件的原件，确认信息一致后，很快帮她录入了系统。工作人员还特别提醒她，以后如果换发了新护照，或者再次变更居住地址，都必须在十天以内前往出入境管理部门办理居留许可信息变更。玛丽亚听后赶紧把这项重要要求记在手机备忘录里，同时顺便咨询了证件到期前办理延期手续的具体流程，工作人员也热情地一一作出了解答。",
      "登记顺利办完后，玛丽亚终于松了一口气。回到新家，她把租房合同和各种证件复印件分类放进文件夹里妥善收好。她心想，以后无论是换工作还是搬家，都一定要记得及时更新登记信息，这样手里的签证和居留许可才不会出问题。当天晚上，她还把办理住宿登记所需的材料清单拍了照片，发给刚来中国工作的同事，提醒大家再忙也别忘了按时更新居住信息。"
    ],
    "wordCount": 209,
    "glossary": [
      {
        "word": "签证",
        "translation": "visto"
      },
      {
        "word": "居留许可",
        "translation": "autorização de residência"
      },
      {
        "word": "住宿登记",
        "translation": "registro de hospedagem"
      },
      {
        "word": "延期",
        "translation": "prorrogação"
      },
      {
        "word": "复印件",
        "translation": "cópia"
      },
      {
        "word": "原件",
        "translation": "original"
      },
      {
        "word": "派出所",
        "translation": "delegacia de polícia"
      },
      {
        "word": "登记表",
        "translation": "formulário de registro"
      }
    ],
    "targetWords": [
      "签证",
      "居留许可",
      "住宿登记",
      "延期",
      "复印件",
      "原件"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "玛丽亚办理登记时带了哪些材料？",
        "options": [
          "护照、租房合同和房产证复印件",
          "机票和登机牌",
          "病历和发票",
          "简历和录用通知"
        ],
        "correctIndex": 0,
        "explanation": "原文列出她准备护照、租房合同和房产证复印件。"
      },
      {
        "kind": "inference",
        "prompt": "什么情况下要在十天内办理信息变更？",
        "options": [
          "换发护照或变更居住地址后",
          "去外地旅游时",
          "朋友搬家时",
          "合同到期时"
        ],
        "correctIndex": 0,
        "explanation": "工作人员说换护照或变更地址后须十日内办理变更。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“延期”在这里指什么？",
        "options": [
          "提前结束停留",
          "把有效期往后延长",
          "取消原来的申请",
          "更换新的护照"
        ],
        "correctIndex": 1,
        "explanation": "她问延期手续怎么办，就是想把有效期往后延长。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "玛丽亚办理住宿登记和了解变更要求",
          "如何申请旅游签证",
          "派出所如何办理身份证",
          "房东如何出租房屋"
        ],
        "correctIndex": 0,
        "explanation": "全文讲述玛丽亚登记住宿并了解居留信息变更的规定。"
      }
    ],
    "hintTip": "住宿登记要带原件和复印件，地址、护照或工作变更后及时更新，能避免居留问题。"
  },
  "zh-v4-b1-6": {
    "title": "IT报修",
    "titlePt": "Suporte de TI & Chamado Técnico",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "周二上午，市场部的林娜突然发现自己的工作邮箱收不到任何外部邮件，她试着给重要客户发信时系统也一直报错。无奈之下，她只好拨打公司技术支持电话报修，希望技术人员能尽快帮忙排查并处理。",
      "技术人员接到工单后，先通过远程协助检查她的电脑，发现是垃圾邮件过滤规则设置得太严格，把正常邮件都拦住了。随后，他们又查看了邮箱的存储空间，果然已经快满了。技术人员让林娜先清理掉一些旧邮件，再重启客户端试试。",
      "十分钟后，外部邮件终于能正常收发了，林娜松了一口气，连声向技术人员道谢。技术人员还提醒她，以后如果遇到断网或者系统报错，可以先记下出现的时间和提示内容，再提交工单，这样远程协助时就能更快找到原因。",
      "林娜把这些处理步骤工整地记在桌面的便签上，方便下次遇到类似情况时照着操作。她还向技术部门申请了常用软件的使用权限，这样以后遇到简单的报错就能自己先排查一部分，不用等太久，也能更快恢复日常工作。"
    ],
    "wordCount": 178,
    "glossary": [
      {
        "word": "工单",
        "translation": "chamado técnico"
      },
      {
        "word": "远程协助",
        "translation": "assistência remota"
      },
      {
        "word": "断网",
        "translation": "queda de rede"
      },
      {
        "word": "报错",
        "translation": "mostrar erro"
      },
      {
        "word": "重启",
        "translation": "reiniciar"
      },
      {
        "word": "权限",
        "translation": "permissão; acesso"
      },
      {
        "word": "过滤",
        "translation": "filtrar"
      },
      {
        "word": "存储空间",
        "translation": "espaço de armazenamento"
      }
    ],
    "targetWords": [
      "工单",
      "远程协助",
      "断网",
      "报错",
      "重启",
      "存储空间"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "林娜的邮箱遇到了什么问题？",
        "options": [
          "无法登录游戏",
          "收不到外部邮件且发送报错",
          "电脑屏幕损坏",
          "打印机没有纸"
        ],
        "correctIndex": 1,
        "explanation": "第一段说她收不到外部邮件，发信也一直报错。"
      },
      {
        "kind": "inference",
        "prompt": "技术人员找不到邮件的原因是什么？",
        "options": [
          "过滤规则太严格且空间快满了",
          "客户没有发邮件",
          "邮箱密码被改了",
          "网络完全断开"
        ],
        "correctIndex": 0,
        "explanation": "他们发现垃圾邮件过滤太严格，存储空间也快满了。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“远程协助”在这里指什么？",
        "options": [
          "同事面对面帮忙",
          "技术人员通过网络远距离操作电脑",
          "打电话聊天",
          "邮寄电脑配件"
        ],
        "correctIndex": 1,
        "explanation": "技术人员远程协助检查电脑并处理问题。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要讲述了什么？",
        "options": [
          "林娜报修邮箱并解决收信问题",
          "公司如何清理旧邮件",
          "技术人员如何安装软件",
          "市场部如何联系客户"
        ],
        "correctIndex": 0,
        "explanation": "全文讲述林娜提交工单、技术人员远程协助和问题解决。"
      }
    ],
    "hintTip": "报修时说明时间、错误提示和影响范围，技术支持才能快速判断是网络、权限还是软件问题。"
  },
  "zh-v4-b1-7": {
    "title": "社区志愿服务",
    "titlePt": "Voluntariado Comunitário",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "每周三下午，社区都会组织志愿者去陪伴独居老人。他们有的陪老人聊天解闷，有的教老人使用智能手机挂号、打车，有时还会顺便帮忙买菜、打扫房间。老人们每次见到这些年轻人，心里都很高兴。",
      "这个周六上午，社区还要举办一场主题为“爱护环境、垃圾分类”的公益活动。居委会提前在公告栏贴出了招募通知，欢迎居民踊跃报名。想要参加的人可以到社区前台登记，社区还会为每位志愿者提前准备手套和饮用水。",
      "李华第一次报名参加志愿服务时心里有点紧张，担心自己教不好老人用手机。后来工作人员安慰他不用怕，只要有热情和耐心就行。活动当天，他认真地一步步演示手机挂号的步骤，老人学会后连连向他道谢。",
      "李华深受感动，决定以后每周三都来参加志愿服务，因为真诚帮助别人的感觉真的很好！他还计划下次教老人们辨认垃圾分类的图标，并先拿家里常见的废纸和塑料瓶做示范。活动结束后，大家一起把活动场地收拾干净，然后愉快地拍照留念。"
    ],
    "wordCount": 176,
    "glossary": [
      {
        "word": "志愿者",
        "translation": "voluntário"
      },
      {
        "word": "报名",
        "translation": "inscrever-se"
      },
      {
        "word": "垃圾分类",
        "translation": "separação de lixo"
      },
      {
        "word": "公益活动",
        "translation": "atividade beneficente"
      },
      {
        "word": "居委会",
        "translation": "comitê de bairro"
      },
      {
        "word": "热情",
        "translation": "entusiasmo"
      },
      {
        "word": "陪伴",
        "translation": "acompanhar"
      },
      {
        "word": "招募",
        "translation": "recrutar"
      }
    ],
    "targetWords": [
      "志愿者",
      "报名",
      "垃圾分类",
      "公益活动",
      "居委会",
      "陪伴"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "社区志愿者每周三主要做什么？",
        "options": [
          "陪独居老人聊天并教他们用手机",
          "组织考试辅导",
          "维修社区道路",
          "发放宣传电影票"
        ],
        "correctIndex": 0,
        "explanation": "第一段说陪伴独居老人聊天并教他们使用智能手机。"
      },
      {
        "kind": "inference",
        "prompt": "李华为什么决定以后每周都来？",
        "options": [
          "因为他拿到了报酬",
          "因为帮助别人的感觉很好",
          "因为居委会要求他参加",
          "因为他学会了挂号"
        ],
        "correctIndex": 1,
        "explanation": "最后说帮助别人的感觉真的很好，他决定每周都来。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“报名”在这里是什么意思？",
        "options": [
          "直接回家等待",
          "登记表示愿意参加",
          "给老人打电话",
          "领取活动纪念品"
        ],
        "correctIndex": 1,
        "explanation": "居民到前台登记就是报名表示愿意参加。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "社区志愿服务和垃圾分类活动",
          "老人如何使用智能手机",
          "居委会如何选举成员",
          "李华如何学习维修手机"
        ],
        "correctIndex": 0,
        "explanation": "全文介绍社区的陪伴老人和环境公益活动。"
      }
    ],
    "hintTip": "做志愿服务先登记分工，带好工具并耐心说明步骤，年长者更容易学会和接受帮助。"
  },
  "zh-v4-b1-8": {
    "title": "租约续签",
    "titlePt": "Renovação de Contrato de Aluguel",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "林先生的租约下个月十五号就要到期了。房东提前告诉他，因为周边房租普遍上涨，下次续签每月想多加两百块。林先生一直按时交租，平时也把房子照顾得很好，因此希望能尽量少涨一点，只加一百块就好。",
      "两人约好见面细谈。房东肯定地说房子保养得不错，自己很愿意续签，但水电费和物业费需要按新标准重新计算。林先生表示理解，同时也提出押金保持不变，租期依然签一年；如果自己打算提前退租，一定会提前三十天书面通知房东。",
      "经过友好沟通，双方最终商量好每月只加一百块，租期一年，并在合同里写清了优先承租权和违约金的具体数额。林先生签字前又把所有条款从头到尾仔细核对了一遍，确认没有任何遗漏才放心签名。",
      "签完字后，林先生感慨地说，只要双方平时坦诚沟通，续签其实并没有想象中那么麻烦。他们还约定，如果以后房东再考虑涨租，一定要提前两个月通知，中介也要把新的租金价格写清楚，避免双方日后产生不必要的误会。"
    ],
    "wordCount": 175,
    "glossary": [
      {
        "word": "续签",
        "translation": "renovar contrato"
      },
      {
        "word": "押金",
        "translation": "depósito; caução"
      },
      {
        "word": "涨租",
        "translation": "aumento de aluguel"
      },
      {
        "word": "违约金",
        "translation": "multa por quebra"
      },
      {
        "word": "中介",
        "translation": "intermediário; corretora"
      },
      {
        "word": "提前",
        "translation": "com antecedência"
      },
      {
        "word": "房租",
        "translation": "aluguel"
      },
      {
        "word": "条款",
        "translation": "cláusulas"
      }
    ],
    "targetWords": [
      "续签",
      "押金",
      "涨租",
      "违约金",
      "提前",
      "条款"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "房东原来希望每月多加多少钱？",
        "options": [
          "一百块",
          "两百块",
          "三百块",
          "两千块"
        ],
        "correctIndex": 1,
        "explanation": "房东说续签每月要多加两百块。"
      },
      {
        "kind": "inference",
        "prompt": "林先生为什么能少加一点房租？",
        "options": [
          "他是房东的亲戚",
          "他一直按时交租且保养房子不错",
          "他提前交了押金",
          "他找到更便宜的房子"
        ],
        "correctIndex": 1,
        "explanation": "文中提到他按时交租、房子保养得不错，房东同意少加。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“书面通知”在这里强调什么？",
        "options": [
          "只是口头说一声",
          "用白纸黑字的方式告知",
          "在朋友圈发消息",
          "让中介转告"
        ],
        "correctIndex": 1,
        "explanation": "提前退租要提前三十天书面通知，就是用写下的方式告知。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要讲述了什么？",
        "options": [
          "林先生与房东协商续签租约",
          "房东如何计算物业费",
          "中介如何寻找租客",
          "林先生如何搬家打包"
        ],
        "correctIndex": 0,
        "explanation": "全文讲述续签谈判过程和最终每月加一百块的约定。"
      }
    ],
    "hintTip": "续签先看到期日和涨幅，再谈押金、租期和提前退租条件，写进合同最踏实。"
  },
  "zh-v4-b1-9": {
    "title": "搬家",
    "titlePt": "Mudança de Casa & Transportadora",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "下周六，张小姐要从朝阳区搬到海淀区。她提前给搬家公司打电话，咨询厢式货车的套餐价格。客服告诉她，基础起步价包含十公里的路程，如果需要两位师傅帮忙搬运，还要另外计算人工费用。",
      "张小姐介绍说，自己大概有十五个箱子、一张书桌，还有一些需要小心保护的易碎品，不过新旧两个小区都有电梯，不需要支付楼层费。她顺便询问家具拆装怎么收费，客服表示师傅必须到现场看过实际情况后再报价，保证透明且不乱收费。",
      "定好搬家时间后，张小姐和家人便开始忙着打包。她把书本整齐放进纸箱，把衣服装进收纳袋，易碎品则用防震泡沫一层层包好，并在箱外写上醒目的标记。小区物业也已经确认，搬家当天的电梯和货车停车位都可以正常使用。",
      "张小姐还和搬运师傅约好了到达时间和停车位置，特意提醒他们小心搬运书桌的抽屉和玻璃门。晚上睡前，她又把第二天一早要用的牙刷、毛巾和充电器放进一个专门的随身箱子里，免得新家还没收拾完时手忙脚乱。"
    ],
    "wordCount": 178,
    "glossary": [
      {
        "word": "搬家",
        "translation": "mudança de casa"
      },
      {
        "word": "打包",
        "translation": "embalar; encaixotar"
      },
      {
        "word": "货车",
        "translation": "caminhão de carga"
      },
      {
        "word": "纸箱",
        "translation": "caixa de papelão"
      },
      {
        "word": "易碎品",
        "translation": "itens frágeis"
      },
      {
        "word": "搬运工",
        "translation": "carregador"
      },
      {
        "word": "物业",
        "translation": "administração do condomínio"
      },
      {
        "word": "起步价",
        "translation": "preço inicial"
      }
    ],
    "targetWords": [
      "搬家",
      "打包",
      "货车",
      "纸箱",
      "易碎品",
      "物业"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "张小姐新旧小区有什么共同点？",
        "options": [
          "都没有电梯",
          "都有电梯，不用楼层费",
          "停车位都很便宜",
          "离公司都很近"
        ],
        "correctIndex": 1,
        "explanation": "她说两个小区都有电梯，不需要楼层费。"
      },
      {
        "kind": "inference",
        "prompt": "为什么家具拆装要到现场再报价？",
        "options": [
          "师傅需要看过实际情况",
          "张小姐不想提前付款",
          "公司还没有这项服务",
          "客服不了解价格"
        ],
        "correctIndex": 0,
        "explanation": "客服说可以到现场看过以后再报价，保证不乱收费。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“起步价”在文中指什么？",
        "options": [
          "最后的总价",
          "套餐最开始包含的基本价格",
          "师傅的小费",
          "临时加价部分"
        ],
        "correctIndex": 1,
        "explanation": "基础起步价包含十公里，就是套餐的基本价格。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "张小姐咨询搬家套餐并准备打包",
          "搬家公司如何拆装家具",
          "物业如何管理电梯",
          "张小姐如何选择新房"
        ],
        "correctIndex": 0,
        "explanation": "全文讲述她咨询货车、搬运和拆装价格，并提前打包准备。"
      }
    ],
    "hintTip": "搬家先确认里程、楼层、电梯和拆装，再把易碎品单独包好标记，能减少额外费用和损坏。"
  },
  "zh-v4-b1-10": {
    "title": "影视书评讨论",
    "titlePt": "Resenha & Discussão de Filmes e Livros",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "上周末，李明看完一部新上映的纪录片后，在读书群里和大家热烈讨论起来。他说这部片子的摄影画面太美了，配乐也很有感染力，唯一的小遗憾就是整部片子的时长稍微有点短，让人觉得还没看够，意犹未尽。",
      "听完他的分享，另一位群友也推荐了一本近期读过的小说。她说作者的文笔十分细腻克制，没有刻意煽情，却在平淡的日常细节里传递出温暖的力量。虽然故事的情节并不复杂，后来改编成电影时主角的演技也偏朴实、不算华丽，但人物内心的变化非常真实，特别容易引起读者的共鸣。",
      "群里的朋友一致给了这本书四星推荐，觉得很适合周末泡一杯热茶静静阅读。李明也把纪录片和小说的心得一起写进了读书笔记。他认为，以后评论作品时不能只看豆瓣评分，更要说清自己为什么被打动，是因为精美的画面还是因为人物的选择。好的作品不一定非要靠巨大的反转，有时平静的结尾也能让人回味很久，甚至在几天之后还会想起其中的一句经典台词。"
    ],
    "wordCount": 176,
    "glossary": [
      {
        "word": "情节",
        "translation": "enredo"
      },
      {
        "word": "改编",
        "translation": "adaptação"
      },
      {
        "word": "演技",
        "translation": "atuação"
      },
      {
        "word": "共鸣",
        "translation": "ressonância; identificação"
      },
      {
        "word": "豆瓣评分",
        "translation": "nota no Douban"
      },
      {
        "word": "反转",
        "translation": "reviravolta"
      },
      {
        "word": "细腻",
        "translation": "delicado; refinado"
      },
      {
        "word": "克制",
        "translation": "contido; comedido"
      }
    ],
    "targetWords": [
      "情节",
      "改编",
      "演技",
      "共鸣",
      "细腻",
      "克制"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "李明对纪录片的唯一遗憾是什么？",
        "options": [
          "画面不够清楚",
          "时长稍微有点短",
          "配乐太吵",
          "没有中文配音"
        ],
        "correctIndex": 1,
        "explanation": "他说唯一小遗憾是时长稍微有点短。"
      },
      {
        "kind": "inference",
        "prompt": "群友为什么推荐这本小说？",
        "options": [
          "因为情节复杂反转多",
          "因为文笔细腻克制，在日常细节里传递温暖",
          "因为作者很有名",
          "因为评分最高"
        ],
        "correctIndex": 1,
        "explanation": "文中说作者文笔细腻克制，平淡细节传递温暖力量。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“共鸣”在这里指什么？",
        "options": [
          "声音很大",
          "读者产生相同的感受",
          "大家一起唱歌",
          "影片增加音量"
        ],
        "correctIndex": 1,
        "explanation": "人物变化真实容易引起共鸣，就是读者产生相同感受。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "大家讨论电影和小说并给出推荐",
          "李明如何写读书笔记",
          "纪录片如何拍摄制作",
          "平台如何计算评分"
        ],
        "correctIndex": 0,
        "explanation": "全文围绕群友讨论纪录片和小说、评价作品展开。"
      }
    ],
    "hintTip": "评论作品可从画面、配乐、情节和人物变化谈起，并说清自己被打动的具体原因。"
  },
  "zh-v9-b1-1": {
    "title": "求职面试：个人优势与项目经验",
    "titlePt": "Entrevista de Emprego: Pontos Fortes e Projetos",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "面试一开始，面试官请应聘者吴婷介绍自己最大的优势。她自信地回答说，自己执行力强，遇到突发问题时能迅速协调各方资源，很快找到可行的解决方案。过去一年里，她主要负责优化团队的工作流程，成功使每周报告的处理时间缩短了百分之三十，大幅提升了整体效率。",
      "接着，她还分享了一个印象深刻的项目案例。当时客户临时改变需求，团队成员都很着急，她立刻冷静下来，先把任务重新分工，再和对方确认好优先级，并坚持每天跟进进度。最终，团队不仅按时交付了成果，还提高了作品的质量。面试官听完后追问她平时如何保持抗压能力，她笑着说合理安排休息和列清单非常重要。",
      "谈到未来的职业规划时，吴婷表示希望能在这个新岗位上继续学习数据分析，进一步提升自己的岗位适配度。她认为工作成果不是一句空话，而是要用真实的效率和过程来证明。面试官对她的回答非常满意，夸她团队协作意识很强，相信她能很快融入团队，并提醒她下周留意录用通知。"
    ],
    "wordCount": 179,
    "glossary": [
      {
        "word": "优势",
        "translation": "ponto forte"
      },
      {
        "word": "项目",
        "translation": "projeto"
      },
      {
        "word": "负责",
        "translation": "responsável por"
      },
      {
        "word": "效率",
        "translation": "eficiência"
      },
      {
        "word": "团队协作",
        "translation": "colaboração em equipe"
      },
      {
        "word": "岗位",
        "translation": "cargo; função"
      },
      {
        "word": "优化",
        "translation": "otimizar"
      },
      {
        "word": "抗压能力",
        "translation": "resistência à pressão"
      }
    ],
    "targetWords": [
      "优势",
      "负责",
      "效率",
      "优化",
      "岗位",
      "成果"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "吴婷负责的流程优化带来了什么结果？",
        "options": [
          "报告时间增加三成",
          "每周报告处理时间缩短百分之三十",
          "会议减少一半",
          "团队增加了三个人"
        ],
        "correctIndex": 1,
        "explanation": "她说使每周报告处理时间缩短了百分之三十。"
      },
      {
        "kind": "inference",
        "prompt": "客户临时改变需求时吴婷如何处理？",
        "options": [
          "重新分工、确认优先级并每天跟进",
          "要求客户取消项目",
          "把任务交给新人",
          "等项目结束后解释"
        ],
        "correctIndex": 0,
        "explanation": "她重新分工，确认优先级，每天跟进进度。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“执行力强”在这里指什么？",
        "options": [
          "说话声音大",
          "能很快把计划落实完成",
          "喜欢发号施令",
          "记忆力特别好"
        ],
        "correctIndex": 1,
        "explanation": "遇到问题能迅速协调并找到方案，就是执行力强。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要讲述了什么？",
        "options": [
          "吴婷在面试中介绍优势和项目经验",
          "公司如何优化工作流程",
          "面试官如何提问",
          "客户如何改变需求"
        ],
        "correctIndex": 0,
        "explanation": "全文讲述吴婷面试时用成果和项目例子介绍自己的优势。"
      }
    ],
    "hintTip": "面试介绍优势要用具体项目和数字证明，如提高效率、缩短时间，比只说认真负责更有说服力。"
  },
  "zh-v9-b1-2": {
    "title": "工作会议：赞同、委婉异议与总结",
    "titlePt": "Reuniões de Trabalho: Concordar, Discordar e Resumir",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "周一的晨会上，产品经理向大家通报了新版系统的进度，上线时间最终确定为下月十五号。按照分工，技术部负责完成性能测试，市场部则需在下周提交宣传预算，每个部门都要把各自的具体任务认真写进会议纪要。",
      "在讨论执行方案时，小李提出要进一步提高产品质量，这一看法得到了大家的一致赞同。不过，他也委婉补充说，提升品质的同时要注意控制节奏，别让交付周期拖得太长。随后，另一位同事对广告方案提出了不同意见。面对分歧，他建议先做小范围试点，再根据实际反馈评估可行性，大家听完都点头觉得这个办法比较稳妥，不容易造成浪费。",
      "会议最后，经理总结说整体方向已经明确，下一步的关键是协调设计、测试和市场三个团队的时间安排，并约定下周再集中检查一次进度。会后，小李主动把试点的时间和预算细节补充写进会议纪要，发给大家再次确认。这种“先赞同、再补充”的沟通方式，让会议既高效又融洽，后续执行起来也更加清晰顺畅。"
    ],
    "wordCount": 175,
    "glossary": [
      {
        "word": "赞同",
        "translation": "concordar"
      },
      {
        "word": "补充",
        "translation": "complementar"
      },
      {
        "word": "预算",
        "translation": "orçamento"
      },
      {
        "word": "方案",
        "translation": "plano; proposta"
      },
      {
        "word": "会议纪要",
        "translation": "ata de reunião"
      },
      {
        "word": "分歧",
        "translation": "divergência"
      },
      {
        "word": "试点",
        "translation": "projeto-piloto"
      },
      {
        "word": "可行性",
        "translation": "viabilidade"
      }
    ],
    "targetWords": [
      "赞同",
      "补充",
      "方案",
      "会议纪要",
      "分歧",
      "试点"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "会议确定新版什么时候上线？",
        "options": [
          "下周一",
          "下月十五号",
          "下周五",
          "月底之前"
        ],
        "correctIndex": 1,
        "explanation": "会议纪要写新版上线时间为下月十五号。"
      },
      {
        "kind": "inference",
        "prompt": "同事对广告方案的分歧建议如何解决？",
        "options": [
          "先做小范围试点再看可行性",
          "马上在全国推广",
          "取消广告方案",
          "交给经理一个人决定"
        ],
        "correctIndex": 0,
        "explanation": "同事建议先做小范围试点，再看可行性。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“委婉补充”在这里表示什么？",
        "options": [
          "直接批评别人",
          "礼貌地提出自己的补充意见",
          "故意拖延回答",
          "重复别人的话"
        ],
        "correctIndex": 1,
        "explanation": "小李赞同后礼貌补充交付周期的问题，就是委婉补充。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "一次工作会议如何讨论并总结决定",
          "技术部如何做性能测试",
          "市场部如何做宣传广告",
          "经理如何写会议纪要"
        ],
        "correctIndex": 0,
        "explanation": "全文讲述会议通报进度、讨论分歧并总结下一步安排。"
      }
    ],
    "hintTip": "会议表达先赞同再委婉补充，能减少对立；结论要写进纪要并明确负责人和时间。"
  },
  "zh-v9-b1-3": {
    "title": "理性消费、保修与售后服务",
    "titlePt": "Consumo Consciente, Garantias e Direito do Consumidor",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "刘小姐上个月买了一台空气净化器，可才用了两周，滤芯附近就出现了明显的异味。她先仔细查看了说明书，发现产品支持七天无理由退货和一年免费质保，于是立刻联系品牌售后服务，询问具体的处理办法。",
      "客服人员请她提供订单号和购买发票的照片，并询问她平时是否按照说明书的要求定期清洁机器。刘小姐把机器的运行情况拍成了一段清晰的视频发过去。客服核实后确认这并非人为损坏，而是属于产品质量问题，因此可以按照规定为她办理免费退换货，或者直接全额退款。",
      "刘小姐最后决定换一台全新的机器。把旧机免费寄回时，她还细心地在箱子里附上了保修卡和问题说明。这次经历让她深刻体会到，理性消费并不等于一味追求低价，购物前一定要仔细看清保修期和售后服务条款，哪怕买环保二手商品也要先问清维权方式。现在她每次买家电前都会先确认退换货条件，并把电子发票妥善保存在手机里，遇到问题时就能马上从容维权。"
    ],
    "wordCount": 176,
    "glossary": [
      {
        "word": "保修期",
        "translation": "período de garantia"
      },
      {
        "word": "退换货",
        "translation": "devolução e troca"
      },
      {
        "word": "退款",
        "translation": "reembolso"
      },
      {
        "word": "售后服务",
        "translation": "pós-venda"
      },
      {
        "word": "理性消费",
        "translation": "consumo consciente"
      },
      {
        "word": "发票",
        "translation": "nota fiscal"
      },
      {
        "word": "质量",
        "translation": "qualidade"
      },
      {
        "word": "维权",
        "translation": "defender direitos"
      }
    ],
    "targetWords": [
      "保修期",
      "退换货",
      "退款",
      "售后服务",
      "发票",
      "理性消费"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "刘小姐的净化器出现了什么问题？",
        "options": [
          "滤芯附近有异味且可能质量问题",
          "颜色褪色了",
          "声音变得很大",
          "外壳有划痕"
        ],
        "correctIndex": 0,
        "explanation": "第一段说滤芯附近出现异味，客服确认属于质量问题。"
      },
      {
        "kind": "inference",
        "prompt": "客服为什么同意换货或退款？",
        "options": [
          "因为净化器是人为损坏",
          "因为确认不是人为损坏，属于质量问题",
          "因为刘小姐是老客户",
          "因为产品已经过保修期"
        ],
        "correctIndex": 1,
        "explanation": "客服看视频后确认不是人为损坏，而是质量问题。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“质保”在这里指什么？",
        "options": [
          "免费送礼品",
          "在期限内对质量问题负责",
          "延长使用时间",
          "降低销售价格"
        ],
        "correctIndex": 1,
        "explanation": "一年免费质保就是期限内对质量问题负责。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要讲述了什么？",
        "options": [
          "刘小姐通过售后换货解决净化器问题",
          "空气净化器如何清洁滤芯",
          "网店如何制定退货规则",
          "消费者如何冲动购物"
        ],
        "correctIndex": 0,
        "explanation": "全文讲述购买、发现问题、联系售后并换货的过程。"
      }
    ],
    "hintTip": "售前看清保修期和退换规则，售后时保留订单号、发票和视频证据，维权更顺利。"
  },
  "zh-v9-b1-4": {
    "title": "地方新闻、报道摘要与事实观点",
    "titlePt": "Notícias Locais, Resumo e Fato vs. Opinião",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "本市从本月起正式试行垃圾分类新规，许多小区门口都新添了不同颜色的垃圾桶。每天早上，工作人员都会站在旁边指导居民正确投放。对此大家反应不一：有人支持说这样能有效提高资源回收率，也有人担心初期分类操作起来比较繁琐。",
      "本地新闻对此事进行了专门报道，同时提到市中心图书馆也将延长周末的开放时间，不少市民纷纷表示欢迎，因为周末终于有更多时间安静读书了。记者在街头采访时特别提醒大家，阅读新闻时要把客观事实和个人观点分开，先看权威部门公布的真实数据，再去听取不同的看法。",
      "为了方便居民记忆，社区还制作了简洁明了的图示贴在垃圾桶上，清楚说明厨余、可回收和有害垃圾各自该怎么分。刚开始有人不小心投错了，工作人员并不会责怪，而是耐心地解释原因。一个月后，大家的投放准确率明显提高，居民们也慢慢养成了新习惯。社区还在公告栏贴出提示，鼓励大家看新闻时先核对信息来源，再发表自己的评论。"
    ],
    "wordCount": 176,
    "glossary": [
      {
        "word": "报道",
        "translation": "reportagem"
      },
      {
        "word": "事实",
        "translation": "fato"
      },
      {
        "word": "观点",
        "translation": "opinião"
      },
      {
        "word": "数据",
        "translation": "dados"
      },
      {
        "word": "采访",
        "translation": "entrevistar"
      },
      {
        "word": "客观",
        "translation": "objetivo"
      },
      {
        "word": "主观",
        "translation": "subjetivo"
      },
      {
        "word": "公告",
        "translation": "anúncio"
      }
    ],
    "targetWords": [
      "报道",
      "事实",
      "观点",
      "数据",
      "采访",
      "公告"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "新规实施后小区门口增加了什么？",
        "options": [
          "健身器材",
          "不同颜色的垃圾桶",
          "免费停车位",
          "公共图书馆"
        ],
        "correctIndex": 1,
        "explanation": "小区门口新添了不同颜色的垃圾桶。"
      },
      {
        "kind": "inference",
        "prompt": "为什么一个月后投放变得更准确？",
        "options": [
          "因为工作人员只批评犯错的人",
          "因为图示说明和耐心指导让人养成习惯",
          "因为垃圾变少了",
          "因为大家买了新垃圾桶"
        ],
        "correctIndex": 1,
        "explanation": "图示和工作人员耐心说明让居民慢慢养成习惯。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“事实”和“观点”的区别是什么？",
        "options": [
          "事实是感受，观点是数字",
          "事实可核查，观点是个人看法",
          "两者完全一样",
          "事实只出现在新闻里"
        ],
        "correctIndex": 1,
        "explanation": "记者提醒先看数据再听看法，就是分开事实与观点。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "垃圾分类新规的实施和居民适应",
          "图书馆如何延长开放时间",
          "记者如何采访市民",
          "小区如何安装垃圾桶"
        ],
        "correctIndex": 0,
        "explanation": "全文以垃圾分类新规为主线，介绍报道、事实观点和居民习惯变化。"
      }
    ],
    "hintTip": "读新闻先找来源和数据，把可核查的事实与个人观点分开，判断会更客观。"
  },
  "zh-v9-b1-5": {
    "title": "预防保健、睡眠、营养与心理健康",
    "titlePt": "Saúde Preventiva, Sono, Nutrição e Bem-estar Mental",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "健康的生活方式并不是一天就能养成的。医生建议大家先从日常睡眠和饮食调整开始：晚上尽量不要熬夜，早上按时起床；中午吃饭时要多搭配新鲜蔬果和粗粮，尽量少吃高糖、高油的重口味食物，保证每天摄入充足的营养。",
      "许多上班族每天久坐时间很长，身体很容易感到疲劳。医生提醒，每工作一小时就应该站起来活动五分钟，做做简单的拉伸，再喝点温水。如果觉得心理压力太大，不妨做几次深呼吸，或者下班后到公园散步放松一下。其实，平时做好健康预防，总比生病后再去医院治疗容易得多。",
      "李阿姨听从了医生的建议，开始慢慢调整自己的作息。她坚持每天晚饭后散步半小时，做饭时注意少放油盐，睡前也尽量不再刷手机。坚持一个月后，她明显感到白天的精力更加稳定了，夜里的睡眠也变好了。她常笑着对邻居说，保持饮食均衡和规律生活就是最好的保健方法，散步与拉伸不仅能缓解久坐带来的疲劳，还能让身心都保持在舒服又有活力的状态。"
    ],
    "wordCount": 175,
    "glossary": [
      {
        "word": "睡眠",
        "translation": "sono"
      },
      {
        "word": "熬夜",
        "translation": "passar a noite acordado"
      },
      {
        "word": "营养",
        "translation": "nutrição"
      },
      {
        "word": "均衡",
        "translation": "equilibrado"
      },
      {
        "word": "预防",
        "translation": "prevenção"
      },
      {
        "word": "作息",
        "translation": "rotina diária"
      },
      {
        "word": "缓解",
        "translation": "aliviar"
      },
      {
        "word": "身心健康",
        "translation": "saúde física e mental"
      }
    ],
    "targetWords": [
      "睡眠",
      "营养",
      "均衡",
      "预防",
      "作息",
      "缓解"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "医生建议久坐的人每隔多久活动一次？",
        "options": [
          "每工作一小时起来活动五分钟",
          "每半小时睡一觉",
          "每天跑步一小时",
          "下班后再运动"
        ],
        "correctIndex": 0,
        "explanation": "第二段建议每工作一小时起来活动五分钟做拉伸。"
      },
      {
        "kind": "inference",
        "prompt": "李阿姨坚持一个月后有什么变化？",
        "options": [
          "体重明显增加",
          "精力稳定，睡眠也变好了",
          "不再需要吃饭",
          "眼睛看得更清楚"
        ],
        "correctIndex": 1,
        "explanation": "文中说一个月后她精力稳定了，睡眠也好了。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“养成”在这里指什么？",
        "options": [
          "突然完成一件事",
          "慢慢形成一种习惯",
          "花钱购买健康",
          "请医生治疗"
        ],
        "correctIndex": 1,
        "explanation": "健康生活需要慢慢养成，就是形成习惯。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "如何通过睡眠饮食和活动预防疾病",
          "李阿姨如何减肥成功",
          "医生如何治疗失眠",
          "公园如何安排散步"
        ],
        "correctIndex": 0,
        "explanation": "全文介绍睡眠、营养、拉伸和作息等预防保健习惯。"
      }
    ],
    "hintTip": "预防保健先管睡眠和饮食，再用短时活动缓解久坐；规律比一次强度更重要。"
  },
  "zh-v9-b1-6": {
    "title": "电影、剧集、音乐与文化评论",
    "titlePt": "Cinema, Séries, Música e Crítica Cultural",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "上周末，陈先生和朋友一起去看了部现实题材的新电影。讨论时陈先生表示，这部片的剧情前半部分铺垫得十分细腻，虽然到后半段时情节转折略显生硬，但几位主演的演技都非常自然，尤其是片中那位老爷爷的眼神，至今让他印象深刻。",
      "同行的朋友则对电影的配乐评价很高。他认为配乐自始至终都没有刻意抢戏，只是在画面安静的地方轻轻进入，恰到好处地表现出了人物内心的微妙变化。这位导演很擅长用生活化的日常对话来推进故事，整体节奏相当流畅。散场后，大家还热烈讨论了电影的结局，有人觉得还算圆满，也有人觉得留有一丝遗憾。",
      "陈先生总结说，整体而言这是一部非常值得推荐的佳作。打动人的不是多么宏大的场面，而是它没有居高临下地说教，反而温柔地呈现了普通人的真实生活。他打算把这部电影推荐给家人，自己也想抽空二刷，再仔细品味其中的画面构图。他还准备写一篇简短的影评，记录前面埋下的伏笔如何在结尾得到呼应。"
    ],
    "wordCount": 176,
    "glossary": [
      {
        "word": "剧本",
        "translation": "roteiro"
      },
      {
        "word": "导演",
        "translation": "diretor"
      },
      {
        "word": "演技",
        "translation": "atuação"
      },
      {
        "word": "配乐",
        "translation": "trilha sonora"
      },
      {
        "word": "剧情",
        "translation": "enredo"
      },
      {
        "word": "结局",
        "translation": "desfecho"
      },
      {
        "word": "推荐",
        "translation": "recomendar"
      },
      {
        "word": "画面",
        "translation": "imagem; fotografia"
      }
    ],
    "targetWords": [
      "导演",
      "演技",
      "配乐",
      "剧情",
      "结局",
      "推荐"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "陈先生觉得电影后半段有什么不足？",
        "options": [
          "转折略显生硬",
          "画面太暗",
          "配乐太吵",
          "演员太多"
        ],
        "correctIndex": 0,
        "explanation": "第一段说后半段转折略显生硬。"
      },
      {
        "kind": "inference",
        "prompt": "朋友为什么喜欢这部电影的配乐？",
        "options": [
          "音乐声音最大",
          "配乐轻轻进入，表现人物内心变化",
          "没有使用任何音乐",
          "配乐是流行歌曲"
        ],
        "correctIndex": 1,
        "explanation": "朋友说音乐在安静处轻轻进入，表现人物内心变化。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“铺垫”在这里指什么？",
        "options": [
          "提前准备背景和情感",
          "把被子铺好",
          "增加电影时长",
          "删掉重要情节"
        ],
        "correctIndex": 0,
        "explanation": "前半部分铺垫细腻，就是提前准备背景和情感。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "大家讨论电影并评价其价值",
          "导演如何选择演员",
          "电影如何增加转折",
          "朋友如何写影评"
        ],
        "correctIndex": 0,
        "explanation": "全文围绕看电影后的讨论和对剧情、配乐、导演的评价展开。"
      }
    ],
    "hintTip": "评价影视作品可谈剧本结构、演技、配乐和主题，并用具体画面说明感受。"
  },
  "zh-v9-b1-7": {
    "title": "租房合同、邻里关系与房屋维修",
    "titlePt": "Moradia: Contrato de Aluguel, Vizinhança e Manutenção",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "孙先生最近搬进了新租的公寓。正式签约前，他把租房合同从头到尾仔细看了两遍，确认月租、押金和付款方式都写得清清楚楚。双方约定租期为一年，采用“押一付三”的方式付款，如果一方打算提前退租，必须提前三十天给出书面通知。",
      "入住那天，孙先生先认真核对了水电煤气表的当前读数，并拍照保存了房屋内的家具清单。检查时他发现厨房的水管有一点漏水，便马上拍视频告诉了房东。房东的态度很好，立刻安排维修师傅第二天一早就上门处理。趁着整理行李的功夫，孙先生还认识了住在隔壁的邻居，大家热情地打招呼并互相留了电话。",
      "住了一周后，孙先生发现物业账单比合同里写的金额多出了一点，便拿着条款去问物业。对方解释说，多出来的部分是单独计算的垃圾处理费。房东了解情况后主动出面协商，最后决定由自己来承担这部分费用。孙先生深感欣慰，觉得无论是与房东还是邻居相处，只要有问题及时沟通，往往就能友好解决。现在他把合同照片和水电表读数都存在手机里，既提醒自己按时缴费，也方便日后遇到维修问题时随时联系沟通。"
    ],
    "wordCount": 197,
    "glossary": [
      {
        "word": "租房合同",
        "translation": "contrato de aluguel"
      },
      {
        "word": "押金",
        "translation": "depósito"
      },
      {
        "word": "房东",
        "translation": "proprietário"
      },
      {
        "word": "物业费",
        "translation": "taxa de condomínio"
      },
      {
        "word": "维修",
        "translation": "manutenção; reparo"
      },
      {
        "word": "漏水",
        "translation": "vazamento"
      },
      {
        "word": "邻居",
        "translation": "vizinho"
      },
      {
        "word": "条款",
        "translation": "cláusulas"
      }
    ],
    "targetWords": [
      "租房合同",
      "押金",
      "房东",
      "维修",
      "漏水",
      "邻居"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "孙先生入住前核对了什么读数？",
        "options": [
          "手机流量",
          "水电煤气表读数",
          "房租金额",
          "电梯次数"
        ],
        "correctIndex": 1,
        "explanation": "入住那天他先核对水电煤气表读数并拍照。"
      },
      {
        "kind": "inference",
        "prompt": "物业费多出来后问题如何解决？",
        "options": [
          "孙先生拒绝交房租",
          "房东协商后决定承担这部分费用",
          "邻居帮忙支付",
          "物业取消所有费用"
        ],
        "correctIndex": 1,
        "explanation": "房东出面协商，决定由房东承担这部分费用。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“押一付三”在这里指什么？",
        "options": [
          "只付一个月房租",
          "先交一个月押金并预付三个月房租",
          "押金和房租一起打折",
          "免费住三个月"
        ],
        "correctIndex": 1,
        "explanation": "合同写押一付三，就是先交押金并预付三个月租金。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要讲述了什么？",
        "options": [
          "孙先生租房签约、入住和解决费用问题",
          "房东如何维修房屋",
          "邻居如何相处",
          "物业如何收取费用"
        ],
        "correctIndex": 0,
        "explanation": "全文讲述孙先生租房合同、入住检查和协商物业费的过程。"
      }
    ],
    "hintTip": "租房签约前看清押金、付款和退租条款，入住时拍表读数和家具清单，维修费用更容易说清。"
  },
  "zh-v9-b1-8": {
    "title": "B1总复习：利弊分析与实用提案",
    "titlePt": "Revisão Integradora B1: Proposta Prática com Prós e Contras",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "最近，小区需要共同决定是否在园区内增设共享单车停放点。为了方便大家讨论，物业先起草了一份详细提案，把方案的优点和缺点都列了出来：优点是能切实解决大家“最后一公里”的出行难题，让居民出门更省时；缺点则是固定车位可能会占用小区里的一部分绿化带。",
      "在业主意见征集会上，有居民建议可以利用单元楼旁的闲置空地来规划停车区，这样既不会破坏原有的绿化，又能兼顾大家的出行需求。也有人担心高峰期车辆太多会堵住人行小路，建议管理部门每天安排专人整理车辆。考虑到大家的顾虑，提案最后补充了一条：在正式实施前，先进行一个月的试运行来观察实际效果。",
      "经过热烈讨论，大多数人都认为这个方案利大于弊。虽然前期规划和日常维护需要投入一定成本，但从长远来看，却能显著提升小区的整体出行效率。如果试运行期间效果理想再全面推广，若发现问题也可以及时调整车位位置。居民代表表示，大家权衡各方意见后都很支持这项灵活的举措，之后还会根据实际使用数据来决定是否需要增设车位。"
    ],
    "wordCount": 192,
    "glossary": [
      {
        "word": "利大于弊",
        "translation": "vantagens superam desvantagens"
      },
      {
        "word": "权衡",
        "translation": "pesar; avaliar"
      },
      {
        "word": "长远",
        "translation": "longo prazo"
      },
      {
        "word": "成本",
        "translation": "custo"
      },
      {
        "word": "实施",
        "translation": "implementar"
      },
      {
        "word": "兼顾",
        "translation": "levar em conta ambos"
      },
      {
        "word": "举措",
        "translation": "medida"
      },
      {
        "word": "灵活",
        "translation": "flexível"
      }
    ],
    "targetWords": [
      "利大于弊",
      "权衡",
      "长远",
      "成本",
      "实施",
      "兼顾"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "提案中共享单车停放点最大的优点是什么？",
        "options": [
          "占用绿化带",
          "解决最后一公里难题",
          "增加物业收入",
          "减少汽车数量"
        ],
        "correctIndex": 1,
        "explanation": "提案说优点是解决最后一公里难题，出行更方便。"
      },
      {
        "kind": "inference",
        "prompt": "居民建议如何减少对绿化的影响？",
        "options": [
          "把单车停在楼道里",
          "利用闲置空地规划停车区",
          "取消所有绿化带",
          "让居民自己带回家"
        ],
        "correctIndex": 1,
        "explanation": "有居民提出利用闲置空地规划停车区，兼顾需求。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“利大于弊”在这里表示什么？",
        "options": [
          "只有好处没有坏处",
          "好处比坏处更多",
          "坏处比好处更多",
          "暂时不做决定"
        ],
        "correctIndex": 1,
        "explanation": "讨论后觉得办法利大于弊，就是好处比坏处多。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "小区提案如何权衡利弊并决定试运行",
          "共享单车如何维修保养",
          "物业如何增加绿化带",
          "居民如何购买自行车"
        ],
        "correctIndex": 0,
        "explanation": "全文介绍提案的优缺点、居民建议和试运行决定。"
      }
    ],
    "hintTip": "做提案先比较优点缺点和成本，再提出折中措施；先试运行能降低一次决定的风险。"
  },
  "zh-idioms-b1": {
    "title": "常用成语与惯用语",
    "titlePt": "Expressões Idiomáticas (Chengyu)",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "小王去年被公司派到成都工作。刚到那里时，他对当地的方言和偏辣的饮食都不太习惯。不过他牢记“入乡随俗”这句老话，到了新环境就主动去尊重并适应当地的生活习惯。慢慢地，他不仅学会了吃火锅和川菜，还结识了许多热情友好的本地朋友。",
      "在学习中文的道路上，小王也吃过不少苦头。有时晚上背生词背到半夜，可第二天醒来还是记不住。即便如此，他也没有轻易半途而废，而是每天早上坚持大声朗读二十分钟。几个月下来，他的口语进步越来越明显。他常感慨说，学语言坚持比单纯靠聪明更重要，而把日常交流和课本学习结合起来，更是一个一举两得的好办法。",
      "除了坚持练习，他还特意记住了“雪中送炭”和“画蛇添足”这两个成语的用法。前不久朋友生病住院，他特意熬了热汤送过去，朋友感动地说这真是雪中送炭；而有一次他写中文作文时，原本简单的句子已经表达得很清楚，他却硬要加上几个生僻的成语，结果反而显得马马虎虎、画蛇添足。从那以后，他写作时总是先求表达准确，再在合适的场合运用成语，慢慢就能把学到的词真正用活了。"
    ],
    "wordCount": 194,
    "glossary": [
      {
        "word": "入乡随俗",
        "translation": "adaptar-se aos costumes locais"
      },
      {
        "word": "半途而废",
        "translation": "abandonar no meio"
      },
      {
        "word": "一举两得",
        "translation": "matar dois coelhos"
      },
      {
        "word": "雪中送炭",
        "translation": "ajudar na necessidade"
      },
      {
        "word": "画蛇添足",
        "translation": "estragar por excesso"
      },
      {
        "word": "马马虎虎",
        "translation": "mais ou menos; descuidado"
      },
      {
        "word": "坚持",
        "translation": "persistir"
      },
      {
        "word": "成语",
        "translation": "expressão idiomática"
      }
    ],
    "targetWords": [
      "入乡随俗",
      "半途而废",
      "一举两得",
      "雪中送炭",
      "画蛇添足",
      "坚持"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "小王到成都后用什么态度适应新环境？",
        "options": [
          "只和老朋友来往",
          "入乡随俗，尊重当地习惯",
          "拒绝吃当地食物",
          "马上离开成都"
        ],
        "correctIndex": 1,
        "explanation": "他记住入乡随俗，尊重当地习惯，慢慢适应。"
      },
      {
        "kind": "inference",
        "prompt": "小王学习中文进步的原因是什么？",
        "options": [
          "他每天朗读且没有放弃",
          "他请了昂贵的老师",
          "他只参加考试",
          "他从不背单词"
        ],
        "correctIndex": 0,
        "explanation": "他每天早上朗读二十分钟，没有半途而废。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“画蛇添足”在这里比喻什么？",
        "options": [
          "画画技术很好",
          "多余的添加反而破坏效果",
          "帮助别人解决问题",
          "快速完成任务"
        ],
        "correctIndex": 1,
        "explanation": "简单句子已很好又加难成语，反而是画蛇添足。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "小王在生活和学习中运用成语",
          "成都的饮食文化",
          "中文考试的复习方法",
          "朋友生病时如何送汤"
        ],
        "correctIndex": 0,
        "explanation": "全文通过小王的经历解释并运用几个常用成语。"
      }
    ],
    "hintTip": "成语要放到具体情境里理解：雪中送炭指在困难时及时帮助，画蛇添足指多余添加反而破坏效果。"
  },
  "zh-slang-b1": {
    "title": "现代汉语流行语 (Slang)",
    "titlePt": "Gírias Chinesas da Internet & Rua",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "大学毕业后，小赵和几个志同道合的朋友打算合伙开一家精致的小咖啡店。在寻找装修和供货合作团队时，小赵最看重的就是对方做事是否靠谱。他认为，如果合作方一开始就频繁更改主意，后续经营中肯定很难配合。",
      "正式开业前，他们特意去几家热门的网红咖啡店打卡，虚心学习人家的空间设计和菜单搭配，同时还在社交平台上分享创业日常，提前为自己的特色饮品“种草”宣传。面对激烈的市场竞争，有朋友鼓励他们千万别“躺平”，要主动出门拓展客户；也有人开玩笑说现在餐饮业太“内卷”了，如果只靠低价促销，店里很快就会失去利润。",
      "新店开张一个月后，生意终于慢慢好转起来。小赵觉得流行语虽然有趣，但真正决定一家店成败的依然是过硬的咖啡品质和贴心的服务。他常在例会上提醒大家，真正“牛”的团队不是光靠嘴上说说，而是能把承诺的事情一件件扎扎实实地做好。如今每到周末，来店里拍照打卡的客人越来越多，大家也越来越有信心把口碑一直做下去。"
    ],
    "wordCount": 178,
    "glossary": [
      {
        "word": "靠谱",
        "translation": "confiável"
      },
      {
        "word": "打卡",
        "translation": "visitar e registrar (check-in)"
      },
      {
        "word": "躺平",
        "translation": "deitar; desistir de lutar"
      },
      {
        "word": "内卷",
        "translation": "concorrência interna intensa"
      },
      {
        "word": "种草",
        "translation": "recomendar; plantar desejo"
      },
      {
        "word": "牛",
        "translation": "incrível; fera"
      },
      {
        "word": "团队",
        "translation": "equipe"
      },
      {
        "word": "周末",
        "translation": "fim de semana"
      }
    ],
    "targetWords": [
      "靠谱",
      "打卡",
      "躺平",
      "内卷",
      "种草",
      "牛"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "小赵找合作团队最看重什么？",
        "options": [
          "对方做事靠谱",
          "装修最豪华",
          "价格最低",
          "人脉最多"
        ],
        "correctIndex": 0,
        "explanation": "第一段说找合作团队最看重对方做事靠谱。"
      },
      {
        "kind": "inference",
        "prompt": "小赵认为真正决定咖啡店成败的是什么？",
        "options": [
          "流行语说得好",
          "品质和服务",
          "打卡的人多",
          "价格足够低"
        ],
        "correctIndex": 1,
        "explanation": "他说真正决定成败的还是品质和服务。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“躺平”在这里表示什么消极态度？",
        "options": [
          "躺在床上休息",
          "放弃努力、随波逐流",
          "努力工作赚钱",
          "主动帮助别人"
        ],
        "correctIndex": 1,
        "explanation": "朋友鼓励别躺平要主动找客户，就是别放弃努力。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "小赵开咖啡店时用流行语讨论合作和经营",
          "网红咖啡店的装修方法",
          "如何降低咖啡价格",
          "年轻人如何找工作"
        ],
        "correctIndex": 0,
        "explanation": "全文以开咖啡店为背景介绍现代流行语及其含义。"
      }
    ],
    "hintTip": "网络流行语讲究语境：靠谱是可靠，打卡是到访留记录，躺平常带自嘲或无奈色彩。"
  },
  "zh-b2-1": {
    "title": "商务谈判与合作共赢",
    "titlePt": "Negociação Comercial e Cooperação Ganha-Ganha",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "林经理收到客户关于付款方式调整的最新函件后，没有急于草率回复，而是先在内部系统里调出过去两年的全部合作记录逐一核对。财务部门经过仔细测算，认为将账期延长到四十五天会明显增加公司的现金周转压力，甚至可能影响原材料采购节奏；但管理层同时也看到，对方长期以来订单十分稳定、回款始终及时，确实是一位值得信赖的优质合作伙伴。",
      "经过多轮内部评估，我方最终决定原则上同意这次付款调整，不过在正式回函中明确提出了三个关键条件：第一，账期必须严格自货物实际交付之日起算；第二，任何超出约定期限的未付款项，均须按合同条款支付合理利息；第三，如果年度累计采购量未能达到双方约定的基准数量，双方需重新协商供货价格。这几项条件既有效守住了我方的财务底线，也充分展现出继续深化合作的诚意。",
      "客户收到回复后表示十分欣赏，认为我们并非单方面被动让步，而是真正着眼于把长期合作做稳做久。双方随即约定在本周内完成文件签章，并将这些新条款正式写入补充协议，以免日后因理解偏差为同一问题反复拉锯。谈判期间，我方也坦诚说明了近期海运成本持续上涨的现实压力，希望对方体谅交货期的弹性安排。最终，双方一致确认这是一个互利共赢、真正双赢的合作方案。",
      "补充协议正式生效后，财务部门每月都会定期与客户核对账目，提前标出每笔到期金额与预计回款日期，避免临近截止期限才发现资金调度紧张。双方还专门组建了一个联合联络小组，无论是订单数量微调还是船期延误，都会在群里留下清晰的文字记录备查。半年之后，双方的合作业务量比上一年增加了三成，而逾期付款的次数却降到了零次。林经理对此颇有感触，认为优秀的商务谈判并不只是写在纸上的结果，更要在日常履约中用透明的记录与诚意持续维护。"
    ],
    "wordCount": 328,
    "glossary": [
      {
        "word": "双赢",
        "translation": "ganha-ganha"
      },
      {
        "word": "账期",
        "translation": "prazo de pagamento"
      },
      {
        "word": "条款",
        "translation": "cláusulas"
      },
      {
        "word": "让步",
        "translation": "ceder; concessão"
      },
      {
        "word": "底线",
        "translation": "linha vermelha; limite"
      },
      {
        "word": "诚意",
        "translation": "boa-fé; sinceridade"
      },
      {
        "word": "评估",
        "translation": "avaliar"
      },
      {
        "word": "签章",
        "translation": "assinar e carimbar"
      }
    ],
    "targetWords": [
      "双赢",
      "账期",
      "条款",
      "让步",
      "底线",
      "诚意"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "我方同意把账期延长到多少天？",
        "options": [
          "三十天",
          "四十五天",
          "六十天",
          "九十天"
        ],
        "correctIndex": 1,
        "explanation": "回函明确同意将账期延长至四十五天。"
      },
      {
        "kind": "inference",
        "prompt": "我方为什么没有无条件同意调整？",
        "options": [
          "因为客户回款向来不及时",
          "因为要保护底线并控制现金压力",
          "因为管理层反对合作",
          "因为海运成本太高"
        ],
        "correctIndex": 1,
        "explanation": "财务担心现金压力，文中提出条件以保护我方底线。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“双赢”在这里指什么？",
        "options": [
          "只有一方获利",
          "双方都获得有利结果",
          "双方都停止合作",
          "价格保持不变"
        ],
        "correctIndex": 1,
        "explanation": "客户和我方都获得更有利的安排，所以是双赢。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "双方如何围绕付款条款谈判并达成共识",
          "客户如何提高年度采购量",
          "财务部门如何计算利息",
          "林经理如何安排海运"
        ],
        "correctIndex": 0,
        "explanation": "全文讲述评估账期、提出条件并达成双赢补充协议的过程。"
      }
    ],
    "hintTip": "商务谈判用“鉴于、原则上同意、除非……否则……”既显示诚意，也守住底线和关键条款。"
  },
  "zh-b2-2": {
    "title": "新闻阅读与趋势分析",
    "titlePt": "Leitura de Notícias e Análise de Tendências",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "最新发布的行业监测数据显示，本季度跨境电商整体交易额同比增长百分之十八，其中拉美市场的增长表现尤为亮眼。过去半年间，当地仓储配送网络覆盖的城市数量从上半年的十几个迅速扩展到三十多个，跨境包裹的整体配送时间普遍缩短了近三分之一。多家第三方机构开展的消费者调查也表明，买家对本地退货与换货服务的满意度明显提高，这直接带动了平台用户的二次复购。",
      "多位行业分析人士指出，本地化物流网络的不断完善，正是推动本轮业绩增长的核心关键因素。越来越多的卖家选择通过海外仓提前备货，将热销商品前置到目标市场，这不仅大幅降低了高昂的国际空运成本，也让当地买家能够更快收到心仪货物。此外，随着移动支付工具在海外日益普及，许多过去对线上跨境消费心存顾虑的居民也开始尝试小额下单。从长期来看，这一增长并非单个平台的偶然好运，而是物流基建、支付便利与内容营销共同驱动的结果。",
      "不过，行业报道同时也冷静地提醒企业留意同步放大的潜在风险。例如，国际汇率剧烈波动会直接压缩卖家的利润空间，而各国关税政策一旦出现临时调整，部分品类的跨境订单便可能迅速下滑。因此，市场专家普遍建议企业不能只盯着光鲜的交易增长数字，还应当持续跟踪库存周转率、退货率以及客诉比例等细项，用更立体的运营数据来判断当前的增长趋势是否真正健康可持续。",
      "与此同时，不少传统线下零售企业也在加快数字化转型步伐。过去只依赖实体门店销售的商家纷纷开设线上跨境频道，把生动的直播带货内容与高效的本地配送结合起来。海外仓后台配备的智能客服工具如今也日益普遍，既能熟练使用当地语言解答常见问题，也能在退货高峰期自动生成工单并分派给人工坐席处理。分析师最后总结道，阅读财经新闻的价值绝不只是看头条利好，更要读懂每一个百分比背后具体的企业选择。"
    ],
    "wordCount": 342,
    "glossary": [
      {
        "word": "日益",
        "translation": "cada vez mais"
      },
      {
        "word": "转型",
        "translation": "transformação"
      },
      {
        "word": "因素",
        "translation": "fator"
      },
      {
        "word": "普遍",
        "translation": "geralmente; comum"
      },
      {
        "word": "驱动",
        "translation": "impulsionar"
      },
      {
        "word": "趋势",
        "translation": "tendência"
      },
      {
        "word": "同比",
        "translation": "comparado ao mesmo período"
      },
      {
        "word": "库存",
        "translation": "estoque"
      }
    ],
    "targetWords": [
      "日益",
      "转型",
      "因素",
      "普遍",
      "趋势",
      "驱动"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "本季度跨境电商交易额同比增长多少？",
        "options": [
          "百分之八",
          "百分之十八",
          "百分之二十八",
          "百分之三十八"
        ],
        "correctIndex": 1,
        "explanation": "第一段说本季度跨境电商交易额同比增长百分之十八。"
      },
      {
        "kind": "inference",
        "prompt": "分析人士认为增长的关键因素是什么？",
        "options": [
          "移动支付全面普及",
          "本地化物流网络的完善",
          "拉美市场突然走红",
          "消费者购买力提高"
        ],
        "correctIndex": 1,
        "explanation": "文中明说本地化物流网络完善是推动增长的关键因素。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“驱动”在这里是什么意思？",
        "options": [
          "开车送货",
          "推动事物向前发展的原因",
          "提高销售价格",
          "减少库存数量"
        ],
        "correctIndex": 1,
        "explanation": "物流支付等共同驱动增长，就是推动发展的原因。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "跨境电商增长的原因、风险与判断方法",
          "拉美物流网络的建设过程",
          "企业如何提高退货满意度",
          "移动支付的发展历史"
        ],
        "correctIndex": 0,
        "explanation": "全文分析跨境电商增长数据、驱动因素和潜在风险。"
      }
    ],
    "hintTip": "新闻书面语常用“随着、据报道、日益、同比”概括现象，并把事实与分析人士的观点分开。"
  },
  "zh-b2-3": {
    "title": "强调句式：“连……都”与“是……的”",
    "titlePt": "Construções de Ênfase em Chinês",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "午休时间，小雨好奇地问明，那个之前几乎决定终止合作的老客户，最后到底是怎么顺利挽回的。明听后笑了笑，认真回答说：“我们其实不是靠大幅降价才留住他的，而是通过提供定制化服务、真正解决他的业务痛点，才一点点赢回信任的。”话里专门使用的“是……的”强调句式，正是为了突出在整个过程中真正起决定作用的方法，把原本复杂的事情原委交代得十分清楚。",
      "原来，这位老客户一向对产品价格非常敏感，以往每次收到报价单都要反复横向比较。明这次没有一味跟着压低单价，而是亲自去客户公司实地考察了一趟。深入交流后他才发现，对方真正感到烦恼的并不是采购单价偏高，而是之前的售后响应实在太慢，每次设备或系统出了问题都要等很久才有人理会。找到症结后，明立刻为对方配齐了专属客服小组，还专门整理出一份高频故障自助处理清单，彻底消除了客户的后顾之忧。",
      "明出差刚赶回办公室时，整个人已经疲惫得连平时最爱喝的冰美式咖啡都没动几口。小雨在一旁打趣说，他这回真是忙得连咖啡都顾不上了，用上“连……都”正好把忙碌和劳累的程度强调到了极致。明无奈地笑着解释，自己是昨天深夜搭乘红眼航班匆忙赶回来的，到家时已经凌晨两点多，今天一早又必须把完整的新方案准时发给客户，所以实在不敢在服务细节上有丝毫马虎。",
      "客户收到这份量身定制的服务方案后深受触动，坦诚地说过去之所以频频更换供应商，主要是因为对方收完款后态度冷淡；而这次明不是只靠嘴上承诺，而是用实实在在的行动解决了棘手难题。第二天，客户居然主动给明打来电话，高兴地称赞新的售后响应流程比以前快了一倍，许多日常疑问在沟通群里问一句就能迅速解决。明听后十分欣慰，随手把这次经验写进复盘笔记，提醒自己以后拜访客户要少说套话，多问对方究竟卡在哪里。"
    ],
    "wordCount": 328,
    "glossary": [
      {
        "word": "定制",
        "translation": "personalizado"
      },
      {
        "word": "痛点",
        "translation": "ponto de dor"
      },
      {
        "word": "居然",
        "translation": "surpreendentemente"
      },
      {
        "word": "亲自",
        "translation": "pessoalmente"
      },
      {
        "word": "疲惫",
        "translation": "cansado"
      },
      {
        "word": "挽回",
        "translation": "recuperar (cliente)"
      },
      {
        "word": "信任",
        "translation": "confiança"
      },
      {
        "word": "专属",
        "translation": "exclusivo"
      }
    ],
    "targetWords": [
      "定制",
      "痛点",
      "亲自",
      "挽回",
      "信任",
      "疲惫"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "明靠什么挽回老客户？",
        "options": [
          "大幅降价",
          "定制化服务解决痛点",
          "送贵重礼品",
          "延长付款期限"
        ],
        "correctIndex": 1,
        "explanation": "他说明不是靠降价，而是通过定制服务解决痛点赢回信任。"
      },
      {
        "kind": "inference",
        "prompt": "客户过去真正不满的是什么？",
        "options": [
          "价格比别家高",
          "售后响应太慢",
          "产品包装不好",
          "交货时间太长"
        ],
        "correctIndex": 1,
        "explanation": "亲自拜访后发现他烦恼的是售后响应太慢。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“连……都……”在这里强调什么？",
        "options": [
          "程度非常轻",
          "程度超出预期，连咖啡都顾不上",
          "时间已经很晚",
          "客户非常生气"
        ],
        "correctIndex": 1,
        "explanation": "连最爱喝的冰美式都没动几口，强调累的程度。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要讲述了什么？",
        "options": [
          "明如何通过强调句式讲述挽回客户的经历",
          "小雨如何品尝冰美式",
          "航班如何安排红眼班次",
          "客户如何选择供应商"
        ],
        "correctIndex": 0,
        "explanation": "全文借明讲述通过服务赢回客户并强调方法。"
      }
    ],
    "hintTip": "“是……的”强调事实或方式，“连……都”突出极端程度；两者都让重点听起来更鲜明。"
  },
  "zh-b2-4": {
    "title": "科技伦理与可持续发展",
    "titlePt": "Ética Tecnológica e Desenvolvimento Sustentável",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "在当今的数字化时代，人们的日常工作与娱乐生活几乎已经离不开算法推荐。无论是清晨打开手机浏览时政新闻、午间在线选购日用品，还是晚上通勤途中收听音乐，各类网络平台都会根据用户过往的点击偏好精准推送相似内容。有传播学者指出，这项技术最显著的优势在于能够大幅节省海量信息筛选时间，帮助人们在繁杂的信息流中更快找到真正符合个人需求的内容与服务。",
      "然而，越来越多的研究也发出了审慎提醒：如果长期过度依赖算法推荐，人很容易在不知不觉中陷入所谓的信息茧房，误以为自己屏幕上看到的窄小视野就是世界的全部。当个体长年累月只接触同一类立场与观点时，独立辨析与深度思考的能力便会逐渐削弱。一方面获取信息的效率显著提高了，另一方面认知边界却可能越缩越窄，这正是现代科技伦理必须认真权衡的现实代价。",
      "在绿色消费与企业治理领域，类似的利益权衡同样十分明显。近年来，不少知名品牌纷纷开始淘汰传统塑料，改用成本更高的可降解环保包装。虽然短期内企业的生产与采购成本有所上升，但从长远来看，此举不仅赢得了大批年轻消费者的好感与认可，也切实减轻了生态环境负担。相关监管部门因此多次强调，企业在制定发展战略时不能只算眼前的短期经济账，而必须把用户隐私保护与碳排放控制一并纳入核心决策。",
      "面对迅猛的技术迭代，理想的社会态度既不是因噎废食地盲目拒绝技术，也不是放弃判断地完全依赖系统，而是让技术始终服务于人的理性选择。在普通人的日常生活里，优先搭乘地铁、自备环保购物袋以及点餐时选择少包装商家等低碳行为，正在聚沙成塔般形成市场倒逼力量，促使企业调整包装设计与配送链条。只有当平台愿意公开推荐规则、用户也主动跳出舒适圈寻找多元声音时，社会才能真正守住可持续发展的底线，在效率与公平之间找到持久的平衡点。"
    ],
    "wordCount": 340,
    "glossary": [
      {
        "word": "隐私",
        "translation": "privacidade"
      },
      {
        "word": "可持续",
        "translation": "sustentável"
      },
      {
        "word": "代价",
        "translation": "custo; preço"
      },
      {
        "word": "监管",
        "translation": "regulamentação; supervisão"
      },
      {
        "word": "权衡",
        "translation": "pesar; ponderar"
      },
      {
        "word": "低碳",
        "translation": "baixo carbono"
      },
      {
        "word": "信息茧房",
        "translation": "bolha de informação"
      },
      {
        "word": "可降解",
        "translation": "biodegradável"
      }
    ],
    "targetWords": [
      "隐私",
      "可持续",
      "代价",
      "监管",
      "权衡",
      "信息茧房"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "学者认为算法推荐最大的好处是什么？",
        "options": [
          "让广告更贵",
          "节省信息筛选时间",
          "让用户少看新闻",
          "提高商品价格"
        ],
        "correctIndex": 1,
        "explanation": "第一段说学者认为算法能节省信息筛选时间。"
      },
      {
        "kind": "inference",
        "prompt": "过度依赖算法可能造成什么问题？",
        "options": [
          "让人陷入信息茧房，视野变窄",
          "让人花钱更多",
          "让人忘记密码",
          "让人不愿意购物"
        ],
        "correctIndex": 0,
        "explanation": "文中提醒过度依赖算法容易陷入信息茧房，独立思考变弱。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“权衡”在这里指什么？",
        "options": [
          "称一下商品重量",
          "比较不同方面的利弊后作决定",
          "把两件事混在一起",
          "拒绝作出选择"
        ],
        "correctIndex": 1,
        "explanation": "权衡效率与代价，就是比较利弊后决定。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要讨论了什么？",
        "options": [
          "算法与绿色消费背后的伦理权衡",
          "手机如何推送新闻",
          "可降解包装的制作方法",
          "年轻消费者如何购物"
        ],
        "correctIndex": 0,
        "explanation": "全文讨论算法、信息茧房、绿色包装和可持续原则的权衡。"
      }
    ],
    "hintTip": "讨论科技伦理可用“一方面……另一方面……”“固然……但……”和“不可否认”呈现两面观点。"
  },
  "zh-b2-5": {
    "title": "高频四字成语与职场表达",
    "titlePt": "Chengyu Frequentes e Expressão Profissional",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "这次核心产品的全面改版上线后，整个研发与设计团队都对最终成果感到十分满意。新版本不仅完整保留了用户早已习惯的简洁交互逻辑，还从底层代码上大幅优化了页面加载速度，用户在弱网环境下打开界面也几乎无需等待，操作体验流畅自然。大家普遍评价说，这次稳扎稳打的升级真正做到了锦上添花，在守住核心优势的同时显著提升了产品质感。",
      "反观上一个旧版本中频繁弹出的繁琐提示框，就显得有些画蛇添足了。当时用户每点击一个功能按钮，都要被迫手动关闭一次毫无必要的确认提示，导致不少新用户感到烦躁而直接放弃后续操作。新版果断把这些多余的干扰设计全部删除后，次日留存和完单数据立刻明显好转。部门经理借此在会上提醒大家，今后策划新功能前一定要先反问自己用户是否真的需要，绝不能为了证明工作量而盲目堆砌复杂元素。",
      "在团队新人培养方面，半年前刚入职的小李也是大家公认的好榜样。刚进公司时，他对复杂的业务流程和行业术语并不熟悉，但他没有急于求成，而是踏踏实实地循序渐进：每天遇到不懂的业务环节，总是先自己翻阅内部文档和历史资料，梳理清楚后再带着具体问题向资深同事请教。半年稳扎稳打下来，小李如今已经能够独当一面，独自负责一个小型项目的全流程推进与沟通了。",
      "在季度复盘会上，经理还举了一个写报告的例子：过去有同事总想把所有细节都塞进周报里，结果文章又长又乱；后来他学会了先搭好提纲再有条不紊地填充要点，每次只聚焦解决一个核心问题，整体效率反而大幅提高，这正是事半功倍的智慧。大家一致总结道，职场行事既要秉持精益求精的专业态度，也要具备关键时刻当机立断的魄力。成语用得好固然能让表达更加精炼，但前提永远是先把事情踏实做对，再把道理讲透。"
    ],
    "wordCount": 324,
    "glossary": [
      {
        "word": "事半功倍",
        "translation": "metade do esforço, dobro do resultado"
      },
      {
        "word": "循序渐进",
        "translation": "gradualmente; passo a passo"
      },
      {
        "word": "画蛇添足",
        "translation": "fazer algo supérfluo"
      },
      {
        "word": "有条不紊",
        "translation": "ordenado; metódico"
      },
      {
        "word": "精益求精",
        "translation": "buscar a perfeição"
      },
      {
        "word": "当机立断",
        "translation": "decidir com firmeza"
      },
      {
        "word": "优化",
        "translation": "otimizar"
      },
      {
        "word": "独当一面",
        "translation": "assumir responsabilidades sozinho"
      }
    ],
    "targetWords": [
      "循序渐进",
      "画蛇添足",
      "精益求精",
      "当机立断",
      "优化",
      "独当一面"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "新版为什么被说成锦上添花？",
        "options": [
          "增加了更多弹窗",
          "保留简洁逻辑并优化加载速度",
          "价格变得更高",
          "功能变得更复杂"
        ],
        "correctIndex": 1,
        "explanation": "新版保留简洁逻辑并优化速度，所以是锦上添花。"
      },
      {
        "kind": "inference",
        "prompt": "上一版的问题出在哪里？",
        "options": [
          "弹窗太多，画蛇添足",
          "页面加载太快",
          "功能太简单",
          "用户太多"
        ],
        "correctIndex": 0,
        "explanation": "繁琐弹窗让用户放弃操作，文中称其画蛇添足。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“循序渐进”在这里指什么？",
        "options": [
          "一下子全部学会",
          "按照步骤慢慢进步",
          "只背成语不做事",
          "遇到问题就放弃"
        ],
        "correctIndex": 1,
        "explanation": "小李一步步向同事请教并查资料，就是循序渐进。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "产品改版和新人成长中成语的实际用法",
          "如何设计繁琐弹窗",
          "小李如何独当一面",
          "团队如何计算工作量"
        ],
        "correctIndex": 0,
        "explanation": "全文用改版和新人例子说明成语在职场表达中的使用。"
      }
    ],
    "hintTip": "成语要看情感色彩和使用场合；锦上添花是美上加美，画蛇添足是多余而破坏效果。"
  },
  "zh-b2-6": {
    "title": "数据分析与工作汇报",
    "titlePt": "Análise de Dados e Relatório de Trabalho",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "本次季度经营分析汇报一开始，运营负责人便向管理层展示了海外市场的稳健增长表现：本季度平均客单价同比提升百分之十二，平台日活跃用户数环比增长百分之十五，其中移动端流量的整体比重已经顺利超过八成。这组扎实的核心经营指标直观地证明，上一阶段针对手机端浏览和下单界面的专项改版已经初见成效，用户的日常访问粘性与购买意愿正在稳步增强。",
      "不过，在肯定既有成绩的同时，负责人也十分冷静地指出了当前业务扩张所面临的最大瓶颈——线上获客成本持续攀升。虽然近期加大广告投放确实为店铺带来了可观的点击流量，但最终的订单转化率并没有同步提高，部分推广渠道甚至出现了点击量居高不下、实际成交却寥寥无几的反常现象。他提醒大家，如果不及时调整投放结构，下个季度的毛利空间很可能会被高昂的广告费用不断蚕食。",
      "经过小组深入讨论，团队最终拍板制定了双线调整方案：一方面迅速优化广告预算分配，将资金分成三档，重点向高转化渠道倾斜，正在观察的渠道压缩预算，而完全没有订单产出的渠道则立刻关停；另一方面大力提升免费自然流量的比重，具体举措包括改进站内搜索排序、完善老用户复购提醒以及每周测试热销商品的图文标题组合。得益于这些务实举措，上个月原本剧烈的订单波动已经逐步收窄，业绩走势趋于平稳。",
      "会议临近结束时，负责人再次郑重强调，商业数据分析的真正价值绝不在于向领导炫耀好看的数字，而在于敏锐地发现潜在问题。只有把观察年度周期变化的同比、追踪近期走势的环比以及衡量结构贡献的比重放在同一张报表里交叉比对，才能准确判断业务增长究竟是靠产品力驱动的健康内生，还是仅仅靠烧钱砸出来的短期泡沫。同事们纷纷赞同，约定今后每周都要按这一框架核查数据，并详细记录每次策略调整前后的变化。"
    ],
    "wordCount": 334,
    "glossary": [
      {
        "word": "同比",
        "translation": "comparado ao ano anterior"
      },
      {
        "word": "环比",
        "translation": "comparado ao período anterior"
      },
      {
        "word": "比重",
        "translation": "proporção"
      },
      {
        "word": "瓶颈",
        "translation": "gargalo"
      },
      {
        "word": "波动",
        "translation": "flutuação"
      },
      {
        "word": "得益于",
        "translation": "graças a"
      },
      {
        "word": "转化率",
        "translation": "taxa de conversão"
      },
      {
        "word": "客单价",
        "translation": "ticket médio"
      }
    ],
    "targetWords": [
      "同比",
      "环比",
      "比重",
      "瓶颈",
      "波动",
      "得益于"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "移动端流量占比已经超过多少？",
        "options": [
          "三成",
          "五成",
          "八成",
          "九成五"
        ],
        "correctIndex": 2,
        "explanation": "汇报说移动端流量占比已超过八成。"
      },
      {
        "kind": "inference",
        "prompt": "当前最大的瓶颈是什么？",
        "options": [
          "获客成本攀升但转化率没有同步提高",
          "移动端改版失败",
          "用户数量突然减少",
          "产品价格太低"
        ],
        "correctIndex": 0,
        "explanation": "负责人指出瓶颈在于获客成本攀升，转化率未同步提高。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“比重”在这里指什么？",
        "options": [
          "商品的重量",
          "某一部分在整体中所占的比例",
          "广告的价格",
          "工作的时间"
        ],
        "correctIndex": 1,
        "explanation": "移动端流量占整体八成以上，就是其比重。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "如何用同比环比等数据汇报并发现问题",
          "移动端改版的具体步骤",
          "广告渠道的价格比较",
          "老用户如何复购产品"
        ],
        "correctIndex": 0,
        "explanation": "全文示范用数据汇报业绩、指出瓶颈并提出调整。"
      }
    ],
    "hintTip": "汇报数据要用同比看年度变化、环比看近期变化、比重看结构，并把增长与问题一起讲清。"
  },
  "zh-b2-7": {
    "title": "反问句与语气微调",
    "titlePt": "Perguntas Retóricas e Ajuste de Tom",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "在快节奏的都市生活中，很多人总觉得只有请假买票、跋山涉水去到遥远的外地，才算得上一次真正的旅行。可静下心来仔细想想，难道自己朝夕相处、生活了整整十年的城市里，就真的没有值得重新发现的动人风景吗？只要肯放慢匆忙的脚步，抽空去老街巷、热闹的菜市场和傍晚的河边小路走一走，往往就能在寻常烟火气中发现过去从未留意过的生活之美。",
      "这几天，策划部的小王因为提交的活动方案被客户退回来修改，一直独自坐在工位上闷闷不乐，觉得自己连日来熬夜付出的心血全都遭到了否定。旁边的资深同事看在眼里，主动走过来温和地劝慰道：“这次退回只是对方希望打磨一些执行细节，并不是针对你个人能力，你何必这么灰心呢？难道仅仅一次修改意见，就能抹杀你之前积累的全部努力吗？”",
      "像这样充满善意的反问，表面上看起来是在提出疑问，实际上却是在诚恳地提醒对方跳出牛角尖、换个角度看待问题。说话的人自始至终都没有动怒，而是把体谅与鼓励巧妙地融进了柔和的问句里。当然，当“何必”与“难道”连在一起使用时，整句话的语气会显得更为强烈，因此说话者必须格外留意沟通场合；如果在同一次对话中连续使用太多次，反而容易让听者产生被强硬质问的压迫感。",
      "那个周末，小王听从同事的建议在城里慢慢转了一圈，一路拍下了许多街景照片，惊讶地发现自己过去一直忽视了身边的美景，就连家门口那棵几十年树龄的老树和转角小店背后都藏着动人的故事。周一回到公司后，他把方案里生硬的语气改得更加温和体贴，客户看过后很快便拍板通过。小王在团队分享会上由衷感慨，以前总误以为反问句是在刻意跟人抬杠，如今才真正明白“究竟”和“何尝”用得恰到好处时，不仅不会让人下不来台，反而能拉近彼此距离，让人静下心来思考。"
    ],
    "wordCount": 322,
    "glossary": [
      {
        "word": "难道",
        "translation": "será que (retórico)"
      },
      {
        "word": "何必",
        "translation": "por que; não precisa"
      },
      {
        "word": "究竟",
        "translation": "afinal; exatamente"
      },
      {
        "word": "何尝",
        "translation": "alguma vez (retórico)"
      },
      {
        "word": "未免",
        "translation": "um tanto; inevitavelmente"
      },
      {
        "word": "灰心",
        "translation": "desanimar"
      },
      {
        "word": "反问",
        "translation": "pergunta retórica"
      },
      {
        "word": "语气",
        "translation": "tom de voz"
      }
    ],
    "targetWords": [
      "难道",
      "何必",
      "究竟",
      "反问",
      "语气",
      "灰心"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "同事如何劝灰心的小王？",
        "options": [
          "让他马上辞职",
          "让他换角度看待修改",
          "让他不再提交方案",
          "让他找客户争论"
        ],
        "correctIndex": 1,
        "explanation": "同事说退回不是针对个人，劝他换角度想一想。"
      },
      {
        "kind": "inference",
        "prompt": "小王在城里走了一圈后有什么发现？",
        "options": [
          "远方的风景更美",
          "自己忽视了身边的美景和故事",
          "城市没有值得看的东西",
          "同事的话完全错了"
        ],
        "correctIndex": 1,
        "explanation": "他发现老树小店和家附近都有故事。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“何必”在这里传达什么语气？",
        "options": [
          "强烈的命令",
          "劝解、不必如此",
          "时间很紧急",
          "问题很复杂"
        ],
        "correctIndex": 1,
        "explanation": "何必这么灰心是劝解语气，意为不必如此。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "反问句的语气作用及使用场合",
          "小王如何重新拍摄照片",
          "旅行应该去多远的地方",
          "公司如何修改方案"
        ],
        "correctIndex": 0,
        "explanation": "全文借两个例子说明反问句的劝解和强调作用。"
      }
    ],
    "hintTip": "“难道……吗”“何必……呢”常带反问语气，适合劝解和强调，但正式场合要注意分寸。"
  },
  "zh-b2-8": {
    "title": "转述他人观点与客观报道",
    "titlePt": "Relatar Opiniões Alheias e Reportagem Objetiva",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "本公司今日上午通过官方渠道正式发布澄清声明，严肃指出近期在多个社交网络平台上流传的所谓“内部专属折扣链接”均非本公司或官方授权渠道发布，请广大消费者切勿轻信并随意点击，以免造成个人隐私泄露或不必要的财产损失。公司同时表示，法务与风控团队已经整理固定了相关违规证据并向社交平台提交举报，后续将全力配合有关监管部门展开深入调查。",
      "同日，另有财经媒体援引匿名知情人士的话透露，国内两家头部综合物流企业正在私下洽谈深度战略合作事宜。不过截至发稿前，双方官方公关部门均未对这一传闻作出任何正面回应，甚至有接近高层的内部人员间接否认了外界关于“两家即将合并”的猜测。新闻编辑部主任在审稿时特别强调，记者在撰写稿件时只能客观报道“双方正在接触”，绝不能为了追求点击率而写成“已经签约”，否则就是把未经证实的推测当成既定事实传播出去。",
      "与此同时，近期还有部分用户向平台反映，接到了自称官方售后客服的诈骗电话，对方以办理退费为由诱导用户提供手机短信验证码。公司安全部门随即公开发布消费呼吁，提醒大家遇到账单或订单疑问时务必直接通过官方应用或认证客服热线进行核实，千万不要点击来历不明的陌生网址，更不可向任何人透露账户登录密码。安全团队还承诺，今后每日都会在首页公布最新的防骗预警提示。",
      "负责统筹新闻转述规范的主编在晚间例会上总结说，客观报道的用语必须做到字斟句酌：“强调”用于凸显核心态度，“透露”用来标明非公开消息源，“否认”表示明确不予承认，而“澄清”则是为了把公众误解彻底说清楚。当晚编辑部恰好又处理了一起有人把旧闻改换标题重新翻炒的事件，这让大家更加深切地体会到，转述消息绝非简单的复制粘贴，每一句话都必须先核实出处，尤其涉及资金与安全的内容，更应等待官方回应后再行传播。"
    ],
    "wordCount": 337,
    "glossary": [
      {
        "word": "透露",
        "translation": "revelar; divulgar"
      },
      {
        "word": "澄清",
        "translation": "esclarecer"
      },
      {
        "word": "否认",
        "translation": "negar"
      },
      {
        "word": "强调",
        "translation": "enfatizar"
      },
      {
        "word": "呼吁",
        "translation": "apelar; conclamar"
      },
      {
        "word": "证实",
        "translation": "confirmar"
      },
      {
        "word": "转述",
        "translation": "relatar; retransmitir"
      },
      {
        "word": "核实",
        "translation": "verificar"
      }
    ],
    "targetWords": [
      "透露",
      "澄清",
      "否认",
      "强调",
      "核实",
      "转述"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "公司澄清中说那些折扣链接有什么问题？",
        "options": [
          "是非官方渠道发布的假链接",
          "价格太高了",
          "已经全部过期",
          "只能在门店使用"
        ],
        "correctIndex": 0,
        "explanation": "澄清说内部折扣链接均非官方渠道发布。"
      },
      {
        "kind": "inference",
        "prompt": "编辑为什么提醒记者不能把洽谈写成签约？",
        "options": [
          "因为签约这个词更好听",
          "因为目前只是接触，不能把推测当事实",
          "因为读者不喜欢这个词",
          "因为公司要求保密"
        ],
        "correctIndex": 1,
        "explanation": "记者强调只能说正在接触，不能写成已经签约。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“呼吁”在这里表示什么？",
        "options": [
          "命令大家马上付款",
          "公开提醒并请求大家注意",
          "私下告诉一个人",
          "否认消息真实"
        ],
        "correctIndex": 1,
        "explanation": "公司呼吁大家通过官方渠道核实，就是公开提醒请求。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "如何准确转述消息并区分事实与说法",
          "假客服如何骗取验证码",
          "物流企业如何签约合作",
          "折扣链接如何制作"
        ],
        "correctIndex": 0,
        "explanation": "全文以澄清声明为例说明转述用语的准确性。"
      }
    ],
    "hintTip": "转述要分清表示、强调、透露、否认、澄清等词的差别，未证实的内容不要写成确定事实。"
  },
  "zh-b2-9": {
    "title": "让步与无条件逻辑",
    "titlePt": "Lógica de Concessão e Incondicional",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "如今回头看创业初期的那段日子，真可谓是极其艰难。哪怕在公司刚刚起步时连续好几个月都没有实现任何盈利，几名创始成员也从未轻言放弃，而是一遍又一遍地埋头打磨产品细节与交互体验，最终凭借过硬的口碑赢得了第一批忠实种子用户。这种“无论外部商业环境多么严峻，都要咬牙守住核心方向”的坚韧态度，后来在行业论坛上被许多同行反复引用。",
      "公司创始人回忆说，创业初期大家始终坚信，即使在短期内看不到立竿见影的财务回报，只要大方向经过验证是正确的，长期默默积累的产品价值终会在未来的某个节点集中显现。当时也曾有早期投资人多次劝说他们先停下手头研发，转去做几个能快速赚钱变现的小项目。团队成员固然也为此动心过，但退一步讲，如果一开始就动摇并偏离了自己的核心产品，公司日后在市场竞争中的处境只会更加被动。",
      "到了公司资金链最紧张的关头，账面上的流动现金仅仅够支付全体员工两个月的工资，于是有人提议干脆裁掉一半人员以大幅压缩开支。创始人经过一夜思考后断然拒绝了这个提议，坚定地表示，哪怕创始人和大家一起主动降薪，也要想尽办法保住核心研发团队，因为产品的每一处关键技术细节都牢牢掌握在这些伙伴手里。无论外界当时如何唱衰他们的发展前景，团队每周都坚持召开一次公开复盘会，把暴露的问题直接摊在桌面上逐一解决。",
      "整整一年以后，产品的市场口碑终于迎来了期待已久的爆发，活跃用户数量接连翻了好几倍，许多早期忠实用户还热情地向身边朋友主动推荐。如今公司虽然早已走出最艰难的低谷，但团队依然把客服响应速度写进内部核心考核指标，绝不允许丢失积累已久的品牌信用。正如创始人在总结让步与无条件逻辑时所言：外部条件可以随时变化，但做事的原则不能改变，真正的坚持不是盲目固执，而是愿意为长期价值多撑一段时间。"
    ],
    "wordCount": 339,
    "glossary": [
      {
        "word": "哪怕",
        "translation": "mesmo que"
      },
      {
        "word": "即使",
        "translation": "mesmo que; ainda que"
      },
      {
        "word": "固然",
        "translation": "é verdade que (mas)"
      },
      {
        "word": "退一步讲",
        "translation": "falando de outro modo"
      },
      {
        "word": "原则",
        "translation": "princípio"
      },
      {
        "word": "信用",
        "translation": "crédito; confiança"
      },
      {
        "word": "立竿见影",
        "translation": "resultados imediatos"
      },
      {
        "word": "唱衰",
        "translation": "falar mal; desanimar"
      }
    ],
    "targetWords": [
      "哪怕",
      "即使",
      "固然",
      "原则",
      "信用",
      "立竿见影"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "创业初期团队遇到的最大困难是什么？",
        "options": [
          "设备太旧",
          "连续几个月没有盈利",
          "客户太多忙不过来",
          "办公室太小"
        ],
        "correctIndex": 1,
        "explanation": "第一段说连续几个月没有盈利，日子极其艰难。"
      },
      {
        "kind": "inference",
        "prompt": "创始人为什么拒绝裁掉一半员工？",
        "options": [
          "因为员工要求太高",
          "因为核心团队掌握产品每个细节",
          "因为裁员需要审批",
          "因为投资人反对"
        ],
        "correctIndex": 1,
        "explanation": "他说产品每个细节都在这些人手里，所以要保住核心团队。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“退一步讲”在这里起什么作用？",
        "options": [
          "表示向后退一步",
          "换一个角度补充说明",
          "表示已经放弃",
          "表示时间不够"
        ],
        "correctIndex": 1,
        "explanation": "退一步讲是换个角度补充说明放弃方向的后果。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要讲述了什么？",
        "options": [
          "创业团队在困难中坚持原则并最终赢得用户",
          "如何计算产品利润",
          "投资人如何劝说创始人",
          "用户如何介绍朋友"
        ],
        "correctIndex": 0,
        "explanation": "全文讲述创业团队在无盈利时期坚持并获得回报。"
      }
    ],
    "hintTip": "“哪怕……也……”“即使……也……”表达让步后的坚定立场，适合讲述困难中的选择。"
  },
  "zh-b2-10": {
    "title": "冲突化解与建设性沟通",
    "titlePt": "Resolução de Conflitos e Comunicação Construtiva",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "今天上午工作高峰时段，公司核心机房的一组服务器突发短暂宕机事故，突如其来的报错提示一时间让好几个关联业务部门都绷紧了神经。所幸后台技术运维团队反应十分迅速，在故障发生后的十五分钟内便顺利完成了备用线路切换与系统服务恢复，所幸并未造成任何用户的核心数据丢失。服务恢复正常后，项目负责人第一时间在全员群内通报了故障处置进度与接下来的排查安排，及时稳住了大家的情绪，避免了各种没有根据的猜测在内部继续传开。",
      "经研发与运维团队初步排查，此次故障的直接根源在于一项负责检测磁盘与负载的自动监控脚本未能及时触发报警，导致人工介入排查和线路切换的响应时间被明显拉长。为此，技术部定于明天上午十点召开专题复盘会，重点讨论并完善这套自动监控预警机制，同时把每个巡检环节的具体责任人明确落实到个人岗位，从制度层面彻底杜绝日后遇到突发状况时各部门互相推诿的现象。",
      "在随后召开的跨部门协调会上，产品部同事也坦言，最近频繁变更业务需求确实让设计和测试团队承受了不小的连续加班压力。负责人在听取反馈后没有急于辩解，而是先真诚共情了大家的辛苦付出，随后再对事不对人地提出了一套折中落地方案：眼下的当务之急是保证核心版本如期上线，设计组今天优先完成关键页面定稿，测试组明天一早第一时间跟进验证，各团队合力分担最紧迫的交付任务。",
      "第二天的正式复盘会上，技术负责人特意引导与会者换位思考：如果自己是半夜被电话叫醒处理故障的值班同事，最希望在手机上看到怎样的信息？经过充分讨论，大家决定日后的系统报警推送必须写明故障时间、影响范围以及已经采取的应急措施，产品部也承诺今后所有需求变更一律提前两天通知并附上客户的合规依据。实践证明，建设性的妥协并非谁输谁赢，而是把合规截止期限与团队精力都纳入考量，让一次危机化作协作升级的良好契机。"
    ],
    "wordCount": 352,
    "glossary": [
      {
        "word": "当务之急",
        "translation": "prioridade urgente"
      },
      {
        "word": "推诿",
        "translation": "empurrar responsabilidade"
      },
      {
        "word": "复盘",
        "translation": "revisão pós-evento"
      },
      {
        "word": "换位思考",
        "translation": "empatia; colocar-se no lugar"
      },
      {
        "word": "对事不对人",
        "translation": "foco no problema, não na pessoa"
      },
      {
        "word": "妥协",
        "translation": "compromisso"
      },
      {
        "word": "宕机",
        "translation": "queda de servidor"
      },
      {
        "word": "预警",
        "translation": "alerta antecipado"
      }
    ],
    "targetWords": [
      "当务之急",
      "推诿",
      "复盘",
      "对事不对人",
      "妥协",
      "宕机"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "服务器故障后技术团队多久恢复服务？",
        "options": [
          "一小时",
          "十五分钟内",
          "半天时间",
          "两个小时"
        ],
        "correctIndex": 1,
        "explanation": "技术团队在十五分钟内完成切换恢复。"
      },
      {
        "kind": "inference",
        "prompt": "复盘会最要完善的是什么？",
        "options": [
          "员工考勤制度",
          "自动监控预警机制",
          "服务器购买数量",
          "会议室安排"
        ],
        "correctIndex": 1,
        "explanation": "复盘重点是完善自动监控预警机制。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“对事不对人”在这里指什么？",
        "options": [
          "不处理任何事情",
          "只讨论事情本身，不指责个人",
          "只找负责人谈话",
          "把问题推给别人"
        ],
        "correctIndex": 1,
        "explanation": "负责人对事不对人地提方案，就是只讨论事情本身。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "服务器故障后如何沟通并改进监控",
          "技术团队如何购买新服务器",
          "产品部如何提出新需求",
          "设计组如何完成核心页面"
        ],
        "correctIndex": 0,
        "explanation": "全文讲述故障通报、复盘安排和建设性沟通方式。"
      }
    ],
    "hintTip": "化解冲突先共情再对事，明确负责人和时间，避免推诿；复盘要落到可执行的改进上。"
  },
  "zh-v4-b2-1": {
    "title": "团队冲突协调",
    "titlePt": "Coordenação de Conflitos em Equipe",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "这周的跨部门产品联调会一直开到晚上十点多仍未结束，会议室里的气氛显得有些剑拔弩张。讨论中，设计组认为产品组在开发期间临时变更需求实在太过频繁，导致设计师不得不反复改稿；产品组则反过来抱怨设计与开发团队的排期推进太慢，根本赶不上激烈的市场推广节奏。眼看原本聚焦于技术实现的讨论逐渐演变成彼此指责的情绪对抗，项目经理果断叫停了无休止的争论，决定先把双方的职责边界重新梳理清楚。",
      "经过一下午的细致梳理与对账，项目组很快制定并出台了全新的需求变更流程：自本周起，所有已经进入研发周期的需求变更，都必须提前四十八小时提交正式的书面说明文档，详细写清变更的业务原因、涉及的技术影响范围以及期望上线时间，并经由双方部门负责人共同签字确认后方可执行。此后任何口头沟通都不再作为正式排期依据，临时插进来的新点子一律先放入下周的需求评估池中等待审议。",
      "与此同时，项目经理还明确建议先冻结本周的版本开发范围，让各小组集中精力把已经确认的核心功能做稳做扎实，至于其余锦上添花的优化细节，则全部留待下周再行评估安排。这样一来，设计组无需再因为临时起意而反复返工改图，测试组也能严格按照既定的排期节奏稳步推进用例验证。虽然这种各退一步的折中办法在短期内有所取舍，却能有效避免整个团队长期陷入无意义的内耗之中。",
      "对于部分成员担心“流程变严后整体响应效率是否会下降”的疑虑，经理解释说，恰恰相反，过去团队大量宝贵时间正是白白浪费在口头反复确认和无效返工上，疏导团队负面情绪的关键，在于让讨论重新回归有据可依的书面材料。一周之后，新版本如期顺利上线，联调过程中的争执明显减少了。大家在复盘会上深刻体会到，有效协调分歧并最终达成共识，靠的绝不是谁的嗓门更大，而是把规则提前写清，让每个人按照同一套标准安心做事。"
    ],
    "wordCount": 344,
    "glossary": [
      {
        "word": "分歧",
        "translation": "divergência"
      },
      {
        "word": "折中",
        "translation": "meio-termo"
      },
      {
        "word": "内耗",
        "translation": "desgaste interno"
      },
      {
        "word": "疏导",
        "translation": "dissipar; conduzir"
      },
      {
        "word": "达成共识",
        "translation": "chegar a consenso"
      },
      {
        "word": "协调",
        "translation": "coordenar"
      },
      {
        "word": "边界",
        "translation": "limite; fronteira"
      },
      {
        "word": "冻结",
        "translation": "congelar"
      }
    ],
    "targetWords": [
      "分歧",
      "折中",
      "内耗",
      "疏导",
      "达成共识",
      "协调"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "所有需求变更今后需要提前多久提交说明？",
        "options": [
          "二十四小时",
          "四十八小时",
          "一周",
          "三天"
        ],
        "correctIndex": 1,
        "explanation": "项目组规定所有需求变更须提前四十八小时提交书面说明。"
      },
      {
        "kind": "inference",
        "prompt": "经理为什么建议冻结本周版本范围？",
        "options": [
          "为了减少临时变更，让已确认功能做稳",
          "为了推迟所有交付",
          "为了取消设计组的工作",
          "为了让产品组加班"
        ],
        "correctIndex": 0,
        "explanation": "冻结范围能避免反复改图，让团队先保证本周交付。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“内耗”在这里指什么？",
        "options": [
          "机器损坏",
          "团队内部无意义的消耗和争吵",
          "产品质量下降",
          "会议时间太长"
        ],
        "correctIndex": 1,
        "explanation": "持续争吵和返工消耗团队力量，就是内耗。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "项目组如何协调分歧并建立变更流程",
          "设计组如何完成全部页面",
          "测试组如何安排加班",
          "产品组如何提交宣传预算"
        ],
        "correctIndex": 0,
        "explanation": "全文讲述从冲突到重新梳理边界、建立流程并达成共识。"
      }
    ],
    "hintTip": "协调冲突要先冻结范围、明确边界，再用书面变更和共同确认代替口头争论，减少内耗。"
  },
  "zh-v4-b2-2": {
    "title": "信息甄别与媒体素养",
    "titlePt": "Discernimento de Informação e Letramento Midiático",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "今天清晨，一条“某市下个月起将全面取消地铁优惠卡”的消息在各大社交平台与微信群聊中迅速传开，贴文还煞有介事地配了一张看似颇为正式的红头文件截图，瞬间引发了不少早高峰市民的转发与焦虑议论。眼看网络传言越传越广，当地交通运输管理部门赶紧通过官网和政务号发布正式辟谣声明，明确指出该传闻纯属不实消息，目前正在执行的各类公共交通优惠政策将继续保持不变。",
      "经记者随后向市交通委工作人员核实，网络上疯传的那张红头文件截图实为别有用心者恶意拼接而成，不仅文件抬头缺少正式的发文编号，底部落款处也没有加盖任何官方公章，而最初在网上传播该图片的发布者，更只是一个几乎没有任何粉丝关注的匿名小号。市交通委为此专门发出呼吁，希望广大市民切勿轻信非官方渠道流传的各类截图，若对乘车优惠政策或卡内余额有疑问，应当直接通过官方手机应用进行核查。",
      "一项针对公众信息习惯的社会调查显示，超过七成的受访者都曾被带有强烈情绪色彩的夸张网络标题所误导。新闻传播学专家指出，在信息爆炸的当下，培养现代媒体素养的第一步，就是养成对单一信源保持合理怀疑的职业或日常习惯：当我们在屏幕上刷到惊人消息时，一定要先点开原文链接，仔细核对发布时间、具体出处以及完整的前后语境，切忌仅仅看到一句截取出来的狠话就急着随手转发。",
      "为了帮助读者真正掌握核查方法，媒体编辑部这次还专门绘制了一张案例分析图，把这起谣言最初如何从私人聊天群流出、再扩散到短视频平台并被部分营销号转载的完整路径清晰还原出来。通过交叉比对，记者找到了三个彼此独立的权威信源，全部直接证明地铁优惠卡并未取消。一旦这种断章取义的标题党套路被彻底拆穿，谣言便很难继续蔓延。读者小李还将核查过程记成笔记发到家庭群里；正如编辑文末所言，面对信息茧房里反复回响的片面声音，唯有主动寻找不同来源认真甄别，才能做出真正客观的判断。"
    ],
    "wordCount": 358,
    "glossary": [
      {
        "word": "甄别",
        "translation": "discernir; distinguir"
      },
      {
        "word": "信源",
        "translation": "fonte de informação"
      },
      {
        "word": "信息茧房",
        "translation": "bolha de informação"
      },
      {
        "word": "标题党",
        "translation": "título sensacionalista"
      },
      {
        "word": "客观",
        "translation": "objetivo"
      },
      {
        "word": "断章取义",
        "translation": "tirar do contexto"
      },
      {
        "word": "核实",
        "translation": "verificar"
      },
      {
        "word": "辟谣",
        "translation": "desmentir boato"
      }
    ],
    "targetWords": [
      "甄别",
      "信源",
      "信息茧房",
      "标题党",
      "客观",
      "断章取义"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "网传消息说下月起要取消什么？",
        "options": [
          "地铁优惠卡",
          "公交线路",
          "图书馆借阅",
          "垃圾分类"
        ],
        "correctIndex": 0,
        "explanation": "辟谣声明说网传全面取消地铁优惠卡系不实消息。"
      },
      {
        "kind": "inference",
        "prompt": "为什么调查显示很多人容易被误导？",
        "options": [
          "因为夸张标题情绪化，单一信源不易察觉",
          "因为交通部门没有回应",
          "因为截图做得太真",
          "因为大家不看新闻"
        ],
        "correctIndex": 0,
        "explanation": "专家说夸张标题误导受访者，要对单一信源保持怀疑。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“断章取义”在这里被用来形容什么？",
        "options": [
          "完整引用原文",
          "只取一部分话歪曲原意",
          "交叉核验信源",
          "发布辟谣声明"
        ],
        "correctIndex": 1,
        "explanation": "把一句话截出来误导读者，就是断章取义。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "如何核实网传消息并培养媒体素养",
          "地铁优惠卡如何办理",
          "交通部门如何发布文件",
          "短视频如何制作标题"
        ],
        "correctIndex": 0,
        "explanation": "全文以取消优惠卡的谣言为例介绍信息甄别方法。"
      }
    ],
    "hintTip": "核实消息要查出处、时间、编号和多个独立信源；不能只凭截图和夸张标题就转发。"
  },
  "zh-v4-b2-3": {
    "title": "绿色供应链",
    "titlePt": "Cadeia de Suprimentos Verde",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "本集团近日向合作伙伴正式发布公告称，自明年第一季度起，集团名下所有一级供应商都必须按期披露各自工厂的生产能耗与工业废水处理数据，相关季度报告还将由集团委托的独立第三方审核机构进行不定期随机抽查。一旦在核查中发现任何数据造假或隐瞒行为，涉事供应商将被立即暂停后续新订单的分配资格。集团采购部负责人明确表示，这绝不是一句流于表面的环保口号，而是已经正式写入长期框架协议的刚性硬要求。",
      "按照集团最新修订的供应商评审标准，那些优先采用再生铝等环保原料、或者坚持使用国际认证再生纸材的合作伙伴，将有资格优先获得周期更长的稳定框架订单。采购部负责人向大家解释说，过去制造业挑选供应商几乎只单纯比拼报价高低，如今还必须综合评估对方的单位碳排放水平与废弃物循环利用能力；谁能提供完整且可信的全流程数据记录，谁就更容易顺利进入集团的长期优质供应链体系。",
      "此前项目团队曾一度担心绿色环保包装采购成本过高，但当仓储与物流部门实际引入可循环周转箱后，虽然前期的设备采购投入略微高了一些，然而一年算下来，传统一次性纸箱的整体采购成本却意外下降了百分之二十五。仓储部经过实地测算发现，一只结实的环保周转箱平均可以重复使用十几次，即便途中出现局部破损也能及时维修后再投入使用，无论是算经济账还是对照环保合规标准，都明显优于一次性纸箱。",
      "当然，推动绿色转型过程中也不乏现实阻力，例如部分中小型供应商现金流相对紧张，采购并改造废水处理设备往往需要数月周期。为此，集团专门设立了合理的缓冲过渡期，并主动提供免费的技术改造指导，但通过高标准倒逼全行业升级的大方向绝不会改变。此外，采购部还计划明年春天组织供应商专项培训，邀请已完成改造的优秀企业分享经验；在愈发重视碳足迹溯源的国际招标市场中，及早布局绿色供应链的企业无疑将握有更足的竞争底气。"
    ],
    "wordCount": 354,
    "glossary": [
      {
        "word": "供应链",
        "translation": "cadeia de suprimentos"
      },
      {
        "word": "碳排放",
        "translation": "emissões de carbono"
      },
      {
        "word": "合规",
        "translation": "conformidade"
      },
      {
        "word": "循环利用",
        "translation": "reciclagem; reutilização"
      },
      {
        "word": "溯源",
        "translation": "rastreabilidade"
      },
      {
        "word": "倒逼",
        "translation": "forçar por pressão"
      },
      {
        "word": "披露",
        "translation": "divulgar"
      },
      {
        "word": "能耗",
        "translation": "consumo de energia"
      }
    ],
    "targetWords": [
      "供应链",
      "碳排放",
      "合规",
      "循环利用",
      "溯源",
      "倒逼"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "一级供应商今后要定期披露什么数据？",
        "options": [
          "员工工资",
          "生产能耗与废水处理数据",
          "广告预算",
          "客户名单"
        ],
        "correctIndex": 1,
        "explanation": "集团要求一级供应商定期披露能耗和废水处理数据。"
      },
      {
        "kind": "inference",
        "prompt": "为什么周转箱长期看更划算？",
        "options": [
          "因为它最便宜",
          "因为能用十几次，纸箱采购成本下降",
          "因为它不需要仓储",
          "因为客户都喜欢"
        ],
        "correctIndex": 1,
        "explanation": "周转箱能用十几次，一年内纸箱采购成本下降百分之二十五。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“倒逼”在这里指什么？",
        "options": [
          "停止转型",
          "用标准和后果迫使企业改进",
          "主动降低价格",
          "减少数据披露"
        ],
        "correctIndex": 1,
        "explanation": "用标准和订单后果迫使供应商改造，就是倒逼。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "绿色供应链标准如何改变供应商选择",
          "再生铝的生产方法",
          "废水处理设备的价格",
          "周转箱如何修理"
        ],
        "correctIndex": 0,
        "explanation": "全文介绍披露要求、循环包装和绿色标准对供应链的影响。"
      }
    ],
    "hintTip": "绿色供应链要看能耗、碳排放和可追溯记录；标准会倒逼供应商改造，也带来长期订单。"
  },
  "zh-v4-b2-4": {
    "title": "消费者权益保护",
    "titlePt": "Proteção dos Direitos do Consumidor",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "最近一段时间，不少普通消费者在网络社交平台上集中反映自己遭遇了软件“隐蔽自动续费”和商家“商品虚假宣传”的烦心事。市民小周上个月就在某知名视频网站开通了首月仅需一元的会员试用服务，原本她以为一个月试用期满后系统会自动停止扣费，结果到了次月却在没有收到任何短信或弹窗提醒的情况下，被平台直接从绑定账户里扣除了三十元月费。发现账单异常后，既委屈又气愤的她立刻联系了平台在线客服讨要说法。",
      "针对日常生活中频发的此类消费纠纷，专业消费者维权顾问专门总结出一套清晰实用的“三步法”：第一步是在发现问题的第一时间留存完整证据，包括电子付款凭证、商品质量瑕疵照片以及与客服交涉的完整聊天截图；第二步是先与平台官方客服保持冷静、理性协商，明确表达自己的退款或合理赔付诉求；第三步如果双方协商无果，再登录全国消协投诉平台提交书面材料，并把事先整理好的全部证据链一并上传附件。",
      "令人欣慰的是，平台客服在核实小周的订单流水后，主动引导她在手机应用商店的订阅管理页面里先关闭了自动续费开关，随后又为其办理了当月未使用会员权益的费用退还手续。小周按照步骤妥善保存了每一张扣款记录和沟通截图，结果第二天那三十元便原路退回到了她的支付账户。她不由得感慨道，以前总觉得消费者维权流程繁琐又耗费精力，没想到只要提前留好关键凭证，实际举证并没有想象中那么困难。",
      "专业法律顾问也借此案例提醒广大公众，平时注册账号或勾选用户服务协议时，务必高度警惕商家暗藏的霸王条款，例如用极小的灰色字号标注“默认同意长期自动续费”或者“特价商品售出概不退货”等单方面免责规定。一旦遇到此类情况切勿轻信对方口头推诿，应对照消费法规梳理出清晰的时间线并理性沟通。如今的小周每次开通试用前都会先手动取消续费并设好闹钟提醒，她还将这次留存凭证的技巧整理成一页纸发给朋友，大家渐渐发现，讲证据比吵架更能高效解决问题。"
    ],
    "wordCount": 362,
    "glossary": [
      {
        "word": "维权",
        "translation": "defender direitos"
      },
      {
        "word": "霸王条款",
        "translation": "cláusula abusiva"
      },
      {
        "word": "凭证",
        "translation": "comprovante"
      },
      {
        "word": "虚假宣传",
        "translation": "propaganda falsa"
      },
      {
        "word": "自动续费",
        "translation": "renovação automática"
      },
      {
        "word": "举证",
        "translation": "provar com evidências"
      },
      {
        "word": "投诉",
        "translation": "reclamar"
      },
      {
        "word": "协商",
        "translation": "negociar"
      }
    ],
    "targetWords": [
      "维权",
      "霸王条款",
      "凭证",
      "虚假宣传",
      "自动续费",
      "举证"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "小周被自动扣款的原因和金额是什么？",
        "options": [
          "首月试用后次月被扣三十元",
          "买了年费会员",
          "误点广告链接",
          "被朋友代扣款"
        ],
        "correctIndex": 0,
        "explanation": "她试用后次月无提醒被自动扣款三十元。"
      },
      {
        "kind": "inference",
        "prompt": "成功维权的关键一步是什么？",
        "options": [
          "马上发朋友圈抱怨",
          "先留存凭证证据再协商投诉",
          "直接关闭手机",
          "找商家吵架"
        ],
        "correctIndex": 1,
        "explanation": "文中建议留存付款凭证照片记录，再协商和投诉。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“霸王条款”在这里指什么？",
        "options": [
          "对双方都公平的条款",
          "单方面损害消费者权益的条款",
          "商家的促销活动",
          "平台的使用说明"
        ],
        "correctIndex": 1,
        "explanation": "默认续费、概不退货一类单方面条款就是霸王条款。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "消费者如何留证据并理性维权",
          "视频网站如何设置试用价",
          "自动续费如何扣款",
          "客服如何处理退款"
        ],
        "correctIndex": 0,
        "explanation": "全文以小周被扣款为例介绍维权三步法。"
      }
    ],
    "hintTip": "维权先留凭证和沟通记录，再协商后投诉；开通试用时关闭自动续费能减少纠纷。"
  },
  "zh-v4-b2-5": {
    "title": "远程办公效率",
    "titlePt": "Eficiência do Trabalho Remoto",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "公司在各部门全面推行居家与远程办公制度后，起初确实有不少管理者担心，同事们分散在不同地点办公会导致跨组沟通变慢、团队整体产出效率下降。对此，运营负责人却直言不讳地指出，工作效率的高低从来不取决于具体的办公地点，而在于日常协作的方法是否科学；如果大家在家里依然沿用冗长无止境的视频例会和连环消息不断催促回复，无论身处客厅还是公司工位，所有人都会很快感到身心疲惫。",
      "为了彻底改变这种低效状态，团队共同商议并制定了明确的异步沟通准则：凡是非紧急的日常事务，一律优先通过共享文档的评论区留存信息，在留言中写清背景缘由、参考资料与期望完成的截止时间，不再要求同事必须立刻在线秒回；只有真正需要多方当场拍板的复杂议题，才专门预约一次短小精悍的会议集中讨论。与此同时，团队将每天十点到十六点定为固定核心协同窗口，要求成员在此期间保持在线状态以高效处理重要对接。",
      "这套工作准则还特别规定，每天晚上八点以后，除非遇到线上服务器宕机等紧急系统故障，否则严禁任何人在工作群里发送任务消息。负责人严肃解释说，职场中的自律从来不只是员工个人的自我约束，更是整个团队应当共同维护的工作与生活边界。如果个别成员习惯在深夜频繁发送工作消息，表面上看起来显得十分敬业负责，实则会让其他同事长期处于隐性焦虑和职业倦怠之中，最终拉高核心人员流失率，反而严重拖累项目交付质量。",
      "内部开展的匿名追踪调查显示，在果断砍掉一半冗余例会并明确每周交付任务清单后，绝大多数员工的日常工作专注度反而有了十分显著的提升。大家把常规进度更新直接写进云端文档，同步视频会议只用来作关键决策。几个月实践下来，团队的工作节奏变得愈发稳健；负责人也鼓励大家下班后主动关闭消息提示，用运动和阅读替代反复刷新手机屏幕，因为只有真正保护好休息时间，才能支撑起更长久的团队信任与高效产出。"
    ],
    "wordCount": 355,
    "glossary": [
      {
        "word": "异步",
        "translation": "assíncrono"
      },
      {
        "word": "交付",
        "translation": "entrega"
      },
      {
        "word": "边界",
        "translation": "limite"
      },
      {
        "word": "自律",
        "translation": "autodisciplina"
      },
      {
        "word": "倦怠",
        "translation": "esgotamento"
      },
      {
        "word": "同步",
        "translation": "síncrono"
      },
      {
        "word": "协同",
        "translation": "colaboração"
      },
      {
        "word": "专注度",
        "translation": "concentração"
      }
    ],
    "targetWords": [
      "异步",
      "交付",
      "边界",
      "自律",
      "倦怠",
      "专注度"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "团队的核心协同窗口是几点到几点？",
        "options": [
          "八点到十点",
          "十点到十六点",
          "十八点到二十点",
          "全天随时"
        ],
        "correctIndex": 1,
        "explanation": "准则规定每天十点到十六点为核心协同窗口。"
      },
      {
        "kind": "inference",
        "prompt": "为什么晚上八点后尽量不发工作消息？",
        "options": [
          "因为网络不稳定",
          "为了维护工作生活边界，减少倦怠",
          "因为领导已经休息",
          "因为消息会丢失"
        ],
        "correctIndex": 1,
        "explanation": "负责人说深夜发消息会让别人焦虑倦怠，需要维护边界。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“异步”在这里指什么？",
        "options": [
          "所有人同时开会",
          "不用同时在线也能沟通的方式",
          "只用电话联系",
          "每天工作八小时"
        ],
        "correctIndex": 1,
        "explanation": "用文档评论非紧急沟通就是异步，不必同时在线。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "远程办公通过异步沟通提高效率",
          "如何安装远程办公软件",
          "员工如何申请在家办公",
          "会议室如何安排座位"
        ],
        "correctIndex": 0,
        "explanation": "全文介绍异步准则、协同窗口和边界对效率的影响。"
      }
    ],
    "hintTip": "远程办公靠异步文档和核心协同窗口减少会议；晚上守住边界能降低倦怠并提高专注度。"
  },
  "zh-v4-b2-6": {
    "title": "城市住房政策",
    "titlePt": "Política de Habitação Urbana",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "今年本市计划完成两百个老旧小区的综合改造，重点涵盖外墙保温、雨污分流管网更新、增设新能源充电车位以及无障碍适老化通道建设。这些工程看似分散在楼栋与路面之间，却直接关系到居民每天的居住舒适度。过去老小区最让人头疼的，便是夏天屋顶漏雨、冬天水管冻裂，连楼道感应灯也时常失灵。经过系统改造后，加厚的外墙保温层能让室内温度保持稳定，雨水和污水管网彻底分开后周边河道的水质也会明显改善；施工队还会提前在公告栏公示作业时间，尽量避开老人午休和夜间休息时段进行高噪音施工。",
      "与此同时，近年来许多特大城市大力推进租购并举的住房政策，在产业园区周边集中配建了一批人才公寓。这类公寓不仅租金比同地段市场价低三成左右，还允许符合条件的租户按政策办理落户和子女就近入学，让刚入职的年轻员工不必每天耗费两小时往返通勤。当居住地与工作场所之间的距离大幅缩短，职住平衡才算真正落地，产业园区的招商引资与人才留存也随之变得更加顺畅。",
      "不过，城市规划专家也提醒道，保障房的供给绝对不能只算套数和面积，更要紧盯学校、医院、商业配套和地铁站点等公共服务设施是否能够同步建成。如果房子建在交通闭塞、买菜就医都不方便的远郊地带，即便租金定得再低，最终也很容易出现大量空置。因此，现代城市治理必须打破部门壁垒，把土地出让、财政预算、产业就业与日常通勤放在同一张蓝图里统筹考量。",
      "目前，今年的改造小区清单已经逐一公布到各个社区，居民代表可以受邀参加社区听证会，当面提出哪些老旧楼栋应当优先施工、哪些公共活动室必须完整保留。不少代表还建议在改造方案中预留出老年人棋牌休闲区和儿童安全玩耍空间，不能只修完外墙和地下管道就算草草交差。对此，市政府明确回应称，将把后续日常维护资金纳入年度财政预算，避免改造完毕后就撒手不管，并坚持每年定期检查一次新能源充电车位与无障碍通道的使用状况，及时修复损坏设施，让老旧小区和人才公寓都能让人住得安心又舒心。"
    ],
    "wordCount": 370,
    "glossary": [
      {
        "word": "职住平衡",
        "translation": "equilíbrio moradia-trabalho"
      },
      {
        "word": "供给",
        "translation": "oferta"
      },
      {
        "word": "配套",
        "translation": "infraestrutura complementar"
      },
      {
        "word": "保障房",
        "translation": "habitação acessível"
      },
      {
        "word": "老旧小区",
        "translation": "bairros antigos"
      },
      {
        "word": "通勤",
        "translation": "deslocamento casa-trabalho"
      },
      {
        "word": "改造",
        "translation": "renovação"
      },
      {
        "word": "听证",
        "translation": "audiência pública"
      }
    ],
    "targetWords": [
      "职住平衡",
      "供给",
      "配套",
      "保障房",
      "老旧小区",
      "通勤"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "今年本市计划改造多少个老旧小区？",
        "options": [
          "五十个",
          "一百个",
          "两百个",
          "三百个"
        ],
        "correctIndex": 2,
        "explanation": "第一段说计划完成两百个老旧小区的综合改造。"
      },
      {
        "kind": "inference",
        "prompt": "人才公寓为什么受欢迎？",
        "options": [
          "租金低，还能落户和就近入学",
          "离市中心最远",
          "不需要交房租",
          "只给老人居住"
        ],
        "correctIndex": 0,
        "explanation": "人才公寓租金低于市场价三成，还可落户和就近入学。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“配套”在这里指什么？",
        "options": [
          "房屋的装修颜色",
          "学校医院交通等附属设施",
          "物业的收费项目",
          "小区的绿化树木"
        ],
        "correctIndex": 1,
        "explanation": "保障房还要看学校医院和地铁是否同步建成，就是配套。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "老旧小区改造和保障房建设的城市治理",
          "外墙保温的施工方法",
          "人才公寓的申请条件",
          "新能源车位的数量"
        ],
        "correctIndex": 0,
        "explanation": "全文介绍老旧小区改造、人才公寓和配套规划。"
      }
    ],
    "hintTip": "住房政策要把改造、供给和交通学校等配套一起规划；只建房不建配套会造成空置和通勤负担。"
  },
  "zh-v4-b2-7": {
    "title": "个人理财规划",
    "titlePt": "Planejamento Financeiro Pessoal",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "年底拿到年终奖后，小王并没有像往年那样立刻去商场消费，而是先把这笔钱仔细分成三份：三成存进灵活取用的货币基金充当备用金，五成用来长期定投宽基指数基金，剩下的两成则专门留作进修专业课程的学费。身边朋友觉得他太保守，他却认真地解释说，个人理财的第一步从来不是盲目追逐最高回报，而是先牢牢守住资金的流动性，确保家里遇到突发情况时随时能取出救命钱。",
      "签约前，理财顾问特意提醒他，任何投资都伴随着风险，入市必须保持谨慎，历史过往业绩绝不代表未来表现，凡是口头承诺“保本高收益”的理财产品都要打起十二分精神核查。听完建议，小王回家把每月的房租、餐饮、交通和水电等固定支出逐一列在表格里，先攒够了三到六个月的生活费作为安全垫，再根据结余决定每月投入多少。这样一来，即便遇到市场剧烈震荡，他也不用为了应付日常开销而忍痛割肉卖基金。",
      "在实际操作中，小王始终坚持资产配置的核心在于分散风险，绝不把所有积蓄押注在单一行业或某只热门股票上。他明白年轻时抗风险能力较强，可以适度承受一定波动，但随着年龄增长和家庭责任加重，投资组合就应当逐步向稳健倾斜。因此，他每个季度都会定期复盘账户，既关注长期收益率，也紧盯最大回撤是否还在自己心理承受范围内。此外，他还养成了每日记账、克制冲动消费的习惯，每次想买非必需的贵重物品都强迫自己先冷静等待三天，半年后不仅无效开支大幅下降，应急基金也稳稳建了起来。",
      "面对长期存在的生活成本上升压力，小王清楚通货膨胀虽然会悄悄稀释手中现金的价值，但有计划的长期定投往往比每天盯着大盘猜测涨跌更稳妥。年底总结时，他甚至给自己定下一条铁律：每年只微调一次大的资产配置比例，平时只做净值记录，绝不因为短期市场新闻而情绪化地追涨杀跌。这样做不仅省下了可观的申购赎回手续费，也让整个人的工作心态平静了许多。有朋友好奇问他究竟赚了多少，他笑着回答说，把职业进修和身体健康也算进广义投资里，夜里能够安稳睡好觉，才是真正的稳健理财。"
    ],
    "wordCount": 373,
    "glossary": [
      {
        "word": "流动性",
        "translation": "liquidez"
      },
      {
        "word": "分散风险",
        "translation": "diversificar riscos"
      },
      {
        "word": "通货膨胀",
        "translation": "inflação"
      },
      {
        "word": "资产配置",
        "translation": "alocação de ativos"
      },
      {
        "word": "收益率",
        "translation": "rentabilidade"
      },
      {
        "word": "稳健",
        "translation": "estável; prudente"
      },
      {
        "word": "备用金",
        "translation": "fundo de reserva"
      },
      {
        "word": "定投",
        "translation": "investimento periódico"
      }
    ],
    "targetWords": [
      "流动性",
      "分散风险",
      "通货膨胀",
      "资产配置",
      "收益率",
      "稳健"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "小王把年终奖的五成用来做什么？",
        "options": [
          "买专业课程",
          "存货币基金",
          "定投宽基指数",
          "还清房租"
        ],
        "correctIndex": 2,
        "explanation": "他把五成定投宽基指数，三成存货币基金做备用金。"
      },
      {
        "kind": "inference",
        "prompt": "小王为什么先留三到六个月生活费？",
        "options": [
          "为了每天查看涨跌",
          "为了市场波动时不用急着卖基金",
          "为了提高收益率",
          "为了向朋友炫耀"
        ],
        "correctIndex": 1,
        "explanation": "先留足够生活费，市场波动时就不用急着卖基金。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“流动性”在这里指什么？",
        "options": [
          "资金能很快取出来使用",
          "股票每天涨跌",
          "产品包装流动",
          "消费速度很快"
        ],
        "correctIndex": 0,
        "explanation": "备用金要随时能用，就是资金有流动性。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "小王如何通过资产配置和备用金进行个人理财",
          "货币基金如何运作",
          "宽基指数的成分股",
          "年终奖如何发给员工"
        ],
        "correctIndex": 0,
        "explanation": "全文讲述小王分配年终奖、建应急基金并长期定投。"
      }
    ],
    "hintTip": "个人理财先建备用金保证流动性，再做资产配置分散风险；不要轻信保本高收益承诺。"
  },
  "zh-v4-b2-8": {
    "title": "新能源转型",
    "titlePt": "Transição para Energia Renovável",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "今年上半年，全国可再生能源新增装机容量占到总新增装机的八成以上，各地风电基地与光伏项目的建设速度明显加快。不过多位电力专家同时指出，绿色能源规模迅速扩大之后，下一步真正的核心难题在于提升电网对波动性绿电的消纳能力，因为风力和光照受天气变化影响极大，若跨区域输电与灵活调度跟不上，哪怕晴天和大风天发出了海量清洁电力，最终也可能因无法及时并网而被白白浪费。",
      "在这一背景下，大容量储能设施顺理成章地成为能源系统的关键调节环节。白天阳光充足、光伏发电过剩时，储能电站先把多余电能稳稳储存起来，等到傍晚与夜间用电高峰再释放回电网；风电在夜间出力较大时，储能装置同样发挥着削峰填谷的作用。目前大型抽水蓄能电站与新型电化学电池项目都在各地加快落地，政府还同步推行分时电价改革，引导用电大户更愿意在绿电充裕、电价低廉的时段安排主要生产。",
      "回想十年前，大家买电动车时最担心半路没电的里程焦虑，如今全国高速公路服务区几乎都配备了大功率超充桩，车主喝杯咖啡休息十五分钟就能增加三百公里续航，用车体验已经发生质变，动力电池的制造成本也伴随规模扩大而逐步下降。不过转型并非没有瓶颈，上游关键矿产资源供应高度集中、退役动力电池回收体系尚不健全，都可能制约长远发展。专家建议，在追求装机速度的同时必须建好回收和检测体系，让能源替代不只是简单更换设备，而是带动全产业链的迭代升级。",
      "从长远看，新能源转型不仅是发电方式的变化，更是城市交通、工厂生产与家庭生活的同步重塑。未来，居民楼顶的光伏屋顶、工厂的储能电池与城市里的电动巴士正慢慢连成一个更具弹性的智慧系统。电网公司日前也表示，会提前公布每个季节的新能源出力预测，帮助工厂科学安排生产时间；家庭用户则可在深夜电价较低时给电动车充电或启动洗衣机，这种需求响应既能节省家庭费用，也能有效减少夏季高峰拉闸限电的风险。"
    ],
    "wordCount": 357,
    "glossary": [
      {
        "word": "储能",
        "translation": "armazenamento de energia"
      },
      {
        "word": "续航",
        "translation": "autonomia"
      },
      {
        "word": "迭代",
        "translation": "iteração; atualização"
      },
      {
        "word": "光伏",
        "translation": "energia fotovoltaica"
      },
      {
        "word": "超充桩",
        "translation": "estação de recarga rápida"
      },
      {
        "word": "替代",
        "translation": "substituir"
      },
      {
        "word": "消纳",
        "translation": "absorção (de energia)"
      },
      {
        "word": "电网",
        "translation": "rede elétrica"
      }
    ],
    "targetWords": [
      "储能",
      "续航",
      "光伏",
      "超充桩",
      "替代",
      "迭代"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "上半年可再生能源新增装机占总新增的多少？",
        "options": [
          "五成以上",
          "八成以上",
          "三成左右",
          "不足两成"
        ],
        "correctIndex": 1,
        "explanation": "第一段说可再生能源新增装机占总新增装机的八成以上。"
      },
      {
        "kind": "inference",
        "prompt": "下一步发展的核心问题是什么？",
        "options": [
          "提高电网对波动绿电的消纳能力",
          "建设更多高速公路",
          "降低电动车价格",
          "增加光伏出口"
        ],
        "correctIndex": 0,
        "explanation": "专家表示核心在于提升电网对波动性绿电的消纳能力。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“续航”在这里指什么？",
        "options": [
          "充电排队的时间",
          "车辆一次充电能跑的距离",
          "电池的生产周期",
          "高速公路的长度"
        ],
        "correctIndex": 1,
        "explanation": "充电十五分钟增加三百公里续航，就是能跑的距离。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "新能源转型中发电储能和电动车的变化",
          "光伏电池的制造过程",
          "高速公路服务区的建设",
          "退役电池的回收方法"
        ],
        "correctIndex": 0,
        "explanation": "全文介绍可再生能源、储能、充电和产业链挑战。"
      }
    ],
    "hintTip": "新能源转型不只看装机量，还要看电网消纳和储能；充电设施改善了电动车的续航焦虑。"
  },
  "zh-v4-b2-9": {
    "title": "南北文化差异",
    "titlePt": "Diferenças Culturais Norte e Sul",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "谈起中国传统饮食，民间素有“南米北面、南甜北咸”之说：北方人习惯以面食为主且口味偏咸鲜，南方人则更钟爱稻米饭与清甜醇厚的风味。不过，随着高速铁路网络四通八达以及跨省人口流动不断加速，地域饮食版图早已不再一成不变。如今热辣滚烫的成都火锅开遍了东北城市的大街小巷，汤鲜面韧的西北面馆也在江南水乡深受当地食客喜爱，南北风味在寻常百姓的日常餐桌上悄然走近。",
      "在亲身体验之前，我总以为南北差异不过是网上的搞笑段子，直到去广州出差逛了一趟社区菜市场，才真正被其中的生活细节打动。那里的摊主不仅不嫌生意小，真的愿意只卖给你两根小葱，买一条鱼时还会顺手帮你刮净鱼鳞、清理内脏。相比之下，北方菜市场常见整捆出售的大葱和爽朗热情的吆喝声；南方的市井生活讲究细致周到，北方的待客之道讲究大气豪爽，两种风格都令人感到分外亲切。",
      "除了饮食和市集，南北方截然不同的自然气候也深刻影响着居家习惯。北方冬天普遍实行集中供暖，室内温暖干燥；南方冬天则偏湿冷阴沉，许多家庭还要靠小太阳或空调取暖。一条地理上的秦岭淮河分界线看似简单，却划分出了不同的饮食口味、农作物种植方式乃至人们爽快或细腻的地方性格。如今南北互相借鉴的趋势越来越明显，北方年轻人冬天也爱喝热奶茶和吃轻食，南方食客同样喜欢在冬夜吃烧烤配热汤，线上下单与社区团购更让各地共享同一套应用，使这条分界线不再是隔阂，而是彼此欣赏的风景。",
      "朋友常开玩笑说，到一个新城市先逛菜市场、吃顿本地早餐，就能立刻摸清当地的节奏：南方早点摆盘精致从容，北方早市热气腾腾、氛围豪爽。其实，入乡随俗的关键从来不是争论谁对谁错，而是理解不同生活习惯背后蕴含的自然条件与历史渊源。经历深度交融后的城市文化反而更有味道，难怪如今年轻人外出旅行时总爱先钻进菜市场尝小吃、漫步老街，用最贴近烟火气的方式结交本地朋友。"
    ],
    "wordCount": 349,
    "glossary": [
      {
        "word": "入乡随俗",
        "translation": "adaptar-se aos costumes locais"
      },
      {
        "word": "供暖",
        "translation": "aquecimento central"
      },
      {
        "word": "交融",
        "translation": "integração; fusão"
      },
      {
        "word": "分界线",
        "translation": "linha divisória"
      },
      {
        "word": "口味",
        "translation": "gosto; paladar"
      },
      {
        "word": "豪爽",
        "translation": "generoso; franco"
      },
      {
        "word": "气候",
        "translation": "clima"
      },
      {
        "word": "习惯",
        "translation": "hábito; costume"
      }
    ],
    "targetWords": [
      "入乡随俗",
      "供暖",
      "交融",
      "分界线",
      "口味",
      "豪爽"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "传统说法中南方和北方饮食有什么区别？",
        "options": [
          "南米北面，南甜北咸",
          "南面北米，南咸北甜",
          "南方只吃面食",
          "北方只吃甜食"
        ],
        "correctIndex": 0,
        "explanation": "第一段说传统饮食素有南米北面、南甜北咸之说。"
      },
      {
        "kind": "inference",
        "prompt": "现在南北饮食为什么越来越相似？",
        "options": [
          "因为高铁通达和人口流动带来交融",
          "因为北方不再吃面食",
          "因为南方取消了菜市场",
          "因为气候变得一样"
        ],
        "correctIndex": 1,
        "explanation": "随着高铁和人口流动，火锅面馆南北都受欢迎。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“交融”在这里指什么？",
        "options": [
          "激烈争吵",
          "不同风味互相进入并融合",
          "只保留一种口味",
          "完全分开"
        ],
        "correctIndex": 1,
        "explanation": "南北风味深度交融，就是互相进入并融合。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "南北饮食气候和生活习惯的差异与交融",
          "秦岭淮河的地理位置",
          "广州菜市场的价格",
          "高铁的运行速度"
        ],
        "correctIndex": 0,
        "explanation": "全文介绍南北差异的来源和如今的融合趋势。"
      }
    ],
    "hintTip": "南北差异源于气候和供暖等条件，但高铁和流动让风味交融；入乡随俗是欣赏差异。"
  },
  "zh-v4-b2-10": {
    "title": "跨文化领导力",
    "titlePt": "Liderança Intercultural",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "在跨国企业里，管理跨文化团队最难的往往不是语言词汇本身，而是不同地域成员之间迥异的沟通习惯。有的同事从小习惯在会议上畅所欲言、当场争辩，有的同事则倾向于先认真倾听，等会后深思熟虑再提出书面建议。如果团队负责人只按某一种单一节奏开会，性格内敛或习惯含蓄表达的成员就会觉得插不上话，久而久之便会渐渐不再说话。",
      "一位长期在巴西与中国团队之间担任桥梁的负责人敏锐地发现，巴西同事喜欢在视频会议上直接亮明立场，中国同事则更愿意会后补充详尽方案。为了打破僵局，他专门设计了“会前书面预读加会后匿名补充”的双轨机制，让不同沟通风格的人都有平等机会被认真听见。同时，他还为团队定下三条原则：表扬成绩时公开肯定、探讨负面反馈时则一律私下复盘，以切实保护成员尊严；关键决策采用书面双语确认，彻底避免语义偏差；定期轮换会议主持人以增强归属感，从而显著提升了全员的心理安全感。",
      "在他看来，共情在这里绝不是无原则地讨好每个人，而是跳出自身经验去理解对方行为背后的文化逻辑。在高语境沟通里，对方轻描淡写的一句“没关系”或“我再想想”，可能恰恰隐含着保留意见；而在低语境沟通中，同事直截了当地说“这个方案不可能”，也只是就事论事而非冒犯。负责人必须学会翻译语气而不只是翻译单词，并在包容性的决策机制中写清异议应当如何提出、怎样记录。",
      "半年之后，团队的会议质量明显跃升。过去沉默的成员开始提前撰写预读意见，习惯直接表达的同事也学会耐心等待伙伴补充。大家对共识的理解不再是谁声音大谁就赢，而是确保每个重要维度都被充分考量。这位负责人最后把实践经验浓缩成一页简洁的团队指南发给每位新成员，用“会前预读、轮流发言、会后留白、双语确认”四项具体做法，让不同背景的伙伴都能安心贡献想法，逐步建立互信的合作氛围。"
    ],
    "wordCount": 336,
    "glossary": [
      {
        "word": "共情",
        "translation": "empatia"
      },
      {
        "word": "共识",
        "translation": "consenso"
      },
      {
        "word": "归属感",
        "translation": "sentimento de pertencimento"
      },
      {
        "word": "包容性",
        "translation": "inclusividade"
      },
      {
        "word": "高语境",
        "translation": "contexto alto"
      },
      {
        "word": "心理安全感",
        "translation": "segurança psicológica"
      },
      {
        "word": "复盘",
        "translation": "revisão"
      },
      {
        "word": "预读",
        "translation": "leitura prévia"
      }
    ],
    "targetWords": [
      "共情",
      "共识",
      "归属感",
      "包容性",
      "心理安全感",
      "高语境"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "负责人设计了什么沟通机制？",
        "options": [
          "会前预读加会后匿名补充",
          "每天写日报",
          "取消所有会议",
          "轮流做饭"
        ],
        "correctIndex": 0,
        "explanation": "他设计会前书面预读加会后匿名补充的机制。"
      },
      {
        "kind": "inference",
        "prompt": "为什么要私下复盘负面反馈？",
        "options": [
          "为了保密问题",
          "为了保护成员尊严",
          "为了节省时间",
          "为了让成员难堪"
        ],
        "correctIndex": 1,
        "explanation": "原则是公开赞扬、私下复盘以保护成员尊严。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“心理安全感”在这里指什么？",
        "options": [
          "办公室很安全",
          "敢于安心表达想法的状态",
          "门锁很牢固",
          "身体没有危险"
        ],
        "correctIndex": 1,
        "explanation": "不同风格的人都有机会被听见，就是心理安全感。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "跨文化团队如何通过机制建立信任和共识",
          "巴西同事的语言特点",
          "双语确认的方法",
          "会议主持如何轮换"
        ],
        "correctIndex": 0,
        "explanation": "全文介绍跨文化领导的原则、机制和心理安全感。"
      }
    ],
    "hintTip": "跨文化沟通要兼顾直接表达和会后补充，用书面双语确认关键决定，保护成员尊严。"
  },
  "zh-v9-b2-1": {
    "title": "薪酬谈判、福利待遇与绩效目标",
    "titlePt": "Negociação Salarial, Benefícios e Metas de Desempenho",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "本周一上午，公司人力资源部向全员发出正式通知，宣布本年度的绩效面谈评估将于下周全面启动，今年各部门的调薪幅度将综合个人目标达成率与部门整体贡献来核定。按照新出台的流程要求，每位员工在走进面谈室前都必须先提交一页工作总结，将过去四个季度的实际成果以及下一年度的重点推进计划条理清晰地写出来。",
      "客户服务部的周经理接到通知后，提前调取并核对了一整年的运营数据。在过去四个季度里，他带领团队优化了售后响应流程，成功将重点客户的留存率提升了十五个百分点，同时把客户正式投诉数量压低了四成以上。尤为难得的是，每次面临大客户合同续约前，周经理都会亲自与对方确认服务细节，尽量把潜在的解约风险化解在早期阶段。",
      "面谈那天，周经理诚恳地提出希望申请百分之十二的调薪幅度，并递上自己整理的同行业市场薪酬调查报告以及部门实际业绩作为支撑依据。他坦言，如果公司的激励只看入职资历而不看实际结果，团队就会渐渐失去进取动力；合理的薪酬体系应当既能公平体现员工贡献，也要为表现优秀的人才留出成长空间。人力资源同事认真听完后并没有立刻答应，而是把公司的薪酬带宽与各项福利补贴政策一一解释清楚，说明最终调薪还需结合部门预算和全年绩效综合核定，如果下个季度团队继续保持当前留存率，公司会在年中重新评估。",
      "会后，周经理第一时间把谈话要点整理成书面纪要发给上级领导确认。他认为谈薪水不是碰运气，而是把自身创造的价值讲清楚、把下一步目标定明确，这样双方才能在信息透明的基础上继续合作。一周后，人力资源部发来书面回复，告知已将他的诉求提交部门领导，并会在下个月的预算会上一起讨论。周经理看完后没有丝毫失望，反而提前列好了下季度的客户深耕目标，打算继续用扎实过硬的业绩证明自己。"
    ],
    "wordCount": 335,
    "glossary": [
      {
        "word": "薪酬",
        "translation": "remuneração"
      },
      {
        "word": "调薪",
        "translation": "reajuste salarial"
      },
      {
        "word": "绩效",
        "translation": "desempenho"
      },
      {
        "word": "福利",
        "translation": "benefícios"
      },
      {
        "word": "补贴",
        "translation": "subsídio"
      },
      {
        "word": "留存率",
        "translation": "taxa de retenção"
      },
      {
        "word": "资历",
        "translation": "tempo de carreira"
      },
      {
        "word": "核定",
        "translation": "aprovar; determinar"
      }
    ],
    "targetWords": [
      "薪酬",
      "调薪",
      "绩效",
      "福利",
      "留存率",
      "资历"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "周经理希望申请多少比例的调薪？",
        "options": [
          "百分之五",
          "百分之十二",
          "百分之二十",
          "百分之三十"
        ],
        "correctIndex": 1,
        "explanation": "他提出希望申请百分之十二的调薪，并给出成果理由。"
      },
      {
        "kind": "inference",
        "prompt": "人力资源同事为什么没有立刻答应？",
        "options": [
          "因为她不认识周经理",
          "因为还要看预算和全年绩效",
          "因为调薪已经结束",
          "因为周经理没有数据"
        ],
        "correctIndex": 1,
        "explanation": "她解释还要看部门预算和全年绩效，年中再评估。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“留存率”在这里指什么？",
        "options": [
          "新员工数量",
          "客户继续使用的比例",
          "广告点击比例",
          "产品合格比例"
        ],
        "correctIndex": 1,
        "explanation": "客户留存率提升十五个百分点，就是继续使用的比例提高。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "周经理如何用成果协商调薪",
          "人力资源部如何写通知",
          "客户部如何降低投诉",
          "公司如何制定预算"
        ],
        "correctIndex": 0,
        "explanation": "全文讲述周经理用留存率等成果进行薪酬面谈。"
      }
    ],
    "hintTip": "谈薪酬要用达成率、留存率等可核查成果，并问清带宽、补贴和复评时间，透明比抱怨更有效。"
  },
  "zh-v9-b2-2": {
    "title": "数字隐私、网络安全与人工智能伦理",
    "titlePt": "Privacidade Digital, Segurança Cibernética e Ética da IA",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "随着智能办公工具在职场中的普及，公司近期联合法务与技术部门更新了新版《数据安全准则》，其中第一条便明确写明：严禁任何员工将未加密的客户资料、合同文本或财务报表上传到外部公共模型。员工如果确因工作需要，希望借助人工智能工具协助整理文件，必须先完成严格匿名化处理，彻底去掉能够识别个人身份的信息，并在内部系统里完整记录每一次访问日志。",
      "信息安全负责人解释说，出台如此严格的规定，核心目的就是从源头防止数据泄露。过去曾有同业企业为了图省事，将包含数千人的完整客户名单直接发给在线工具，结果这些数据被第三方平台服务器长期保存，事后极难追回，还引发了严重的合规纠纷。如今，公司要求每个业务部门都必须先提交权限申请，在通过内部安全审计之后，才能使用指定的受控内部系统。",
      "多位专家在行业研讨中强调，算法透明度和数据最小化原则是保障数字时代公民隐私的两大支柱。也就是说，系统在采集信息时只能收集实现功能所绝对必需的部分，而在依靠程序作出自动化决定时，也必须有能力向用户解释判断依据。因此，公司产品团队在设计新功能时也开始重点排查模型偏见问题，避免训练数据仅来自单一地区而对其他群体作出不公平判断；所有新模块上线前都须经过多轮交叉测试，并与常规网络安全检查及合规审查同步完成。",
      "在每季度的员工培训中，安全部反复提醒大家切勿在公共模型里输入登录密码、身份证号或商业秘密，遇到拿不准的情况宁可多问安全负责人一句，也不要因为一时的操作方便埋下长期风险。在他们看来，科技伦理不是贴在走廊墙上的空洞口号，而是每天操作电脑时的具体习惯。为此，安全部每月结合真实案例开展一次小演练，新员工也必须通过考核才能获批接触客户数据的权限。"
    ],
    "wordCount": 325,
    "glossary": [
      {
        "word": "隐私",
        "translation": "privacidade"
      },
      {
        "word": "数据泄露",
        "translation": "vazamento de dados"
      },
      {
        "word": "加密",
        "translation": "criptografia"
      },
      {
        "word": "算法",
        "translation": "algoritmo"
      },
      {
        "word": "伦理",
        "translation": "ética"
      },
      {
        "word": "匿名化",
        "translation": "anonimização"
      },
      {
        "word": "网络安全",
        "translation": "segurança cibernética"
      },
      {
        "word": "偏见",
        "translation": "viés"
      }
    ],
    "targetWords": [
      "隐私",
      "数据泄露",
      "加密",
      "算法",
      "伦理",
      "匿名化"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "公司新准则第一条禁止什么做法？",
        "options": [
          "把未加密客户资料上传外部公共模型",
          "使用内部系统处理文件",
          "记录访问日志",
          "申请系统权限"
        ],
        "correctIndex": 0,
        "explanation": "第一条明确禁止将未加密客户资料上传至外部公共模型。"
      },
      {
        "kind": "inference",
        "prompt": "为什么收集数据要坚持最小化原则？",
        "options": [
          "为了让系统更快",
          "为了只收必需信息，保护隐私并便于解释",
          "为了减少员工数量",
          "为了提高广告收入"
        ],
        "correctIndex": 1,
        "explanation": "专家说只收必需部分并能解释依据，是保护隐私的支柱。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“匿名化”在这里指什么？",
        "options": [
          "删除全部文件",
          "去掉能识别个人身份的信息再处理",
          "把资料发给同事",
          "加密电脑屏幕"
        ],
        "correctIndex": 1,
        "explanation": "处理前去掉个人身份信息，就是匿名化。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "公司如何通过准则保护数据和人工智能伦理",
          "公共模型如何训练算法",
          "企业如何收集客户资料",
          "安全负责人如何写日志"
        ],
        "correctIndex": 0,
        "explanation": "全文介绍数据准则、最小化、偏见测试和员工习惯。"
      }
    ],
    "hintTip": "保护数据要先匿名化和加密、记录日志；算法治理要兼顾透明度、最小收集和偏见测试。"
  },
  "zh-v9-b2-3": {
    "title": "可持续发展、能源转型与城市治理",
    "titlePt": "Desenvolvimento Sustentável, Transição Energética e Governança Urbana",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "最新发布的年度《能源白皮书》显示，去年全国风电与光伏装机容量双双再创新高，传统工业部门通过余热利用和节能技术改造，也显著降低了单位产值的碳排放强度。这一系列扎实的统计变化清楚地表明，可持续发展早已不再只是停留在宣传册上的抽象词汇，而是已经真正落到了工厂车间升级与现代城市建设的每一天之中。",
      "把目光转向市民感受最直接的城市公共空间改造，规划者近年来通过在老城区增设口袋公园、补植乔木以及贯通连续的自行车专用道，有效降低了市中心的热岛效应。以前一到盛夏，暴晒后的柏油路面总是热浪滚滚、令人望而却步；如今成片的树荫与亲水空间让居民更愿意在傍晚出门散步纳凉，选择骑行或步行绿色出行的人也随之明显增多。",
      "不过，城市基础设施的绿色升级同时也带来了不少精细化协调难题。例如新能源汽车保有量激增需要增设更多充电车位，老旧住宅加装电梯必须耐心协调不同楼层住户的采光与分摊意见，地下雨水管网更新更要与地铁新线施工进度精准配合。专家指出，城市治理如果只重建设却轻视后期运维管理，再昂贵的设施也会慢慢损耗。因此，研究团队将碳中和目标拆解为三步：先全面提高能源利用效率，再持续扩大可再生能源占比，最后集中攻克难以减排的重工业领域，每一步都必须匹配明确的数字指标与时间表。",
      "在近期召开的社区议事会上，居民普遍表示愿意支持绿色低碳改造，但希望职能部门提前公布施工时间与补贴政策，方便大家提前安排日常生活。会后，社区将居民建议汇总成清单转交规划部门，规划部门随即承诺每季度公布一次工程进度、回答大家关心的费用问题，并要求施工单位在进场前再与社区确认一次噪音管控与临时停车细节，让政策在预算、工期与公众生活之间找到务实的平衡。"
    ],
    "wordCount": 325,
    "glossary": [
      {
        "word": "可持续发展",
        "translation": "desenvolvimento sustentável"
      },
      {
        "word": "可再生能源",
        "translation": "energia renovável"
      },
      {
        "word": "碳中和",
        "translation": "neutralidade de carbono"
      },
      {
        "word": "碳排放",
        "translation": "emissões de carbono"
      },
      {
        "word": "基础设施",
        "translation": "infraestrutura"
      },
      {
        "word": "节能",
        "translation": "economia de energia"
      },
      {
        "word": "绿色出行",
        "translation": "transporte verde"
      },
      {
        "word": "热岛效应",
        "translation": "efeito ilha de calor"
      }
    ],
    "targetWords": [
      "可持续发展",
      "可再生能源",
      "碳中和",
      "碳排放",
      "基础设施",
      "节能"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "白皮书显示去年哪两类能源装机再创新高？",
        "options": [
          "水电和煤炭",
          "风电和光伏",
          "天然气和核电",
          "柴油和汽油"
        ],
        "correctIndex": 1,
        "explanation": "第一段说去年风电与光伏装机容量再创新高。"
      },
      {
        "kind": "inference",
        "prompt": "老楼加装电梯为什么需要协调住户意见？",
        "options": [
          "因为施工队人手不够",
          "因为会改变居民生活，需要大家同意",
          "因为部门没有预算",
          "因为电梯已经卖完"
        ],
        "correctIndex": 1,
        "explanation": "基础设施改变带来新要求，加装电梯要协调住户意见。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“单位产值碳排放”下降说明什么？",
        "options": [
          "生产更多产品更污染",
          "每创造一份产值排放更少",
          "工厂已经关闭",
          "能源价格上涨"
        ],
        "correctIndex": 1,
        "explanation": "节能改造降低单位产值碳排放，就是效率提高排放减少。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "可持续发展如何落实到能源和城市治理",
          "白皮书如何统计装机容量",
          "口袋公园如何降温",
          "老楼如何加装电梯"
        ],
        "correctIndex": 0,
        "explanation": "全文介绍能源转型、绿色城市和治理平衡。"
      }
    ],
    "hintTip": "可持续发展要落实到效率、可再生能源占比和治理时间表，不能只停留在表态。"
  },
  "zh-v9-b2-4": {
    "title": "说服力修辞：让步、强调与语序倒装",
    "titlePt": "Retórica Persuasiva: Concessão, Ênfase e Inversão",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "公开演讲一开场，台上的主讲人便抛出了一个听众最熟悉的惯性观念：在商业社会里，人们一旦遇到挫折，往往把失败归咎于外部资源匮乏，似乎只要账上资金充裕、人脉广博，任何创业项目就注定能够成功。然而话锋一转，他提高了声音指出，商业史上的真相往往恰恰相反——许多改写行业的杰出创意，正是诞生在条件受限、团队被迫另辟蹊径的时刻。",
      "为了增强说服力，他紧接着分享了一支年轻创业小团队的真实案例。由于完全没有预算去投放昂贵的大型广告，这支团队干脆把产品直接摆到几个大型社区门口，诚恳邀请路过居民免费试用并当场提意见。出乎意料的是，口耳相传的真实口碑比硬广更有用，产品很快就打开了市场局面。他由此感慨道，靠砸钱换来的短期流量收益固然十分诱人，但唯有经得起挑剔、坚持长期主义打磨产品的团队，才能在残酷的行业洗牌中站稳脚跟。",
      "当然，他并未走入极端。他坦承，不可否认，充足的资源对创业依然十分重要，缺少资金时公司甚至连基本工资都发不出来；可是如果把资源当成解释成败的唯一原因，团队就会忽略自身的创造力，甚至养成“等靠要”的习惯。实际上，恰当的限制往往能逼着人们把每一分钱都花在最关键的刀刃上。面对听众“这些话是不是过于励志”的提问，演讲者笑着回应，励志本身不是问题，关键在于有没有落地的动作，最好把大目标拆成每周能完成的小步骤，动摇时就回头看看原来的初衷。",
      "临近整场演讲尾声时，他用一句话收束全场：“条件不足不是停滞的借口，而是重新思考的契机。”礼堂内顿时响起热烈掌声，大家觉得这场演讲最动人也最有说服力的地方，在于先用让步承认现实困难，再用扎实事实反转预设判断。散场后，仍有年轻听众留下来请教起步难题，他建议先把目标缩减到一周内做出样品、先听取十位用户的真话，用更准的行动打破困局。"
    ],
    "wordCount": 331,
    "glossary": [
      {
        "word": "固然",
        "translation": "embora seja verdade que"
      },
      {
        "word": "恰恰相反",
        "translation": "pelo contrário"
      },
      {
        "word": "不可否认",
        "translation": "innegavelmente"
      },
      {
        "word": "契机",
        "translation": "oportunidade; ocasião"
      },
      {
        "word": "唯有",
        "translation": "somente"
      },
      {
        "word": "不可或缺",
        "translation": "indispensável"
      },
      {
        "word": "动摇",
        "translation": "vacilar"
      },
      {
        "word": "说服力",
        "translation": "poder de persuasão"
      }
    ],
    "targetWords": [
      "固然",
      "恰恰相反",
      "不可否认",
      "契机",
      "唯有",
      "说服力"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "演讲者说杰出创意常诞生在什么时候？",
        "options": [
          "资源最充足时",
          "条件受限被迫另辟蹊径时",
          "公司规模最大时",
          "广告最多时"
        ],
        "correctIndex": 1,
        "explanation": "他说许多杰出创意诞生于条件受限、被迫另辟蹊径时。"
      },
      {
        "kind": "inference",
        "prompt": "小团队没有钱做广告时用了什么办法？",
        "options": [
          "把产品放社区门口免费试用靠口碑",
          "直接向银行贷款",
          "放弃这个项目",
          "提高产品价格"
        ],
        "correctIndex": 0,
        "explanation": "例子说把产品放社区门口试用，口碑比广告更有用。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“恰恰相反”在这里表示什么？",
        "options": [
          "完全同意前面的说法",
          "正好与前面的判断相反",
          "时间正好合适",
          "语气非常强硬"
        ],
        "correctIndex": 1,
        "explanation": "把失败归咎资源后说恰恰相反，表示判断相反。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "演讲者如何用让步和反转让观点更有说服力",
          "小团队如何做社区推广",
          "创业公司如何筹集资金",
          "行业洗牌的原因"
        ],
        "correctIndex": 0,
        "explanation": "全文分析演讲中承认现实、反转判断的修辞。"
      }
    ],
    "hintTip": "说服表达先承认对方合理处，再用恰恰相反和事实反转，逻辑比金句更能建立说服力。"
  },
  "zh-v9-b2-5": {
    "title": "危机管理、公关致歉与善后方案",
    "titlePt": "Gestão de Crise, Pedido de Desculpas e Pós-Crise",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "昨晚由于华东枢纽分拨中心突发故障，大批消费者下单的订单出现配送延迟，在社交平台上引发了大量催单与咨询。面对舆论关切，涉事公司迅速在官网置顶发布致歉声明，坦率说明此次延误源于昨晚仓储系统升级时出现了异常配置，直接导致部分货架出库顺序彻底混乱，绝非一线配送员故意拖延。公司在声明中郑重表示，对此给顾客带来的不便深表歉意，并承诺将自动为所有受影响订单全额退还运费。",
      "与此同时，这份声明还一并公布了可立即落地的补救方案。目前，公司已紧急调派了多辆增援货车与临时拣货人员连夜赶赴仓库，优先把延误时间最久的包裹分拣发出；平台同时会通过手机短信逐一告知每位客户最新的预计到达时间。考虑到部分消费者选购的商品急需使用，如果实在不愿继续等待，订单页面已开通绿色通道，支持一键直接取消并立即原路退款，全程不需要填写任何繁琐表格。",
      "事件发生后，管理层第一时间成立跨部门专项工作组，并在二十四小时内向公众公开通报了调查进展。技术保障团队彻夜排查日志后终于锁定根源：原来是负责发版的更新脚本没有先在测试环境完成充分验证便直接上线，仓库主管也坦承日常针对异常订单的培训存在明显疏漏。基于此，公司随后迅速公布整改措施：今后所有系统更新必须先经过小流量灰度测试再全量上线，值班人员每两小时核查一次订单状态，客户投诉务必当天回复并登记暴露出的系统漏洞，以实际行动真正承担责任。",
      "三天之后，所有滞留的延误订单全部顺利送达消费者手中，不少客户在评价区留言称赞，虽然这次等得久了一些，但公司全程没有推诿，退款也非常干脆。这次风波证明，危机公关的关键从不是把话说得多好听，而是在最短时间内拿出事实真相、补救办法与防错机制，披露越透明，信任回来得越快。事后公司还将此事编入新员工培训案例，规定大版本上线前必须做一次桌面推演。"
    ],
    "wordCount": 345,
    "glossary": [
      {
        "word": "深表歉意",
        "translation": "pedir sinceras desculpas"
      },
      {
        "word": "危机公关",
        "translation": "relações públicas de crise"
      },
      {
        "word": "整改",
        "translation": "retificação; correção"
      },
      {
        "word": "承担责任",
        "translation": "assumir responsabilidade"
      },
      {
        "word": "漏洞",
        "translation": "falha; lacuna"
      },
      {
        "word": "通报",
        "translation": "comunicar oficialmente"
      },
      {
        "word": "根源",
        "translation": "causa raiz"
      },
      {
        "word": "披露",
        "translation": "divulgar"
      }
    ],
    "targetWords": [
      "深表歉意",
      "危机公关",
      "整改",
      "承担责任",
      "漏洞",
      "通报"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "订单延迟的直接原因是什么？",
        "options": [
          "员工故意拖延",
          "仓储系统升级配置异常",
          "车辆途中故障",
          "客户地址错误"
        ],
        "correctIndex": 1,
        "explanation": "致歉声明说是仓储系统升级异常配置所致。"
      },
      {
        "kind": "inference",
        "prompt": "为什么说这次更新脚本的问题是根源？",
        "options": [
          "它没有先在测试环境验证",
          "它被客户投诉了",
          "它让运费提高了",
          "它延误了车辆"
        ],
        "correctIndex": 0,
        "explanation": "技术团队找到根源是更新脚本没有先在测试环境验证。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“整改”在这里指什么？",
        "options": [
          "发表道歉信",
          "针对问题采取纠正和防止办法",
          "取消所有订单",
          "增加广告投放"
        ],
        "correctIndex": 1,
        "explanation": "公布灰度测试和值班检查等措施就是整改。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "公司如何透明处理危机并补救订单",
          "仓储系统如何升级",
          "客户如何取消订单",
          "车辆如何增派运力"
        ],
        "correctIndex": 0,
        "explanation": "全文讲述致歉、补发退款、调查根源和整改措施。"
      }
    ],
    "hintTip": "危机处理要第一时间说明事实、承担责任、给出补救和防再犯措施，透明披露才能挽回信任。"
  },
  "zh-v9-b2-6": {
    "title": "日常心理学、认知偏差与决策机制",
    "titlePt": "Psicologia Cotidiana, Vieses Cognitivos e Decisão",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "现代心理学研究通过大量实验发现，人们对于金钱亏损所感受到的痛苦强度，往往远远高于获得同等数额收益时带来的快乐。这种被称为“损失厌恶”的本能心理，在实际生活中常常干扰理性判断。例如在证券市场里，许多投资者明明认可一家公司长期稳健的基本面，但只要遇到短期行情下跌，心里便会感到极度焦虑，最终在波动期过早卖出原本优质的资产。",
      "除了损失厌恶，日常生活中另一种常见的认知偏差叫做“确认偏差”。简单来说，人们在收集信息时更倾向于相信与自己原有观点一致的证据，对不利消息则百般挑剔甚至直接忽略；直觉在这时看似帮了忙，实则会把人引向一个越来越窄的信息圈子。此外，沉没成本也时常左右重大决策：比如一家连续亏损的店铺，老板总念叨着“前期已经投了这么多装修费，再坚持一下吧”，却很少冷静算一算从今往后继续投钱是否还值得。真正理性的判断应当只看未来的预期收入与成本，而不是被过去的花费紧紧绑住。",
      "在年轻消费群体和职场新人中，从众心理的表现同样非常明显。看到身边的同事朋友都换了同一款热门手机，或者扎堆报考某几个看似风光的热门专业，不少人便在潜意识里觉得“跟着大家走总不会错”，于是也未加思考便盲目跟着报名。然而研究同时表明，当备选方案过多时，大脑信息负荷迅速超载，人反而容易陷入深深的选择焦虑，甚至干脆放弃购买决定。",
      "为了在复杂生活中减少误判，心理学家建议大家在做重要选择前，不妨先拿纸写下三条核心标准并分配权重，随后再刻意寻找反面证据进行交叉检查；面对已经投入精力的事务，也要定期问自己“如果现在重新开始，我还会这样选吗”。尤其是在投资遇到市场大跌时，切忌仅因害怕而仓促离场，应先确认自己的应急基金是否依然充足，再客观判断产品基本面有没有变差，学会用事先定好的规则去替代情绪主导决策。"
    ],
    "wordCount": 335,
    "glossary": [
      {
        "word": "认知偏差",
        "translation": "viés cognitivo"
      },
      {
        "word": "沉没成本",
        "translation": "custo afundado"
      },
      {
        "word": "从众心理",
        "translation": "efeito manada"
      },
      {
        "word": "决策",
        "translation": "decisão"
      },
      {
        "word": "直觉",
        "translation": "intuição"
      },
      {
        "word": "理性",
        "translation": "racional"
      },
      {
        "word": "潜意识",
        "translation": "subconsciente"
      },
      {
        "word": "止损",
        "translation": "parar perdas"
      }
    ],
    "targetWords": [
      "认知偏差",
      "沉没成本",
      "从众心理",
      "决策",
      "理性",
      "潜意识"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "损失厌恶会让投资者常做出什么行为？",
        "options": [
          "长期持有优质资产",
          "市场波动时过早卖出",
          "不断追加投资",
          "完全不看行情"
        ],
        "correctIndex": 1,
        "explanation": "文中说损失厌恶使投资者常在波动时过早卖出优质资产。"
      },
      {
        "kind": "inference",
        "prompt": "已经投入很多钱的店老板为什么难放弃？",
        "options": [
          "因为生意突然变好",
          "因为沉没成本让他被过去花费绑住",
          "因为员工都不同意",
          "因为房租太便宜"
        ],
        "correctIndex": 1,
        "explanation": "文中说沉没成本让人只想着已投入的钱，不算未来是否值得。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“从众心理”在这里指什么？",
        "options": [
          "独立作出选择",
          "因为别人都选而跟着选",
          "只听专家意见",
          "拒绝所有建议"
        ],
        "correctIndex": 1,
        "explanation": "看到别人都买都报考自己也跟着，就是从众心理。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "几种认知偏差如何影响日常决策",
          "投资者如何选择优质资产",
          "店铺装修需要多少钱",
          "手机产品如何更新"
        ],
        "correctIndex": 0,
        "explanation": "全文介绍损失厌恶、确认偏差、沉没成本和从众心理。"
      }
    ],
    "hintTip": "纠正认知偏差要写标准、找相反证据，并用未来成本收益判断是否继续投入。"
  },
  "zh-v9-b2-7": {
    "title": "个人理财、通货膨胀与长期规划",
    "titlePt": "Finanças Pessoais, Inflação e Planejamento de Longo Prazo",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "在许多人眼里，个人理财就是下载软件去买股票或基金，然而真正的第一步却往往是最枯燥的记账与控制固定支出。刚工作两年的年轻人小周决定整顿财务状况，她花了一个周末把每月的房租、水电燃气、通勤交通以及名目繁多的线上订阅费用全部列进表格。仔细一算她才大吃一惊：不知不觉之间，手机里自动扣费的三个视频会员和两个很少去打卡的健身房年卡，一年下来竟花掉了将近一万元。",
      "果断砍掉这些隐形消耗后，小周立刻着手建立起自己的应急基金，目标是将资金规模维持在相当于六个月基本生活费的水平。这笔钱被她存放在随时可以快速支取的账户里，不盲目追求高回报，只求充足的流动与安全。她坦言，正是因为提前垫好了这层厚实的生活垫子，日后万一遭遇公司裁员或家人突发急病需要用钱，自己才不会慌张，也不用被迫低价出售长期投资。",
      "夯实防守之后，她才稳步迈出了长期定投的第三步：结合自身能够承受的风险水平，将一部分月度结余定投低费率的宽基指数，另一部分配置到波动较小的稳健型理财产品中，并规定每年年底复盘调整一次仓位比例。她非常清楚，温和的通货膨胀会让现金的实际购买力慢慢下降，如果钱一直躺在活期账户里不动，十年后的真实价值必然大幅缩水；而复利则是对抗缩水的核心引擎——本金生出的收益以后还会继续生出新收益，只要做到早起步、费率低并长期持有，时间拉长后往往比频繁择时更有效。",
      "小周也常提醒身边的朋友千万不要把所有希望押注在一只产品上，合理的资产配置必须懂得分散风险，因为宏观利率调整与日常物价变化都会实实在在影响最终结果。如今她每年都会把家庭开支涨幅和收入涨幅放在一起仔细比对，若物价跑在前面便适度提高定投比例，让现金流始终与长期生活目标保持对齐，心里也就不会因一时的市场消息乱了阵脚。"
    ],
    "wordCount": 335,
    "glossary": [
      {
        "word": "通货膨胀",
        "translation": "inflação"
      },
      {
        "word": "购买力",
        "translation": "poder de compra"
      },
      {
        "word": "复利",
        "translation": "juros compostos"
      },
      {
        "word": "资产配置",
        "translation": "alocação de ativos"
      },
      {
        "word": "应急基金",
        "translation": "fundo de emergência"
      },
      {
        "word": "分散风险",
        "translation": "diversificar riscos"
      },
      {
        "word": "利率",
        "translation": "taxa de juros"
      },
      {
        "word": "开支",
        "translation": "despesas"
      }
    ],
    "targetWords": [
      "通货膨胀",
      "购买力",
      "复利",
      "资产配置",
      "应急基金",
      "稳健"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "小周记账后发现哪些支出容易被忽视？",
        "options": [
          "房租和水电",
          "视频会员和健身房扣费",
          "买菜和交通",
          "保险费用"
        ],
        "correctIndex": 1,
        "explanation": "她发现三个视频会员和两个健身房扣费一年近万元。"
      },
      {
        "kind": "inference",
        "prompt": "为什么应急基金不追求高收益？",
        "options": [
          "因为找不到产品",
          "因为它求流动和安全，作生活垫子",
          "因为钱太少",
          "因为银行不允许"
        ],
        "correctIndex": 1,
        "explanation": "应急基金随时能取，不求高收益，只求流动安全。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“复利”在这里指什么？",
        "options": [
          "一次性返还佣金",
          "收益继续产生收益，时间越长越明显",
          "银行多收利息",
          "提前还清贷款"
        ],
        "correctIndex": 1,
        "explanation": "本金生收益，收益再继续生收益，就是复利。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "小周如何记账建基金并长期定投",
          "视频会员如何扣费",
          "宽基指数如何编制",
          "健身房如何收费"
        ],
        "correctIndex": 0,
        "explanation": "全文讲述记账、应急基金、配置和复利的理财步骤。"
      }
    ],
    "hintTip": "长期规划先记账控制固定开支，建应急基金，再低费率长期持有并分散风险对抗通胀。"
  },
  "zh-v9-b2-8": {
    "title": "当代文学、随笔与言外之意",
    "titlePt": "Literatura Contemporânea, Crônicas e Subtexto",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "老街上那家经营了三十多年的老茶馆迎来了拆迁前的最后一天，年迈的老板依然像过去那样不紧不慢地烧水、泡茶、把每一张木桌擦拭得干干净净。面对光顾了许多年的老街坊们，他既没有操办一场伤感的告别仪式，也没有拉着大家聚在一起合影留念，只是在收摊前平静地说了一句：“明天水就不热了。”话音刚刚落下，整条街的熟客却都不由自主地红了眼眶。",
      "这句极其朴素甚至有些平淡的寻常话语，表面上听起来只是老板在通知茶馆即将停业，深层却藏着浓重的言外之意。在街坊们心里，只要那只铜壶里的水还是热的，熟人就还在，茶馆就还在，大家每天坐下来慢慢喝茶聊天的踏实日子也还在；而明天水不热了，并非炉灶或水壶坏了，而是意味深长地宣告一个时代的市井生活习惯正悄然步入尾声。",
      "优秀的当代散文往往深谙“留白”的艺术，不去把内心的悲喜宣泄得一览无余，而是刻意在最动情处收住笔锋，让读者自己在余韵之中细细体味生活的况味。作者没有直白倾诉舍不得，也没有大段议论城市更新究竟是好是坏，仅仅用白描记录下老板擦完桌子、缓缓把门关上的寂静背影。整篇随笔里没有一句“我很难过”，然而茶架上排得整整齐齐的茶杯与被取下来擦干净、小心装进袋子里的旧照片，却以克制、含蓄甚至略带反讽的笔调，迸发出比大声感叹更为沉重的力量。",
      "文学评论界因此常说，打动人心的随笔既要有藏在细节里的精巧隐喻，也要有唤起共鸣的深远象征。普通人日子里再常见不过的水、茶与木桌，其实默默承载着几十年的邻里关系和共同记忆。编辑也常建议读者，品读这类作品时不要只找华丽名句画线，而要留意作者“没有写出来”的空白处——因为当我们在一只茶杯、一张旧照片里看到时间流逝，就会明白文学的力量不在大声，而在把普通生活写得让人久久不忘。"
    ],
    "wordCount": 324,
    "glossary": [
      {
        "word": "言外之意",
        "translation": "significado implícito"
      },
      {
        "word": "反讽",
        "translation": "ironia"
      },
      {
        "word": "隐喻",
        "translation": "metáfora"
      },
      {
        "word": "留白",
        "translation": "espaço em branco"
      },
      {
        "word": "克制",
        "translation": "contido"
      },
      {
        "word": "象征",
        "translation": "símbolo"
      },
      {
        "word": "含蓄",
        "translation": "sutil; implícito"
      },
      {
        "word": "耐人寻味",
        "translation": "digno de reflexão"
      }
    ],
    "targetWords": [
      "言外之意",
      "隐喻",
      "留白",
      "克制",
      "象征",
      "含蓄"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "拆迁前一天老板对老顾客说了什么？",
        "options": [
          "明天水就不热了",
          "茶馆还要开十年",
          "大家明天照常来",
          "茶水免费喝"
        ],
        "correctIndex": 0,
        "explanation": "老板只对老顾客说了句明天水就不热了。"
      },
      {
        "kind": "inference",
        "prompt": "为什么这句话让人红了眼眶？",
        "options": [
          "因为茶真的凉了",
          "因为水不热象征茶馆和时代习惯结束",
          "因为老板宣布涨价",
          "因为大家要搬家"
        ],
        "correctIndex": 1,
        "explanation": "水热代表茶馆在、生活在，水不热象征习惯结束。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“留白”在这里指什么？",
        "options": [
          "把纸空着不写",
          "不把话说尽，让读者自己体味",
          "删掉所有细节",
          "故意留错别字"
        ],
        "correctIndex": 1,
        "explanation": "优秀散文懂得留白，不把话说尽而留余韵。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "如何通过克制和象征品读当代散文",
          "老茶馆的拆迁过程",
          "老板如何泡茶待客",
          "读者如何参加讨论会"
        ],
        "correctIndex": 0,
        "explanation": "全文以老茶馆为例分析言外之意、留白和象征。"
      }
    ],
    "hintTip": "品读散文要看言外之意：留白和克制的细节常比直说更能传达情感与时代变化。"
  },
  "zh-v9-b2-9": {
    "title": "B2总复习：圆桌论坛与结构化辩论",
    "titlePt": "Revisão B2: Fórum Redondo e Debate Estruturado",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "在备受关注的跨学科年度论坛上，圆桌辩论刚一开场便直奔核心议题：面对全球气候转型与人工智能加速普及带来的双重挑战，政府部门、企业界与科研学界三方亟须建立常态化的多边对话机制，在鼓励技术创新效率的同时确保潜在风险处于可控范围之内，而不能只让某一方在台上单向表态、各自为战。",
      "进入自由发言环节后，各方代表迅速亮明了关切。企业代表率先强调政策落地的时效性，直言如果监管部门长期停留在调研阶段，本土企业极易错过稍纵即逝的市场窗口；学者随即温和地提醒，追求效率的同时监管绝对不能缺位，尤其在数据安全与劳动者权益方面必须划定清晰的评估维度与核查办法；政府代表表示愿意广泛吸纳各方建议，但前提是预算明细与实施时间表都必须公开透明。",
      "眼看现场观点出现分歧，主持人巧妙引导大家“先找共识、再谈分歧”，很快凝聚出一项基础判断：眼下的当务之急不是争论谁家的方案十全十美，而是先共同搭建一个可以持续磋商的制度框架。讨论中，有人提议设立政策缓冲期并配套专项资金，也有人担忧部分企业会将转型成本悄悄转嫁给公众。随后，一位金融界嘉宾指出，归根结底，任何“你赢我输”的零和博弈对抗思路都不适用于解决气候与技术难题，因为最终成本仍会落到全社会头上，唯有依靠分阶段目标与公开数据，才能让各方真正做到行稳致远。",
      "随着讨论不断深入，论坛临近尾声时三方终于达成共识，决定联合发布一份行动倡议，并正式约定在三个月内召开第二次会议，专门对照清单检查落地进展。主持人总结道，结构化辩论的价值在于把主观立场、支撑理由与客观证据分开来谈；而与会者提议搭建开放数据平台、公开追踪阶段指标的方案，更让这场讨论迈向了务实的长期合作。"
    ],
    "wordCount": 317,
    "glossary": [
      {
        "word": "共识",
        "translation": "consenso"
      },
      {
        "word": "归根结底",
        "translation": "em última análise"
      },
      {
        "word": "当务之急",
        "translation": "prioridade urgente"
      },
      {
        "word": "零和博弈",
        "translation": "jogo de soma zero"
      },
      {
        "word": "监管",
        "translation": "regulamentação"
      },
      {
        "word": "维度",
        "translation": "dimensão"
      },
      {
        "word": "落地",
        "translation": "implementar"
      },
      {
        "word": "缓冲期",
        "translation": "período de transição"
      }
    ],
    "targetWords": [
      "共识",
      "归根结底",
      "当务之急",
      "零和博弈",
      "监管",
      "缓冲期"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "论坛最后达成的下一步安排是什么？",
        "options": [
          "立即结束所有合作",
          "三个月内开第二次会议检查落地",
          "明年再讨论",
          "由企业单独决定"
        ],
        "correctIndex": 1,
        "explanation": "最后同意三个月内召开第二次会议检查落地情况。"
      },
      {
        "kind": "inference",
        "prompt": "主持人引导讨论时先找什么再谈什么？",
        "options": [
          "先找共识，再谈分歧",
          "先定预算，再谈目标",
          "先表态，再道歉",
          "先投票，再讨论"
        ],
        "correctIndex": 0,
        "explanation": "主持人引导大家先找共识再谈分歧。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“零和博弈”在这里比喻什么思路？",
        "options": [
          "大家一起获利",
          "一方获利必须另一方损失的对抗思路",
          "没有成本的合作",
          "快速达成协议"
        ],
        "correctIndex": 1,
        "explanation": "面板成员说零和博弈不适合，因为成本会落到全社会。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "圆桌论坛如何结构化讨论并形成共识",
          "气候转型政策的细节",
          "人工智能技术原理",
          "企业如何申请配套资金"
        ],
        "correctIndex": 0,
        "explanation": "全文讲述论坛讨论、寻找共识和后续检查安排。"
      }
    ],
    "hintTip": "结构化辩论先找共识再谈分歧，把立场理由证据分开，并设定检查落地的时间。"
  },
  "zh-taboo-register-b2": {
    "title": "⚠️ 口语警示：常见粗话与礼貌替代语",
    "titlePt": "Alerta de Registro: Palavrões Comuns e Alternativas Educadas",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "在浏览中文社交媒体或看短视频弹幕时，学习者经常会看到网友用“我靠”来表达惊讶或赞叹，然而一旦走出轻松随意的网络语境，到了公司职场会议室或长辈亲友面前，“天哪”才是更为礼貌得体的选择。很多人容易忽略这些短短两个字的语气词，总觉得不过是情绪感叹，殊不知它们往往能在第一时间直接决定别人对你的印象，正式场合里哪怕只多出一句粗话，也可能会让原本顺利的合作瞬间变得尴尬。",
      "举个非常贴近日常生活的例子：当你正急着出门办事，却突然发现手机电量耗尽关机时，很多年轻人私下第一反应可能会脱口而出“糟糕”甚至“见鬼了”。在关系铁、无话不谈的朋友之间，这种抱怨只是一种无伤大雅的情绪发泄，听起来并不算严重；可是，如果换作面对重要客户、部门上司或者学校老师也这样讲话，对方就会觉得你处事不够稳重，甚至产生被冒犯的感觉。",
      "尤其需要注意的是，“我靠”这个词本身语气非常重，语调稍重就带有攻击性。很多学习者在使用时本意明明只是表示吃惊，听话的对方却很有可能误以为你在烦躁地骂人。由此可见，学习高阶口语绝不只是记住词典里的字面意思，更重要的是分清哪些话只能在私下说、哪些话在公众场合必须坚决克制。同样地，“笨蛋”这类带有贬义的称呼也是如此，平时和熟人互开玩笑或许无妨，在严肃场合或对上司则绝对不能乱用。",
      "其实日常生活中既自然又得体的替代说法非常丰富：感到惊讶时可以说“天哪，真的吗，太让人意外了”；遇上急事可以说“糟糕，我得抓紧时间处理一下”；心存不满时不妨先讲“我对这个结果有点意外，咱们再核对一遍”，这样既传达了真实情绪，又守住了社交的礼貌边界。语言老师也常提醒大家，万一在正式场合一时失言也无需慌张，只要立刻礼貌地补上一句“不好意思，我刚才语气太重了”，就能及时挽回分寸，让沟通重新回到体面与尊重中继续。"
    ],
    "wordCount": 332,
    "glossary": [
      {
        "word": "我靠",
        "translation": "expressão grosseira de surpresa"
      },
      {
        "word": "笨蛋",
        "translation": "idiota (ofensivo)"
      },
      {
        "word": "天哪",
        "translation": "céus; nossa"
      },
      {
        "word": "糟糕",
        "translation": "que ruim; droga"
      },
      {
        "word": "见鬼",
        "translation": "droga (coloquial)"
      },
      {
        "word": "得体",
        "translation": "adequado; apropriado"
      },
      {
        "word": "失礼",
        "translation": "ser indelicado"
      },
      {
        "word": "语气",
        "translation": "tom"
      }
    ],
    "targetWords": [
      "我靠",
      "天哪",
      "糟糕",
      "见鬼",
      "得体",
      "笨蛋"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "在公司或长辈面前惊讶时文中推荐说什么？",
        "options": [
          "我靠",
          "天哪",
          "见鬼",
          "笨蛋"
        ],
        "correctIndex": 1,
        "explanation": "文中说在公司或长辈面前天哪才是得体选择。"
      },
      {
        "kind": "inference",
        "prompt": "我靠这个词在正式场合有什么风险？",
        "options": [
          "别人听不懂",
          "语气重，可能被听成骂人",
          "太文雅了",
          "没有人使用"
        ],
        "correctIndex": 1,
        "explanation": "它语气很重，可能被听成骂人。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“得体”在这里指什么？",
        "options": [
          "声音很大",
          "符合场合、礼貌合适的说法",
          "说得非常快",
          "内容很新颖"
        ],
        "correctIndex": 1,
        "explanation": "得体的替代说法就是符合场合又礼貌。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "网络粗话与正式场合礼貌替代语的区别",
          "手机没电时如何充电",
          "朋友之间如何开玩笑",
          "老师如何教发音"
        ],
        "correctIndex": 0,
        "explanation": "全文对比粗话和天哪等得体表达的使用场合。"
      }
    ],
    "hintTip": "正式场合用天哪、糟糕等较轻的语气词替代粗话，既表达情绪又保持礼貌和分寸。"
  },
  "zh-c1-1": {
    "title": "高阶书面连接词与逻辑架构",
    "titlePt": "Conectivos Escritos Avançados e Arquitetura Lógica",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "宏观政策的支持固然为新兴产业注入了强劲动力，但是市场出清的规律同样残酷。倘若企业缺乏核心壁垒，终究难以在行业浪潮退去之后稳步立足，更难以在长期的价格战和成本战中活下来。面对周期波动，单靠外部补贴只能赢得短暂喘息，真正决定企业存亡的依然是技术积累、组织效率与客户黏性，唯有经历过几轮洗牌仍能保持毛利健康的企业，才谈得上具备穿越周期的实力。",
      "鉴于近年来全球供应链重构不断加速，地缘摩擦、关税调整与航运拥堵频频考验制造企业的韧性，企业倘若仍固守单一生产基地，一旦遭遇突发状况便极易陷入被动局面。因此，多元化布局固然会增加前期的协调与管理成本，然而却是分散系统性风险的必由之路，这一点已经在诸多制造与消费行业得到了充分验证，越来越多的管理层开始将其列为中长期战略重点。",
      "现实案例往往比理论推导更有说服力。我们可以看到，一些企业过去只靠一座工厂就能维持全部订单，表面上看效率很高、利润也很稳定，可是一场突如其来的停电或一次跨区域物流中断，就让所有客户只能停在门口苦苦等货，违约赔款更是雪上加霜；反之，提前在三个地区完成产能布局的公司，虽然平时要多花跨区管理精力，关键时刻却能迅速互相补位、按期交付，稳稳守住大客户订单。",
      "当然，真正的供应链多元化绝不是简单地多建几个厂房就算完成任务。它需要各基地执行统一的质量检测标准，需要能够随时调剂余缺的数字化库存系统，更需要财务部门提前算清多线运营带来的现金流压力与税费差异。如果没有这些底层配套支撑，所谓的分散布局最后只会变成三处同时管理失控、成本成倍放大的尴尬局面，反而拖垮了原本稳健的主营业务。",
      "由此可见，高阶书面连接词的价值不只是让文章显得正式，而是强迫写作者把逻辑链条一步步摆清楚。“固然”与“然而”之间承载的是让步与转折，“鉴于”后面紧跟的是客观理由，“倘若”引出的则是缺乏准备时的后果，把这些层次写准确，观点才会真正站得稳。从合规角度看，这种严谨的逻辑训练还能帮助企业在对外披露时把风险边界交代清楚。过去有些公司公告里只报喜不报忧，从不写明限制条件，后来市场一旦风向突变，投资者就会觉得自己受到误导，信任也会迅速流失，以至于企业在危机爆发后不得不耗费更多时间去反复解释当初的话。课堂上老师还可以让学生把同一段内容分别用口语和书面语各写一遍，再逐句对照哪里是让步、哪里是转折、哪里是因果；职场汇报时领导最关心的也不是你堆砌了多少高级词汇，而是能否在三分钟内借助连接词与具体数据把事实、判断和建议分清，让听者有据可核、写作者的责任也由此落到实处，写作由此不再只是遣词造句，而是思维与责任的公开检验。"
    ],
    "wordCount": 493,
    "glossary": [
      {
        "word": "固然",
        "translation": "embora seja verdade que"
      },
      {
        "word": "鉴于",
        "translation": "diante de; visto que"
      },
      {
        "word": "倘若",
        "translation": "caso; se"
      },
      {
        "word": "以至于",
        "translation": "a ponto de"
      },
      {
        "word": "供应链",
        "translation": "cadeia de suprimentos"
      },
      {
        "word": "合规",
        "translation": "conformidade"
      },
      {
        "word": "壁垒",
        "translation": "barreira; fosso competitivo"
      },
      {
        "word": "出清",
        "translation": "saída de mercado; liquidação"
      }
    ],
    "targetWords": [
      "固然",
      "鉴于",
      "倘若",
      "供应链",
      "合规",
      "壁垒"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "文中说只靠一个工厂的企业遇到什么情况会陷入被动？",
        "options": [
          "竞争对手降价时",
          "停电或物流中断时",
          "客户增加订单时",
          "员工休假时"
        ],
        "correctIndex": 1,
        "explanation": "文中说一场停电、一次物流中断就让客户停在门口等货。"
      },
      {
        "kind": "inference",
        "prompt": "为什么作者说真正的多元化需要配套系统？",
        "options": [
          "因为厂房越多越好",
          "因为需要统一质量、库存和现金流安排",
          "因为客户喜欢新工厂",
          "因为政府要求统一"
        ],
        "correctIndex": 1,
        "explanation": "作者指出需要统一标准、可调剂库存和现金流压力的计算。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“倘若”在这里引出什么？",
        "options": [
          "已经发生的事实",
          "假设情况下的后果",
          "过去的数据",
          "客户的要求"
        ],
        "correctIndex": 1,
        "explanation": "倘若仍固守单一基地，一旦遭遇突发状况便极易被动，是假设后果。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要讨论了什么？",
        "options": [
          "高阶连接词如何呈现逻辑与供应链分散风险",
          "宏观政策如何支持新兴产业",
          "企业如何降低管理成本",
          "市场出清的残酷后果"
        ],
        "correctIndex": 0,
        "explanation": "全文以供应链布局为例说明固然、鉴于、倘若等逻辑关系。"
      }
    ],
    "hintTip": "高阶连接词要与真实逻辑对应：固然让步、然而转折、鉴于给理由、倘若引假设后果。"
  },
  "zh-c1-2": {
    "title": "宏观经济与资本市场评论",
    "titlePt": "Comentário Macroeconômico e Mercado de Capitais",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "二季度制造业采购经理指数重回荣枯线上方，表明前期出台的稳增长政策正在逐步显效。从分项数据来看，新增订单数量已经连续三个月实现温和回升，企业对未来六个月的经营预期也明显改善，市场信心得到有效提振。对于经历过长期库存调整的实体部门而言，这无疑是经济韧性逐步恢复的一个积极信号，也为下半年的产能释放奠定了基础。",
      "然而，中小企业融资成本偏高的痛点依然存在，信贷传导渠道仍需进一步疏通。大型企业往往能够凭借信用背书以较低利率发债融资，而中小微企业不仅要承担高得多的贷款利息，还要提供足额的抵押物与第三方担保条件。如果这一结构性障碍迟迟得不到解决，宏观政策释放的资金好处就很难真正传导到最急需活水的一线生产环节。",
      "回顾过去一年，全球经济始终在通胀压力与货币紧缩的夹缝中艰难前行。不少经济体一边被迫连续加息以压低物价，一边又担心融资收紧拖累产出增速，宏观政策空间显得十分局促。不过令人欣慰的是，新能源产业链与数字基建投资依然保持了稳健的扩张步伐，不仅形成了新的资本开支亮点，也成为拉动就业与产业升级的重要引擎。",
      "资本市场对宏观变量切换的反应向来十分直接。当市场流动性充裕时，高弹性的成长股更容易受到增量资金追捧；一旦供需失衡导致滞胀风险上升，投资者又会迅速转向现金与高股息防御资产。与此同时，主要货币间的汇率波动往往会放大跨境资本的进出节奏，使得资产定价与市场情绪在短期内呈现出忽冷忽热的剧烈摇摆，令缺乏风控的中小机构倍感棘手。",
      "展望下半年，经济成色的关键不在于有没有短期刺激，而在于内在结构是否健康。倘若宽松政策只推高了金融资产价格，却未能切实改善中小企业的融资环境，所谓韧性就只是一串经不起推敲的表面数字。真正的稳定来自需求改善、成本下降与预期转强三者同时出现，只要其中任何一项长期恶化，前面两项的好转都会沦为短暂表象。在此环境下，企业更需要善用对冲工具，例如通过期货锁定原材料价格、借助跨境结算分散汇率风险，但前提是先量清自身敞口再确定合理比例，比例过高会错失行情，过低则可能让一次剧烈波动吞掉全年利润。优秀的财务团队甚至会每天开展情景测试，将油价上涨百分之十或利率上升一个百分点等假设逐一测算，给出可落地的经营方案而不是空喊提振信心。从微观层面看，库存积压与应收账款往往比大盘指数更早暴露隐患，财务部若能每周将这两项指标与银行贷款到期表并列核对，就能提前安排授信与采购节奏，避免临近季末才手忙脚乱地四处拆借资金，真正把宏观政策翻译成企业的日常管理动作。"
    ],
    "wordCount": 479,
    "glossary": [
      {
        "word": "韧性",
        "translation": "resiliência"
      },
      {
        "word": "对冲",
        "translation": "hedge; compensar"
      },
      {
        "word": "提振",
        "translation": "estimular; impulsionar"
      },
      {
        "word": "供需失衡",
        "translation": "desequilíbrio oferta-demanda"
      },
      {
        "word": "滞胀",
        "translation": "estagflação"
      },
      {
        "word": "宽松政策",
        "translation": "política expansionista"
      },
      {
        "word": "流动性",
        "translation": "liquidez"
      },
      {
        "word": "汇率",
        "translation": "taxa de câmbio"
      }
    ],
    "targetWords": [
      "韧性",
      "供需失衡",
      "滞胀",
      "宽松政策",
      "流动性",
      "汇率"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "二季度制造业采购经理指数说明什么？",
        "options": [
          "政策正在逐步显效，订单回升",
          "经济已经严重衰退",
          "企业普遍亏损",
          "通胀完全消失"
        ],
        "correctIndex": 0,
        "explanation": "指数重回荣枯线上方表明稳增长政策逐步显效。"
      },
      {
        "kind": "inference",
        "prompt": "为什么作者说韧性可能只是表面数字？",
        "options": [
          "因为订单太多",
          "因为融资成本仍高，好处难传导到中小企业",
          "因为新能源投资下降",
          "因为汇率太稳定"
        ],
        "correctIndex": 1,
        "explanation": "中小企业融资成本偏高，政策好处难传导到需要资金的环节。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“提振”在这里指什么？",
        "options": [
          "减少订单",
          "改善预期并推动增长",
          "提高融资成本",
          "压低资产价格"
        ],
        "correctIndex": 1,
        "explanation": "预期明显改善就是被提振，指向推动增长。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要分析了什么？",
        "options": [
          "宏观政策、融资痛点与市场韧性的关系",
          "制造业订单的月度变化",
          "中小企业如何发行债券",
          "汇率波动的历史"
        ],
        "correctIndex": 0,
        "explanation": "全文分析采购经理指数、融资成本和资本市场反应。"
      }
    ],
    "hintTip": "评论宏观形势要把政策效果、融资传导和结构健康分开看，韧性不能只看表面数字。"
  },
  "zh-c1-3": {
    "title": "语体色彩：书面语与口语的精准切换",
    "titlePt": "Cor de Registro: Alternância Precisa entre Escrito e Oral",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "在语言教学与职场写作中，人们常从一句对比开始体会表达分寸。例如口语里的“因为大家都很忙，所以我们决定把会议改到下周再说”，在日常同事沟通中完全没有问题，谁都能一听即懂，也不会觉得有任何突兀之处。可是，如果把这句话原封不动地放进公司正式通知里，就会显得过于口语化，甚至让收件人觉得态度不够郑重、日程安排颇为随意，从而削弱了正式文件的权威感。",
      "经过语体润色之后，这句话可以改写为：“鉴于诸位近期日程紧凑，经商议，兹定于下周另行召开会议。”其中，“必须”一般调整为更简洁的“须”，“忙”替换成客观体面的“日程紧凑”，“决定”则升级为“商议后定于”。这种改写绝非为了故意堆砌晦涩词句，而是为了让通知在语体色彩上与正式办公场景严丝合缝地相配，同时方便各方迅速归档备查。",
      "在正式演讲或规范公文写作中，恰当运用“诸多”“颇为”“予以”等书面词汇，能够显著提升文本的庄重感与条理性，让论证显得克制而有分寸。相反，在日常茶余饭后的朋友闲聊中，若满口都是文绉绉的公文腔，反而会迅速拉远彼此的心理距离，让原本轻松自在的对话生硬得如同照本宣科念稿，令听者感到局促不安，甚至产生被刻意疏离的错觉。",
      "语体的精准切换，本质上是对读者感受与沟通场合的双重尊重。正式文件要求用词明确、妥善、严谨，每一个字眼都要经得起事后查阅与责任追溯；日常交谈则讲究自然亲切，如果句子过长、书面虚词过多，听众的注意力很快就会跟不上，沟通效率反而下降。像“莅临”“悉数”“亟待”这类高阶词汇，一旦脱离对应语境错用在日常口语里，反而会让人觉得矫揉造作。",
      "初学者常常误以为书面语天然比口语高级，于是无论什么场合都喜欢堆砌大词，结果文章看似辞藻热闹，实际却无人愿意细读。真正的语言功力，是在正式与非正式两个世界里自由穿行：公文里沉稳严谨，闲聊时轻松自然，这才是语体色彩的真谛。常见误区还包括词性与搭配失当，例如有人把“缘于”硬塞进聊天句里，写成“缘于天气太热所以会议取消”，听起来像把公文生硬搬进茶馆；而在正式报告里写“因为大家都很忙所以延期”，又会因缺乏依据与责任主体而显得敷衍。课堂上有效的训练方式是同义改写练习：围绕同一件事，要求学生分别拟出聊天消息、会议通知与正式报告三个版本，再逐一对照每个版本的主语、谓语与语气是否恰当。许多学生正是在这种反复对照而非死背词表的过程中，第一次察觉自己平日聊天过于生硬或写报告过于随意；面对跨部门或跨文化沟通时，这种自觉更显得亟待培养。当一个人能在两分钟内把随口的一句话改成得体邮件，也能把庄重公文讲得通俗明白时，才算真正掌握了双向切换的功力。"
    ],
    "wordCount": 474,
    "glossary": [
      {
        "word": "颇为",
        "translation": "bastante (formal)"
      },
      {
        "word": "妥善",
        "translation": "devidamente; adequadamente"
      },
      {
        "word": "莅临",
        "translation": "honrar com sua presença"
      },
      {
        "word": "缘于",
        "translation": "devido a; por causa de"
      },
      {
        "word": "亟待",
        "translation": "urgentemente necessitar"
      },
      {
        "word": "悉数",
        "translation": "todos; integralmente"
      },
      {
        "word": "语体",
        "translation": "registro linguístico"
      },
      {
        "word": "庄重",
        "translation": "solene"
      }
    ],
    "targetWords": [
      "颇为",
      "妥善",
      "莅临",
      "缘于",
      "亟待",
      "语体"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "润色后的通知把会议改期原因写成了什么？",
        "options": [
          "鉴于诸位近期日程紧凑",
          "因为大家都很忙",
          "下周再召开会议",
          "请大家准时参加"
        ],
        "correctIndex": 0,
        "explanation": "润色句写鉴于诸位近期日程紧凑，故另行召开。"
      },
      {
        "kind": "inference",
        "prompt": "为什么正式文件中不能原样使用口语原句？",
        "options": [
          "因为口语原句太正式",
          "因为会显得过于口语随意，与场景不配",
          "因为读者看不懂中文",
          "因为下周没有时间"
        ],
        "correctIndex": 1,
        "explanation": "文中说原样放进正式通知会显得过于口语甚至随意。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“颇为”属于什么语体？",
        "options": [
          "网络俚语",
          "比较正式的书面表达",
          "方言说法",
          "儿童用语"
        ],
        "correctIndex": 1,
        "explanation": "正式演讲公文运用颇为等书面词汇能提升庄重感。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "书面语与口语的语体差异和切换",
          "会议通知的格式要求",
          "正式演讲的开场方法",
          "日常闲聊的常用词"
        ],
        "correctIndex": 0,
        "explanation": "全文以改会议通知为例说明语体精准切换。"
      }
    ],
    "hintTip": "语体要匹配场景：公文用须、鉴于、予以提升庄重，闲聊避免满口文言显得生分。"
  },
  "zh-c1-4": {
    "title": "外交辞令与委婉拒绝的艺术",
    "titlePt": "Retórica Diplomática e a Arte da Recusa Cortês",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "在商务函件往来中，一封得体的婉拒信往往能见出沟通者的修养：“王总惠鉴：承蒙贵司盛情相邀，深感荣幸。惟因本人下月已有既定海外行程，时间上实在难以错开，此次论坛恐难亲临，谨致歉忱，望日后另觅良机再叙。”整封回信自始至终没有直接出现生硬的“不”字，却已经把无法参会的态度表达得十分清楚，同时也给足了对方面子，显得克制而体面，读来如沐春风。",
      "在跨文化商务交往中，当面直白地说出“这绝对不可能”，往往会让合作伙伴一时下不来台，甚至激化原本可以通过协商化解的分歧。成熟的沟通者通常会采用三步法：先真诚肯定对方的合作方向与诚意，再委婉指出落地执行中面临的客观限制，最后主动提议“不妨再探讨其他替代路径”，从而为双方后续的交流留出宝贵的回旋空间，避免把话说死。",
      "这种委婉绝不是含糊其辞或模棱两可，而是一种有层次、有分寸的商榷。表达者先表达感谢与理解，再说明自身面临的现实困难，随后巧妙地把焦点引向方案与日程安排本身，而不是针对对方个人或团队能力。尽管字里行间语气诚恳柔和，但传递出的潜台词却非常清晰明确：本次时间确实存在冲突，难以成行，不过双方未来合作的大门并未就此关上。",
      "“留白”在这里同样是一种难得的礼貌与智慧。写信人没有把所有可能的拒绝借口逐一罗列，也没有过度铺陈个人行程的琐碎细节，仅仅点明“既定海外行程难以错开”，对方自然心领神会，也不便再追问底细。如此一来，恰当的缓兵之计不仅没有破坏既有交情，反而妥善保存了彼此的信任与善意，为下一次合作顺利重启留出了从容余地。",
      "当然，委婉切忌滑向永远不表态的拖延敷衍。真正的拒绝艺术在于拒绝具体事项，却不拒绝长久人情：在关键问题上依然给出明确时间表或替代方案，让对方明白你是认真权衡过的，而不是随口敷衍。如果在回绝时能顺手给出一个可落地的下一步选项，例如“本月行程确已排满，下月贵司若举办小范围交流，我可优先协调时间前往，或先通过视频连线参与前期探讨”，对方就能感受到你是囿于客观条件且认真评估过合作可能，而不是简单找借口推脱。此外，拒绝时的语气务必保持稳定，致谢要真诚，致歉宜简短，切忌反复渲染自己有多忙碌，因为过度解释反倒容易显得心虚。尤其在正式谈判桌上，留白更需精准分寸，有些尚在酝酿的条件不妨留待面谈再慢慢沟通，因为纸面上的每个措辞都会被对方法务逐字审阅，模糊的好意有时反而会招致误解。把不能答应的事坚定礼貌说清，把可谈的事留出空间与时间节点，对方听了心里有底，就不会把拒绝误解为轻视，关系也能在一次未果的邀约之后长久延续。"
    ],
    "wordCount": 469,
    "glossary": [
      {
        "word": "商榷",
        "translation": "deliberar; discutir"
      },
      {
        "word": "囿于",
        "translation": "limitado por"
      },
      {
        "word": "潜台词",
        "translation": "subtexto"
      },
      {
        "word": "留白",
        "translation": "deixar em aberto"
      },
      {
        "word": "缓兵之计",
        "translation": "estratégia de adiamento"
      },
      {
        "word": "体面",
        "translation": "dignidade; cortesia"
      },
      {
        "word": "惠鉴",
        "translation": "(formal) para apreciação"
      },
      {
        "word": "致歉忱",
        "translation": "expressar pedidos de desculpas"
      }
    ],
    "targetWords": [
      "商榷",
      "潜台词",
      "留白",
      "缓兵之计",
      "体面",
      "惠鉴"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "回信中拒绝参加论坛的理由是什么？",
        "options": [
          "下月已有既定海外行程，时间难以错开",
          "公司不批准请假",
          "对论坛题目不感兴趣",
          "已经忘记回复邀请"
        ],
        "correctIndex": 0,
        "explanation": "回信说因下月已有既定海外行程，时间实在难以错开。"
      },
      {
        "kind": "inference",
        "prompt": "成熟沟通者如何委婉提出反对？",
        "options": [
          "直接说这不可能",
          "先肯定方向，再指出限制并提出替代路径",
          "故意不回复对方",
          "把问题推给秘书"
        ],
        "correctIndex": 1,
        "explanation": "文中建议先肯定方向，再委婉指出限制并探讨替代路径。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“留白”在这里指什么？",
        "options": [
          "不回复任何消息",
          "不过度解释，留出回旋与体面空间",
          "把信写得很长",
          "故意隐瞒重要事实"
        ],
        "correctIndex": 1,
        "explanation": "留白是不过度解释细节，给双方留回旋空间。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "外交与商务中委婉拒绝的艺术",
          "海外行程如何安排",
          "论坛邀请如何发出",
          "跨文化沟通中的礼貌用语"
        ],
        "correctIndex": 0,
        "explanation": "全文以回信为例说明委婉拒绝、保住面子的沟通方法。"
      }
    ],
    "hintTip": "委婉拒绝先感谢肯定，再说明客观限制，最后给替代路径；拒绝事情但不拒绝关系。"
  },
  "zh-c1-5": {
    "title": "俗语谚语与文化意蕴",
    "titlePt": "Provérbios, Ditados e Implicações Culturais",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "谈及早年创业失败的那段艰难经历，他反而淡然一笑，称之为“塞翁失马，焉知非福”。正是那次摔得不轻的跌倒，让他彻底看清了当时市场里充斥的伪需求，也看懂了盲目扩张背后的脆弱性，没再被表面的热闹数据蒙蔽双眼。因此，在第二次重新出发时，他不仅迅速找准了真正解决用户痛点的赛道，还养成了一个稳健习惯：凡事先小步试错验证，确认可行后再放大资源投入。",
      "古人常说“未雨绸缪”，本意是趁着天还没下雨先把门窗修补妥当。放到现代企业经营与组织管理之中，这句话对应的是在顺境时依然保持居安思危的清醒意识，提前储备充足的现金流与经过磨合的核心人才，并定期检视供应链与客户集中度风险。唯有如此，当外部行业周期或政策环境突然发生剧变时，企业才不至于立刻陷入断粮窘境，也不会因管理层一时慌张而自乱阵脚。",
      "相比之下，“求同存异”则是处理团队或跨部门分歧时的实用智慧。面对不同意见，首先应当找出各方都能认可的共同目标，再允许具体执行路径保留适度差异，而不是一味强求步调完全一致。“水到渠成”则提醒决策者尊重客观规律，唯有在客户需求、产品能力与现金条件成熟之后，业务扩张才会自然顺畅；若基础数据尚不充分便急于强推规模，结果往往适得其反。",
      "深入体会便会发现，这些流传千百年的谚语并非教人消极被动地等待，而是提醒人看懂时机的转换与分寸的拿捏。“塞翁失马”教人从短期挫折里辨识长期机会，“未雨绸缪”要求在风光顺遂时预留退路，“求同存异”引导人在冲突中凝聚共识，而“物极必反”更是时刻警示大家：任何做法一旦走过头、失去制衡，都可能迅速滑向事物的反面。",
      "真正擅长运用成语典故的人，从不把它们当作华丽装饰硬贴在文章开头，而是让它们有机融入说理之中：先摆出真实事例，再用谚语精准收束，听众自会感到既有文化厚度又有现实依据。例如团队评估新方案时，践行“兼听则明”尤为关键。过去有些负责人只爱听支持自己的声音，结果项目上线后才发现基层早已提醒过潜在风险；如今他们会在会前广泛收集支持、反对与暂不确定三类意见，并要求各自拿出数据支撑，尽管节奏看似慢了一步，却能有效避免因偏听偏信而误判，最后再用小范围试验检验谁的办法更可行。同样，老同事带新人入职时，常提醒做客户项目不能只图眼前出货，而要提前算清后续维护成本，这正是未雨绸缪在日常业务中的体现；遇到跨部门预算博弈时，先锁定今年必须共同完成的目标，再分开商谈可灵活腾挪的部分，则是求同存异的写照。当每个人都把谚语背后的生活经验讲透而不是只背字面解释时，文化才真正活在日常工作里，一句古训也能帮人少走几个月的弯路。"
    ],
    "wordCount": 477,
    "glossary": [
      {
        "word": "求同存异",
        "translation": "buscar consenso preservando diferenças"
      },
      {
        "word": "未雨绸缪",
        "translation": "prevenir-se antes da chuva"
      },
      {
        "word": "水到渠成",
        "translation": "naturalmente se realiza"
      },
      {
        "word": "塞翁失马",
        "translation": "perder um cavalo pode ser bênção"
      },
      {
        "word": "物极必反",
        "translation": "extremo leva ao oposto"
      },
      {
        "word": "兼听则明",
        "translation": "ouvir ambos esclarece"
      },
      {
        "word": "谚语",
        "translation": "provérbio"
      },
      {
        "word": "居安思危",
        "translation": "pensar no perigo na segurança"
      }
    ],
    "targetWords": [
      "求同存异",
      "未雨绸缪",
      "水到渠成",
      "塞翁失马",
      "物极必反",
      "居安思危"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "创业者说那次失败让他看清了什么？",
        "options": [
          "行业伪需求",
          "真正的赛道大小",
          "竞争对手实力",
          "客户的支付能力"
        ],
        "correctIndex": 0,
        "explanation": "那次跌倒让他看清行业伪需求，并在第二次找准赛道。"
      },
      {
        "kind": "inference",
        "prompt": "“未雨绸缪”在企业管理中对应什么做法？",
        "options": [
          "顺境时储备现金流和核心人才",
          "天晴时就不做任何准备",
          "失败后立刻扩张",
          "有分歧时只听一人"
        ],
        "correctIndex": 1,
        "explanation": "文中说顺境时居安思危，提前储备现金流与核心人才。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“塞翁失马，焉知非福”在这里表示什么？",
        "options": [
          "坏事一定没有好处",
          "一次挫折也可能带来意想不到的好处",
          "马丢了就要赔钱",
          "运气永远不会变"
        ],
        "correctIndex": 1,
        "explanation": "创业失败后反而找准赛道，就是塞翁失马焉知非福。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "俗语谚语在现代生活和管理中的启示",
          "塞翁失马的故事原文",
          "企业如何储备现金流",
          "创业失败的完整经过"
        ],
        "correctIndex": 0,
        "explanation": "全文借创业经历解释几个谚语的现实意义。"
      }
    ],
    "hintTip": "谚语要用事例支撑：塞翁失马看失败中的机会，未雨绸缪强调顺境预备，求同存异先找共同点。"
  },
  "zh-c1-6": {
    "title": "法律条文与商业合规",
    "titlePt": "Cláusulas Legais e Conformidade Comercial",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "在现代商业合作的起步阶段，保密条款往往是建立互信的第一道防线。无论最终的商业项目能否顺利落地，接收方均应对在前期洽谈与尽调过程中获知的商业机密承担严格保密义务，绝对不得擅自向任何第三方披露或用于约定之外的用途，违者须承担相应赔偿责任。这一条文看似基础且简短，实则直接决定了双方是否敢于把核心技术数据、客户清单与真实报价摆上桌面深入讨论。",
      "资深法务常提醒业务团队，在正式签署跨境合作协议前，务必提前明确争议解决机制与具体适用法律，同时对知识产权归属及持续保密义务作出毫无歧义的界定。倘若合同条款在起草阶段写得含糊不清、留有灰色地带，日后一旦出现利益冲突或合作破裂，双方就很可能被拖入漫长而昂贵的跨国诉讼之中，最终耗费的维权时间与律师成本往往远远超过合同本身的商业利润。",
      "关于知识产权条款，实务中通常需要清晰拆分为三大类别。第一类是背景知识产权，即双方在合作之前各自独立拥有的技术成果，合作后依然归原所有权方保留；第二类是项目知识产权，也就是在联合开发过程中新产生的成果，必须明确约定共有份额或排他独占范围；第三类则是后续改进成果，谁有权继续迭代使用或对外授权，都应白纸黑字写透，绝不能笼统写一句“双方共有”便草草了事。",
      "违约责任的精细化约定同样决定着合同的实战效力。条款中应当明确写清何种行为构成违约、直接损失如何核定、赔偿金额是否设有上限，以及哪些情形属于法定或约定免责。例如，因地震、战乱等不可抗力导致的交付延误，不能简单按违约追责；但如果仅仅是因为合作方自身资金周转紧张或内部管理混乱，则绝不应成为其拒绝履约的合法理由。",
      "一份成熟的商业合同并非篇幅越长越好，而是每一项条款都能在危机真正来临时派上用场。签署保密协议之前，还应仔细核实受保护范围是否涵盖口头交流纪要、电子邮件往来以及物理样品。合同的约束力来自清晰可执行的规则，而非堆砌吓人的法律大词；双方提前把各自底线写明白，合作才更稳定。在履行周期内，团队还宜建立季度复核机制，对照合同逐项检查交付质量与付款进度，若发现对方连续两次延迟履约，即应依约发出书面催告并妥善留存沟通时间记录。同时，本地仲裁还是国际仲裁、具体仲裁地点与费用承担以及败诉执行安排，也须提前约定妥当，切莫等到纠纷爆发、双方立场都趋于强硬时才临时讨论。此外，中英双语合同若未明确哪个语言版本优先，一旦译文出现细微歧义便易各执一词，因此务必在签字前请双语法务核对数字、定义与时间表述。这类慢功夫平时虽不起眼，关键时刻却能省下高昂代价，毕竟合同的终极目的不是赢官司，而是让官司根本无需发生。"
    ],
    "wordCount": 490,
    "glossary": [
      {
        "word": "履行",
        "translation": "cumprir"
      },
      {
        "word": "违约",
        "translation": "violar contrato"
      },
      {
        "word": "约束力",
        "translation": "força vinculante"
      },
      {
        "word": "保密协议",
        "translation": "acordo de confidencialidade"
      },
      {
        "word": "知识产权",
        "translation": "propriedade intelectual"
      },
      {
        "word": "仲裁",
        "translation": "arbitragem"
      },
      {
        "word": "不可抗力",
        "translation": "força maior"
      },
      {
        "word": "争议解决",
        "translation": "resolução de disputas"
      }
    ],
    "targetWords": [
      "履行",
      "违约",
      "约束力",
      "保密协议",
      "知识产权",
      "不可抗力"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "接收方对商业机密承担什么义务？",
        "options": [
          "尽快公开",
          "严格保密，不得向第三方披露",
          "转交给竞争对手",
          "只保留一年"
        ],
        "correctIndex": 0,
        "explanation": "条文说接收方应承担严格保密义务，不得披露。"
      },
      {
        "kind": "inference",
        "prompt": "为什么跨境协议要提前明确适用法律？",
        "options": [
          "为了写法更正式",
          "为了避免纠纷时陷入漫长跨国诉讼",
          "为了提高价格",
          "为了减少保密范围"
        ],
        "correctIndex": 1,
        "explanation": "法务提醒应明确争议机制与适用法律，以防漫长跨国诉讼。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“约束力”在这里指什么？",
        "options": [
          "文章写得很长",
          "条款对双方具有必须遵守的效力",
          "客户必须立刻付款",
          "合同可以随时取消"
        ],
        "correctIndex": 1,
        "explanation": "清晰的条款对双方有必须遵守的效力就是约束力。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "商业合同中保密、知识产权与违约条款",
          "不可抗力的法律定义",
          "跨境诉讼的流程",
          "仲裁机构如何收费"
        ],
        "correctIndex": 0,
        "explanation": "全文说明合同核心条款如何写清并保障合作。"
      }
    ],
    "hintTip": "合同条款要分清背景与项目知识产权、违约上限和不可抗力，清晰界定胜过堆砌大词。"
  },
  "zh-c1-7": {
    "title": "学术思辨与批判性论证",
    "titlePt": "Argumentação Acadêmica e Pensamento Crítico",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "在这部颇具话题性的新著中，作者以详实的田野调查材料为坚实支撑，有力地挑战了传统主流经济学中经典的“完全理性人”假设。他历时两年，在三个不同规模的城市持续跟踪了一百多户普通家庭的日常消费日记，经过交叉比对与回访核实后发现：人们在面对真实消费与储蓄抉择时，往往并非在第一时间精确计算所谓的最优效用解，而是习惯于先想办法避免日后后悔，再审慎评估潜在风险。",
      "从整体学术品质来看，尽管部分章节的理论推演略显仓促，但全书立意高远、问题意识敏锐，仍不失为一部发人深省的优秀作品。不过，多位审稿人在评审报告中委婉指出，如果作者能够把调研样本的地域与结构局限性写得更加透明，并进一步补充不同年龄层消费群体的对照分析，这篇文章的说服力无疑还会显著增强，也更容易经得起学界同行的重复检验。",
      "纵观当前相关领域的讨论，不可否认的是，许多关于企业数字化转型的实证研究常常过度聚焦于服务器、软件等硬件投入规模，却严重忽视了组织文化与制度环境的适配度。在作者看来，归根结底，技术工具的革新无非提供了效率跃升的可能性，真正决定一次转型最终成败的，依然是组织内部成员的思维方式与长期形成的管理习惯，而这也正是本文自始至终反复强调的立论核心。",
      "然而，在高度肯定其核心洞见的同时，也有学者提出一处值得商榷的细节：作者在行文中使用“无非”一词来界定技术作用时，口吻稍显绝对。事实上，新技术本身确实会重塑产业的成本结构，并催生出过去完全不存在的新消费场景。严谨的学术写作固然需要锋锐的洞察，但也不能将复杂的多维因果简化成一句非此即彼的口号，研究范式的转换向来需要多类证据链互相印证支撑。",
      "归根结底，一篇优秀的学术论文并非把结论喊得最响亮，而是把证据边界、反例与研究限度坦荡交代清楚，让同行一眼看清作者哪里已有充分把握、哪里仍待继续深挖。毋庸置疑，田野调查提供了鲜活的现实质感，理论推演则搭建起分析框架，二者相辅相成才构成完整的批判性论证。现实中的人会反复犹豫、会参考邻里选择，也会因孩子教育暂时搁置大宗消费，这些细节恰恰是抽象模型最该修正之处。作者在结尾坦承不同收入阶层的表现差异仍有待商榷，这种坦率非但不会削弱全文分量，反而加深了读者对学术诚信的信赖，因为唯有明确区分已证明部分与尚属推测之处，后来者才能接力推进。他在田野手记里还记录了一个动人细节：前三次登门访谈时，受访家庭始终只给出礼貌而官方的回答；直到第四次顺手帮一户老人修好漏水的水管之后，对方才卸下防备聊起生活里的真实无奈。这提醒所有研究者，一手数据从来不是捡来的，而是靠耐心与信任一点一滴换来的。"
    ],
    "wordCount": 490,
    "glossary": [
      {
        "word": "归根结底",
        "translation": "em última análise"
      },
      {
        "word": "毋庸置疑",
        "translation": "sem dúvida"
      },
      {
        "word": "范式",
        "translation": "paradigma"
      },
      {
        "word": "不可否认",
        "translation": "inquestionavelmente"
      },
      {
        "word": "无非",
        "translation": "nada mais que"
      },
      {
        "word": "立论",
        "translation": "tese; argumentação"
      },
      {
        "word": "田野调查",
        "translation": "pesquisa de campo"
      },
      {
        "word": "有待商榷",
        "translation": "merece discussão"
      }
    ],
    "targetWords": [
      "归根结底",
      "不可否认",
      "无非",
      "立论",
      "范式",
      "田野调查"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "作者的田野调查跟踪了什么对象？",
        "options": [
          "三百名学生",
          "三个城市一百多户家庭",
          "五十家企业",
          "十位专家"
        ],
        "correctIndex": 0,
        "explanation": "文中说在三个城市跟踪一百多户家庭的消费日记。"
      },
      {
        "kind": "inference",
        "prompt": "审稿人建议作者改进什么？",
        "options": [
          "删掉所有结论",
          "更透明地写局限性并补充年龄对照",
          "增加硬件投入",
          "改标题为口号"
        ],
        "correctIndex": 1,
        "explanation": "审稿人建议写清样本局限性并补充不同年龄层对照。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“有待商榷”在这里表示什么？",
        "options": [
          "结论完全正确",
          "说法还需要讨论和核查",
          "不用再研究",
          "证据非常充分"
        ],
        "correctIndex": 1,
        "explanation": "有待商榷是提醒该说法还需要讨论核查。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "如何以田野调查和审慎论证构建学术观点",
          "完全理性人假设的内容",
          "数字化转型的硬件成本",
          "消费日记的具体记录"
        ],
        "correctIndex": 0,
        "explanation": "全文评价论文的调查、局限和批判性论证。"
      }
    ],
    "hintTip": "学术论证要交代证据、局限和反例；归根结底、无非等词不可滥用，以免把复杂问题简化。"
  },
  "zh-c1-8": {
    "title": "领导力与组织文化塑造",
    "titlePt": "Liderança e Construção da Cultura Organizacional",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "战略落地从来不是领导者一个人的独角戏，而是整个组织协同共振的结果。在团队运转过程中，领导者最核心的职责在于把宏大抽象的企业愿景拆解为可衡量的阶段性目标，明确每一阶段的优先级与权责分工，并在关键时刻敢于为团队的创新试错主动兜底。倘若管理者只会反复在大会上慷慨激昂地喊口号，却拿不出配套资源与取舍标准，再动人的愿景也很快会沦为挂在墙上的空洞装饰。",
      "在需求快速迭代的现代市场环境中，传统自上而下的指令式管理往往反应过慢。层层审批的红头文件尚未传达到业务一线，终端客户的偏好与痛点或许早已发生变化。正因如此，越来越多领先企业开始果断推行扁平化沟通架构，减少不必要的汇报层级，鼓励一线员工直接向产品与管理团队反馈客户真实声音，并赋予他们必要的现场快速决策权限。",
      "需要厘清的是，所谓赋能，绝不是管理者把难题与责任顺手推给下属，而是要系统性地给训练、给信息、给清晰的授权边界。试想，一名一线客服代表如果明确知道自己拥有小额退费的直接权限，就无需每遇小事都层层请示主管批准，不仅服务效率大幅提高，客户也会切实感受到被重视与尊重。与之配套的容错机制，则能打消员工的顾虑，保证大家敢于提出新方案，而不必担心一次探索受挫就被全盘否定。",
      "同样，真正的团队凝聚力从来不是靠定期聚餐和团队口号自动生长出来的。它源于管理者每一次对承诺的说到做到，源于遇到棘手危机时领导不推诿、不甩锅的担当，更源于每位成员清楚知道自己的日常工作为何重要。唯有当人们发自内心地相信目标真实可信，也笃信身边同事会在关键节点主动补位时，具备响应力的敏捷组织才会真正诞生，而不仅仅停留在年终汇报的漂亮词藻里。",
      "当然，推行扁平化管理并不等于放弃原则与标准，自上而下的战略大方向依然必须清晰坚定，只是在具体执行路径上给予一线更多灵活性。成熟的管理层会把目标讲透、把权限放实、把最终结果收稳，让企业愿景不仅停留在演示文稿里，而是真正落进每天交付的产品与服务之中。在日常运作层面，领导者还需建立快速反馈闭环：一线员工每天原汁原味记录客户原话，周会只聚焦最突出的三个共性痛点并当场拍板调整流程，倘若某项新办法试行一周后未见成效，便坦率叫停并向团队说明原因。同时，容错机制还必须在制度文档中清晰划出红线，明确哪些探索允许试错、哪些底线绝不可触碰，例如客户隐私与财务数据就绝不能拿来冒险试错。至于组织文化是否真的改变，不能只看换了多少新海报与新口号，而要看半年后的扎实记录：员工建议是否得到实质回应、试错案例是否公开复盘，以及领导临时缺席时团队能否自主做出稳妥判断，只有这些证据都在，别人难以模仿的竞争力才算真正长成。"
    ],
    "wordCount": 500,
    "glossary": [
      {
        "word": "赋能",
        "translation": "empoderar"
      },
      {
        "word": "凝聚力",
        "translation": "coesão"
      },
      {
        "word": "敏捷",
        "translation": "ágil"
      },
      {
        "word": "容错机制",
        "translation": "mecanismo de tolerância ao erro"
      },
      {
        "word": "自上而下",
        "translation": "de cima para baixo"
      },
      {
        "word": "愿景",
        "translation": "visão"
      },
      {
        "word": "扁平化",
        "translation": "achatamento hierárquico"
      },
      {
        "word": "兜底",
        "translation": "assumir a responsabilidade final"
      }
    ],
    "targetWords": [
      "赋能",
      "凝聚力",
      "容错机制",
      "自上而下",
      "愿景",
      "扁平化"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "文中说领导者最核心的职责是什么？",
        "options": [
          "制定宏大口号",
          "把愿景拆解为可衡量阶段目标",
          "减少所有会议",
          "亲自做全部工作"
        ],
        "correctIndex": 1,
        "explanation": "领导者核心职责是把宏大愿景拆解为可衡量阶段目标。"
      },
      {
        "kind": "inference",
        "prompt": "为什么一线员工需要现场决策权限？",
        "options": [
          "因为主管太忙",
          "因为自上而下指令反应太慢，客户需求已变",
          "因为可以随意退费",
          "因为扁平化是口号"
        ],
        "correctIndex": 1,
        "explanation": "快速变化中指令式管理反应过慢，等文件到一线需求已变。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“赋能”在这里指什么？",
        "options": [
          "把责任推给员工",
          "给训练信息和边界，让员工能决策",
          "减少员工权限",
          "只给精神鼓励"
        ],
        "correctIndex": 1,
        "explanation": "赋能是给训练、信息和明确边界，而非推责任。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "领导者如何通过赋能和扁平沟通塑造组织文化",
          "愿景拆解的具体表格",
          "客服如何退还费用",
          "敏捷组织的定义"
        ],
        "correctIndex": 0,
        "explanation": "全文讨论愿景落地、赋能、容错和扁平沟通。"
      }
    ],
    "hintTip": "领导力要把愿景拆成可衡量目标，给一线训练、信息、边界和容错，凝聚力来自说到做到。"
  },
  "zh-c1-9": {
    "title": "媒体专访与公众表达",
    "titlePt": "Entrevistas Midiáticas e Expressão Pública",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "在一场面向媒体的公开专访中，记者开门见山地问道：如何看待主要竞争对手近期高调推出的同类新产品？面对略带火药味的提问，受访者没有急着评价或贬低对方，而是微笑着率先回应道，良性竞争永远是推动整个行业持续进步的催化剂；比起整天紧盯竞争对手的一举一动，团队更关心的还是自家产品是否真正解决了目标用户的核心痛点，能否在长期服务中赢得口碑。",
      "紧接着，记者顺势追问：外界有评论认为贵司在拉美市场的定价策略过于激进，甚至存在赔本赚吆喝的嫌疑，对此作何回应？高管从容致谢后回应道：“感谢您的提问，外界对价格波动的关注完全可以理解。不过，我们的定价并非脱离成本的盲目补贴，而是建立在本地化供应链持续降本增效的坚实基础之上，每一笔投入都有清晰的回报模型与运营效率作为支撑。”",
      "这种回答的高明之处，在于遵循了先接住问题、再给出事实、最后顺势拉回自己核心逻辑的三步节奏。如果受访者一上来就情绪激动地否认“激进”二字，经验丰富的记者只会抓住这一点继续追问细节；相反，倘若只空谈企业情怀而不交代成本底座，读者与投资者也难以信服。真正张弛有度的公众表达，正是在尖锐质疑与温和坦诚之间找到恰当的平衡点。",
      "实际上，在舆论场中保持不卑不亢，并不意味着面对每一个质疑都要剑拔弩张地强硬回击。对于确实存在的历史不足，大可以坦诚承认并说明改进进展；对于因保密或合规原因暂不能公开的数据，则需简洁说明原因而不含糊敷衍。在专业受访中，内在逻辑自洽远比嗓门高、语气硬更有说服力，而那些凝练得体、言简意赅的句子，往往最容易被媒体原样引用并长久留在公众记忆里。",
      "在系统性的专访演练中，媒体顾问常提醒发言人：面对镜头先默想三秒，听清核心问题再从容组织答案，既不要被带有挑衅意味的语气牵着鼻子走，也切忌把竞争对手贬得一无是处。真正的淡定从容，源于对自家产品、运营数据与目标用户的深刻熟悉；准备功夫做足了，面对尖锐追问时逻辑稳、人也就稳，这种底气在高清镜头前很难伪装，记者只要多追问两句，就能分辨受访者是真懂业务还是只背了几句漂亮口号。优秀的受访者总能展现出深入浅出的表达功力，把晦涩的供应链折旧与物流成本，精准翻译成老百姓一听就懂的日常语言，再用简练准确的段落道明立场。演练时老师还会故意抛出一连串带刺的假设，比如“你们是否只会靠低价抢占市场”；此时不必急于辩解，不妨先承认价格确是消费者在意的要素，再自然引向成本优化与服务升级，适度承认事实反而能让后续解释更加可信。倘若遇到引用明显有误的信息，也只需温和更正并给出可供核查的公开来源，从而在公众面前树立起专业、稳健而值得信赖的品牌形象。"
    ],
    "wordCount": 490,
    "glossary": [
      {
        "word": "深入浅出",
        "translation": "profundo e acessível"
      },
      {
        "word": "不卑不亢",
        "translation": "nem arrogante nem submisso"
      },
      {
        "word": "催化剂",
        "translation": "catalisador"
      },
      {
        "word": "张弛有度",
        "translation": "equilíbrio tensão-relaxamento"
      },
      {
        "word": "逻辑自洽",
        "translation": "coerência lógica"
      },
      {
        "word": "言简意赅",
        "translation": "conciso e claro"
      },
      {
        "word": "定价",
        "translation": "precificação"
      },
      {
        "word": "供应链",
        "translation": "cadeia de suprimentos"
      }
    ],
    "targetWords": [
      "不卑不亢",
      "催化剂",
      "张弛有度",
      "逻辑自洽",
      "言简意赅",
      "定价"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "高管对拉美定价激进的质疑如何回应？",
        "options": [
          "承认是盲目补贴",
          "感谢提问并说明基于本地化供应链降本增效",
          "拒绝回答价格问题",
          "指责记者偏见"
        ],
        "correctIndex": 1,
        "explanation": "高管感谢提问，说明定价基于本地供应链降本增效。"
      },
      {
        "kind": "inference",
        "prompt": "为什么受访者先肯定良性竞争再谈自己？",
        "options": [
          "为了转移话题",
          "为了先接住问题再给事实并拉回逻辑",
          "因为不知道产品",
          "因为害怕记者"
        ],
        "correctIndex": 1,
        "explanation": "文中说先接住问题再给事实最后拉回逻辑。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“言简意赅”在这里指什么？",
        "options": [
          "回答非常长",
          "用简洁的话说清意思",
          "只说一个词",
          "使用很多成语"
        ],
        "correctIndex": 1,
        "explanation": "言简意赅的回答会被媒体原样引用，指简洁说清。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "媒体专访中从容应对尖锐提问的方法",
          "竞争对手的产品功能",
          "拉美市场的价格水平",
          "本地化供应链的成本"
        ],
        "correctIndex": 0,
        "explanation": "全文以专访问答为例介绍公众表达的节奏与逻辑。"
      }
    ],
    "hintTip": "专访要先接住问题再给事实，肯定良性竞争，保持不卑不亢和逻辑自洽，答案才能被准确引用。"
  },
  "zh-c1-10": {
    "title": "融会贯通：中巴跨文化桥梁与战略视野",
    "titlePt": "Ponte Intercultural China-Brasil e Visão Estratégica",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "学海无涯，唯有持续精进。从最初对着声调表反复练习四声起伏，到如今能够站在会议室里从容开展商务谈判与深度思想交锋，你已经凭借日复一日的积累，跨越了跨语种学习中最艰难的那道门槛。如果说语言学习的前半程拼的是语音准确度与词汇量积累，那么进入高阶之后，后半程真正考验的则是准确判断语气分寸、理解隐含规则，并在高压谈判下依然保持逻辑清晰与情绪稳定。",
      "作为一名同时精通葡萄牙语与中文的跨文化沟通者，你在现实舞台上所扮演的角色，早已远远超出了单纯的字面语言翻译。放眼未来的中巴经贸合作与前沿科技交流，市场上真正稀缺的并不是只会背诵词典的传话筒，而是既懂本地商业规则与法律习惯、又深谙中国社会文化与人情世故的复合型桥梁人才，唯有这类人才才能把严肃的合同条款与微妙的协作默契同时讲清楚。",
      "人们常谈“互利共赢”，但它从来不是一句挂在嘴边的空洞祝福。在真实项目推进中，它要求参与各方都要踏实算清成本、风险与时间周期，也要求在不可避免的分歧出现时，先锚定共同利益底盘，再理性商谈具体让步方案。看似简单的牵线搭桥工作，实则需要对双方组织的决策机制与审批习惯都了如指掌，否则出于善意的一句提醒，也可能在跨文化传递中被误解为越界干涉。",
      "而“互通有无”则提醒着每一位合作参与者，知识、技术与市场资源本就应当是双向流动的。中国在移动数字支付、智慧物流与供应链整合方面的成熟经验，完全可以与巴西充满活力的农业科技、生态产业及文化创意形成深度互补。真正的跨国连接，绝不是把一边的现成模式生硬照搬给另一边，而是耐心寻找双方团队与制度都能欣然接受的接口，让合作项目稳妥落地。",
      "愿你带着这份日渐扎实的专业自信，在更加广阔的国际舞台上行稳致远。语言学习的终点从来不是一纸冷冰冰的证书，而是能够在关键时刻成为人与人、文化与世界之间可靠的桥梁：既能用对方熟悉的方式讲清己方思路，也能用本土语境妥善解释对方的深层关切。在具体的经贸合作项目一线，若只满足于字面直译，许多关键隐含信息都会在传递途中流失；深谙两边规则的桥梁人才则会提前把最易引发误解的细节摆上桌面，比如交货日期究竟按本地时间还是对方时区计算、付款条件里的账期从开票日还是签收日起算，从而让大家在签字前就化解隐患，而非事后互相指责。更进一步看，时代在变、政策在变，行业里的鲜活词汇也在不断迭代，若只靠几年前学来的谈判套路很快便会跟不上节奏；唯有每年主动回到一线去看真实的项目、真实的工厂与真实的家庭生活，持续精进并刷新自己的案例与表达库，这座桥才能随两岸水位灵活升降，真正成为一座充满生命力的活桥。"
    ],
    "wordCount": 489,
    "glossary": [
      {
        "word": "行稳致远",
        "translation": "avançar com estabilidade e visão"
      },
      {
        "word": "深谙",
        "translation": "conhecer profundamente"
      },
      {
        "word": "牵线搭桥",
        "translation": "fazer ponte; intermediar"
      },
      {
        "word": "经贸合作",
        "translation": "cooperação econômica e comercial"
      },
      {
        "word": "互利共赢",
        "translation": "benefício mútuo"
      },
      {
        "word": "互通有无",
        "translation": "troca complementar de recursos"
      },
      {
        "word": "复合型",
        "translation": "composto; multifacetado"
      },
      {
        "word": "精进",
        "translation": "aperfeiçoar-se"
      }
    ],
    "targetWords": [
      "行稳致远",
      "深谙",
      "牵线搭桥",
      "互利共赢",
      "互通有无",
      "精进"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "文中说真正稀缺的桥梁人才需要同时懂什么？",
        "options": [
          "两种语言的发音",
          "本地商业规则和中国社会文化",
          "合同和人情世故都会讲",
          "农业和数字支付"
        ],
        "correctIndex": 1,
        "explanation": "稀缺人才既懂本地商业规则，又深谙中国社会文化。"
      },
      {
        "kind": "inference",
        "prompt": "作者认为互利共赢具体要求什么？",
        "options": [
          "只表达祝福",
          "算清成本风险时间并先找共同利益",
          "一方完全让步",
          "避免一切分歧"
        ],
        "correctIndex": 1,
        "explanation": "互利共赢要求算清成本风险时间，分歧时先找共同利益。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“牵线搭桥”在这里指什么？",
        "options": [
          "修建真正的桥梁",
          "促成双方连接与合作",
          "翻译合同文件",
          "安排商务旅行"
        ],
        "correctIndex": 1,
        "explanation": "牵线搭桥是促成双方连接合作的工作。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要表达了什么？",
        "options": [
          "跨文化桥梁人才的价值与合作愿景",
          "四声声调的学习方法",
          "中巴贸易的数据",
          "数字支付的技术原理"
        ],
        "correctIndex": 0,
        "explanation": "全文强调桥梁人才懂规则文化并促成互利合作。"
      }
    ],
    "hintTip": "跨文化桥梁不只翻译语言，还要懂商业规则与社会文化，并先找共同利益再谈让步。"
  },
  "zh-v4-c1-1": {
    "title": "危机公关应对",
    "titlePt": "Resposta a Crises de Relações Públicas",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "面对突发的系统故障，企业第一时间发布的致歉声明往往奠定了危机应对的基调。声明明确指出，经技术团队全面排查，本次数据同步延迟系底层架构升级过程中的配置失误所致，全程未涉及任何用户个人隐私泄露。公司对给广大用户造成的困扰深表歉意，目前已全面启用并完善双活容灾机制，同时承诺将在三日内对外公布详细复盘报告，不仅还原完整时间线，还将列明每项整改的负责人与完成节点。",
      "在随后举行的媒体沟通会上，发言人围绕昨日线上系统故障导致部分订单状态异常一事作了进一步通报。事故发生后，公司已于第一时间成立专项应急小组统筹抢修，截至目前全部线上服务均已恢复正常。所有受波及的用户都将获得双倍会员积分及现金券补偿，具体名单由系统依据受影响程度自动生成并分档发放，无需用户提交繁琐申请；一线客服也已统一口径，按先说抢修措施、再讲补偿方案、最后告知复盘发布时间的顺序耐心答疑，避免前后表述不一引发更多猜测。",
      "危机公关的成败，很大程度上取决于黄金窗口期的处置效率。故障发生后的头三个小时处于信息真空期，最容易被各种未经核实的谣言迅速填满。因此，管理层果断在第一小时便发出简短公告，只陈述已核实的事实、已采取的止损行动以及下一次通报的准确时间；第二小时实时更新修复进展，第三小时公布初步技术成因。整个过程中既不夸大进度，也不隐瞒波及范围，更严禁采用避重就轻的措辞回避核心失误或轻易甩锅给第三方网络运营商，企业的公信力正是在这一次次准时坦诚的沟通里重新积攒起来的。",
      "随着事件发酵，舆论质疑逐渐聚焦于核心数据安全，部分用户担忧同步延迟是否意味着账户资料遭到窃取或监听。为彻底打消公众疑虑，公司专门聘请第三方权威安全机构开展独立审计并公开了核查结论，检查范围完整覆盖数据库访问日志、传输加密配置以及近一个月的异常登录记录。技术负责人在现场逐一回应提问，针对每个质疑都给出了可供核查的工单编号与时间戳；财务部门也同步披露了本次补偿发放的总预算与预计到账周期，用真金白银的担当回击了公司只想敷衍过关的质疑。",
      "从内部治理的复盘视角审视，这场危机同样暴露出研发与运维流程中的多处短板：测试环境与真实生产环境差异过大、灰度发布比例设置过高，以及团队太久没有开展实战化的回滚演练。痛定思痛之后，公司明确规定日后所有底层架构变更均须严格执行分阶段灰度放量，并在上线前备妥一键回滚包；值班工程师每周还须在会议室组织一次极端故障推演，把最坏的突发情形预先演练一遍。一纸诚恳的致歉声明只是挽回信任的起点，真正让用户重新安心并认可品牌的，是随后每一项整改承诺都按既定节点兑现，并在复盘报告中公开接受社会与媒体的长期检验。"
    ],
    "wordCount": 506,
    "glossary": [
      {
        "word": "公信力",
        "translation": "credibilidade pública"
      },
      {
        "word": "避重就轻",
        "translation": "evitar o essencial"
      },
      {
        "word": "补偿",
        "translation": "compensação"
      },
      {
        "word": "窗口期",
        "translation": "janela de oportunidade"
      },
      {
        "word": "致歉声明",
        "translation": "declaração de desculpas"
      },
      {
        "word": "舆论",
        "translation": "opinião pública"
      },
      {
        "word": "复盘",
        "translation": "revisão pós-incidente"
      },
      {
        "word": "容灾",
        "translation": "recuperação de desastres"
      }
    ],
    "targetWords": [
      "公信力",
      "窗口期",
      "致歉声明",
      "复盘",
      "舆论",
      "避重就轻"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "致歉声明说数据同步延迟的原因是什么？",
        "options": [
          "用户隐私被泄露",
          "底层架构升级配置失误",
          "网络运营商故障",
          "订单数量突然增加"
        ],
        "correctIndex": 1,
        "explanation": "声明说系底层架构升级配置失误所致，与隐私泄露无关。"
      },
      {
        "kind": "inference",
        "prompt": "为什么公司要在故障后第一小时就发公告？",
        "options": [
          "为了宣传新功能",
          "为了在信息真空时给出已知事实、避免谣言填补",
          "为了提高股价",
          "为了推迟补偿"
        ],
        "correctIndex": 1,
        "explanation": "窗口期处理关键，头三小时信息真空最易被谣言填满。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“避重就轻”在这里指什么？",
        "options": [
          "认真说明核心问题",
          "回避重要问题只谈轻松部分",
          "快速完成整改",
          "公开全部数据"
        ],
        "correctIndex": 1,
        "explanation": "文中要求不能避重就轻地回避核心问题。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "公司如何透明处理系统故障危机",
          "双活容灾的技术原理",
          "现金券如何发放",
          "第三方机构如何做安全检查"
        ],
        "correctIndex": 0,
        "explanation": "全文讲述致歉、通报、补偿和整改挽回信任的过程。"
      }
    ],
    "hintTip": "危机公关要抓住窗口期：先报已知事实和下一步时间，再公布根源、补偿与可验证的整改项。"
  },
  "zh-v4-c1-2": {
    "title": "宏观经济简报",
    "titlePt": "Briefing Macroeconômico",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "最新季度宏观经济研报显示，二季度国内服务业消费延续了稳步回暖的良好势头，增长动能主要集中在餐饮、文旅以及各类线上生活服务三大板块，其中文旅板块反弹最为抢眼，但同时也最容易受到极端天气与节假日分布的短期扰动。然而，部分上游大宗商品价格持续处于高位宽幅震荡区间，对中下游制造企业的利润空间形成了明显挤压。在此背景下，持续推进结构性改革与财政精准发力，依然是稳增长的关键抓手。",
      "在向董事会提交的专题简报中，管理层重点梳理了当前全球经营环境的三大核心特征：第一，主要经济体基准利率仍处高位，企业整体融资成本在短期内难以下降；第二，区域化供应链重构进程明显提速，近岸外包与本地配套趋势愈发突出；第三，居民消费分层现象继续加深，高端品质服务表现出较强韧性，而大众消费市场则更加看重性价比。基于上述判断，报告建议明年资本开支保持审慎稳健，优先投向能够快速回收成本的技改项目，而非盲目新建大规模厂房，并按季度复核汇率与大宗商品对利润的敏感性。",
      "由此可见，今年的外部经营环境并非非黑即白的单向好或坏，而是呈现出深刻的结构分化格局：有的新兴赛道订单已经排到了明年年中，有的传统行业却还在为日常房租与现金流发愁。所谓的政策精准发力，就是要把有限的财政与信贷资源精准滴灌到最急需的环节，例如专项支持中小企业开展数字化改造，或帮助出口型企业完善汇率风险对冲。总而言之，稳增长不能指望单一的大水漫灌式刺激，而要依靠一系列小而准的政策组合拳。听取汇报后，董事们随即要求财务部将这三条主线浓缩为一页核心看板，每月定期更新关键指标，以便尽早捕捉趋势拐点。",
      "站在企业风险管理的实战角度来看，“未雨绸缪”四个字在今年的复杂行情下显得尤其实在。原材料报价几乎一天一个样子，国际海运费用也时高时低，企业如果此前既没有锁定一部分基础采购量，也没有提前搭建替代供应商名单，全年的经营利润就只能被动看天吃饭。更为稳妥的策略，是将供应链人为划分为核心层与备用层：核心供应商负责保障主力产品的品质稳定，备用供应商则在关键时刻兜底供应连续性；同时合理搭配期货套保与长期供货协议，平抑部分原料价格波动，让管理层在面对客户议价时手握底气。",
      "最后需要提醒各位决策者的是，一份高质量的宏观经济简报，其真正价值从来不在于猜测明天市场指数的涨跌，而在于帮助管理者看清结构演变——究竟谁在受益、谁在承压、下一步资金应当流向何方。如果只盯着宏观总量指标，很容易产生全盘向好的错觉，落到具体业务部门却可能冷暖悬殊。因此，唯有将服务业、制造业与出口三条线拆开研判，把高端与大众市场分层观察，并主动把货币政策动向翻译成可执行动作——例如利率下调窗口期评估提前还贷或重新定价、流动性收紧阶段适度缩短客户账期——简报才能真正转化为指导采购与投资决策的实战指南。"
    ],
    "wordCount": 527,
    "glossary": [
      {
        "word": "宏观经济",
        "translation": "macroeconomia"
      },
      {
        "word": "流动性",
        "translation": "liquidez"
      },
      {
        "word": "未雨绸缪",
        "translation": "prevenir-se com antecedência"
      },
      {
        "word": "由此可见",
        "translation": "disso se vê que"
      },
      {
        "word": "货币政策",
        "translation": "política monetária"
      },
      {
        "word": "总而言之",
        "translation": "em suma"
      },
      {
        "word": "大宗商品",
        "translation": "commodities"
      },
      {
        "word": "结构性改革",
        "translation": "reforma estrutural"
      }
    ],
    "targetWords": [
      "宏观经济",
      "未雨绸缪",
      "由此可见",
      "总而言之",
      "大宗商品",
      "货币政策"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "简报给明年资本开支的建议是什么？",
        "options": [
          "大规模新建厂房",
          "保持审慎稳健，优先快速回收成本的改造",
          "全部用于还债",
          "暂停一切投资"
        ],
        "correctIndex": 1,
        "explanation": "建议资本开支保持审慎稳健，优先投向快速回收成本的改造。"
      },
      {
        "kind": "inference",
        "prompt": "为什么作者说今年是结构分化的一年？",
        "options": [
          "所有行业都一样好",
          "有行业订单排到明年，有行业为房租发愁",
          "消费完全停止",
          "利率降到零"
        ],
        "correctIndex": 1,
        "explanation": "文中说有些行业订单排到明年，有些行业却为房租发愁。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“由此可见”在这里起什么作用？",
        "options": [
          "表示时间很短",
          "由前面的事实推出结论",
          "表示疑问",
          "引用他人观点"
        ],
        "correctIndex": 1,
        "explanation": "由分化事实推出判断，所以用由此可见引出结论。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "如何用结构视角做宏观简报并指导经营决策",
          "服务业消费的分类",
          "大宗商品的价格走势",
          "董事会的会议流程"
        ],
        "correctIndex": 0,
        "explanation": "全文以简报形式分析宏观环境、风险和资本开支建议。"
      }
    ],
    "hintTip": "宏观简报要分结构看：服务与制造、高端与大众、短期波动与长期趋势不能混为一谈。"
  },
  "zh-v4-c1-3": {
    "title": "商业合同条款",
    "titlePt": "Cláusulas de Contratos Comerciais",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "在跨企业技术合作协议的起草过程中，知识产权条款往往是谈判桌上拉锯最久的核心章节。例如第8.2条通常明确约定，双方各自在合作启动前独立拥有的背景知识产权，在合作期间及结束后仍归原所有权方独占；而基于本项目联合研发所产生的衍生专利，则由双方严格按照实际出资与技术贡献比例共有。若某些研发贡献在客观上难以精确量化，双方更应在合同附件中提前敲定评估方法与第三方专家认定流程，切忌等到产品上市获利后再行争论谁的功劳更大。",
      "关于第十一条的违约赔偿上限，我方在审阅草案后建议将其修改为“不超过本合同已实际支付金额的百分之一百”，同时在条款中明确将间接损失与预期利润损失排除在赔偿范围之外。设定这一上限绝非为了在履约时逃避责任，而是为了让合作双方在落笔签字之前就能精确算清各自需要承担的最大风险敞口。无论是银行评估企业授信额度，还是保险公司设计商业履约险方案，都高度依赖这一明确的边界数字；倘若合同草率写上“承担全部损失且不设上限”，绝大多数企业的财务部门根本不敢批准签署。",
      "谈及不可抗力条款时，除了列举地震、洪水、战争或政府禁令等常见情形外，还必须写清受影响方的及时通知义务与积极减损义务。一旦上述意外发生，受阻一方必须在合理期限内正式通知对方并提交权威证明文件，同时竭尽所能采取合理补救措施以缩小损失，而不能因为触发了不可抗力便消极躺平、全面停摆。此外，协议还应界定何种事件不构成不可抗力，例如常规的市场价格上涨或汇率剧烈波动均属于正常商业风险，若将其纳入免责范围，合同便会彻底丧失严肃的约束力。",
      "在保障交易安全方面，履约担保的实现方式十分灵活多样，既可以要求承建方提供银行保函，也可以通过里程碑阶段付款或保留一定比例尾款待最终验收通过后再行支付来实现。至于同样关键的管辖权条款，则直接决定了未来发生争议时该去哪里解决——究竟是选择高效保密的商事仲裁还是公开审理的法院诉讼，具体落在哪座城市、哪家机构。这些前置安排会直接影响维权的时间与金钱成本，因此谈判团队绝不能只盯着报价高低，还必须把验收标准、违约金计算公式与争议解决机制一并谈清。",
      "经验丰富的商务谈判团队，通常会把整份合同的条款按风险等级拆分处置。像知识产权归属、赔偿上限与管辖权这类高风险条款，必须由法务与财务团队联手逐字把关；而诸如例会频率、文件交付格式等低风险操作条款，则可放心交给一线业务人员先行起草，从而把宝贵精力精准投入最关键的环节。行文中还应留意“予以”这类书面语的规范搭配，例如“甲方予以书面批准”“乙方予以积极配合”。此外，合同终止条款同样要区分清楚：哪些情形允许提前解除且互不承担违约金，哪些单方终止必须提前书面通知并结清已发生的实际费用，把退场规则写透，合作方能行稳致远。"
    ],
    "wordCount": 518,
    "glossary": [
      {
        "word": "不可抗力",
        "translation": "força maior"
      },
      {
        "word": "履约",
        "translation": "cumprir contrato"
      },
      {
        "word": "管辖权",
        "translation": "jurisdição"
      },
      {
        "word": "予以",
        "translation": "conceder; aplicar (formal)"
      },
      {
        "word": "终止",
        "translation": "rescindir; terminar"
      },
      {
        "word": "违约",
        "translation": "violar contrato"
      },
      {
        "word": "赔偿",
        "translation": "indenização"
      },
      {
        "word": "知识产权",
        "translation": "propriedade intelectual"
      }
    ],
    "targetWords": [
      "不可抗力",
      "履约",
      "管辖权",
      "违约",
      "赔偿",
      "知识产权"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "衍生专利按什么原则共有？",
        "options": [
          "全部归一方",
          "按出资及技术贡献比例共有",
          "国家所有",
          "免费公开"
        ],
        "correctIndex": 1,
        "explanation": "条款说衍生专利由双方按出资及技术贡献比例共有。"
      },
      {
        "kind": "inference",
        "prompt": "为什么赔偿上限要提前写清？",
        "options": [
          "为了少赔钱给对方",
          "为了让双方和银行保险能算清最大风险",
          "为了取消赔偿",
          "为了延长合同"
        ],
        "correctIndex": 1,
        "explanation": "上限让双方、银行授信和保险都能算清最大风险。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“管辖权”在这里指什么？",
        "options": [
          "公司管理权限",
          "纠纷由哪个机构在何地处理",
          "产品销售区域",
          "员工考勤制度"
        ],
        "correctIndex": 1,
        "explanation": "管辖权决定纠纷去哪里用仲裁还是诉讼解决。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "商业合同核心条款的谈判要点",
          "衍生专利的申请流程",
          "银行保函的办理方法",
          "不可抗力的历史案例"
        ],
        "correctIndex": 0,
        "explanation": "全文说明知识产权、赔偿上限和管辖等条款。"
      }
    ],
    "hintTip": "合同谈判要把知识产权共有、赔偿上限、不可抗力通知和管辖机制写清，并按风险分级审核。"
  },
  "zh-v4-c1-4": {
    "title": "学术论文同行评审",
    "titlePt": "Revisão por Pares de Artigos Acadêmicos",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "在国际期刊的投稿流程中，一份客观细致的评审意见往往决定着稿件的命运。本次收到的审稿结论为“小修”，审稿专家明确肯定作者对第一轮评审意见的回应相当充分，认为文中补充的安慰剂检验设计巧妙，有效排除了潜在混杂因素的干扰，从而大幅增强了因果推断的可信度。同时，编辑部建议作者统一全文所有图表中的计量单位，并适当精简引言部分略显冗长的重复文献罗列，让读者能够更快抓住本文的核心问题意识与方法创新，而不被前几页繁杂的背景铺陈拖住阅读节奏。",
      "从全文结构与学术规范来评价，这无疑是一篇逻辑主线清晰、文献综述扎实的规范研究。然而，另一位审稿人在细分环节指出了不容忽视的瑕疵：在关键的实验二中，对照组样本量明显偏小，且作者在正文与附录中均未交代极端异常值的具体剔除标准。如果这两个方法细节不向学界交代清楚，同行读者便无法判断核心结论的稳健性是否真正成立，更无法在后续的独立研究中复现该实验结果。基于这一严谨考量，该审稿人建议对实验二作大修处理后再重新送审，而非仓促直接接收。",
      "在整份修改稿里，稳健性检验部分的系统补充是最受审稿专家一致好评的亮点。作者不仅主动更换了计量回归模型，还尝试采用多种替代性指标重新定义核心解释变量，并将每一次参数调整后的回归系数与显著性变化完整列示于论文附录之中。这种高度透明的呈现方式，让审稿人能够确信论文结论并非依靠“挑选好看结果”的选择性报告拼凑而成。同行评审制度的真正意义正在于此——它并非故意给研究者挑刺设障，而是协助作者把脆弱的证据链彻底补全，使最终发表的版本经得起学界长久引用与检验。",
      "当然，同行评审的意见也并非字字句句皆为不可挑战的铁律，其中有时同样存在需要理性商榷之处。比如有一位审稿人建议作者额外采集一套全新的跨年度数据集来扩展样本量，但作者团队在回复中诚恳说明，原有微观数据的采集成本极高，且受限于当初的伦理审批范围，客观上不允许事后随意扩大受访人群。在此种现实约束下，按规范补充详细的样本局限性说明与敏感性分析，远比强行扩充异质样本更加科学务实。对于这类有待商榷的建议，作者完全可以在回复信中逐条给出文献支撑与合理说明，而不必盲从迎合。",
      "放眼严谨的学术发表规范，统一计量单位、删去冗余文献或修正图表标题看似琐碎小事，恰恰决定了一篇论文是否像一件经得起放大镜检验的精密成品。文中的佐证材料必须详实齐备，原始数据与测算代码应当保持可追溯，文献引用务必核对至具体页码。而在撰写审稿回复信时，作者真正需要逐条驳斥的，是那些与实证数据明显不符的臆测；例如面对“结果可能源于样本选择偏差”的质疑，最有力的方式是直接调出附录里的分层回归结果与替代模型进行回应，而非情绪化地争辩或仅敷衍写下“已按意见修改”四个字了事。"
    ],
    "wordCount": 520,
    "glossary": [
      {
        "word": "佐证",
        "translation": "comprovar; evidência"
      },
      {
        "word": "有待商榷",
        "translation": "merece discussão"
      },
      {
        "word": "稳健性",
        "translation": "robustez"
      },
      {
        "word": "同行评审",
        "translation": "revisão por pares"
      },
      {
        "word": "样本量",
        "translation": "tamanho amostral"
      },
      {
        "word": "驳斥",
        "translation": "refutar"
      },
      {
        "word": "混杂因素",
        "translation": "fatores de confusão"
      },
      {
        "word": "安慰剂检验",
        "translation": "teste placebo"
      }
    ],
    "targetWords": [
      "佐证",
      "稳健性",
      "同行评审",
      "样本量",
      "混杂因素",
      "有待商榷"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "审稿结论对这篇论文的判断是什么？",
        "options": [
          "直接拒稿",
          "小修，补充检验有效，建议统一单位精简文献",
          "立即接收发表",
          "大修后重新送审（指实验二问题）"
        ],
        "correctIndex": 1,
        "explanation": "审稿结论为小修，肯定补充检验并建议统一计量单位。"
      },
      {
        "kind": "inference",
        "prompt": "为什么建议对实验二作大修？",
        "options": [
          "因为样本量偏小且剔除标准未说明",
          "因为文献综述太长",
          "因为图表太多",
          "因为作者没有回复"
        ],
        "correctIndex": 0,
        "explanation": "实验二对照组样本偏小且未说明异常值剔除标准。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“佐证”在这里指什么？",
        "options": [
          "删除数据",
          "用额外证据支持结论",
          "增加样本量",
          "修改图表标题"
        ],
        "correctIndex": 1,
        "explanation": "补充检验和附录系数变化为结论提供佐证。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "同行评审如何评估稳健性并提出修改建议",
          "安慰剂检验的原理",
          "文献综述的写法",
          "样本量的计算公式"
        ],
        "correctIndex": 0,
        "explanation": "全文以审稿意见说明评审标准和修改要求。"
      }
    ],
    "hintTip": "同行评审看证据链是否完整：样本、剔除标准和稳健性检验要透明，格式细节也要统一。"
  },
  "zh-v4-c1-5": {
    "title": "公共政策辩论",
    "titlePt": "Debate de Políticas Públicas",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "在日前召开的城市民生听证会上，与会代表围绕高龄独居老人居家养老难题形成了初步共识。大家普遍注意到，如果单纯依赖政府向老人发放现金补贴，虽然看似赋予了家庭较高的消费灵活性，但在当前许多老旧小区，专业上门护理服务的有效供给依然严重短缺。为此，多位代表联合建议推行“政府服务券加社区嵌入式护理站”的组合模式，既让老人能够就近享受到稳定的助餐、助浴与康复训练服务，也帮助常年奔波的子女在职场工作与家庭照护之间重新找到喘息的平衡点。",
      "不过，这一方案在论证伊始就引发过不小的争议。支持现金直补的一方认为，把钱直接打进老人账户最为省事，家庭可以自主决定聘请私人护工或购置护理器材；反对者则尖锐指出，倘若社区周边根本没有合格的服务队伍与照护网点，现金发出去也找不到可靠的人来用，这种治标不治本的补贴终究只能缓解一时焦虑。另一方代表也顺势提醒，新建社区护理服务远非发几张服务券就能自动运转，背后离不开长期的护理员专业培训、服务质量考核以及必要的夜间应急值班体系。",
      "同样激烈的公共政策辩论也出现在城市中心区拥堵费的议题上。正方代表坚信，在特大城市核心路段全面实行工作日拥堵费，能够立竿见影地缓解高峰期交通瘫痪，因为经济杠杆的调节会促使一部分非刚需驾车出行者改乘地铁或主动错峰。反方代表则毫不客气地指出，倘若不同步大幅加密远郊区县通往市中心的公共交通班次与接驳微循环，仓促征收拥堵费只会沦为变相加重普通工薪通勤者负担的惩罚性收费——在公共决策中，公平性账本必须先算清，然后才能谈运行效率。",
      "听证会最后，主持人作出深刻总结：任何一场成熟的公共政策辩论，最忌讳的是只大谈改革初衷却回避现实代价，也忌讳仅仅因为存在局部代价便全盘否定改革。每一项公共方案在落地前，都必须坦诚回答三个核心问题：究竟谁从中受益、谁来承担转轨成本、是否存在可行的替代路径。试想，倘若政策初衷再美好，最后却让抗风险能力最弱的群体率先付出代价，这样的制度安排又岂能长久站稳脚跟？真正可靠的长效机制，从来不是靠一纸表态文件，而是靠扎实的试点数据与公开透明的制度设计逐步立起来的。",
      "散会之前，各方达成折中而务实的推进方案：先在两个不同特征的社区试点嵌入式护理站，并定期公开服务定价、服务人次、平均等待时长与家属满意度；交通部门则承诺先行加密郊区接驳班次，再根据客流变化重新评估拥堵费的时间表。真正的兼顾绝不是各让一步和稀泥，而是把养老保障与城市通行放在同一套公共治理框架下，用可核查的数据验证效果、决定退留。倘若试点只做表面文章而不真正服务老人，很快就会流于形式，岂非白白耗费了财政资金又透支了公众信任？此外，评估时还须警惕老旧社区与新建小区之间的结构差异，切忌只凭一个笼统的平均数字便草率决定全市推广。"
    ],
    "wordCount": 522,
    "glossary": [
      {
        "word": "治标不治本",
        "translation": "tratar sintomas, não a causa"
      },
      {
        "word": "初衷",
        "translation": "intenção original"
      },
      {
        "word": "流于形式",
        "translation": "virar mera formalidade"
      },
      {
        "word": "长效机制",
        "translation": "mecanismo de longo prazo"
      },
      {
        "word": "岂非",
        "translation": "não seria...? (retórico)"
      },
      {
        "word": "兼顾",
        "translation": "levar em conta ambos"
      },
      {
        "word": "补贴",
        "translation": "subsídio"
      },
      {
        "word": "供给",
        "translation": "oferta"
      }
    ],
    "targetWords": [
      "治标不治本",
      "初衷",
      "长效机制",
      "兼顾",
      "补贴",
      "供给"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "听证会针对高龄老人建议的组合模式是什么？",
        "options": [
          "只发现金补贴",
          "服务券加社区嵌入式护理站",
          "建设大型养老院",
          "让家属完全负责"
        ],
        "correctIndex": 1,
        "explanation": "代表建议采取服务券加社区嵌入式护理站的组合模式。"
      },
      {
        "kind": "inference",
        "prompt": "反方反对拥堵费的核心理由是什么？",
        "options": [
          "收费太低",
          "不同步增加郊区公交会变相增加普通通勤者负担",
          "地铁太拥挤",
          "城市不堵了"
        ],
        "correctIndex": 0,
        "explanation": "反方指出若不同步加密郊区公交，拥堵费只是增加负担。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“治标不治本”在这里形容什么？",
        "options": [
          "长期有效的制度",
          "只缓解表面、不解决根源的做法",
          "公平的收费",
          "社区护理站"
        ],
        "correctIndex": 1,
        "explanation": "单纯现金补贴只治标不治本，就是只缓解表面。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "公共政策辩论中效率与公平如何权衡",
          "养老服务的具体价格",
          "拥堵费的收费标准",
          "听证会的参加名单"
        ],
        "correctIndex": 0,
        "explanation": "全文通过养老和拥堵费两个议题讨论政策辩论。"
      }
    ],
    "hintTip": "政策辩论要回答谁受益、谁承担和替代路径；先试点并公开数据，避免只治标不治本。"
  },
  "zh-v4-c1-6": {
    "title": "网络安全治理",
    "titlePt": "Governança de Segurança Cibernética",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "根据最新颁布的数据安全管理办法，所有涉及个人生物识别信息以及跨境传输的业务系统，必须每半年开展一次独立安全评估，并对核心数据库实施动态脱敏处理。评估不再是企业内部填写一份自查表就能应付过关，而是必须聘请具备资质的第三方机构进场，逐项核查权限配置、操作日志与容灾备份。只有通过独立审计，系统才能继续承载敏感业务，这从源头上堵住了“既当运动员又当裁判员”的治理盲区，也让数据安全责任真正落到具体团队身上。",
      "在近期的一次例行渗透测试中，安全团队发现某个第三方外包接口存在未授权访问漏洞。应急响应小组立即启动预案，在两小时内完成了代码热修复，并强制轮换了全部生产环境密钥；与此同时，团队对涉事期间的访问日志进行了全量审计，逐条排查是否存在异常导出或越权查询。尽管这次快速处置印证了应急流程的成熟，但也暴露出一个不可忽视的隐患：业务部门在外包接口上线前的安全审核还不够细致，对调用权限的边界缺少前置校验。",
      "零信任架构的核心原则是“默认不信任，始终要验证”，也就是说，每一次访问请求都必须重新核验身份凭证、终端设备状态以及操作行为特征。过去员工只要连入公司内网，就能畅通无阻地访问多个内部系统；而在新架构下，即便身处办公区，访问每一个核心应用也必须经过二次认证与最小权限校验。另一方面，数据主权原则要求重要数据必须优先存储在境内节点，任何跨境传输都须事先经过合规审批，并留下完整、可追溯的传输记录。",
      "“防微杜渐”在网络安全治理中绝非一句空话。一个看似不起眼的小漏洞，如果未能及时修补，很快就会被自动化扫描工具批量探测到；某个未授权接口更可能在短短数小时内遭到恶意利用。为此，团队建立了严格的漏洞分级治理制度：高危漏洞必须在两小时内完成修复，中危漏洞须在一周内解决，低危漏洞则纳入月度优化计划。每一项整改都必须明确指定负责人，并附上复测通过的验证截图，绝不允许只填写“已处理”三个字就草草结案。",
      "正因如此，如今的合规报告越来越像一份可随时核查的工程清单，而非流于形式的宣传材料。哪套系统刚刚通过评估、哪项隐患仍在整改、哪些字段已经完成脱敏、哪些跨境申请还在等待审批，全都必须标明时间节点与责任人。管理层每季度都会专题审阅未关闭的高危项，若发现长期停滞不前，便会果断暂停相关业务上线，以此倒逼团队把安全做到结果层面。具体到密钥管理，只要某把密钥曾被外包人员接触，就须立即生成新密钥，并要求所有调用方在一小时内完成切换；切换后还要用旧密钥执行反向测试，确认彻底无法通过验证后方能闭环。此外，每年的第三方复查还会随机抽检已关闭的漏洞，核实其是否真正根除，防止问题换个位置再次冒头。"
    ],
    "wordCount": 497,
    "glossary": [
      {
        "word": "防微杜渐",
        "translation": "prevenir desde o início"
      },
      {
        "word": "脱敏",
        "translation": "mascaramento de dados"
      },
      {
        "word": "零信任",
        "translation": "confiança zero"
      },
      {
        "word": "数据主权",
        "translation": "soberania de dados"
      },
      {
        "word": "漏洞",
        "translation": "vulnerabilidade"
      },
      {
        "word": "渗透测试",
        "translation": "teste de penetração"
      },
      {
        "word": "审计",
        "translation": "auditoria"
      },
      {
        "word": "轮换密钥",
        "translation": "rotação de chaves"
      }
    ],
    "targetWords": [
      "防微杜渐",
      "脱敏",
      "零信任",
      "数据主权",
      "漏洞",
      "渗透测试"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "涉及生物识别信息的系统要多久做独立安全评估？",
        "options": [
          "每年一次",
          "每半年一次",
          "每季度一次",
          "每两年一次"
        ],
        "correctIndex": 1,
        "explanation": "办法要求每半年开展一次独立安全评估。"
      },
      {
        "kind": "inference",
        "prompt": "外包接口漏洞后团队两小时内做了什么？",
        "options": [
          "关闭所有业务",
          "完成热修复、轮换密钥并全量审计日志",
          "通知客户退款",
          "更换办公地点"
        ],
        "correctIndex": 1,
        "explanation": "团队两小时完成热修复，强制轮换密钥并审计日志。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“零信任”在这里指什么？",
        "options": [
          "不相信任何同事",
          "每次访问都验证身份设备行为",
          "不用密码登录",
          "拒绝所有外部系统"
        ],
        "correctIndex": 1,
        "explanation": "零信任默认不信任，每次访问都要验证身份设备行为。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "网络安全治理中评估、零信任与漏洞处置",
          "生物识别技术原理",
          "外包接口的开发流程",
          "密钥轮换的操作步骤"
        ],
        "correctIndex": 0,
        "explanation": "全文介绍安全评估、渗透测试和分级漏洞治理。"
      }
    ],
    "hintTip": "安全治理要定期独立评估、动态脱敏，并按危险等级限时修复漏洞；合规报告必须可核查。"
  },
  "zh-v4-c1-7": {
    "title": "修辞与成语精准运用",
    "titlePt": "Uso Preciso de Retórica e Chengyu",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "排比与对偶历来是汉语修辞中的瑰宝，运用得当便能令文章气韵生动、层次分明。例如，“制度建设如筑堤坝，技术防护似设关卡，公众教育若培沃土”，这三句话句式匀称、意象精准，既显著增强了语言的语势，又条理清晰地阐释了系统治理的三重维度。当读者在阅读中遇到这样一组相互呼应的平行短语时，无需反复回看，就能迅速抓住全段最核心的三个支柱，记忆效果往往事半功倍。",
      "许多高阶学习者在写作中偏爱使用成语，却常常忽略了词语背后的感情色彩。譬如，“弹冠相庆”表面上看似喜气洋洋，实则典出古籍，多用于贬义语境，形容坏人得势或准备上台时相互庆贺；而“集思广益”才是真正用于褒奖团队发扬民主、汇集众人智慧的佳词。两个成语若仅看字面，似乎都带着某种热烈的氛围，可一旦误用在不相称的场合，整篇文章就会显得格格不入，甚至招致读者的误解。因此，动笔之前务必查清成语的出处与褒贬色彩，切忌望文生义。",
      "恰如其分的比喻不仅考验语言积累，更需要写作者对具体场景有敏锐的判断力。制度之所以像堤坝，是因为它重在长期拦截系统性风险；技术之所以像关卡，是因为它能够精准识别并筛选每一次进出；教育之所以像沃土，是因为它能润物无声地滋养良好习惯。只要喻体与本体逻辑契合，三个分句之间便能互相支撑、彼此照亮；反之，如果一味追求句式工整，却把毫无关联的意象硬凑在一起，排比就会沦为空洞乏味的口号，听众听后很难留下任何印象。",
      "“画龙点睛”的写作技法，还提醒我们在撰写长文时要有意识地设计节奏，把最有分量的一句话留到关键位置。前文可以先用事例铺垫，再辅以排比与翔实数据层层推进；待情感与逻辑都蓄势充分之后，再用一句简短而笃定的判断收束全篇。如果这句核心判断出现得过早，读者尚未进入语境，便会觉得突兀生硬；若拖到毫无铺陈的尾声才勉强抛出，又难免失之迟缓。可见，句子的位置安排本身就是修辞艺术的重要一环，需要结合读者的阅读节奏反复打磨、细致推敲。",
      "想要真正掌握修辞之道，最有效的训练并不是死记硬背例句，而是持续修改自己的文稿。试着把一段平铺直叙的说明文字改写为带有排比节奏的段落，再把一个感情色彩偏差的成语替换为贴合语境的说法，每次修改后都对照原稿仔细体会：究竟是哪些调整让逻辑更清晰，又是哪些雕琢反而显得矫揉造作？与此同时，还要格外警惕“望文生义”的常见陷阱，许多成语经过长期流变，字面与本义之间早已出现微妙差异，比如“空穴来风”如今常被误用作确有依据的消息，而在原初语境中却往往指向传言或臆测。唯有在每次落笔前多问一句“这个词的褒贬与场景是否恰如其分”，必要时及时查阅权威词典并对照例句，才能让修辞从浮华的装饰真正化为说服他人的力量。"
    ],
    "wordCount": 492,
    "glossary": [
      {
        "word": "画龙点睛",
        "translation": "toque final essencial"
      },
      {
        "word": "望文生义",
        "translation": "interpretar literalmente"
      },
      {
        "word": "集思广益",
        "translation": "reunir ideias de todos"
      },
      {
        "word": "排比",
        "translation": "paralelismo"
      },
      {
        "word": "褒贬色彩",
        "translation": "conotação positiva/negativa"
      },
      {
        "word": "恰如其分",
        "translation": "apropriado; preciso"
      },
      {
        "word": "对偶",
        "translation": "antítese"
      },
      {
        "word": "语势",
        "translation": "força retórica"
      }
    ],
    "targetWords": [
      "画龙点睛",
      "集思广益",
      "排比",
      "褒贬色彩",
      "恰如其分",
      "语势"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "文中制度建设、技术防护、公众教育各比喻成了什么？",
        "options": [
          "堤坝、关卡、沃土",
          "大桥、城墙、学校",
          "河流、森林、太阳",
          "机器、钥匙、书本"
        ],
        "correctIndex": 0,
        "explanation": "例子说制度如筑堤坝，技术似设关卡，教育若培沃土。"
      },
      {
        "kind": "inference",
        "prompt": "为什么弹冠相庆不能随便用在好事上？",
        "options": [
          "因为它太少见",
          "因为它多用于形容坏人准备上台，带贬义色彩",
          "因为读者不认识",
          "因为它太长"
        ],
        "correctIndex": 1,
        "explanation": "弹冠相庆实则多用于坏人准备上台，感情色彩不对。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“恰如其分”在这里夸奖什么？",
        "options": [
          "句子很长",
          "比喻贴切、用法合适",
          "声音很大",
          "成语很多"
        ],
        "correctIndex": 1,
        "explanation": "比喻贴切、用词合适就是恰如其分。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "排比和成语色彩的准确使用",
          "堤坝关卡的比喻来源",
          "集思广益的故事",
          "正式写作的格式"
        ],
        "correctIndex": 0,
        "explanation": "全文说明排比、对偶和成语感情色彩的运用。"
      }
    ],
    "hintTip": "修辞要看感情色彩和场景匹配：排比要结构匀称、比喻贴切，成语先查褒贬再用。"
  },
  "zh-v4-c1-8": {
    "title": "外交谈判技巧",
    "titlePt": "Técnicas de Negociação Diplomática",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "在严谨的外交文本中，每一个措辞的细微差别往往都承载着深意。例如，“坦诚深入地交换了意见”通常暗示双方在某些核心议题上仍存在分歧，但均保持了克制且富有建设性的沟通；而“达成广泛共识”则明确表明双方立场高度契合，已在关键方向上实现对齐。这一字之差绝非临时起意，其背后往往经历了数轮逐字斟酌与反复推敲，每一个表达都是谈判桌前权衡利弊后得出的精确结果。",
      "在双边经贸磋商的正式发言中，代表通常会以稳重而克制的口吻阐明主张：“尊敬的团长阁下，我方充分理解贵国在产业保护方面的合理关切。不过，倘若现行关税壁垒长期维持高位，双方消费者与供应链上下游企业都将蒙受不必要的损失。为此，我方建议分五年逐步下调相关税率，并在每年年初公布年度调整清单，以便两国企业提前统筹订单与长期投资。”这种表述既照顾了对方的敏感点，又把己方诉求转化为可落地的路线图。",
      "在复杂的磋商场合，“不卑不亢”具体体现为语气沉稳、立场清晰、有理有据。成熟的谈判者会先承认对方关切中的合理成分，再平心静气地摆出己方的测算数据与潜在损失，最后提出兼顾双方利益的可行方案。如果一上来就刻意抬高声调或咄咄逼人，只会迫使对方筑起更深的心理防线。“相向而行”的要义也正在于此：先对齐大方向，再协商推进速度；只要方向一致，后续的技术细节才有坐下来细谈的价值。",
      "谈判桌上的回旋余地，往往源于措辞的精准拿捏与步骤的科学分段。例如，不说“必须立刻取消”，而改说“分五年逐步下调”；不说“贵方应当接受”，而改说“建议双方共同评估”。此外，“搁置争议”同样是一种行之有效的谈判策略：暂时把高度敏感、一时难以弥合的难题放到后续议程，优先推进容易达成一致的合作领域。当双方通过早期成果建立起基本互信之后，再回头处理遗留难点，最终成交的概率往往会显著提高，也更利于维持长期稳定的双边合作气氛。",
      "一次真正成功的磋商，未必是某一方在言辞上彻底压倒了另一方，而是双方都能带着一份足以向国内各利益相关方交代的文本从容离席。文本之中，既要写清各自的核心立场与分步时间表，也要如实记录已取得的共识范围以及彼此保留的意见。在具体纪要里，这种精确还体现在对数字和期限的刚性约定上，比如不写模糊的“尽快下调”，而写明“在未来五年内按年度比例下调”；不笼统写成“双方满意”，而确切写为“双方确认清单第三项已达成一致”。同时，谈判团队在入场前就须与财务、法务部门对齐内部底线清单，明确哪些条件寸步不让、哪些利益可以置换，避免因一时情绪做出越权承诺。每次会谈结束后，还应将共识拆解为责任人、时间表与验收标准俱全的执行清单，并在下一轮磋商开场时先行核验既往承诺的落地情况，确保外交辞令真正化为切实可行的推进步骤。"
    ],
    "wordCount": 498,
    "glossary": [
      {
        "word": "不卑不亢",
        "translation": "nem arrogante nem submisso"
      },
      {
        "word": "相向而行",
        "translation": "mover-se em direção um ao outro"
      },
      {
        "word": "回旋余地",
        "translation": "margem de manobra"
      },
      {
        "word": "磋商",
        "translation": "consultar; negociar"
      },
      {
        "word": "立场",
        "translation": "posição"
      },
      {
        "word": "搁置争议",
        "translation": "adiar controvérsia"
      },
      {
        "word": "坦诚深入",
        "translation": "franco e aprofundado"
      },
      {
        "word": "达成广泛共识",
        "translation": "consenso amplo"
      }
    ],
    "targetWords": [
      "不卑不亢",
      "回旋余地",
      "磋商",
      "立场",
      "搁置争议",
      "相向而行"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "我方建议关税壁垒如何调整？",
        "options": [
          "立刻完全取消",
          "分五年逐步下调",
          "维持高位不动",
          "先提高再谈"
        ],
        "correctIndex": 1,
        "explanation": "建议分五年逐步下调税率，并每年公布清单。"
      },
      {
        "kind": "inference",
        "prompt": "为什么说达成广泛共识表明立场高度契合？",
        "options": [
          "因为字数更多",
          "因为它通常意味着双方已对齐方向",
          "因为记者这样写",
          "因为没有分歧记录"
        ],
        "correctIndex": 1,
        "explanation": "文中说达成广泛共识表明双方立场高度契合。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“回旋余地”在这里指什么？",
        "options": [
          "转身的空地",
          "可调整、可继续谈判的空间",
          "会议室大小",
          "贸易差额"
        ],
        "correctIndex": 1,
        "explanation": "分阶段和建议性措辞留下回旋余地供继续谈判。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "外交谈判中措辞与分阶段方案的技巧",
          "关税壁垒的历史",
          "产业保护政策的内容",
          "新闻稿的写作格式"
        ],
        "correctIndex": 0,
        "explanation": "全文介绍外交辞令、回旋余地和分阶段磋商。"
      }
    ],
    "hintTip": "外交措辞一字千金：先对齐方向再谈速度，用分阶段方案留下回旋余地。"
  },
  "zh-v4-c1-9": {
    "title": "人工智能伦理",
    "titlePt": "Ética da Inteligência Artificial",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "随着人工智能技术加速融入社会肌理，新出台的伦理准则明确将“以人为本、智能向善”确立为核心导向。准则规定，凡是由人工智能生成的音频、视频及新闻文本，均须在显著位置添加不可篡改的数字水印标识，以此保障公民的知情权，并守住社会信任的基石。这项要求乍看只是一处技术细节，实则直接决定了普通公众在海量信息面前，能否准确分辨真实记录与算法合成内容。",
      "近年来，生成式人工智能已能够以假乱真地模仿特定人物的声线与面容，如何防范深度伪造技术被不法分子用于金融诈骗，已成为全球监管机构亟须联合破解的紧迫难题。面对这一风险，多家商业银行已经升级风控策略，明确要求大额转账必须经过人脸识别与声纹比对的双重验证，并依托实时监测模型对异地登录、高频试探等异常交易行为进行即时拦截，力求在资金划转前阻断欺诈链条。",
      "除了外部滥用，算法偏见同样是一个亟待解决的长期治理难题。如果模型在训练阶段长期依赖偏向某一特定群体的历史数据，上线后便极有可能在招聘筛选、信贷审批与内容推荐中做出有失公允的判断。因此，“技术向善”绝不是停留在发布会上的口号，它要求企业在产品上线前完成严谨的公平性测试，在上线后主动披露关键评测指标，并向外部独立研究者开放必要的复核渠道；一旦发现系统性偏差，应当迅速修正模型，而非仅仅发布一纸“正在持续优化”的敷衍声明。",
      "与此同时，围绕人工智能训练数据的版权归属争议也愈演愈烈。大模型在训练过程中广泛使用了海量公开文本、图像与音频，这究竟属于合理使用还是构成侵权，原创作者又应当通过何种机制获得合理补偿，目前尚无放之四海而皆准的现成答案。各国法院与立法机构都在审慎摸索法律边界，而具备可追溯能力的数字标识与训练使用记录，恰好能够在发生权属争议时为各方提供客观证据，避免判断滑向毫无依据的臆测。",
      "当然，面对技术风险，“因噎废食”同样不可取，因为担忧隐患而全面封禁新技术，只会将行业标准与创新红利拱手让人。真正能够行稳致远的治理之道，是在鼓励合规创新的同时，把透明披露、问责机制与用户救济渠道建实建牢。在监管层面，企业应按规范公开训练数据来源类别、脱敏处理情况及模型核心评测指标，主动接受社会与专业机构监督；在申诉层面，不能只留一个无人问津的邮箱，而须设定明确的回复时限与人工复核机制，让受影响的用户真正推动问题得到重审。组织内部的伦理委员会更应拥有叫停高风险项目的实质权力，而不仅仅是提出建议。此外，监管部门也在推动建立涉诈生成内容的小时级下架与跨平台联动机制，一旦确认深度伪造涉案，便立即冻结相关账号，并同步通知银行与相关平台迅速拦截资金流动。"
    ],
    "wordCount": 491,
    "glossary": [
      {
        "word": "因噎废食",
        "translation": "parar de comer por medo de engasgar"
      },
      {
        "word": "可追溯",
        "translation": "rastreável"
      },
      {
        "word": "行稳致远",
        "translation": "avançar com estabilidade"
      },
      {
        "word": "算法偏见",
        "translation": "viés algorítmico"
      },
      {
        "word": "技术向善",
        "translation": "tecnologia para o bem"
      },
      {
        "word": "版权归属",
        "translation": "titularidade de direitos"
      },
      {
        "word": "深度伪造",
        "translation": "deepfake"
      },
      {
        "word": "数字水印",
        "translation": "marca d'água digital"
      }
    ],
    "targetWords": [
      "算法偏见",
      "技术向善",
      "版权归属",
      "可追溯",
      "行稳致远",
      "数字水印"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "伦理准则要求人工智能生成的音视频和新闻文本添加什么？",
        "options": [
          "背景音乐",
          "显著且不可篡改的数字水印标识",
          "作者姓名",
          "广告链接"
        ],
        "correctIndex": 1,
        "explanation": "准则要求添加显著且不可篡改的数字水印标识。"
      },
      {
        "kind": "inference",
        "prompt": "银行为防范深度伪造采取了什么措施？",
        "options": [
          "取消所有转账",
          "大额转账人脸和声纹双重验证并拦截异常",
          "只允许现金",
          "关闭手机银行"
        ],
        "correctIndex": 1,
        "explanation": "银行要求大额转账双重验证并实时拦截异常交易。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“可追溯”在这里指什么？",
        "options": [
          "无法查找来源",
          "能查到来处和处理记录",
          "速度非常快",
          "价格很稳定"
        ],
        "correctIndex": 1,
        "explanation": "标识和使用记录能让双方拿出证据，就是可追溯。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要讨论了什么？",
        "options": [
          "人工智能伦理中透明、偏见与版权问题",
          "数字水印的技术原理",
          "银行转账的流程",
          "深度伪造的制作方法"
        ],
        "correctIndex": 0,
        "explanation": "全文讨论人工智能标识、偏见、版权和技术向善。"
      }
    ],
    "hintTip": "人工智能治理要标识合成内容、测试算法偏见并可追溯；创新与问责并进，不能因噎废食。"
  },
  "zh-v4-c1-10": {
    "title": "当代文学赏析",
    "titlePt": "Apreciação da Literatura Contemporânea",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "这部备受瞩目的当代长篇小说，全书以一位九十岁老妪的口吻娓娓道来，将驯鹿、森林、风雪等苍茫的自然意象，与北方游牧部族百年的兴衰起伏悄然融为一体。全篇文字清冽如山涧清泉，几乎不见刻意雕琢修饰的痕迹，却在字里行间处处蕴含着对生命韧性与自然规律的深沉敬畏。读者跟随着老人平静而克制的回忆，往往会在刺骨寒冷的叙事氛围里，感受到一种直抵人心深处的持久温暖与尊严。",
      "纵观余华、王安忆、迟子建等当代代表作家的创作，尽管各自美学风格迥异，却共享着一个极为动人的精神底色：他们从不居高临下地俯视底层苦难，而是始终以温柔而坚定的目光，平视并注视着普通人的尊严。这种流淌在作品深处的悲悯，绝非高高在上的廉价施舍，而是创作者俯下身来站到人物身旁，与他们一同呼吸、一同承担漫长岁月所带来的沉重分量。",
      "小说迷人的叙事张力，很大程度上源于多重意象之间精妙而含蓄的对照。驯鹿季节性的迁徙，暗暗呼应着部族在时代变迁中的艰难迁徙；大雪封山阻断林间道路，又恰似族人在困顿岁月中内心的冰封与艰难解冻。与此同时，作者极擅长运用留白技巧，每当触及生离死别等最沉重的时刻，从不大声渲染或直接宣泄情绪，而是点到即止，把漫长的余味留给读者在合上书页之后静静回想。历史没有被高声宣告，反而因此更轻易地走进人心。",
      "“见微知著”的细腻笔法在这部作品中俯拾皆是。寒冬里一位老人默默把最后一块面包分给身旁的孩子，暴雪来临前久经沙场的老马先低头轻嗅积雪下的路迹，一件洗得发白却仍叠得整整齐齐的旧外套——这些看似微不足道的生活切片，却能让人真切触摸到一个部族如何在匮乏与严寒中守住最后的体面与尊严。极具穿透力的文学隐喻，正是这样从朴素琐碎的日常小物里自然生长出来的，无需刻意拔高便已直击灵魂。",
      "当代文学真正打动人心之处，往往不在于强行解答宏大的历史命题，而在于帮助我们在喧嚣中重新看见普通人的日常微光。仔细品读还会发现，作者对季节更替与天气流转的书写别具匠心：风雪从来不是静止的背景板，它实实在在地推动着情节走向，也重塑着人物的命运抉择。严冬封路时，族人不得不紧紧相依、共渡难关；盛夏草场解冻，大家又能走出营地交换食物与远方消息。自然节律悄然支配着人间的聚散离合，这种克制写实的笔触远比空喊“部族团结”更具说服力。慢读之际，读者会逐渐领悟，所谓历史并非冰冷年表上的大事记，而是一个个漫长冬天如何咬牙熬过来的生命印记，快读只能掠过表层情节，唯有慢读才能体会时代在人们身上刻下的痕迹，也正因如此，不同地域的读者总能在其中认出自己家乡的老人、老马与旧衣，完成跨越时间与地域的情感共鸣，让作品历久弥新。"
    ],
    "wordCount": 491,
    "glossary": [
      {
        "word": "意象",
        "translation": "imagem poética"
      },
      {
        "word": "留白",
        "translation": "espaço em branco"
      },
      {
        "word": "见微知著",
        "translation": "ver o grande no pequeno"
      },
      {
        "word": "叙事张力",
        "translation": "tensão narrativa"
      },
      {
        "word": "隐喻",
        "translation": "metáfora"
      },
      {
        "word": "悲悯",
        "translation": "compaixão"
      },
      {
        "word": "清冽",
        "translation": "límpido; puro"
      },
      {
        "word": "娓娓道来",
        "translation": "narrar com calma"
      }
    ],
    "targetWords": [
      "意象",
      "留白",
      "见微知著",
      "叙事张力",
      "隐喻",
      "悲悯"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "这本书用什么口吻叙述？",
        "options": [
          "年轻记者的采访",
          "九十岁老妪的口吻",
          "全知历史学家",
          "部族首领的命令"
        ],
        "correctIndex": 0,
        "explanation": "书评说全书以九十岁老妪的口吻娓娓道来。"
      },
      {
        "kind": "inference",
        "prompt": "作者们共同的动人之处是什么？",
        "options": [
          "喜欢宏大场面",
          "温柔坚定地注视普通人的尊严",
          "故意雕琢文字",
          "俯视苦难"
        ],
        "correctIndex": 1,
        "explanation": "文中说他们以温柔坚定的目光注视普通人的尊严。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“见微知著”在这里指什么？",
        "options": [
          "只看宏大事件",
          "从小细节看出整体变化",
          "故意留白",
          "使用很多意象"
        ],
        "correctIndex": 1,
        "explanation": "从日常小物看出部族整体，就是见微知著。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "当代文学中意象、留白与悲悯的品读方法",
          "驯鹿迁徙的路线",
          "部族百年的历史",
          "老妪的个人传记"
        ],
        "correctIndex": 0,
        "explanation": "全文以书评分析当代文学的意象和叙事张力。"
      }
    ],
    "hintTip": "品读当代文学看意象与留白：小细节见整体，悲悯是与人物同行而非俯视苦难。"
  },
  "zh-v9-c1-1": {
    "title": "法律实务与合同条款：违约、免责与仲裁",
    "titlePt": "Prática Jurídica: Violação, Isenção e Arbitragem em Contratos",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "在商事合同的起草与审阅实务中，争议解决条款往往决定着纠纷爆发后的维权成本。例如，标准条款通常约定：“第十五条：因本合同引起的或与本合同有关的任何争议，双方应友好协商解决；协商不成的，提交上海国际仲裁中心按其现行规则进行仲裁。”这一条款看似常规，实则直接关系到未来的时间周期与举证规则，因此谈判时必须将仲裁地点、审理语言及费用承担方式写得毫不含糊，切忌只笼统写一句“提交仲裁”。此外，保密条款常明确在本协议终止或解除后三年内依然具有法律约束力，说明商业秘密、客户名单与未公开定价公式等核心资产，在合作结束之后仍受严格保护。",
      "针对违约责任的条款谈判，法务团队通常需要先清晰区分三种截然不同的情形。第一种是轻微延迟履约，一般可按逾期天数计算违约金，并给予合理的宽限补救期；第二种是根本违约，比如长期拒绝交付，或交付的标的物完全不符合约定标准，此时守约方有权单方解除合同并主张损害赔偿；第三种则是因一方重大过失造成的严重损失，这类情形下的赔偿上限与免责边界必须审慎界定。更重要的是，每一种违约情形都应当配套写明对应的证据固定要求与书面通知程序，否则条款写得再严厉，真到争议发生时也难以落地执行。",
      "关于不可抗力的约定，则要重点防范条款在履约过程中被恶意滥用。规范的合同通常会列举自然灾害、政府禁令与战争等客观突发事件，同时要求受影响的一方在合理期限内及时发出催告或书面通知，附上权威机构证明并积极采取减损措施。需要明确的是，单纯的原材料市场涨价或企业自身资金周转不灵，绝不能被归入不可抗力，更不能以此为由任意终止合作。成熟的退出机制还会提前约定终止后的财务结算规则，包括已完成工作如何按进度付款、尚未交付的预付款怎样退还，以及已授权的知识产权是否应当立即收回。",
      "从商业运营的角度来看，仲裁之所以比传统诉讼更受商事主体青睐，主要在于其程序灵活且具备高度保密性。争议双方不仅能够共同选定熟悉所在行业惯例的资深仲裁员，还可以约定不公开开庭审理，从而最大限度降低商业信誉受损的风险。但这并不意味着仲裁条款可以随手拟定。如果在文本中漏写了仲裁机构的全称或具体的仲裁地，纠纷一旦出现，双方很可能先要就管辖权归属打上一场旷日持久的程序官司，反而严重拖慢解决效率。因此，专业法务在审校合同时，必然逐字核对条款编号、机构名称与仲裁规则版本，并将修改建议直接批注在合同文本上。",
      "归根结底，商事合同的终极目的并不是为了日后在法庭上击败对手，而是为了让合作业务得以稳健、顺畅地履行。一份严谨务实的合同，应当让合作各方在落笔签字前就算清最大风险敞口，在日常履约中清楚应当如何催告与补救，在利益发生分歧时也能依靠友好协商或高效仲裁等低成本路径妥善化解。真正的法律约束力源于边界清晰，履约自觉源于权责具体。当违约上限、免责条件与保密期限都被写得明明白白时，合作双方之间的商业信任反而会更加牢固。"
    ],
    "wordCount": 546,
    "glossary": [
      {
        "word": "不可抗力",
        "translation": "força maior"
      },
      {
        "word": "违约",
        "translation": "violação contratual"
      },
      {
        "word": "解除",
        "translation": "rescisão"
      },
      {
        "word": "仲裁",
        "translation": "arbitragem"
      },
      {
        "word": "约束力",
        "translation": "força vinculante"
      },
      {
        "word": "重大过失",
        "translation": "negligência grave"
      },
      {
        "word": "商业秘密",
        "translation": "segredo comercial"
      },
      {
        "word": "催告",
        "translation": "notificação formal"
      }
    ],
    "targetWords": [
      "不可抗力",
      "违约",
      "解除",
      "仲裁",
      "约束力",
      "重大过失"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "第十五条约定争议先怎样解决？",
        "options": [
          "直接诉讼",
          "先友好协商，不成再仲裁",
          "交给政府部门",
          "立即终止合同"
        ],
        "correctIndex": 1,
        "explanation": "条文说双方应友好协商解决，协商不成的提交仲裁。"
      },
      {
        "kind": "inference",
        "prompt": "为什么仲裁条款必须写清具体机构？",
        "options": [
          "为了显得正式",
          "避免先因管辖问题打官司浪费时间",
          "为了降低价格",
          "为了保密"
        ],
        "correctIndex": 1,
        "explanation": "没写清机构和地点会先打管辖官司，浪费时间。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“催告”在这里指什么？",
        "options": [
          "马上起诉赔偿",
          "正式通知对方履行或补救",
          "口头提醒同事",
          "取消合同"
        ],
        "correctIndex": 1,
        "explanation": "发出催告通知要求对方履行补救。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "合同中违约、不可抗力与仲裁条款",
          "上海仲裁机构的规则",
          "商业秘密的保护方法",
          "合同终止的结算流程"
        ],
        "correctIndex": 0,
        "explanation": "全文说明合同条款如何约定争议解决和责任。"
      }
    ],
    "hintTip": "合同条款要写清协商、仲裁机构、违约情形和不可抗力通知；清晰的约束力来自具体而非严厉措辞。"
  },
  "zh-v9-c1-2": {
    "title": "学术写作、研究方法与论文答辩",
    "titlePt": "Escrita Acadêmica, Métodos de Pesquisa e Defesa de Tese",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "在语言习得与认知科学的交叉研究中，严谨的实证设计是支撑学术观点的根基。近期一篇博士论文以双语学习者为研究对象，系统探讨了沉浸式语境对词汇提取速度的实际影响。统计结果显示，高频复现显著缩短了受试者的反应时，且这一效应在严格控制年龄变量后依然保持稳健。作者在论文答辩现场条理清晰，先用一张逻辑严密的流程图展示整体实验设计，随后借助两张结构精炼的数据表说明核心回归结果与敏感性检验，并在汇报尾声坦诚交代：本研究样本主要来自两所高校，因此在将结论外推至其他年龄层或学习背景时须保持审慎。",
      "“相关关系并不等同于因果关系”，这是作者在全篇讨论中反复重申的方法论边界。即便统计模型的拟合度处于较高水平，研究者也不能草率断言“沉浸式训练直接导致了词汇提取速度提升”，因为学习者自身的动机强弱、日常睡眠质量以及课外语言输入量等混杂因素，均有可能在暗中同时影响测试成绩。为进一步厘清真实机制，作者明确提出后续研究将引入随机对照实验设计，并在数据采集前完成研究假设与统计分析计划的预注册，以此将训练本身带来的净效应与其他干扰变量严格剥离。",
      "在文献综述的撰写上，作者跳出了简单罗列前人观点的窠臼，而是按照研究方法与核心结论将既往文献系统划分为三大阵营：第一组聚焦词频重复的作用，第二组关注语言语境的真实性，第三组则专门检视不同测量工具之间的一致性。通过这种脉络清晰的梳理，作者敏锐指出，早期研究往往把“词汇熟悉度”与“提取速度”混为一谈，进而忽略了反应时分布曲线中的长尾现象。本文真正的实证贡献，正是通过精巧的实验控制剥离这些干扰变量，从而重新估计沉浸式语境所发挥的独立作用。",
      "进入答辩质询环节后，评审委员追问样本内部的年龄分布是否会对统计显著性产生干扰。作者从容回应，团队早已按年龄分层开展子组分析，结果显示年轻组与成熟组的变化方向完全一致，区别仅在于置信区间的宽窄略有不同。不仅如此，他还主动说明实验全程共有十三名受试者因个人课程安排冲突而中途退出，并据此界定本文结论更适合解释群体层面的规律性趋势，而不宜直接简化为针对每位学习者的个性化处方。这种直面研究局限性的科学态度，赢得了评审专家的普遍认可。",
      "回到学术写作的基本规范，一篇合格的论文摘要理应在两百词左右紧凑交代研究问题、实证方法、核心结果与主要局限；正文论述则须确保每一条关键推论都能精确追溯到数据表格或权威文献出处。需要格外留意的是，开篇“旨在探讨”的科学问题，切不可在结论部分未经充分检验便偷换为“已被彻底证明”的定论；因果关系的措辞也必须与研究设计严丝合缝，若手头仅为观察性数据，便应严谨表述为“显著相关”，而非武断地写成“导致”。答辩圆满结束后，作者还邀请同门使用同一套分析代码对原始数据进行了独立复核，逐一核对正文数字与图表出处，只为让最终发表的成果经得起学界长久检验。"
    ],
    "wordCount": 537,
    "glossary": [
      {
        "word": "实证",
        "translation": "empírico"
      },
      {
        "word": "文献综述",
        "translation": "revisão de literatura"
      },
      {
        "word": "假设",
        "translation": "hipótese"
      },
      {
        "word": "因果关系",
        "translation": "relação causal"
      },
      {
        "word": "显著",
        "translation": "significativo"
      },
      {
        "word": "样本",
        "translation": "amostra"
      },
      {
        "word": "局限性",
        "translation": "limitações"
      },
      {
        "word": "旨在",
        "translation": "visar a; ter como objetivo"
      }
    ],
    "targetWords": [
      "实证",
      "假设",
      "因果关系",
      "显著",
      "样本",
      "局限性"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "研究发现高频复现对反应时有什么影响？",
        "options": [
          "显著缩短",
          "明显延长",
          "没有变化",
          "只影响年龄"
        ],
        "correctIndex": 0,
        "explanation": "结果显示高频复现显著缩短了反应时。"
      },
      {
        "kind": "inference",
        "prompt": "作者为什么不能直接下因果结论？",
        "options": [
          "因为样本太少",
          "因为相关不等于因果，其他因素也可能影响",
          "因为年龄变量没控制",
          "因为模型不好"
        ],
        "correctIndex": 1,
        "explanation": "文中强调相关不等于因果，动机睡眠等因素也可能影响。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“外推”在这里指什么？",
        "options": [
          "把样本扩大一倍",
          "把结论推到样本以外的人群时要谨慎",
          "删除异常数据",
          "只看年轻组结果"
        ],
        "correctIndex": 1,
        "explanation": "样本来自两所高校，外推到其他年龄层要谨慎。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "学术研究如何设计、表述并答辩局限性",
          "双语学习者的课程安排",
          "随机对照实验的操作步骤",
          "文献综述的分类方法"
        ],
        "correctIndex": 0,
        "explanation": "全文以论文为例说明研究方法与学术表述。"
      }
    ],
    "hintTip": "学术写作要区分相关与因果，交代样本、假设和局限；外推结论必须与设计匹配。"
  },
  "zh-v9-c1-3": {
    "title": "外交辞令、跨文化谈判与委婉缓冲",
    "titlePt": "Retórica Diplomática, Negociação Intercultural e Amortecedores",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "在跨文化商务与外交往来中，正式函件的措辞往往兼具原则性与礼节性。试看这样一封标准回函：“敬启者：贵方来函敬悉。对于函中所提签署时间表，我方原则上持开放态度；然鉴于内部合规审批流程尚需时日，恐难于本月底前完成正式签署，谨建议将日程顺延两周。”这封短函的高明之处在于，它没有生硬地回绝对方，而是先以“原则上持开放态度”释放合作善意，再如实说明客观审批限制，最后顺理成章地给出一个明确可执行的新时间节点，让对方能够从容调整后续工作安排。",
      "“恕我直言，若将全部争议条款强行捆绑推进，反而可能延缓双方本可率先落地的合作领域。”这句坦诚而有分寸的提醒，道破了多边谈判中常见的僵局成因。纵观历史上的许多失败案例，谈判破裂往往并非因为核心条件太过苛刻，而是因为其中一方执意要求“毕其功于一役”，结果导致最容易达成一致的部分也被无限期拖延。“求同存异”的外交智慧正体现在这里：先把已经形成共识的部分推向落地，再将尚存分歧的条款留待后续逐步磨合。",
      "在跨文化谈判语境下，“面子”绝非无关紧要的虚荣，而是一项实实在在的沟通成本。如果某一方在公开场合被当众全盘否定，即便随后开出的商业条件再为优厚，双方也很难再重建坦诚合作的氛围。正因如此，老练的谈判者总是习惯把尖锐异议包裹在建设性的沟通框架之中，例如婉转表示：“我们十分认同这一推进方向，不过在具体时间表上还需再做核对。”这句缓冲之语既保全了对方的体面，也为己方争取到了重新评估的余地，真正做到了守住底线而不失礼数。",
      "在涉及多部门或多国协作的复杂项目里，“一刀切”的管理思维尤为危险。不同职能部门的审批节奏存在差异，不同法域的合规监管要求亦各不相同；如果将所有条款硬性绑定，只要其中任何一个微小的环节卡壳，整个合作项目便会瞬间停滞。更务实的策略是将宏大项目拆解为若干可独立交付的功能模块，优先选取条件成熟的领域开展试点，待积累实操经验后再逐步扩大合作范围。如此一来，潜在难题就能在小步试错中被及早识别，而不必等到项目尾声才发现全盘皆须推倒重来。",
      "归根结底，推动磋商不断向前的关键，并不取决于谁在言辞交锋中更占上风，而在于谁能把妥协与缓冲的余地留得恰到好处。凡是必须坚守的底线，应当在会前与内部团队彻底对齐；凡是需要争取的缓冲期，必须给出清晰可信的截止日期；凡是口头表达的合作善意，最终都要转化为具体的行动方案。在实操层面，团队甚至可以将整个谈判科学划分为三个递进阶段：第一阶段专注原则框架与时间表，第二阶段深入具体条款与交付标准，第三阶段敲定风险分担与退出安排。每个阶段结束时均签署一份简明书面纪要，逐项列明已达成共识与尚存分歧，并写清下次碰头的议题与材料清单，让信任在一步步踏实推进中自然累积。"
    ],
    "wordCount": 509,
    "glossary": [
      {
        "word": "求同存异",
        "translation": "buscar consenso preservando diferenças"
      },
      {
        "word": "恕我直言",
        "translation": "perdoe-me dizer francamente"
      },
      {
        "word": "余地",
        "translation": "margem; espaço"
      },
      {
        "word": "体面",
        "translation": "dignidade"
      },
      {
        "word": "一刀切",
        "translation": "solução única forçada"
      },
      {
        "word": "磋商",
        "translation": "consultar; negociar"
      },
      {
        "word": "底线",
        "translation": "linha vermelha"
      },
      {
        "word": "建设性",
        "translation": "construtivo"
      }
    ],
    "targetWords": [
      "求同存异",
      "余地",
      "体面",
      "一刀切",
      "磋商",
      "底线"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "回信对时间表提出什么具体建议？",
        "options": [
          "本月底必须签署",
          "顺延两周",
          "取消时间表",
          "下周立刻签署"
        ],
        "correctIndex": 1,
        "explanation": "回信建议顺延两周，并说明审批尚需时日。"
      },
      {
        "kind": "inference",
        "prompt": "为什么作者反对把所有条款捆绑推进？",
        "options": [
          "因为太简单",
          "因为可能延缓本可先落地的合作领域",
          "因为对方不喜欢",
          "因为需要更多会议"
        ],
        "correctIndex": 1,
        "explanation": "文中说捆绑推进反而可能延缓本可率先落地的领域。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“一刀切”在这里比喻什么？",
        "options": [
          "用刀切纸",
          "用同一套办法处理所有问题",
          "快速签署合同",
          "准确计算时间"
        ],
        "correctIndex": 1,
        "explanation": "一刀切是用同一套办法处理所有不同问题。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "跨文化谈判中委婉缓冲与分步落地",
          "审批流程的内部规定",
          "时间表如何制作",
          "磋商会议的座位安排"
        ],
        "correctIndex": 0,
        "explanation": "全文以回信为例说明缓冲、面子和分步合作。"
      }
    ],
    "hintTip": "谈判缓冲要先肯定方向、说明限制并给出新时间；把项目拆分先落地共识，避免一刀切捆绑。"
  },
  "zh-v9-c1-4": {
    "title": "高级幽默、妙语双关与文化典故",
    "titlePt": "Humor Refinado, Trocadilhos e Referências Culturais",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "幽默往往诞生于理想预期与现实反差之间，而最高明的表达莫过于恰到好处的自嘲。为了养成规律作息、告别熬夜习惯，我特意买了一本口碑极佳的《高质量睡眠指南》，没料到昨晚越看越精神，竟一路入迷地读到了凌晨两点半。第二天清晨，同事关切地问我这本书究竟管不管用，我忍不住笑着自嘲道：“它非常成功地让我意识到，再好的作息建议，也必须在正确的时间阅读。”这句轻松的调侃既没有怨天尤人地抱怨睡眠不足，又把那份略带窘迫的无奈讲得活灵活现。",
      "当然，并非所有玩笑都能不分场合地脱口而出。譬如，“老板整天劝我们把公司当成家，结果我刚在工位上打了个盹，就被叫起来加班了。”这句话在私下聚会的朋友圈里听来是无伤大雅的打趣，可若是放在严肃的正式工作汇报中，就极易被听众解读为带有指责意味的抱怨或不满。幽默的分寸感正悬于此：观点可以略带锋芒，但语气必须让听者清楚这只是一句善意玩笑，而非针对领导或制度的正面指责；一旦察觉对方神色微变，便须立刻见好就收，顺势切回正题。",
      "语言双关的精妙之处，在于让简短的一句话同时承载两层意蕴，令听众在会心一笑间领悟深意。例如，一位资深教授在毕业典礼致辞时诚挚祝愿毕业生们“前途无量”，话音微顿又笑着补充说既指人生前程，也祝“钱途”可观。台下学子哄堂大笑之余，不仅记住了这份接地气的祝福，也丝毫不会感到被冒犯。高级幽默常常是“双关”与“自嘲”的巧妙结合——先主动把自己放低一寸，再轻轻点破现实生活中的小窘境。机智与刻薄的真正界线，永远在于话语里是否暗含恶意，以及是否给对方留足了体面下台的台阶。",
      "成语若能反其道而用之，在幽默表达中往往能制造出乎意料的喜剧效果。一次部门季度复盘会上，一位同事在开场时坦然调侃自己的前期方案“虎头蛇尾”——前十页愿景讲得慷慨激昂、气势如虹，翻到后半段却拿不出任何支撑数据。全场笑声过后，大家不仅没有苛责，反而深刻记住了下一步必须补齐数据短板。这种借成语自省的做法，堪称名副其实的清醒提醒，而绝非“画蛇添足”地硬凑冷笑话。试想如果每讲完一段都要强行抖一个包袱，听众很快就会产生审美疲劳，幽默反而会丧失应有的调节力量。",
      "归根结底，“一笑置之”也是一种成熟的情绪调节能力。当讨论陷入冷场或突发尴尬局面时，与其长久僵持沉默，或急于连篇累牍地自我辩解，不如抛出一句温和的自嘲把气氛重新拉回正轨，让议程得以顺畅继续。这种从容并不是对正事掉以轻心，而是深知越是严肃沉重的议题，越需要一个轻松自然的切入口。如果在重要会议上打算引用文化典故开场，务必先研判在场听众是否熟悉其出处；若有顾虑，不妨先用简练的一句话交代背景再顺势点题，让典故与幽默真正成为拉近距离的桥梁，而非少数人自娱自乐的隐形门槛。"
    ],
    "wordCount": 498,
    "glossary": [
      {
        "word": "自嘲",
        "translation": "autodepreciação humorística"
      },
      {
        "word": "双关",
        "translation": "duplo sentido"
      },
      {
        "word": "虎头蛇尾",
        "translation": "começar bem e terminar mal"
      },
      {
        "word": "画蛇添足",
        "translation": "excesso desnecessário"
      },
      {
        "word": "尴尬",
        "translation": "constrangimento"
      },
      {
        "word": "调侃",
        "translation": "brincar com"
      },
      {
        "word": "机智",
        "translation": "engenhosidade"
      },
      {
        "word": "一笑置之",
        "translation": "relevar com um sorriso"
      }
    ],
    "targetWords": [
      "自嘲",
      "双关",
      "虎头蛇尾",
      "机智",
      "调侃",
      "尴尬"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "睡眠指南这本书带来了什么结果？",
        "options": [
          "让我早睡了",
          "看得入迷读到凌晨两点半",
          "立刻卖给同事",
          "变成枕头了"
        ],
        "correctIndex": 1,
        "explanation": "他说昨晚看得太入迷，一直读到凌晨两点半。"
      },
      {
        "kind": "inference",
        "prompt": "为什么老板那句玩笑只能在朋友间说？",
        "options": [
          "因为它太好听",
          "因为正式场合可能显得指责不满",
          "因为领导听不懂",
          "因为工位不能睡觉"
        ],
        "correctIndex": 1,
        "explanation": "文中指出正式汇报里可能显得指责不满，分寸重要。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“虎头蛇尾”在这里形容什么？",
        "options": [
          "老虎的尾巴很长",
          "开头热烈结尾没有具体内容",
          "方案非常完整",
          "笑话太多"
        ],
        "correctIndex": 1,
        "explanation": "同事汇报开头慷慨激昂后面没数字，就是虎头蛇尾。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "高级幽默中双关和自嘲的分寸",
          "睡眠指南的内容",
          "老板如何安排加班",
          "毕业典礼的祝福语"
        ],
        "correctIndex": 0,
        "explanation": "全文讨论幽默、双关、成语和场合分寸。"
      }
    ],
    "hintTip": "幽默要用自嘲和双关给对方留台阶；正式场合少用尖锐讽刺，尴尬时一笑置之拉回正题。"
  },
  "zh-v9-c1-5": {
    "title": "高管演讲艺术：故事叙事、节奏与收尾",
    "titlePt": "Arte da Oratória Executiva: Narrativa, Ritmo e Fechamento",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "面对台下众多的行业嘉宾与合作伙伴，高管在年度发布会上的开场白往往决定着整场沟通的基调：“各位来宾，在正式展示核心增长数据之前，我想先与大家分享一位普通用户的真实清晨，因为一切宏大战略最终都必须落脚在具体的日常烟火里。这位用户每天清晨五点准时起床，仔细为母亲准备好热气腾腾的早餐，随后挤上一个小时的早高峰地铁赶去上班。他的手机里装着我们研发的应用软件，却从安装第一天起就从未翻开过冗长的使用说明书。”",
      "这段朴实无华的生活叙述没有任何刻意营造的戏剧冲突，却让原本喧闹的会场瞬间安静下来。紧接着，台上的讲述者顺势切换节奏，用一组短促而有力的排比，将团队三年来的演进轨迹一字排开：“我们从反复打磨一个看似微小的交互功能出发，一路走到今天稳定服务一万个普通家庭，再到让许多从未接触过智能设备的城市老人也能独立、自信地完成操作。”每一句话都简练利落，每一句话背后都站着具体可感的人与真实数字，听众在短短几十秒内便牢牢记住了演讲的呼吸与节奏。",
      "真正打动人心的高管演讲，从来不是把财务报表和运营数据机械地念上一遍，而是先让听众亲眼看见用户最真实的痛点，再顺理成章地引导大家相信解决方案的价值。当讲者聚焦于一个具体人物的清晨片段时，台下听众会下意识地将自己代入那个奔波的场景之中；此时再大屏展示用户的留存与增长曲线，听众看到的就不再只是冰冷的统计数字，而是数字背后鲜活的人生故事。这种深植于叙事之中的感染力，远胜过任何华丽空洞的形容词，也比抽象宏大的企业愿景更容易在会后被反复记住和转述。",
      "除了结构设计，演讲节奏的精妙把控同样离不开恰当的“留白”。每当阐述到核心转折处，优秀的演讲者不会急于填满每一秒钟，而是从容停顿两秒，留出空间让听众在脑海中自行咀嚼消化；有时，也可以抛出一个直击本质的反问，把大家从密密麻麻的图表里暂时拉回现实：“我们日复一日地加班，究竟是在打磨几张漂亮的表格，还是在切切实实地改善一个普通人的清晨？”这个问题并不需要台下立刻作答，因为随后的产品实机演示自会给出令人信服的答案。真正能够长期凝聚注意力的，从来不是麦克风里声嘶力竭的音量，而是这种张弛有度的节奏感。",
      "到了全篇收尾的时刻，演讲者没有再次重复堆砌繁琐的数据指标，而是巧妙地将镜头拉回开场时的那个清晨：“十年前，我们曾被外界认为绝无可能做成这件事；今天，我们并肩站在全新的历史起点上；接下来，让我们继续携手，共同书写下一个更加动人的篇章。”使命感与信念感就悄然蕴含在这种首尾呼应的闭环之中，战略的落脚点也由此显得无比自然。散场之际，听众带走的不仅是一页页汇报幻灯片，更是一个具体的人、一个忙碌而温暖的清晨，以及一个值得团队继续全力以赴的理由。这种结尾之所以不言而喻地直击人心，是因为它让听众在心底自己长出了答案，会后众人纷纷围拢询问那个清晨里的用户近况，恰恰印证了故事的绵长生命力。"
    ],
    "wordCount": 542,
    "glossary": [
      {
        "word": "叙事",
        "translation": "narrativa"
      },
      {
        "word": "排比",
        "translation": "paralelismo"
      },
      {
        "word": "痛点",
        "translation": "ponto de dor"
      },
      {
        "word": "凝聚",
        "translation": "reunir; concentrar"
      },
      {
        "word": "不言而喻",
        "translation": "evidente por si só"
      },
      {
        "word": "愿景",
        "translation": "visão"
      },
      {
        "word": "篇章",
        "translation": "capítulo"
      },
      {
        "word": "落脚",
        "translation": "assentar-se; concretizar-se"
      }
    ],
    "targetWords": [
      "叙事",
      "排比",
      "痛点",
      "凝聚",
      "愿景",
      "落脚"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "演讲开头分享的用户有什么特点？",
        "options": [
          "每天五点起床，坐一小时地铁上班",
          "是公司董事长",
          "完全不会用手机",
          "住在公司附近"
        ],
        "correctIndex": 0,
        "explanation": "故事说用户每天五点起床，坐一小时地铁上班。"
      },
      {
        "kind": "inference",
        "prompt": "为什么先讲故事再展示数据更有效？",
        "options": [
          "因为数据无聊",
          "因为听众先看见具体生活，数字有了人的背景",
          "因为时间不够",
          "因为故事能代替产品"
        ],
        "correctIndex": 1,
        "explanation": "先让听众看见痛点和具体生活，数据才有人的背景。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“落脚”在这里指什么？",
        "options": [
          "走到终点停下",
          "抽象战略最终落实到具体生活",
          "站在台上不动",
          "结束演讲"
        ],
        "correctIndex": 1,
        "explanation": "宏大战略最终落脚在具体生活，就是落实到实处。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "高管演讲如何用故事节奏和收尾凝聚听众",
          "普通用户的作息时间",
          "增长曲线的计算方法",
          "产品说明书的内容"
        ],
        "correctIndex": 0,
        "explanation": "全文分析演讲叙事、排比、留白和呼应收尾。"
      }
    ],
    "hintTip": "高管演讲先用普通人的具体清晨建立痛点，再用排比和收尾呼应让数据有意义。"
  },
  "zh-v9-c1-6": {
    "title": "生命伦理、前沿医疗与科技监管",
    "titlePt": "Bioética, Medicina de Fronteira e Regulação Tecnológica",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "在近期召开的国际生命科学治理会议上，伦理委员会再次严正重申：所有涉及人体受试者的医学与生物研究，开题前必须毫无例外地通过独立伦理审批，确保整体风险严格可控、实验数据充分透明，并切实尊重每位受试者随时无条件退出研究的权利。这一刚性规范绝非走过场的行政流程，而是不可逾越的职业底线。无论某项前沿研究预期的临床收益有多么诱人，研究团队都绝不能绕过受试者的知情同意程序，更严禁在当事人事先不知情的情况下，私自采集生物样本或敏感健康数据。",
      "近年来，基因编辑技术的飞速突破为许多罕见遗传病的根治带来了前所未有的曙光，但学术界与政策界普遍认为，针对其应用边界的法律监管必须走在商业化开发之前。一线科学家多次公开提醒，修改患者自身的体细胞与修改可遗传的生殖细胞，在生命伦理层面属于截然不同的两个问题：前者所产生的影响仅限于接受治疗的个体本身，而后者一旦操作失当或引发脱靶效应，其改变将不可逆转地传递给子孙后代。正因如此，国际社会对生殖系基因编辑始终保持着极为审慎与克制的态度。",
      "在具体的临床试验方案设计中，“审慎”原则必须落实到每一处操作细节之中。受试者的严格纳入与排除标准、潜在风险披露的通俗化表述，以及突发不良事件的急救与补偿预案，都必须在招募启动前写得一清二楚。每位受试者都有权提前了解，自己参与试验既有可能获益，也可能未能取得预期疗效，且任何时候选择退出都不会影响医院提供的后续常规治疗。人的尊严在这里并非一个虚无缥缈的抽象概念，而是实实在在地体现在知情同意书的字号大小、医师耐心解释的时间长短以及规范的签字流程里；倘若文件堆砌着晦涩难懂的专业术语，知情同意便会彻底沦为一纸空文。",
      "与此同时，针对人工智能辅助诊断系统的医疗监管也在全面提速。多地三甲医院已明确要求，算法系统在给出辅助诊断建议时，必须同步呈现可解释的推理依据与影像标注，而不能仅仅输出一个黑箱结论，以便主治医生进行独立复核，也让患者清楚个人诊疗数据究竟被用于何处。一旦监测发现模型对不同性别、年龄或族裔群体给出的诊断准确率存在显著偏差，医疗机构必须立即暂停该模块的使用，并责成开发方重新清洗数据、优化训练。防止技术被盲目滥用或误用的防线，往往就藏在这些看似琐碎的日常合规细节之中。",
      "展望未来，生命伦理的核心使命从来不是盲目拒绝前沿医疗技术，而是为高速奔跑的创新划定清晰、安全且人道的界限：哪些研究可以稳步推进，哪些方向必须暂缓观察，哪些红线永远不能触碰，都必须在商业利益之外由全社会共同作答。与此同时，权责分明的问责机制也须同步完善，谁审批立项、谁主导执行、谁负责公开记录、谁承担最终后果，均需白纸黑字、有据可查。在日常监督中，伦理委员会还应定期向公众汇总公布审查数据，例如多少项目被退回修改、多少试验因风险过高被叫停，并主动接受外部专家的随机抽查与质询，在规定时限内公开回应并同步通报复核结果，唯有如此，医学进步才能真正赢得社会的持久信任。"
    ],
    "wordCount": 557,
    "glossary": [
      {
        "word": "生命伦理",
        "translation": "bioética"
      },
      {
        "word": "知情同意",
        "translation": "consentimento informado"
      },
      {
        "word": "基因编辑",
        "translation": "edição genética"
      },
      {
        "word": "临床试验",
        "translation": "ensaios clínicos"
      },
      {
        "word": "审慎",
        "translation": "prudência"
      },
      {
        "word": "尊严",
        "translation": "dignidade"
      },
      {
        "word": "滥用",
        "translation": "abuso"
      },
      {
        "word": "受试者",
        "translation": "participante da pesquisa"
      }
    ],
    "targetWords": [
      "生命伦理",
      "知情同意",
      "基因编辑",
      "临床试验",
      "审慎",
      "尊严"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "涉及人体受试者的研究必须通过什么审批？",
        "options": [
          "公司内部批准",
          "独立伦理审批",
          "家属同意即可",
          "无需审批"
        ],
        "correctIndex": 1,
        "explanation": "委员会重申必须通过独立伦理审批。"
      },
      {
        "kind": "inference",
        "prompt": "为什么生殖细胞编辑比体细胞编辑更受谨慎对待？",
        "options": [
          "因为费用更高",
          "因为可能影响后代且改变会传递下去",
          "因为技术更简单",
          "因为病人更少"
        ],
        "correctIndex": 1,
        "explanation": "修改生殖细胞可能影响后代，改变会传递下去。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“审慎”在这里指什么？",
        "options": [
          "快速推进",
          "谨慎周全地考虑风险和文件",
          "完全拒绝研究",
          "只看预期收益"
        ],
        "correctIndex": 1,
        "explanation": "临床试验设计要体现审慎，提前写清风险和处理。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要讨论了什么？",
        "options": [
          "生命伦理中研究审批、基因边界与监管",
          "遗传病的治疗方法",
          "人工智能诊断的原理",
          "临床试验的费用"
        ],
        "correctIndex": 0,
        "explanation": "全文讨论伦理审批、知情同意和技术监管边界。"
      }
    ],
    "hintTip": "生命伦理要求独立审批和真知情同意；生殖系编辑等高风险技术监管必须走在商业化之前。"
  },
  "zh-v9-c1-7": {
    "title": "实践哲学、道德两难与抽象思辨",
    "titlePt": "Filosofia Pratica, Dilemas Morais e Reflexao",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "在探讨公共政策与社会正义时，实践哲学首先提醒我们厘清一个常见误区：真正的公平并不意味着机械僵化地平均分配资源，而是充分承认个体起点与客观处境的差异，并致力于通过合理的制度设计，保障每一个人都能拥有体面发展的机会。试想，如果让一个出身贫困家庭的孩子与一个从小坐拥丰富教育资源的孩子表面上站在同一条起跑线上，看似符合形式上的均等，实则极可能让前者从出发第一天起便被远远甩在身后。公共制度的真正价值正在于此——竭力托举弱势群体，将先天差距缩小到可以依靠个人努力去追赶的合理范围。",
      "经典的“电车难题”之所以历经数十年依然令人深思，正因为它赤裸裸地逼迫我们在“尽量减少总体伤害”与“决不主动伤害无辜者”这两条同样沉重的原则之间做出艰难抉择。面对同一困境，功利主义的思考路径会冷静追问：哪一种行动方案能够使最终的总体伤害降到最低？而义务论则会毫不退让地反问：这一动作本身是否直接侵犯了无辜个体的基本权利？两种伦理理论各有其坚实的哲学根基，也各自存在难以自洽的逻辑盲区，因此现实世界的公共决策，往往不得不在两者的张力之间寻找一个经得起公共说理的边界。",
      "这种令人揪心的道德两难，在突发灾难或紧缺时期的医疗资源分配中表现得尤为真切。假设重症监护室里仅剩最后一台呼吸机能够挽救一条生命，值班医生往往需要结合患者的生存概率、基础健康状况与病情紧急程度做出艰难取舍。倘若完全套用功利计算，系统可能会机械地优先救助年轻患者；可若单纯强调每个生命都不可放弃的绝对义务，又无法解决资源客观短缺的燃眉之急。在此情景下，制度设计所能做的最大努力，就是提前向全社会公开透明的分配标准，让一线决策摆脱医护人员的个人主观偏好，也让患者家属明白规则的来源。抉择的正当性并不源于让所有人感到满意，而恰恰源于程序与标准的公开透明。",
      "手段与目的之间的辩证关系，历来是实践哲学领域最棘手的追问之一。为了挽救五条生命而主动将一名无辜旁观者推下轨道，在冰冷的伤亡数字核算上似乎“更为划算”，但在人类朴素的道义直觉面前却根本站不住脚。普通人会本能地抗拒将活生生的人仅仅视作达成某种结果的手段或工具；然而在争分夺秒的灾难救援现场，一线指挥员又必须顶着巨大压力做出果断取舍。抽象的哲学思辨之所以不可或缺，正是为了帮助我们在危机真正降临之前，把这些潜藏在心底的道德直觉梳理清晰，看清自己无论如何都不能退让的底线究竟在哪里。",
      "回望整场思辨，世上并没有哪一种单一的伦理理论能够包打天下、独自解答所有复杂的普遍问题。一个成熟理性的决策框架，应当允许我们首先坦然承认道德两难的客观存在，随后再综合运用客观数据、公开规则与不可侵犯的底线原则，一步步缩小可选方案的范围。在高校的实践哲学课堂上，授课老师常会引导学生先诚实地写下自己的第一直觉，再分别拿着功利主义与义务论两把尺子反复丈量同一案例，最后清晰陈述自己最终选择的理由与愿意承担的代价。这套看似缓慢的训练能帮人看清判断背后隐含的默认前提，让抽象哲学真正落到具体的正当性之上。"
    ],
    "wordCount": 575,
    "glossary": [
      {
        "word": "功利主义",
        "translation": "utilitarismo"
      },
      {
        "word": "义务论",
        "translation": "deontologia"
      },
      {
        "word": "两难",
        "translation": "dilema"
      },
      {
        "word": "正当性",
        "translation": "legitimidade"
      },
      {
        "word": "侵犯",
        "translation": "violar"
      },
      {
        "word": "道义",
        "translation": "dever moral"
      },
      {
        "word": "手段",
        "translation": "meio"
      },
      {
        "word": "普遍",
        "translation": "universal"
      }
    ],
    "targetWords": [
      "功利主义",
      "义务论",
      "两难",
      "正当性",
      "侵犯",
      "手段"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "文中说公平不是机械平均分配，那它意味着什么？",
        "options": [
          "承认起点差异并保障体面发展的机会",
          "所有人得到完全相同的东西",
          "强者多拿弱者少拿",
          "不用制度帮助任何人"
        ],
        "correctIndex": 0,
        "explanation": "公平是承认起点差异并保障每个人体面发展的机会。"
      },
      {
        "kind": "inference",
        "prompt": "医疗资源分配中正当性主要来自什么？",
        "options": [
          "医生个人偏好",
          "透明公开的标准",
          "病人家属同意",
          "生存概率最高"
        ],
        "correctIndex": 1,
        "explanation": "制度要提前公开标准，正当性来自透明而非结果满意。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“功利主义”在这里如何判断？",
        "options": [
          "只看动作是否合规则",
          "看哪个结果让总体伤害最小",
          "只听医生意见",
          "平均分配资源"
        ],
        "correctIndex": 1,
        "explanation": "功利主义问哪个结果让总伤害最小。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要讨论了什么？",
        "options": [
          "公平与两难中功利和义务的权衡",
          "电车难题的标准答案",
          "呼吸机分配的方法",
          "贫困家庭的教育问题"
        ],
        "correctIndex": 0,
        "explanation": "全文讨论公平、功利主义和义务论的决策框架。"
      }
    ],
    "hintTip": "道德两难要同时看结果与权利；正当性来自透明规则和明确底线，不能只靠直觉。"
  },
  "zh-v9-c1-8": {
    "title": "社会语言学、方言变体与书面文言",
    "titlePt": "Sociolinguística, Variantes Dialetais e Chinês Clássico Escrito",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "现代汉语书面语之所以能够兼具灵动的表现力与厚重的质感，正源于白话文的流畅通达与文言文的高度精炼在长期演变中相互交融。诸如“言简意赅”“任重道远”等高频成语，无一不是古今汉语隔空对话的文化结晶。它们融入当代日常写作之后，不仅丝毫不显得晦涩古旧，反而能够巧妙地将原本冗长松散的长句凝缩为短短四个字，让读者一眼便能直击论述重点。这种独特的表达效率，正是文言词汇历经千年至今依然保有蓬勃生命力的深层原因。",
      "社会语言学家在长期田野调查中反复指出，方言绝不仅仅是一种区域性的日常交流工具，更是完整承载着地方戏曲、岁时民俗与几代人集体记忆的“文化活化石”。一方水土的乡音之中，往往细腻地封存着当地特有的菜名、草药名以及口耳相传的老故事。倘若年轻一代在成长过程中逐渐只使用普通话，用不了几十年，他们很快就会听不懂祖父母辈讲述的家常笑话，也很难真正领略地方戏曲唱腔与传统歌谣的独特韵味。因此，保护方言绝非单纯的怀旧情绪，而是在为后人留存一种理解本土世界的重要方式。",
      "在真实的多语社会生活里，“语码转换”其实是一种极其普遍且自然的语言现象。一个人在温馨的家庭餐桌上用方言与长辈唠家常，走进校园课堂切换为标准流利的普通话参与讨论，到了职场工作汇报或起草公文时，又自觉切换至更加严谨庄重的书面表达。这种随场合变化而灵活调整的习惯，非但不是语言体系不稳定的表现，反而恰恰印证了说话人极高的语言驾驭能力。不同的交际场景天然需要不同程度的表达凝练度：长辈听乡音倍感亲切，跨地区客户听普通话清晰高效，正式公文夹杂文言凝练词汇则更显庄重，唯有将这三种表达方式融会贯通，方能实现真正的表达自由。",
      "然而，方言在当代社会面临的最大传承困境，在于日常使用环境的剧烈变迁。过去孩子们在街巷玩耍时耳濡目染就能自然习得本地土话，而今学校教学、公共服务与数字媒体几乎清一色使用普通话，不少孩子即便能勉强听懂长辈的方言，轮到自己开口时也往往因为生疏而倍感拘谨。有鉴于此，当代语码转换能力的培养越来越需要有意识的刻意练习，比如家庭内部约定固定时段坚持使用方言聊天，出门旅行或回乡探亲时主动向长辈请教地道说法，并动手把濒临失传的乡音词汇整理成小小的笔记词表。这些看似微小的日常动作，却能让方言在一代代人嘴边继续鲜活地呼吸。",
      "当然，推广全国通用的普通话与保护丰富多彩的地方方言，二者之间并不存在非此即彼的尖锐冲突。前者高效保障了跨地域沟通顺畅，后者悉心守护着地方文化的历史厚度，真正“任重道远”的时代课题，在于让这两种语言变体各安其位、各展所长。学校教育同样可以在此间发挥更细腻的引导作用：语文作业不必只拘泥于普通话的标准读音测试，还可以鼓励学生录制一段祖辈用家乡话讲述的往事，并认真写下其中出现的老词与典故；社区图书馆也可以顺势将这些珍贵的录音整理为开放的音频档案，供邻里孩童随时检索收听，让古老方言在新的数字媒介里重新焕发生机。"
    ],
    "wordCount": 552,
    "glossary": [
      {
        "word": "方言",
        "translation": "dialeto"
      },
      {
        "word": "普通话",
        "translation": "mandarim padrão"
      },
      {
        "word": "文言",
        "translation": "chinês clássico"
      },
      {
        "word": "白话",
        "translation": "chinês vernacular"
      },
      {
        "word": "言简意赅",
        "translation": "conciso e claro"
      },
      {
        "word": "乡音",
        "translation": "sotaque natal"
      },
      {
        "word": "语码转换",
        "translation": "alternância de código"
      },
      {
        "word": "传承",
        "translation": "transmitir; herança"
      }
    ],
    "targetWords": [
      "方言",
      "普通话",
      "文言",
      "白话",
      "言简意赅",
      "语码转换"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "语言学家说方言除了交流还承载什么？",
        "options": [
          "地方戏曲民俗与集体记忆",
          "普通话的标准发音",
          "学校考试内容",
          "现代科技词汇"
        ],
        "correctIndex": 0,
        "explanation": "文中说方言承载地方戏曲、民俗与集体记忆。"
      },
      {
        "kind": "inference",
        "prompt": "为什么说语码转换是语言能力的体现？",
        "options": [
          "因为说话不稳定",
          "因为能按场景切换方言、普通话和正式表达",
          "因为不会普通话",
          "因为只在家说方言"
        ],
        "correctIndex": 1,
        "explanation": "在家、学校、工作场景切换是能力体现，而非不稳定。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“凝练”在这里指什么？",
        "options": [
          "把话说得更长",
          "用更少的字表达清楚重点",
          "只用方言",
          "完全用文言"
        ],
        "correctIndex": 1,
        "explanation": "不同场景需要不同凝练程度，是用少字说清重点。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "方言、普通话与文言的共存与传承",
          "普通话推广的历史",
          "乡音的发音特点",
          "成语的来源故事"
        ],
        "correctIndex": 0,
        "explanation": "全文讨论方言保护、语码转换和语言传承。"
      }
    ],
    "hintTip": "语言共存要让普通话保证全国交流、方言保存地方记忆；在不同场景灵活切换是能力。"
  },
  "zh-v9-c1-9": {
    "title": "媒介素养、虚假信息与逻辑谬误辨析",
    "titlePt": "Letramento Midiático, Desinformação e Falácias Lógicas",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "在信息过载、真假难辨的当代舆论场中，掌握一套切实可行的“事实核查三步法”显得尤为迫切。第一步是追查原始出处与首次发布时间，严防别有用心者将几年前的“旧闻”换上新日期拿来重新炒作；第二步是细致核对统计数据的计算口径与图表坐标轴刻度，看清关键数字是否遭到人为放大、截断或偷换基准；第三步则是审视事件是否存在多家互相独立的一手信源交叉印证。倘若一条耸人听闻的消息仅有单一模糊来源，既拿不出原图也找不到原文出处，理性的做法便只能标注为“尚在核实中”，切忌盲目当成铁板钉钉的定论随手转发。",
      "多项传播学研究均已证实，夹杂着强烈愤怒或恐惧情绪的虚假信息，在社交媒体网络上的扩散速度往往远远快于冷静克制的事实澄清。之所以出现这种失衡，是因为愤怒情绪会本能地刺激受众在第一时间急于站队表态，而严谨的事实澄清不仅需要耗费时间调查取证，还往往涉及枯燥繁复的数据比对。“标题党”正是精准拿捏了人类这种心理弱点，故意将长篇讲话里最具冲击力的一句话断章截出，再配上一张极具煽动性的画面，诱导读者在尚未点开全文之前便匆匆完成了点赞与转发。",
      "在各类扭曲事实的话术中，“断章取义”与“偷换概念”堪称最常见也最具迷惑性的两大手法。所谓断章取义，就是刻意删去一段完整论述中严谨的限定条件与让步部分，只留下孤立的半句结论，从而使原作者的立场看起来比原本激进得多；而偷换概念则是更为隐蔽的逻辑陷阱——说话人先在论证前半段为一个核心词汇赋予某种特定含义，到了后半段却悄无声息地将其替换为另一种概念，譬如前文还在探讨产业补贴作为扶持工具的机制，后文却突然把补贴一概等同于低效浪费，令听众在不知不觉中跟着偏离了原本的逻辑主线。",
      "相比之下，“以偏概全”的逻辑谬误在日常生活中同样极具杀伤力。仅仅随机询问了三位路人的感受，就敢断言整座城市的居民都不满意；仅仅截取了某个月份的一张波动曲线，便草率宣称整个行业已陷入全面衰退。正是在这种浮躁的舆论环境里，扎实寻找一手信源的重要性才显得无可替代。事情的真相往往并不藏在网络上嗓门最响亮的情绪喊话里，而是安静地躺在最接近原始现场、原始文件与一手统计数据的源头之中。因此，主动进行交叉核验绝非多此一举的繁琐流程，而是为个人理性判断提前筑起的一道可靠安全门。",
      "说到底，系统辨析各类逻辑谬误的本质，是在日常信息消费中刻意训练“慢思考”的心理习惯。每当刷到情绪饱满、极具煽动性的网络标题时，不妨先强迫自己停顿三秒钟，冷静地反问自己几个问题：这究竟是客观事实还是主观观点？支撑结论的数据从何而来？是否存在被刻意忽略的反面证据？媒介素养的终极目标，并非让人变得疑神疑鬼、拒绝相信任何声音，而是让人清楚自己应当相信到什么程度，并懂得在确凿新证据面前勇于修正成见。编辑部还建议读者有意识地同时关注立场各异的优质信源，养成每周挑选一条热门消息做完整核查的习惯，并顺手保存原始网页截图与链接以留存证据，避免日后原文被删改而无从查证。"
    ],
    "wordCount": 556,
    "glossary": [
      {
        "word": "断章取义",
        "translation": "tirar do contexto"
      },
      {
        "word": "偷换概念",
        "translation": "trocar conceito"
      },
      {
        "word": "以偏概全",
        "translation": "generalizar pela parte"
      },
      {
        "word": "一手信源",
        "translation": "fonte primária"
      },
      {
        "word": "虚假信息",
        "translation": "desinformação"
      },
      {
        "word": "交叉核验",
        "translation": "verificação cruzada"
      },
      {
        "word": "标题党",
        "translation": "sensacionalismo"
      },
      {
        "word": "逻辑谬误",
        "translation": "falácia lógica"
      }
    ],
    "targetWords": [
      "断章取义",
      "偷换概念",
      "以偏概全",
      "一手信源",
      "虚假信息",
      "交叉核验"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "事实核查三步法的第一步是什么？",
        "options": [
          "核数据口径",
          "查原始出处与发布时间",
          "找多个信源",
          "看图表坐标轴"
        ],
        "correctIndex": 1,
        "explanation": "三步法第一步查原始出处与发布时间，防旧闻新炒。"
      },
      {
        "kind": "inference",
        "prompt": "为什么虚假信息比澄清传得快？",
        "options": [
          "因为澄清写得太长",
          "因为愤怒让人想立刻站队，想转发",
          "因为平台不让澄清",
          "因为读者都看原文"
        ],
        "correctIndex": 1,
        "explanation": "研究发现愤怒让人立刻站队，澄清需要时间和数据。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“以偏概全”在这里指什么？",
        "options": [
          "完整调查全市",
          "只看少数样本就推断整体",
          "交叉核验信源",
          "引用一手信源"
        ],
        "correctIndex": 1,
        "explanation": "只调查三个人就说全市都不满意，就是以偏概全。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "如何通过核查和逻辑辨析识别虚假信息",
          "社交网络的传播速度",
          "标题党如何制作图片",
          "愤怒情绪的心理学"
        ],
        "correctIndex": 0,
        "explanation": "全文介绍事实核查三步法和几种逻辑谬误。"
      }
    ],
    "hintTip": "辨别虚假信息要查出处、核数据口径并多方印证；慢思考能拆穿断章取义和偷换概念。"
  },
  "zh-v9-c1-10": {
    "title": "C1巅峰综合演练：跨学科国际峰会",
    "titlePt": "Exercício Final C1: Cúpula Internacional Interdisciplinar",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "在备受全球瞩目的跨学科国际技术治理峰会开幕式上，与会各方共同宣读了联合宣言。宣言庄严指出，面对日新月异的前沿科技浪潮，全球技术治理必须坚定不移地以透明度、可问责性与公平可及为三大核心基石，坚决反对一切形式的算法歧视、数据垄断与恶意信息操纵，携手推动构建更加开放、公正、具有包容性的国际规则体系。这份提纲挈领的宣言并未急于罗列琐碎的技术参数，而是先行锚定了各国共同坚守的伦理与治理原则，为后续细化行业标准与跨国科研协作指明了清晰的方向。",
      "峰会主旨演讲环节中，中方代表以务实而温和的语调向全场致辞：“各位代表，尽管各国在经济体量与技术发展阶段上存在客观差异，但在守护人类基本尊严与推动全球可持续发展这一根本目标上，我们的核心利益高度一致。”演讲者先坦诚承认各方现实差异，再顺势引出共同利益与合作愿景，巧妙避开了多边会议开场极易陷入的相互指责与防守对抗。“跨学科”对话的深远意义也正在于此：法律、伦理、经济与工程技术四个维度必须被置于同一张圆桌旁同场研讨，任何一个视角的缺席，都可能导致规则在未来落地执行时出现难以弥补的制度空白。",
      "一项具备生命力的国际治理框架，绝不能只是一纸空洞的倡议，而必须包含科学的分阶段路线图与可量化的检查节点。例如，各方探讨设定“三年三步走”方案：第一年优先汇总并公布各参与国现有的治理法规与评估现状，第二年选取重点领域试点企业透明度年度报告，第三年再结合试点反馈评估是否有必要推动跨国统一标准。基石若定得太过虚浮，框架就会流于口号；若定得过于严苛僵化，又会让广大发展中国家望而却步。因此，体现“包容性”的关键，在于为不同发展阶段的国家预留合理的过渡安排，同时又必须划清红线，决不允许过渡期演变为无限期的义务豁免。",
      "在热烈讨论风险防范的同时，多位与会学者也提醒各方警惕“因噎废食”的另一重风险。倘若仅仅因为担忧算法偏见或数据泄露，便采取一刀切式的严厉禁令，全面封堵跨境数据流动与联合模型研发，最终只会迫使部分创新活动转移至监管更加薄弱的灰色地带。多方一再重申治理原则，绝非为了阻滞技术自身的演进脚步，而是为了确保每一次技术演进都有明确的价值方向、有完整的可查记录、也有畅通的损害救济通道。唯有当科技真正造福普通民众生活的具体路径被清晰写就时，规则才能经受住时间的严苛检验，并在多方实质参与下稳步落地。",
      "峰会闭幕之际，联合公报正式公布，重申各方致力于构建开放包容的国际规则体系，并将建立常态化进展披露机制。国际协议的真正约束力，往往源于每位成员都能清晰看到自身承诺如何转化为可核验的实际行动。会议间隙，青年代表团还提出了一项颇具建设性的倡议——共同搭建一个全球开放治理案例库，把各国在数据隐私保护与算法问责实践中的成功经验与失误教训悉数公开入库，供后来者借鉴与反思。此外，主办方明确约定，下一届峰会开场时将逐一盘点本届各项承诺的完成进度，对未能按期落地的项目逐项公开说明障碍原因并重新敲定时间表，让庄严宣言真正转化为可检查、可修正的全球共同行动。"
    ],
    "wordCount": 570,
    "glossary": [
      {
        "word": "跨学科",
        "translation": "interdisciplinar"
      },
      {
        "word": "峰会",
        "translation": "cúpula"
      },
      {
        "word": "框架",
        "translation": "estrutura; marco"
      },
      {
        "word": "基石",
        "translation": "pedra fundamental"
      },
      {
        "word": "包容性",
        "translation": "inclusividade"
      },
      {
        "word": "重申",
        "translation": "reafirmar"
      },
      {
        "word": "造福",
        "translation": "beneficiar"
      },
      {
        "word": "演进",
        "translation": "evolução"
      }
    ],
    "targetWords": [
      "跨学科",
      "峰会",
      "框架",
      "基石",
      "包容性",
      "造福"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "联合宣言把技术治理建立在哪些基石上？",
        "options": [
          "速度和利润",
          "透明度、可问责性与公平可及",
          "统一标准",
          "国家强制"
        ],
        "correctIndex": 0,
        "explanation": "宣言说须以透明度、可问责性与公平可及为基石。"
      },
      {
        "kind": "inference",
        "prompt": "为什么框架要给不同阶段国家过渡安排？",
        "options": [
          "为了推迟所有规则",
          "为了让发展中国家能加入又不无限豁免",
          "为了增加会议次数",
          "为了降低透明度"
        ],
        "correctIndex": 1,
        "explanation": "包容性关键是给不同阶段国家过渡，又不能无限豁免。"
      },
      {
        "kind": "vocab_in_context",
        "prompt": "“包容性”在这里指什么？",
        "options": [
          "只允许发达国家参加",
          "让不同阶段的参与者都能加入并执行",
          "完全没有规则",
          "只讨论技术问题"
        ],
        "correctIndex": 1,
        "explanation": "包容性是让不同阶段国家都能加入规则体系。"
      },
      {
        "kind": "purpose",
        "prompt": "这段文字主要介绍了什么？",
        "options": [
          "跨学科峰会如何建立技术治理框架",
          "算法歧视的技术原因",
          "各国经济发展差异",
          "联合宣言的起草过程"
        ],
        "correctIndex": 0,
        "explanation": "全文以峰会宣言为例讨论跨学科治理框架。"
      }
    ],
    "hintTip": "跨学科治理先定透明、问责和公平可及的基石，再用分阶段框架让不同发展阶段者都能加入。"
  }
};
